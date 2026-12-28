import{J as t,K as e,M as r}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const i=t("py8-u4-code","Git and Teams","P8.4",[e("One Line per Commit","scroll",1,"Write `log(commits)`. A commit is a pair of a long id and a message. Return a list with one text per commit, the **newest first** (it is the last in the list): the first 7 characters of the id, a space, and the message.",`def log(commits):
    return [f"{id[:7]} {msg}"
            for id, msg in commits[::-1]]`,"This is what `git log --oneline` shows. `reversed(commits)` is also right.","Go through the list backwards, and cut the id with a slice.",{given:`done = [("9c4cab5f0e11", "Sort PDFs"),
        ("d9a203c77b42", "Add a mode")]`,tests:{"log(done)":"['d9a203c Add a mode', '9c4cab5 Sort PDFs']","log([])":"[]"},keys:["def","log(commits):","return",'f"',"[:7]","for","in","[::-1]","reversed("]}),e("Ignore These Files","trash",2,"Write `offered(files, patterns)`. It returns all files that no pattern fits. A pattern is like in `.gitignore`: `*.log` or `.env`. `fnmatch(name, pattern)` tells you whether one fits.",`def offered(files, patterns):
    return [f for f in files
            if not any(fnmatch(f, p)
                       for p in patterns)]`,"`any` stops at the first pattern that fits. With no patterns, `any` is False, so all files stay.","A file stays if it is **not** true that **any** pattern fits.",{given:"from fnmatch import fnmatch",tests:{'offered(["a.py", "b.log", ".env"], ["*.log", ".env"])':"['a.py']",'offered(["a.py"], [])':"['a.py']",'offered([], ["*"])':"[]"},keys:["def","offered(files, patterns):","return","for","in","if","not","any(","fnmatch("]}),e("All Checks","rubberstamp",2,'Write `ci(steps)`. A step is a pair of a name and a function. Run the steps in order. Return a list of lines: `"ok ruff"` if the function returns `True`, `"FAIL mypy"` if it returns `False` or crashes. After the first failure, stop.',`def ci(steps):
    out = []
    for name, run in steps:
        try:
            ok = run()
        except Exception:
            ok = False
        out.append(
            f"{'ok' if ok else 'FAIL'} {name}")
        if not ok:
            break
    return out`,"A CI server does the same with programs: exit code 0 is “ok”, everything else is a failure.","Use a loop with a `try`. A crash counts as a failure. When does the loop end?",{given:`def yes():
    return True
def no():
    return False
def boom():
    raise OSError("no disk")`,tests:{'ci([("ruff", yes), ("mypy", no), ("pytest", yes)])':"['ok ruff', 'FAIL mypy']",'ci([("ruff", yes), ("pytest", yes)])':"['ok ruff', 'ok pytest']",'ci([("build", boom), ("ruff", yes)])':"['FAIL build']"},keys:["def","ci(steps):","out","[]","for","in","try:","run()","except","Exception:","if","not","break",".append(",'f"',"return"]}),e("What Is New","clipboard",2,"Write `notes(messages)` for a release. `Add photos` becomes the line `- photos` below the line `New`. `Fix the crash` becomes `- the crash` below the line `Repaired`. All other messages are left out, and a part without messages is left out, too. Return one text, without empty lines.",`def notes(messages):
    out = []
    for title, word in (("New", "Add "),
                        ("Repaired", "Fix ")):
        found = [m for m in messages
                 if m.startswith(word)]
        if found:
            out.append(title)
            for m in found:
                out.append("- " + m[4:])
    return "\\n".join(out)`,"Good commit messages are useful again here: a program can make the release notes from them.","Do the same thing for both words. `m[4:]` is the message without `Add ` or `Fix `.",{given:`msgs = ["Add a dry run", "Fix the crash",
        "Tidy up", "Add photos"]`,tests:{"notes(msgs)":"'New\\n- a dry run\\n- photos\\nRepaired\\n- the crash'",'notes(["Fix a typo"])':"'Repaired\\n- a typo'",'notes(["Tidy up"])':"''"},keys:["def","notes(messages):","out","[]","for","in",".startswith(",'"Add "','"Fix "',"if",".append(",'"- "',"[4:]","return",'"\\n".join(']}),r("The Leftovers of a Merge",2,"Git couldn’t join two versions of this file. Repair it: we want the new price from the branch `sale`, so `price` is 4. Remove all the lines that Git added.",`<<<<<<< HEAD
price = 5
=======
price = 4
>>>>>>> sale
label = f"{price} coins"`,`price = 4
label = f"{price} coins"`,"Between `<<<<<<<` and `=======` is your version, and below that is the other one. You decide what is right, and then you remove the marks.","Three lines come from Git. And which `price` line isn’t needed any more?",{tests:{price:"4",label:"'4 coins'"}}),e("Merge Two Settings","gitbranch",3,"Write `merge(base, mine, theirs)` for three dicts: the old settings and two changed versions. For every key: if only one side changed it, take that. If both changed it to **different** values, raise a `Conflict` with the key. Keys are never added or removed.",`def merge(base, mine, theirs):
    out = {}
    for k in base:
        if mine[k] == theirs[k]:
            out[k] = mine[k]
        elif mine[k] == base[k]:
            out[k] = theirs[k]
        elif theirs[k] == base[k]:
            out[k] = mine[k]
        else:
            raise Conflict(k)
    return out`,"Git does the same for every line of a file. It needs the old version to know **who** changed something.","Compare each side with the old value. Who has changed it: nobody, one side, or both?",{given:`class Conflict(Exception):
    pass
old = {"days": 30, "log": "a", "dry": 1}`,then:`a = {"days": 90, "log": "a", "dry": 0}
b = {"days": 30, "log": "b", "dry": 0}
good = merge(old, a, b)
try:
    merge(old, a, {**old, "days": 14})
    bad = "no conflict"
except Conflict as e:
    bad = str(e)`,tests:{good:"{'days': 90, 'log': 'b', 'dry': 0}",bad:"'days'"},keys:["def","merge(base, mine, theirs):","out","{}","for","in","if","elif","else:","==","mine[k]","theirs[k]","base[k]","raise","Conflict(","return"]}),e("Your Own Git","vault",3,'Write the class `Repo`. A new one is on the branch `"main"` without commits. `commit(msg)` adds a message to the current branch. `branch(name)` makes a new branch that starts here, and goes to it. `switch(name)` goes to a branch. `log()` returns the messages of the current branch, the oldest first.',`class Repo:
    def __init__(self):
        self.now = "main"
        self.all = {"main": []}

    def commit(self, msg):
        self.all[self.now].append(msg)

    def branch(self, name):
        self.all[name] = self.log()
        self.now = name

    def switch(self, name):
        self.now = name

    def log(self):
        return self.all[self.now].copy()`,"The new branch needs a **copy** of the list. Otherwise both branches would share it, and every commit would appear on both.","Store a dict from the name of a branch to a list of messages. What must `branch` copy?",{then:`r = Repo()
r.commit("Sort PDFs")
r.branch("quiet")
r.commit("Add a mode")
q = r.log()
r.switch("main")
r.commit("Repair")`,tests:{q:"['Sort PDFs', 'Add a mode']","r.log()":"['Sort PDFs', 'Repair']","Repo().log()":"[]"},keys:["class","Repo:","def","__init__(self):","self.now","self.all",'{"main": []}',"commit(self, msg):","branch(self, name):","switch(self, name):","log(self):",".append(",".copy()","return"]})]),a=JSON.parse(`{"1kj2idy4m":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["offered",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"offered"}}}],"out":""},"jaet55dh":{"steps":[{"l":0,"f":[{"n":"main","v":[["Repo",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Repo"}}},{"l":1,"f":[{"n":"main","v":[["Repo",{"r":"1"}]],"l":17},{"n":"Repo.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Repo","k":[]}}},{"l":2,"o":0,"h":{"2":{"t":"Repo","k":[["now","'main'"]]}}},{"l":3,"o":0,"e":"return","h":{"2":{"t":"Repo","k":[["now","'main'"],["all",{"r":"3"}]]},"3":{"t":"dict","k":[["'main'",{"r":"4"}]]},"4":{"t":"list","i":[]}}},{"l":17,"f":[{"n":"main","v":[["Repo",{"r":"1"}],["r",{"r":"2"}]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["Repo",{"r":"1"}],["r",{"r":"2"}]],"l":18},{"n":"Repo.commit","v":[["self",{"r":"2"}],["msg","'Sort PDFs'"]]}],"o":0,"e":"call"},{"l":6,"o":0,"e":"return","h":{"4":{"t":"list","i":["'Sort PDFs'"]}}},{"l":18,"f":[{"n":"main","v":[["Repo",{"r":"1"}],["r",{"r":"2"}]]}],"o":0},{"l":8,"f":[{"n":"main","v":[["Repo",{"r":"1"}],["r",{"r":"2"}]],"l":19},{"n":"Repo.branch","v":[["self",{"r":"2"}],["name","'quiet'"]]}],"o":0,"e":"call"},{"l":15,"f":[0,{"n":"Repo.branch","v":[["self",{"r":"2"}],["name","'quiet'"]],"l":9},{"n":"Repo.log","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":16,"o":0,"e":"return","rv":{"r":"5"},"h":{"5":{"t":"list","i":["'Sort PDFs'"]}}},{"l":9,"f":[0,{"n":"Repo.branch","v":[["self",{"r":"2"}],["name","'quiet'"]]}],"o":0,"h":{"3":{"t":"dict","k":[["'main'",{"r":"4"}],["'quiet'",{"r":"5"}]]}}},{"l":10,"o":0,"e":"return","h":{"2":{"t":"Repo","k":[["now","'quiet'"],["all",{"r":"3"}]]}}},{"l":19,"f":[{"n":"main","v":[["Repo",{"r":"1"}],["r",{"r":"2"}]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["Repo",{"r":"1"}],["r",{"r":"2"}]],"l":20},{"n":"Repo.commit","v":[["self",{"r":"2"}],["msg","'Add a mode'"]]}],"o":0,"e":"call"},{"l":6,"o":0,"e":"return","h":{"5":{"t":"list","i":["'Sort PDFs'","'Add a mode'"]}}},{"l":20,"f":[{"n":"main","v":[["Repo",{"r":"1"}],["r",{"r":"2"}]]}],"o":0},{"l":15,"f":[{"n":"main","v":[["Repo",{"r":"1"}],["r",{"r":"2"}]],"l":21},{"n":"Repo.log","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":16,"o":0,"e":"return","rv":{"r":"6"},"h":{"6":{"t":"list","i":["'Sort PDFs'","'Add a mode'"]}}},{"l":21,"f":[{"n":"main","v":[["Repo",{"r":"1"}],["r",{"r":"2"}],["q",{"r":"6"}]]}],"o":0},{"l":12,"f":[{"n":"main","v":[["Repo",{"r":"1"}],["r",{"r":"2"}],["q",{"r":"6"}]],"l":22},{"n":"Repo.switch","v":[["self",{"r":"2"}],["name","'main'"]]}],"o":0,"e":"call"},{"l":13,"o":0,"e":"return","h":{"2":{"t":"Repo","k":[["now","'main'"],["all",{"r":"3"}]]}}},{"l":22,"f":[{"n":"main","v":[["Repo",{"r":"1"}],["r",{"r":"2"}],["q",{"r":"6"}]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["Repo",{"r":"1"}],["r",{"r":"2"}],["q",{"r":"6"}]],"l":23},{"n":"Repo.commit","v":[["self",{"r":"2"}],["msg","'Repair'"]]}],"o":0,"e":"call"},{"l":6,"o":0,"e":"return","h":{"4":{"t":"list","i":["'Sort PDFs'","'Repair'"]}}},{"l":23,"f":[{"n":"main","v":[["Repo",{"r":"1"}],["r",{"r":"2"}],["q",{"r":"6"}]]}],"o":0}],"out":""},"mag8mz4o":{"steps":[{"l":0,"f":[{"n":"main","v":[["done",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[{"r":"2"},{"r":"3"}]},"2":{"t":"tuple","i":["'9c4cab5f0e11'","'Sort PDFs'"]},"3":{"t":"tuple","i":["'d9a203c77b42'","'Add a mode'"]}}},{"l":2,"f":[{"n":"main","v":[["done",{"r":"1"}],["log",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"log"}}}],"out":""},"nf9yw5y":{"steps":[{"l":0,"f":[{"n":"main","v":[["price","4"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["price","4"],["label","'4 coins'"]]}],"o":0}],"out":""},"qqaq8pgl":{"steps":[{"l":0,"f":[{"n":"main","v":[["Conflict",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Conflict"}}},{"l":2,"f":[{"n":"main","v":[["Conflict",{"r":"1"}],["old",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"dict","k":[["'days'","30"],["'log'","'a'"],["'dry'","1"]]}}},{"l":3,"f":[{"n":"main","v":[["Conflict",{"r":"1"}],["old",{"r":"2"}],["merge",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"merge"}}},{"l":15,"f":[{"n":"main","v":[["Conflict",{"r":"1"}],["old",{"r":"2"}],["merge",{"r":"3"}],["a",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"dict","k":[["'days'","90"],["'log'","'a'"],["'dry'","0"]]}}},{"l":16,"f":[{"n":"main","v":[["Conflict",{"r":"1"}],["old",{"r":"2"}],["merge",{"r":"3"}],["a",{"r":"4"}],["b",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"dict","k":[["'days'","30"],["'log'","'b'"],["'dry'","0"]]}}},{"l":3,"f":[{"n":"main","v":[["Conflict",{"r":"1"}],["old",{"r":"2"}],["merge",{"r":"3"}],["a",{"r":"4"}],["b",{"r":"5"}]],"l":17},{"n":"merge","v":[["base",{"r":"2"}],["mine",{"r":"4"}],["theirs",{"r":"5"}]]}],"o":0,"e":"call"},{"l":4,"f":[0,{"n":"merge","v":[["base",{"r":"2"}],["mine",{"r":"4"}],["theirs",{"r":"5"}],["out",{"r":"6"}]]}],"o":0,"h":{"6":{"t":"dict","k":[]}}},{"l":5,"f":[0,{"n":"merge","v":[["base",{"r":"2"}],["mine",{"r":"4"}],["theirs",{"r":"5"}],["out",{"r":"6"}],["k","'days'"]]}],"o":0,"t":[5,1],"b":1},{"l":6,"o":0,"t":[5,1],"b":0},{"l":8,"o":0,"t":[5,1],"b":0},{"l":10,"o":0,"t":[5,1],"b":1},{"l":11,"o":0,"t":[5,1],"h":{"6":{"t":"dict","k":[["'days'","90"]]}}},{"l":5,"f":[0,{"n":"merge","v":[["base",{"r":"2"}],["mine",{"r":"4"}],["theirs",{"r":"5"}],["out",{"r":"6"}],["k","'log'"]]}],"o":0,"t":[5,2],"b":1},{"l":6,"o":0,"t":[5,2],"b":0},{"l":8,"o":0,"t":[5,2],"b":1},{"l":9,"o":0,"t":[5,2],"h":{"6":{"t":"dict","k":[["'days'","90"],["'log'","'b'"]]}}},{"l":5,"f":[0,{"n":"merge","v":[["base",{"r":"2"}],["mine",{"r":"4"}],["theirs",{"r":"5"}],["out",{"r":"6"}],["k","'dry'"]]}],"o":0,"t":[5,3],"b":1},{"l":6,"o":0,"t":[5,3],"b":1},{"l":7,"o":0,"t":[5,3],"h":{"6":{"t":"dict","k":[["'days'","90"],["'log'","'b'"],["'dry'","0"]]}}},{"l":5,"o":0,"b":0},{"l":14,"o":0,"e":"return","rv":{"r":"6"}},{"l":17,"f":[{"n":"main","v":[["Conflict",{"r":"1"}],["old",{"r":"2"}],["merge",{"r":"3"}],["a",{"r":"4"}],["b",{"r":"5"}],["good",{"r":"6"}]]}],"o":0},{"l":18,"o":0},{"l":3,"f":[{"n":"main","v":[["Conflict",{"r":"1"}],["old",{"r":"2"}],["merge",{"r":"3"}],["a",{"r":"4"}],["b",{"r":"5"}],["good",{"r":"6"}]],"l":19},{"n":"merge","v":[["base",{"r":"2"}],["mine",{"r":"4"}],["theirs",{"r":"7"}]]}],"o":0,"e":"call","h":{"7":{"t":"dict","k":[["'days'","14"],["'log'","'a'"],["'dry'","1"]]}}},{"l":4,"f":[0,{"n":"merge","v":[["base",{"r":"2"}],["mine",{"r":"4"}],["theirs",{"r":"7"}],["out",{"r":"8"}]]}],"o":0,"h":{"8":{"t":"dict","k":[]}}},{"l":5,"f":[0,{"n":"merge","v":[["base",{"r":"2"}],["mine",{"r":"4"}],["theirs",{"r":"7"}],["out",{"r":"8"}],["k","'days'"]]}],"o":0,"t":[5,1],"b":1},{"l":6,"o":0,"t":[5,1],"b":0},{"l":8,"o":0,"t":[5,1],"b":0},{"l":10,"o":0,"t":[5,1],"b":0},{"l":13,"o":0,"t":[5,1],"e":"exc","err":"Conflict: days"},{"l":19,"f":[{"n":"main","v":[["Conflict",{"r":"1"}],["old",{"r":"2"}],["merge",{"r":"3"}],["a",{"r":"4"}],["b",{"r":"5"}],["good",{"r":"6"}]]}],"o":0,"e":"exc","err":"Conflict: days"},{"l":21,"f":[{"n":"main","v":[["Conflict",{"r":"1"}],["old",{"r":"2"}],["merge",{"r":"3"}],["a",{"r":"4"}],["b",{"r":"5"}],["good",{"r":"6"}],["e",{"r":"9"}]]}],"o":0,"e":"catch","err":"Conflict: days","h":{"9":{"t":"Conflict","s":"days"}}},{"l":22,"f":[{"n":"main","v":[["Conflict",{"r":"1"}],["old",{"r":"2"}],["merge",{"r":"3"}],["a",{"r":"4"}],["b",{"r":"5"}],["good",{"r":"6"}],["bad","'days'"]]}],"o":0}],"out":""},"qxy8eobk":{"steps":[{"l":0,"f":[{"n":"main","v":[["msgs",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'Add a dry run'","'Fix the crash'","'Tidy up'","'Add photos'"]}}},{"l":2,"f":[{"n":"main","v":[["msgs",{"r":"1"}],["notes",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"notes"}}}],"out":""},"y8qq5e9v":{"steps":[{"l":0,"f":[{"n":"main","v":[["yes",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"yes"}}},{"l":2,"f":[{"n":"main","v":[["yes",{"r":"1"}],["no",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"no"}}},{"l":4,"f":[{"n":"main","v":[["yes",{"r":"1"}],["no",{"r":"2"}],["boom",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"boom"}}},{"l":6,"f":[{"n":"main","v":[["yes",{"r":"1"}],["no",{"r":"2"}],["boom",{"r":"3"}],["ci",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"ci"}}}],"out":""}}`);export{i as default,a as traces};
