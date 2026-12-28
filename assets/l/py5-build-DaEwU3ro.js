import{F as e,G as n}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const o=e("py5-build","The Vending Machine","console","P5.5",`from dataclasses import dataclass
`,[n("One Slot","A machine has slots with things to buy. Write the dataclass `Slot` with `name`, `price` and `count`. `count` is 0 if you don’t say anything. Add the method `is_empty()`.",`@dataclass
class Slot:
    name: str
    price: int
    count: int = 0

    def is_empty(self):
        return self.count == 0`,"The dataclass writes `__init__`, `__repr__` and `__eq__` for you. You can still add your own methods.","Three lines with `name: type`. The last one has a default value.",{tests:{'Slot("nuts", 3)':"Slot(name='nuts', price=3, count=0)",'Slot("nuts", 3).is_empty()':"True",'Slot("gum", 1, 5).is_empty()':"False"},keys:["@dataclass","class","Slot:","name: str","price: int","count: int","= 0","def","is_empty(self):","return","self.count","== 0"]}),n("The Machine","Write the class `Machine`. It has a dict `slots` (empty at the start) and `credit` (0 at the start). `fill(name, price, count)` puts a new `Slot` into the dict, with the name as the key. If the thing is there already, only add to its `count`.",`class Machine:
    def __init__(self):
        self.slots = {}
        self.credit = 0

    def fill(self, name, price, count):
        if name in self.slots:
            self.slots[name].count += count
        else:
            self.slots[name] = Slot(name, price, count)`,"The machine **has** slots, and it isn’t a slot. So you store the objects inside, and you don’t inherit from `Slot`.","`self.slots` is a dict: the key is the name, the value is a `Slot` object.",{then:`m = Machine()
m.fill("nuts", 3, 2)
m.fill("nuts", 3, 5)
m.fill("gum", 1, 1)`,tests:{'m.slots["nuts"]':"Slot(name='nuts', price=3, count=7)","len(m.slots)":"2","m.credit":"0","Machine().slots":"{}"},keys:["class","Machine:","def","__init__(self):","self.slots","{}","self.credit","fill(self, name, price, count):","if","in",".count","+= count","else:","Slot(name, price, count)"]}),n("Coins","Add the method `insert(coin)`. Coins of 1, 2 and 5 are added to `credit`. For everything else, raise a `ValueError`. Write it at the end of the class.",`    def insert(self, coin):
        if coin not in (1, 2, 5):
            raise ValueError(f"not a coin: {coin}")
        self.credit += coin`,"Nobody has to change `credit` from outside. All money comes in through this one method, and it checks every coin.","It is a method, so it is indented like `fill`, and it starts with `self`.",{into:!0,then:`m = Machine()
m.insert(5)
m.insert(2)
try:
    m.insert(3)
    bad = "taken"
except ValueError:
    bad = "refused"`,tests:{"m.credit":"7",bad:"'refused'"},keys:["def","insert(self, coin):","if","coin","not in","(1, 2, 5):","raise","ValueError(","self.credit","+= coin"]}),n("Buy Something",'Add the method `buy(name)`. It takes one piece out of the slot, takes the price off the credit, and returns the `name`. Raise a `ValueError` with `"no such thing"`, `"sold out"` or `"not enough money"` if it isn’t possible. Then nothing changes.',`    def buy(self, name):
        slot = self.slots.get(name)
        if slot is None:
            raise ValueError("no such thing")
        if slot.is_empty():
            raise ValueError("sold out")
        if self.credit < slot.price:
            raise ValueError("not enough money")
        slot.count -= 1
        self.credit -= slot.price
        return name`,"First all the checks, then all the changes. So a purchase happens completely or not at all.","Get the slot with `self.slots.get(name)`. Check three things first. Only then change `count` and `credit`.",{into:!0,then:`m = Machine()
m.fill("nuts", 3, 1)
m.fill("soup", 9, 1)
m.insert(5)
def no(x):
    try: m.buy(x)
    except ValueError as e:
        return str(e)
seen = [no("soup"), no("cat"),
        m.buy("nuts"), no("nuts")]`,tests:{seen:"['not enough money', 'no such thing', 'nuts', 'sold out']","m.credit":"2",'m.slots["nuts"].count, m.slots["soup"].count':"(0, 1)"},keys:["def","buy(self, name):","slot","self.slots.get(name)","if","is None:","not in","slot.is_empty():","self.credit","< slot.price:","raise ValueError(",'"no such thing"','"sold out"','"not enough money"',"slot.count","-= 1","-=","return name"]}),n("The Display","Add `__str__(self)`, so that `print(machine)` shows everything. One line for each slot, like `nuts: 3 coins`, or `gum: sold out` if it is empty. The last line is `Credit: 2`.",`    def __str__(self):
        lines = []
        for s in self.slots.values():
            if s.is_empty():
                lines.append(f"{s.name}: sold out")
            else:
                lines.append(
                    f"{s.name}: {s.price} coins")
        lines.append(f"Credit: {self.credit}")
        return "\\n".join(lines)`,"`__str__` must **return** a text. `print` calls it for you.",'Collect the lines in a list. At the end, use `"\\n".join(lines)`.',{into:!0,then:`m = Machine()
m.fill("nuts", 3, 1)
m.fill("gum", 1, 0)
m.insert(2)
print(m)`,out:`nuts: 3 coins
gum: sold out
Credit: 2`,keys:["def","__str__(self):","lines","[]","for","s","in","self.slots.values():","if","s.is_empty():","else:","lines.append(",'f"{s.name}: sold out"','f"{s.name}: {s.price} coins"','f"Credit: {self.credit}"',"return",'"\\n".join(lines)']}),n("Every Third Is Free","Write the class `Bonus(Machine)`. It works like a `Machine`, but at every **third** purchase, the customer gets the price back as credit. Don’t copy the code of `buy`: call it with `super()`.",`class Bonus(Machine):
    def __init__(self):
        super().__init__()
        self.sold = 0

    def buy(self, name):
        super().buy(name)
        self.sold += 1
        if self.sold % 3 == 0:
            self.credit += self.slots[name].price
        return name`,"If `super().buy(name)` raises an error, the lines below it don’t run. So a purchase that failed isn’t counted.","You need your own `__init__` for the counter, and it calls `super().__init__()` first.",{then:`m = Bonus()
m.fill("nuts", 3, 9)
for _ in range(4):
    m.insert(5)
left = []
for _ in range(3):
    m.buy("nuts")
    left.append(m.credit)
plain = Machine()`,tests:{left:"[17, 14, 14]",'m.buy("nuts"), m.credit':"('nuts', 11)",'hasattr(plain, "sold")':"False"},need:[{re:"super\\(\\)\\s*\\.\\s*buy",say:"Use the old method: `super().buy(name)`."}],keys:["class","Bonus(Machine):","def","__init__(self):","super().__init__()","self.sold","buy(self, name):","super().buy(name)","+= 1","if","% 3 == 0:","self.credit","self.slots[name].price","return name"]}),n("Switch It On","Write `run(machine)`. In a loop, print the machine and ask `> `. A number is a coin, `bye` ends the loop, and everything else is the name of a thing to buy. After a purchase, print `Here you are: nuts`. If there is a `ValueError`, print its message.",`def run(machine):
    while True:
        print(machine)
        text = input("> ")
        if text == "bye":
            return
        try:
            if text.isdigit():
                machine.insert(int(text))
            else:
                print("Here you are:", machine.buy(text))
        except ValueError as e:
            print(e)`,"`run` works with every machine, also with a `Bonus` machine. It never looks inside: it uses only the methods.","`text.isdigit()` tells you whether it is a coin. One `try` around both cases is enough.",{play:`m = Bonus()
m.fill("nuts", 3, 2)
m.fill("gum", 1, 5)
m.fill("duck", 7, 1)
run(m)`,then:`m = Machine()
m.fill("nuts", 3, 1)
run(m)`,typed:["nuts","4","5","nuts","bye"],out:`nuts: 3 coins
Credit: 0
> nuts
not enough money
nuts: 3 coins
Credit: 0
> 4
not a coin: 4
nuts: 3 coins
Credit: 0
> 5
nuts: 3 coins
Credit: 5
> nuts
Here you are: nuts
nuts: sold out
Credit: 2
> bye`,keys:["def","run(machine):","while","True:","print(machine)","text",'input("> ")',"if",'== "bye":',"return","try:","text.isdigit():","machine.insert(int(text))","else:","machine.buy(text)",'print("Here you are:",',"except","ValueError as e:","print(e)"]})]),s=JSON.parse(`{"1060cbnw5":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Slot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Slot","k":[["count","0"]]}}},{"l":11,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Machine"}}},{"l":12,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}]],"l":38},{"n":"Machine.__init__","v":[["self",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"Machine","k":[]}}},{"l":13,"o":0,"h":{"3":{"t":"Machine","k":[["slots",{"r":"4"}]]},"4":{"t":"dict","k":[]}}},{"l":14,"o":0,"e":"return","h":{"3":{"t":"Machine","k":[["slots",{"r":"4"}],["credit","0"]]}}},{"l":38,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":16,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]],"l":39},{"n":"Machine.fill","v":[["self",{"r":"3"}],["name","'nuts'"],["price","3"],["count","1"]]}],"o":0,"e":"call"},{"l":17,"o":0,"b":0},{"l":20,"o":0,"e":"return","h":{"4":{"t":"dict","k":[["'nuts'",{"r":"5"}]]},"5":{"t":"Slot","k":[["name","'nuts'"],["price","3"],["count","1"]]}}},{"l":39,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":16,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]],"l":40},{"n":"Machine.fill","v":[["self",{"r":"3"}],["name","'soup'"],["price","9"],["count","1"]]}],"o":0,"e":"call"},{"l":17,"o":0,"b":0},{"l":20,"o":0,"e":"return","h":{"4":{"t":"dict","k":[["'nuts'",{"r":"5"}],["'soup'",{"r":"6"}]]},"6":{"t":"Slot","k":[["name","'soup'"],["price","9"],["count","1"]]}}},{"l":40,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":22,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]],"l":41},{"n":"Machine.insert","v":[["self",{"r":"3"}],["coin","5"]]}],"o":0,"e":"call"},{"l":23,"o":0,"b":0},{"l":25,"o":0,"e":"return","h":{"3":{"t":"Machine","k":[["slots",{"r":"4"}],["credit","5"]]}}},{"l":41,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":42,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}],["no",{"r":"7"}]]}],"o":0,"h":{"7":{"t":"function","s":"no"}}},{"l":42,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}],["no",{"r":"7"}]],"l":46},{"n":"no","v":[["x","'soup'"]]}],"o":0,"e":"call"},{"l":27,"f":[0,{"n":"no","v":[["x","'soup'"]],"l":43},{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'soup'"]]}],"o":0,"e":"call"},{"l":28,"f":[0,0,{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'soup'"],["slot",{"r":"6"}]]}],"o":0},{"l":29,"o":0,"b":0},{"l":8,"f":[0,0,{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'soup'"],["slot",{"r":"6"}]],"l":31},{"n":"Slot.is_empty","v":[["self",{"r":"6"}]]}],"o":0,"e":"call"},{"l":9,"o":0,"e":"return","rv":"False"},{"l":31,"f":[0,0,{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'soup'"],["slot",{"r":"6"}]]}],"o":0,"b":0},{"l":33,"o":0,"b":1},{"l":34,"o":0,"e":"exc","err":"ValueError: not enough money"},{"l":43,"f":[0,{"n":"no","v":[["x","'soup'"]]}],"o":0,"e":"exc","err":"ValueError: not enough money"},{"l":44,"f":[0,{"n":"no","v":[["x","'soup'"],["e",{"r":"8"}]]}],"o":0,"e":"catch","err":"ValueError: not enough money","h":{"8":{"t":"ValueError","s":"not enough money"}}},{"l":45,"f":[0,{"n":"no","v":[["x","'soup'"]]}],"o":0,"e":"return","rv":"'not enough money'"},{"l":42,"f":[0,{"n":"no","v":[["x","'cat'"]]}],"o":0,"e":"call"},{"l":27,"f":[0,{"n":"no","v":[["x","'cat'"]],"l":43},{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'cat'"]]}],"o":0,"e":"call"},{"l":28,"f":[0,0,{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'cat'"],["slot","None"]]}],"o":0},{"l":29,"o":0,"b":1},{"l":30,"o":0,"e":"exc","err":"ValueError: no such thing"},{"l":43,"f":[0,{"n":"no","v":[["x","'cat'"]]}],"o":0,"e":"exc","err":"ValueError: no such thing"},{"l":44,"f":[0,{"n":"no","v":[["x","'cat'"],["e",{"r":"9"}]]}],"o":0,"e":"catch","err":"ValueError: no such thing","h":{"9":{"t":"ValueError","s":"no such thing"}}},{"l":45,"f":[0,{"n":"no","v":[["x","'cat'"]]}],"o":0,"e":"return","rv":"'no such thing'"},{"l":27,"f":[0,{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'nuts'"]]}],"o":0,"e":"call"},{"l":28,"f":[0,{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'nuts'"],["slot",{"r":"5"}]]}],"o":0},{"l":29,"o":0,"b":0},{"l":8,"f":[0,{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'nuts'"],["slot",{"r":"5"}]],"l":31},{"n":"Slot.is_empty","v":[["self",{"r":"5"}]]}],"o":0,"e":"call"},{"l":9,"o":0,"e":"return","rv":"False"},{"l":31,"f":[0,{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'nuts'"],["slot",{"r":"5"}]]}],"o":0,"b":0},{"l":33,"o":0,"b":0},{"l":35,"o":0,"h":{"5":{"t":"Slot","k":[["name","'nuts'"],["price","3"],["count","0"]]}}},{"l":36,"o":0,"h":{"3":{"t":"Machine","k":[["slots",{"r":"4"}],["credit","2"]]}}},{"l":37,"o":0,"e":"return","rv":"'nuts'"},{"l":42,"f":[0,{"n":"no","v":[["x","'nuts'"]]}],"o":0,"e":"call"},{"l":27,"f":[0,{"n":"no","v":[["x","'nuts'"]],"l":43},{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'nuts'"]]}],"o":0,"e":"call"},{"l":28,"f":[0,0,{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'nuts'"],["slot",{"r":"5"}]]}],"o":0},{"l":29,"o":0,"b":0},{"l":8,"f":[0,0,{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'nuts'"],["slot",{"r":"5"}]],"l":31},{"n":"Slot.is_empty","v":[["self",{"r":"5"}]]}],"o":0,"e":"call"},{"l":9,"o":0,"e":"return","rv":"True"},{"l":31,"f":[0,0,{"n":"Machine.buy","v":[["self",{"r":"3"}],["name","'nuts'"],["slot",{"r":"5"}]]}],"o":0,"b":1},{"l":32,"o":0,"e":"exc","err":"ValueError: sold out"},{"l":43,"f":[0,{"n":"no","v":[["x","'nuts'"]]}],"o":0,"e":"exc","err":"ValueError: sold out"},{"l":44,"f":[0,{"n":"no","v":[["x","'nuts'"],["e",{"r":"10"}]]}],"o":0,"e":"catch","err":"ValueError: sold out","h":{"10":{"t":"ValueError","s":"sold out"}}},{"l":45,"f":[0,{"n":"no","v":[["x","'nuts'"]]}],"o":0,"e":"return","rv":"'sold out'"},{"l":46,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}],["no",{"r":"7"}],["seen",{"r":"11"}]]}],"o":0,"h":{"11":{"t":"list","i":["'not enough money'","'no such thing'","'nuts'","'sold out'"]}}}],"out":""},"1yoca44h":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Slot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Slot","k":[["count","0"]]}}}],"out":""},"cij1ohja":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Slot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Slot","k":[["count","0"]]}}},{"l":11,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Machine"}}},{"l":12,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}]],"l":26},{"n":"Machine.__init__","v":[["self",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"Machine","k":[]}}},{"l":13,"o":0,"h":{"3":{"t":"Machine","k":[["slots",{"r":"4"}]]},"4":{"t":"dict","k":[]}}},{"l":14,"o":0,"e":"return","h":{"3":{"t":"Machine","k":[["slots",{"r":"4"}],["credit","0"]]}}},{"l":26,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":22,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]],"l":27},{"n":"Machine.insert","v":[["self",{"r":"3"}],["coin","5"]]}],"o":0,"e":"call"},{"l":23,"o":0,"b":0},{"l":25,"o":0,"e":"return","h":{"3":{"t":"Machine","k":[["slots",{"r":"4"}],["credit","5"]]}}},{"l":27,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":22,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]],"l":28},{"n":"Machine.insert","v":[["self",{"r":"3"}],["coin","2"]]}],"o":0,"e":"call"},{"l":23,"o":0,"b":0},{"l":25,"o":0,"e":"return","h":{"3":{"t":"Machine","k":[["slots",{"r":"4"}],["credit","7"]]}}},{"l":28,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":29,"o":0},{"l":22,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]],"l":30},{"n":"Machine.insert","v":[["self",{"r":"3"}],["coin","3"]]}],"o":0,"e":"call"},{"l":23,"o":0,"b":1},{"l":24,"o":0,"e":"exc","err":"ValueError: not a coin: 3"},{"l":30,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0,"e":"exc","err":"ValueError: not a coin: 3"},{"l":32,"o":0,"e":"catch","err":"ValueError: not a coin: 3"},{"l":33,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}],["bad","'refused'"]]}],"o":0}],"out":""},"j7mlkme7":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Slot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Slot","k":[["count","0"]]}}},{"l":11,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Machine"}}},{"l":12,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}]],"l":21},{"n":"Machine.__init__","v":[["self",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"Machine","k":[]}}},{"l":13,"o":0,"h":{"3":{"t":"Machine","k":[["slots",{"r":"4"}]]},"4":{"t":"dict","k":[]}}},{"l":14,"o":0,"e":"return","h":{"3":{"t":"Machine","k":[["slots",{"r":"4"}],["credit","0"]]}}},{"l":21,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":16,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]],"l":22},{"n":"Machine.fill","v":[["self",{"r":"3"}],["name","'nuts'"],["price","3"],["count","2"]]}],"o":0,"e":"call"},{"l":17,"o":0,"b":0},{"l":20,"o":0,"e":"return","h":{"4":{"t":"dict","k":[["'nuts'",{"r":"5"}]]},"5":{"t":"Slot","k":[["name","'nuts'"],["price","3"],["count","2"]]}}},{"l":22,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":16,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]],"l":23},{"n":"Machine.fill","v":[["self",{"r":"3"}],["name","'nuts'"],["price","3"],["count","5"]]}],"o":0,"e":"call"},{"l":17,"o":0,"b":1},{"l":18,"o":0,"e":"return","h":{"5":{"t":"Slot","k":[["name","'nuts'"],["price","3"],["count","7"]]}}},{"l":23,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":16,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]],"l":24},{"n":"Machine.fill","v":[["self",{"r":"3"}],["name","'gum'"],["price","1"],["count","1"]]}],"o":0,"e":"call"},{"l":17,"o":0,"b":0},{"l":20,"o":0,"e":"return","h":{"4":{"t":"dict","k":[["'nuts'",{"r":"5"}],["'gum'",{"r":"6"}]]},"6":{"t":"Slot","k":[["name","'gum'"],["price","1"],["count","1"]]}}},{"l":24,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0}],"out":""},"wif3e911r":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Slot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Slot","k":[["count","0"]]}}},{"l":11,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Machine"}}},{"l":12,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}]],"l":49},{"n":"Machine.__init__","v":[["self",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"Machine","k":[]}}},{"l":13,"o":0,"h":{"3":{"t":"Machine","k":[["slots",{"r":"4"}]]},"4":{"t":"dict","k":[]}}},{"l":14,"o":0,"e":"return","h":{"3":{"t":"Machine","k":[["slots",{"r":"4"}],["credit","0"]]}}},{"l":49,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":16,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]],"l":50},{"n":"Machine.fill","v":[["self",{"r":"3"}],["name","'nuts'"],["price","3"],["count","1"]]}],"o":0,"e":"call"},{"l":17,"o":0,"b":0},{"l":20,"o":0,"e":"return","h":{"4":{"t":"dict","k":[["'nuts'",{"r":"5"}]]},"5":{"t":"Slot","k":[["name","'nuts'"],["price","3"],["count","1"]]}}},{"l":50,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":16,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]],"l":51},{"n":"Machine.fill","v":[["self",{"r":"3"}],["name","'gum'"],["price","1"],["count","0"]]}],"o":0,"e":"call"},{"l":17,"o":0,"b":0},{"l":20,"o":0,"e":"return","h":{"4":{"t":"dict","k":[["'nuts'",{"r":"5"}],["'gum'",{"r":"6"}]]},"6":{"t":"Slot","k":[["name","'gum'"],["price","1"],["count","0"]]}}},{"l":51,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":22,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]],"l":52},{"n":"Machine.insert","v":[["self",{"r":"3"}],["coin","2"]]}],"o":0,"e":"call"},{"l":23,"o":0,"b":0},{"l":25,"o":0,"e":"return","h":{"3":{"t":"Machine","k":[["slots",{"r":"4"}],["credit","2"]]}}},{"l":52,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":0},{"l":39,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]],"l":53},{"n":"Machine.__str__","v":[["self",{"r":"3"}]]}],"o":0,"e":"call"},{"l":40,"f":[0,{"n":"Machine.__str__","v":[["self",{"r":"3"}],["lines",{"r":"7"}]]}],"o":0,"h":{"7":{"t":"list","i":[]}}},{"l":41,"f":[0,{"n":"Machine.__str__","v":[["self",{"r":"3"}],["lines",{"r":"7"}],["s",{"r":"5"}]]}],"o":0,"t":[41,1],"b":1},{"l":8,"f":[0,{"n":"Machine.__str__","v":[["self",{"r":"3"}],["lines",{"r":"7"}],["s",{"r":"5"}]],"l":42},{"n":"Slot.is_empty","v":[["self",{"r":"5"}]]}],"o":0,"e":"call"},{"l":9,"o":0,"e":"return","rv":"False"},{"l":42,"f":[0,{"n":"Machine.__str__","v":[["self",{"r":"3"}],["lines",{"r":"7"}],["s",{"r":"5"}]]}],"o":0,"t":[41,1],"b":0},{"l":45,"o":0,"t":[41,1],"h":{"7":{"t":"list","i":["'nuts: 3 coins'"]}}},{"l":41,"f":[0,{"n":"Machine.__str__","v":[["self",{"r":"3"}],["lines",{"r":"7"}],["s",{"r":"6"}]]}],"o":0,"t":[41,2],"b":1},{"l":8,"f":[0,{"n":"Machine.__str__","v":[["self",{"r":"3"}],["lines",{"r":"7"}],["s",{"r":"6"}]],"l":42},{"n":"Slot.is_empty","v":[["self",{"r":"6"}]]}],"o":0,"e":"call"},{"l":9,"o":0,"e":"return","rv":"True"},{"l":42,"f":[0,{"n":"Machine.__str__","v":[["self",{"r":"3"}],["lines",{"r":"7"}],["s",{"r":"6"}]]}],"o":0,"t":[41,2],"b":1},{"l":43,"o":0,"t":[41,2],"h":{"7":{"t":"list","i":["'nuts: 3 coins'","'gum: sold out'"]}}},{"l":41,"o":0,"b":0},{"l":47,"o":0,"h":{"7":{"t":"list","i":["'nuts: 3 coins'","'gum: sold out'","'Credit: 2'"]}}},{"l":48,"o":0,"e":"return","rv":"'nuts: 3 coins\\\\ngum: sold out\\\\nCredi…'"},{"l":53,"f":[{"n":"main","v":[["Slot",{"r":"1"}],["Machine",{"r":"2"}],["m",{"r":"3"}]]}],"o":38}],"out":"nuts: 3 coins\\ngum: sold out\\nCredit: 2\\n"}}`);export{o as default,s as traces};
