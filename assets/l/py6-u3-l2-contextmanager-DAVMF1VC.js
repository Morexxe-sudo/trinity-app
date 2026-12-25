import{l as i,a as n,v as e,c as l,C as o,t,x as r,w as a,m as s,z as d,d as h}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const c=i("py6-u3-l2-contextmanager","Your Own with","@contextmanager: a with from a simple function.","P6.3",[n("","This time there is no class, only a function with a `yield`. In which order do you see the lines?",["lid on, boil, lid off",["lid on, lid off, boil","The function stops at the `yield`. The block runs at this moment."],["boil, lid on, lid off","The part before the `yield` runs first."]],"The function runs up to the `yield`. Then the block runs. After that, the function runs its last part.","What does a function do at a `yield`?",{v:e(`import contextlib
@contextlib.contextmanager
def lid():
    print("lid on")
    yield
    print("lid off")

with lid():
    print("boil")`,{out:`lid on
boil
lid off`})}),l("py6.3-contextmanager","**Your block** runs at the `yield`. (The next unit explains the `@` line.)",o(`import contextlib
@contextlib.contextmanager
def lid():
    print("lid on")
    yield
    print("lid off")
with lid():
    print("boil")`,"stack"),"Before yield: start. After yield: end.",{gate:!0}),t("py6.3-contextmanager","Here the `yield` has a value. What does this print?","7",'The value after `yield` goes to the name after `as`. So `bowl` is `"noodles"`, which has seven letters.',"Which value does the name after `as` get?",{v:e(`import contextlib

@contextlib.contextmanager
def serve():
    yield "noodles"

with serve() as bowl:
    print(len(bowl))`,{out:"7"})}),n("py6.3-finally-yield","Now there is an error inside the block. Is `lid off` still printed?",["No, you see only `lid on`",["Yes, because `with` always cleans up","`with` does go back to the function, but it also brings the error. So the line after `yield` never runs."],["Yes, and the error is ignored","Nothing catches the error."]],"The error appears at the `yield`, inside `lid`. So Python skips the lines below, as with every error. You need a `finally`.","Where in the function does the error appear?",{v:e(`import contextlib
@contextlib.contextmanager
def lid():
    print("lid on")
    yield
    print("lid off")

with lid():
    int("burnt")`,{out:"lid on",err:"ValueError: invalid literal for int() with base 10: 'burnt'"}),sure:!0,role:"miscon"}),r("py6.3-finally-yield","Change it, so that `lid off` is always printed.",`import contextlib
@contextlib.contextmanager
def lid():
    ⟦try⟧:
        yield
    ⟦finally⟧:
        print("lid off")
with lid():
    print("boil")`,["except","else","if True"],"`finally` always runs, with or without an error. **Put the `yield` into a `try` if something must be cleaned up.**","Which word means “in every case”?",{out:`boil
lid off`}),n("py6.3-suppress","`suppress` comes with Python. The plum isn’t in the dict. What does this print?",["`next guest`",["`gone`, then `next guest`",'The error happens in the line before `print("gone")`, and the block ends there.'],["A `KeyError`","`suppress` ignores exactly this type of error."]],"With `suppress(KeyError)`, the block ends at the error, and the program goes on. Other errors aren’t ignored. It is short for `try`, `except KeyError`, `pass`.","Which line gives the error? What comes after the block?",{v:e(`from contextlib import suppress

menu = {"leek": 4}
with suppress(KeyError):
    del menu["plum"]
    print("gone")
print("next guest")`,{out:"next guest"})}),t("py6.3-redirect","`redirect_stdout` also comes with Python. What is printed inside the block goes into `box`. What do you see on the screen?","LEEK","The first `print` wrote into `box`, not on the screen. This is useful for testing functions that print something.","Only one `print` writes on the screen.",{text:!0,v:e(`import io
from contextlib import (
    redirect_stdout,
)
box = io.StringIO()
with redirect_stdout(box):
    print("leek", end="")
print(box.getvalue().upper())`,{out:"LEEK"})}),a("py6.3-contextmanager","The program is almost right, but it crashes. Which line is wrong?",`import contextlib

@contextlib.contextmanager
def lid():
    print("lid on")
    yield

with lid:
    print("boil")`,8,"with lid():","`lid` is only the function. You have to call it to get something that works with `with`.","Do you need the function or the result of calling it?",{err:"TypeError: 'function' object does not support the context manager protocol (missed __exit__ method)",out:`lid on
boil`}),s("py6.3-contextmanager py6.3-enter-exit","You can write the same thing as a class or as a generator. Which parts belong together?",{"before the `yield`":"`__enter__`","after the `yield`":"`__exit__`","the yielded value":"the value for `as`","no `finally`":"an `__exit__` that doesn’t run after an error"},"For something small, use the generator. For something bigger, a class is better.","The `yield` stands for the block. What runs before the block?"),t("py6.2-chain-islice py6.1-lazy","An earlier topic: a generator without an end, and `islice`. What does this print?","6","`islice` takes four numbers: 0, 1, 2 and 3. The sum is 6.","Which four numbers do you get?",{v:e(`from itertools import islice

def plates():
    n = 0
    while True:
        yield n
        n += 1

print(sum(islice(plates(), 4)))`,{out:"6"})}),d("py6.3-finally-yield py6.3-contextmanager","Inside the block, tea costs `price`. After the block, the old price must be back, also after an error.",`@contextlib.contextmanager
def happy(price):
    old = menu["tea"]
    menu["tea"] = price
    try:
        yield
    finally:
        menu["tea"] = old`,"Store the old value, change it, `yield`, change it back. You will see this pattern often.","Two things are missing: the `yield`, and a part that always runs.",{given:`import contextlib
menu = {"tea": 3}`,starter:`@contextlib.contextmanager
def happy(price):
    old = menu["tea"]
    menu["tea"] = price
`,then:`seen = []
try:
    with happy(1):
        seen.append(menu["tea"])
        int("spilled")
except ValueError:
    seen.append(menu["tea"])`,tests:{seen:"[1, 3]"},keys:["try:","yield","finally:",'menu["tea"]',"old"]}),h(["`@contextmanager`: the part before `yield` runs at the start, the part after it at the end","The value after `yield` goes to `as`","Put `try` / `finally` around the `yield`. Otherwise an error skips the clean-up","Python also has ready-made ones: `suppress`, `redirect_stdout`"],"One yield, and you have your own with.")]),m=JSON.parse(`{"11yevdq3s":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"lid","k":[["func",{"r":"2"}]]},"2":{"t":"function","s":"lid"}}},{"l":2,"f":[{"n":"main","v":[["lid",{"r":"1"}]],"l":6},{"n":"lid","v":[]}],"o":0,"e":"call"},{"l":3,"o":7},{"l":4,"o":7,"e":"yield","rv":"None"},{"l":6,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":7,"z":[{"n":"lid","v":[],"l":4}]},{"l":7,"o":12,"z":[{"n":"lid","v":[],"l":4}]},{"l":4,"f":[{"n":"main","v":[["lid",{"r":"1"}]],"l":6},{"n":"lid","v":[]}],"o":12,"e":"resume"},{"l":5,"o":20,"e":"return"},{"l":6,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":20}],"out":"lid on\\nboil\\nlid off\\n"},"1pjy7u892":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["menu",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'tea'","3"]]}}},{"l":3,"f":[{"n":"main","v":[["menu",{"r":"1"}],["happy",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"happy","k":[["func",{"r":"3"}]]},"3":{"t":"function","s":"happy"}}},{"l":10,"f":[{"n":"main","v":[["menu",{"r":"1"}],["happy",{"r":"2"}],["seen",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"list","i":[]}}},{"l":11,"o":0},{"l":3,"f":[{"n":"main","v":[["menu",{"r":"1"}],["happy",{"r":"2"}],["seen",{"r":"4"}]],"l":12},{"n":"happy","v":[["price","1"]]}],"o":0,"e":"call"},{"l":4,"f":[0,{"n":"happy","v":[["price","1"],["old","3"]]}],"o":0},{"l":5,"o":0,"h":{"1":{"t":"dict","k":[["'tea'","1"]]}}},{"l":6,"o":0},{"l":7,"o":0,"e":"yield","rv":"None"},{"l":12,"f":[{"n":"main","v":[["menu",{"r":"1"}],["happy",{"r":"2"}],["seen",{"r":"4"}]]}],"o":0,"z":[{"n":"happy","v":[["price","1"],["old","3"]],"l":7}]},{"l":13,"o":0,"z":[{"n":"happy","v":[["price","1"],["old","3"]],"l":7}],"h":{"4":{"t":"list","i":["1"]}}},{"l":14,"o":0,"z":[{"n":"happy","v":[["price","1"],["old","3"]],"l":7}],"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'spilled'"},{"l":7,"f":[{"n":"main","v":[["menu",{"r":"1"}],["happy",{"r":"2"}],["seen",{"r":"4"}]],"l":12},{"n":"happy","v":[["price","1"],["old","3"]]}],"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'spilled'"},{"l":12,"f":[{"n":"main","v":[["menu",{"r":"1"}],["happy",{"r":"2"}],["seen",{"r":"4"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'tea'","3"]]}}},{"l":15,"o":0,"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'spilled'"},{"l":16,"o":0,"h":{"4":{"t":"list","i":["1","3"]}}}],"out":""},"50k0ht3s":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"lid","k":[["func",{"r":"2"}]]},"2":{"t":"function","s":"lid"}}},{"l":2,"f":[{"n":"main","v":[["lid",{"r":"1"}]],"l":7},{"n":"lid","v":[]}],"o":0,"e":"call"},{"l":3,"o":7},{"l":4,"o":7,"e":"yield","rv":"None"},{"l":7,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":7,"z":[{"n":"lid","v":[],"l":4}]},{"l":8,"o":7,"z":[{"n":"lid","v":[],"l":4}],"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'burnt'"},{"l":4,"f":[{"n":"main","v":[["lid",{"r":"1"}]],"l":7},{"n":"lid","v":[]}],"o":7,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'burnt'"}],"out":"lid on\\n","err":"ValueError: invalid literal for int() with base 10: 'burnt'"},"5nz0zm42":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"lid","k":[["func",{"r":"2"}]]},"2":{"t":"function","s":"lid"}}},{"l":2,"f":[{"n":"main","v":[["lid",{"r":"1"}]],"l":7},{"n":"lid","v":[]}],"o":0,"e":"call"},{"l":3,"o":0},{"l":4,"o":0,"e":"yield","rv":"None"},{"l":7,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":0,"z":[{"n":"lid","v":[],"l":4}]},{"l":8,"o":5,"z":[{"n":"lid","v":[],"l":4}]},{"l":4,"f":[{"n":"main","v":[["lid",{"r":"1"}]],"l":7},{"n":"lid","v":[]}],"o":5,"e":"resume"},{"l":6,"o":13,"e":"return"},{"l":7,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":13}],"out":"boil\\nlid off\\n"},"64sq7w3e":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["serve",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"serve","k":[["func",{"r":"2"}]]},"2":{"t":"function","s":"serve"}}},{"l":3,"f":[{"n":"main","v":[["serve",{"r":"1"}]],"l":6},{"n":"serve","v":[]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"yield","rv":"'noodles'"},{"l":6,"f":[{"n":"main","v":[["serve",{"r":"1"}],["bowl","'noodles'"]]}],"o":0,"z":[{"n":"serve","v":[],"l":4}]},{"l":7,"o":2,"z":[{"n":"serve","v":[],"l":4}]},{"l":4,"f":[{"n":"main","v":[["serve",{"r":"1"}],["bowl","'noodles'"]],"l":6},{"n":"serve","v":[]}],"o":2,"e":"resume"},{"l":4,"o":2,"e":"return"},{"l":6,"f":[{"n":"main","v":[["serve",{"r":"1"}],["bowl","'noodles'"]]}],"o":2}],"out":"7\\n"},"b6xi2337":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"lid","k":[["func",{"r":"2"}]]},"2":{"t":"function","s":"lid"}}},{"l":7,"o":0,"e":"exc","err":"TypeError: 'function' object does not support the context manager protocol (missed __exit__ method)"}],"out":"","err":"TypeError: 'function' object does not support the context manager protocol (missed __exit__ method)"},"h2cnnt3r":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["menu",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'leek'","4"]]}}},{"l":3,"o":0},{"l":4,"o":0,"e":"exc","err":"KeyError: 'plum'"},{"l":3,"o":0},{"l":6,"o":11}],"out":"next guest\\n"},"ipijtn3p":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["plates",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"plates"}}},{"l":2,"f":[{"n":"main","v":[["plates",{"r":"1"}]],"l":8},{"n":"plates","v":[]}],"o":0,"e":"call"},{"l":3,"f":[0,{"n":"plates","v":[["n","0"]]}],"o":0},{"l":4,"o":0,"t":[4,1],"b":1},{"l":5,"o":0,"t":[4,1],"e":"yield","rv":"0"},{"l":5,"o":0,"t":[4,1],"e":"resume"},{"l":6,"f":[0,{"n":"plates","v":[["n","1"]]}],"o":0,"t":[4,1]},{"l":4,"o":0,"t":[4,2],"b":1},{"l":5,"o":0,"t":[4,2],"e":"yield","rv":"1"},{"l":5,"o":0,"t":[4,2],"e":"resume"},{"l":6,"f":[0,{"n":"plates","v":[["n","2"]]}],"o":0,"t":[4,2]},{"l":4,"o":0,"t":[4,3],"b":1},{"l":5,"o":0,"t":[4,3],"e":"yield","rv":"2"},{"l":5,"o":0,"t":[4,3],"e":"resume"},{"l":6,"f":[0,{"n":"plates","v":[["n","3"]]}],"o":0,"t":[4,3]},{"l":4,"o":0,"t":[4,4],"b":1},{"l":5,"o":0,"t":[4,4],"e":"yield","rv":"3"},{"l":8,"f":[{"n":"main","v":[["plates",{"r":"1"}]]}],"o":2}],"out":"6\\n"},"mb4al03t":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"lid","k":[["func",{"r":"2"}]]},"2":{"t":"function","s":"lid"}}},{"l":2,"f":[{"n":"main","v":[["lid",{"r":"1"}]],"l":7},{"n":"lid","v":[]}],"o":0,"e":"call"},{"l":3,"o":7},{"l":4,"o":7,"e":"yield","rv":"None"},{"l":7,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":7,"z":[{"n":"lid","v":[],"l":4}]},{"l":8,"o":12,"z":[{"n":"lid","v":[],"l":4}]},{"l":4,"f":[{"n":"main","v":[["lid",{"r":"1"}]],"l":7},{"n":"lid","v":[]}],"o":12,"e":"resume"},{"l":5,"o":20,"e":"return"},{"l":7,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":20}],"out":"lid on\\nboil\\nlid off\\n"},"oztw2239":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"lid","k":[["func",{"r":"2"}]]},"2":{"t":"function","s":"lid"}}},{"l":3,"f":[{"n":"main","v":[["lid",{"r":"1"}]],"l":7},{"n":"lid","v":[]}],"o":0,"e":"call"},{"l":4,"o":7},{"l":5,"o":7,"e":"yield","rv":"None"},{"l":7,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":7,"z":[{"n":"lid","v":[],"l":5}]},{"l":8,"o":12,"z":[{"n":"lid","v":[],"l":5}]},{"l":5,"f":[{"n":"main","v":[["lid",{"r":"1"}]],"l":7},{"n":"lid","v":[]}],"o":12,"e":"resume"},{"l":5,"o":12,"e":"return"},{"l":7,"f":[{"n":"main","v":[["lid",{"r":"1"}]]}],"o":12}],"out":"lid on\\nboil\\n"},"u8x5yf4g":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":4,"f":[{"n":"main","v":[["box",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"StringIO","s":"_io.StringIO object"}}},{"l":5,"o":0},{"l":6,"o":0},{"l":5,"o":0},{"l":7,"o":5}],"out":"LEEK\\n"}}`);export{c as default,m as traces};
