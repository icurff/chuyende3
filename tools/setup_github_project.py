"""Configure a real GitHub Project after project-scope authentication.
Default/--plan is read-only and does not authenticate. --apply checks duplicates
and preserves existing item progress. Credentials are never printed or saved.
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "docs/agile/github-scrum-index.json"
TITLE = "Healthcare Portal - Scrum"
MARKER = "<!-- healthcare-scrum-project:icurff/chuyende3 -->"
STATUS = ["Backlog", "Ready", "In progress", "In review", "Blocked", "Done"]
FIELDS = {
    "Priority": ["P0", "P1", "P2"],
    "Workstream": ["Product", "Research", "Team", "QA", "Backend", "Release", "Skills"],
    "Sprint": ["Backlog", "Sprint hoàn thiện (đề xuất)"],
}
FIELDS_QUERY = """fields(first:100){nodes{
 ... on ProjectV2FieldCommon{id name}
 ... on ProjectV2SingleSelectField{options{id name color description}}
}}"""
ITEMS_QUERY = """items(first:100){nodes{id content{
 ... on Issue{id number} ... on PullRequest{id number}
}} pageInfo{hasNextPage}}"""

def credential():
    token = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")
    if token:
        return token
    portable = ROOT / "local-only/github-cli/bin/gh.exe"
    gh = shutil.which("gh") or (str(portable) if portable.exists() else None)
    if gh:
        result = subprocess.run([gh, "auth", "token", "--hostname", "github.com"],
                                capture_output=True, text=True)
        if result.returncode == 0 and result.stdout.strip():
            return result.stdout.strip()
    env = dict(os.environ, GIT_TERMINAL_PROMPT="0", GCM_INTERACTIVE="Never")
    result = subprocess.run(["git", "-c", "safe.directory=" + ROOT.as_posix(),
                             "credential", "fill"],
                            input="protocol=https\nhost=github.com\n\n",
                            capture_output=True, text=True, env=env, cwd=ROOT)
    values = dict(line.split("=", 1) for line in result.stdout.splitlines() if "=" in line)
    if result.returncode or not values.get("password"):
        raise RuntimeError("GitHub authentication required. Run gh auth login --scopes project.")
    return values["password"]

class GitHub:
    def __init__(self, token):
        self.token = token

    def request(self, url, body=None):
        req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None,
            headers={"Authorization": "Bearer " + self.token,
                     "Content-Type": "application/json", "User-Agent": "Healthcare-Scrum"})
        try:
            with urllib.request.urlopen(req, timeout=40) as response:
                return json.load(response)
        except urllib.error.HTTPError as exc:
            raise RuntimeError("GitHub HTTP " + str(exc.code) + "; check account permissions.") from None

    def gql(self, query, variables=None):
        result = self.request("https://api.github.com/graphql",
                              {"query": query, "variables": variables or {}})
        if result.get("errors"):
            if any(x.get("type") == "INSUFFICIENT_SCOPES" for x in result["errors"]):
                raise RuntimeError("BLOCKED_AUTH_SCOPE: project scope required. "
                                   "Run gh auth login --scopes project, or gh auth refresh --scopes project.")
            raise RuntimeError("; ".join(x.get("message", "GraphQL error") for x in result["errors"]))
        return result["data"]

    def mutate(self, name, input_type, payload, selection):
        return self.gql("mutation($input:" + input_type + "!){"
                        + name + "(input:$input){" + selection + "}}",
                        {"input": payload})[name]

def load_project(api, project_id):
    return api.gql("query($id:ID!){node(id:$id){... on ProjectV2{id title url readme "
                   + FIELDS_QUERY + " " + ITEMS_QUERY
                   + " views(first:100){nodes{id name layout}}}}}", {"id": project_id})["node"]

def option(name, color="GRAY", existing=None):
    result = {"name": name, "color": color, "description": "Project planning; not evidence of acceptance"}
    if existing:
        result.update({k: existing[k] for k in ("id", "color", "description") if existing.get(k) is not None})
    return result

def set_select(api, project_id, item_id, field, name):
    target = next((x for x in field["options"] if x["name"] == name), None)
    if target is None:
        raise RuntimeError("Missing option " + field["name"] + ":" + name)
    api.mutate("updateProjectV2ItemFieldValue", "UpdateProjectV2ItemFieldValueInput",
               {"projectId": project_id, "itemId": item_id, "fieldId": field["id"],
                "value": {"singleSelectOptionId": target["id"]}}, "projectV2Item{id}")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--apply", action="store_true")
    parser.add_argument("--plan", action="store_true")
    args = parser.parse_args()
    if args.apply and args.plan:
        parser.error("Choose --plan or --apply")
    index = json.loads(INDEX.read_text(encoding="utf-8"))
    if not args.apply:
        print(json.dumps({"mode": "PLAN_ONLY", "title": TITLE, "private": True,
              "status": STATUS, "fields": FIELDS, "extra_fields": ["Estimate", "Target date"],
              "issues": [x["issue_number"] for x in index["items"]] + [7, 10, 13] + [x["issue_number"] for x in index.get("completed_items", [])],
              "merged_pull_requests": [x["number"] for x in index.get("merged_pull_requests", [])],
              "pull_request": 19, "required_scope": "project"}, indent=2))
        return
    api = GitHub(credential())
    # Read/permission preflight happens before any mutation.
    data = api.gql("""query { viewer { id login projectsV2(first:100){nodes{id title url readme}
                    pageInfo{hasNextPage}} }
                    repository(owner:"icurff",name:"chuyende3"){id} }""")
    viewer = data["viewer"]
    projects = viewer["projectsV2"]
    saved_id = index.get("project", {}).get("id")
    if projects["pageInfo"]["hasNextPage"] and not saved_id:
        raise RuntimeError("More than 100 projects; choose a project explicitly to avoid duplicates.")
    # A collaborator may edit this project without owning it. A saved id must
    # be loaded directly; lack of access must never create a second project.
    matches = ([{"id": saved_id}] if saved_id else
               [x for x in projects["nodes"] if MARKER in (x.get("readme") or "")
                or x["title"] in (TITLE, "Healthcare Portal — Scrum")])
    if len(matches) > 1:
        raise RuntimeError("Multiple matching projects; resolve duplicates before applying.")
    if matches:
        project = load_project(api, matches[0]["id"])
        if not project or MARKER not in (project.get("readme") or ""):
            raise RuntimeError("Matching project exists without our marker; link it manually, do not duplicate.")
        created = False
    else:
        project = api.mutate("createProjectV2", "CreateProjectV2Input",
                    {"ownerId": viewer["id"], "title": TITLE},
                    "projectV2{id url}")["projectV2"]
        # Save id immediately so a failed later step never creates a duplicate.
        index["project"] = {"id": project["id"], "url": project["url"],
                            "status": "CONFIGURING", "owner": viewer["login"]}
        INDEX.write_text(json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        api.mutate("updateProjectV2", "UpdateProjectV2Input",
                   {"projectId": project["id"], "public": False,
                    "shortDescription": "Healthcare Portal backlog, review and course handover",
                    "readme": MARKER + "\nReal tasks only. Sprint/owners/dates require team agreement. "
                              "AI simulations are not interviews, UAT or Done evidence. "
                              "Workflow: Backlog -> Ready -> In progress -> In review -> Done; Blocked. "
                              "Working guide: https://github.com/icurff/chuyende3/blob/docs/team-follow-up-3160836/docs/agile/GITHUB-PROJECT.md"},
                   "projectV2{id}")
        project = load_project(api, project["id"])
        created = True
    project_id = project["id"]
    if project["items"]["pageInfo"]["hasNextPage"]:
        raise RuntimeError("More than 100 items; stop rather than risk duplicate imports.")
    fields = {x["name"]: x for x in project["fields"]["nodes"]}
    # Preserve IDs and options; rename defaults only on a newly created board.
    status = fields["Status"]
    opts = []
    rename = {"Todo": "Backlog", "In Progress": "In progress"}
    for old in status["options"]:
        name = rename.get(old["name"], old["name"]) if created else old["name"]
        opts.append(option(name, existing=old))
    for name in STATUS:
        if name not in {x["name"] for x in opts}:
            opts.append(option(name, {"Done": "GREEN", "Blocked": "RED",
                                     "In review": "PURPLE", "In progress": "YELLOW"}.get(name, "GRAY")))
    opts.sort(key=lambda value: STATUS.index(value["name"]) if value["name"] in STATUS else len(STATUS))
    api.mutate("updateProjectV2Field", "UpdateProjectV2FieldInput",
               {"fieldId": status["id"], "singleSelectOptions": opts}, "projectV2Field{... on ProjectV2FieldCommon{id}}")
    for name, names in FIELDS.items():
        if name in fields:
            available = {x["name"] for x in fields[name].get("options", [])}
            if not set(names).issubset(available):
                raise RuntimeError("Existing field " + name + " has incompatible options; review manually.")
            continue
        api.mutate("createProjectV2Field", "CreateProjectV2FieldInput",
                   {"projectId": project_id, "name": name, "dataType": "SINGLE_SELECT",
                    "singleSelectOptions": [option(x) for x in names]},
                   "projectV2Field{... on ProjectV2FieldCommon{id}}")
    for name, kind in [("Estimate", "NUMBER"), ("Target date", "DATE")]:
        if name not in fields:
            api.mutate("createProjectV2Field", "CreateProjectV2FieldInput",
                       {"projectId": project_id, "name": name, "dataType": kind},
                       "projectV2Field{... on ProjectV2FieldCommon{id}}")
    project = load_project(api, project_id)
    fields = {x["name"]: x for x in project["fields"]["nodes"]}
    for name, layout in [("Scrum board", "BOARD_LAYOUT"), ("Product backlog", "TABLE_LAYOUT")]:
        if any(x["name"] == name for x in project["views"]["nodes"]):
            continue
        api.mutate("createProjectV2View", "CreateProjectV2ViewInput",
                   {"projectId": project_id, "name": name, "layout": layout,
                    "configuration": {"visibleFieldIds": [fields[x]["id"] for x in
                        ["Title", "Status", "Assignees", "Priority", "Workstream", "Sprint", "Estimate", "Target date"]]}},
                   "projectV2View{id name}")
    contents = {x["content"]["id"] for x in project["items"]["nodes"] if x.get("content")}
    streams = ["Product", "Team", "Research", "QA", "QA", "Backend", "QA", "Release",
               "Product", "Team", "Skills", "Team"]
    desired = [(x["node_id"], "Backlog", streams[i], "P1" if i in (8, 9, 10, 11) else "P0")
               for i, x in enumerate(index["items"])]
    for number in [7, 10, 13]:
        issue = api.request("https://api.github.com/repos/icurff/chuyende3/issues/" + str(number))
        desired.append((issue["node_id"], "Backlog", "Backend", "P0"))
    pr = api.request("https://api.github.com/repos/icurff/chuyende3/pulls/19")
    desired.append((pr["node_id"], "In review", "QA", "P0"))
    for entry in index.get("completed_items", []):
        desired.append((entry["node_id"], "Done", entry["workstream"], None))
    for entry in index.get("merged_pull_requests", []):
        stream = "Backend" if entry["number"] == 3 else "QA" if entry["number"] == 18 else "Product"
        desired.append((entry["id"], "Done", stream, None))
    added = 0
    for content_id, state, stream, priority in desired:
        if content_id in contents:
            continue  # Do not reset status or team changes on a repeat run.
        item = api.mutate("addProjectV2ItemById", "AddProjectV2ItemByIdInput",
                         {"projectId": project_id, "contentId": content_id}, "item{id}")["item"]
        for field, value in [("Status", state), ("Priority", priority),
                             ("Workstream", stream), ("Sprint", None if state == "Done" else "Backlog")]:
            if value is not None:
                set_select(api, project_id, item["id"], fields[field], value)
        contents.add(content_id)
        added += 1
    final = load_project(api, project_id)
    index["project"] = {**index.get("project", {}), "id": project_id, "url": final["url"], "owner": index.get("project", {}).get("owner", viewer["login"]),
                        "status": "CONFIGURED", "private": True,
                        "sharing": index.get("project", {}).get("sharing", "Owner must grant team project access"),
                        "items_added_this_run": added, "group_by_status_ui_check": index.get("project", {}).get("group_by_status_ui_check", "REQUIRED")}
    INDEX.write_text(json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"url": final["url"], "added": added, "configured": True,
                      "next": "Review existing team access and confirm actual Sprint dates/owners before starting work."}))

if __name__ == "__main__":
    try:
        main()
    except (RuntimeError, urllib.error.URLError) as error:
        print(str(error), file=sys.stderr)
        raise SystemExit(2)
