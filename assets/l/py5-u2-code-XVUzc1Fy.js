import{J as t,K as e,M as r}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const s=t("py5-u2-code","Protect and Create","P5.2",[e("Warm in America","thermometer",1,"`Temp(20).c` is the temperature in Celsius. Give the class a property `f`, which calculates Fahrenheit: `c * 9 / 5 + 32`. You read it without brackets.",`    @property
    def f(self):
        return self.c * 9 / 5 + 32`.split(`
`),"The value is calculated every time you read it. So it is still right after `c` changes.","Which line above a method lets you read it without brackets?",{given:`class Temp:
    def __init__(self, c):
        self.c = c`,starter:["    "],then:`t = Temp(20)
before = t.f
t.c = 100`,tests:{before:"68.0","t.f":"212.0"},keys:["@property","def","f(self):","return","self.c"]}),e("Full Name","nametag",1,'Write the class `Person` with `first` and `last`. The property `name` gives both with a space, and `initials` gives the first letters: `Lou Reed` has `"LR"`.',`class Person:
    def __init__(self, first, last):
        self.first = first
        self.last = last

    @property
    def name(self):
        return self.first + " " + self.last

    @property
    def initials(self):
        return self.first[0] + self.last[0]`,"Nothing is stored twice. If somebody changes `last`, both properties give the new value.","Store only `first` and `last`. The other two are calculated from them.",{then:`p = Person("Lou", "Reed")
old = p.name
p.last = "Moss"`,tests:{old:"'Lou Reed'","p.name":"'Lou Moss'","p.initials":"'LM'"},keys:["class","Person:","def","__init__(","self.first","self.last","@property","name(self):","initials(self):","return","[0]"]}),e("Volume Limit","speaker",2,"An amp has a `volume` from 0 to 10. Write the property with a setter. A value that is too high becomes 10, a value that is too low becomes 0. `louder()` already uses it.",["    @property","    def volume(self):","        return self._volume","","    @volume.setter","    def volume(self, n):","        self._volume = max(0, min(10, n))"],"Every change goes through the setter, also the `+=` in `louder`. The value itself is stored in `_volume`.","Store the value under `_volume`. The setter needs the line `@volume.setter`.",{given:`class Amp:
    def __init__(self):
        self._volume = 5
    def louder(self):
        self.volume += 3`,starter:["    "],then:`amp = Amp()
amp.louder()
a = amp.volume
amp.louder()
b = amp.volume
amp.volume = -4`,tests:{"(a, b, amp.volume)":"(8, 10, 0)"},keys:["@property","@volume.setter","def","volume(self):","volume(self, n):","self._volume","return","max(","min("]}),e("Colour from the Web","monitor",2,'Write the class `Color` with `r`, `g`, `b`. Add a classmethod `from_hex(text)`: `Color.from_hex("#ff8000")` has the values 255, 128 and 0.',`class Color:
    def __init__(self, r, g, b):
        self.r, self.g, self.b = r, g, b

    @classmethod
    def from_hex(cls, text):
        r = int(text[1:3], 16)
        g = int(text[3:5], 16)
        b = int(text[5:7], 16)
        return cls(r, g, b)`,"`cls(…)` makes the object, as `Color(…)` would. The normal `__init__` stays simple.","Two characters belong to each colour, after the `#`. `int(text, 16)` reads hex.",{then:'c = Color.from_hex("#ff8000")',tests:{"(c.r, c.g, c.b)":"(255, 128, 0)","Color(1, 2, 3).g":"2","isinstance(c, Color)":"True"},keys:["class","Color:","def","__init__(","@classmethod","from_hex(cls, text):","int(",", 16)","[1:3]","return","cls("]}),e("Nobody Changes History","scroll",2,"Write the class `Log`. `add(text)` stores a line. The property `lines` gives all of them, but nobody may change the real list through it. And `log.lines = []` must give an error.",`class Log:
    def __init__(self):
        self._lines = []

    def add(self, text):
        self._lines.append(text)

    @property
    def lines(self):
        return self._lines.copy()`,"The property has no setter, so you can’t set it. And it returns a copy, so an `append` changes only the copy. A tuple is also fine.","A property without a setter is read-only. But what if somebody calls `append` on the list you return?",{then:`log = Log()
log.add("start")
try:
    log.lines.append("joke")
except AttributeError:
    pass
try:
    log.lines = []
except AttributeError:
    log.add("safe")`,tests:{"list(log.lines)":"['start', 'safe']"},keys:["class","Log:","def","__init__(self):","self._lines","add(self, text):",".append(","@property","lines(self):","return",".copy()"]}),r("The Property Calls Itself",2,"`temp` should be a property that never goes below −273. But setting it stops with a `RecursionError`.",`class Room:
    @property
    def temp(self):
        return self.temp
    @temp.setter
    def temp(self, value):
        self.temp = max(value, -273)`,`class Room:
    @property
    def temp(self):
        return self._temp
    @temp.setter
    def temp(self, value):
        self._temp = max(value, -273)`,"`self.temp = …` inside the setter calls the setter again, for ever. The real value needs another name, usually with an underscore.","Store the value under the name `_temp`.",{then:`r = Room()
r.temp = 20
a = r.temp
r.temp = -500`,tests:{"a, r.temp":"(20, -273)"}}),r("Another Way to Create",2,"`Box.square(3)` should create a box of 3 by 3. But Python says that the argument `side` is missing.",`class Box:
    def __init__(self, w, h):
        self.w, self.h = w, h
    def square(cls, side):
        return cls(side, side)`,`class Box:
    def __init__(self, w, h):
        self.w, self.h = w, h
    @classmethod
    def square(cls, side):
        return cls(side, side)`,"With `@classmethod`, Python passes the class as the first argument. Without it, `3` ended up in `cls`.","One line is missing above `square`.",{then:"b = Box.square(3)",tests:{"b.w, b.h, type(b).__name__":"(3, 3, 'Box')"}}),e("Hotel Booking","calendar",3,"Write `Booking(start, nights)`. Days are simple numbers. The property `end` is `start + nights`. If you **set** `end`, `nights` changes. If the new end isn’t after the start, raise a `ValueError`.",`class Booking:
    def __init__(self, start, nights):
        self.start = start
        self.nights = nights

    @property
    def end(self):
        return self.start + self.nights

    @end.setter
    def end(self, day):
        if day <= self.start:
            raise ValueError(day)
        self.nights = day - self.start`,"`end` isn’t stored anywhere. Reading it calculates forwards, setting it calculates backwards.","Don’t store `end`. In the setter, calculate `nights` from the new day.",{then:`b = Booking(10, 3)
first = b.end
b.end = 17
try:
    b.end = 10
except ValueError:
    first = f"{first}, no"`,tests:{first:"'13, no'","b.nights":"7","b.end":"17"},keys:["class","Booking:","def","__init__(","self.start","self.nights","@property","@end.setter","end(self):","end(self, day):","if","<=","raise","ValueError(","return"]})]),a=JSON.parse(`{"15ljmwh7w":{"steps":[{"l":0,"f":[{"n":"main","v":[["Color",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Color"}}},{"l":5,"f":[{"n":"main","v":[["Color",{"r":"1"}]],"l":10},{"n":"Color.from_hex","v":[["cls",{"r":"1"}],["text","'#ff8000'"]]}],"o":0,"e":"call"},{"l":6,"f":[0,{"n":"Color.from_hex","v":[["cls",{"r":"1"}],["text","'#ff8000'"],["r","255"]]}],"o":0},{"l":7,"f":[0,{"n":"Color.from_hex","v":[["cls",{"r":"1"}],["text","'#ff8000'"],["r","255"],["g","128"]]}],"o":0},{"l":8,"f":[0,{"n":"Color.from_hex","v":[["cls",{"r":"1"}],["text","'#ff8000'"],["r","255"],["g","128"],["b","0"]]}],"o":0},{"l":1,"f":[0,{"n":"Color.from_hex","v":[["cls",{"r":"1"}],["text","'#ff8000'"],["r","255"],["g","128"],["b","0"]],"l":9},{"n":"Color.__init__","v":[["self",{"r":"2"}],["r","255"],["g","128"],["b","0"]]}],"o":0,"e":"call","h":{"2":{"t":"Color","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Color","k":[["r","255"],["g","128"],["b","0"]]}}},{"l":9,"f":[0,{"n":"Color.from_hex","v":[["cls",{"r":"1"}],["text","'#ff8000'"],["r","255"],["g","128"],["b","0"]]}],"o":0,"e":"return","rv":{"r":"2"}},{"l":10,"f":[{"n":"main","v":[["Color",{"r":"1"}],["c",{"r":"2"}]]}],"o":0}],"out":""},"1a0sylw5l":{"steps":[{"l":0,"f":[{"n":"main","v":[["Room",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Room"}}},{"l":7,"f":[{"n":"main","v":[["Room",{"r":"1"}],["r",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Room","k":[]}}},{"l":5,"f":[{"n":"main","v":[["Room",{"r":"1"}],["r",{"r":"2"}]],"l":8},{"n":"Room.temp","v":[["self",{"r":"2"}],["value","20"]]}],"o":0,"e":"call"},{"l":6,"o":0,"e":"return","h":{"2":{"t":"Room","k":[["_temp","20"]]}}},{"l":8,"f":[{"n":"main","v":[["Room",{"r":"1"}],["r",{"r":"2"}]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Room",{"r":"1"}],["r",{"r":"2"}]],"l":9},{"n":"Room.temp","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":3,"o":0,"e":"return","rv":"20"},{"l":9,"f":[{"n":"main","v":[["Room",{"r":"1"}],["r",{"r":"2"}],["a","20"]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["Room",{"r":"1"}],["r",{"r":"2"}],["a","20"]],"l":10},{"n":"Room.temp","v":[["self",{"r":"2"}],["value","-500"]]}],"o":0,"e":"call"},{"l":6,"o":0,"e":"return","h":{"2":{"t":"Room","k":[["_temp","-273"]]}}},{"l":10,"f":[{"n":"main","v":[["Room",{"r":"1"}],["r",{"r":"2"}],["a","20"]]}],"o":0}],"out":""},"1mt0l279h":{"steps":[{"l":0,"f":[{"n":"main","v":[["Amp",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Amp"}}},{"l":1,"f":[{"n":"main","v":[["Amp",{"r":"1"}]],"l":12},{"n":"Amp.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Amp","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Amp","k":[["_volume","5"]]}}},{"l":12,"f":[{"n":"main","v":[["Amp",{"r":"1"}],["amp",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Amp",{"r":"1"}],["amp",{"r":"2"}]],"l":13},{"n":"Amp.louder","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":6,"f":[0,{"n":"Amp.louder","v":[["self",{"r":"2"}]],"l":4},{"n":"Amp.volume","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":7,"o":0,"e":"return","rv":"5"},{"l":10,"f":[0,0,{"n":"Amp.volume","v":[["self",{"r":"2"}],["n","8"]]}],"o":0,"e":"call"},{"l":11,"o":0,"e":"return","h":{"2":{"t":"Amp","k":[["_volume","8"]]}}},{"l":4,"f":[0,{"n":"Amp.louder","v":[["self",{"r":"2"}]]}],"o":0,"e":"return"},{"l":13,"f":[{"n":"main","v":[["Amp",{"r":"1"}],["amp",{"r":"2"}]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["Amp",{"r":"1"}],["amp",{"r":"2"}]],"l":14},{"n":"Amp.volume","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":7,"o":0,"e":"return","rv":"8"},{"l":14,"f":[{"n":"main","v":[["Amp",{"r":"1"}],["amp",{"r":"2"}],["a","8"]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Amp",{"r":"1"}],["amp",{"r":"2"}],["a","8"]],"l":15},{"n":"Amp.louder","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":6,"f":[0,{"n":"Amp.louder","v":[["self",{"r":"2"}]],"l":4},{"n":"Amp.volume","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":7,"o":0,"e":"return","rv":"8"},{"l":10,"f":[0,0,{"n":"Amp.volume","v":[["self",{"r":"2"}],["n","11"]]}],"o":0,"e":"call"},{"l":11,"o":0,"e":"return","h":{"2":{"t":"Amp","k":[["_volume","10"]]}}},{"l":4,"f":[0,{"n":"Amp.louder","v":[["self",{"r":"2"}]]}],"o":0,"e":"return"},{"l":15,"f":[{"n":"main","v":[["Amp",{"r":"1"}],["amp",{"r":"2"}],["a","8"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["Amp",{"r":"1"}],["amp",{"r":"2"}],["a","8"]],"l":16},{"n":"Amp.volume","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":7,"o":0,"e":"return","rv":"10"},{"l":16,"f":[{"n":"main","v":[["Amp",{"r":"1"}],["amp",{"r":"2"}],["a","8"],["b","10"]]}],"o":0},{"l":10,"f":[{"n":"main","v":[["Amp",{"r":"1"}],["amp",{"r":"2"}],["a","8"],["b","10"]],"l":17},{"n":"Amp.volume","v":[["self",{"r":"2"}],["n","-4"]]}],"o":0,"e":"call"},{"l":11,"o":0,"e":"return","h":{"2":{"t":"Amp","k":[["_volume","0"]]}}},{"l":17,"f":[{"n":"main","v":[["Amp",{"r":"1"}],["amp",{"r":"2"}],["a","8"],["b","10"]]}],"o":0}],"out":""},"cw4ivr4j":{"steps":[{"l":0,"f":[{"n":"main","v":[["Box",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Box"}}},{"l":4,"f":[{"n":"main","v":[["Box",{"r":"1"}]],"l":6},{"n":"Box.square","v":[["cls",{"r":"1"}],["side","3"]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"Box.square","v":[["cls",{"r":"1"}],["side","3"]],"l":5},{"n":"Box.__init__","v":[["self",{"r":"2"}],["w","3"],["h","3"]]}],"o":0,"e":"call","h":{"2":{"t":"Box","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Box","k":[["w","3"],["h","3"]]}}},{"l":5,"f":[0,{"n":"Box.square","v":[["cls",{"r":"1"}],["side","3"]]}],"o":0,"e":"return","rv":{"r":"2"}},{"l":6,"f":[{"n":"main","v":[["Box",{"r":"1"}],["b",{"r":"2"}]]}],"o":0}],"out":""},"dyfq2a8v":{"steps":[{"l":0,"f":[{"n":"main","v":[["Person",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Person"}}},{"l":1,"f":[{"n":"main","v":[["Person",{"r":"1"}]],"l":12},{"n":"Person.__init__","v":[["self",{"r":"2"}],["first","'Lou'"],["last","'Reed'"]]}],"o":0,"e":"call","h":{"2":{"t":"Person","k":[]}}},{"l":2,"o":0,"h":{"2":{"t":"Person","k":[["first","'Lou'"]]}}},{"l":3,"o":0,"e":"return","h":{"2":{"t":"Person","k":[["first","'Lou'"],["last","'Reed'"]]}}},{"l":12,"f":[{"n":"main","v":[["Person",{"r":"1"}],["p",{"r":"2"}]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["Person",{"r":"1"}],["p",{"r":"2"}]],"l":13},{"n":"Person.name","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":7,"o":0,"e":"return","rv":"'Lou Reed'"},{"l":13,"f":[{"n":"main","v":[["Person",{"r":"1"}],["p",{"r":"2"}],["old","'Lou Reed'"]]}],"o":0},{"l":14,"o":0,"h":{"2":{"t":"Person","k":[["first","'Lou'"],["last","'Moss'"]]}}}],"out":""},"px5bjac5":{"steps":[{"l":0,"f":[{"n":"main","v":[["Booking",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Booking"}}},{"l":1,"f":[{"n":"main","v":[["Booking",{"r":"1"}]],"l":14},{"n":"Booking.__init__","v":[["self",{"r":"2"}],["start","10"],["nights","3"]]}],"o":0,"e":"call","h":{"2":{"t":"Booking","k":[]}}},{"l":2,"o":0,"h":{"2":{"t":"Booking","k":[["start","10"]]}}},{"l":3,"o":0,"e":"return","h":{"2":{"t":"Booking","k":[["start","10"],["nights","3"]]}}},{"l":14,"f":[{"n":"main","v":[["Booking",{"r":"1"}],["b",{"r":"2"}]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["Booking",{"r":"1"}],["b",{"r":"2"}]],"l":15},{"n":"Booking.end","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":7,"o":0,"e":"return","rv":"13"},{"l":15,"f":[{"n":"main","v":[["Booking",{"r":"1"}],["b",{"r":"2"}],["first","13"]]}],"o":0},{"l":10,"f":[{"n":"main","v":[["Booking",{"r":"1"}],["b",{"r":"2"}],["first","13"]],"l":16},{"n":"Booking.end","v":[["self",{"r":"2"}],["day","17"]]}],"o":0,"e":"call"},{"l":11,"o":0,"b":0},{"l":13,"o":0,"e":"return","h":{"2":{"t":"Booking","k":[["start","10"],["nights","7"]]}}},{"l":16,"f":[{"n":"main","v":[["Booking",{"r":"1"}],["b",{"r":"2"}],["first","13"]]}],"o":0},{"l":17,"o":0},{"l":10,"f":[{"n":"main","v":[["Booking",{"r":"1"}],["b",{"r":"2"}],["first","13"]],"l":18},{"n":"Booking.end","v":[["self",{"r":"2"}],["day","10"]]}],"o":0,"e":"call"},{"l":11,"o":0,"b":1},{"l":12,"o":0,"e":"exc","err":"ValueError: 10"},{"l":18,"f":[{"n":"main","v":[["Booking",{"r":"1"}],["b",{"r":"2"}],["first","13"]]}],"o":0,"e":"exc","err":"ValueError: 10"},{"l":19,"o":0,"e":"catch","err":"ValueError: 10"},{"l":20,"f":[{"n":"main","v":[["Booking",{"r":"1"}],["b",{"r":"2"}],["first","'13, no'"]]}],"o":0}],"out":""},"tihkgl4f":{"steps":[{"l":0,"f":[{"n":"main","v":[["Temp",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Temp"}}},{"l":1,"f":[{"n":"main","v":[["Temp",{"r":"1"}]],"l":6},{"n":"Temp.__init__","v":[["self",{"r":"2"}],["c","20"]]}],"o":0,"e":"call","h":{"2":{"t":"Temp","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Temp","k":[["c","20"]]}}},{"l":6,"f":[{"n":"main","v":[["Temp",{"r":"1"}],["t",{"r":"2"}]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["Temp",{"r":"1"}],["t",{"r":"2"}]],"l":7},{"n":"Temp.f","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"return","rv":"68.0"},{"l":7,"f":[{"n":"main","v":[["Temp",{"r":"1"}],["t",{"r":"2"}],["before","68.0"]]}],"o":0},{"l":8,"o":0,"h":{"2":{"t":"Temp","k":[["c","100"]]}}}],"out":""},"uh9bmd9q":{"steps":[{"l":0,"f":[{"n":"main","v":[["Log",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Log"}}},{"l":1,"f":[{"n":"main","v":[["Log",{"r":"1"}]],"l":10},{"n":"Log.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Log","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Log","k":[["_lines",{"r":"3"}]]},"3":{"t":"list","i":[]}}},{"l":10,"f":[{"n":"main","v":[["Log",{"r":"1"}],["log",{"r":"2"}]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["Log",{"r":"1"}],["log",{"r":"2"}]],"l":11},{"n":"Log.add","v":[["self",{"r":"2"}],["text","'start'"]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"return","h":{"3":{"t":"list","i":["'start'"]}}},{"l":11,"f":[{"n":"main","v":[["Log",{"r":"1"}],["log",{"r":"2"}]]}],"o":0},{"l":12,"o":0},{"l":8,"f":[{"n":"main","v":[["Log",{"r":"1"}],["log",{"r":"2"}]],"l":13},{"n":"Log.lines","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":9,"o":0,"e":"return","rv":{"r":"4"},"h":{"4":{"t":"list","i":["'start'"]}}},{"l":13,"f":[{"n":"main","v":[["Log",{"r":"1"}],["log",{"r":"2"}]]}],"o":0},{"l":16,"o":0},{"l":17,"o":0,"e":"exc","err":"AttributeError: property 'lines' of 'Log' object has no setter"},{"l":18,"o":0,"e":"catch","err":"AttributeError: property 'lines' of 'Log' object has no setter"},{"l":4,"f":[{"n":"main","v":[["Log",{"r":"1"}],["log",{"r":"2"}]],"l":19},{"n":"Log.add","v":[["self",{"r":"2"}],["text","'safe'"]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"return","h":{"3":{"t":"list","i":["'start'","'safe'"]}}},{"l":19,"f":[{"n":"main","v":[["Log",{"r":"1"}],["log",{"r":"2"}]]}],"o":0}],"out":""}}`);export{s as default,a as traces};
