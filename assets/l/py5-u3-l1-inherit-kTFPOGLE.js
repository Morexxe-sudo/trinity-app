import{l as o,a as t,v as e,x as s,c as r,t as n,B as a,w as i,z as l,d as p}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const f=o("py5-u3-l1-inherit","Inheritance","Inheritance and super(): which method runs?","P5.3",[t("","`clean` is written in `Bot` and calls `self.sound()`. But here a `Mop` cleans. What does this print?",["`Splash.`",["`Brr.`","`clean` is written in `Bot`, that is right. But `self` is a `Mop`, so Python looks there first."],["`AttributeError`","`Mop` has no `clean` of its own, but it gets one from `Bot`."]],"`self` is the `Mop` object, even in a method of `Bot`. So Python looks for `sound` in `Mop` first.","What is `self` in line 5: a `Bot` or a `Mop`?",{v:e(`
      class Bot:
          def sound(self):
              return "Brr"
          def clean(self):
              return self.sound() + "."
      class Mop(Bot):
          def sound(self):
              return "Splash"
      print(Mop().clean())
    `,{out:"Splash."})}),s("py5.3-inherit py5.3-super","A `Mop` is a `Bot` with a water tank. It should also store its name.",`
      class Bot:
          def __init__(self, name):
              self.name = name
      class Mop(⟦Bot⟧):
          def __init__(self, name):
              ⟦super().__init__(name)⟧
              self.water = 2

      print(Mop("Moppy").name)
    `,["self.__init__(name)","object","super().name"],"With `Bot` in the brackets, a `Mop` gets everything from `Bot`. But its own `__init__` replaces the parent’s. So call the parent’s with `super()`.","Which class is the parent? And which method already stores the name?",{out:"Moppy"}),r("py5.3-self-dispatch py5.3-object","Python always starts to look in the object itself, then in its class, then in the parent. This is also true for calls **inside** a method.",{type:"climb",rungs:[{label:"the object `mop`",has:["water"]},{label:"class `Mop`",has:["sound"]},{label:"class `Bot`",has:["sound","clean"]},{label:"class `object`",has:["__repr__"]}],asks:[{ask:"mop.clean",hit:2,note:"Python finds it in `Bot`. The method runs, and `self` is the mop."},{ask:"self.sound",hit:1,note:"Python starts at the object again and finds `sound` in `Mop`."},{ask:"super().sound",hit:2,from:2,note:"`super()` starts one class higher than `Mop`."},{ask:"mop.__repr__",hit:3,note:"Every class is a child of `object`. That is where the default `__repr__` comes from."}]},"Python always starts to look at the object.",{gate:!0}),n("py5.3-extend py5.3-override","The child class adds something to the parent’s price. What does this print?","14","`super().cost()` gives the 10 from the parent, and the child adds 4. If you change the 10 in `Bot`, `Mop` changes too.","What does `super().cost()` return?",{v:e(`
      class Bot:
          def cost(self):
              return 10

      class Mop(Bot):
          def cost(self):
              return super().cost() + 4

      print(Mop().cost())
    `,{out:"14"})}),t("py5.3-super","This `Mop` stores only its water. What happens?",["`AttributeError`",["`100`","Only if `Bot.__init__` had run. Did anybody call it?"],["`0`","Python doesn’t fill in missing values. An attribute that isn’t set doesn’t exist."]],"`Mop` has its own `__init__`, so the one from `Bot` doesn’t run, and nobody sets `power`. (Java calls the parent’s constructor for you. In Python you must write `super().__init__()`.)","How many `__init__` methods run when a `Mop` is made?",{v:e(`
      class Bot:
          def __init__(self):
              self.power = 100

      class Mop(Bot):
          def __init__(self):
              self.water = 2

      print(Mop().power)
    `,{err:"AttributeError: 'Mop' object has no attribute 'power'"}),sure:!0,role:"miscon"}),a("py5.3-isinstance py5.3-issubclass py5.3-object","`Mop` is a child of `Bot`. `bot` is a `Bot` object and `mop` is a `Mop` object. True or False?",["True","False"],[["isinstance(mop, Mop)",0],["isinstance(mop, Bot)",0,"A `Mop` is also a `Bot`."],["isinstance(bot, Mop)",1,"Not every `Bot` is a `Mop`."],["issubclass(Mop, Bot)",0],["issubclass(Bot, Mop)",1,"It is the other way round: `Mop` is the child."],["type(mop) == Bot",1,"`type` gives the exact class: `Mop`."],["isinstance(mop, object)",0,"Everything in Python is an `object`."],["isinstance(Mop, Bot)",1,"`Mop` with a capital letter is the class, not an object."]],"`isinstance` checks an object, `issubclass` checks a class. Both also look at all the parents."),i("py5.3-override","The mop should say `Splash`, but it says `Brr`. There is no error message. Which line is wrong?",`
      class Bot:
          def sound(self):
              return "Brr"

      class Mop(Bot):
          def sounds(self):
              return "Splash"

      print(Mop().sound())
    `,6,"    def sound(self):","A child replaces a method only if the name is **exactly** the same. `sounds` is a new method, and nobody calls it.","Compare the names of the methods, letter by letter.",{wrong:"Brr",out:"Splash"}),t("py5.3-override-mark","You write `@override` (from `typing`) above `def sounds`. Who finds the mistake now?",["A type checker, a tool that checks your code in the editor",["Python, when it reads the class","Python runs the program without a warning. `@override` is only for tools."],["Python, when `sounds` is called","Nobody calls `sounds`. That was the problem."]],"`@override` says: this method replaces one of the parent. A type checker tests that **before** the program runs. Python itself ignores it.","Python doesn’t notice the mistake when the program runs. What could find it earlier?"),t("py4.1-specific py5.3-isinstance","Error types also inherit: `KeyError` is a child of `LookupError`. What does this program do?",["It prints `Not here.`",["It crashes with a `KeyError`","That would happen if `except` compared the exact type. But it also accepts child classes."],["It prints nothing","The missing key gives an error, and `except` catches it."]],"`except LookupError` catches this error type **and all its children**. So you already used inheritance when you wrote `except`.","Is a `KeyError` also a `LookupError`?",{v:e(`
      place = {"duck": "gate 2"}
      try:
          print(place["hat"])
      except LookupError:
          print("Not here.")
    `,{out:"Not here."})}),l("py5.3-extend py5.3-inherit","Write the class `Turbo`. It is a `Bot`, but `cost(n)` is always **twice** the normal price. Get the normal price from the parent, don’t write the 10 again.",`
      class Turbo(Bot):
          def cost(self, n):
              return super().cost(n) * 2
    `,"If the normal price changes later, the price of `Turbo` changes too.","Use the same method name. Inside, `super()` gives you the parent’s result.",{given:["class Bot:","    def cost(self, n):","        return n * 10"],tests:{"Turbo().cost(3)":"60","Turbo().cost(1)":"20","isinstance(Turbo(), Bot)":"True"},need:[{re:"super\\(\\)|Bot\\.cost",say:"Get the normal price from the parent, with `super()`."}],keys:["class","(Bot):","def cost(self, n):","super()","return"]}),p(["`class Mop(Bot):` gets everything from `Bot`. If both have the same name, the child’s is used","`self.x()` always starts to look in the object’s own class","`super().cost()` calls the parent’s method, so you can add to it","Your own `__init__`? Then call `super().__init__(…)` yourself"],"Same name in the child: it replaces the parent’s.")]),d=JSON.parse(`{"1gcgo3c2q":{"steps":[{"l":0,"f":[{"n":"main","v":[["place",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'duck'","'gate 2'"]]}}},{"l":1,"o":0},{"l":2,"o":0,"e":"exc","err":"KeyError: 'hat'"},{"l":3,"o":0,"e":"catch","err":"KeyError: 'hat'"},{"l":4,"o":10}],"out":"Not here.\\n"},"1nltz765b":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":3,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Mop"}}},{"l":4,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]],"l":8},{"n":"Mop.__init__","v":[["self",{"r":"3"}],["name","'Moppy'"]]}],"o":0,"e":"call","h":{"3":{"t":"Mop","k":[]}}},{"l":1,"f":[0,{"n":"Mop.__init__","v":[["self",{"r":"3"}],["name","'Moppy'"]],"l":5},{"n":"Bot.__init__","v":[["self",{"r":"3"}],["name","'Moppy'"]]}],"o":0,"e":"call"},{"l":2,"o":0,"e":"return","h":{"3":{"t":"Mop","k":[["name","'Moppy'"]]}}},{"l":5,"f":[0,{"n":"Mop.__init__","v":[["self",{"r":"3"}],["name","'Moppy'"]]}],"o":0},{"l":6,"o":0,"e":"return","h":{"3":{"t":"Mop","k":[["name","'Moppy'"],["water","2"]]}}},{"l":8,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":6}],"out":"Moppy\\n"},"1p3ikaa59":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":5,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Mop"}}},{"l":3,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]],"l":8},{"n":"Bot.clean","v":[["self",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"Mop","k":[]}}},{"l":6,"f":[0,{"n":"Bot.clean","v":[["self",{"r":"3"}]],"l":4},{"n":"Mop.sound","v":[["self",{"r":"3"}]]}],"o":0,"e":"call"},{"l":7,"o":0,"e":"return","rv":"'Splash'"},{"l":4,"f":[0,{"n":"Bot.clean","v":[["self",{"r":"3"}]]}],"o":0,"e":"return","rv":"'Splash.'"},{"l":8,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":8}],"out":"Splash.\\n"},"1xahi3r3n":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":3,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Turbo",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Turbo"}}}],"out":""},"sgiwrv3w":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":4,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Mop"}}},{"l":5,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]],"l":8},{"n":"Mop.cost","v":[["self",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"Mop","k":[]}}},{"l":1,"f":[0,{"n":"Mop.cost","v":[["self",{"r":"3"}]],"l":6},{"n":"Bot.cost","v":[["self",{"r":"3"}]]}],"o":0,"e":"call"},{"l":2,"o":0,"e":"return","rv":"10"},{"l":6,"f":[0,{"n":"Mop.cost","v":[["self",{"r":"3"}]]}],"o":0,"e":"return","rv":"14"},{"l":8,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":3}],"out":"14\\n"},"tm6gwt3t":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":4,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Mop"}}},{"l":1,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]],"l":8},{"n":"Bot.sound","v":[["self",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"Mop","k":[]}}},{"l":2,"o":0,"e":"return","rv":"'Brr'"},{"l":8,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":4}],"out":"Brr\\n"},"v1f9ta8xhq":{},"yczl4e3s":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":4,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Mop"}}},{"l":5,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]],"l":8},{"n":"Mop.sound","v":[["self",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"Mop","k":[]}}},{"l":6,"o":0,"e":"return","rv":"'Splash'"},{"l":8,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":7}],"out":"Splash\\n"},"yvxmkt3z":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":4,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Mop"}}},{"l":5,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]],"l":8},{"n":"Mop.__init__","v":[["self",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"Mop","k":[]}}},{"l":6,"o":0,"e":"return","h":{"3":{"t":"Mop","k":[["water","2"]]}}},{"l":8,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":0,"e":"exc","err":"AttributeError: 'Mop' object has no attribute 'power'"}],"out":"","err":"AttributeError: 'Mop' object has no attribute 'power'"}}`);export{f as default,d as traces};
