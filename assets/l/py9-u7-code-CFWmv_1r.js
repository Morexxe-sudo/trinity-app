import{J as t,K as e,M as n}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const o=t("py9-u7-code","Put It Online","P9.7",[e("A New Password","key",1,"Write `register(users, name, password)`. It saves the **hash** of the password in the dict `users`. If the name is already there, or if the password has fewer than 8 characters, it saves nothing and returns `False`. Otherwise, it returns `True`.",`def register(users, name, password):
    if name in users or len(password) < 8:
        return False
    users[name] = ph.hash(password)
    return True`,"A long password is better than a short one with special characters.","`ph.hash(password)` makes the hash.",{given:`from argon2 import PasswordHasher
ph = PasswordHasher()
users = {}`,then:`r = register
a = r(users, "Bo", "blue fog 90")
b = r(users, "Bo", "another one")
c = r(users, "Ida", "short")`,tests:{"a, b, c":"(True, False, False)","list(users)":"['Bo']",'ph.verify(users["Bo"], "blue fog 90")':"True"},keys:["def","register(users, name, password):","if","name in users","or","len(password)","< 8:","return","False","users[name]","ph.hash(password)","True"]}),e("Same File?","file",1,"Write `same(a, b)`. `a` and `b` are the contents of two files (bytes). Compare their SHA-256 values: `hashlib.sha256(data).hexdigest()`. Return `True` if they are equal.",`def same(a, b):
    return (hashlib.sha256(a).hexdigest()
            == hashlib.sha256(b).hexdigest())`,"Download pages often show such a value. Then you can check whether your file is complete. For this job, a fast hash is right. For passwords, it is wrong.","Calculate the value of both and compare.",{given:"import hashlib",tests:{'same(b"fog", b"fog")':"True",'same(b"fog", b"Fog")':"False"},keys:["def","same(a, b):","return","hashlib.sha256(a).hexdigest()","==","hashlib.sha256(b).hexdigest()"]}),e("Tokens That Expire","ticket",2,"Write `who(tokens, token, now)`. `tokens` is a dict: token → `(name, until)`. Return the name if the token exists and `now` is smaller than `until`. If it is too old, delete it from the dict. In all cases without a name, return `None`.",`def who(tokens, token, now):
    if token not in tokens:
        return None
    name, until = tokens[token]
    if now >= until:
        del tokens[token]
        return None
    return name`,"A stolen token is useful only for a short time if it has an end. That is why you must log in again now and then.","First: is it there? Then unpack the pair and look at the time.",{given:`T = {"k3X": ("Bo", 100),
     "p9Q": ("Ida", 50)}`,tests:{'who(T, "k3X", 60)':"'Bo'",'who(T, "p9Q", 60)':"None",'who(T, "zzz", 60)':"None",T:"{'k3X': ('Bo', 100)}"},keys:["def","who(tokens, token, now):","if","token","not in tokens:","return","None","name, until","tokens[token]","now",">= until:","del tokens[token]","name"]}),n("Secrets in the Log",2,"Before the program writes a request into the log, `safe(data)` should hide secret values. But the original dict is changed, too, and then the login fails. Repair it.",`def safe(data):
    for key in data:
        if key in SECRET:
            data[key] = "***"
    return data`,`def safe(data):
    return {key: "***" if key in SECRET else value
            for key, value in data.items()}`,"`data` is the same dict as outside, so the real password was replaced by stars. A new dict leaves the old one alone.","Build a **new** dict, or work with a copy.",{given:`SECRET = {"password", "token"}
login = {"name": "Bo",
         "password": "fog"}`,then:"shown = safe(login)",tests:{shown:"{'name': 'Bo', 'password': '***'}",login:"{'name': 'Bo', 'password': 'fog'}"},keys:["return","{key:",'"***"',"if","key","in SECRET","else","value","for key, value in","data.items()","}","data.copy()","data"]}),e("Is It Healthy?","heart",2,"Write `health(checks)`. `checks` is a dict: name → function. Call every function. If it raises an `Exception`, this part is broken. Return `(200, [])` if everything works, otherwise `(503, [names of the broken parts])`.",`def health(checks):
    bad = []
    for name, check in checks.items():
        try:
            check()
        except Exception:
            bad.append(name)
    return (503 if bad else 200), bad`,"The status 503 means “not available right now”. A watcher looks only at the number, and you look at the names.","Put only the call into the `try`, so that the loop goes on after an error.",{given:`def fine():
    return 1
def broken():
    raise OSError("no disk")`,tests:{'health({"db": fine})':"(200, [])",'health({"db": fine, "disk": broken, "mail": broken})':"(503, ['disk', 'mail'])"},keys:["def","health(checks):","bad","[]","for name, check in","checks.items():","try:","check()","except Exception:","bad.append(name)","return","503","200","if","else",","]}),e("Which Version Is Newer?","nametag",2,'Write `newest(tags)`. `tags` is a list of versions like `"1.10.0"`. Return the newest one. Be careful: 1.10 is newer than 1.9.',`def newest(tags):
    return max(tags, key=lambda t: [int(n) for n in t.split(".")])`,'As texts, `"1.9.0"` is bigger than `"1.10.0"`, because `9` comes after `1`. As lists of numbers, they are compared correctly.',"`max` takes a `key`. Turn the text into a list of numbers there.",{tests:{'newest(["1.9.0", "1.10.0", "1.2.7"])':"'1.10.0'",'newest(["2.0.0", "10.0.0"])':"'10.0.0'"},keys:["def","newest(tags):","return","max(tags,","key=lambda t:","[int(n)","for n in",'t.split(".")]',")"]}),e("Backups to Keep","backup",3,"Every night there is a new backup. Write `keep(days)`. `days` is a list of dates (`date`). Keep every backup that is **less than 7 days** older than `TODAY`. Of the older ones, keep only those from the **first day of a month**. Return them sorted, newest first.",`def keep(days):
    good = [d for d in days
            if (TODAY - d).days < 7 or d.day == 1]
    return sorted(good, reverse=True)`,"So you can go back a few days exactly, and a few years roughly, without filling the disk.","`(TODAY - d).days` is the age in days, and `d.day` is the day of the month.",{given:`from datetime import date
TODAY = date(2026, 3, 10)
D = [date.fromisoformat(d) for d in
     ("2026-03-10", "2026-03-04",
      "2026-03-03", "2026-03-01",
      "2026-02-14", "2025-12-01")]`,tests:{"[str(d) for d in keep(D)]":"['2026-03-10', '2026-03-04', '2026-03-01', '2025-12-01']","keep([])":"[]"},keys:["def","keep(days):","good","[d for d in days","if","(TODAY - d).days","< 7","or","d.day == 1","]","return","sorted(good,","reverse=True)"]}),e("A Login for the API","lock",3,'The route `/me` needs a login. Write the function `user(authorization)` with the parameter `authorization: str = Header("")`. The header looks like `Bearer k3X`. If the token is in `TOKENS`, return the name. Otherwise, raise `HTTPException(401, "please log in")`.',`def user(authorization: str = Header("")):
    token = authorization.removeprefix("Bearer ")
    if token not in TOKENS:
        raise HTTPException(401, "please log in")
    return TOKENS[token]`,"With `Depends(user)`, this check stands in front of every route that needs it, and the route itself gets a real name.",'`authorization.removeprefix("Bearer ")` leaves only the token.',{given:`from fastapi import (Depends,
    FastAPI, Header, HTTPException)
from fastapi.testclient import (
    TestClient)
app = FastAPI()
TOKENS = {"k3X": "Bo"}`,then:`@app.get("/me")
def me(name: str = Depends(user)):
    return {"name": name}
web = TestClient(app)
def go(t):
    h = {"Authorization": t}
    r = web.get("/me", headers=h)
    return r.status_code, r.json()`,tests:{'go("Bearer k3X")':"(200, {'name': 'Bo'})",'go("Bearer no")':"(401, {'detail': 'please log in'})",'web.get("/me").status_code':"401"},keys:["def","user(","authorization: str",'= Header("")',"):","token","authorization",'.removeprefix("Bearer ")',"if","not in TOKENS:","raise",'HTTPException(401, "please log in")',"return","TOKENS[token]"]})]),i=JSON.parse(`{"2b96ru6p":{"steps":[{"l":0,"f":[{"n":"main","v":[["T",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'k3X'",{"r":"2"}],["'p9Q'",{"r":"3"}]]},"2":{"t":"tuple","i":["'Bo'","100"]},"3":{"t":"tuple","i":["'Ida'","50"]}}},{"l":2,"f":[{"n":"main","v":[["T",{"r":"1"}],["who",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"who"}}}],"out":""},"2lt3pq7d":{"steps":[{"l":0,"f":[{"n":"main","v":[["fine",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"fine"}}},{"l":2,"f":[{"n":"main","v":[["fine",{"r":"1"}],["broken",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"broken"}}},{"l":4,"f":[{"n":"main","v":[["fine",{"r":"1"}],["broken",{"r":"2"}],["health",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"health"}}}],"out":""},"ae6pvq3a":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["same",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"same"}}}],"out":""},"hmve9l8z":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["TODAY",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"date","s":"datetime.date(2026, 3, 10)"}}},{"l":2,"f":[{"n":"main","v":[["TODAY",{"r":"1"}],["D",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[{"r":"3"},{"r":"4"},{"r":"5"},{"r":"6"},{"r":"7"},{"r":"8"}]},"3":{"t":"date","s":"datetime.date(2026, 3, 10)"},"4":{"t":"date","s":"datetime.date(2026, 3, 4)"},"5":{"t":"date","s":"datetime.date(2026, 3, 3)"},"6":{"t":"date","s":"datetime.date(2026, 3, 1)"},"7":{"t":"date","s":"datetime.date(2026, 2, 14)"},"8":{"t":"date","s":"datetime.date(2025, 12, 1)"}}},{"l":6,"f":[{"n":"main","v":[["TODAY",{"r":"1"}],["D",{"r":"2"}],["keep",{"r":"9"}]]}],"o":0,"h":{"9":{"t":"function","s":"keep"}}}],"out":""},"j4mpwy5w":{"steps":[{"l":0,"f":[{"n":"main","v":[["SECRET",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"set","i":["'token'","'password'"]}}},{"l":1,"f":[{"n":"main","v":[["SECRET",{"r":"1"}],["login",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"dict","k":[["'name'","'Bo'"],["'password'","'fog'"]]}}},{"l":3,"f":[{"n":"main","v":[["SECRET",{"r":"1"}],["login",{"r":"2"}],["safe",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"safe"}}},{"l":3,"f":[{"n":"main","v":[["SECRET",{"r":"1"}],["login",{"r":"2"}],["safe",{"r":"3"}]],"l":6},{"n":"safe","v":[["data",{"r":"2"}]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","rv":{"r":"4"},"h":{"4":{"t":"dict","k":[["'name'","'Bo'"],["'password'","'***'"]]}}},{"l":6,"f":[{"n":"main","v":[["SECRET",{"r":"1"}],["login",{"r":"2"}],["safe",{"r":"3"}],["shown",{"r":"4"}]]}],"o":0}],"out":""},"srubyq2c":{"steps":[{"l":0,"f":[{"n":"main","v":[["newest",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"newest"}}}],"out":""}}`);export{o as default,i as traces};
