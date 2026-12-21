"""Prepare scoped SQL only. Execution remains a separate authorized operator step."""
import argparse,json,re,uuid
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
SQL_TEMPLATE="begin;\nset local lock_timeout='5s';\ndo $cleanup$\ndeclare m jsonb = '@@MANIFEST@@'::jsonb; e jsonb; q jsonb;\nbegin\n if m->>'projectRef'<>'dqtmyvhmziiqctrqgtmg' then raise exception 'Wrong manifest project';end if;\n for q in select value from jsonb_array_elements(m->'requests') loop\n  if exists(select 1 from public.portal_requests where id=q->>'id' and\n   (owner_id::text<>q->>'ownerId' or coalesce(data->>'note','') not like (m->>'runId')||'%'))\n   then raise exception 'Request manifest mismatch';end if;\n end loop;\n for e in select value from jsonb_array_elements(m->'entries') where (value->>'created')::boolean loop\n  if exists(select 1 from public.portal_entries where id=(e->>'id')::uuid and\n   (owner_id::text<>e->>'ownerId' or kind<>e->>'kind'))\n   then raise exception 'Entry manifest mismatch';end if;\n end loop;\n if exists(select 1 from public.portal_entries where data->>'requestId' in\n  (select value->>'id' from jsonb_array_elements(m->'requests')) and id::text not in\n  (select value->>'id' from jsonb_array_elements(m->'entries') where (value->>'created')::boolean))\n  then raise exception 'Untracked request child; review before cleanup';end if;\n if exists(select 1 from public.portal_operations where request_id in\n  (select value->>'id' from jsonb_array_elements(m->'requests')) and operation_id::text not in\n  (select jsonb_array_elements_text(m->'operations')))\n  then raise exception 'Untracked operation; review before cleanup';end if;\n delete from public.portal_entries where kind='dose' and id::text in\n  (select value->>'id' from jsonb_array_elements(m->'entries') where (value->>'created')::boolean);\n delete from public.portal_entries where id::text in\n  (select value->>'id' from jsonb_array_elements(m->'entries') where (value->>'created')::boolean);\n delete from public.portal_operations where operation_id::text in\n  (select jsonb_array_elements_text(m->'operations')) and request_id in\n  (select value->>'id' from jsonb_array_elements(m->'requests'));\n delete from public.portal_requests where id in\n  (select value->>'id' from jsonb_array_elements(m->'requests'));\nend $cleanup$;\ncommit;\r\n"
parser=argparse.ArgumentParser()
parser.add_argument("manifest")
parser.add_argument("--confirm-run-id",required=True)
args=parser.parse_args()
path=Path(args.manifest).resolve()
if not path.is_relative_to((ROOT/"local-only").resolve()):
 raise SystemExit("Manifest must remain inside repository local-only")
m=json.loads(path.read_text(encoding="utf-8"))
if m.get("runId")!=args.confirm_run_id or not re.fullmatch(r"QA-RELEASE-[A-Za-z0-9-]+",m["runId"]):
 raise SystemExit("Run ID mismatch")
if m.get("projectRef")!="dqtmyvhmziiqctrqgtmg" or m.get("origin")!="https://chuyende3.vercel.app":
 raise SystemExit("Wrong authorized project/origin")
def valid_uuid(value):
 try:return str(uuid.UUID(value))==value
 except (ValueError,TypeError,AttributeError):return False
owners=set(m["actors"].values())
if not all(valid_uuid(v) for v in owners):raise SystemExit("Invalid actor IDs")
for e in m["entries"]:
 if e["created"] and (not valid_uuid(e["id"]) or e["ownerId"] not in owners):raise SystemExit("Entry scope mismatch")
for r in m["requests"]:
 if not re.fullmatch(r"YC-[A-Fa-f0-9]+",r["id"]) or r["ownerId"] not in owners:raise SystemExit("Request scope mismatch")
if not all(valid_uuid(v) for v in m["operations"]):raise SystemExit("Invalid operation IDs")
small={k:m[k] for k in ["runId","projectRef","requests","operations","entries"]}
literal=json.dumps(small).replace("'","''")
sql=SQL_TEMPLATE.replace("@@MANIFEST@@",literal)
target=path.parent/"cleanup.sql"
target.write_text(sql,encoding="utf-8",newline="\n")
print(json.dumps({"sql":str(target.relative_to(ROOT)),"requests":len(m["requests"]),"entries":sum(bool(e["created"]) for e in m["entries"]),"files":len(m["files"]),"executed":False}))
