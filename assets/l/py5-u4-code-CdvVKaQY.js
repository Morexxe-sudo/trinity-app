import{J as s,K as e,M as n}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const l=s("py5-u4-code","Special Methods","P5.4",[e("Bag with a Length","bag",1,'Give `Bag` two special methods, so that `len(bag)` counts the things, and `"map" in bag` tells you whether something is in it.',["    def __len__(self):","        return len(self.things)","","    def __contains__(self, x):","        return x in self.things"],"`len(bag)` calls `__len__`, and `in` calls `__contains__`. An empty bag now also counts as false.","Which method does `len` call? And which one belongs to `in`? Its name means “to have inside”.",{given:`class Bag:
    def __init__(self, *things):
        self.things = list(things)`,starter:["    "],tests:{'len(Bag("map", "tea"))':"2",'"map" in Bag("map")':"True",'"hat" in Bag("map")':"False","bool(Bag())":"False"},keys:["def","__len__(self):","__contains__(self, x):","return","len(","self.things","in"]}),e("Same Card","playing-cards",1,'Two cards are equal if the value and the suit are the same. Write the class `Card` with `value` and `suit`, and the method for `==`. If the other thing isn’t a card, like in `card == "K"`, the result is `False`.',`class Card:
    def __init__(self, value, suit):
        self.value = value
        self.suit = suit

    def __eq__(self, o):
        if not isinstance(o, Card):
            return NotImplemented
        return (self.value == o.value
                and self.suit == o.suit)`,'Without `__eq__`, two cards are never equal. `NotImplemented` makes `card == "K"` False, and not a crash.',"Which method belongs to `==`? And what should happen if the other thing isn’t a card?",{tests:{'Card("K", "♠") == Card("K", "♠")':"True",'Card("K", "♠") == Card("K", "♥")':"False",'Card("K", "♠") == "K"':"False"},keys:["class","Card:","def","__init__(","self.value","self.suit","__eq__(self, o):","isinstance(","return","NotImplemented","and","=="]}),n("Equal, but Not Equal",1,"Two coins with the same value should be equal. But `Coin(5) == Coin(5)` is `False`.",`class Coin:
    def __init__(self, value):
        self.value = value
    def equals(self, other):
        return self.value == other.value`,`class Coin:
    def __init__(self, value):
        self.value = value
    def __eq__(self, other):
        return self.value == other.value`,"`==` looks for a method with the exact name `__eq__`. `equals` is Java’s name for it.","What is the name of the special method for `==`?",{tests:{"Coin(5) == Coin(5)":"True","Coin(5) == Coin(1)":"False"}}),e("Add Up Money","coins",2,'Write the class `Money(cents)`. `+` gives a **new** `Money`. `str(Money(1205))` is `"12.05"`. Also `sum([Money(5), Money(7)])` must work.',`class Money:
    def __init__(self, cents):
        self.cents = cents

    def __add__(self, o):
        return Money(self.cents + o.cents)

    def __radd__(self, n):
        return Money(self.cents + n)

    def __str__(self):
        e, c = divmod(self.cents, 100)
        return f"{e}.{c:02}"`,"`sum` starts with `0 + money`, and a 0 can’t add money. So Python asks the right side: `__radd__`.","`sum` starts with 0, so you also need the method for the right side. `:02` writes 5 as `05`.",{then:"a, b = Money(1200), Money(5)",tests:{"str(a + b)":"'12.05'","str(sum([a, b, b]))":"'12.10'","a.cents":"1200"},keys:["class","Money:","def","__init__(","self.cents","__add__(self, o):","__radd__(self, n):","__str__(self):","return","Money(","divmod(",":02"]}),e("Which Version Is Newer","app",2,'As texts, `"3.9"` is bigger than `"3.14"`. Write the class `Version(text)` with `text`, and the method for `<`, so that versions are compared as numbers and `sorted` works.',`class Version:
    def __init__(self, text):
        self.text = text
        parts = text.split(".")
        self.nums = [int(p) for p in parts]

    def __lt__(self, o):
        return self.nums < o.nums`,"Lists are compared number by number, so 3 is equal and then 9 is less than 14. `sorted`, `min` and `max` need only `__lt__`.",'Turn `"3.14"` into a list of numbers. Python can compare lists already.',{then:`vs = [Version("3.14"),
      Version("3.9"), Version("2.7")]`,tests:{"[v.text for v in sorted(vs)]":"['2.7', '3.9', '3.14']","max(vs).text":"'3.14'",'Version("3") < Version("3.1")':"True"},keys:["class","Version:","def","__init__(self, text):","self.text",'.split(".")',"int(","__lt__(self, o):","return","<"]}),e("Pairs in Any Order","users",2,'A `Duo("Lou", "Kofi")` is the same as `Duo("Kofi", "Lou")`. Write the class, so that equal duos count only once in a set.',`class Duo:
    def __init__(self, a, b):
        self.names = frozenset([a, b])

    def __eq__(self, o):
        if not isinstance(o, Duo):
            return NotImplemented
        return self.names == o.names

    def __hash__(self):
        return hash(self.names)`,"A frozenset has no order and can’t change, so it is good for both methods. `tuple(sorted([a, b]))` works too.","Store the names in a form without an order. A set needs two methods: one to compare, one for the hash.",{then:`a = Duo("Lou", "Kofi")
b = Duo("Kofi", "Lou")
c =  Duo("Lou", "Ines")`,tests:{"a == b":"True","a == c":"False","len({a, b, c})":"2"},keys:["class","Duo:","def","__init__(","self.names","frozenset(","__eq__(self, o):","__hash__(self):","hash(","return","=="]}),e("Function with a Memory","key",2,"Write the class `Door(code)`. You can call a door like a function: `door(1234)` returns `True` if the code is right. It counts the wrong tries in `wrong`. After three wrong tries, it is always `False`.",`class Door:
    def __init__(self, code):
        self.code = code
        self.wrong = 0

    def __call__(self, n):
        if self.wrong >= 3:
            return False
        if n == self.code:
            return True
        self.wrong += 1
        return False`,"`door(…)` calls `__call__`. The object remembers the number of tries between the calls.","Which special method runs for `door(…)`? First test whether the door is already blocked.",{then:`d = Door(1234)
try_all = [d(1), d(1234), d(2),
           d(3), d(1234)]`,tests:{try_all:"[False, True, False, False, False]","d.wrong":"3"},keys:["class","Door:","def","__init__(self, code):","self.code","self.wrong","__call__(self, n):","if",">= 3","==","return","True","False","+= 1"]}),n("Adding Changes the Old One",2,"`a + b` should give a **new** `Money` object. At the moment, `a` itself gets bigger.",`class Money:
    def __init__(self, n):
        self.n = n
    def __add__(self, other):
        self.n += other.n
        return self`,`class Money:
    def __init__(self, n):
        self.n = n
    def __add__(self, other):
        return Money(self.n + other.n)`,"Nobody expects that `a + b` changes `a`. With numbers, this doesn’t happen either. Create a new object with the sum.","Return `Money(…)` with the sum.",{then:`a, b = Money(3), Money(4)
c = a + b`,tests:{"c.n":"7","a.n, b.n":"(3, 4)"}}),e("Points You Can Move","maze",3,"Write the class `Vec(x, y)`. `a + b` adds both parts, `a * 3` and also `3 * a` multiply both parts, and `==` compares them. `repr` shows `Vec(2, 5)`.",`class Vec:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __add__(self, o):
        return Vec(self.x + o.x, self.y + o.y)
    def __mul__(self, n):
        return Vec(self.x * n, self.y * n)
    def __rmul__(self, n):
        return self * n
    def __eq__(self, o):
        return (self.x, self.y) == (o.x, o.y)
    def __repr__(self):
        return f"Vec({self.x}, {self.y})"`,"For `3 * a`, the 3 doesn’t know a `Vec`, so Python calls `__rmul__` on the right side, like `__radd__` for `+`.","You know `__radd__` for the right side of a plus. The method for the right side of `*` has the same form.",{then:"a = Vec(1, 2)",tests:{"a + Vec(1, 3)":"Vec(2, 5)","a * 3":"Vec(3, 6)","3 * a":"Vec(3, 6)","a + a == a * 2":"True",a:"Vec(1, 2)"},keys:["class","Vec:","def","__init__(","self.x","self.y","__add__(self, o):","__mul__(self, n):","__rmul__(self, n):","__eq__(self, o):","__repr__(self):","return","Vec(",'f"']}),e("A Grid with Brackets","sheet",3,'Write the class `Grid(w, h)`. `grid[2, 1]` reads the place x=2, y=1, and `grid[2, 1] = "#"` changes it. An empty place gives `"."`. Outside the grid, both raise an `IndexError`.',`class Grid:
    def __init__(self, w, h):
        self.w, self.h = w, h
        self.cells = {}
    def check(self, spot):
        x, y = spot
        if not (0 <= x < self.w
                and 0 <= y < self.h):
            raise IndexError(spot)
    def __getitem__(self, spot):
        self.check(spot)
        return self.cells.get(spot, ".")
    def __setitem__(self, spot, mark):
        self.check(spot)
        self.cells[spot] = mark`,"`grid[2, 1]` passes one tuple, `(2, 1)`. A dict stores only the places that are not empty. The check stands in one method, and both others use it.","`grid[2, 1]` passes the tuple `(2, 1)` to `__getitem__`. For setting, the method is `__setitem__(self, spot, mark)`.",{given:`def error(f, *args):
    try:
        return f(*args)
    except Exception as e:
        return type(e).__name__`,then:`g = Grid(3, 2)
g[2, 1] = "#"`,tests:{"(g[2, 1], g[0, 0])":"('#', '.')","error(g.__getitem__, (3, 0))":"'IndexError'",'error(g.__setitem__, (0, -1), "#")':"'IndexError'"},keys:["class","Grid:","def","__init__(","__getitem__(self, spot):","__setitem__(self, spot, mark):","self.cells","x, y = spot","if","<=","<","raise","IndexError(","return",".get("]})]),a=JSON.parse(`{"1hynkuig8":{"steps":[{"l":0,"f":[{"n":"main","v":[["error",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"error"}}},{"l":5,"f":[{"n":"main","v":[["error",{"r":"1"}],["Grid",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Grid"}}},{"l":6,"f":[{"n":"main","v":[["error",{"r":"1"}],["Grid",{"r":"2"}]],"l":20},{"n":"Grid.__init__","v":[["self",{"r":"3"}],["w","3"],["h","2"]]}],"o":0,"e":"call","h":{"3":{"t":"Grid","k":[]}}},{"l":7,"o":0,"h":{"3":{"t":"Grid","k":[["w","3"],["h","2"]]}}},{"l":8,"o":0,"e":"return","h":{"3":{"t":"Grid","k":[["w","3"],["h","2"],["cells",{"r":"4"}]]},"4":{"t":"dict","k":[]}}},{"l":20,"f":[{"n":"main","v":[["error",{"r":"1"}],["Grid",{"r":"2"}],["g",{"r":"3"}]]}],"o":0},{"l":17,"f":[{"n":"main","v":[["error",{"r":"1"}],["Grid",{"r":"2"}],["g",{"r":"3"}]],"l":21},{"n":"Grid.__setitem__","v":[["self",{"r":"3"}],["spot",{"r":"5"}],["mark","'#'"]]}],"o":0,"e":"call","h":{"5":{"t":"tuple","i":["2","1"]}}},{"l":9,"f":[0,{"n":"Grid.__setitem__","v":[["self",{"r":"3"}],["spot",{"r":"5"}],["mark","'#'"]],"l":18},{"n":"Grid.check","v":[["self",{"r":"3"}],["spot",{"r":"5"}]]}],"o":0,"e":"call"},{"l":10,"f":[0,0,{"n":"Grid.check","v":[["self",{"r":"3"}],["spot",{"r":"5"}],["x","2"],["y","1"]]}],"o":0},{"l":11,"o":0,"e":"return","b":0},{"l":18,"f":[0,{"n":"Grid.__setitem__","v":[["self",{"r":"3"}],["spot",{"r":"5"}],["mark","'#'"]]}],"o":0},{"l":19,"o":0,"e":"return","h":{"4":{"t":"dict","k":[[{"r":"5"},"'#'"]]}}},{"l":21,"f":[{"n":"main","v":[["error",{"r":"1"}],["Grid",{"r":"2"}],["g",{"r":"3"}]]}],"o":0}],"out":""},"1j6ghac92":{"steps":[{"l":0,"f":[{"n":"main","v":[["Money",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Money"}}},{"l":1,"f":[{"n":"main","v":[["Money",{"r":"1"}]],"l":13},{"n":"Money.__init__","v":[["self",{"r":"2"}],["cents","1200"]]}],"o":0,"e":"call","h":{"2":{"t":"Money","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Money","k":[["cents","1200"]]}}},{"l":1,"f":[0,{"n":"Money.__init__","v":[["self",{"r":"3"}],["cents","5"]]}],"o":0,"e":"call","h":{"3":{"t":"Money","k":[]}}},{"l":2,"o":0,"e":"return","h":{"3":{"t":"Money","k":[["cents","5"]]}}},{"l":13,"f":[{"n":"main","v":[["Money",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]]}],"o":0}],"out":""},"1npq7527n":{"steps":[{"l":0,"f":[{"n":"main","v":[["Card",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Card"}}}],"out":""},"1o193jobi":{"steps":[{"l":0,"f":[{"n":"main","v":[["Vec",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Vec"}}},{"l":1,"f":[{"n":"main","v":[["Vec",{"r":"1"}]],"l":13},{"n":"Vec.__init__","v":[["self",{"r":"2"}],["x","1"],["y","2"]]}],"o":0,"e":"call","h":{"2":{"t":"Vec","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Vec","k":[["x","1"],["y","2"]]}}},{"l":13,"f":[{"n":"main","v":[["Vec",{"r":"1"}],["a",{"r":"2"}]]}],"o":0}],"out":""},"1o6s27d5h":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bag",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bag"}}}],"out":""},"1v8ozzs7e":{"steps":[{"l":0,"f":[{"n":"main","v":[["Version",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Version"}}},{"l":1,"f":[{"n":"main","v":[["Version",{"r":"1"}]],"l":8},{"n":"Version.__init__","v":[["self",{"r":"2"}],["text","'3.14'"]]}],"o":0,"e":"call","h":{"2":{"t":"Version","k":[]}}},{"l":2,"o":0,"h":{"2":{"t":"Version","k":[["text","'3.14'"]]}}},{"l":3,"f":[0,{"n":"Version.__init__","v":[["self",{"r":"2"}],["text","'3.14'"],["parts",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":["'3'","'14'"]}}},{"l":4,"o":0,"e":"return","h":{"2":{"t":"Version","k":[["text","'3.14'"],["nums",{"r":"4"}]]},"4":{"t":"list","i":["3","14"]}}},{"l":1,"f":[0,{"n":"Version.__init__","v":[["self",{"r":"5"}],["text","'3.9'"]]}],"o":0,"e":"call","h":{"5":{"t":"Version","k":[]}}},{"l":2,"o":0,"h":{"5":{"t":"Version","k":[["text","'3.9'"]]}}},{"l":3,"f":[0,{"n":"Version.__init__","v":[["self",{"r":"5"}],["text","'3.9'"],["parts",{"r":"6"}]]}],"o":0,"h":{"6":{"t":"list","i":["'3'","'9'"]}}},{"l":4,"o":0,"e":"return","h":{"5":{"t":"Version","k":[["text","'3.9'"],["nums",{"r":"7"}]]},"7":{"t":"list","i":["3","9"]}}},{"l":1,"f":[0,{"n":"Version.__init__","v":[["self",{"r":"8"}],["text","'2.7'"]]}],"o":0,"e":"call","h":{"8":{"t":"Version","k":[]}}},{"l":2,"o":0,"h":{"8":{"t":"Version","k":[["text","'2.7'"]]}}},{"l":3,"f":[0,{"n":"Version.__init__","v":[["self",{"r":"8"}],["text","'2.7'"],["parts",{"r":"9"}]]}],"o":0,"h":{"9":{"t":"list","i":["'2'","'7'"]}}},{"l":4,"o":0,"e":"return","h":{"8":{"t":"Version","k":[["text","'2.7'"],["nums",{"r":"10"}]]},"10":{"t":"list","i":["2","7"]}}},{"l":8,"f":[{"n":"main","v":[["Version",{"r":"1"}],["vs",{"r":"11"}]]}],"o":0,"h":{"11":{"t":"list","i":[{"r":"2"},{"r":"5"},{"r":"8"}]}}}],"out":""},"3broyb9e":{"steps":[{"l":0,"f":[{"n":"main","v":[["Duo",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Duo"}}},{"l":1,"f":[{"n":"main","v":[["Duo",{"r":"1"}]],"l":11},{"n":"Duo.__init__","v":[["self",{"r":"2"}],["a","'Lou'"],["b","'Kofi'"]]}],"o":0,"e":"call","h":{"2":{"t":"Duo","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Duo","k":[["names",{"r":"3"}]]},"3":{"t":"frozenset","i":["'Kofi'","'Lou'"]}}},{"l":11,"f":[{"n":"main","v":[["Duo",{"r":"1"}],["a",{"r":"2"}]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Duo",{"r":"1"}],["a",{"r":"2"}]],"l":12},{"n":"Duo.__init__","v":[["self",{"r":"4"}],["a","'Kofi'"],["b","'Lou'"]]}],"o":0,"e":"call","h":{"4":{"t":"Duo","k":[]}}},{"l":2,"o":0,"e":"return","h":{"4":{"t":"Duo","k":[["names",{"r":"5"}]]},"5":{"t":"frozenset","i":["'Kofi'","'Lou'"]}}},{"l":12,"f":[{"n":"main","v":[["Duo",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"4"}]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Duo",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"4"}]],"l":13},{"n":"Duo.__init__","v":[["self",{"r":"6"}],["a","'Lou'"],["b","'Ines'"]]}],"o":0,"e":"call","h":{"6":{"t":"Duo","k":[]}}},{"l":2,"o":0,"e":"return","h":{"6":{"t":"Duo","k":[["names",{"r":"7"}]]},"7":{"t":"frozenset","i":["'Ines'","'Lou'"]}}},{"l":13,"f":[{"n":"main","v":[["Duo",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"4"}],["c",{"r":"6"}]]}],"o":0}],"out":""},"dzeic09f":{"steps":[{"l":0,"f":[{"n":"main","v":[["Door",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Door"}}},{"l":1,"f":[{"n":"main","v":[["Door",{"r":"1"}]],"l":12},{"n":"Door.__init__","v":[["self",{"r":"2"}],["code","1234"]]}],"o":0,"e":"call","h":{"2":{"t":"Door","k":[]}}},{"l":2,"o":0,"h":{"2":{"t":"Door","k":[["code","1234"]]}}},{"l":3,"o":0,"e":"return","h":{"2":{"t":"Door","k":[["code","1234"],["wrong","0"]]}}},{"l":12,"f":[{"n":"main","v":[["Door",{"r":"1"}],["d",{"r":"2"}]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["Door",{"r":"1"}],["d",{"r":"2"}]],"l":13},{"n":"Door.__call__","v":[["self",{"r":"2"}],["n","1"]]}],"o":0,"e":"call"},{"l":6,"o":0,"b":0},{"l":8,"o":0,"b":0},{"l":10,"o":0,"h":{"2":{"t":"Door","k":[["code","1234"],["wrong","1"]]}}},{"l":11,"o":0,"e":"return","rv":"False"},{"l":5,"f":[0,{"n":"Door.__call__","v":[["self",{"r":"2"}],["n","1234"]]}],"o":0,"e":"call"},{"l":6,"o":0,"b":0},{"l":8,"o":0,"b":1},{"l":9,"o":0,"e":"return","rv":"True"},{"l":5,"f":[0,{"n":"Door.__call__","v":[["self",{"r":"2"}],["n","2"]]}],"o":0,"e":"call"},{"l":6,"o":0,"b":0},{"l":8,"o":0,"b":0},{"l":10,"o":0,"h":{"2":{"t":"Door","k":[["code","1234"],["wrong","2"]]}}},{"l":11,"o":0,"e":"return","rv":"False"},{"l":5,"f":[0,{"n":"Door.__call__","v":[["self",{"r":"2"}],["n","3"]]}],"o":0,"e":"call"},{"l":6,"o":0,"b":0},{"l":8,"o":0,"b":0},{"l":10,"o":0,"h":{"2":{"t":"Door","k":[["code","1234"],["wrong","3"]]}}},{"l":11,"o":0,"e":"return","rv":"False"},{"l":5,"f":[0,{"n":"Door.__call__","v":[["self",{"r":"2"}],["n","1234"]]}],"o":0,"e":"call"},{"l":6,"o":0,"b":1},{"l":7,"o":0,"e":"return","rv":"False"},{"l":13,"f":[{"n":"main","v":[["Door",{"r":"1"}],["d",{"r":"2"}],["try_all",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":["False","True","False","False","False"]}}}],"out":""},"f1n5k63v":{"steps":[{"l":0,"f":[{"n":"main","v":[["Coin",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Coin"}}}],"out":""},"s7bx2w4j":{"steps":[{"l":0,"f":[{"n":"main","v":[["Money",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Money"}}},{"l":1,"f":[{"n":"main","v":[["Money",{"r":"1"}]],"l":5},{"n":"Money.__init__","v":[["self",{"r":"2"}],["n","3"]]}],"o":0,"e":"call","h":{"2":{"t":"Money","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Money","k":[["n","3"]]}}},{"l":1,"f":[0,{"n":"Money.__init__","v":[["self",{"r":"3"}],["n","4"]]}],"o":0,"e":"call","h":{"3":{"t":"Money","k":[]}}},{"l":2,"o":0,"e":"return","h":{"3":{"t":"Money","k":[["n","4"]]}}},{"l":5,"f":[{"n":"main","v":[["Money",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Money",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]],"l":6},{"n":"Money.__add__","v":[["self",{"r":"2"}],["other",{"r":"3"}]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"Money.__add__","v":[["self",{"r":"2"}],["other",{"r":"3"}]],"l":4},{"n":"Money.__init__","v":[["self",{"r":"4"}],["n","7"]]}],"o":0,"e":"call","h":{"4":{"t":"Money","k":[]}}},{"l":2,"o":0,"e":"return","h":{"4":{"t":"Money","k":[["n","7"]]}}},{"l":4,"f":[0,{"n":"Money.__add__","v":[["self",{"r":"2"}],["other",{"r":"3"}]]}],"o":0,"e":"return","rv":{"r":"4"}},{"l":6,"f":[{"n":"main","v":[["Money",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}],["c",{"r":"4"}]]}],"o":0}],"out":""}}`);export{l as default,a as traces};
