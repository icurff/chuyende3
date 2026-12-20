import argparse,json,re,subprocess,urllib.request,urllib.parse,os,base64
from datetime import datetime,timezone
from pathlib import Path
r=Path(__file__).resolve().parents[1]
values=dict(os.environ)
for f in ['.env.local','.env.cloud.local']:
 if not (r/'apps/web'/f).exists(): continue
 for line in (r/'apps/web'/f).read_text(encoding='utf-8').splitlines():
  match=re.match(r'^([A-Z0-9_]+)=(.*)$',line.strip())
  if match and match[1] not in values: values[match[1]]=match[2].strip().strip('"').strip("'")
parser=argparse.ArgumentParser(description='Read-only public candidate preflight; never selects a UAT environment')
parser.add_argument('origin')
parser.add_argument('sha')
args=parser.parse_args()
origin=args.origin.rstrip('/')
expected=args.sha
target=urllib.parse.urlsplit(origin)
if target.scheme!='https' or not target.hostname or target.username or target.password or target.path or target.query or target.fragment or not re.fullmatch(r'[a-fA-F0-9]{40}',expected):
 raise SystemExit('Expected HTTPS origin without credentials/path/token and full Git SHA')
url=values.get('SUPABASE_URL') or values.get('VITE_SUPABASE_URL')
key=values.get('SUPABASE_PUBLISHABLE_KEY') or values.get('VITE_SUPABASE_PUBLISHABLE_KEY')
if not url or not key: raise SystemExit('Missing public Supabase configuration')
backend=urllib.parse.urlsplit(url)
if backend.scheme!='https' or not backend.hostname or backend.username or backend.password or backend.path not in ['', '/'] or backend.query or backend.fragment:
 raise SystemExit('Expected public Supabase HTTPS origin')
url=url.rstrip('/')
if key.startswith('sb_secret_'): raise SystemExit('Public key required')
if not key.startswith('sb_publishable_'):
 try:
  payload=key.split('.')[1]
  role=json.loads(base64.urlsafe_b64decode(payload+'='*(-len(payload)%4)))['role']
  if role!='anon': raise ValueError()
 except (ValueError,IndexError,KeyError): raise SystemExit('Public anon/publishable key required')
def get(target,headers=None,method='GET'):
 with urllib.request.urlopen(urllib.request.Request(target,headers=headers or {},method=method),timeout=25) as response:
  return response.status,response.headers,response.read().decode('utf-8')
status,headers,html=get(origin)
assets=re.findall(r'<script\b[^>]*\bsrc=["\']([^"\']+)["\']',html)
bundle=''
for source in assets:
 target=urllib.parse.urljoin(origin,source)
 if urllib.parse.urlsplit(target).netloc!=urllib.parse.urlsplit(origin).netloc: raise RuntimeError('Unexpected asset origin')
 _,_,text=get(target);bundle+=text
refs=set(re.findall(r'https://([a-z0-9]+)\.supabase\.co',bundle))
ref=urllib.parse.urlsplit(url).hostname.split('.')[0]
settingsStatus,_,settingsBody=get(url+'/auth/v1/settings',{'apikey':key,'Authorization':'Bearer '+key})
settings=json.loads(settingsBody)
corsStatus,corsHeaders,_=get(url+'/auth/v1/token',{'apikey':key,'Origin':origin,'Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'apikey,authorization,content-type'},'OPTIONS')
allowed=corsHeaders.get('access-control-allow-origin')
identity=subprocess.run(['node','scripts/check-build-identity.mjs',origin,expected],cwd=r/'apps/web',capture_output=True,encoding='utf-8')
identityReport=json.loads(identity.stdout)
report={
 'mode':'public frontend and Auth preflight; no business writes or emails',
 'checkedAt':datetime.now(timezone.utc).isoformat(),
 'candidateOrigin':origin,'sourceSha':expected,'identity':identityReport,
 'frontendBackend':{'scriptAssetsRead':len(assets),'expectedProjectRef':ref,'observedProjectRefs':sorted(refs),'projectMatches':refs=={ref},'configuredPublicKeyPresent':bool(key and key in bundle),'literalSecretKeyPatternFound':bool(re.search(r'sb_secret_[A-Za-z0-9_-]{20,}',bundle)),'limitations':'Literal frontend configuration comparison only; does not read Vercel environment settings or prove absence of all secrets.'},
 'auth':{'settingsHttp':settingsStatus,'publicFlags':{k:settings[k] for k in ['disable_signup','mailer_autoconfirm','phone_autoconfirm','external_email_enabled'] if k in settings},'siteUrlAndRedirectAllowlist':'UNAVAILABLE via public settings; management/dashboard source still required','emailDelivery':'NOT_RUN - no dedicated account/mailbox selected'},
 'cors':{'preflightHttp':corsStatus,'allowOrigin':allowed,'candidateOriginAllowed':allowed in ['*',origin]},
 'mutations':0
}

print(json.dumps(report))
assert identityReport['status']=='PASS' and refs=={ref} and key in bundle
assert not report['frontendBackend']['literalSecretKeyPatternFound']
assert report['cors']['candidateOriginAllowed']
