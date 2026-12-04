import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PortalProvider, usePortal } from './data/PortalProvider';
import { Shell, Access } from './components/Shell';
import { Booking } from './pages/Booking';
import { Lookup } from './pages/Lookup';
import { Reception } from './pages/Reception';
import { RequestDetail } from './components/RequestDetail';
const Home = lazy(() => import('./portal/Home').then((m) => ({ default: m.Home })));
const Doctors = lazy(() => import('./portal/CatalogPages').then((m) => ({ default: m.Doctors })));
const DoctorDetail = lazy(() =>
  import('./portal/CatalogPages').then((m) => ({ default: m.DoctorDetail })),
);
const Facilities = lazy(() =>
  import('./portal/CatalogPages').then((m) => ({ default: m.Facilities })),
);
const FacilityDetail = lazy(() =>
  import('./portal/CatalogPages').then((m) => ({ default: m.FacilityDetail })),
);
const Services = lazy(() => import('./portal/CatalogPages').then((m) => ({ default: m.Services })));
const Appointments = lazy(() =>
  import('./portal/AppointmentPages').then((m) => ({ default: m.Appointments })),
);
const AppointmentDetail = lazy(() =>
  import('./portal/AppointmentPages').then((m) => ({ default: m.AppointmentDetail })),
);
const Ticket = lazy(() => import('./portal/AppointmentPages').then((m) => ({ default: m.Ticket })));
const Payment = lazy(() =>
  import('./portal/AppointmentPages').then((m) => ({ default: m.Payment })),
);
const Family = lazy(() => import('./portal/HealthPages').then((m) => ({ default: m.Family })));
const FamilyDetail = lazy(() =>
  import('./portal/HealthPages').then((m) => ({ default: m.FamilyDetail })),
);
const Records = lazy(() => import('./portal/HealthPages').then((m) => ({ default: m.Records })));
const RecordDetail = lazy(() =>
  import('./portal/HealthPages').then((m) => ({ default: m.RecordDetail })),
);
const Prescription = lazy(() =>
  import('./portal/HealthPages').then((m) => ({ default: m.Prescription })),
);
const Labs = lazy(() => import('./portal/HealthPages').then((m) => ({ default: m.Labs })));
const Medicines = lazy(() =>
  import('./portal/HealthPages').then((m) => ({ default: m.Medicines })),
);
const MedicationLog = lazy(() =>
  import('./portal/HealthPages').then((m) => ({ default: m.MedicationLog })),
);
const Messages = lazy(() =>
  import('./portal/CommunicationPages').then((m) => ({ default: m.Messages })),
);
const Notifications = lazy(() =>
  import('./portal/CommunicationPages').then((m) => ({ default: m.Notifications })),
);
const Help = lazy(() => import('./portal/CommunicationPages').then((m) => ({ default: m.Help })));
const Account = lazy(() => import('./portal/AccountPages').then((m) => ({ default: m.Account })));
const Settings = lazy(() => import('./portal/AccountPages').then((m) => ({ default: m.Settings })));
const AuthPage = lazy(() => import('./portal/AuthPages').then((m) => ({ default: m.AuthPage })));
const WorkOverview = lazy(() =>
  import('./portal/StaffPages').then((m) => ({ default: m.WorkOverview })),
);
const WorkCalendar = lazy(() =>
  import('./portal/StaffPages').then((m) => ({ default: m.WorkCalendar })),
);
const ReceptionQueue = lazy(() =>
  import('./portal/StaffPages').then((m) => ({ default: m.ReceptionQueue })),
);
const Patients = lazy(() => import('./portal/StaffPages').then((m) => ({ default: m.Patients })));
const PatientDetail = lazy(() =>
  import('./portal/StaffPages').then((m) => ({ default: m.PatientDetail })),
);
const ManageCatalog = lazy(() =>
  import('./portal/StaffPages').then((m) => ({ default: m.ManageCatalog })),
);
const ReviewModeration = lazy(() =>
  import('./portal/StaffPages').then((m) => ({ default: m.ReviewModeration })),
);
const Analytics = lazy(() => import('./portal/StaffPages').then((m) => ({ default: m.Analytics })));
const ClinicalRecords = lazy(() =>
  import('./portal/StaffPages').then((m) => ({ default: m.ClinicalRecords })),
);
import { NoData } from './portal/ui';
const AdminUsers = lazy(() =>
  import('./portal/AdminUsers').then((m) => ({ default: m.AdminUsers })),
);
function StartPage() {
  const { profile } = usePortal();
  return (
    <Navigate
      to={
        profile?.role === 'doctor'
          ? '/chuyen-mon'
          : profile?.role === 'admin' || profile?.role === 'reception'
            ? '/quan-ly'
            : '/tong-quan'
      }
      replace
    />
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#main-content">
        Bỏ qua menu, đến nội dung
      </a>
      <PortalProvider>
        <Suspense
          fallback={
            <div className="loading-state">
              <span className="loading-spinner" />
            </div>
          }
        >
          <Routes>
            <Route path="/dang-nhap" element={<AuthPage />} />
            <Route path="/dang-ky" element={<AuthPage mode="register" />} />
            <Route path="/quen-mat-khau" element={<AuthPage mode="forgot" />} />
            <Route path="/dat-lai-mat-khau" element={<AuthPage mode="reset" />} />
            <Route element={<Shell />}>
              <Route index element={<StartPage />} />
              <Route path="/tong-quan" element={<Home />} />
              <Route path="/bac-si" element={<Doctors />} />
              <Route path="/bac-si/:id" element={<DoctorDetail />} />
              <Route path="/co-so-y-te" element={<Facilities />} />
              <Route path="/co-so-y-te/:id" element={<FacilityDetail />} />
              <Route path="/dich-vu" element={<Services />} />
              <Route path="/ho-tro" element={<Help />} />
              <Route path="/tro-ly" element={<Help assistant />} />
              <Route element={<Access />}>
                <Route path="/tai-khoan" element={<Account />} />
                <Route path="/cai-dat" element={<Settings />} />
                <Route path="/tin-nhan" element={<Messages />} />
                <Route path="/thong-bao" element={<Notifications />} />
              </Route>
              <Route element={<Access roles={['patient']} />}>
                <Route path="/dat-lich" element={<Booking />} />
                <Route path="/tra-cuu" element={<Lookup />} />
                <Route path="/yeu-cau/:id" element={<AppointmentDetail />} />
                <Route path="/lich-hen" element={<Appointments />} />
                <Route path="/lich-hen/:id" element={<AppointmentDetail />} />
                <Route path="/phieu-hen/:id" element={<Ticket />} />
                <Route path="/thanh-toan/:id" element={<Payment />} />
                <Route path="/ho-so-y-te" element={<Records />} />
                <Route path="/ho-so-y-te/:id" element={<RecordDetail />} />
                <Route path="/don-thuoc/:id" element={<Prescription />} />
                <Route path="/ket-qua" element={<Labs />} />
                <Route path="/gia-dinh" element={<Family />} />
                <Route path="/gia-dinh/:id" element={<FamilyDetail />} />
                <Route path="/tu-thuoc" element={<Medicines />} />
                <Route path="/nhat-ky-thuoc" element={<MedicationLog />} />
              </Route>
              <Route element={<Access roles={['reception', 'admin']} />}>
                <Route path="/quan-ly" element={<WorkOverview />} />
                <Route path="/quan-ly/lich-hen" element={<Reception />} />
                <Route path="/quan-ly/lich-hen/:id" element={<RequestDetail staff />} />
                <Route path="/quan-ly/lich-kham" element={<WorkCalendar />} />
                <Route path="/quan-ly/tiep-don" element={<ReceptionQueue />} />
                <Route path="/quan-ly/benh-nhan" element={<Patients />} />
                <Route path="/quan-ly/benh-nhan/:id" element={<PatientDetail />} />
                <Route path="/tiep-nhan" element={<Navigate to="/quan-ly/lich-hen" replace />} />
                <Route path="/tiep-nhan/:id" element={<RequestDetail staff />} />
              </Route>
              <Route element={<Access roles={['admin']} />}>
                <Route path="/quan-ly/bac-si" element={<ManageCatalog kind="doctor" />} />
                <Route path="/quan-ly/dich-vu" element={<ManageCatalog kind="service" />} />
                <Route path="/quan-ly/co-so" element={<ManageCatalog kind="facility" />} />
                <Route path="/quan-ly/danh-gia" element={<ReviewModeration />} />
                <Route path="/quan-ly/thong-ke" element={<Analytics />} />
                <Route path="/quan-ly/tai-khoan" element={<AdminUsers />} />
              </Route>
              <Route element={<Access roles={['doctor', 'admin']} />}>
                <Route path="/chuyen-mon" element={<WorkOverview />} />
                <Route path="/chuyen-mon/lich-kham" element={<WorkCalendar />} />
                <Route path="/chuyen-mon/benh-nhan" element={<Patients />} />
                <Route path="/chuyen-mon/benh-nhan/:id" element={<PatientDetail />} />
                <Route path="/chuyen-mon/ho-so" element={<ClinicalRecords />} />
              </Route>
              <Route
                path="*"
                element={
                  <NoData
                    title="Không tìm thấy trang"
                    action={
                      <a className="button" href="/tong-quan">
                        Về trang tổng quan
                      </a>
                    }
                  />
                }
              />
            </Route>
          </Routes>
        </Suspense>
      </PortalProvider>
    </BrowserRouter>
  );
}
