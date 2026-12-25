import{l as n,t as l,v as t,a as r,x as s,w as a,y as i,z as o}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const e={sure:!0},y=n("py5-u2-check","Unit 2 Test","Ten questions on properties and more. One try each.","P5.2",[l("py5.2-computed py5.2-property","A tank holds 40 litres. What does this print?","30","`free` is calculated when you read it. At that time, `now` is 10, so 30 litres are free.","",{...e,v:t(`
      class Tank:
          def __init__(self):
              self.now = 40
          @property
          def free(self):
              return 40 - self.now
      tank = Tank()
      tank.now = 10
      print(tank.free)
    `,{out:"30"})}),r("py5.2-mangling py5.1-vars","There are two underscores before `page`. What does `vars()` show?",["`{'_Diary__page': 9}`",["`{'_Diary__page': 1, '__page': 9}`",""],["`{'__page': 9}`",""],["`{'__page': 1}`",""]],"Both lines are inside `class Diary`, so Python changes both names in the same way. There is only one attribute, and its value is now 9.","",{...e,v:t(`
      class Diary:
          def __init__(self):
              self.__page = 1
          def turn(self):
              self.__page = 9

      diary = Diary()
      diary.turn()
      print(vars(diary))
    `,{out:"{'_Diary__page': 9}"})}),r("py5.2-read-only","Which line stops this program?",["Line 8",["Line 5",""],["Line 9",""],["None, it prints 9",""]],"`left` has no setter, so `timer.left = 9` in line 8 gives an AttributeError. Python never gets to line 9.","",{...e,grid:!0,v:t(`
      class Timer:
          total = 3
          @property
          def left(self):
              return self.total * 60

      timer = Timer()
      timer.left = 9
      print(timer.left)
    `,{err:"AttributeError: property 'left' of 'Timer' object has no setter"})}),r("py5.2-cls py5.2-classmethod","`double` is a classmethod, and `Spicy` is a child of `Soup`. What does this print?",["`Spicy 2`",["`Soup 2`",""],["`Spicy 1`",""],["`Soup 1`",""]],"`cls` is the class before the dot, `Spicy`. `double` makes an object with size 2.","",{...e,grid:!0,v:t(`
      class Soup:
          def __init__(self, size=1):
              self.size = size
          @classmethod
          def double(cls):
              return cls(2)
      class Spicy(Soup): pass
      s = Spicy.double()
      print(type(s).__name__, s.size)
    `,{out:"Spicy 2"})}),s("py5.2-classmethod py5.2-cls","The library stores every loan as a dict. Turn a dict back into a `Loan`.",`
      class Loan:
          def __init__(self, who, days):
              self.who = who
              self.days = days
          ⟦@classmethod⟧
          def read(⟦cls⟧, d):
              return cls(**d)
      d = {"who": "Mira", "days": 41}
      print(Loan.read(d).days)
    `,["@property","@staticmethod","self"],"The class comes in as `cls`, and calling it makes the object. `**d` passes the values by name.","",{...e,out:"41"}),a("py5.2-property-recursion","This program calls itself again and again. Which line is wrong?",`
      class Oven:
          def __init__(self):
              self._heat = 180
          @property
          def heat(self):
              return self.heat

      oven = Oven()
      print(oven.heat)
    `,6,"        return self._heat","If you read `self.heat` inside `heat`, Python calls `heat` again. The value is stored in `_heat`.","",{...e,err:"RecursionError: maximum recursion depth exceeded",out:"180"}),i("py5.2-property py5.2-computed","The ticket should calculate its fine: 2 for every day. You read `fine` without brackets. One line is extra.",`
      class Ticket:
          def __init__(self, days):
              self.days = days
          @property
          def fine(self):
              return self.days * 2
      print(Ticket(6).fine)
    `,"`@property` goes directly above the method. After that, you read `fine` without brackets.","",{...e,extra:["print(Ticket(6).fine())"],out:"12",accept:[`
      class Ticket:
          @property
          def fine(self):
              return self.days * 2
          def __init__(self, days):
              self.days = days
      print(Ticket(6).fine)
    `]}),r("py5.2-public-first py5.2-setter","Many places in the program use `chat.topic`. From today, an empty topic must be refused. What do you change?",["Only the class: `topic` becomes a property with a setter",["Every line that sets a topic: it must now call `set_topic()`",""],["Only the name: `_topic` refuses empty texts",""],["Only the name: `__topic` refuses empty texts",""]],"The other code stays the same, but the setter now checks the value. Underscores don’t check anything.","",e),s("py5.2-setter","`log.wind` should give the newest value. `log.wind = 12` should add a new value at the end of the list `_all`.",["    ⟦@wind.setter⟧","    def wind(self, n):","        ⟦self._all.append(n)⟧"],["@property","self.wind = n","self._all = n"],"A setter can do anything with the value, not only store it. `self.wind = n` would call the setter again, without an end.","",{...e,given:`class Log:
    def __init__(self):
        self._all = [0]
    @property
    def wind(self):
        return self._all[-1]`,then:`log = Log()
log.wind = 12
print(log.wind, log._all)`,out:"12 [0, 12]"}),o("py5.2-computed py5.2-property","A playlist holds the lengths of songs in seconds. Give it a property `minutes`: the full minutes of all songs together.",["    @property","    def minutes(self):","        total = sum(self.secs)","        return total // 60"],"It is calculated from the list each time you read it. So a new song counts immediately.","",{...e,given:["class Playlist:","    def __init__(self, secs):","        self.secs = secs"],then:["mix = Playlist([90, 60])","before = mix.minutes","mix.secs.append(100)"],tests:{before:"2","mix.minutes":"4","Playlist([]).minutes":"0"},keys:["    @","property","def","self.secs","sum(","return"]})],"check"),h=JSON.parse(`{"17sc8hj5n":{"steps":[{"l":0,"f":[{"n":"main","v":[["Soup",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Soup"}}},{"l":6,"f":[{"n":"main","v":[["Soup",{"r":"1"}],["Spicy",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Spicy"}}},{"l":4,"f":[{"n":"main","v":[["Soup",{"r":"1"}],["Spicy",{"r":"2"}]],"l":7},{"n":"Soup.double","v":[["cls",{"r":"2"}]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"Soup.double","v":[["cls",{"r":"2"}]],"l":5},{"n":"Soup.__init__","v":[["self",{"r":"3"}],["size","2"]]}],"o":0,"e":"call","h":{"3":{"t":"Spicy","k":[]}}},{"l":2,"o":0,"e":"return","h":{"3":{"t":"Spicy","k":[["size","2"]]}}},{"l":5,"f":[0,{"n":"Soup.double","v":[["cls",{"r":"2"}]]}],"o":0,"e":"return","rv":{"r":"3"}},{"l":7,"f":[{"n":"main","v":[["Soup",{"r":"1"}],["Spicy",{"r":"2"}],["s",{"r":"3"}]]}],"o":0},{"l":8,"o":8}],"out":"Spicy 2\\n"},"1hr8i0w48":{"steps":[{"l":0,"f":[{"n":"main","v":[["Oven",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Oven"}}},{"l":1,"f":[{"n":"main","v":[["Oven",{"r":"1"}]],"l":7},{"n":"Oven.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Oven","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Oven","k":[["_heat","180"]]}}},{"l":7,"f":[{"n":"main","v":[["Oven",{"r":"1"}],["oven",{"r":"2"}]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["Oven",{"r":"1"}],["oven",{"r":"2"}]],"l":8},{"n":"Oven.heat","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"return","rv":"180"},{"l":8,"f":[{"n":"main","v":[["Oven",{"r":"1"}],["oven",{"r":"2"}]]}],"o":4}],"out":"180\\n"},"1j8te804l":{"steps":[{"l":0,"f":[{"n":"main","v":[["Tank",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Tank"}}},{"l":1,"f":[{"n":"main","v":[["Tank",{"r":"1"}]],"l":6},{"n":"Tank.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Tank","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Tank","k":[["now","40"]]}}},{"l":6,"f":[{"n":"main","v":[["Tank",{"r":"1"}],["tank",{"r":"2"}]]}],"o":0},{"l":7,"o":0,"h":{"2":{"t":"Tank","k":[["now","10"]]}}},{"l":4,"f":[{"n":"main","v":[["Tank",{"r":"1"}],["tank",{"r":"2"}]],"l":8},{"n":"Tank.free","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"return","rv":"30"},{"l":8,"f":[{"n":"main","v":[["Tank",{"r":"1"}],["tank",{"r":"2"}]]}],"o":3}],"out":"30\\n"},"imk2pk3x":{"steps":[{"l":0,"f":[{"n":"main","v":[["Timer",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Timer","k":[["total","3"]]}}},{"l":6,"f":[{"n":"main","v":[["Timer",{"r":"1"}],["timer",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Timer","k":[]}}},{"l":7,"o":0,"e":"exc","err":"AttributeError: property 'left' of 'Timer' object has no setter"}],"out":"","err":"AttributeError: property 'left' of 'Timer' object has no setter"},"oazql65y":{"steps":[{"l":0,"f":[{"n":"main","v":[["Loan",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Loan"}}},{"l":7,"f":[{"n":"main","v":[["Loan",{"r":"1"}],["d",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"dict","k":[["'who'","'Mira'"],["'days'","41"]]}}},{"l":5,"f":[{"n":"main","v":[["Loan",{"r":"1"}],["d",{"r":"2"}]],"l":8},{"n":"Loan.read","v":[["cls",{"r":"1"}],["d",{"r":"2"}]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"Loan.read","v":[["cls",{"r":"1"}],["d",{"r":"2"}]],"l":6},{"n":"Loan.__init__","v":[["self",{"r":"3"}],["who","'Mira'"],["days","41"]]}],"o":0,"e":"call","h":{"3":{"t":"Loan","k":[]}}},{"l":2,"o":0,"h":{"3":{"t":"Loan","k":[["who","'Mira'"]]}}},{"l":3,"o":0,"e":"return","h":{"3":{"t":"Loan","k":[["who","'Mira'"],["days","41"]]}}},{"l":6,"f":[0,{"n":"Loan.read","v":[["cls",{"r":"1"}],["d",{"r":"2"}]]}],"o":0,"e":"return","rv":{"r":"3"}},{"l":8,"f":[{"n":"main","v":[["Loan",{"r":"1"}],["d",{"r":"2"}]]}],"o":3}],"out":"41\\n"},"oz7fq36g":{"steps":[{"l":0,"f":[{"n":"main","v":[["Playlist",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Playlist"}}},{"l":1,"f":[{"n":"main","v":[["Playlist",{"r":"1"}]],"l":7},{"n":"Playlist.__init__","v":[["self",{"r":"2"}],["secs",{"r":"3"}]]}],"o":0,"e":"call","h":{"2":{"t":"Playlist","k":[]},"3":{"t":"list","i":["90","60"]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Playlist","k":[["secs",{"r":"3"}]]}}},{"l":7,"f":[{"n":"main","v":[["Playlist",{"r":"1"}],["mix",{"r":"2"}]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["Playlist",{"r":"1"}],["mix",{"r":"2"}]],"l":8},{"n":"Playlist.minutes","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":5,"f":[0,{"n":"Playlist.minutes","v":[["self",{"r":"2"}],["total","150"]]}],"o":0},{"l":6,"o":0,"e":"return","rv":"2"},{"l":8,"f":[{"n":"main","v":[["Playlist",{"r":"1"}],["mix",{"r":"2"}],["before","2"]]}],"o":0},{"l":9,"o":0,"h":{"3":{"t":"list","i":["90","60","100"]}}}],"out":""},"uy3gy849":{"steps":[{"l":0,"f":[{"n":"main","v":[["Diary",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Diary"}}},{"l":1,"f":[{"n":"main","v":[["Diary",{"r":"1"}]],"l":6},{"n":"Diary.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Diary","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Diary","k":[["_Diary__page","1"]]}}},{"l":6,"f":[{"n":"main","v":[["Diary",{"r":"1"}],["diary",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Diary",{"r":"1"}],["diary",{"r":"2"}]],"l":7},{"n":"Diary.turn","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","h":{"2":{"t":"Diary","k":[["_Diary__page","9"]]}}},{"l":7,"f":[{"n":"main","v":[["Diary",{"r":"1"}],["diary",{"r":"2"}]]}],"o":0},{"l":8,"o":20}],"out":"{'_Diary__page': 9}\\n"},"wi5ayx6p":{"steps":[{"l":0,"f":[{"n":"main","v":[["Log",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Log"}}},{"l":1,"f":[{"n":"main","v":[["Log",{"r":"1"}]],"l":9},{"n":"Log.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Log","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Log","k":[["_all",{"r":"3"}]]},"3":{"t":"list","i":["0"]}}},{"l":9,"f":[{"n":"main","v":[["Log",{"r":"1"}],["log",{"r":"2"}]]}],"o":0},{"l":7,"f":[{"n":"main","v":[["Log",{"r":"1"}],["log",{"r":"2"}]],"l":10},{"n":"Log.wind","v":[["self",{"r":"2"}],["n","12"]]}],"o":0,"e":"call"},{"l":8,"o":0,"e":"return","h":{"3":{"t":"list","i":["0","12"]}}},{"l":10,"f":[{"n":"main","v":[["Log",{"r":"1"}],["log",{"r":"2"}]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["Log",{"r":"1"}],["log",{"r":"2"}]],"l":11},{"n":"Log.wind","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"return","rv":"12"},{"l":11,"f":[{"n":"main","v":[["Log",{"r":"1"}],["log",{"r":"2"}]]}],"o":11}],"out":"12 [0, 12]\\n"},"y9us5i49":{"steps":[{"l":0,"f":[{"n":"main","v":[["Ticket",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Ticket"}}},{"l":1,"f":[{"n":"main","v":[["Ticket",{"r":"1"}]],"l":6},{"n":"Ticket.__init__","v":[["self",{"r":"2"}],["days","6"]]}],"o":0,"e":"call","h":{"2":{"t":"Ticket","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Ticket","k":[["days","6"]]}}},{"l":4,"f":[0,{"n":"Ticket.fine","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"return","rv":"12"},{"l":6,"f":[{"n":"main","v":[["Ticket",{"r":"1"}]]}],"o":3}],"out":"12\\n"}}`);export{y as default,h as traces};
