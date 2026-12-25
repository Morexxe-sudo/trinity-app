import{l as o,a as e,v as t,x as s,c as r,C as a,w as l,s as n,z as i,d as h}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const u=o("py5-u2-l2-property","Properties","@property: a method you read like a value.","P5.2",[e("","A full battery holds 50. In line 9, there are no brackets after `pct`. What does it print?",["`80`",["`100`","That would be right if the value had been stored at the start. But it is calculated **now**."],["`<bound method …>`","That is what you get for a normal method without brackets. Line 4 changes that."]],"`@property` runs the method every time you **read** the name. So the percentage is always right: 40 * 2 is 80.","Is `pct` stored, or is it calculated when you read it?",{v:t(`
      class Battery:
          def __init__(self):
              self.left = 50
          @property
          def pct(self):
              return self.left * 2
      b = Battery()
      b.left -= 10
      print(b.pct)
    `,{out:"80"})}),s("py5.2-property py5.2-computed","A room knows its two sides. You should be able to read its area like a normal value.",`
      class Room:
          def __init__(self, w, d):
              self.w, self.d = w, d
          ⟦@property⟧
          def area(self):
              return self.w * self.d

      print(Room(4, 5).⟦area⟧)
    `,["area()","@area","@self"],"With `@property`, you read `room.area` without brackets, and the method runs. Inside, it is a normal method.","One chip makes the method a property. Do you still need brackets after that?",{out:"20"}),r("py5.2-setter py5.2-property","Setting a value can also run a method: a **setter**. The top speed here is 5. Watch the last line.",a(`
      class Bot:
          @property
          def pace(self):
              return self._pace
          @pace.setter
          def pace(self, n):
              self._pace = min(n, 5)
      Bot().pace = 9
    `,"stack",{7:"`min` gives 5, and that is stored in `_pace`."}),"The = runs the setter.",{gate:!0}),l("py5.2-property-recursion py5.2-setter","The top speed is 5. But when you set the speed, the setter calls itself again and again. Which line is wrong?",`
      class Fan:
          @property
          def speed(self):
              return self._speed
          @speed.setter
          def speed(self, n):
              self.speed = min(n, 5)

      Fan().speed = 9
    `,7,"        self._speed = min(n, 5)","Inside the setter, `self.speed = …` calls the same setter again. Store the value under `_speed`.","What happens when you write `=` after `.speed`? Where does that happen inside the setter?",{err:"RecursionError: maximum recursion depth exceeded"}),e("py5.2-read-only","Somebody tries to set the percentage. What happens?",["`AttributeError`: there is no setter",["Nothing. `pct` is 100 from now on","That would be right for a normal attribute. But `pct` is calculated, not stored."],["Nothing. `left` becomes 50","Python can’t calculate backwards."]],"Without a setter, a property is read-only. If you try to set it, you get an error.","Which method would Python need for this `=`? Is there one?",{v:t(`
      class Battery:
          left = 10
          @property
          def pct(self):
              return self.left * 2

      b = Battery()
      b.pct = 100
    `,{err:"AttributeError: property 'pct' of 'Battery' object has no setter"}),sure:!0,role:"miscon"}),e("py5.2-property-no-arg","Dustin should tell you his place, but only if you **give** him the right PIN. How do you write that?",["A method: `bot.place(4711)`",["A property: `bot.place`","It can check what the robot already knows. But you can’t give it a PIN."],["A property with a second parameter","Python calls it only with `self`, so `pin` would be missing."]],"A property gets only `self`. It can check something in the object, for example `self.unlocked`. If the caller must give a value, you need a method.","`bot.place` has no brackets. Where could you write the PIN?"),n("py5.2-public-first py5.2-computed py5.2-property-no-arg","Is this a normal attribute, a property or a method?",{Attribute:["a name that anybody may change"],Property:["the battery level in percent, calculated","a speed that must stay from 0 to 5"],Method:["clean for `n` minutes","download a new map"]},"A value that is calculated or checked: property. If it needs an argument or takes time: method, because the brackets show that something happens.","Does it need an argument? Does it take time? Does it need a check?"),r("py5.2-cached-property","Some values take long to calculate and never change. `cached_property` calculates them once and stores the result.",a(`
      import functools
      class Flat:
          @functools.cached_property
          def size(self):
              print("measuring...")
              return 12 + 20 + 8
      flat = Flat()
      print(flat.size)
      print(flat.size)
    `,"vars",{9:"The second time, it doesn’t calculate again."}),"It is calculated once, then stored.",{gate:!0}),e("py5.2-cached-property","For which of these is `cached_property` **wrong**?",["The battery level in percent",["The area of a flat with fixed walls","The walls don’t change, so the result stays right."],["The number of words in a finished book","This takes time and never changes, so it is a good use."]],"It would store the first result and always say 100 %. Use it only for values that never change.","Which of these values changes later?"),i("py5.2-setter py4.2-raise","`lift.floor = 9` is in many places of the program, but the house has only 5 floors. Write the setter: above 5 it raises a `ValueError`, otherwise it stores the value in `_floor`.",["    @floor.setter","    def floor(self, n):","        if n > 5:","            raise ValueError(n)","        self._floor = n"],"You start with a normal attribute and add a check when you need it. The other code stays the same.","The line above the method uses the name of the property: `@floor.setter`. First test, then store.",{given:["class Lift:","    def __init__(self):","        self._floor = 0","    @property","    def floor(self):","        return self._floor"],then:["lift = Lift()","lift.floor = 5","try:","    lift.floor = 9","except ValueError:",'    print("Five floors, sir.")'],out:"Five floors, sir.",tests:{"lift.floor":"5"},keys:["    @","floor",".setter","def","self._floor","raise ValueError"]}),h(["`@property`: you read it without brackets, and it is calculated each time","`@x.setter` runs when you write `=`, and can refuse a value","Store the value under `_x`. Never write `self.x = …` inside its own setter","No setter: read-only. Needs an argument: write a method","`cached_property` is for slow values that never change"],"Add the check later. The other code stays the same.")]),d=JSON.parse(`{"11svvm14g":{"steps":[{"l":0,"f":[{"n":"main","v":[["Room",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Room"}}},{"l":1,"f":[{"n":"main","v":[["Room",{"r":"1"}]],"l":7},{"n":"Room.__init__","v":[["self",{"r":"2"}],["w","4"],["d","5"]]}],"o":0,"e":"call","h":{"2":{"t":"Room","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Room","k":[["w","4"],["d","5"]]}}},{"l":4,"f":[0,{"n":"Room.area","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"return","rv":"20"},{"l":7,"f":[{"n":"main","v":[["Room",{"r":"1"}]]}],"o":3}],"out":"20\\n"},"12ftcle4j":{"steps":[{"l":0,"f":[{"n":"main","v":[["Battery",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Battery"}}},{"l":1,"f":[{"n":"main","v":[["Battery",{"r":"1"}]],"l":6},{"n":"Battery.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Battery","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Battery","k":[["left","50"]]}}},{"l":6,"f":[{"n":"main","v":[["Battery",{"r":"1"}],["b",{"r":"2"}]]}],"o":0},{"l":7,"o":0,"h":{"2":{"t":"Battery","k":[["left","40"]]}}},{"l":4,"f":[{"n":"main","v":[["Battery",{"r":"1"}],["b",{"r":"2"}]],"l":8},{"n":"Battery.pct","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"return","rv":"80"},{"l":8,"f":[{"n":"main","v":[["Battery",{"r":"1"}],["b",{"r":"2"}]]}],"o":3}],"out":"80\\n"},"1cc8og19g":{"steps":[{"l":0,"f":[{"n":"main","v":[["Lift",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Lift"}}},{"l":1,"f":[{"n":"main","v":[["Lift",{"r":"1"}]],"l":11},{"n":"Lift.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Lift","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Lift","k":[["_floor","0"]]}}},{"l":11,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["lift",{"r":"2"}]]}],"o":0},{"l":7,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["lift",{"r":"2"}]],"l":12},{"n":"Lift.floor","v":[["self",{"r":"2"}],["n","5"]]}],"o":0,"e":"call"},{"l":8,"o":0,"b":0},{"l":10,"o":0,"e":"return","h":{"2":{"t":"Lift","k":[["_floor","5"]]}}},{"l":12,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["lift",{"r":"2"}]]}],"o":0},{"l":13,"o":0},{"l":7,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["lift",{"r":"2"}]],"l":14},{"n":"Lift.floor","v":[["self",{"r":"2"}],["n","9"]]}],"o":0,"e":"call"},{"l":8,"o":0,"b":1},{"l":9,"o":0,"e":"exc","err":"ValueError: 9"},{"l":14,"f":[{"n":"main","v":[["Lift",{"r":"1"}],["lift",{"r":"2"}]]}],"o":0,"e":"exc","err":"ValueError: 9"},{"l":15,"o":0,"e":"catch","err":"ValueError: 9"},{"l":16,"o":18}],"out":"Five floors, sir.\\n"},"1dwreke39":{"steps":[{"l":0,"f":[{"n":"main","v":[["Battery",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Battery","k":[["left","10"]]}}},{"l":6,"f":[{"n":"main","v":[["Battery",{"r":"1"}],["b",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Battery","k":[]}}},{"l":7,"o":0,"e":"exc","err":"AttributeError: property 'pct' of 'Battery' object has no setter"}],"out":"","err":"AttributeError: property 'pct' of 'Battery' object has no setter"},"7yxz974j":{"steps":[{"l":0,"f":[{"n":"main","v":[["Fan",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Fan"}}},{"l":5,"f":[{"n":"main","v":[["Fan",{"r":"1"}]],"l":8},{"n":"Fan.speed","v":[["self",{"r":"2"}],["n","9"]]}],"o":0,"e":"call","h":{"2":{"t":"Fan","k":[]}}},{"l":6,"o":0,"e":"return","h":{"2":{"t":"Fan","k":[["_speed","5"]]}}},{"l":8,"f":[{"n":"main","v":[["Fan",{"r":"1"}]]}],"o":0}],"out":""},"chqb8x4c":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":5,"f":[{"n":"main","v":[["Bot",{"r":"1"}]],"l":7},{"n":"Bot.pace","v":[["self",{"r":"2"}],["n","9"]]}],"o":0,"e":"call","h":{"2":{"t":"Bot","k":[]}}},{"l":6,"o":0,"e":"return","h":{"2":{"t":"Bot","k":[["_pace","5"]]}}},{"l":7,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0}],"out":""},"snw9k454":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Flat",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Flat"}}},{"l":6,"f":[{"n":"main","v":[["Flat",{"r":"1"}],["flat",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Flat","k":[]}}},{"l":3,"f":[{"n":"main","v":[["Flat",{"r":"1"}],["flat",{"r":"2"}]],"l":7},{"n":"Flat.size","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":4,"o":13},{"l":5,"o":13,"e":"return","rv":"40"},{"l":7,"f":[{"n":"main","v":[["Flat",{"r":"1"}],["flat",{"r":"2"}]]}],"o":16,"h":{"2":{"t":"Flat","k":[["size","40"]]}}},{"l":8,"o":19}],"out":"measuring...\\n40\\n40\\n"}}`);export{u as default,d as traces};
