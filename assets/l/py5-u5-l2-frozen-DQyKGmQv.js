import{l as s,x as a,a as e,v as t,c as o,C as n,D as r,s as l,z as i,m as p,d as c}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const f=s("py5-u5-l2-frozen","Frozen Dataclasses","frozen, replace(), slots, kw_only and NamedTuple.","P5.5",[a("py5.5-frozen","You want to count different places with a set. A normal dataclass can’t go into a set, because it can change. Which option solves that?",`@dataclass(⟦frozen=True⟧)
class Spot:
    x: int
    y: int
seen = {Spot(2, 0), Spot(2, 0)}
print(len(seen))`,["order=True","default=True"],"A ==frozen== object can never change, so its hash always stays right. Python also writes `__hash__` for you. The two places are equal, so the set has one item.","What must an object never do, if you want to put it into a set?",{given:"from dataclasses import dataclass",out:"1",role:"hook"}),e("py5.5-frozen","The program tries to change `x`. What happens?",["`FrozenInstanceError`",["`Spot(x=3, y=0)`","That would work with a normal dataclass. This one is frozen."],["`Spot(x=2, y=0)`","Python doesn’t ignore the line. You get an error."]],"You can’t write `p.x = …` for a frozen object, not even inside the class. (A Java `record` is always like that.)","What does “frozen” mean for this object?",{v:t(`
      from dataclasses import dataclass

      @dataclass(frozen=True)
      class Spot:
          x: int
          y: int

      p = Spot(2, 0)
      p.x = 3
    `,{err:"dataclasses.FrozenInstanceError: cannot assign to field 'x'"})}),o("py5.5-replace","So how do you move to another place? You make a **new** object with `replace`, and change one value.",n(`
      from dataclasses import dataclass
      from dataclasses import replace
      @dataclass(frozen=True)
      class Spot:
          x: int
          y: int

      p = Spot(2, 0)
      start = p
      p = replace(p, x=3)
      print(start, p)
    `,"vars",{10:"`y` is copied, and `x` has the new value. `p` is now the new object, and `start` is still the old one."}),"It works as with texts: you make a new one.",{gate:!0}),a("py5.5-replace","This place is clean now, so `dirt` should be 0. But the old object must stay as it was.",`
      @dataclass(frozen=True)
      class Spot:
          x: int
          y: int
          dirt: int = 0
      old = Spot(2, 0, 7)
      new = ⟦replace⟧(old, ⟦dirt=0⟧)
      print(old.dirt, new.dirt, new.x)
    `,["old.replace","copy","0"],"You name only what is different. Everything else is copied from `old`.","`replace` is a function, not a method of `old`. And it needs the name of the field.",{given:`from dataclasses import dataclass
from dataclasses import replace`,out:"7 0 2"}),e("py5.5-frozen-shallow","`Map` is frozen, but it has a list inside. Can you still change the list?",["Yes: `['hall', 'den']`",["No: `FrozenInstanceError`","The program doesn’t set `flat.rooms = …`. It only changes the list."],["No: `['hall']`","Python never ignores an `append`."]],"Frozen means that you can’t give the attributes **other values**. But a list inside can still change, and then there is no hash either. If nothing should change, use a tuple.","Is there a `=` after `flat.` in line 8?",{sure:!0,role:"miscon",v:t(`
      from dataclasses import dataclass

      @dataclass(frozen=True)
      class Map:
          rooms: list

      flat = Map(["hall"])
      flat.rooms.append("den")
      print(flat.rooms)
    `,{out:"['hall', 'den']"})}),e("py5.5-slots py5.1-attr-typo","`slots=True` saves memory if you have very many objects. Here somebody misspells `dirt`. What happens?",["`AttributeError`",["`7`","That would happen without slots: Python would create a new attribute `dirty`."],["`0`","Python doesn’t guess what you meant."]],"With `slots=True`, an object can have only the attributes you declared. `dirty` isn’t one of them, so you see the typing mistake. The objects also need less memory.","A normal object accepts any new attribute. With slots, the attributes are fixed.",{grid:!0,v:t(`
      from dataclasses import dataclass
      @dataclass(slots=True)
      class Spot:
          x: int
          dirt: int
      p = Spot(2, 7)
      p.dirty = 0
      print(p.dirt)
    `,{err:"AttributeError: 'Spot' object has no attribute 'dirty' and no __dict__ for setting new attributes. Did you mean: 'dirt'?"})}),a("py5.5-kw-only","In `Spot(2, 7)`, nobody can see which number is the dirt. Which option makes you write the names?",`
      from dataclasses import dataclass
      @dataclass(⟦kw_only=True⟧)
      class Spot:
          x: int
          dirt: int
      try:
          Spot(2, 7)
      except TypeError:
          print("Say which is which.")
    `,["frozen=True","slots=True","order=True"],"Now only `Spot(x=2, dirt=7)` works, and everybody can read it. This is very useful if a class has many fields of the same type.","The call should accept only **keyword** arguments.",{out:"Say which is which."}),o("py5.5-namedtuple","Some code needs a normal tuple like `(2, 0)`. `NamedTuple` gives you a real **tuple** whose places also have names.",r(["from typing import NamedTuple",""],[`class Pos(NamedTuple):
    x: int
    y: int`,""],["p = Pos(2, 0)",""],["p.x","2"],["p[0]","2"],["x, y = p",""],["p == (2, 0)","True"],["p","Pos(x=2, y=0)"]),"A tuple whose places have names.",{gate:!0}),e("py5.5-namedtuple","`Pos` and `Rug` are two different `NamedTuple` classes with the same values. What does this print?",["`True`",["`False`","That would be right for dataclasses, because they also compare the class. But these are tuples."],["`TypeError`","You can compare any two values with `==`."]],"For Python, both are the tuple `(2, 3)`, so they are equal. Two different **dataclasses** are never equal.","What are both objects really?",{grid:!0,v:t(`
      from typing import NamedTuple
      class Pos(NamedTuple):
          x: int
          y: int
      class Rug(NamedTuple):
          w: int
          d: int

      print(Pos(2, 3) == Rug(2, 3))
    `,{out:"True"})}),l("py5.5-which-record","Which type fits each job?",{"`@dataclass`":["a robot whose power changes all the time"],frozen:["a place on a map, used as a key","settings that nobody may change"],"`NamedTuple`":["the result of a function that you unpack at once: `lo, hi = …`","a value for old code that needs a tuple"]},"If it changes: `@dataclass`. If it never changes: frozen. If it must work like a tuple: `NamedTuple`.","Ask two questions: does it change? Must it be a tuple?"),i("py5.5-frozen py5.5-replace","Make `Spot` frozen. Then finish `east()`: it returns a **new** `Spot` whose `x` is one bigger.",["@dataclass(frozen=True)","class Spot:","    x: int","    y: int","    def east(self):","        x = self.x + 1","        return Spot(x, self.y)"],"`replace(self, x=self.x + 1)` is also right, and it still works if `Spot` gets another field.","You need to change two places: the `@` line and the end of `east`. You can’t change `self.x`, so make a new `Spot`.",{given:["from dataclasses import dataclass","from dataclasses import replace"],starter:["@dataclass","class Spot:","    x: int","    y: int","    def east(self):","        "],then:["a = Spot(2, 5)","b = a.east()"],tests:{"b == Spot(3, 5)":"True","a.x":"2","len({a, b, Spot(2, 5)})":"2"},keys:["(frozen=True)","return","Spot(","replace(","self",".x",".y","+ 1"]}),p("py5.5-slots py5.5-kw-only py5.5-frozen py5.5-order","Which option of `@dataclass` solves each problem?",{"`frozen=True`":"“Somebody changed the key of my dict.”","`slots=True`":"“I misspelled an attribute and got no warning.”","`kw_only=True`":"“`Rug(2, 3)`: which number is the width?”","`order=True`":"“I want to find the smallest one.”"},"You can combine them. `@dataclass(frozen=True, slots=True)` is very common.","One forbids changes, one forbids new attributes, one forbids values without a name, and one adds `<`."),c(["`frozen=True`: it can’t change, so it works in sets and as a key","`replace(p, x=3)` makes a copy with one new value","`slots=True`: only the declared attributes. `kw_only=True`: you must write the names","A `NamedTuple` is a real tuple. You can unpack it, and it is equal to every tuple with the same values"],"It never changes? Make it frozen.")]),m=JSON.parse(`{"14g48x63w":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Spot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Spot"}}},{"l":5,"f":[{"n":"main","v":[["Spot",{"r":"1"}],["seen",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"set","i":[{"r":"3"}]},"3":{"t":"Spot","k":[["x","2"],["y","0"]]}}},{"l":6,"o":2}],"out":"1\\n"},"18ulz1w46":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Map",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Map"}}},{"l":6,"f":[{"n":"main","v":[["Map",{"r":"1"}],["flat",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Map","k":[["rooms",{"r":"3"}]]},"3":{"t":"list","i":["'hall'"]}}},{"l":7,"o":0,"h":{"3":{"t":"list","i":["'hall'","'den'"]}}},{"l":8,"o":16}],"out":"['hall', 'den']\\n"},"1fmv69u69":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["Spot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Spot"}}},{"l":9,"f":[{"n":"main","v":[["Spot",{"r":"1"}],["a",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Spot","k":[["x","2"],["y","5"]]}}},{"l":6,"f":[{"n":"main","v":[["Spot",{"r":"1"}],["a",{"r":"2"}]],"l":10},{"n":"Spot.east","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":7,"f":[0,{"n":"Spot.east","v":[["self",{"r":"2"}],["x","3"]]}],"o":0},{"l":8,"o":0,"e":"return","rv":{"r":"3"},"h":{"3":{"t":"Spot","k":[["x","3"],["y","5"]]}}},{"l":10,"f":[{"n":"main","v":[["Spot",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]]}],"o":0}],"out":""},"1jgsk6v65":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["Spot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Spot","k":[["dirt","0"]]}}},{"l":7,"f":[{"n":"main","v":[["Spot",{"r":"1"}],["old",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Spot","k":[["x","2"],["y","0"],["dirt","7"]]}}},{"l":8,"f":[{"n":"main","v":[["Spot",{"r":"1"}],["old",{"r":"2"}],["new",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"Spot","k":[["x","2"],["y","0"],["dirt","0"]]}}},{"l":9,"o":6}],"out":"7 0 2\\n"},"1jvi0c73q":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Spot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Spot"}}},{"l":5,"f":[{"n":"main","v":[["Spot",{"r":"1"}],["p",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Spot","k":[["x","2"],["dirt","7"]]}}},{"l":6,"o":0,"e":"exc","err":"AttributeError: 'Spot' object has no attribute 'dirty' and no __dict__ for setting new attributes. Did you mean: 'dirt'?"}],"out":"","err":"AttributeError: 'Spot' object has no attribute 'dirty' and no __dict__ for setting new attributes. Did you mean: 'dirt'?"},"erunnf4m":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Spot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Spot"}}},{"l":5,"o":0},{"l":6,"o":0,"e":"exc","err":"TypeError: Spot.__init__() takes 1 positional argument but 3 were given"},{"l":7,"o":0,"e":"catch","err":"TypeError: Spot.__init__() takes 1 positional argument but 3 were given"},{"l":8,"o":20}],"out":"Say which is which.\\n"},"g048p38":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Spot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Spot"}}},{"l":7,"f":[{"n":"main","v":[["Spot",{"r":"1"}],["p",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Spot","k":[["x","2"],["y","0"]]}}},{"l":8,"o":0,"e":"exc","err":"dataclasses.FrozenInstanceError: cannot assign to field 'x'"}],"out":"","err":"dataclasses.FrozenInstanceError: cannot assign to field 'x'"},"jtnktx55":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["Spot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Spot"}}},{"l":7,"f":[{"n":"main","v":[["Spot",{"r":"1"}],["p",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Spot","k":[["x","2"],["y","0"]]}}},{"l":8,"f":[{"n":"main","v":[["Spot",{"r":"1"}],["p",{"r":"2"}],["start",{"r":"2"}]]}],"o":0},{"l":9,"f":[{"n":"main","v":[["Spot",{"r":"1"}],["p",{"r":"3"}],["start",{"r":"2"}]]}],"o":0,"h":{"3":{"t":"Spot","k":[["x","3"],["y","0"]]}}},{"l":10,"o":30}],"out":"Spot(x=2, y=0) Spot(x=3, y=0)\\n"},"n9f81646":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Pos",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Pos","k":[["_fields",{"r":"2"}],["_field_defaults",{"r":"3"}]]},"2":{"t":"tuple","i":["'x'","'y'"]},"3":{"t":"dict","k":[]}}},{"l":4,"f":[{"n":"main","v":[["Pos",{"r":"1"}],["Rug",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"class","s":"Rug","k":[["_fields",{"r":"5"}],["_field_defaults",{"r":"6"}]]},"5":{"t":"tuple","i":["'w'","'d'"]},"6":{"t":"dict","k":[]}}},{"l":8,"o":5}],"out":"True\\n"}}`);export{f as default,m as traces};
