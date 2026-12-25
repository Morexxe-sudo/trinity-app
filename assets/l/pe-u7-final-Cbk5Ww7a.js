import{l as i,t,v as e,a as n,y as s,w as r,x as o,z as a,m as l}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const d=i("pe-u7-final","Final Test","Everything, from print to dataclass.","P1.2 P1.3 P1.4 P1.5 P2.3 P3.1 P3.4 P4.1 P5.1 P5.2 P5.3 P5.5",[t("py1.2-floor-mod","There are 250 g of dough, and one dumpling needs 40 g. What does this print?","16","That makes 6 full dumplings, with 10 g left over. 6 + 10 is 16.","",{v:e(`dough = 250
n = dough // 40
rest = dough % 40
print(n + rest)`,{out:"16"})}),n("py1.4-truthy","`letters` is 0. What does this print?",["`Rest`",["`Fly`","0 counts as false, so the first block doesn’t run."],["`0`","The program never prints `letters` itself."],["A `TypeError`","`if` takes any value, not only `True` and `False`."]],"There is no comparison, so Python asks whether `letters` counts as true. 0 counts as false.","",{v:e(`letters = 0
if letters:
    print("Fly")
else:
    print("Rest")`,{out:"Rest"}),grid:!0}),s("py1.5-accumulate py1.5-break-continue","Add up all prices that are **6 or more**. Skip the smaller ones.",`total = 0
for price in [8, 5, 12]:
    if price < 6:
        continue
    total += price
print(total)`,"`continue` goes to the next price, so only 8 and 12 are added.","",{indent:!0,extra:["total = price"],out:"20"}),t("py2.5-listcomp-if py2.3-items","A dict holds the days each book is late. What does this print?","2","Two books are more than 7 days late: Atlas (12) and Birds (41).","",{v:e(`late = {"Atlas": 12, "Maps": 0,
        "Birds": 41}
x = [b for b, d in late.items()
     if d > 7]
print(len(x))`,{out:"2"})}),n("py3.1-print-vs-return py3.1-return","The function prints and also returns a value. What appears on the screen?",["`Soup!` twice, then `4`",["`Soup!`, `8`, `Soup!`, `4`","The 8 was returned, but the program doesn’t print it."],["Only `4`","Both calls run, and each one prints `Soup!`."],["`Soup!` once, then `4`","Line 5 also runs the function. Only its result is not used."]],"`print` shows something, `return` only gives a value back. Nobody uses the 8 from line 5. The 4 from line 6 is printed.","",{v:e(`def cost(n):
    print("Soup!")
    return n * 4

cost(2)
print(cost(1))`,{out:`Soup!
Soup!
4`}),sure:!0}),r("py3.1-return","Is one of the parcels heavier than 5 kg? 9 is, but the program prints False. Which line is wrong?",`def heavy(loads):
    for kg in loads:
        if kg > 5:
            return True
        return False

print(heavy([2, 9]))`,5,"    return False","`return` ends the function, here after the first parcel. You can only return False when the loop has checked all of them.","",{wrong:"False",out:"True"}),t("py3.3-pass-object","The function removes one name. How many names are in `files` at the end?","2","The function gets the **same list**, not a copy. So the name is also gone outside.","",{v:e(`def tidy(names):
    names.remove("final")

files = ["cat", "final", "tax"]
tidy(files)
print(len(files))`,{out:"2"})}),o("py3.4-key py3.4-lambda","Find the book with the **most** days.",`late = [("Atlas", 12),
        ("Birds", 41),
        ("Maps", 7)]
b = max(late, key=⟦lambda x: x[1]⟧)
print(b[0])`,["lambda x: x[0]","len","x[1]"],"`key` takes a function. This one gives back the number of each pair, and `max` compares the numbers.","",{out:"Birds"}),a("py3.1-def py3.1-default py3.1-return","Write `fee(days, rate=2)`. It returns `days * rate`, but 0 if `days` is 7 or less. `fee(10)` is 20, `fee(3)` is 0.",`def fee(days, rate=2):
    if days <= 7:
        return 0
    return days * rate`,"The first `return` handles the easy case. `rate` is 2 if the call gives no other value.","",{tests:{"fee(10)":"20","fee(3)":"0","fee(7)":"0","fee(8, 3)":"24","fee(10, rate=1)":"10"},keys:["def","return","days","rate"]}),s("py4.1-try-except py4.1-specific","One of these texts isn’t a number. Count it as 0, and print both numbers.",`for t in ["12", "many"]:
    try:
        pages = int(t)
    except ValueError:
        pages = 0
    print(pages)`,'`int("many")` raises a ValueError. Python jumps to the matching `except`, and then the program goes on.',"",{indent:!0,extra:["except KeyError:"],out:`12
0`}),o("py7.1-modes py1.3-fstring py1.3-format-2f","A new line should go **after** the old ones in the file, and it must be `Atlas: 3.50`.",`fee = 3.5
row = ⟦f⟧"Atlas: {fee⟦:.2f⟧}"
with open("f.txt", "w") as f:
    f.write("Birds: 2.00\\n")
with open("f.txt", "⟦a⟧") as f:
    f.write(row + "\\n")
with open("f.txt") as f:
    print(f.read())`,["w","r",":2"],'`"a"` adds at the end. `"w"` would delete the old line. The `f` makes the braces work, and `:.2f` shows two digits.',"",{out:`Birds: 2.00
Atlas: 3.50`}),l("py4.1-traceback py2.3-get py1.1-valueerror py1.1-concat py7.1-not-found","Which error does each line cause?",{'`int("six")`':"ValueError",'`{"a": 1}["b"]`':"KeyError",'`"5" + 5`':"TypeError",'`open("nope.txt")`':"FileNotFoundError"},"A text that isn’t a number, a missing key, types that don’t fit together, a missing file.",""),r("py5.1-attributes py5.1-self","The book has waited 5 days, but the program prints 0. Which line is wrong?",`class Book:
    def __init__(self):
        self.days = 0
    def wait(self, n):
        days = n

b = Book()
b.wait(5)
print(b.days)`,5,"        self.days += n","`days` without `self` is a local name, and it is gone when the method ends. `self.days` belongs to the book.","",{wrong:"0",out:"5"}),t("py5.1-class-attr","Bowl `a` gets its own price. What does this print?","8","`a.price = 6` changes only `a`. `b` has no price of its own, so it uses the class: 4 + 4 is 8.","",{v:e(`class Bowl:
    price = 4

a, b = Bowl(), Bowl()
a.price = 6
print(b.price + Bowl.price)`,{out:"8"}),sure:!0}),n("py5.1-repr py5.1-str","The same book is printed alone and **inside a list**. What do you see?",["`Atlas [Book(1)]`",["`Atlas [Atlas]`","A list doesn’t use `__str__`."],["`Book(1) [Book(1)]`","`print` uses `__str__` first, and this class has one."],["`Book(1) [Atlas]`","It is the other way round."]],"`print` uses `__str__` for the book. A list uses `__repr__` for its items.","",{v:e(`class Book:
    def __str__(self):
        return "Atlas"
    def __repr__(self):
        return "Book(1)"

b = Book()
print(b, [b])`,{out:"Atlas [Book(1)]"})}),o("py5.2-property","Is the loan late? The last line has **no brackets**, and it must print `True`.",`class Loan:
    def __init__(self, days):
        self.days = days
    ⟦@property⟧
    def late(self):
        return ⟦self.days⟧ > 30

print(Loan(41).late)`,["@late","@dataclass","days"],"`@property` runs the method when you read `.late`. Inside the method, the days are in `self.days`.","",{out:"True"}),r("py5.3-super","Every bird needs a name, also a `Racer`. Which line is wrong?",`class Bird:
    def __init__(self, name):
        self.name = name
class Racer(Bird):
    def __init__(self, name):
        super().__init__()
        self.wins = 0

print(Racer("Rosa").name)`,6,"        super().__init__(name)","The `__init__` of the parent stores the name, so you have to pass the name to it.","",{err:"TypeError: Bird.__init__() missing 1 required positional argument: 'name'",out:"Rosa"}),a("py5.3-inherit py5.3-override",'Write `Racer`. It is a `Bird`, but its `speed` is 120 and its `tag()` returns `"fast"`. Everything else stays the same.',`class Racer(Bird):
    speed = 120
    def tag(self):
        return "fast"`,"You replace two things. `time()` is inherited, and it uses the new speed.","",{given:`class Bird:
    speed = 60
    def tag(self):
        return "post"
    def time(self, km):
        return km / self.speed`,tests:{"Racer().tag()":"'fast'","Racer().time(240)":"2.0","isinstance(Racer(), Bird)":"True","Bird().time(240)":"4.0"},keys:["class","Bird","speed","def","self","return"]}),n("py5.3-duck py5.3-attribute-error","The loop calls `call()` on three things: a crow, the number 7 and a horn. What happens?",["`Kra`, then it crashes",["`Kra`, `Toot`","Python doesn’t skip the 7. The loop calls `call()` on it too."],["It crashes before anything is printed","Python doesn’t check the list before the loop starts."],["`Kra`, `Toot`, then it crashes","The 7 comes before the horn."]],"The loop takes one thing after the other. The number 7 has no `call`, so you get an AttributeError, and the horn is never reached.","",{v:e(`class Crow:
    def call(self): print("Kra")
class Horn:
    def call(self): print("Toot")

for x in [Crow(), 7, Horn()]:
    x.call()`,{out:"Kra",err:"AttributeError: 'int' object has no attribute 'call'"})}),a("py5.5-dataclass py5.5-dc-gets","Write a dataclass `Dish` with a `price` (whole number) and a method `cost(n)` that returns the price of `n` plates. `Dish(4).cost(3)` is 12.",`@dataclass
class Dish:
    price: int
    def cost(self, n):
        return self.price * n`,"One line with a type is enough: Python writes `__init__`, `__repr__` and `__eq__`. You add your own method as usual.","",{given:"from dataclasses import dataclass",tests:{"Dish(4).cost(3)":"12","Dish(2)":"Dish(price=2)","Dish(2) == Dish(2)":"True"},keys:["@dataclass","class","def","self","return","price",": int"]})],"check"),u=JSON.parse(`{"14hrzq236":{"steps":[{"l":0,"f":[{"n":"main","v":[["t","'12'"]]}],"o":0,"t":[0,1],"b":1},{"l":1,"o":0,"t":[0,1]},{"l":2,"f":[{"n":"main","v":[["t","'12'"],["pages","12"]]}],"o":0,"t":[0,1]},{"l":5,"o":3,"t":[0,1]},{"l":0,"f":[{"n":"main","v":[["t","'many'"],["pages","12"]]}],"o":3,"t":[0,2],"b":1},{"l":1,"o":3,"t":[0,2]},{"l":2,"o":3,"t":[0,2],"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'many'"},{"l":3,"o":3,"t":[0,2],"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'many'"},{"l":4,"f":[{"n":"main","v":[["t","'many'"],["pages","0"]]}],"o":3,"t":[0,2]},{"l":5,"o":5,"t":[0,2]},{"l":0,"o":5,"b":0}],"out":"12\\n0\\n"},"186qv2z2t":{"steps":[{"l":0,"f":[{"n":"main","v":[["total","0"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["total","0"],["price","8"]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1],"b":0},{"l":4,"f":[{"n":"main","v":[["total","8"],["price","8"]]}],"o":0,"t":[1,1]},{"l":1,"f":[{"n":"main","v":[["total","8"],["price","5"]]}],"o":0,"t":[1,2],"b":1},{"l":2,"o":0,"t":[1,2],"b":1},{"l":3,"o":0,"t":[1,2]},{"l":1,"f":[{"n":"main","v":[["total","8"],["price","12"]]}],"o":0,"t":[1,3],"b":1},{"l":2,"o":0,"t":[1,3],"b":0},{"l":4,"f":[{"n":"main","v":[["total","20"],["price","12"]]}],"o":0,"t":[1,3]},{"l":1,"o":0,"b":0},{"l":5,"o":3}],"out":"20\\n"},"1d9tm7s2x":{"steps":[{"l":0,"f":[{"n":"main","v":[["tidy",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"tidy"}}},{"l":3,"f":[{"n":"main","v":[["tidy",{"r":"1"}],["files",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["'cat'","'final'","'tax'"]}}},{"l":0,"f":[{"n":"main","v":[["tidy",{"r":"1"}],["files",{"r":"2"}]],"l":4},{"n":"tidy","v":[["names",{"r":"2"}]]}],"o":0,"e":"call"},{"l":1,"o":0,"e":"return","h":{"2":{"t":"list","i":["'cat'","'tax'"]}}},{"l":4,"f":[{"n":"main","v":[["tidy",{"r":"1"}],["files",{"r":"2"}]]}],"o":0},{"l":5,"o":2}],"out":"2\\n"},"1fa9hga48":{"steps":[{"l":0,"f":[{"n":"main","v":[["Loan",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Loan"}}},{"l":1,"f":[{"n":"main","v":[["Loan",{"r":"1"}]],"l":7},{"n":"Loan.__init__","v":[["self",{"r":"2"}],["days","41"]]}],"o":0,"e":"call","h":{"2":{"t":"Loan","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Loan","k":[["days","41"]]}}},{"l":4,"f":[0,{"n":"Loan.late","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"return","rv":"True"},{"l":7,"f":[{"n":"main","v":[["Loan",{"r":"1"}]]}],"o":5}],"out":"True\\n"},"1j7d0ca3c":{"steps":[{"l":0,"f":[{"n":"main","v":[["heavy",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"heavy"}}},{"l":0,"f":[{"n":"main","v":[["heavy",{"r":"1"}]],"l":6},{"n":"heavy","v":[["loads",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"list","i":["2","9"]}}},{"l":1,"f":[0,{"n":"heavy","v":[["loads",{"r":"2"}],["kg","2"]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1],"b":0},{"l":1,"f":[0,{"n":"heavy","v":[["loads",{"r":"2"}],["kg","9"]]}],"o":0,"t":[1,2],"b":1},{"l":2,"o":0,"t":[1,2],"b":1},{"l":3,"o":0,"t":[1,2],"e":"return","rv":"True"},{"l":6,"f":[{"n":"main","v":[["heavy",{"r":"1"}]]}],"o":5}],"out":"True\\n"},"1oca4b95b":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bird",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bird"}}},{"l":3,"f":[{"n":"main","v":[["Bird",{"r":"1"}],["Racer",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Racer"}}},{"l":4,"f":[{"n":"main","v":[["Bird",{"r":"1"}],["Racer",{"r":"2"}]],"l":8},{"n":"Racer.__init__","v":[["self",{"r":"3"}],["name","'Rosa'"]]}],"o":0,"e":"call","h":{"3":{"t":"Racer","k":[]}}},{"l":5,"o":0,"e":"exc","err":"TypeError: Bird.__init__() missing 1 required positional argument: 'name'"},{"l":8,"f":[{"n":"main","v":[["Bird",{"r":"1"}],["Racer",{"r":"2"}]]}],"o":0,"e":"exc","err":"TypeError: Bird.__init__() missing 1 required positional argument: 'name'"}],"out":"","err":"TypeError: Bird.__init__() missing 1 required positional argument: 'name'"},"1sth8t3o":{"steps":[{"l":0,"f":[{"n":"main","v":[["Book",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Book"}}},{"l":6,"f":[{"n":"main","v":[["Book",{"r":"1"}],["b",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Book","k":[]}}},{"l":1,"f":[{"n":"main","v":[["Book",{"r":"1"}],["b",{"r":"2"}]],"l":7},{"n":"Book.__str__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":2,"o":0,"e":"return","rv":"'Atlas'"},{"l":3,"f":[0,{"n":"Book.__repr__","v":[["self",{"r":"2"}]]}],"o":6,"e":"call"},{"l":4,"o":6,"e":"return","rv":"'Book(1)'"},{"l":7,"f":[{"n":"main","v":[["Book",{"r":"1"}],["b",{"r":"2"}]]}],"o":16}],"out":"Atlas [Book(1)]\\n"},"1uxv1y31s":{"steps":[{"l":0,"f":[{"n":"main","v":[["letters","0"]]}],"o":0},{"l":1,"o":0,"b":0},{"l":4,"o":5}],"out":"Rest\\n"},"1v7e6t63g":{"steps":[{"l":0,"f":[{"n":"main","v":[["heavy",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"heavy"}}},{"l":0,"f":[{"n":"main","v":[["heavy",{"r":"1"}]],"l":6},{"n":"heavy","v":[["loads",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"list","i":["2","9"]}}},{"l":1,"f":[0,{"n":"heavy","v":[["loads",{"r":"2"}],["kg","2"]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1],"b":0},{"l":4,"o":0,"t":[1,1],"e":"return","rv":"False"},{"l":6,"f":[{"n":"main","v":[["heavy",{"r":"1"}]]}],"o":6}],"out":"False\\n"},"1wjy5g720":{"steps":[{"l":0,"f":[{"n":"main","v":[["cost",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"cost"}}},{"l":0,"f":[{"n":"main","v":[["cost",{"r":"1"}]],"l":4},{"n":"cost","v":[["n","2"]]}],"o":0,"e":"call"},{"l":1,"o":6},{"l":2,"o":6,"e":"return","rv":"8"},{"l":4,"f":[{"n":"main","v":[["cost",{"r":"1"}]]}],"o":6},{"l":0,"f":[{"n":"main","v":[["cost",{"r":"1"}]],"l":5},{"n":"cost","v":[["n","1"]]}],"o":6,"e":"call"},{"l":1,"o":12},{"l":2,"o":12,"e":"return","rv":"4"},{"l":5,"f":[{"n":"main","v":[["cost",{"r":"1"}]]}],"o":14}],"out":"Soup!\\nSoup!\\n4\\n"},"4xqbk28":{"steps":[{"l":0,"f":[{"n":"main","v":[["fee",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"fee"}}}],"out":""},"6ctf621p":{"steps":[{"l":0,"f":[{"n":"main","v":[["dough","250"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["dough","250"],["n","6"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["dough","250"],["n","6"],["rest","10"]]}],"o":0},{"l":3,"o":3}],"out":"16\\n"},"c2vx0p3v":{"steps":[{"l":0,"f":[{"n":"main","v":[["Book",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Book"}}},{"l":1,"f":[{"n":"main","v":[["Book",{"r":"1"}]],"l":6},{"n":"Book.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Book","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Book","k":[["days","0"]]}}},{"l":6,"f":[{"n":"main","v":[["Book",{"r":"1"}],["b",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Book",{"r":"1"}],["b",{"r":"2"}]],"l":7},{"n":"Book.wait","v":[["self",{"r":"2"}],["n","5"]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","h":{"2":{"t":"Book","k":[["days","5"]]}}},{"l":7,"f":[{"n":"main","v":[["Book",{"r":"1"}],["b",{"r":"2"}]]}],"o":0},{"l":8,"o":2}],"out":"5\\n"},"d3wvm92g":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bowl",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bowl","k":[["price","4"]]}}},{"l":3,"f":[{"n":"main","v":[["Bowl",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]]}],"o":0,"h":{"2":{"t":"Bowl","k":[]},"3":{"t":"Bowl","k":[]}}},{"l":4,"o":0,"h":{"2":{"t":"Bowl","k":[["price","6"]]}}},{"l":5,"o":2}],"out":"8\\n"},"ewolpu5f":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bird",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bird"}}},{"l":3,"f":[{"n":"main","v":[["Bird",{"r":"1"}],["Racer",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Racer"}}},{"l":4,"f":[{"n":"main","v":[["Bird",{"r":"1"}],["Racer",{"r":"2"}]],"l":8},{"n":"Racer.__init__","v":[["self",{"r":"3"}],["name","'Rosa'"]]}],"o":0,"e":"call","h":{"3":{"t":"Racer","k":[]}}},{"l":1,"f":[0,{"n":"Racer.__init__","v":[["self",{"r":"3"}],["name","'Rosa'"]],"l":5},{"n":"Bird.__init__","v":[["self",{"r":"3"}],["name","'Rosa'"]]}],"o":0,"e":"call"},{"l":2,"o":0,"e":"return","h":{"3":{"t":"Racer","k":[["name","'Rosa'"]]}}},{"l":5,"f":[0,{"n":"Racer.__init__","v":[["self",{"r":"3"}],["name","'Rosa'"]]}],"o":0},{"l":6,"o":0,"e":"return","h":{"3":{"t":"Racer","k":[["name","'Rosa'"],["wins","0"]]}}},{"l":8,"f":[{"n":"main","v":[["Bird",{"r":"1"}],["Racer",{"r":"2"}]]}],"o":5}],"out":"Rosa\\n"},"mul1pp5i":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bird",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bird","k":[["speed","60"]]}}},{"l":6,"f":[{"n":"main","v":[["Bird",{"r":"1"}],["Racer",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Racer","k":[["speed","120"]]}}}],"out":""},"poulwh5d":{"steps":[{"l":0,"f":[{"n":"main","v":[["fee","3.5"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["fee","3.5"],["row","'Atlas: 3.50'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["fee","3.5"],["row","'Atlas: 3.50'"],["f",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='f.txt' …"}}},{"l":3,"o":0},{"l":2,"o":0},{"l":4,"f":[{"n":"main","v":[["fee","3.5"],["row","'Atlas: 3.50'"],["f",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='f.txt' …"}}},{"l":5,"o":0},{"l":4,"o":0},{"l":6,"f":[{"n":"main","v":[["fee","3.5"],["row","'Atlas: 3.50'"],["f",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='f.txt' …"}}},{"l":7,"o":25},{"l":6,"o":25}],"out":"Birds: 2.00\\nAtlas: 3.50\\n\\n"},"q49aqa3g":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Dish",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Dish"}}}],"out":""},"qlikoa35":{"steps":[{"l":0,"f":[{"n":"main","v":[["late",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'Atlas'","12"],["'Maps'","0"],["'Birds'","41"]]}}},{"l":2,"f":[{"n":"main","v":[["late",{"r":"1"}],["x",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["'Atlas'","'Birds'"]}}},{"l":4,"o":2}],"out":"2\\n"},"u5fgne34":{"steps":[{"l":0,"f":[{"n":"main","v":[["late",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[{"r":"2"},{"r":"3"},{"r":"4"}]},"2":{"t":"tuple","i":["'Atlas'","12"]},"3":{"t":"tuple","i":["'Birds'","41"]},"4":{"t":"tuple","i":["'Maps'","7"]}}},{"l":3,"f":[{"n":"main","v":[["late",{"r":"1"}],["b",{"r":"3"}]]}],"o":0},{"l":4,"o":6}],"out":"Birds\\n"},"ud8n9s3p":{"steps":[{"l":0,"f":[{"n":"main","v":[["Book",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Book"}}},{"l":1,"f":[{"n":"main","v":[["Book",{"r":"1"}]],"l":6},{"n":"Book.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Book","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Book","k":[["days","0"]]}}},{"l":6,"f":[{"n":"main","v":[["Book",{"r":"1"}],["b",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Book",{"r":"1"}],["b",{"r":"2"}]],"l":7},{"n":"Book.wait","v":[["self",{"r":"2"}],["n","5"]]}],"o":0,"e":"call"},{"l":4,"f":[0,{"n":"Book.wait","v":[["self",{"r":"2"}],["n","5"],["days","5"]]}],"o":0,"e":"return"},{"l":7,"f":[{"n":"main","v":[["Book",{"r":"1"}],["b",{"r":"2"}]]}],"o":0},{"l":8,"o":2}],"out":"0\\n"},"yzsfbb3q":{"steps":[{"l":0,"f":[{"n":"main","v":[["Crow",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Crow"}}},{"l":2,"f":[{"n":"main","v":[["Crow",{"r":"1"}],["Horn",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Horn"}}},{"l":5,"f":[{"n":"main","v":[["Crow",{"r":"1"}],["Horn",{"r":"2"}],["x",{"r":"3"}]]}],"o":0,"t":[5,1],"b":1,"h":{"3":{"t":"Crow","k":[]}}},{"l":1,"f":[{"n":"main","v":[["Crow",{"r":"1"}],["Horn",{"r":"2"}],["x",{"r":"3"}]],"l":6},{"n":"Crow.call","v":[["self",{"r":"3"}]]}],"o":0,"e":"call"},{"l":1,"o":4,"e":"return"},{"l":6,"f":[{"n":"main","v":[["Crow",{"r":"1"}],["Horn",{"r":"2"}],["x",{"r":"3"}]]}],"o":4,"t":[5,1]},{"l":5,"f":[{"n":"main","v":[["Crow",{"r":"1"}],["Horn",{"r":"2"}],["x","7"]]}],"o":4,"t":[5,2],"b":1},{"l":6,"o":4,"t":[5,2],"e":"exc","err":"AttributeError: 'int' object has no attribute 'call'"}],"out":"Kra\\n","err":"AttributeError: 'int' object has no attribute 'call'"}}`);export{d as default,u as traces};
