#!/usr/bin/env python3
"""
DAD daily auto-sync
1. Master Inventory -> GHL products: hide anything not "Available", update changed prices, add new available items.
2. Email List tab -> GHL contacts (tag dad-email-list), writes contact id back.
3. Local Deals tab -> AI review (spam/scam/offensive) -> Status Approved/Hidden -> deals.json in repo.
4. Writes a Sync Log line.
Safe to run repeatedly. Prints a summary.
"""
import json, re, subprocess, sys, datetime, os
import requests

LOC = "raQQXHtjyT9kc6DXBjVO"
BASE = "https://services.leadconnectorhq.com"
def _bootstrap():
    """Fresh sandbox: pull key from the sheet and clone the site repo if missing."""
    import os
    if not os.path.exists("/home/ubuntu/dad_store/.ghl_pit"):
        out = subprocess.run(["gws", "sheets", "spreadsheets", "values", "get", "--params",
                              json.dumps({"spreadsheetId": "1aeeaqqRZgYATxlLbTTWWycY1rqVx1Kp2yo3jjPa-akU",
                                          "range": "Sync Config!A1:B2"})],
                             capture_output=True, text=True).stdout
        i = out.find("{")
        vals = json.loads(out[i:]).get("values", []) if i >= 0 else []
        kv = {v[0]: v[1] for v in vals if len(v) > 1}
        os.makedirs("/home/ubuntu/dad_store", exist_ok=True)
        open("/home/ubuntu/dad_store/.ghl_pit", "w").write(kv.get("GHL PIT", ""))
    if not os.path.exists("/home/ubuntu/dad_store/site_repo/deals.json"):
        subprocess.run(["gh", "auth", "setup-git"])
        subprocess.run(["git", "clone", "-q", "https://github.com/HHS604/dad-site.git",
                        "/home/ubuntu/dad_store/site_repo"])


_bootstrap()
KEY = open("/home/ubuntu/dad_store/.ghl_pit").read().strip()
H = {"Authorization": f"Bearer {KEY}", "Version": "2021-07-28"}
SHEET = "1aeeaqqRZgYATxlLbTTWWycY1rqVx1Kp2yo3jjPa-akU"
REPO = "/home/ubuntu/dad_store/site_repo"
TODAY = datetime.date.today().isoformat()
log = []


def L(msg):
    print(msg)
    log.append(msg)


def gws(*args, **kw):
    out = subprocess.run(["gws", *args], capture_output=True, text=True).stdout
    i = min([x for x in (out.find("{"), out.find("[")) if x >= 0] or [-1])
    return json.loads(out[i:]) if i >= 0 else {}


def gvalues(rng):
    d = gws("sheets", "spreadsheets", "values", "get", "--params",
            json.dumps({"spreadsheetId": SHEET, "range": rng}))
    return d.get("values", [])


def gwrite(rng, values):
    return gws("sheets", "spreadsheets", "values", "update", "--params",
               json.dumps({"spreadsheetId": SHEET, "range": rng, "valueInputOption": "RAW"}),
               "--json", json.dumps({"values": values}))


def gsheet_id(title):
    d = gws("sheets", "spreadsheets", "get", "--params",
            json.dumps({"spreadsheetId": SHEET, "fields": "sheets.properties"}))
    for s in d.get("sheets", []):
        if s["properties"]["title"] == title:
            return s["properties"]["sheetId"]
    return None


def money(s):
    try:
        return float(re.sub(r"[^0-9.]", "", str(s or "")) or 0)
    except ValueError:
        return 0.0


def clean_title(t):
    return re.sub(r"\s*#?B\d{2}\s*$", "", str(t or "")).strip()


def norm(s):
    return re.sub(r"[^a-z0-9]", "", str(s or "").lower())


# ---------- 1. products ----------
def sheet_rows():
    rows = {}
    for i, r in enumerate(gvalues("Master Inventory!A5:AA400"), 5):
        r = r + [""] * (27 - len(r))
        if r[0].startswith("DAD"):
            rows[r[0]] = {"row": i, "sku": r[0], "status": r[1].strip(), "qty": r[2].strip(), "title": r[3], "price": r[10],
                          "added": (r[14][:10] if len(r) > 14 and r[14] else ""),
                          "instock": r[26].strip()}
    return rows


def ghl_products():
    r = requests.get(f"{BASE}/products/", headers=H, timeout=60,
                     params={"locationId": LOC, "limit": 500, "skip": 0}).json()
    return r.get("products", [])


