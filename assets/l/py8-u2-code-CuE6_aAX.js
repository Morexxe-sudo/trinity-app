import{J as t,K as e,M as n}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const o=t("py8-u2-code","Projects and Packages","P8.2",[e("What Does It Need","scroll",1,"Read the TOML text. Store the name of the project in `name`, and the **number** of its dependencies in `n`.",`project = tomllib.loads(text)["project"]
name = project["name"]
n = len(project["dependencies"])`,"TOML becomes a normal dict. `[project]` is the first key.","You have a text, so use `loads`. In which group are both values?",{given:`import tomllib
text = """
[project]
name = "butler"
dependencies = ["rich>=15", "httpx"]
"""`,tests:{name:"'butler'",n:"2"},need:[{re:"\\btext\\b",say:"Read both values from `text`."}],then:"print(name, n)",keys:["project","tomllib.loads(","text",'["project"]',"name",'["name"]',"n","len(",'["dependencies"]']}),e("The Newest One","app",1,'Write `newest(versions)`. It returns the newest version of a list of texts: from `["2.9", "2.10", "2.1"]` it is `"2.10"`.',`def newest(versions):
    return max(versions, key=parts)

def parts(v):
    return [int(n) for n in v.split(".")]`,'As texts, `"2.9"` would win. As lists of numbers, 10 is more than 9.','`max` can take a `key`. What must the key give for `"2.10"`, so that 10 is more than 9?',{tests:{'newest(["2.9", "2.10", "2.1"])':"'2.10'",'newest(["1.0.9", "1.0.10", "0.99"])':"'1.0.10'"},keys:["def","newest(versions):","return","max(","key=","lambda v:","int(","for","in",'.split(".")']}),e("Next Version","rubberstamp",2,'Write `bump(version, what)`. `"patch"` raises the last number, `"minor"` the middle one, `"major"` the first. The numbers after it go back to 0: `bump("2.4.1", "minor")` gives `"2.5.0"`.',`def bump(version, what):
    a, b, c = map(int, version.split("."))
    if what == "major":
        a, b, c = a + 1, 0, 0
    elif what == "minor":
        b, c = b + 1, 0
    else:
        c += 1
    return f"{a}.{b}.{c}"`,"A repair is a patch, something new is minor, and if something old breaks, it is major.","Unpack the three numbers. Which numbers go back to 0 in each case?",{tests:{'bump("2.4.1", "patch")':"'2.4.2'",'bump("2.4.1", "minor")':"'2.5.0'",'bump("2.9.9", "major")':"'3.0.0'",'bump("1.9.0", "minor")':"'1.10.0'"},keys:["def","bump(version, what):","a, b, c",'.split(".")',"int(","if","elif","else:",'"major"','"minor"',"+ 1","return",'f"']}),e("What Has Changed","lock",2,'Two lock files are dicts from a package to its version. Write `changes(old, new)`. It returns a sorted list of texts: `"+ rich 15.0"` for a new package, `"- six"` for a removed one, and `"~ httpx 0.27 -> 0.28"` for a new version.',`def changes(old, new):
    out = []
    for p in old | new:
        if p not in old:
            out.append(f"+ {p} {new[p]}")
        elif p not in new:
            out.append(f"- {p}")
        elif old[p] != new[p]:
            out.append(
                f"~ {p} {old[p]} -> {new[p]}")
    return sorted(out)`,"`old | new` has the names from both dicts, each one once. Packages with the same version are left out.","Go through all the names from both dicts: `old | new`. There are three cases.",{given:`a = {"rich": "14", "six": "1.1",
     "httpx": "0.27"}
b = {"rich": "14", "ruff": "0.9",
     "httpx": "0.28"}`,tests:{"changes(a, b)":"['+ ruff 0.9', '- six', '~ httpx 0.27 -> 0.28']","changes(a, a)":"[]"},keys:["def","changes(old, new):","for","in","old | new","if","elif","not in","!=",".append(",'f"',"return","sorted("]}),n("Version 10 Is Not Older",2,'`newer(a, b)` should be `True` if version `a` is newer. But for `"3.10"` and `"3.9"`, it says `False`.',`def newer(a, b):
    return a > b`,`def newer(a, b):
    x = [int(n) for n in a.split(".")]
    y = [int(n) for n in b.split(".")]
    return x > y`,'Texts are compared letter by letter, and `"1"` is smaller than `"9"`. As lists of numbers, `[3, 10]` is bigger than `[3, 9]`.',"Cut both versions at the points, and compare numbers.",{tests:{'newer("3.10", "3.9")':"True",'newer("3.9", "3.10")':"False",'newer("2.0", "1.12.5")':"True"}}),e("Is It Allowed","shield",3,'Write `allowed(version, rule)`. A rule is a text like `">=14.1,<15"`. There are the signs `>=`, `<` and `==`, and every part must be true. Compare the numbers: `14.10` is newer than `14.1`.',`def allowed(version, rule):
    v = parts(version)
    for r in rule.split(","):
        if r.startswith(">="):
            ok = v >= parts(r[2:])
        elif r.startswith("=="):
            ok = v == parts(r[2:])
        else:
            ok = v < parts(r[1:])
        if not ok:
            return False
    return True`,"uv and pip do the same for every package. The real rules have some more signs.","Split the rule at the commas. Each part starts with a sign, and the version comes after it.",{given:`def parts(v):
    return [int(n) for n in v.split(".")]`,tests:{'allowed("14.1", ">=14.1,<15")':"True",'allowed("14.10", ">=14.9,<15")':"True",'allowed("15.0", ">=14.1,<15")':"False",'allowed("2.0", "==2.0")':"True"},keys:["def","allowed(version, rule):","parts(","for","in",'.split(",")',"if","elif","else:",".startswith(",'">="','"=="','"<"',"[2:]","[1:]","return","True","False"]}),e("Install Order","layers",3,"`needs` says which packages each package needs. Write `order(needs)`: a list with all packages, where every package comes **after** the ones it needs. If two are possible, take them in alphabetical order. If they need each other in a circle, raise a `ValueError`.",`def order(needs):
    done = []
    left = sorted(needs)
    while left:
        ready = [p for p in left
                 if all(n in done
                        for n in needs[p])]
        if not ready:
            raise ValueError("circle")
        done.append(ready[0])
        left.remove(ready[0])
    return done`,"In every round, you take a package whose needs are all installed already. If nobody is ready, there must be a circle.","In each round: which packages have everything they need? Take the first one. What if there is none?",{given:`needs = {"butler": ["rich", "httpx"],
         "rich": ["pygments"],
         "httpx": [], "pygments": []}`,then:`try:
    order({"a": ["b"], "b": ["a"]})
except ValueError:
    print("They need each other.")`,out:"They need each other.",tests:{"order(needs)":"['httpx', 'pygments', 'rich', 'butler']","order({})":"[]"},keys:["def","order(needs):","done","left","sorted(","while","for","in","if","all(","not","raise","ValueError(",".append(",".remove(","return"]})]),i=JSON.parse(`{"1fxsqo566":{"steps":[{"l":0,"f":[{"n":"main","v":[["bump",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"bump"}}}],"out":""},"1vjyt4bbq":{"steps":[{"l":0,"f":[{"n":"main","v":[["a",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'rich'","'14'"],["'six'","'1.1'"],["'httpx'","'0.27'"]]}}},{"l":2,"f":[{"n":"main","v":[["a",{"r":"1"}],["b",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"dict","k":[["'rich'","'14'"],["'ruff'","'0.9'"],["'httpx'","'0.28'"]]}}},{"l":4,"f":[{"n":"main","v":[["a",{"r":"1"}],["b",{"r":"2"}],["changes",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"changes"}}}],"out":""},"a8ptz433":{"steps":[{"l":0,"f":[{"n":"main","v":[["newer",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"newer"}}}],"out":""},"boddprei":{"steps":[{"l":0,"f":[{"n":"main","v":[["needs",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'butler'",{"r":"2"}],["'rich'",{"r":"3"}],["'httpx'",{"r":"4"}],["'pygments'",{"r":"5"}]]},"2":{"t":"list","i":["'rich'","'httpx'"]},"3":{"t":"list","i":["'pygments'"]},"4":{"t":"list","i":[]},"5":{"t":"list","i":[]}}},{"l":3,"f":[{"n":"main","v":[["needs",{"r":"1"}],["order",{"r":"6"}]]}],"o":0,"h":{"6":{"t":"function","s":"order"}}},{"l":15,"o":0},{"l":3,"f":[{"n":"main","v":[["needs",{"r":"1"}],["order",{"r":"6"}]],"l":16},{"n":"order","v":[["needs",{"r":"7"}]]}],"o":0,"e":"call","h":{"7":{"t":"dict","k":[["'a'",{"r":"8"}],["'b'",{"r":"9"}]]},"8":{"t":"list","i":["'b'"]},"9":{"t":"list","i":["'a'"]}}},{"l":4,"f":[0,{"n":"order","v":[["needs",{"r":"7"}],["done",{"r":"10"}]]}],"o":0,"h":{"10":{"t":"list","i":[]}}},{"l":5,"f":[0,{"n":"order","v":[["needs",{"r":"7"}],["left",{"r":"11"}],["done",{"r":"10"}]]}],"o":0,"h":{"11":{"t":"list","i":["'a'","'b'"]}}},{"l":6,"o":0,"t":[6,1],"b":1},{"l":7,"f":[0,{"n":"order","v":[["needs",{"r":"7"}],["left",{"r":"11"}],["ready",{"r":"12"}],["done",{"r":"10"}]]}],"o":0,"t":[6,1],"h":{"12":{"t":"list","i":[]}}},{"l":10,"o":0,"t":[6,1],"b":1},{"l":11,"o":0,"t":[6,1],"e":"exc","err":"ValueError: circle"},{"l":16,"f":[{"n":"main","v":[["needs",{"r":"1"}],["order",{"r":"6"}]]}],"o":0,"e":"exc","err":"ValueError: circle"},{"l":17,"o":0,"e":"catch","err":"ValueError: circle"},{"l":18,"o":22}],"out":"They need each other.\\n"},"pbcciq5o":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["text","'\\\\n[project]\\\\nname = \\"butler\\"\\\\ndepen…'"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["text","'\\\\n[project]\\\\nname = \\"butler\\"\\\\ndepen…'"],["project",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'name'","'butler'"],["'dependencies'",{"r":"2"}]]},"2":{"t":"list","i":["'rich>=15'","'httpx'"]}}},{"l":7,"f":[{"n":"main","v":[["text","'\\\\n[project]\\\\nname = \\"butler\\"\\\\ndepen…'"],["project",{"r":"1"}],["name","'butler'"]]}],"o":0},{"l":8,"f":[{"n":"main","v":[["text","'\\\\n[project]\\\\nname = \\"butler\\"\\\\ndepen…'"],["project",{"r":"1"}],["name","'butler'"],["n","2"]]}],"o":0},{"l":9,"o":9}],"out":"butler 2\\n"},"pebjsj36":{"steps":[{"l":0,"f":[{"n":"main","v":[["newest",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"newest"}}},{"l":3,"f":[{"n":"main","v":[["newest",{"r":"1"}],["parts",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"parts"}}}],"out":""},"ue56kvai":{"steps":[{"l":0,"f":[{"n":"main","v":[["parts",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"parts"}}},{"l":2,"f":[{"n":"main","v":[["parts",{"r":"1"}],["allowed",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"allowed"}}}],"out":""}}`);export{o as default,i as traces};
