import{F as n,G as e}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const a=n("py6-build","The Log Detective","magnifier","P6.1",`from itertools import pairwise
from functools import wraps
from collections import Counter

LOG = """
# night of 5 May
22:10 door open
22:12 door shut
01:30 cat meow
23:55 lamp off
02:15 door open

06:40 cat meow
"""`,[e("Clean Lines","The log has empty lines and comments. Write the **generator** `clean(text)`. It yields every line without spaces at the ends, but no empty lines and no lines that start with `#`.",`def clean(text):
    for line in text.splitlines():
        line = line.strip()
        if line and not line.startswith("#"):
            yield line`,"With `yield`, the lines go to the next function one at a time. Nobody has to build a second list.","Loop over `text.splitlines()`. An empty text counts as false.",{tests:{'list(clean("a b\\n\\n# no\\n  c "))':"['a b', 'c']","len(list(clean(LOG)))":"6",'type(clean("")).__name__':"'generator'"},keys:["def","clean(text):","for line in","text.splitlines():","line.strip()","if","line","and","not",'line.startswith("#"):',"yield"]}),e("From Text to Events",'Write the generator `events(lines)`. From `"22:10 door open"` it makes the tuple `(1330, "door", "open")`. The number is the minutes since midnight. The log starts in the evening, so for hours before 12, add 24 hours.',`def events(lines):
    for line in lines:
        time, place, what = line.split()
        h, m = time.split(":")
        t = int(h) * 60 + int(m)
        if int(h) < 12:
            t += 24 * 60
        yield t, place, what`,"With simple numbers, you can subtract and sort. 01:30 is later than 23:55 here, and the bigger number shows that.","First cut at the spaces, then cut the time at `:`. Hours count 60 times.",{tests:{'list(events(["22:10 door open"]))':"[(1330, 'door', 'open')]",'list(events(["01:30 cat meow"]))':"[(1530, 'cat', 'meow')]","list(events([]))":"[]"},keys:["def","events(lines):","for","line","in","lines:","line.split()",'time.split(":")',"int(h)","* 60","int(m)","if","< 12:","+= 24 * 60","yield"]}),e("Sort and Find Gaps","Write `quiet(found)`. `found` contains events, but not in the right order. Return the longest time in minutes between two events that follow each other. With fewer than two events, return 0. Use `pairwise`.",`def quiet(found):
    times = sorted(t for t, *_ in found)
    return max((b - a for a, b in pairwise(times)),
               default=0)`,"`pairwise` gives you each value together with the next one. `max` with `default` also works if there are no pairs.","Take only the times and sort them. Then `pairwise(times)` gives you all neighbours.",{tests:{"quiet(events(clean(LOG)))":"265",'quiet([(5, "a", "b")])':"0",'quiet([(9, "a", "x"), (2, "b", "x"), (4, "c", "x")])':"5"},need:[{re:"pairwise",say:"Use `pairwise` for the neighbours."}],keys:["def","quiet(found):","times","sorted(","t for t, *_ in found",")","return","max(","b - a","for a, b in","pairwise(times)","default=0"]}),e("A Decorator That Counts","You want to know how often a check is used. Write the decorator `counted`. The new function works like the old one, but `f.calls` is the number of calls. It starts at 0. Keep the name of the function with `wraps`.",`def counted(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return f(*args, **kwargs)
    wrapper.calls = 0
    return wrapper`,"A function is an object, so it can have attributes. `*args, **kwargs` pass everything on, whatever `f` needs.","Set `wrapper.calls = 0` after the inner function, before you return it.",{then:`@counted
def add(a, b=1):
    return a + b
start = add.calls
add(2)
add(2, b=5)`,tests:{start:"0","add.calls":"2","add(4, b=4)":"8","add.__name__":"'add'"},keys:["def","counted(f):","@wraps(f)","wrapper(*args, **kwargs):","wrapper.calls","+= 1","= 0","return","f(*args, **kwargs)","wrapper"]}),e("Rules for Alarms",'Write two rules and decorate both with `@counted`. `late(e)` is `True` if the event is after 01:00 (more than 1500 minutes). `door(e)` is `True` if the place is `"door"`. Then write `alarms(found, *rules)`. It yields only the events for which **all** rules are true.',`@counted
def late(e):
    return e[0] > 1500

@counted
def door(e):
    return e[1] == "door"

def alarms(found, *rules):
    for e in found:
        if all(rule(e) for rule in rules):
            yield e`,"`all` stops at the first rule that is false. So the order of the rules decides how much work there is, and `calls` shows it.","`*rules` collects the functions in a tuple. For one event: `all(rule(e) for rule in rules)`.",{then:`night = list(events(clean(LOG)))
seen = list(alarms(night, late, door))`,tests:{seen:"[(1575, 'door', 'open')]","[late.calls, door.calls]":"[6, 3]","len(list(alarms(night)))":"6"},keys:["@counted","def","late(e):","door(e):","return","e[0] > 1500",'e[1] == "door"',"alarms(found, *rules):","for e in","if","all(","rule(e)","for rule in rules","yield e"]}),e("The Report","Write `report(text)`. It prints `Most events: door (3)`, then `Quiet for 265 minutes`, and for each alarm a line like `Alarm: door open at 02:15`. The rules for alarms are `late` and `door`. For the first line, use a `Counter`.",`def report(text):
    night = list(events(clean(text)))
    place, n = Counter(
        p for _, p, _ in night).most_common(1)[0]
    print(f"Most events: {place} ({n})")
    print(f"Quiet for {quiet(night)} minutes")
    for t, p, what in alarms(night, late, door):
        h, m = divmod(t % 1440, 60)
        print(f"Alarm: {p} {what} at {h:02}:{m:02}")`,"You need the events three times, and a generator can be used only once. So `list(…)` keeps them. `% 1440` turns the number back into a time of the day.","Store `list(events(clean(text)))`, because you need it more than once. `divmod(t % 1440, 60)` gives hours and minutes.",{play:"report(LOG)",then:"report(LOG)",out:`Most events: door (3)
Quiet for 265 minutes
Alarm: door open at 02:15`,keys:["def","report(text):","night","list(events(clean(text)))","Counter(",".most_common(1)[0]",'print(f"',"Most events: {place} ({n})","Quiet for {quiet(night)} minutes","for t, p, what in","alarms(night, late, door):","divmod(t % 1440, 60)","Alarm: {p} {what} at {h:02}:{m:02}",'")']})]),i=JSON.parse(`{"1yon4ghgg":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"o":0},{"l":4,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"]]}],"o":0},{"l":15,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"clean"}}},{"l":21,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}],["events",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"events"}}}],"out":""},"b18qjba6":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"o":0},{"l":4,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"]]}],"o":0},{"l":15,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"clean"}}}],"out":""},"jwewlvka":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"o":0},{"l":4,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"]]}],"o":0},{"l":15,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"clean"}}},{"l":21,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}],["events",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"events"}}},{"l":30,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}],["events",{"r":"2"}],["quiet",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"quiet"}}}],"out":""},"wfix7lr5":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"o":0},{"l":4,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"]]}],"o":0},{"l":15,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"clean"}}},{"l":21,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}],["events",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"events"}}},{"l":30,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}],["events",{"r":"2"}],["quiet",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"quiet"}}},{"l":35,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}],["events",{"r":"2"}],["quiet",{"r":"3"}],["counted",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"counted"}}},{"l":35,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}],["events",{"r":"2"}],["quiet",{"r":"3"}],["counted",{"r":"4"}]],"l":43},{"n":"counted","v":[["f",{"r":"5"}]]}],"o":0,"e":"call","h":{"5":{"t":"function","s":"add"}}},{"l":37,"f":[0,{"n":"counted","v":[["f",{"r":"5"}],["wrapper",{"r":"6"}]]}],"o":0,"h":{"6":{"t":"function","s":"add","k":[["f",{"r":"5"}],["wrapper",{"r":"6"}]]}}},{"l":40,"o":0},{"l":41,"o":0,"e":"return","rv":{"r":"6"}},{"l":43,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}],["events",{"r":"2"}],["quiet",{"r":"3"}],["counted",{"r":"4"}],["add",{"r":"6"}]]}],"o":0},{"l":45,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}],["events",{"r":"2"}],["quiet",{"r":"3"}],["counted",{"r":"4"}],["add",{"r":"6"}],["start","0"]]}],"o":0},{"l":37,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}],["events",{"r":"2"}],["quiet",{"r":"3"}],["counted",{"r":"4"}],["add",{"r":"6"}],["start","0"]],"l":46},{"n":"wrapper","v":[["args",{"r":"7"}],["kwargs",{"r":"8"}],["f",{"r":"5"}],["wrapper",{"r":"6"}]],"b":["f","wrapper"]}],"o":0,"e":"call","h":{"7":{"t":"tuple","i":["2"]},"8":{"t":"dict","k":[]}}},{"l":38,"o":0},{"l":43,"f":[0,{"n":"wrapper","v":[["args",{"r":"7"}],["kwargs",{"r":"8"}],["f",{"r":"5"}],["wrapper",{"r":"6"}]],"b":["f","wrapper"],"l":39},{"n":"add","v":[["a","2"],["b","1"]]}],"o":0,"e":"call"},{"l":44,"o":0,"e":"return","rv":"3"},{"l":39,"f":[0,{"n":"wrapper","v":[["args",{"r":"7"}],["kwargs",{"r":"8"}],["f",{"r":"5"}],["wrapper",{"r":"6"}]],"b":["f","wrapper"]}],"o":0,"e":"return","rv":"3"},{"l":46,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}],["events",{"r":"2"}],["quiet",{"r":"3"}],["counted",{"r":"4"}],["add",{"r":"6"}],["start","0"]]}],"o":0},{"l":37,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}],["events",{"r":"2"}],["quiet",{"r":"3"}],["counted",{"r":"4"}],["add",{"r":"6"}],["start","0"]],"l":47},{"n":"wrapper","v":[["args",{"r":"9"}],["kwargs",{"r":"10"}],["f",{"r":"5"}],["wrapper",{"r":"6"}]],"b":["f","wrapper"]}],"o":0,"e":"call","h":{"9":{"t":"tuple","i":["2"]},"10":{"t":"dict","k":[["'b'","5"]]}}},{"l":38,"o":0},{"l":43,"f":[0,{"n":"wrapper","v":[["args",{"r":"9"}],["kwargs",{"r":"10"}],["f",{"r":"5"}],["wrapper",{"r":"6"}]],"b":["f","wrapper"],"l":39},{"n":"add","v":[["a","2"],["b","5"]]}],"o":0,"e":"call"},{"l":44,"o":0,"e":"return","rv":"7"},{"l":39,"f":[0,{"n":"wrapper","v":[["args",{"r":"9"}],["kwargs",{"r":"10"}],["f",{"r":"5"}],["wrapper",{"r":"6"}]],"b":["f","wrapper"]}],"o":0,"e":"return","rv":"7"},{"l":47,"f":[{"n":"main","v":[["LOG","'\\\\n# night of 5 May\\\\n22:10 door open…'"],["clean",{"r":"1"}],["events",{"r":"2"}],["quiet",{"r":"3"}],["counted",{"r":"4"}],["add",{"r":"6"}],["start","0"]]}],"o":0}],"out":""}}`);export{a as default,i as traces};