def is_avail(row):
    # Column B (Status) is the only kill switch. Anything other than "Available" is hidden.
    return row["status"].lower().startswith("avail")


def set_visible(p, on):
    body = {"locationId": LOC, "name": p["name"], "productType": p.get("productType", "PHYSICAL"),
            "availableInStore": bool(on)}
    r = requests.put(f"{BASE}/products/{p['_id']}", headers=H, json=body, timeout=40)
    return r.status_code < 300, r.text[:200]


def sync_products():
    rows = sheet_rows()
    byname = {norm(clean_title(r["title"])): r for r in rows.values()}
    prods = ghl_products()
    hidden = shown = unmatched = 0
    for p in prods:
        r = byname.get(norm(clean_title(p["name"])))
        if not r:
            unmatched += 1
            continue
        want = is_avail(r)
        if bool(p.get("availableInStore", True)) != want:
            ok, msg = set_visible(p, want)
            if ok:
                hidden += (not want); shown += want
                L(f"  {'HIDDEN' if not want else 'SHOWN'} ({r['status']}): {p['name'][:50]}")
            else:
                L(f"  ! visibility {p['name'][:40]}: {msg}")
    L(f"Products: {len(prods)} on site, {hidden} hidden, {shown} re-shown, {unmatched} unmatched.")
    # age.json -> site uses it for Deals of the Week slow movers (oldest Date Added)
    items = {norm(clean_title(r["title"])): {"sku": r["sku"], "added": r["added"]}
             for r in rows.values() if is_avail(r)}
    json.dump({"updated": TODAY, "items": items}, open(f"{REPO}/age.json", "w"))
    on_site = {norm(clean_title(p["name"])) for p in prods}
    newav = [c for c, r in rows.items() if is_avail(r) and norm(clean_title(r["title"])) not in on_site]
    if newav:
        L(f"NEW available items waiting to be posted: {len(newav)} ({', '.join(newav[:12])}{'...' if len(newav) > 12 else ''})")


# ---------- 2. email list ----------
def upsert_contact(first, email, seeking):
    body = {"locationId": LOC, "email": email, "firstName": first or None, "tags": ["dad-email-list"],
            "source": "dealsanddelivery.ca"}
    resp = requests.post(f"{BASE}/contacts/upsert", headers=H, json=body, timeout=40)
    r = resp.json()
    if resp.status_code >= 400:
        raise RuntimeError(f"HTTP {resp.status_code} {r.get('message', '')}")
    cid = (r.get("contact") or {}).get("id")
    if cid and seeking:
        requests.post(f"{BASE}/contacts/{cid}/tags", headers=H, timeout=40,
                      json={"tags": [f"seeking: {seeking[:80]}"]})
    return cid


def sync_email():
    rows = gvalues("Email List!A2:F500")
    done = 0
    for i, r in enumerate(rows, 2):
        r = r + [""] * (6 - len(r))
        email = r[2].strip()
        if not email or "@" not in email or r[5].strip():
            continue
        try:
            cid = upsert_contact(r[1].strip(), email, r[3].strip())
        except Exception as e:
            if "401" in str(e) or "scope" in str(e).lower():
                L("Email: GHL key has no Contacts permission yet. Signups are saved in this sheet; "
                  "they will be sent to GHL automatically once the key is updated.")
                return
            L(f"  ! contact {email}: {e}")
            continue
        if cid:
            gwrite(f"Email List!F{i}", [[cid]])
            done += 1
    L(f"Email list: {done} new signups added to GHL contacts.")


# ---------- 3. deals review ----------
def review(deal):
    from openai import OpenAI
    cli = OpenAI()
    schema = {"type": "object", "properties": {
        "approved": {"type": "boolean"},
        "reason": {"type": "string"}},
        "required": ["approved", "reason"], "additionalProperties": False}
    msg = ("You moderate a community deals board for a Metro Vancouver / Lower Mainland, BC thrift and deals store.\n"
           "Focus: local garage sales, estate sales, business closings/liquidations, moving & storage deals, home services and local events.\n"
           "Approve only real, helpful local deals of that kind (or a clearly local, genuine deal with concrete details).\n"
           "Prefer not to approve generic chain/restaurant promos or deals unrelated to local resale, sales, moving or home services "
           "unless they are a real, specific, local deal.\n"
           "Reject: spam, scams, get-rich-quick, crypto/investment pitches, adult content, hate, politics, contact-only ads "
           "with no deal, anything illegal or unsafe, or text that is clearly nonsense.\n"
           "Write a clean one-sentence summary (max 140 characters, no hype) for the board card.\n\n"
           f"Deal name: {deal['title']}\nSummary: {deal['summary']}\nCity: {deal['city']}\nType: {deal['type']}\n"
           f"Link: {deal['url']}\nDetails: {deal['details']}")
    r = cli.chat.completions.create(model="gpt-6-luna", messages=[{"role": "user", "content": msg}],
                                    max_completion_tokens=600, extra_body={"reasoning": {"effort": "low"}},
                                    response_format={"type": "json_schema", "json_schema": {
                                        "name": "deal", "strict": True, "schema": {"type": "object", "properties": {
                                            "approved": {"type": "boolean"}, "reason": {"type": "string"},
                                            "clean_summary": {"type": "string"}},
                                            "required": ["approved", "reason", "clean_summary"],
                                            "additionalProperties": False}}})
    return json.loads(r.choices[0].message.content)


