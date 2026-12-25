import{l as s,a as t,v as e,c as o,C as n,x as a,D as r,t as l,s as i,w as h,z as m,d as c}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const p=s("py5-u2-l3-classmethod","classmethod and staticmethod","@classmethod makes objects in another way.","P5.2",[t("","A robot is stored as a line of text. In line 9, the method is called on the **class**, not on a robot. What happens?",["`80`",["An error, because there is no robot yet","A normal method would have no `self`. But because of line 5, this method gets the class."],["`Dustin`","The robot is made. But the last line prints only its power."]],"`@classmethod` passes the **class** as the first argument, called `cls`. So `cls(…)` is the same as `Bot(…)`. This gives you a second way to make an object.","If `cls` is `Bot`, what does `cls(...)` in line 8 do?",{v:e(`
      class Bot:
          def __init__(self, name, p):
              self.name = name
              self.power = p
          @classmethod
          def load(cls, text):
              name, p = text.split(";")
              return cls(name, int(p))
      print(Bot.load("Dustin;80").power)
    `,{out:"80"})}),o("py5.2-classmethod","Go through it step by step. What is `cls`, and which line makes the robot?",n(`
      class Bot:
          def __init__(self, name):
              self.name = name
          @classmethod
          def load(cls, text):
              return cls(text.title())
      bot = Bot.load("dustin")
      print(bot.name)
    `,"stack",{6:"`cls` is `Bot`, so now `__init__` runs."}),"A second way to make a robot.",{gate:!0}),t("py5.2-one-init","Can you write a second `__init__` instead? What happens here?",["`TypeError`",["`Dustin`","Python doesn’t choose the one that fits. There is only one left."],["`None`","The program doesn’t get that far."]],"The second `def __init__` **replaces** the first. (Java chooses by the parameters. Python keeps only the last one.) So use classmethods. You can have many, each with its own name.","How many methods can one name stand for?",{v:e(`
      class Bot:
          def __init__(self):
              self.name = "Dustin"
          def __init__(self, name):
              self.name = name

      print(Bot().name)
    `,{err:"TypeError: Bot.__init__() missing 1 required positional argument: 'name'"}),sure:!0,role:"miscon",grid:!0}),a("py5.2-classmethod py5.2-cls","Many rooms are square. Then one side should be enough to make a room.",`
      class Room:
          def __init__(self, w, d):
              self.w, self.d = w, d
          ⟦@classmethod⟧
          def square(cls, side):
              return ⟦cls(side, side)⟧

      room = Room.square(4)
      print(room.w * room.d)
    `,["@property","self(side, side)","cls"],"The decorator passes the class, and calling the class makes the room. `Room.square(4)` is also easier to read than `Room(4, 4)`.","What must the first argument be? And how do you make an object from a class?",{out:"16"}),t("py5.2-cls","`Mop` inherits `new` from `Bot`. What does this print?",["`Mop`",["`Bot`","That would be right if line 4 said `Bot()`. But it says `cls()`."],["`type`","That is the type of a class. Here we ask for the type of an object."]],"`cls` is the class before the dot, here `Mop`. So write `cls(…)`, not the name of the class. Then it also works for child classes.","Which class is before the dot in the last line?",{v:e(`
      class Bot:
          @classmethod
          def new(cls):
              return cls()

      class Mop(Bot):
          pass

      print(type(Mop.new()).__name__)
    `,{out:"Mop"}),grid:!0}),o("py5.2-classmethod","Python’s own classes have methods like this too. You already know `fromkeys` from dicts.",r(["from datetime import date",""],["date(2026, 12, 25)","datetime.date(2026, 12, 25)"],['text = "2026-12-25"',""],["date.fromisoformat(text)","datetime.date(2026, 12, 25)"],['dict.fromkeys(["hall"], 0)',"{'hall': 0}"]),"The names often start with from.",{gate:!0}),l("py5.2-staticmethod","There is a third kind of method. It gets neither the object nor the class. What does this print?","36","`@staticmethod` passes **nothing** extra, so 3 goes to `rooms`: 3 * 12 is 36. It is a normal function that is written inside the class.","Is there a `self` or a `cls` that gets a value first?",{v:e(`
      class Bot:
          @staticmethod
          def minutes(rooms):
              return rooms * 12

      print(Bot.minutes(3))
    `,{out:"36"})}),i("py5.2-classmethod py5.2-staticmethod","What does each job need as its first argument?",{"`self`":["use some of **his** power","drive home from his position"],"`cls`":["make a robot from a line of text","make a robot with test settings"],neither:["check whether “12;x” is a valid line"]},"It works with one object: `self`. It makes a new object: `cls`. It needs neither of them: a static method.","Does it use a robot, make a robot, or neither?"),t("py5.2-staticmethod","The robots, the lift and the oven all need `to_hours(minutes)`. Where do you put this function?",["As a normal function in the file",["As a `@staticmethod` in `Bot`","That works. But then the oven would have to import `Bot`, just to divide by 60."],["As a normal method in `Bot`","Then you would need a robot to divide by 60."]],"A function doesn’t have to be in a class. Use `@staticmethod` only if it really belongs to this one class.","Who needs this function? Do they all know the class `Bot`?"),h("py5.2-classmethod py3.1-none-return","`load` runs without an error, but the next line crashes. Which line is wrong?",`
      class Bot:
          def __init__(self, name):
              self.name = name
          @classmethod
          def load(cls, text):
              cls(text.strip())

      bot = Bot.load(" Dustin ")
      print(bot.name)
    `,6,"        return cls(text.strip())","The robot was made, but not returned. Without `return`, `load` gives back `None`. A classmethod that makes an object needs a `return`.","`bot` is `None`. Which method should have returned a robot?",{err:"AttributeError: 'NoneType' object has no attribute 'name'",out:"Dustin"}),m("py5.2-classmethod py5.2-cls",'Every song is stored as a text like `"Rain;215"`: title and seconds. Write `load`, so that `Song.load("Rain;215")` gives a `Song` whose `secs` is a number.',["    @classmethod","    def load(cls, line):",'        t, s = line.split(";")',"        return cls(t, int(s))"],"`__init__` stays simple and gets clean values. `load` reads the text.","Split at the `;`, turn the second part into a number, then call the class.",{given:["class Song:","    def __init__(self, title, s):","        self.title = title","        self.secs = s"],tests:{'Song.load("Rain;215").title':"'Rain'",'Song.load("Go;90").secs':"90"},keys:["    @classmethod","def","cls",'line.split(";")',"int(","return"]}),c(["A class has only one `__init__`. For other ways to make an object, use `@classmethod`","`cls` is the class before the dot. `return cls(…)` makes an object","`@staticmethod` gets nothing extra. Often a normal function is better","Good names are `load`, `from_text` or `square`"],"cls makes objects, self uses one.")]),_=JSON.parse(`{"12w192u4x":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":4,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":7},{"n":"Bot.load","v":[["cls",{"r":"1"}],["text","' Dustin '"]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"Bot.load","v":[["cls",{"r":"1"}],["text","' Dustin '"]],"l":5},{"n":"Bot.__init__","v":[["self",{"r":"2"}],["name","'Dustin'"]]}],"o":0,"e":"call","h":{"2":{"t":"Bot","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Bot","k":[["name","'Dustin'"]]}}},{"l":5,"f":[0,{"n":"Bot.load","v":[["cls",{"r":"1"}],["text","' Dustin '"]]}],"o":0,"e":"return"},{"l":7,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot","None"]]}],"o":0},{"l":8,"o":0,"e":"exc","err":"AttributeError: 'NoneType' object has no attribute 'name'"}],"out":"","err":"AttributeError: 'NoneType' object has no attribute 'name'"},"19z8ae454":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":4,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":7},{"n":"Bot.load","v":[["cls",{"r":"1"}],["text","' Dustin '"]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"Bot.load","v":[["cls",{"r":"1"}],["text","' Dustin '"]],"l":5},{"n":"Bot.__init__","v":[["self",{"r":"2"}],["name","'Dustin'"]]}],"o":0,"e":"call","h":{"2":{"t":"Bot","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Bot","k":[["name","'Dustin'"]]}}},{"l":5,"f":[0,{"n":"Bot.load","v":[["cls",{"r":"1"}],["text","' Dustin '"]]}],"o":0,"e":"return","rv":{"r":"2"}},{"l":7,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]]}],"o":0},{"l":8,"o":7}],"out":"Dustin\\n"},"1tmhhck3t":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":6,"o":0,"e":"exc","err":"TypeError: Bot.__init__() missing 1 required positional argument: 'name'"}],"out":"","err":"TypeError: Bot.__init__() missing 1 required positional argument: 'name'"},"bnr8u46j":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":5,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":8},{"n":"Bot.load","v":[["cls",{"r":"1"}],["text","'Dustin;80'"]]}],"o":0,"e":"call"},{"l":6,"f":[0,{"n":"Bot.load","v":[["cls",{"r":"1"}],["text","'Dustin;80'"],["name","'Dustin'"],["p","'80'"]]}],"o":0},{"l":1,"f":[0,{"n":"Bot.load","v":[["cls",{"r":"1"}],["text","'Dustin;80'"],["name","'Dustin'"],["p","'80'"]],"l":7},{"n":"Bot.__init__","v":[["self",{"r":"2"}],["name","'Dustin'"],["p","80"]]}],"o":0,"e":"call","h":{"2":{"t":"Bot","k":[]}}},{"l":2,"o":0,"h":{"2":{"t":"Bot","k":[["name","'Dustin'"]]}}},{"l":3,"o":0,"e":"return","h":{"2":{"t":"Bot","k":[["name","'Dustin'"],["power","80"]]}}},{"l":7,"f":[0,{"n":"Bot.load","v":[["cls",{"r":"1"}],["text","'Dustin;80'"],["name","'Dustin'"],["p","'80'"]]}],"o":0,"e":"return","rv":{"r":"2"}},{"l":8,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":3}],"out":"80\\n"},"dvy1ig5c":{"steps":[{"l":0,"f":[{"n":"main","v":[["Room",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Room"}}},{"l":4,"f":[{"n":"main","v":[["Room",{"r":"1"}]],"l":7},{"n":"Room.square","v":[["cls",{"r":"1"}],["side","4"]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"Room.square","v":[["cls",{"r":"1"}],["side","4"]],"l":5},{"n":"Room.__init__","v":[["self",{"r":"2"}],["w","4"],["d","4"]]}],"o":0,"e":"call","h":{"2":{"t":"Room","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Room","k":[["w","4"],["d","4"]]}}},{"l":5,"f":[0,{"n":"Room.square","v":[["cls",{"r":"1"}],["side","4"]]}],"o":0,"e":"return","rv":{"r":"2"}},{"l":7,"f":[{"n":"main","v":[["Room",{"r":"1"}],["room",{"r":"2"}]]}],"o":0},{"l":8,"o":3}],"out":"16\\n"},"ewht1651":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":4,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":6},{"n":"Bot.load","v":[["cls",{"r":"1"}],["text","'dustin'"]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"Bot.load","v":[["cls",{"r":"1"}],["text","'dustin'"]],"l":5},{"n":"Bot.__init__","v":[["self",{"r":"2"}],["name","'Dustin'"]]}],"o":0,"e":"call","h":{"2":{"t":"Bot","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Bot","k":[["name","'Dustin'"]]}}},{"l":5,"f":[0,{"n":"Bot.load","v":[["cls",{"r":"1"}],["text","'dustin'"]]}],"o":0,"e":"return","rv":{"r":"2"}},{"l":6,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]]}],"o":0},{"l":7,"o":7}],"out":"Dustin\\n"},"mm5k1o3h":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":5,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Mop"}}},{"l":2,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]],"l":8},{"n":"Bot.new","v":[["cls",{"r":"2"}]]}],"o":0,"e":"call"},{"l":3,"o":0,"e":"return","rv":{"r":"3"},"h":{"3":{"t":"Mop","k":[]}}},{"l":8,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Mop",{"r":"2"}]]}],"o":4}],"out":"Mop\\n"},"wz5bh35h":{"steps":[{"l":0,"f":[{"n":"main","v":[["Song",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Song"}}}],"out":""},"zvat2n2t":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":2,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":5},{"n":"Bot.minutes","v":[["rooms","3"]]}],"o":0,"e":"call"},{"l":3,"o":0,"e":"return","rv":"36"},{"l":5,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":3}],"out":"36\\n"}}`);export{p as default,_ as traces};
