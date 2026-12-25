import{l as s,a as e,v as t,c as o,A as r,t as n,s as a,x as l,z as i,d as h}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const u=s("py5-u2-l1-underscore","Underscores in Names","One underscore asks people. Two change the name.","P5.2",[e("","There are two underscores before `power`. What is really stored in the object?",["`{'_Bot__power': 100}`",["`{'__power': 100}`","You wrote this name, but Python stores the value under another one."],["`{}`","`vars()` shows everything. But the name looks different."]],"Inside `class Bot`, Python changes `__power` to `_Bot__power`. The value is still there, but under a name that nobody uses by accident.","The value isn’t gone. But the new name contains the name of the class.",{v:t(`
      class Bot:
          def __init__(self):
              self.__power = 100

      bot = Bot()
      print(vars(bot))
    `,{out:"{'_Bot__power': 100}"})}),e("py5.2-underscore","Now with only **one** underscore. Somebody changes the value from outside. What does this print?",["`-5`",["`AttributeError`","The underscore doesn’t block anything."],["`100`","Python doesn’t ignore this line. It changes the value."]],"`_power` means “this is internal, please don’t use it”. Python doesn’t stop you, but other programmers will tell you not to do it. (In Java, `private` really stops you.)","Does anything in this program check who changes the value?",{v:t(`
      class Bot:
          def __init__(self):
              self._power = 100

      bot = Bot()
      bot._power = -5
      print(bot._power)
    `,{out:"-5"}),sure:!0,role:"miscon"}),o("py5.2-underscore py5.2-mangling","There are four ways to write a name, and each tells the reader something. Guess, then tap.",{type:"flip",rows:[["`bot.power`","Public: you may use it"],["`bot._power`","Internal: please don’t use it, it may change"],["`self.__power`","Python changes it to `_Bot__power`"],["`bot.__init__`","These belong to Python. Don’t invent new ones"]]},"Underscores are messages to other programmers.",{gate:!0}),e("py5.2-mangling","Somebody reads `__power` from outside the class. What happens?",["`AttributeError`",["`100`","Outside the class, Python doesn’t change the name. So it looks for `__power` and doesn’t find it."],["`None`","Python doesn’t give `None` for a missing attribute. You get an error."]],"The value is stored under `_Bot__power`, and `bot._Bot__power` would show it. So the name is changed, but the value is **not locked**.","Under which name is the value stored? Does line 6 use this name?",{v:t(`
      class Bot:
          def __init__(self):
              self.__power = 100

      bot = Bot()
      print(bot.__power)
    `,{err:"AttributeError: 'Bot' object has no attribute '__power'"})}),o("py5.2-mangling-why py5.2-mangling","What is this good for? `Mop` is a child of `Bot`, and both use the name `__id`, by accident.",r(`
      class Bot:
          __id = 7
      class Mop(Bot):
          __id = 99
    `,`
      class Bot:
          _Bot__id = 7
      class Mop(Bot):
          _Mop__id = 99
    `,[[[1],1],[[2],2],[[3],3],[[4],4]],"Python puts the name of the class in front, so the two names are different.",["You write","Python keeps"]),"Each class has its own version of the name.",{gate:!0}),e("py5.2-mangling-why","When are two underscores a good choice?",["Other people will write child classes of your class",["You want to keep a password secret","Everybody can still read `_Bot__pin`. It isn’t safe."],["For every attribute that isn’t public","One underscore is enough for that, and it is easier to read."]],"It protects you from **accidents**, not from people. In normal code, one underscore is enough.","What problem did the changed name solve in the last example?"),n("py5.2-mangling py5.1-attr-typo","Somebody sets `bot.__power` from outside. What does the method return?","100","Outside the class, `bot.__power = 5` makes a new attribute with exactly this name. The method still reads `_Bot__power`, which is 100.","Which name does line 8 set? Which name does the method read?",{v:t(`
      class Bot:
          def __init__(self):
              self.__power = 100
          def report(self):
              return self.__power

      bot = Bot()
      bot.__power = 5
      print(bot.report())
    `,{out:"100"})}),a("py5.2-underscore py5.1-dunder","You use a class `Bot` that somebody else wrote. What do you do with each name?",{"Use it":["`bot.power`","`bot.clean()`"],"Don’t use it":["`bot._log`","`bot._Bot__id`"],"Python uses it":["`bot.__repr__`","`bot.__init__`"]},"No underscore: you may use it. One underscore: it may change at any time. Two on both sides: Python calls it.","Count the underscores, and look at both ends of the name."),e("py5.2-public-first","Everybody may read and change the `name` of a robot. How do you write it?",["`self.name`",["`self._name`, `get_name()`, `set_name()`","These two methods do nothing useful. In Python, you can add a check later if you need one."],["`self.__name`","Then even the people who should use it can’t find it."]],"**Start with a public attribute.** If you need a check later, use a property with the same name. The other code doesn’t change.","Who may use it? Which way of writing says that?"),l("py2.1-copy py5.2-underscore","`_log` is internal. But `log()` returns the real list, so others can change it. Prevent that.",`
      class Bot:
          def __init__(self):
              self._log = ["start"]
          def log(self):
              return self._log⟦.copy()⟧

      bot = Bot()
      bot.log().append("I was here")
      print(bot.log())
    `,[".sort()",".clear()","[0]"],"The underscore doesn’t protect the list. If you return a copy, others can only change the copy.","Give them a separate list.",{out:"['start']"}),i("py5.2-underscore py2.1-copy","Write `show(self)`. It returns the items in alphabetical order, but `_items` must not change.",["    def show(self):","        return sorted(self._items)"],"`sorted` makes a **new** list. Others can change it, and the original keeps its order.","`sort()` or `sorted()`: which one doesn’t change the list and gives you a new one?",{given:`class Shelf:
    def __init__(self):
        self._items = []
    def add(self, x):
        self._items.append(x)`,then:`shelf = Shelf()
shelf.add("hat")
shelf.add("duck")
seen = shelf.show()
seen.append("joke")`,tests:{seen:"['duck', 'hat', 'joke']","shelf.show()":"['duck', 'hat']","shelf._items":"['hat', 'duck']"},keys:["    def","(self):","return","self._items","sort"]}),h(["`name`: public · `_name`: please don’t use it · `__name`: becomes `_Class__name`","None of them really locks anything","Two underscores prevent name conflicts with child classes","Start with a public name. Return a copy if others must not change your list"],"An underscore asks. It doesn’t lock.")]),f=JSON.parse(`{"1f4wkaj2j":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":1,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":4},{"n":"Bot.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Bot","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Bot","k":[["_Bot__power","100"]]}}},{"l":4,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]]}],"o":0},{"l":5,"o":21}],"out":"{'_Bot__power': 100}\\n"},"1qjhad92l":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":1,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":4},{"n":"Bot.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Bot","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Bot","k":[["_Bot__power","100"]]}}},{"l":4,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]]}],"o":0},{"l":5,"o":0,"e":"exc","err":"AttributeError: 'Bot' object has no attribute '__power'"}],"out":"","err":"AttributeError: 'Bot' object has no attribute '__power'"},"1qwz75a4g":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":1,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":6},{"n":"Bot.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Bot","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Bot","k":[["_Bot__power","100"]]}}},{"l":6,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]]}],"o":0},{"l":7,"o":0,"h":{"2":{"t":"Bot","k":[["_Bot__power","100"],["__power","5"]]}}},{"l":3,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]],"l":8},{"n":"Bot.report","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","rv":"100"},{"l":8,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]]}],"o":4}],"out":"100\\n"},"94penq4w":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":1,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":6},{"n":"Bot.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Bot","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Bot","k":[["_log",{"r":"3"}]]},"3":{"t":"list","i":["'start'"]}}},{"l":6,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]],"l":7},{"n":"Bot.log","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","rv":{"r":"4"},"h":{"4":{"t":"list","i":["'start'"]}}},{"l":7,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]],"l":8},{"n":"Bot.log","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","rv":{"r":"5"},"h":{"5":{"t":"list","i":["'start'"]}}},{"l":8,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]]}],"o":10}],"out":"['start']\\n"},"bfy11h2z":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":1,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":4},{"n":"Bot.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Bot","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Bot","k":[["_power","100"]]}}},{"l":4,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]]}],"o":0},{"l":5,"o":0,"h":{"2":{"t":"Bot","k":[["_power","-5"]]}}},{"l":6,"o":3}],"out":"-5\\n"},"llsei577":{"steps":[{"l":0,"f":[{"n":"main","v":[["Shelf",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Shelf"}}},{"l":1,"f":[{"n":"main","v":[["Shelf",{"r":"1"}]],"l":7},{"n":"Shelf.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Shelf","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Shelf","k":[["_items",{"r":"3"}]]},"3":{"t":"list","i":[]}}},{"l":7,"f":[{"n":"main","v":[["Shelf",{"r":"1"}],["shelf",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Shelf",{"r":"1"}],["shelf",{"r":"2"}]],"l":8},{"n":"Shelf.add","v":[["self",{"r":"2"}],["x","'hat'"]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","h":{"3":{"t":"list","i":["'hat'"]}}},{"l":8,"f":[{"n":"main","v":[["Shelf",{"r":"1"}],["shelf",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Shelf",{"r":"1"}],["shelf",{"r":"2"}]],"l":9},{"n":"Shelf.add","v":[["self",{"r":"2"}],["x","'duck'"]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","h":{"3":{"t":"list","i":["'hat'","'duck'"]}}},{"l":9,"f":[{"n":"main","v":[["Shelf",{"r":"1"}],["shelf",{"r":"2"}]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["Shelf",{"r":"1"}],["shelf",{"r":"2"}]],"l":10},{"n":"Shelf.show","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":6,"o":0,"e":"return","rv":{"r":"4"},"h":{"4":{"t":"list","i":["'duck'","'hat'"]}}},{"l":10,"f":[{"n":"main","v":[["Shelf",{"r":"1"}],["shelf",{"r":"2"}],["seen",{"r":"4"}]]}],"o":0},{"l":11,"o":0,"h":{"4":{"t":"list","i":["'duck'","'hat'","'joke'"]}}}],"out":""}}`);export{u as default,f as traces};