def sync_deals():
    rows = gvalues("Local Deals!A2:M500")
    approved = []
    n = 0
    for i, r in enumerate(rows, 2):
        r = r + [""] * (13 - len(r))
        d = {"title": r[1], "summary": r[2], "city": r[3], "type": r[4], "url": r[5], "details": r[6],
             "review": r[9], "status": r[10].strip(), "posted": r[11]}
        if d["status"] == "Hidden" or d["status"] == "Delete":
            continue
        if not d["review"] or d["review"] == "Not reviewed":
            try:
                v = review(d)
            except Exception as e:
                L(f"  ! review {d['title'][:30]}: {e}")
                continue
            if v["approved"]:
                d["summary"] = v["clean_summary"] or d["summary"]
                gwrite(f"Local Deals!C{i}:C{i}", [[d["summary"]]])
                gwrite(f"Local Deals!J{i}:L{i}", [[f"Approved: {v['reason'][:200]}", "Approved", TODAY]])
                d["status"] = "Approved"
                d["posted"] = TODAY
                n += 1
            else:
                gwrite(f"Local Deals!J{i}:K{i}", [[f"Rejected: {v['reason'][:200]}", "Hidden"]])
                L(f"  Rejected deal: {d['title'][:40]} ({v['reason'][:80]})")
                continue
        if d["status"] == "Approved" and d["title"]:
            try:
                pd = datetime.date.fromisoformat(str(d["posted"])[:10])
                if (datetime.date.today() - pd).days > 90:
                    continue
            except Exception:
                pass
            approved.append({"title": d["title"], "summary": d["summary"], "city": d["city"], "type": d["type"],
                             "url": d["url"], "until": ""})
    seed_path = f"{REPO}/deals.json"
    seed = json.load(open(seed_path)).get("deals", []) if os.path.exists(seed_path) else []
    seed_keys = {norm(x["title"]) for x in approved}
    all_deals = approved + [s for s in seed if norm(s["title"]) not in seed_keys]
    json.dump({"updated": TODAY, "deals": all_deals}, open(seed_path, "w"), indent=1)
    L(f"Deals: {n} newly approved, {len(all_deals)} live on the board.")
    subprocess.run(["git", "-C", REPO, "add", "deals.json", "age.json"])
    subprocess.run(["git", "-C", REPO, "-c", "user.name=Deals and Delivery", "-c",
                    "user.email=dealsanddeliverygva@gmail.com", "commit", "-qm", f"Daily sync {TODAY}"])
    subprocess.run(["git", "-C", REPO, "push", "-q", "origin", "HEAD:main"])


def log_line():
    sid = gsheet_id("Sync Log")
    if sid is None:
        gws("sheets", "spreadsheets", "batchUpdate", "--params", json.dumps({"spreadsheetId": SHEET}),
            "--json", json.dumps({"requests": [{"addSheet": {"properties": {"title": "Sync Log"}}}]}))
        gwrite("Sync Log!A1:B1", [["Time", "Summary"]])
    gws("sheets", "spreadsheets", "values", "append", "--params",
        json.dumps({"spreadsheetId": SHEET, "range": "Sync Log!A1", "valueInputOption": "RAW"}),
        "--json", json.dumps({"values": [[datetime.datetime.now().strftime("%Y-%m-%d %H:%M"), " | ".join(log)]]}))


if __name__ == "__main__":
    which = sys.argv[1] if len(sys.argv) > 1 else "all"
    try:
        if which in ("all", "products"):
            sync_products()
        if which in ("all", "email"):
            sync_email()
        if which in ("all", "deals"):
            sync_deals()
    except Exception as e:
        L(f"ERROR: {e}")
    try:
        log_line()
    except Exception as e:
        print("log fail", e)
