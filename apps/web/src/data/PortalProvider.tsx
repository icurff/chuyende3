import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  databaseSchema,
  requestSchema,
  execute,
  type Command,
  type Database,
  type Request,
} from '../domain/model';
import { clinicAvailable } from '../portal/availability';
import { seed } from '../domain/seed';
import { supabase, configurationError } from '../lib/supabase';
import { defaultCatalog, initialEntries } from '../portal/catalog';
import {
  catalogSchema,
  entrySchema,
  type CatalogItem,
  type Entry,
  type Profile,
  type Role,
  today,
  val,
} from '../portal/types';
export const LOCAL_KEY = 'antam.portal.local.v2';
const localProfile = (role: Role): Profile => ({
  id: role === 'doctor' ? 'doctor-lan' : role === 'patient' ? 'local-patient' : 'local-' + role,
  email: '',
  displayName:
    role === 'doctor'
      ? 'BS. Nguyễn Ngọc Lan'
      : role === 'patient'
        ? 'Nguyễn An'
        : role === 'admin'
          ? 'Quản trị viên'
          : 'Nhân viên tiếp nhận',
  phone: '',
  role,
  metadata: {},
});
type LocalState = { db: Database; entries: Entry[]; catalog: CatalogItem[]; profile: Profile };
function readLocal(): LocalState {
  const raw = localStorage.getItem(LOCAL_KEY);
  if (raw) {
    const parsed = JSON.parse(raw);
    return {
      db: databaseSchema.parse(parsed.db),
      entries: entrySchema.array().parse(parsed.entries),
      catalog: catalogSchema.array().parse(parsed.catalog),
      profile: parsed.profile ?? localProfile('patient'),
    };
  }
  const old = localStorage.getItem('antam.healthcare.concept.v1');
  const state = {
    db: old ? databaseSchema.parse(JSON.parse(old)) : seed(),
    entries: initialEntries(),
    catalog: defaultCatalog,
    profile: localProfile('patient'),
  };
  localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
  return state;
}
type ContextValue = {
  db: Database | null;
  entries: Entry[];
  catalog: CatalogItem[];
  profile: Profile | null;
  session: Session | null;
  loading: boolean;
  error: string;
  connection: string;
  isCloud: boolean;
  run: (cmd: Command) => Promise<Request>;
  reload: () => Promise<void>;
  reset: () => void;
  switchRole: (role: Role) => void;
  saveEntry: (
    kind: Entry['kind'],
    data: Entry['data'],
    existing?: Entry,
    options?: { ownerId?: string; peerId?: string },
  ) => Promise<Entry>;
  removeEntry: (entry: Entry) => Promise<void>;
  saveCatalog: (item: CatalogItem) => Promise<void>;
  updateProfile: (
    data: Partial<Pick<Profile, 'displayName' | 'phone' | 'metadata'>>,
  ) => Promise<void>;
  contacts: Profile[];
  signOut: () => Promise<void>;
};
const Context = createContext<ContextValue | null>(null);
export function PortalProvider({ children }: { children: ReactNode }) {
  const [db, setDb] = useState<Database | null>(null),
    [entries, setEntries] = useState<Entry[]>([]),
    [catalog, setCatalog] = useState<CatalogItem[]>(supabase ? [] : defaultCatalog);
  const [profile, setProfile] = useState<Profile | null>(null),
    [session, setSession] = useState<Session | null>(null),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(configurationError),
    [connection, setConnection] = useState(supabase ? 'connecting' : 'local'),
    [contacts, setContacts] = useState<Profile[]>([]);
  const version = useRef(0);
  const authUserId = useRef<string | null>(null);
  const applyLocal = (state: LocalState) => {
    setDb(state.db);
    setEntries(state.entries);
    setCatalog(state.catalog);
    setProfile(state.profile);
  };
  const persist = (state: LocalState) => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
    applyLocal(state);
  };
  const reload = useCallback(async () => {
    const current = ++version.current;
    try {
      if (!supabase) {
        applyLocal(readLocal());
        setError('');
        setLoading(false);
        return;
      }
      const catalogResult = await supabase.from('portal_catalog').select('*').order('id');
      if (catalogResult.error) throw catalogResult.error;
      if (current !== version.current) return;
      setCatalog(catalogSchema.array().parse(catalogResult.data));
      const {
        data: { session: authSession },
        error: authError,
      } = await supabase.auth.getSession();
      if (authError) throw authError;
      if (current !== version.current) return;
      if (!authSession) {
        setProfile(null);
        setEntries([]);
        setDb({ schemaVersion: 1, sessionId: 'cloud-public', requests: [] });
        setContacts([]);
        setError('');
        return;
      }
      const [p, r, e, c] = await Promise.all([
        supabase.from('portal_profiles').select('*').eq('id', authSession.user.id).single(),
        supabase.from('portal_requests').select('data').order('created_at', { ascending: false }),
        supabase.from('portal_entries').select('*').order('created_at', { ascending: false }),
        supabase.rpc('portal_contacts'),
      ]);
      if (p.error) throw p.error;
      if (r.error) throw r.error;
      if (e.error) throw e.error;
      if (c.error) throw c.error;
      if (current !== version.current) return;
      setProfile({
        id: p.data.id,
        email: authSession.user.email ?? '',
        displayName: p.data.display_name,
        phone: p.data.phone,
        role: p.data.role,
        metadata: p.data.metadata ?? {},
      });
      setDb(
        databaseSchema.parse({
          schemaVersion: 1,
          sessionId: authSession.user.id,
          requests: r.data.map((row) => row.data),
        }),
      );
      setEntries(
        entrySchema.array().parse(
          e.data.map((row) => ({
            id: row.id,
            kind: row.kind,
            ownerId: row.owner_id,
            peerId: row.peer_id,
            revision: row.revision,
            data: row.data,
            createdAt: row.created_at,
          })),
        ),
      );
      setContacts(
        (c.data ?? []).map((item: Record<string, string>) => ({
          id: item.id,
          displayName: item.display_name,
          role: item.role as Role,
          email: '',
          phone: '',
          metadata: {},
        })),
      );
      setError('');
    } catch (err) {
      if (current === version.current) {
        setError(
          err instanceof Error
            ? err.message
            : typeof err === 'object' && err && 'message' in err
              ? String(err.message)
              : 'Không thể tải dữ liệu. Hãy kiểm tra cấu hình và quyền truy cập.',
        );
        setConnection(supabase ? 'error' : 'local');
      }
    } finally {
      if (current === version.current) setLoading(false);
    }
  }, []);
  useEffect(() => {
    if (configurationError) {
      setLoading(false);
      return;
    }
    if (!supabase) {
      void reload();
      const handler = (event: StorageEvent) => {
        if (event.key === LOCAL_KEY) void reload();
      };
      window.addEventListener('storage', handler);
      return () => window.removeEventListener('storage', handler);
    }
    const client = supabase;
    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, next) => {
      const nextId = next?.user.id ?? null;
      if (authUserId.current !== nextId) {
        version.current++;
        setProfile(null);
        setDb(null);
        setEntries([]);
        setContacts([]);
        setLoading(true);
      }
      authUserId.current = nextId;
      setSession(next);
      setTimeout(() => void reload(), 0);
    });
    void client.auth.getSession().then(({ data, error: authError }) => {
      if (authError) {
        setError(authError.message);
        setLoading(false);
      } else setSession(data.session);
    });
    return () => {
      version.current++;
      subscription.unsubscribe();
    };
  }, [reload]);
  useEffect(() => {
    if (!supabase) return;
    void reload();
    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      clearTimeout(timer);
      timer = setTimeout(() => void reload(), 180);
    };
    const channel = supabase
      .channel('portal-' + (session?.user.id ?? 'public'))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'portal_catalog' }, schedule)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'portal_requests' }, schedule)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'portal_entries' }, schedule)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'portal_profiles' }, schedule)
      .subscribe((status) =>
        setConnection(
          status === 'SUBSCRIBED'
            ? 'live'
            : status === 'CHANNEL_ERROR' || status === 'TIMED_OUT'
              ? 'error'
              : status === 'CLOSED'
                ? 'offline'
                : 'connecting',
        ),
      );
    const online = () => void reload();
    window.addEventListener('online', online);
    window.addEventListener('focus', online);
    return () => {
      clearTimeout(timer);
      void supabase?.removeChannel(channel);
      window.removeEventListener('online', online);
      window.removeEventListener('focus', online);
    };
  }, [session?.user.id, reload]);
  const run = async (cmd: Command) => {
    if (supabase) {
      const result = await supabase.rpc('portal_command', { command: cmd });
      if (result.error) throw Error(result.error.message);
      const request = requestSchema.parse(result.data);
      setDb((prev) =>
        prev
          ? { ...prev, requests: [request, ...prev.requests.filter((r) => r.id !== request.id)] }
          : null,
      );
      void reload();
      return request;
    }
    const state = readLocal();
    const allowed =
      cmd.type === 'confirm' || cmd.type === 'propose'
        ? ['reception', 'admin']
        : cmd.type === 'cancel'
          ? ['patient', 'reception', 'admin']
          : ['patient'];
    if (!allowed.includes(state.profile.role))
      throw Error('Vai trò này không có quyền thực hiện thao tác.');
    const r = cmd.type === 'create' ? null : state.db.requests.find((r) => r.id === cmd.id);
    if (
      cmd.type === 'create' &&
      !clinicAvailable(
        state.db,
        state.catalog,
        cmd.input.doctorId,
        cmd.input.date,
        cmd.input.requestedTime,
      )
    )
      throw Error('Khung giờ không còn khả dụng.');
    if (
      cmd.type === 'propose' &&
      r &&
      !clinicAvailable(state.db, state.catalog, r.doctorId, r.date, cmd.time)
    )
      throw Error('Khung giờ thay thế không khả dụng.');
    if (
      cmd.type === 'confirm' &&
      r &&
      !clinicAvailable(
        state.db,
        state.catalog,
        r.doctorId,
        r.date,
        r.status === 'reschedule_accepted' ? (r.proposal?.time ?? '') : r.requestedTime,
      )
    )
      throw Error('Khung giờ không còn khả dụng.');
    if (
      cmd.type === 'cancel' &&
      r &&
      (r.date < today() ||
        state.entries.some(
          (e) => ['record', 'checkin'].includes(e.kind) && val(e, 'requestId') === r.id,
        ))
    )
      throw Error('Không thể hủy lịch đã tiếp đón, đã khám hoặc đã qua.');
    const result = execute(
      state.db,
      cmd,
      undefined,
      'app',
      state.profile.role === 'patient' ? 'patient' : 'staff',
    );
    persist({ ...state, db: result.db });
    return result.request;
  };
  const saveEntry = async (
    kind: Entry['kind'],
    data: Entry['data'],
    existing?: Entry,
    options?: { ownerId?: string; peerId?: string },
  ) => {
    if (!profile) throw Error('Vui lòng đăng nhập.');
    const entity: Entry = {
      id: existing?.id ?? crypto.randomUUID(),
      kind,
      ownerId: existing?.ownerId ?? options?.ownerId ?? profile.id,
      peerId: options?.peerId ?? existing?.peerId ?? null,
      revision: existing?.revision ?? 0,
      data,
      createdAt: existing?.createdAt ?? new Date().toISOString(),
    };
    if (supabase) {
      const { data: result, error: err } = await supabase.rpc('portal_save_entry', { entity });
      if (err) throw Error(err.message);
      const saved = entrySchema.parse(result);
      setEntries((prev) => [saved, ...prev.filter((e) => e.id !== saved.id)]);
      void reload();
      return saved;
    }
    const state = readLocal(),
      old = state.entries.find((e) => e.id === entity.id);
    if (old && old.revision !== entity.revision)
      throw Error('Dữ liệu đã thay đổi. Tải lại trước khi lưu.');
    if (['record', 'lab'].includes(kind) && !['doctor', 'admin'].includes(state.profile.role))
      throw Error('Chỉ bác sĩ được cập nhật hồ sơ chuyên môn.');
    if (kind === 'checkin' && !['reception', 'admin', 'doctor'].includes(state.profile.role))
      throw Error('Không có quyền tiếp nhận.');
    if (kind === 'record' || kind === 'lab') {
      const request = state.db.requests.find((r) => r.id === String(data.requestId));
      if (
        !request ||
        request.status !== 'confirmed' ||
        (state.profile.role === 'doctor' &&
          !state.catalog.some(
            (c) => c.id === request.doctorId && c.data.userId === state.profile.id,
          ))
      )
        throw Error('Lịch khám không được phân công.');
      if (
        kind === 'record' &&
        !state.entries.some(
          (e) =>
            e.kind === 'checkin' &&
            val(e, 'requestId') === request.id &&
            ['examining', 'completed'].includes(val(e, 'status')),
        )
      )
        throw Error('Cần tiếp đón và bắt đầu khám trước khi lưu phiếu.');
      entity.ownerId = 'local-patient';
    }
    if (kind === 'medicine') {
      const stock = Number(data.stock ?? 0);
      if (
        state.profile.role !== 'patient' ||
        !String(data.name ?? '').trim() ||
        !String(data.patientName ?? '').trim() ||
        !String(data.quantity ?? '').trim() ||
        !/^\\d{2}:\\d{2}$/.test(String(data.time ?? '')) ||
        !String(data.instruction ?? '').trim() ||
        (String(data.expiry ?? '') !== '' &&
          !/^\\d{4}-\\d{2}-\\d{2}$/.test(String(data.expiry))) ||
        !Number.isInteger(stock) ||
        stock < 0
      )
        throw Error('Thông tin thuốc chưa hợp lệ.');
    }
    if (kind === 'dose') {
      const medicineId = String(data.medicineId ?? '');
      const doseDate = String(data.date ?? '');
      if (
        state.profile.role !== 'patient' ||
        !state.entries.some(
          (item) =>
            item.kind === 'medicine' &&
            item.id === medicineId &&
            item.ownerId === state.profile.id,
        ) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(doseDate) ||
        doseDate > today() ||
        typeof data.taken !== 'boolean'
      )
        throw Error('Nhật ký sử dụng thuốc chưa hợp lệ.');
      if (
        old &&
        old.kind === 'dose' &&
        (val(old, 'medicineId') !== medicineId || val(old, 'date') !== doseDate)
      )
        throw Error('Không thể chuyển nhật ký sang thuốc hoặc ngày khác.');
      const duplicate = state.entries.find(
        (item) =>
          item.kind === 'dose' &&
          item.id !== entity.id &&
          val(item, 'medicineId') === medicineId &&
          val(item, 'date') === doseDate,
      );
      if (duplicate) throw Error('Ngày này đã có nhật ký cho thuốc. Hãy tải lại dữ liệu.');
    }
    if (kind === 'checkin') {
      const request = state.db.requests.find((r) => r.id === String(data.requestId));
      if (!request || request.status !== 'confirmed' || request.date !== today())
        throw Error('Chỉ tiếp đón lịch xác nhận đúng ngày.');
      const other = state.entries.find(
        (e) => e.kind === 'checkin' && val(e, 'requestId') === request.id && e.id !== entity.id,
      );
      if (other) throw Error('Lịch đã được tiếp đón.');
      entity.ownerId = 'local-patient';
    }
    const saved = { ...entity, revision: entity.revision + 1 };
    let remaining = state.entries.filter((e) => e.id !== saved.id);
    if (kind === 'record')
      remaining = remaining.map((e) =>
        e.kind === 'checkin' && val(e, 'requestId') === String(data.requestId)
          ? { ...e, revision: e.revision + 1, data: { ...e.data, status: 'completed' } }
          : e,
      );
    persist({ ...state, entries: [saved, ...remaining] });
    return saved;
  };
  const removeEntry = async (entry: Entry) => {
    if (supabase) {
      const { error: err } = await supabase.rpc('portal_delete_entry', {
        entry_id: entry.id,
        expected_revision: entry.revision,
      });
      if (err) throw Error(err.message);
      setEntries((prev) => prev.filter((e) => e.id !== entry.id));
      void reload();
      return;
    }
    const state = readLocal();
    if (!['family', 'medicine'].includes(entry.kind) || entry.ownerId !== state.profile.id)
      throw Error('Không được xóa dữ liệu này.');
    const current = state.entries.find((e) => e.id === entry.id);
    if (current?.revision !== entry.revision) throw Error('Dữ liệu đã thay đổi.');
    if (
      entry.kind === 'medicine' &&
      state.entries.some(
        (dose) => dose.kind === 'dose' && val(dose, 'medicineId') === entry.id,
      )
    )
      throw Error('Không thể xóa thuốc đã có nhật ký sử dụng.');
    persist({ ...state, entries: state.entries.filter((e) => e.id !== entry.id) });
  };
  const saveCatalog = async (item: CatalogItem) => {
    if (profile?.role !== 'admin') throw Error('Chỉ quản trị viên được thay đổi danh mục.');
    if (supabase) {
      const { error: err } = await supabase.rpc('portal_save_catalog', { item });
      if (err) throw Error(err.message);
      await reload();
      return;
    }
    const state = readLocal(),
      old = state.catalog.find((c) => c.id === item.id);
    if (old && old.revision !== item.revision) throw Error('Danh mục đã thay đổi.');
    persist({
      ...state,
      catalog: [
        { ...item, revision: (old?.revision ?? 0) + 1 },
        ...state.catalog.filter((c) => c.id !== item.id),
      ],
    });
  };
  const updateProfile = async (
    data: Partial<Pick<Profile, 'displayName' | 'phone' | 'metadata'>>,
  ) => {
    if (!profile) throw Error('Vui lòng đăng nhập.');
    if (supabase) {
      const { error: err } = await supabase.rpc('portal_update_profile', { profile_data: data });
      if (err) throw Error(err.message);
      await reload();
      return;
    }
    const state = readLocal();
    persist({ ...state, profile: { ...state.profile, ...data } });
  };
  const switchRole = (role: Role) => {
    if (supabase) return;
    const state = readLocal();
    persist({ ...state, profile: localProfile(role) });
  };
  const reset = () => {
    if (supabase) return;
    persist({
      db: seed(),
      entries: initialEntries(),
      catalog: defaultCatalog,
      profile: localProfile('patient'),
    });
    setError('');
  };
  const signOut = async () => {
    if (supabase) {
      const { error: err } = await supabase.auth.signOut();
      if (err) throw err;
    } else switchRole('patient');
  };
  return (
    <Context.Provider
      value={{
        db,
        entries,
        catalog,
        profile,
        session,
        loading,
        error,
        connection,
        isCloud: !!supabase,
        contacts,
        run,
        reload,
        reset,
        switchRole,
        saveEntry,
        removeEntry,
        saveCatalog,
        updateProfile,
        signOut,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function usePortal() {
  const context = useContext(Context);
  if (!context) throw Error('Missing PortalProvider');
  return context;
}
