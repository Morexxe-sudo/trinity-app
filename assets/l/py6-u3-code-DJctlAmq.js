import{J as r,K as e,M as t}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const a=r("py6-u3-code","The with Statement","P6.3",[e("Open and Close","lock",1,'Write the class `Door`. With `with Door(log):`, the text `"open"` is added to the list `log` before the block, and `"close"` after it.',`class Door:
    def __init__(self, log):
        self.log = log

    def __enter__(self):
        self.log.append("open")

    def __exit__(self, *info):
        self.log.append("close")`,"`with` calls these two methods. `__exit__` also runs after an error.","Two special methods: one for the start, one for the end. The second one has `*info` as a parameter.",{then:`log = []
try:
    with Door(log):
        log.append("walk")
        int("x")
except ValueError:
    pass`,tests:{log:"['open', 'walk', 'close']"},keys:["class","Door:","def","__init__(self, log):","__enter__(self):","__exit__(self, *info):","self.log",".append("]}),e("Ignore One Error","net",1,"`names` has some keys that are not in the dict `phone`. Delete all names from `phone`, and ignore a missing key. Use `suppress`.",`for name in names:
    with suppress(KeyError):
        del phone[name]`,"The `with` is inside the loop, so an error ends only this turn. `phone.pop(name, None)` is another way.","The `with` must be inside the loop. What happens if it is around the whole loop?",{given:`from contextlib import suppress
phone = {"Lou": 1, "Mo": 2, "Ines": 3}
names = ["Lou", "Tom", "Ines"]`,tests:{phone:"{'Mo': 2}"},need:[{re:"suppress",say:"It works. Now try it with `suppress`."}],then:"print(phone)",keys:["for","in","names:","with","suppress(","KeyError","del","phone[name]"]}),e("Quiet for a Moment","speaker",2,'Write `quiet(radio)` with `@contextmanager`. Inside the block, `radio["volume"]` is 0. After the block, the old value is back, also after an error.',`@contextmanager
def quiet(radio):
    old = radio["volume"]
    radio["volume"] = 0
    try:
        yield
    finally:
        radio["volume"] = old`,"Store, change, `yield`, change back. Without `finally`, an error in the block would leave the radio at 0.","Your block runs at the `yield`. What must stand around it, so that the old value always comes back?",{given:"from contextlib import contextmanager",then:`radio = {"volume": 7}
seen = []
try:
    with quiet(radio):
        seen.append(radio["volume"])
        int("x")
except ValueError:
    seen.append(radio["volume"])`,tests:{seen:"[0, 7]"},keys:["@contextmanager","def","quiet(radio):","old",'radio["volume"]',"try:","yield","finally:"]}),e("All or Nothing","coins",2,"Write `safely(account)`. If the block has an error, the dict `account` gets its old values back, and the error goes on. If there is no error, the changes stay.",`@contextmanager
def safely(account):
    old = account.copy()
    try:
        yield
    except Exception:
        account.clear()
        account.update(old)
        raise`,"Here `finally` would be wrong, because after a success the changes must stay. `raise` alone passes the error on.","The clean-up is needed only after an error. So is `finally` the right word here?",{given:"from contextlib import contextmanager",then:`acc = {"Lou": 50, "Mo": 0}
with safely(acc):
    acc["Mo"] += 20
try:
    with safely(acc):
        acc["Lou"] -= 30
        acc["Tom"] += 30
except KeyError:
    acc["error"] = 1`,tests:{acc:"{'Lou': 50, 'Mo': 20, 'error': 1}"},keys:["@contextmanager","def","safely(account):","old",".copy()","try:","yield","except","Exception:",".clear()",".update(","raise"]}),e("HTML Tags","browser",2,'Write `tag(name)`. `with tag("b"):` prints `<b>` before the block and `</b>` after it.',`@contextmanager
def tag(name):
    print(f"<{name}>")
    yield
    print(f"</{name}>")`,"You can put several `with` blocks inside each other, and the inner tag is always closed before the outer one.","One `print` before the `yield`, one after it.",{given:"from contextlib import contextmanager",then:`with tag("ul"):
    with tag("li"):
        print("tea")`,out:`<ul>
<li>
tea
</li>
</ul>`,keys:["@contextmanager","def","tag(name):","print(",'f"',"{name}","yield"]}),t("The Door Stays Open",2,"After the `with` block, the door must be closed, also after an error. But after an error, it stays open.",`@contextmanager
def door():
    log.append("open")
    yield
    log.append("shut")`,`@contextmanager
def door():
    log.append("open")
    try:
        yield
    finally:
        log.append("shut")`,"An error in the block comes out at the `yield`. Without `try` and `finally`, the lines after it are skipped.","The error arrives at `yield`. What always runs, also after an error?",{given:`from contextlib import contextmanager
log = []`,then:`try:
    with door():
        raise ValueError
except ValueError:
    log.append("error seen")`,tests:{log:"['open', 'shut', 'error seen']"}}),t("It Hides Every Error",2,"`Timer` should let every error through. But errors in the block just disappear.",`class Timer:
    def __enter__(self):
        return self
    def __exit__(self, kind, value, tb):
        self.done = True
        return True`,`class Timer:
    def __enter__(self):
        return self
    def __exit__(self, kind, value, tb):
        self.done = True
        return False`,"If `__exit__` returns `True`, Python throws the error away. You nearly never want that. Without a `return`, it also lets the error through.","What does the return value of `__exit__` mean?",{then:`t = Timer()
try:
    with t:
        raise ValueError
    end = "hidden"
except ValueError:
    end = "seen"`,tests:{"end, t.done":"('seen', True)"}}),e("Catch What Is Printed","scroll",3,"Write `printed(f, *args)`. It calls `f(*args)` and returns everything that `f` printed, as one text. Nothing may appear on the screen.",`def printed(f, *args):
    box = io.StringIO()
    with redirect_stdout(box):
        f(*args)
    return box.getvalue()`,"This is how you can test a function that only prints. `StringIO` is a file that exists only in memory.","`io.StringIO()` is a file in memory. `redirect_stdout(box)` sends every `print` in the block into it.",{given:`import io
from contextlib import redirect_stdout`,then:`def greet(name):
    print("Hi")
    print(name)`,tests:{'printed(greet, "Lou")':"'Hi\\nLou\\n'",'printed(len, "abc")':"''"},keys:["def","printed(f, *args):","io.StringIO()","with","redirect_stdout(","f(*args)","return",".getvalue()"]}),e("Never Lose the File","backup",3,"Write `editing(path)`. The block gets a list with the lines of the file and may change it. After a success, the file gets the new lines. After an error, the file stays as it was.",`@contextmanager
def editing(path):
    with open(path) as f:
        lines = f.read().splitlines()
    yield lines
    with open(path + ".tmp", "w") as f:
        f.write("\\n".join(lines))
    os.replace(path + ".tmp", path)`,"The part after the `yield` runs only after a success, because there is no `finally`. `os.replace` changes the file in one step.","Read the file, `yield` the list, write a new file, replace the old one. Which part must not run after an error?",{given:`import os
from contextlib import contextmanager
with open("todo.txt", "w") as f:
    f.write("tea\\nmop")`,then:`with editing("todo.txt") as todo:
    todo.append("rest")
try:
    with editing("todo.txt") as todo:
        todo.clear()
        int("x")
except ValueError:
    pass
with open("todo.txt") as f:
    now = f.read().split()`,tests:{now:"['tea', 'mop', 'rest']"},keys:["@contextmanager","def","editing(path):","with","open(","as f:",".read()",".splitlines()","yield",".write(",'"\\n".join(',"os.replace("]})]),i=JSON.parse(`{"1anttrd62":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"f":[{"n":"main","v":[["printed",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"printed"}}},{"l":7,"f":[{"n":"main","v":[["printed",{"r":"1"}],["greet",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"greet"}}}],"out":""},"1h3sl5r73":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["log",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[]}}},{"l":3,"f":[{"n":"main","v":[["log",{"r":"1"}],["door",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"door","k":[["func",{"r":"3"}]]},"3":{"t":"function","s":"door"}}},{"l":9,"o":0},{"l":3,"f":[{"n":"main","v":[["log",{"r":"1"}],["door",{"r":"2"}]],"l":10},{"n":"door","v":[]}],"o":0,"e":"call"},{"l":4,"o":0,"h":{"1":{"t":"list","i":["'open'"]}}},{"l":5,"o":0},{"l":6,"o":0,"e":"yield","rv":"None"},{"l":10,"f":[{"n":"main","v":[["log",{"r":"1"}],["door",{"r":"2"}]]}],"o":0,"z":[{"n":"door","v":[],"l":6}]},{"l":11,"o":0,"z":[{"n":"door","v":[],"l":6}],"e":"exc","err":"ValueError"},{"l":6,"f":[{"n":"main","v":[["log",{"r":"1"}],["door",{"r":"2"}]],"l":10},{"n":"door","v":[]}],"o":0,"e":"exc","err":"ValueError"},{"l":10,"f":[{"n":"main","v":[["log",{"r":"1"}],["door",{"r":"2"}]]}],"o":0,"h":{"1":{"t":"list","i":["'open'","'shut'"]}}},{"l":12,"o":0,"e":"catch","err":"ValueError"},{"l":13,"o":0,"h":{"1":{"t":"list","i":["'open'","'shut'","'error seen'"]}}}],"out":""},"1n2tra756":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["phone",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'Lou'","1"],["'Mo'","2"],["'Ines'","3"]]}}},{"l":2,"f":[{"n":"main","v":[["phone",{"r":"1"}],["names",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["'Lou'","'Tom'","'Ines'"]}}},{"l":3,"f":[{"n":"main","v":[["phone",{"r":"1"}],["names",{"r":"2"}],["name","'Lou'"]]}],"o":0,"t":[3,1],"b":1},{"l":4,"o":0,"t":[3,1]},{"l":5,"o":0,"t":[3,1],"h":{"1":{"t":"dict","k":[["'Mo'","2"],["'Ines'","3"]]}}},{"l":4,"o":0,"t":[3,1]},{"l":3,"f":[{"n":"main","v":[["phone",{"r":"1"}],["names",{"r":"2"}],["name","'Tom'"]]}],"o":0,"t":[3,2],"b":1},{"l":4,"o":0,"t":[3,2]},{"l":5,"o":0,"t":[3,2],"e":"exc","err":"KeyError: 'Tom'"},{"l":4,"o":0,"t":[3,2]},{"l":3,"f":[{"n":"main","v":[["phone",{"r":"1"}],["names",{"r":"2"}],["name","'Ines'"]]}],"o":0,"t":[3,3],"b":1},{"l":4,"o":0,"t":[3,3]},{"l":5,"o":0,"t":[3,3],"h":{"1":{"t":"dict","k":[["'Mo'","2"]]}}},{"l":4,"o":0,"t":[3,3]},{"l":3,"o":0,"b":0},{"l":6,"o":10}],"out":"{'Mo': 2}\\n"},"1nqzpyp52":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["tag",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"tag","k":[["func",{"r":"2"}]]},"2":{"t":"function","s":"tag"}}},{"l":2,"f":[{"n":"main","v":[["tag",{"r":"1"}]],"l":6},{"n":"tag","v":[["name","'ul'"]]}],"o":0,"e":"call"},{"l":3,"o":5},{"l":4,"o":5,"e":"yield","rv":"None"},{"l":6,"f":[{"n":"main","v":[["tag",{"r":"1"}]]}],"o":5,"z":[{"n":"tag","v":[["name","'ul'"]],"l":4}]},{"l":2,"f":[{"n":"main","v":[["tag",{"r":"1"}]],"l":7},{"n":"tag","v":[["name","'li'"]]}],"o":5,"z":[{"n":"tag","v":[["name","'ul'"]],"l":4}],"e":"call"},{"l":3,"o":10,"z":[{"n":"tag","v":[["name","'ul'"]],"l":4}]},{"l":4,"o":10,"z":[{"n":"tag","v":[["name","'ul'"]],"l":4}],"e":"yield","rv":"None"},{"l":7,"f":[{"n":"main","v":[["tag",{"r":"1"}]]}],"o":10,"z":[{"n":"tag","v":[["name","'ul'"]],"l":4},{"n":"tag","v":[["name","'li'"]],"l":4}]},{"l":8,"o":14,"z":[{"n":"tag","v":[["name","'ul'"]],"l":4},{"n":"tag","v":[["name","'li'"]],"l":4}]},{"l":4,"f":[{"n":"main","v":[["tag",{"r":"1"}]],"l":7},{"n":"tag","v":[["name","'li'"]]}],"o":14,"z":[{"n":"tag","v":[["name","'ul'"]],"l":4}],"e":"resume"},{"l":5,"o":20,"z":[{"n":"tag","v":[["name","'ul'"]],"l":4}],"e":"return"},{"l":7,"f":[{"n":"main","v":[["tag",{"r":"1"}]]}],"o":20,"z":[{"n":"tag","v":[["name","'ul'"]],"l":4}]},{"l":4,"f":[{"n":"main","v":[["tag",{"r":"1"}]],"l":6},{"n":"tag","v":[["name","'ul'"]]}],"o":20,"e":"resume"},{"l":5,"o":26,"e":"return"},{"l":6,"f":[{"n":"main","v":[["tag",{"r":"1"}]]}],"o":26}],"out":"<ul>\\n<li>\\ntea\\n</li>\\n</ul>\\n"},"1o9fojvau":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["safely",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"safely","k":[["func",{"r":"2"}]]},"2":{"t":"function","s":"safely"}}},{"l":10,"f":[{"n":"main","v":[["safely",{"r":"1"}],["acc",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"dict","k":[["'Lou'","50"],["'Mo'","0"]]}}},{"l":2,"f":[{"n":"main","v":[["safely",{"r":"1"}],["acc",{"r":"3"}]],"l":11},{"n":"safely","v":[["account",{"r":"3"}]]}],"o":0,"e":"call"},{"l":3,"f":[0,{"n":"safely","v":[["account",{"r":"3"}],["old",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"dict","k":[["'Lou'","50"],["'Mo'","0"]]}}},{"l":4,"o":0},{"l":5,"o":0,"e":"yield","rv":"None"},{"l":11,"f":[{"n":"main","v":[["safely",{"r":"1"}],["acc",{"r":"3"}]]}],"o":0,"z":[{"n":"safely","v":[["account",{"r":"3"}],["old",{"r":"4"}]],"l":5}]},{"l":12,"o":0,"z":[{"n":"safely","v":[["account",{"r":"3"}],["old",{"r":"4"}]],"l":5}],"h":{"3":{"t":"dict","k":[["'Lou'","50"],["'Mo'","20"]]}}},{"l":5,"f":[{"n":"main","v":[["safely",{"r":"1"}],["acc",{"r":"3"}]],"l":11},{"n":"safely","v":[["account",{"r":"3"}],["old",{"r":"4"}]]}],"o":0,"e":"resume"},{"l":5,"o":0,"e":"return"},{"l":11,"f":[{"n":"main","v":[["safely",{"r":"1"}],["acc",{"r":"3"}]]}],"o":0},{"l":13,"o":0},{"l":2,"f":[{"n":"main","v":[["safely",{"r":"1"}],["acc",{"r":"3"}]],"l":14},{"n":"safely","v":[["account",{"r":"3"}]]}],"o":0,"e":"call"},{"l":3,"f":[0,{"n":"safely","v":[["account",{"r":"3"}],["old",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"dict","k":[["'Lou'","50"],["'Mo'","20"]]}}},{"l":4,"o":0},{"l":5,"o":0,"e":"yield","rv":"None"},{"l":14,"f":[{"n":"main","v":[["safely",{"r":"1"}],["acc",{"r":"3"}]]}],"o":0,"z":[{"n":"safely","v":[["account",{"r":"3"}],["old",{"r":"5"}]],"l":5}]},{"l":15,"o":0,"z":[{"n":"safely","v":[["account",{"r":"3"}],["old",{"r":"5"}]],"l":5}],"h":{"3":{"t":"dict","k":[["'Lou'","20"],["'Mo'","20"]]}}},{"l":16,"o":0,"z":[{"n":"safely","v":[["account",{"r":"3"}],["old",{"r":"5"}]],"l":5}],"e":"exc","err":"KeyError: 'Tom'"},{"l":5,"f":[{"n":"main","v":[["safely",{"r":"1"}],["acc",{"r":"3"}]],"l":14},{"n":"safely","v":[["account",{"r":"3"}],["old",{"r":"5"}]]}],"o":0,"e":"exc","err":"KeyError: 'Tom'"},{"l":6,"o":0,"e":"catch","err":"KeyError: 'Tom'"},{"l":7,"o":0,"h":{"3":{"t":"dict","k":[]}}},{"l":8,"o":0,"h":{"3":{"t":"dict","k":[["'Lou'","50"],["'Mo'","20"]]}}},{"l":9,"o":0,"e":"exc","err":"KeyError: 'Tom'"},{"l":14,"f":[{"n":"main","v":[["safely",{"r":"1"}],["acc",{"r":"3"}]]}],"o":0},{"l":17,"o":0,"e":"catch","err":"KeyError: 'Tom'"},{"l":18,"o":0,"h":{"3":{"t":"dict","k":[["'Lou'","50"],["'Mo'","20"],["'error'","1"]]}}}],"out":""},"1opkocq9t":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["quiet",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"quiet","k":[["func",{"r":"2"}]]},"2":{"t":"function","s":"quiet"}}},{"l":9,"f":[{"n":"main","v":[["quiet",{"r":"1"}],["radio",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"dict","k":[["'volume'","7"]]}}},{"l":10,"f":[{"n":"main","v":[["quiet",{"r":"1"}],["radio",{"r":"3"}],["seen",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"list","i":[]}}},{"l":11,"o":0},{"l":2,"f":[{"n":"main","v":[["quiet",{"r":"1"}],["radio",{"r":"3"}],["seen",{"r":"4"}]],"l":12},{"n":"quiet","v":[["radio",{"r":"3"}]]}],"o":0,"e":"call"},{"l":3,"f":[0,{"n":"quiet","v":[["radio",{"r":"3"}],["old","7"]]}],"o":0},{"l":4,"o":0,"h":{"3":{"t":"dict","k":[["'volume'","0"]]}}},{"l":5,"o":0},{"l":6,"o":0,"e":"yield","rv":"None"},{"l":12,"f":[{"n":"main","v":[["quiet",{"r":"1"}],["radio",{"r":"3"}],["seen",{"r":"4"}]]}],"o":0,"z":[{"n":"quiet","v":[["radio",{"r":"3"}],["old","7"]],"l":6}]},{"l":13,"o":0,"z":[{"n":"quiet","v":[["radio",{"r":"3"}],["old","7"]],"l":6}],"h":{"4":{"t":"list","i":["0"]}}},{"l":14,"o":0,"z":[{"n":"quiet","v":[["radio",{"r":"3"}],["old","7"]],"l":6}],"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":6,"f":[{"n":"main","v":[["quiet",{"r":"1"}],["radio",{"r":"3"}],["seen",{"r":"4"}]],"l":12},{"n":"quiet","v":[["radio",{"r":"3"}],["old","7"]]}],"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":12,"f":[{"n":"main","v":[["quiet",{"r":"1"}],["radio",{"r":"3"}],["seen",{"r":"4"}]]}],"o":0,"h":{"3":{"t":"dict","k":[["'volume'","7"]]}}},{"l":15,"o":0,"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":16,"o":0,"h":{"4":{"t":"list","i":["0","7"]}}}],"out":""},"387xvr71":{"steps":[{"l":0,"f":[{"n":"main","v":[["Timer",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Timer"}}},{"l":6,"f":[{"n":"main","v":[["Timer",{"r":"1"}],["t",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Timer","k":[]}}},{"l":7,"o":0},{"l":1,"f":[{"n":"main","v":[["Timer",{"r":"1"}],["t",{"r":"2"}]],"l":8},{"n":"Timer.__enter__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":2,"o":0,"e":"return","rv":{"r":"2"}},{"l":8,"f":[{"n":"main","v":[["Timer",{"r":"1"}],["t",{"r":"2"}]]}],"o":0},{"l":9,"o":0,"e":"exc","err":"ValueError"},{"l":3,"f":[{"n":"main","v":[["Timer",{"r":"1"}],["t",{"r":"2"}]],"l":8},{"n":"Timer.__exit__","v":[["self",{"r":"2"}],["kind","ValueError"],["value",{"r":"3"}],["tb",{"r":"4"}]]}],"o":0,"e":"call","h":{"3":{"t":"ValueError","s":""},"4":{"t":"traceback","s":""}}},{"l":4,"o":0,"h":{"2":{"t":"Timer","k":[["done","True"]]}}},{"l":5,"o":0,"e":"return","rv":"False"},{"l":8,"f":[{"n":"main","v":[["Timer",{"r":"1"}],["t",{"r":"2"}]]}],"o":0},{"l":11,"o":0,"e":"catch","err":"ValueError"},{"l":12,"f":[{"n":"main","v":[["Timer",{"r":"1"}],["t",{"r":"2"}],["end","'seen'"]]}],"o":0}],"out":""},"7iyynu84":{"steps":[{"l":0,"f":[{"n":"main","v":[["Door",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Door"}}},{"l":9,"f":[{"n":"main","v":[["Door",{"r":"1"}],["log",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[]}}},{"l":10,"o":0},{"l":1,"f":[{"n":"main","v":[["Door",{"r":"1"}],["log",{"r":"2"}]],"l":11},{"n":"Door.__init__","v":[["self",{"r":"3"}],["log",{"r":"2"}]]}],"o":0,"e":"call","h":{"3":{"t":"Door","k":[]}}},{"l":2,"o":0,"e":"return","h":{"3":{"t":"Door","k":[["log",{"r":"2"}]]}}},{"l":4,"f":[0,{"n":"Door.__enter__","v":[["self",{"r":"3"}]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"return","h":{"2":{"t":"list","i":["'open'"]}}},{"l":11,"f":[{"n":"main","v":[["Door",{"r":"1"}],["log",{"r":"2"}]]}],"o":0},{"l":12,"o":0,"h":{"2":{"t":"list","i":["'open'","'walk'"]}}},{"l":13,"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":7,"f":[{"n":"main","v":[["Door",{"r":"1"}],["log",{"r":"2"}]],"l":11},{"n":"Door.__exit__","v":[["self",{"r":"3"}],["info",{"r":"4"}]]}],"o":0,"e":"call","h":{"4":{"t":"tuple","i":["ValueError",{"r":"5"},{"r":"6"}]},"5":{"t":"ValueError","s":"invalid literal for int() with base 10:…"},"6":{"t":"traceback","s":""}}},{"l":8,"o":0,"e":"return","h":{"2":{"t":"list","i":["'open'","'walk'","'close'"]}}},{"l":11,"f":[{"n":"main","v":[["Door",{"r":"1"}],["log",{"r":"2"}]]}],"o":0},{"l":14,"o":0,"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":15,"o":0}],"out":""},"crol48fb":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"f":[{"n":"main","v":[["f",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='todo.tx…"}}},{"l":3,"o":0},{"l":2,"o":0},{"l":5,"f":[{"n":"main","v":[["f",{"r":"1"}],["editing",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"editing","k":[["func",{"r":"3"}]]},"3":{"t":"function","s":"editing"}}},{"l":5,"f":[{"n":"main","v":[["f",{"r":"1"}],["editing",{"r":"2"}]],"l":12},{"n":"editing","v":[["path","'todo.txt'"]]}],"o":0,"e":"call"},{"l":6,"f":[0,{"n":"editing","v":[["path","'todo.txt'"],["f",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='todo.tx…"}}},{"l":7,"f":[0,{"n":"editing","v":[["path","'todo.txt'"],["f",{"r":"4"}],["lines",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"list","i":["'tea'","'mop'"]}}},{"l":6,"o":0},{"l":8,"o":0,"e":"yield","rv":{"r":"5"}},{"l":12,"f":[{"n":"main","v":[["f",{"r":"1"}],["editing",{"r":"2"}],["todo",{"r":"5"}]]}],"o":0,"z":[{"n":"editing","v":[["path","'todo.txt'"],["f",{"r":"4"}],["lines",{"r":"5"}]],"l":8}]},{"l":13,"o":0,"z":[{"n":"editing","v":[["path","'todo.txt'"],["f",{"r":"4"}],["lines",{"r":"5"}]],"l":8}],"h":{"5":{"t":"list","i":["'tea'","'mop'","'rest'"]}}},{"l":8,"f":[{"n":"main","v":[["f",{"r":"1"}],["editing",{"r":"2"}],["todo",{"r":"5"}]],"l":12},{"n":"editing","v":[["path","'todo.txt'"],["f",{"r":"4"}],["lines",{"r":"5"}]]}],"o":0,"e":"resume"},{"l":9,"f":[0,{"n":"editing","v":[["path","'todo.txt'"],["f",{"r":"6"}],["lines",{"r":"5"}]]}],"o":0,"h":{"6":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='todo.tx…"}}},{"l":10,"o":0},{"l":9,"o":0},{"l":11,"o":0,"e":"return"},{"l":12,"f":[{"n":"main","v":[["f",{"r":"1"}],["editing",{"r":"2"}],["todo",{"r":"5"}]]}],"o":0},{"l":14,"o":0},{"l":5,"f":[{"n":"main","v":[["f",{"r":"1"}],["editing",{"r":"2"}],["todo",{"r":"5"}]],"l":15},{"n":"editing","v":[["path","'todo.txt'"]]}],"o":0,"e":"call"},{"l":6,"f":[0,{"n":"editing","v":[["path","'todo.txt'"],["f",{"r":"7"}]]}],"o":0,"h":{"7":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='todo.tx…"}}},{"l":7,"f":[0,{"n":"editing","v":[["path","'todo.txt'"],["f",{"r":"7"}],["lines",{"r":"8"}]]}],"o":0,"h":{"8":{"t":"list","i":["'tea'","'mop'","'rest'"]}}},{"l":6,"o":0},{"l":8,"o":0,"e":"yield","rv":{"r":"8"}},{"l":15,"f":[{"n":"main","v":[["f",{"r":"1"}],["editing",{"r":"2"}],["todo",{"r":"8"}]]}],"o":0,"z":[{"n":"editing","v":[["path","'todo.txt'"],["f",{"r":"7"}],["lines",{"r":"8"}]],"l":8}]},{"l":16,"o":0,"z":[{"n":"editing","v":[["path","'todo.txt'"],["f",{"r":"7"}],["lines",{"r":"8"}]],"l":8}],"h":{"8":{"t":"list","i":[]}}},{"l":17,"o":0,"z":[{"n":"editing","v":[["path","'todo.txt'"],["f",{"r":"7"}],["lines",{"r":"8"}]],"l":8}],"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":8,"f":[{"n":"main","v":[["f",{"r":"1"}],["editing",{"r":"2"}],["todo",{"r":"8"}]],"l":15},{"n":"editing","v":[["path","'todo.txt'"],["f",{"r":"7"}],["lines",{"r":"8"}]]}],"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":15,"f":[{"n":"main","v":[["f",{"r":"1"}],["editing",{"r":"2"}],["todo",{"r":"8"}]]}],"o":0},{"l":18,"o":0,"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":19,"o":0},{"l":20,"f":[{"n":"main","v":[["f",{"r":"9"}],["editing",{"r":"2"}],["todo",{"r":"8"}]]}],"o":0,"h":{"9":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='todo.tx…"}}},{"l":21,"f":[{"n":"main","v":[["f",{"r":"9"}],["editing",{"r":"2"}],["todo",{"r":"8"}],["now",{"r":"10"}]]}],"o":0,"h":{"10":{"t":"list","i":["'tea'","'mop'","'rest'"]}}},{"l":20,"o":0}],"out":""}}`);export{a as default,i as traces};
