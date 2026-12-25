import{l as r,t,v as e,a as s,w as l,x as o,y as i,z as a}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const n={sure:!0},p=r("pe-u6-check","Unit 6 Test","Classes, self, shared values, properties, and older friends.","P5.1 P5.2",[t("py5.1-methods-change py5.1-init","A program counts sheep. What does this print?","205","The object starts with 200. Then it goes down by 3 and up by 8: 205.","",{v:e(`class Island:
    def __init__(self, sheep):
        self.sheep = sheep
    def change(self, n):
        self.sheep += n
isle = Island(200)
isle.change(-3)
isle.change(8)
print(isle.sheep)`,{out:"205"}),...n}),s("py5.1-class-attr py5.1-methods-change","Two bands collect points. What does this print?",["`1 2 0`",["`3 3 3`","x"],["`1 2 3`","x"],["`0 0 0`","x"]],"The first time, `self.pts += 1` reads the 0 from the class, but it **stores** the result on the object. So each band counts for itself, and the class still has 0.","",{v:e(`class Band:
    pts = 0
    def win(self):
        self.pts += 1
a, b = Band(), Band()
a.win()
b.win()
b.win()
print(a.pts, b.pts, Band.pts)`,{out:"1 2 0"}),grid:!0,...n}),l("py5.1-self","The program should print how many messages there are. Which line is wrong?",`class Chat:
    def __init__(self):
        self.msgs = ["hi", "ok"]
    def size():
        return len(self.msgs)
chat = Chat()
print(chat.size())`,4,"    def size(self):","Python passes `chat` as the first argument. So `size` needs the parameter `self`.","",{err:"TypeError: Chat.size() takes 0 positional arguments but 1 was given",out:"2",...n}),o("py5.1-repr py5.1-attributes","Make the list print the player’s name in capitals.",`class Player:
    def __init__(self, name):
        ⟦self.name⟧ = name
    def ⟦__repr__⟧(self):
        return ⟦self.name.upper()⟧
print([Player("Ines")])`,["__str__","name","print(self.name)"],"Inside a list, Python uses `__repr__`. The name must be stored on `self`, so that the method can read it later.","",{out:"[INES]",...n}),s("py5.2-setter py4.2-raise","What happens in the last line?",["It raises a `ValueError`",["It sets `power` to 50","x"],["It makes a second attribute","x"],["Nothing at all","x"]],"`bot.power = 50` looks like a normal attribute, but it runs the setter. This setter always raises an error.","",{v:e(`class Bot:
    @property
    def power(self):
        return 100
    @power.setter
    def power(self, new):
        raise ValueError("no")
bot = Bot()
bot.power = 50`,{err:"ValueError: no"}),...n}),i("py5.1-init py5.1-self","Build a chat that counts its messages. Then send one message.",`class Chat:
    def __init__(self):
        self.count = 0
    def send(self):
        self.count += 1
chat = Chat()
chat.send()
print(chat.count)`,"`__init__` sets the count to 0, and every `send` adds 1. The object keeps the number.","",{out:"1",accept:[`class Chat:
    def send(self):
        self.count += 1
    def __init__(self):
        self.count = 0
chat = Chat()
chat.send()
print(chat.count)`],...n}),s("py2.1-copy py2.1-is-equal","One question from an earlier unit: a copy of a list. What does this print?",["`True False`",["`True True`","x"],["`False False`","x"],["`False True`","x"]],"`copy()` makes a second list. `==` compares the content, which is equal. `is` asks whether it is the same list, and it isn’t.","",{v:e(`songs = ["Rain", "Home"]
own = songs.copy()
print(own == songs, own is songs)`,{out:"True False"}),grid:!0,...n}),t("py1.5-while","Another earlier topic: a van takes three boxes per trip. What does this print?","4","`boxes` goes 10, 7, 4, 1. One box is left, so there is a fourth trip. Then `boxes` is -2 and the loop ends.","",{v:e(`boxes = 10
trips = 0
while boxes > 0:
    boxes -= 3
    trips += 1
print(trips)`,{out:"4"}),...n}),a("py5.1-str",'Give `Van` a `__str__` that shows the number of things: `print(Van(["drum", "bass"]))` should print `2 things`.',`class Van:
    def __init__(self, load):
        self.load = load
    def __str__(self):
        n = len(self.load)
        return f"{n} things"`,"`print` calls `__str__`, and `__str__` returns a text.","",{starter:`class Van:
    def __init__(self, load):
        self.load = load
`,tests:{'str(Van(["drum", "bass"]))':"'2 things'","str(Van([]))":"'0 things'"},keys:["def","self","return",'f"'],...n}),a("py5.1-init py5.1-shared-list py5.1-methods-change",'Write a class `Band`. Every new band starts with its own empty list `songs`. `band.add("Rain")` adds a song to it.',`class Band:
    def __init__(self):
        self.songs = []
    def add(self, song):
        self.songs.append(song)`,"`__init__` makes a new list for every band. `add` changes the band in front of the dot.","",{then:`a, b = Band(), Band()
a.add("Rain")
a.add("Intro")`,tests:{"a.songs":"['Rain', 'Intro']","b.songs":"[]"},keys:["class","def","__init__","self",".songs",".append("],...n})],"check"),c=JSON.parse(`{"15dgq4n4m":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":7,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Bot","k":[]}}},{"l":5,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]],"l":8},{"n":"Bot.power","v":[["self",{"r":"2"}],["new","50"]]}],"o":0,"e":"call"},{"l":6,"o":0,"e":"exc","err":"ValueError: no"},{"l":8,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["bot",{"r":"2"}]]}],"o":0,"e":"exc","err":"ValueError: no"}],"out":"","err":"ValueError: no"},"16gx9mj42":{"steps":[{"l":0,"f":[{"n":"main","v":[["Chat",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Chat"}}},{"l":1,"f":[{"n":"main","v":[["Chat",{"r":"1"}]],"l":5},{"n":"Chat.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Chat","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Chat","k":[["count","0"]]}}},{"l":5,"f":[{"n":"main","v":[["Chat",{"r":"1"}],["chat",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Chat",{"r":"1"}],["chat",{"r":"2"}]],"l":6},{"n":"Chat.send","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","h":{"2":{"t":"Chat","k":[["count","1"]]}}},{"l":6,"f":[{"n":"main","v":[["Chat",{"r":"1"}],["chat",{"r":"2"}]]}],"o":0},{"l":7,"o":2}],"out":"1\\n"},"1bhdsqj4n":{"steps":[{"l":0,"f":[{"n":"main","v":[["Band",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Band"}}},{"l":1,"f":[{"n":"main","v":[["Band",{"r":"1"}]],"l":5},{"n":"Band.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Band","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Band","k":[["songs",{"r":"3"}]]},"3":{"t":"list","i":[]}}},{"l":1,"f":[0,{"n":"Band.__init__","v":[["self",{"r":"4"}]]}],"o":0,"e":"call","h":{"4":{"t":"Band","k":[]}}},{"l":2,"o":0,"e":"return","h":{"4":{"t":"Band","k":[["songs",{"r":"5"}]]},"5":{"t":"list","i":[]}}},{"l":5,"f":[{"n":"main","v":[["Band",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"4"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Band",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"4"}]],"l":6},{"n":"Band.add","v":[["self",{"r":"2"}],["song","'Rain'"]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","h":{"3":{"t":"list","i":["'Rain'"]}}},{"l":6,"f":[{"n":"main","v":[["Band",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"4"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Band",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"4"}]],"l":7},{"n":"Band.add","v":[["self",{"r":"2"}],["song","'Intro'"]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","h":{"3":{"t":"list","i":["'Rain'","'Intro'"]}}},{"l":7,"f":[{"n":"main","v":[["Band",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"4"}]]}],"o":0}],"out":""},"1f1jk6c45":{"steps":[{"l":0,"f":[{"n":"main","v":[["Player",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Player"}}},{"l":1,"f":[{"n":"main","v":[["Player",{"r":"1"}]],"l":5},{"n":"Player.__init__","v":[["self",{"r":"2"}],["name","'Ines'"]]}],"o":0,"e":"call","h":{"2":{"t":"Player","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Player","k":[["name","'Ines'"]]}}},{"l":3,"f":[0,{"n":"Player.__repr__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","rv":"'INES'"},{"l":5,"f":[{"n":"main","v":[["Player",{"r":"1"}]]}],"o":7}],"out":"[INES]\\n"},"1gi3qde40":{"steps":[{"l":0,"f":[{"n":"main","v":[["Van",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Van"}}}],"out":""},"1ntm8qj58":{"steps":[{"l":0,"f":[{"n":"main","v":[["Island",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Island"}}},{"l":1,"f":[{"n":"main","v":[["Island",{"r":"1"}]],"l":5},{"n":"Island.__init__","v":[["self",{"r":"2"}],["sheep","200"]]}],"o":0,"e":"call","h":{"2":{"t":"Island","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Island","k":[["sheep","200"]]}}},{"l":5,"f":[{"n":"main","v":[["Island",{"r":"1"}],["isle",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Island",{"r":"1"}],["isle",{"r":"2"}]],"l":6},{"n":"Island.change","v":[["self",{"r":"2"}],["n","-3"]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","h":{"2":{"t":"Island","k":[["sheep","197"]]}}},{"l":6,"f":[{"n":"main","v":[["Island",{"r":"1"}],["isle",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Island",{"r":"1"}],["isle",{"r":"2"}]],"l":7},{"n":"Island.change","v":[["self",{"r":"2"}],["n","8"]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","h":{"2":{"t":"Island","k":[["sheep","205"]]}}},{"l":7,"f":[{"n":"main","v":[["Island",{"r":"1"}],["isle",{"r":"2"}]]}],"o":0},{"l":8,"o":4}],"out":"205\\n"},"1vbt08e28":{"steps":[{"l":0,"f":[{"n":"main","v":[["boxes","10"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["boxes","10"],["trips","0"]]}],"o":0},{"l":2,"o":0,"t":[2,1],"b":1},{"l":3,"f":[{"n":"main","v":[["boxes","7"],["trips","0"]]}],"o":0,"t":[2,1]},{"l":4,"f":[{"n":"main","v":[["boxes","7"],["trips","1"]]}],"o":0,"t":[2,1]},{"l":2,"o":0,"t":[2,2],"b":1},{"l":3,"f":[{"n":"main","v":[["boxes","4"],["trips","1"]]}],"o":0,"t":[2,2]},{"l":4,"f":[{"n":"main","v":[["boxes","4"],["trips","2"]]}],"o":0,"t":[2,2]},{"l":2,"o":0,"t":[2,3],"b":1},{"l":3,"f":[{"n":"main","v":[["boxes","1"],["trips","2"]]}],"o":0,"t":[2,3]},{"l":4,"f":[{"n":"main","v":[["boxes","1"],["trips","3"]]}],"o":0,"t":[2,3]},{"l":2,"o":0,"t":[2,4],"b":1},{"l":3,"f":[{"n":"main","v":[["boxes","-2"],["trips","3"]]}],"o":0,"t":[2,4]},{"l":4,"f":[{"n":"main","v":[["boxes","-2"],["trips","4"]]}],"o":0,"t":[2,4]},{"l":2,"o":0,"b":0},{"l":5,"o":2}],"out":"4\\n"},"1x2emjy25":{"steps":[{"l":0,"f":[{"n":"main","v":[["songs",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'Rain'","'Home'"]}}},{"l":1,"f":[{"n":"main","v":[["songs",{"r":"1"}],["own",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["'Rain'","'Home'"]}}},{"l":2,"o":11}],"out":"True False\\n"},"hy7v9y47":{"steps":[{"l":0,"f":[{"n":"main","v":[["Chat",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Chat"}}},{"l":1,"f":[{"n":"main","v":[["Chat",{"r":"1"}]],"l":5},{"n":"Chat.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Chat","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Chat","k":[["msgs",{"r":"3"}]]},"3":{"t":"list","i":["'hi'","'ok'"]}}},{"l":5,"f":[{"n":"main","v":[["Chat",{"r":"1"}],["chat",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Chat",{"r":"1"}],["chat",{"r":"2"}]],"l":6},{"n":"Chat.size","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","rv":"2"},{"l":6,"f":[{"n":"main","v":[["Chat",{"r":"1"}],["chat",{"r":"2"}]]}],"o":2}],"out":"2\\n"},"p74n4j3w":{"steps":[{"l":0,"f":[{"n":"main","v":[["Band",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Band","k":[["pts","0"]]}}},{"l":4,"f":[{"n":"main","v":[["Band",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]]}],"o":0,"h":{"2":{"t":"Band","k":[]},"3":{"t":"Band","k":[]}}},{"l":2,"f":[{"n":"main","v":[["Band",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]],"l":5},{"n":"Band.win","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":3,"o":0,"e":"return","h":{"2":{"t":"Band","k":[["pts","1"]]}}},{"l":5,"f":[{"n":"main","v":[["Band",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Band",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]],"l":6},{"n":"Band.win","v":[["self",{"r":"3"}]]}],"o":0,"e":"call"},{"l":3,"o":0,"e":"return","h":{"3":{"t":"Band","k":[["pts","1"]]}}},{"l":6,"f":[{"n":"main","v":[["Band",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Band",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]],"l":7},{"n":"Band.win","v":[["self",{"r":"3"}]]}],"o":0,"e":"call"},{"l":3,"o":0,"e":"return","h":{"3":{"t":"Band","k":[["pts","2"]]}}},{"l":7,"f":[{"n":"main","v":[["Band",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]]}],"o":0},{"l":8,"o":6}],"out":"1 2 0\\n"},"um3wtm43":{"steps":[{"l":0,"f":[{"n":"main","v":[["Chat",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Chat"}}},{"l":1,"f":[{"n":"main","v":[["Chat",{"r":"1"}]],"l":5},{"n":"Chat.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Chat","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Chat","k":[["msgs",{"r":"3"}]]},"3":{"t":"list","i":["'hi'","'ok'"]}}},{"l":5,"f":[{"n":"main","v":[["Chat",{"r":"1"}],["chat",{"r":"2"}]]}],"o":0},{"l":6,"o":0,"e":"exc","err":"TypeError: Chat.size() takes 0 positional arguments but 1 was given"}],"out":"","err":"TypeError: Chat.size() takes 0 positional arguments but 1 was given"}}`);export{p as default,c as traces};
