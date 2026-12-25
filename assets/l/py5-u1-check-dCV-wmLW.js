import{l as n,t as r,v as t,a as s,x as l,w as o,y as a,z as i}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const e={sure:!0},p=n("py5-u1-check","Unit 1 Test","Ten questions on classes. One try each.","P5.1",[r("py5.1-methods-change py2.1-aliasing","`a` and `b` are two names for a lift. What does this program print?","8","`Lift()` is called only once, so there is one lift with two names. Both calls move the same lift: 3 + 5 is 8.","",{...e,v:t(`
      class Lift:
          def __init__(self):
              self.floor = 0
          def go(self, n):
              self.floor += n
      a = b = Lift()
      a.go(3)
      b.go(5)
      print(a.floor)
    `,{out:"8"})}),s("py5.1-class-attr py5.1-read-write","One sensor gets its own `step`, then the class changes. What does this print?",["`1 9`",["`9 9`",""],["`1 5`",""],["`5 9`",""]],"`north` has its own value, 1. `south` has none, so it uses the class, and the class now has 9.","",{...e,grid:!0,v:t(`
      class Sensor:
          step = 5

      north, south = Sensor(), Sensor()
      north.step = 1
      Sensor.step = 9
      print(north.step, south.step)
    `,{out:"1 9"})}),s("py5.1-repr py5.1-str","An object is printed inside a tuple. What do you see?",["`(Msg(3), 3)`",["`(sofa?, 3)`",""],["`('sofa?', 3)`",""],["`Msg(3) 3`",""]],"Lists, tuples and dicts use `__repr__` to show their items.","",{...e,v:t(`
      class Msg:
          def __str__(self):
              return "sofa?"
          def __repr__(self):
              return "Msg(3)"

      print((Msg(), 3))
    `,{out:"(Msg(3), 3)"})}),s("py5.1-attr-typo py5.1-vars","Look carefully at the names. What does the last line print?",["`{'volume': 2, 'volum': 9}`",["`{'volume': 9}`",""],["`{'volume': 2}`",""],["`AttributeError`",""]],"`volum` is a typing mistake, so Python makes a second attribute. `vars()` helps you find such mistakes.","",{...e,v:t(`
      class Amp:
          def __init__(self):
              self.volume = 2

      amp = Amp()
      amp.volum = 9
      print(vars(amp))
    `,{out:"{'volume': 2, 'volum': 9}"})}),l("py5.1-counter py5.1-bang-r","The class counts its tags and shows them for programmers. Fill in the gaps.",`
      class Tag:
          count = 0
          def __init__(self, text):
              ⟦Tag.count⟧ += 1
              self.text = text
          def __repr__(self):
              t = self.text
              return f"Tag({⟦t!r⟧})"
      print([Tag("hat")], Tag.count)
    `,["self.count","count","t"],"The counter belongs to the class. `!r` shows the text with its quotes.","",{...e,out:"[Tag('hat')] 1"}),o("py5.1-attributes","The song should have a title, but the program crashes. Which line is wrong?",`
      class Song:
          def __init__(self, title):
              title = title
              self.plays = 0
          def label(self):
              return self.title + "!"

      song = Song("Rain")
      print(song.label())
    `,3,"        self.title = title","`title = title` only sets a local name, and that is gone when `__init__` ends.","",{...e,err:"AttributeError: 'Song' object has no attribute 'title'",out:"Rain!"}),a("py5.1-shared-list py5.1-methods-change","Every player needs a separate list of free days. Build the class. One line is extra.",`
      class Player:
          def __init__(self):
              self.free = []
          def add(self, day):
              self.free.append(day)
    `,"The list is made in `__init__`, so every player gets a new one. A list in the class would be shared by all players.","",{...e,extra:["    free = []"],then:`ines, kofi = Player(), Player()
ines.add("Mon")
ines.add("Fri")
print(ines.free, kofi.free)`,out:"['Mon', 'Fri'] []",accept:[`
      class Player:
          def add(self, day):
              self.free.append(day)
          def __init__(self):
              self.free = []
    `]}),s("py5.1-shared-list py5.1-class-constant","You write a class `Ticket` for a library. Which value belongs in the **class**, and not on `self`?",["The fine per day, which is the same for all tickets",["The list of books on this ticket",""],["The name of the person",""],["The number of days it is late",""]],"One value for all objects goes in the class. Everything that is different for each ticket goes on `self`.","",e),l("py5.1-methods-change py4.2-raise","The lift can carry 300 kilos. If a new person is too heavy, raise an error and don’t change `load`.",["    def board(self, kg):","        if ⟦self.load + kg⟧ > 300:","            raise ValueError(kg)","        ⟦self.load⟧ += kg"],["kg","load"],"First test the new sum, then change `load`. So nothing changes if you raise an error.","",{...e,given:`class Lift:
    def __init__(self):
        self.load = 0`,then:`lift = Lift()
lift.board(200)
try:
    lift.board(150)
except ValueError:
    print("Too heavy.")
print(lift.load)`,out:`Too heavy.
200`}),i("py5.1-class-instance py5.1-init py5.1-attributes",'Write the class `Sheep`. `Sheep("Dolly")` stores its `name`, and `wool` starts at 0.',`
      class Sheep:
          def __init__(self, name):
              self.name = name
              self.wool = 0
    `,"The name comes from outside. The 0 is the same for every new sheep.","",{...e,tests:{'Sheep("Dolly").name':"'Dolly'",'Sheep("Bo").wool':"0"},keys:["class","def","__init__","self"]})],"check"),u=JSON.parse(`{"17s4x7i2u":{"steps":[{"l":0,"f":[{"n":"main","v":[["Amp",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Amp"}}},{"l":1,"f":[{"n":"main","v":[["Amp",{"r":"1"}]],"l":4},{"n":"Amp.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Amp","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Amp","k":[["volume","2"]]}}},{"l":4,"f":[{"n":"main","v":[["Amp",{"r":"1"}],["amp",{"r":"2"}]]}],"o":0},{"l":5,"o":0,"h":{"2":{"t":"Amp","k":[["volume","2"],["volum","9"]]}}},{"l":6,"o":26}],"out":"{'volume': 2, 'volum': 9}\\n"},"1d5yqs445":{"steps":[{"l":0,"f":[{"n":"main","v":[["Lift",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Lift"}}},{"l":1,"f":[{"n":"main","v":[["Lift",{"r":"1"}]],"l":5},{"n":"Lift.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Lift","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Lift","k":[["floor","0"]]}}},{"l":5,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"2"}]],"l":6},{"n":"Lift.go","v":[["self",{"r":"2"}],["n","3"]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","h":{"2":{"t":"Lift","k":[["floor","3"]]}}},{"l":6,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"2"}]],"l":7},{"n":"Lift.go","v":[["self",{"r":"2"}],["n","5"]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","h":{"2":{"t":"Lift","k":[["floor","8"]]}}},{"l":7,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"2"}]]}],"o":0},{"l":8,"o":2}],"out":"8\\n"},"1rv1en35q":{"steps":[{"l":0,"f":[{"n":"main","v":[["Player",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Player"}}},{"l":1,"f":[{"n":"main","v":[["Player",{"r":"1"}]],"l":5},{"n":"Player.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Player","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Player","k":[["free",{"r":"3"}]]},"3":{"t":"list","i":[]}}},{"l":1,"f":[0,{"n":"Player.__init__","v":[["self",{"r":"4"}]]}],"o":0,"e":"call","h":{"4":{"t":"Player","k":[]}}},{"l":2,"o":0,"e":"return","h":{"4":{"t":"Player","k":[["free",{"r":"5"}]]},"5":{"t":"list","i":[]}}},{"l":5,"f":[{"n":"main","v":[["Player",{"r":"1"}],["ines",{"r":"2"}],["kofi",{"r":"4"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Player",{"r":"1"}],["ines",{"r":"2"}],["kofi",{"r":"4"}]],"l":6},{"n":"Player.add","v":[["self",{"r":"2"}],["day","'Mon'"]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","h":{"3":{"t":"list","i":["'Mon'"]}}},{"l":6,"f":[{"n":"main","v":[["Player",{"r":"1"}],["ines",{"r":"2"}],["kofi",{"r":"4"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Player",{"r":"1"}],["ines",{"r":"2"}],["kofi",{"r":"4"}]],"l":7},{"n":"Player.add","v":[["self",{"r":"2"}],["day","'Fri'"]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","h":{"3":{"t":"list","i":["'Mon'","'Fri'"]}}},{"l":7,"f":[{"n":"main","v":[["Player",{"r":"1"}],["ines",{"r":"2"}],["kofi",{"r":"4"}]]}],"o":0},{"l":8,"o":18}],"out":"['Mon', 'Fri'] []\\n"},"1u43gct7z":{"steps":[{"l":0,"f":[{"n":"main","v":[["Lift",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Lift"}}},{"l":1,"f":[{"n":"main","v":[["Lift",{"r":"1"}]],"l":7},{"n":"Lift.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Lift","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Lift","k":[["load","0"]]}}},{"l":7,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["lift",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["lift",{"r":"2"}]],"l":8},{"n":"Lift.board","v":[["self",{"r":"2"}],["kg","200"]]}],"o":0,"e":"call"},{"l":4,"o":0,"b":0},{"l":6,"o":0,"e":"return","h":{"2":{"t":"Lift","k":[["load","200"]]}}},{"l":8,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["lift",{"r":"2"}]]}],"o":0},{"l":9,"o":0},{"l":3,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["lift",{"r":"2"}]],"l":10},{"n":"Lift.board","v":[["self",{"r":"2"}],["kg","150"]]}],"o":0,"e":"call"},{"l":4,"o":0,"b":1},{"l":5,"o":0,"e":"exc","err":"ValueError: 150"},{"l":10,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["lift",{"r":"2"}]]}],"o":0,"e":"exc","err":"ValueError: 150"},{"l":11,"o":0,"e":"catch","err":"ValueError: 150"},{"l":12,"o":11},{"l":13,"o":15}],"out":"Too heavy.\\n200\\n"},"8s73av51":{"steps":[{"l":0,"f":[{"n":"main","v":[["Song",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Song"}}},{"l":1,"f":[{"n":"main","v":[["Song",{"r":"1"}]],"l":7},{"n":"Song.__init__","v":[["self",{"r":"2"}],["title","'Rain'"]]}],"o":0,"e":"call","h":{"2":{"t":"Song","k":[]}}},{"l":2,"o":0},{"l":3,"o":0,"e":"return","h":{"2":{"t":"Song","k":[["plays","0"]]}}},{"l":7,"f":[{"n":"main","v":[["Song",{"r":"1"}],["song",{"r":"2"}]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["Song",{"r":"1"}],["song",{"r":"2"}]],"l":8},{"n":"Song.label","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"exc","err":"AttributeError: 'Song' object has no attribute 'title'"},{"l":8,"f":[{"n":"main","v":[["Song",{"r":"1"}],["song",{"r":"2"}]]}],"o":0,"e":"exc","err":"AttributeError: 'Song' object has no attribute 'title'"}],"out":"","err":"AttributeError: 'Song' object has no attribute 'title'"},"dy5jf13e":{"steps":[{"l":0,"f":[{"n":"main","v":[["Sensor",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Sensor","k":[["step","5"]]}}},{"l":3,"f":[{"n":"main","v":[["Sensor",{"r":"1"}],["north",{"r":"2"}],["south",{"r":"3"}]]}],"o":0,"h":{"2":{"t":"Sensor","k":[]},"3":{"t":"Sensor","k":[]}}},{"l":4,"o":0,"h":{"2":{"t":"Sensor","k":[["step","1"]]}}},{"l":5,"o":0,"h":{"1":{"t":"class","s":"Sensor","k":[["step","9"]]}}},{"l":6,"o":4}],"out":"1 9\\n"},"j1l51z5s":{"steps":[{"l":0,"f":[{"n":"main","v":[["Tag",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Tag","k":[["count","0"]]}}},{"l":2,"f":[{"n":"main","v":[["Tag",{"r":"1"}]],"l":8},{"n":"Tag.__init__","v":[["self",{"r":"2"}],["text","'hat'"]]}],"o":0,"e":"call","h":{"2":{"t":"Tag","k":[]}}},{"l":3,"o":0,"h":{"1":{"t":"class","s":"Tag","k":[["count","1"]]}}},{"l":4,"o":0,"e":"return","h":{"2":{"t":"Tag","k":[["text","'hat'"]]}}},{"l":5,"f":[0,{"n":"Tag.__repr__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":6,"f":[0,{"n":"Tag.__repr__","v":[["self",{"r":"2"}],["t","'hat'"]]}],"o":0},{"l":7,"o":0,"e":"return","rv":"\\"Tag('hat')\\""},{"l":8,"f":[{"n":"main","v":[["Tag",{"r":"1"}]]}],"o":15}],"out":"[Tag('hat')] 1\\n"},"mrrexd3f":{"steps":[{"l":0,"f":[{"n":"main","v":[["Msg",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Msg"}}},{"l":3,"f":[{"n":"main","v":[["Msg",{"r":"1"}]],"l":6},{"n":"Msg.__repr__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Msg","k":[]}}},{"l":4,"o":0,"e":"return","rv":"'Msg(3)'"},{"l":6,"f":[{"n":"main","v":[["Msg",{"r":"1"}]]}],"o":12}],"out":"(Msg(3), 3)\\n"},"nb802t56":{"steps":[{"l":0,"f":[{"n":"main","v":[["Song",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Song"}}},{"l":1,"f":[{"n":"main","v":[["Song",{"r":"1"}]],"l":7},{"n":"Song.__init__","v":[["self",{"r":"2"}],["title","'Rain'"]]}],"o":0,"e":"call","h":{"2":{"t":"Song","k":[]}}},{"l":2,"o":0,"h":{"2":{"t":"Song","k":[["title","'Rain'"]]}}},{"l":3,"o":0,"e":"return","h":{"2":{"t":"Song","k":[["title","'Rain'"],["plays","0"]]}}},{"l":7,"f":[{"n":"main","v":[["Song",{"r":"1"}],["song",{"r":"2"}]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["Song",{"r":"1"}],["song",{"r":"2"}]],"l":8},{"n":"Song.label","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"return","rv":"'Rain!'"},{"l":8,"f":[{"n":"main","v":[["Song",{"r":"1"}],["song",{"r":"2"}]]}],"o":6}],"out":"Rain!\\n"},"vhy5wq2h":{"steps":[{"l":0,"f":[{"n":"main","v":[["Sheep",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Sheep"}}}],"out":""}}`);export{p as default,u as traces};
