import{l as r,t as o,v as t,a as e,x as l,w as i,o as s,z as n}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const p=r("py6-u3-check","Unit 3 Test","Ten questions on `with` and context managers.","P6.3",[o("py6.3-enter-exit","This class works with `with`. What does the program print, without spaces?","3142","`__enter__` prints 3, the block prints 1, `__exit__` prints 4, and then the last line prints 2.","",{v:t(`class Doors:
    def __enter__(self):
        print(3, end="")
    def __exit__(self, *info):
        print(4, end="")

with Doors():
    print(1, end="")
print(2)`,{out:"3142"})}),e("py6.3-exit-error","There is an error inside the block. What happens?",["`parked`, then a `ValueError`",["Only a `ValueError`",""],["Only `parked`",""],["`parked`, then `clean`",""]],"`__exit__` runs after an error too. It doesn’t return `True`, so the error continues.","",{v:t(`class Bot:
    def __enter__(self):
        return self
    def __exit__(self, *info):
        print("parked")

with Bot():
    int("sofa")
    print("clean")`,{out:"parked",err:"ValueError: invalid literal for int() with base 10: 'sofa'"}),sure:!0}),e("py6.3-enter-exit","What does this print?",["`None`",["`True`",""],["A `Bot` object",""],["An error",""]],"`as b` gets what `__enter__` returns. This one returns nothing, so `b` is `None`. A `return self` is missing.","",{v:t(`class Bot:
    def __enter__(self):
        self.on = True
    def __exit__(self, *info):
        self.on = False

with Bot() as b:
    print(b)`,{out:"None"}),sure:!0,grid:!0}),l("py6.3-contextmanager","The sound should be off inside the block, and on again after it.",`import contextlib
bot = {"sound": 5}
@contextlib.⟦contextmanager⟧
def quiet():
    bot["sound"] = 0
    ⟦yield⟧
    bot["sound"] = 5
with quiet():
    print(bot["sound"])`,["suppress","return","pass"],"The block runs at the `yield`. (With `try` and `finally`, it would also work after an error.)","",{out:"0"}),i("py6.3-suppress","If a room isn’t in the log, the program should just go on. But it crashes. Which line is wrong?",`from contextlib import suppress

log = {"hall": 3}
with suppress(ValueError):
    print(log["attic"])
print("done")`,4,"with suppress(KeyError):","A missing key gives a `KeyError`. `suppress` ignores only the errors that you name.","",{err:"KeyError: 'attic'",out:"done"}),s("py6.3-with-several","The line is `with Van(), Amp():`. What happens, in which order?",["`Van` enters","`Amp` enters","The block runs","`Amp` exits","`Van` exits"],"The one that was opened first is closed last.",""),e("py6.3-finally-yield","You change a setting in a `@contextmanager`. Where do you put the line that changes it back?",["In a `finally`, with the `yield` in its `try`",["Right after the `yield`",""],["Right before the `yield`",""],["In an `else`",""]],"If the block has an error, it comes out at the `yield`. Then only the `finally` still runs.",""),e("py6.2-groupby","An earlier topic: p means played, x means not played. The list isn’t sorted here, and that is right. What does this print?",["`3`",["`4`",""],["`2`",""],["`1`",""]],"This finds the longest row of p without a break: 3. `groupby` starts a new group at every change, and that is what we want here. If you sorted first, you would get 4.","",{v:t(`from itertools import groupby

days = "pxpppx"
runs = [len(list(g))
        for k, g in groupby(days)]
print(max(runs))`,{out:"3"}),grid:!0}),n("py6.3-suppress py4.1-try-except","Add up all the texts that are numbers, and store the sum in `total`. Skip the others.",`for t in texts:
    with suppress(ValueError):
        total += int(t)`,"A `try` with `except ValueError: pass` is also right.","",{given:`from contextlib import suppress
texts = ["4", "ten", "7"]
total = 0`,tests:{total:"11"},keys:["for","texts","with","suppress(","ValueError","total += int("]}),n("py6.3-finally-yield",'Finish `logged()`. It adds `"start"` to `log`, then the block runs, and then it adds `"end"`, even after an error.',`@contextlib.contextmanager
def logged():
    log.append("start")
    try:
        yield
    finally:
        log.append("end")`,"First the start, then `yield`, and the end goes into `finally`.","",{given:`import contextlib
log = []`,starter:`@contextlib.contextmanager
def logged():
`,then:`try:
    with logged():
        log.append("ride")
        int("stuck")
except ValueError:
    pass`,tests:{log:"['start', 'ride', 'end']"},keys:["log.append(",'"start"','"end"',"try:","yield","finally:"]})],"check"),d=JSON.parse(`{"11j9fj437":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["log",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'hall'","3"]]}}},{"l":3,"o":0},{"l":4,"o":0,"e":"exc","err":"KeyError: 'attic'"}],"out":"","err":"KeyError: 'attic'"},"14blxzw35":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["log",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'hall'","3"]]}}},{"l":3,"o":0},{"l":4,"o":0,"e":"exc","err":"KeyError: 'attic'"},{"l":3,"o":0},{"l":5,"o":5}],"out":"done\\n"},"1fhtj0b4e":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":1,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":6},{"n":"Bot.__enter__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Bot","k":[]}}},{"l":2,"o":0,"e":"return","rv":{"r":"2"}},{"l":6,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0},{"l":7,"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'sofa'"},{"l":3,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":6},{"n":"Bot.__exit__","v":[["self",{"r":"2"}],["info",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"tuple","i":["ValueError",{"r":"4"},{"r":"5"}]},"4":{"t":"ValueError","s":"invalid literal for int() with base 10:…"},"5":{"t":"traceback","s":""}}},{"l":4,"o":7,"e":"return"},{"l":7,"o":7,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'sofa'"}],"out":"parked\\n","err":"ValueError: invalid literal for int() with base 10: 'sofa'"},"1se37jm4j":{"steps":[{"l":0,"f":[{"n":"main","v":[["Doors",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Doors"}}},{"l":1,"f":[{"n":"main","v":[["Doors",{"r":"1"}]],"l":6},{"n":"Doors.__enter__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Doors","k":[]}}},{"l":2,"o":1,"e":"return"},{"l":6,"f":[{"n":"main","v":[["Doors",{"r":"1"}]]}],"o":1},{"l":7,"o":2},{"l":3,"f":[{"n":"main","v":[["Doors",{"r":"1"}]],"l":6},{"n":"Doors.__exit__","v":[["self",{"r":"2"}],["info",{"r":"3"}]]}],"o":2,"e":"call","h":{"3":{"t":"tuple","i":["None","None","None"]}}},{"l":4,"o":3,"e":"return"},{"l":6,"f":[{"n":"main","v":[["Doors",{"r":"1"}]]}],"o":3},{"l":8,"o":5}],"out":"3142\\n"},"1w3hgu13b":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["days","'pxpppx'"]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["days","'pxpppx'"],["runs",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["1","1","3","1"]}}},{"l":5,"o":2}],"out":"3\\n"},"es2u0x71":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["log",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[]}}},{"l":3,"f":[{"n":"main","v":[["log",{"r":"1"}],["logged",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"logged","k":[["func",{"r":"3"}]]},"3":{"t":"function","s":"logged"}}},{"l":9,"o":0},{"l":3,"f":[{"n":"main","v":[["log",{"r":"1"}],["logged",{"r":"2"}]],"l":10},{"n":"logged","v":[]}],"o":0,"e":"call"},{"l":4,"o":0,"h":{"1":{"t":"list","i":["'start'"]}}},{"l":5,"o":0},{"l":6,"o":0,"e":"yield","rv":"None"},{"l":10,"f":[{"n":"main","v":[["log",{"r":"1"}],["logged",{"r":"2"}]]}],"o":0,"z":[{"n":"logged","v":[],"l":6}]},{"l":11,"o":0,"z":[{"n":"logged","v":[],"l":6}],"h":{"1":{"t":"list","i":["'start'","'ride'"]}}},{"l":12,"o":0,"z":[{"n":"logged","v":[],"l":6}],"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'stuck'"},{"l":6,"f":[{"n":"main","v":[["log",{"r":"1"}],["logged",{"r":"2"}]],"l":10},{"n":"logged","v":[]}],"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'stuck'"},{"l":10,"f":[{"n":"main","v":[["log",{"r":"1"}],["logged",{"r":"2"}]]}],"o":0,"h":{"1":{"t":"list","i":["'start'","'ride'","'end'"]}}},{"l":13,"o":0,"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'stuck'"},{"l":14,"o":0}],"out":""},"t8nn263u":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["texts",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'4'","'ten'","'7'"]}}},{"l":2,"f":[{"n":"main","v":[["texts",{"r":"1"}],["total","0"]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["texts",{"r":"1"}],["total","0"],["t","'4'"]]}],"o":0,"t":[3,1],"b":1},{"l":4,"o":0,"t":[3,1]},{"l":5,"f":[{"n":"main","v":[["texts",{"r":"1"}],["total","4"],["t","'4'"]]}],"o":0,"t":[3,1]},{"l":4,"o":0,"t":[3,1]},{"l":3,"f":[{"n":"main","v":[["texts",{"r":"1"}],["total","4"],["t","'ten'"]]}],"o":0,"t":[3,2],"b":1},{"l":4,"o":0,"t":[3,2]},{"l":5,"o":0,"t":[3,2],"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'ten'"},{"l":4,"o":0,"t":[3,2]},{"l":3,"f":[{"n":"main","v":[["texts",{"r":"1"}],["total","4"],["t","'7'"]]}],"o":0,"t":[3,3],"b":1},{"l":4,"o":0,"t":[3,3]},{"l":5,"f":[{"n":"main","v":[["texts",{"r":"1"}],["total","11"],["t","'7'"]]}],"o":0,"t":[3,3]},{"l":4,"o":0,"t":[3,3]},{"l":3,"o":0,"b":0}],"out":""},"tk27ol4m":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'sound'","5"]]}}},{"l":3,"f":[{"n":"main","v":[["bot",{"r":"1"}],["quiet",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"quiet","k":[["func",{"r":"3"}]]},"3":{"t":"function","s":"quiet"}}},{"l":3,"f":[{"n":"main","v":[["bot",{"r":"1"}],["quiet",{"r":"2"}]],"l":7},{"n":"quiet","v":[]}],"o":0,"e":"call"},{"l":4,"o":0,"h":{"1":{"t":"dict","k":[["'sound'","0"]]}}},{"l":5,"o":0,"e":"yield","rv":"None"},{"l":7,"f":[{"n":"main","v":[["bot",{"r":"1"}],["quiet",{"r":"2"}]]}],"o":0,"z":[{"n":"quiet","v":[],"l":5}]},{"l":8,"o":2,"z":[{"n":"quiet","v":[],"l":5}]},{"l":5,"f":[{"n":"main","v":[["bot",{"r":"1"}],["quiet",{"r":"2"}]],"l":7},{"n":"quiet","v":[]}],"o":2,"e":"resume"},{"l":6,"o":2,"e":"return","h":{"1":{"t":"dict","k":[["'sound'","5"]]}}},{"l":7,"f":[{"n":"main","v":[["bot",{"r":"1"}],["quiet",{"r":"2"}]]}],"o":2}],"out":"0\\n"},"yrk2h740":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":1,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":6},{"n":"Bot.__enter__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Bot","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Bot","k":[["on","True"]]}}},{"l":6,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["b","None"]]}],"o":0},{"l":7,"o":5},{"l":3,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["b","None"]],"l":6},{"n":"Bot.__exit__","v":[["self",{"r":"2"}],["info",{"r":"3"}]]}],"o":5,"e":"call","h":{"3":{"t":"tuple","i":["None","None","None"]}}},{"l":4,"o":5,"e":"return","h":{"2":{"t":"Bot","k":[["on","False"]]}}},{"l":6,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["b","None"]]}],"o":5}],"out":"None\\n"}}`);export{p as default,d as traces};
