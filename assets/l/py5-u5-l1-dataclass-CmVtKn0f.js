import{l as i,a as e,v as t,x as a,c as s,C as o,t as l,w as n,z as r,d}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const p=i("py5-u5-l1-dataclass","Dataclasses in Detail","@dataclass: defaults, own lists, __post_init__.","P5.5",[e("","A `@dataclass` turns lines like `name: str` into a class. Every room should start with an empty list. What happens here?",["A `ValueError`, before any room is made",["`Room(name='hall', found=[])`","That was the idea. But this list would be made only once, for all rooms."],["A `TypeError`, because `found` is missing","`found` has a default, so you don’t have to pass it. But this default is the problem."]],"You already know this problem: **one** list would be shared by all objects. In a normal class, you get no warning. A dataclass gives an error immediately.","How many lists does line 6 make? And how many rooms can there be?",{v:t(`
      from dataclasses import dataclass

      @dataclass
      class Room:
          name: str
          found: list = []

      print(Room("hall"))
    `,{err:"ValueError: mutable default <class 'list'> for field found is not allowed: use default_factory"})}),a("py5.5-dataclass py5.5-dc-gets py5.5-default","Numbers and texts are fine as defaults. Fill in the two gaps to get a complete class.",`
      from dataclasses import dataclass

      ⟦@dataclass⟧
      class Bot:
          ⟦name: str⟧
          power: int = 100

      print(Bot("Dustin"))
    `,["name = str","name","@property"],"Every line `name: type` is a ==field==. Python uses the fields to write `__init__`, `__repr__` and `__eq__` for you. Fields with a default come last.","One chip goes above the class. The other one looks like the line below it.",{out:"Bot(name='Dustin', power=100)"}),s("py5.5-default-factory","For a list, you give the dataclass a **function** that makes one: `field(default_factory=list)`. It is called for every new object. This program shows the idea:",o(`
      make = list
      hall = make()
      bath = make()
      hall.append("sock")
      print(bath)
    `,"memory",{1:"There are no brackets, so no list is made yet. `make` is the function itself.",3:"It is called again and makes a second, new list.",4:"There are two rooms with two separate lists."}),"Give it the function, not a finished list.",{gate:!0}),a("py5.5-default-factory","Every song counts its plays in each town, so every song needs its own dict.",`
      @dataclass
      class Song:
          title: str
          plays: dict = ⟦field⟧(
              ⟦default_factory=dict⟧)
      a, b = Song("Rain"), Song("Ash")
      a.plays["Bonn"] = 2
      print(b.plays)
    `,["default={}","default_factory=dict()","list"],"`dict` without brackets is the function. With brackets, you would pass one finished dict, and Python can’t call that. (You can also write `from dataclasses import dataclass, field`.)","Pass the function, not a finished dict. Which chip does that?",{given:`from dataclasses import dataclass
from dataclasses import field`,out:"{}"}),e("py5.5-no-type-no-field","The line for `speed` has no type. What happens here?",["`TypeError`",["`Bot(name='Dustin', speed=5)`","For that you need `speed: int = 2`. Without a type, the line isn’t a field."],["`Bot(name='Dustin')`","That would be the result if you passed only the name. But here is also a 5."]],"Only lines **with** a type become fields. `speed = 2` is a normal class attribute, so `__init__` accepts only `name`.","Which lines become fields? What do they all have?",{sure:!0,role:"miscon",v:t(`
      from dataclasses import dataclass

      @dataclass
      class Bot:
          name: str
          speed = 2

      print(Bot("Dustin", 5))
    `,{err:"TypeError: Bot.__init__() takes 2 positional arguments but 3 were given"})}),s("py5.5-post-init","The `__init__` you get only stores the values. If you want to check or calculate something, write `__post_init__`. It runs directly after that.",o(`
      from dataclasses import dataclass
      @dataclass
      class Room:
          w: int
          d: int
          def __post_init__(self):
              self.m2 = self.w * self.d
      print(Room(4, 5).m2)
    `,"stack",{7:"`w` and `d` already have their values. You could also check them here and raise an error."}),"First the values are stored, then your code runs.",{gate:!0}),l("py5.5-post-init py5.2-computed","The size of the room is changed later. What does this print?","16","`__post_init__` ran only once, when the room was made: 4 × 4 is 16. It isn’t calculated again. If the value must always be right, use a `@property`.","When does line 6 run? Does it run again after the change?",{v:t(`
      from dataclasses import dataclass
      @dataclass
      class Room:
          side: int
          def __post_init__(self):
              self.m2 = self.side ** 2
      hall = Room(4)
      hall.side = 10
      print(hall.m2)
    `,{out:"16"})}),n("py5.5-post-init py5.2-one-init","The power should never be more than 100. But since somebody added this check, you can’t make a robot at all. Which line is wrong?",`
      from dataclasses import dataclass

      @dataclass
      class Bot:
          power: int
          def __init__(self):
              if self.power > 100:
                  self.power = 100
      print(Bot(250).power)
    `,6,"    def __post_init__(self):","If you write your own `__init__`, `@dataclass` doesn’t make one. So nothing accepts the 250. Put your check into `__post_init__`.","Which method does the dataclass normally write for you?",{err:"TypeError: Bot.__init__() takes 1 positional argument but 2 were given",out:"100"}),e("py5.5-order","`order=True` gives you `<` and the other comparison signs. Which room is the smallest?",["`den`",["`hall`","Both have 2, so the next field decides, and “den” comes before “hall”."],["`attic`","It is first in the alphabet. But `dirt` is the first field, so it is compared first."]],"The fields are compared **in the order you wrote them**, like a tuple. The next field is used only if the first ones are equal. So write the most important field first.","Which field comes first? What happens if two are equal?",{grid:!0,v:t(`
      from dataclasses import dataclass
      @dataclass(order=True)
      class Room:
          dirt: int
          name: str
      a = Room(7, "attic")
      b = Room(2, "hall")
      c = Room(2, "den")
      print(min(a, b, c).name)
    `,{out:"den"})}),e("py5.4-hash-gone py5.5-dc-gets",'A dataclass gets an `__eq__`. What happens when you write `{Room("hall")}`?',["A `TypeError`: it can’t be in a set",["A set with one room","That would work for a normal class. But think of what a class loses when it has an `__eq__`."],["A dict with one room","A dict needs a colon. These braces make a set."]],"A class with an `__eq__` loses its hash. That is good here, because a room can change, and then it would be a bad key. The next lesson shows a dataclass that can’t change.","What does a class lose when it has its own `__eq__`?"),r("py5.5-dataclass py5.5-default py5.5-default-factory","Write the fields of `Sensor`: `place` (a text), `step` (a whole number, default 5), and `temps`, a separate empty list for every sensor.",["    place: str","    step: int = 5","    temps: list = field(","        default_factory=list)"],"With these four lines, you also get methods to make, show and compare sensors.","There are three fields, each with `name: type`. For the list, use `field(…)` with the function that makes it.",{given:["from dataclasses import dataclass","from dataclasses import field","@dataclass","class Sensor:"],starter:["    "],then:['a = Sensor("coast")','b = Sensor("hill", 10)',"a.temps.append(4.5)"],tests:{"a.step":"5","b.step":"10","a.temps":"[4.5]","b.temps":"[]",'Sensor("pier") == Sensor("pier")':"True"},keys:["place","step","temps",": str",": int",": list","field(","default_factory"]}),d(["One field in each line: `name: type`, or `name: type = default`","For a separate list in each object, use `field` with `default_factory=list`","A line without a type isn’t a field","`__post_init__` checks or calculates something after the values are stored","`order=True` compares field by field, from top to bottom"],"Write the fields. Python writes the rest.")]),f=JSON.parse(`{"1d1949e4i":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Room",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Room"}}},{"l":5,"f":[{"n":"main","v":[["Room",{"r":"1"}]],"l":7},{"n":"Room.__post_init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Room","k":[["w","4"],["d","5"]]}}},{"l":6,"o":0,"e":"return","h":{"2":{"t":"Room","k":[["w","4"],["d","5"],["m2","20"]]}}},{"l":7,"f":[{"n":"main","v":[["Room",{"r":"1"}]]}],"o":3}],"out":"20\\n"},"1di80vz6n":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["Sensor",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Sensor","k":[["step","5"]]}}},{"l":8,"f":[{"n":"main","v":[["Sensor",{"r":"1"}],["a",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Sensor","k":[["place","'coast'"],["step","5"],["temps",{"r":"3"}]]},"3":{"t":"list","i":[]}}},{"l":9,"f":[{"n":"main","v":[["Sensor",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"Sensor","k":[["place","'hill'"],["step","10"],["temps",{"r":"5"}]]},"5":{"t":"list","i":[]}}},{"l":10,"o":0,"h":{"3":{"t":"list","i":["4.5"]}}}],"out":""},"1kal9s131":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot","k":[["speed","2"]]}}},{"l":7,"o":0,"e":"exc","err":"TypeError: Bot.__init__() takes 2 positional arguments but 3 were given"}],"out":"","err":"TypeError: Bot.__init__() takes 2 positional arguments but 3 were given"},"1npz1pm35":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot","k":[["power","100"]]}}},{"l":7,"o":30}],"out":"Bot(name='Dustin', power=100)\\n"},"1nx6tbz4v":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":8,"o":0,"e":"exc","err":"TypeError: Bot.__init__() takes 1 positional argument but 2 were given"}],"out":"","err":"TypeError: Bot.__init__() takes 1 positional argument but 2 were given"},"1xjlrfh35":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"o":0,"e":"exc","err":"ValueError: mutable default <class 'list'> for field found is not allowed: use default_factory"}],"out":"","err":"ValueError: mutable default <class 'list'> for field found is not allowed: use default_factory"},"lqr29p1z":{"steps":[{"l":0,"f":[{"n":"main","v":[["make","list"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["make","list"],["hall",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[]}}},{"l":2,"f":[{"n":"main","v":[["make","list"],["hall",{"r":"1"}],["bath",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[]}}},{"l":3,"o":0,"h":{"1":{"t":"list","i":["'sock'"]}}},{"l":4,"o":3}],"out":"[]\\n"},"r5i58f4x":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Room",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Room"}}},{"l":4,"f":[{"n":"main","v":[["Room",{"r":"1"}]],"l":6},{"n":"Room.__post_init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Room","k":[["side","4"]]}}},{"l":5,"o":0,"e":"return","h":{"2":{"t":"Room","k":[["side","4"],["m2","16"]]}}},{"l":6,"f":[{"n":"main","v":[["Room",{"r":"1"}],["hall",{"r":"2"}]]}],"o":0},{"l":7,"o":0,"h":{"2":{"t":"Room","k":[["side","10"],["m2","16"]]}}},{"l":8,"o":3}],"out":"16\\n"},"skosh051":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Room",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Room"}}},{"l":5,"f":[{"n":"main","v":[["Room",{"r":"1"}],["a",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Room","k":[["dirt","7"],["name","'attic'"]]}}},{"l":6,"f":[{"n":"main","v":[["Room",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"Room","k":[["dirt","2"],["name","'hall'"]]}}},{"l":7,"f":[{"n":"main","v":[["Room",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}],["c",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"Room","k":[["dirt","2"],["name","'den'"]]}}},{"l":8,"o":4}],"out":"den\\n"},"ybhoru68":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["Song",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Song"}}},{"l":7,"f":[{"n":"main","v":[["Song",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"4"}]]}],"o":0,"h":{"2":{"t":"Song","k":[["title","'Rain'"],["plays",{"r":"3"}]]},"3":{"t":"dict","k":[]},"4":{"t":"Song","k":[["title","'Ash'"],["plays",{"r":"5"}]]},"5":{"t":"dict","k":[]}}},{"l":8,"o":0,"h":{"3":{"t":"dict","k":[["'Bonn'","2"]]}}},{"l":9,"o":3}],"out":"{}\\n"},"zuehrs50":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":5,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":8},{"n":"Bot.__post_init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Bot","k":[["power","250"]]}}},{"l":6,"o":0,"b":1},{"l":7,"o":0,"e":"return","h":{"2":{"t":"Bot","k":[["power","100"]]}}},{"l":8,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":4}],"out":"100\\n"}}`);export{p as default,f as traces};
