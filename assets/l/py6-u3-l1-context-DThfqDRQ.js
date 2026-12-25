import{l as n,a as e,v as r,c as t,A as o,x as s,o as i,w as l,i as a,z as h,d as f}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const c=n("py6-u3-l1-context","with and Cleaning Up","with, __enter__ and __exit__.","P6.3",[e("","The last line of the block gives an error. Does `lights off` still appear?",["Yes, `lights off` is still printed",["No, the program crashes first","The error ends the block, but `__exit__` still runs before the program stops."],["Yes, and the error is ignored","`lights off` is printed, but then the program still stops with the error."]],"`with` promises that `__exit__` always runs when the block ends, also after an error.","What could `__exit__` be for?",{v:r(`class Kitchen:
    def __enter__(self):
        print("lights on")
    def __exit__(self, *info):
        print("lights off")

with Kitchen():
    print("cook")
    1 / 0`,{out:`lights on
cook
lights off`,err:"ZeroDivisionError: division by zero"})}),t("py6.3-with py6.3-exit-error","Something happens before the block and something after it, in every case. Try both ways.",{type:"wrap",name:"with Kitchen()",core:"the block",layers:[{name:"__enter__",before:"lights on",after:"lights off",always:!0}],calls:[{in:"without an error"},{in:"with an error",raises:"ZeroDivisionError"}]},"The clean-up always happens.",{gate:!0}),e("py6.3-enter-exit","What is `p` in this program?",["`soup`, then `washed`",["A `Pot` object, then `washed`","That would be right if `__enter__` returned `self`. Here it returns a text."],["`washed`, then `soup`","`__exit__` runs only after the block."]],"`as p` gets the value that `__enter__` **returns**. With `open(…)`, this is the file.","Which method runs first, and what does it return?",{v:r(`class Pot:
    def __enter__(self):
        return "soup"
    def __exit__(self, *info):
        print("washed")

with Pot() as p:
    print(p)`,{out:`soup
washed`}),sure:!0,role:"miscon"}),t("py6.3-with","If you open a file, somebody must close it again. By hand, you need `try` and `finally` for that. `with` does it for you.",o(`f = open("menu.txt", "w")
try:
    f.write("leek")
finally:
    f.close()`,`with open("menu.txt", "w") as f:
    f.write("leek")`,[[[1],1],[[3],2]],"In Java, this is `try (var f = …)`, the try-with-resources.",["By hand","with"]),"You can’t forget the close.",{gate:!0}),s("py6.3-enter-exit","The program should print open, then sell, then count. Write the names of the two methods.",`class Till:
    def ⟦__enter__⟧(self):
        print("open")
    def ⟦__exit__⟧(self, *info):
        print("count")

with Till():
    print("sell")`,["__init__","__del__"],"`with` looks for exactly these two names. `*info` collects the three values that Python passes to `__exit__` after an error.","One runs when the block starts, the other when it ends.",{out:`open
sell
count`}),e("py6.3-exit-error","`__exit__` gets information about the error. This one also returns `True`. What happens?",["`ValueError`, then `next guest`",["`ValueError`, then the program stops","That is what normally happens. But here `__exit__` returns `True`."],["Only `next guest`","`__exit__` also runs, and it prints the type of the error."]],"If `__exit__` returns `True`, the error is ignored. You rarely want that. Without the `return`, the error continues. (`*_` collects the values you don’t need.)","What could `True` mean here: is the error handled?",{v:r(`class Calm:
    def __enter__(self):
        pass
    def __exit__(self, kind, *_):
        print(kind.__name__)
        return True
with Calm():
    int("ten")
print("next guest")`,{out:`ValueError
next guest`})}),i("py6.3-with-several",'There are two in one line: `with Door("yard"), Door("bar"):`. What happens, in which order?',["The yard opens","The bar opens","The block runs","The bar closes","The yard closes"],"It works like two `with` blocks, one inside the other: the first one to open is the last one to close.","It is a short form for one `with` inside another.",{ends:["first","last"]}),l("py6.3-with py6.1-lazy","The function should read the lines of a file, but the program crashes. Which line is wrong?",`def rows(path):
    with open(path) as f:
        return (r for r in f)

with open("menu", "w") as f:
    f.write("leek")

print(list(rows("menu")))`,3,"        return [r for r in f]","With round brackets, nothing is read yet. The `return` ends the block, so the file is closed. Only then does somebody ask for a line. A list reads the lines while the file is open.","When is the file closed? When is the first line read?",{err:"ValueError: I/O operation on closed file.",out:"['leek']"}),a("py6.3-with","For which of these is `with` useful?",["A file you write to","A connection to a database","A setting that you change and then change back"],["Adding up the prices of a bill","A list of dishes"],"It is useful whenever something must happen at the end: close, disconnect, change back.","For which of these must you do something at the end?"),h("py6.3-enter-exit py6.3-exit-error","The lamp is switched on, but never off. Add the method that sets `on` back to `False` after the block.",`class Lamp:
    on = False
    def __enter__(self):
        self.on = True
    def __exit__(self, *info):
        self.on = False`,"In the test there is an error inside the block, and the lamp is still switched off.","The second method has the parameters `self` and `*info`.",{starter:`class Lamp:
    on = False
    def __enter__(self):
        self.on = True
`,then:`lamp = Lamp()
try:
    with lamp:
        during = lamp.on
        int("burnt soup")
except ValueError:
    pass`,tests:{during:"True","lamp.on":"False"},keys:["def","__exit__","(self, *info):","self.on","False"]}),f(["`with`: prepare, run the block, **always** clean up","`as x` gets the value that `__enter__` returns","`__exit__` also runs after an error. The error then continues","Several in one `with`: the last one to open is the first to close"],"Must it be closed at the end? Use with.")]),m=JSON.parse(`{"1fygdnv50":{"steps":[{"l":0,"f":[{"n":"main","v":[["Calm",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Calm"}}},{"l":1,"f":[{"n":"main","v":[["Calm",{"r":"1"}]],"l":6},{"n":"Calm.__enter__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Calm","k":[]}}},{"l":2,"o":0,"e":"return"},{"l":6,"f":[{"n":"main","v":[["Calm",{"r":"1"}]]}],"o":0},{"l":7,"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'ten'"},{"l":3,"f":[{"n":"main","v":[["Calm",{"r":"1"}]],"l":6},{"n":"Calm.__exit__","v":[["self",{"r":"2"}],["kind","ValueError"],["_",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"tuple","i":[{"r":"4"},{"r":"5"}]},"4":{"t":"ValueError","s":"invalid literal for int() with base 10:…"},"5":{"t":"traceback","s":""}}},{"l":4,"o":11},{"l":5,"o":11,"e":"return","rv":"True"},{"l":6,"f":[{"n":"main","v":[["Calm",{"r":"1"}]]}],"o":11},{"l":8,"o":22}],"out":"ValueError\\nnext guest\\n"},"1i4gqtv40":{"steps":[{"l":0,"f":[{"n":"main","v":[["Till",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Till"}}},{"l":1,"f":[{"n":"main","v":[["Till",{"r":"1"}]],"l":6},{"n":"Till.__enter__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Till","k":[]}}},{"l":2,"o":5,"e":"return"},{"l":6,"f":[{"n":"main","v":[["Till",{"r":"1"}]]}],"o":5},{"l":7,"o":10},{"l":3,"f":[{"n":"main","v":[["Till",{"r":"1"}]],"l":6},{"n":"Till.__exit__","v":[["self",{"r":"2"}],["info",{"r":"3"}]]}],"o":10,"e":"call","h":{"3":{"t":"tuple","i":["None","None","None"]}}},{"l":4,"o":16,"e":"return"},{"l":6,"f":[{"n":"main","v":[["Till",{"r":"1"}]]}],"o":16}],"out":"open\\nsell\\ncount\\n"},"1lg1vug44":{"steps":[{"l":0,"f":[{"n":"main","v":[["rows",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"rows"}}},{"l":4,"f":[{"n":"main","v":[["rows",{"r":"1"}],["f",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='menu' m…"}}},{"l":5,"o":0},{"l":4,"o":0},{"l":0,"f":[{"n":"main","v":[["rows",{"r":"1"}],["f",{"r":"2"}]],"l":7},{"n":"rows","v":[["path","'menu'"]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"rows","v":[["path","'menu'"],["f",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='menu' m…"}}},{"l":2,"o":0},{"l":1,"o":0,"e":"return","rv":{"r":"4"},"h":{"4":{"t":"generator","s":"genexpr"}}},{"l":7,"f":[{"n":"main","v":[["rows",{"r":"1"}],["f",{"r":"2"}]]}],"o":0,"e":"exc","err":"ValueError: I/O operation on closed file."}],"out":"","err":"ValueError: I/O operation on closed file."},"1obrlow4q":{"steps":[{"l":0,"f":[{"n":"main","v":[["Kitchen",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Kitchen"}}},{"l":1,"f":[{"n":"main","v":[["Kitchen",{"r":"1"}]],"l":6},{"n":"Kitchen.__enter__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Kitchen","k":[]}}},{"l":2,"o":10,"e":"return"},{"l":6,"f":[{"n":"main","v":[["Kitchen",{"r":"1"}]]}],"o":10},{"l":7,"o":15},{"l":8,"o":15,"e":"exc","err":"ZeroDivisionError: division by zero"},{"l":3,"f":[{"n":"main","v":[["Kitchen",{"r":"1"}]],"l":6},{"n":"Kitchen.__exit__","v":[["self",{"r":"2"}],["info",{"r":"3"}]]}],"o":15,"e":"call","h":{"3":{"t":"tuple","i":["ZeroDivisionError",{"r":"4"},{"r":"5"}]},"4":{"t":"ZeroDivisionError","s":"division by zero"},"5":{"t":"traceback","s":""}}},{"l":4,"o":26,"e":"return"},{"l":8,"o":26,"e":"exc","err":"ZeroDivisionError: division by zero"}],"out":"lights on\\ncook\\nlights off\\n","err":"ZeroDivisionError: division by zero"},"1sc6ao86q":{"steps":[{"l":0,"f":[{"n":"main","v":[["Lamp",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Lamp","k":[["on","False"]]}}},{"l":6,"f":[{"n":"main","v":[["Lamp",{"r":"1"}],["lamp",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Lamp","k":[]}}},{"l":7,"o":0},{"l":2,"f":[{"n":"main","v":[["Lamp",{"r":"1"}],["lamp",{"r":"2"}]],"l":8},{"n":"Lamp.__enter__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":3,"o":0,"e":"return","h":{"2":{"t":"Lamp","k":[["on","True"]]}}},{"l":8,"f":[{"n":"main","v":[["Lamp",{"r":"1"}],["lamp",{"r":"2"}]]}],"o":0},{"l":9,"f":[{"n":"main","v":[["Lamp",{"r":"1"}],["lamp",{"r":"2"}],["during","True"]]}],"o":0},{"l":10,"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'burnt soup'"},{"l":4,"f":[{"n":"main","v":[["Lamp",{"r":"1"}],["lamp",{"r":"2"}],["during","True"]],"l":8},{"n":"Lamp.__exit__","v":[["self",{"r":"2"}],["info",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"tuple","i":["ValueError",{"r":"4"},{"r":"5"}]},"4":{"t":"ValueError","s":"invalid literal for int() with base 10:…"},"5":{"t":"traceback","s":""}}},{"l":5,"o":0,"e":"return","h":{"2":{"t":"Lamp","k":[["on","False"]]}}},{"l":8,"f":[{"n":"main","v":[["Lamp",{"r":"1"}],["lamp",{"r":"2"}],["during","True"]]}],"o":0},{"l":11,"o":0,"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'burnt soup'"},{"l":12,"o":0}],"out":""},"1sqbyf344":{"steps":[{"l":0,"f":[{"n":"main","v":[["rows",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"rows"}}},{"l":4,"f":[{"n":"main","v":[["rows",{"r":"1"}],["f",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='menu' m…"}}},{"l":5,"o":0},{"l":4,"o":0},{"l":0,"f":[{"n":"main","v":[["rows",{"r":"1"}],["f",{"r":"2"}]],"l":7},{"n":"rows","v":[["path","'menu'"]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"rows","v":[["path","'menu'"],["f",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='menu' m…"}}},{"l":2,"o":0},{"l":1,"o":0,"e":"return","rv":{"r":"4"},"h":{"4":{"t":"list","i":["'leek'"]}}},{"l":7,"f":[{"n":"main","v":[["rows",{"r":"1"}],["f",{"r":"2"}]]}],"o":9}],"out":"['leek']\\n"},"ph17an3z":{"steps":[{"l":0,"f":[{"n":"main","v":[["Pot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Pot"}}},{"l":1,"f":[{"n":"main","v":[["Pot",{"r":"1"}]],"l":6},{"n":"Pot.__enter__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Pot","k":[]}}},{"l":2,"o":0,"e":"return","rv":"'soup'"},{"l":6,"f":[{"n":"main","v":[["Pot",{"r":"1"}],["p","'soup'"]]}],"o":0},{"l":7,"o":5},{"l":3,"f":[{"n":"main","v":[["Pot",{"r":"1"}],["p","'soup'"]],"l":6},{"n":"Pot.__exit__","v":[["self",{"r":"2"}],["info",{"r":"3"}]]}],"o":5,"e":"call","h":{"3":{"t":"tuple","i":["None","None","None"]}}},{"l":4,"o":12,"e":"return"},{"l":6,"f":[{"n":"main","v":[["Pot",{"r":"1"}],["p","'soup'"]]}],"o":12}],"out":"soup\\nwashed\\n"},"v34wepw6i":{}}`);export{c as default,m as traces};
