import{J as n,K as e,M as t}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const l=n("py5-u3-code","Inheritance","P5.3",[e("Night Ticket","ticket",1,"Write `Night`, a child of `Ticket`. Its price is 3 more than the normal price. Get the normal price from the parent.",`class Night(Ticket):
    def price(self):
        return super().price() + 3`,"If the normal price changes one day, the night price changes too.","Use the same method name. `super()` gives you the method of the parent.",{given:`class Ticket:
    def price(self):
        return 4`,tests:{"Night().price()":"7","Ticket().price()":"4","isinstance(Night(), Ticket)":"True"},need:[{re:"super\\(\\)|Ticket\\.price",say:"Get the normal price from the parent, don’t write the 4 again."}],keys:["class","Night(Ticket):","def","price(self):","return","super()",".price()","+ 3"]}),e("Pigeon with a Bag","pigeon",1,'Write `Post`, a child of `Pigeon`. `Post("Gus", 5)` has a `name` and a number of `letters`. The parent already stores the name.',`class Post(Pigeon):
    def __init__(self, name, letters):
        super().__init__(name)
        self.letters = letters`,"Your own `__init__` replaces the parent’s, so you have to call the parent’s yourself.","First let the parent store its part, with `super().__init__(…)`. Then store your own value.",{given:`class Pigeon:
    def __init__(self, name):
        self.name = name
        self.home = "roof"`,tests:{'Post("Gus", 5).name':"'Gus'",'Post("Gus", 5).letters':"5",'Post("Gus", 5).home':"'roof'"},keys:["class","Post(Pigeon):","def","__init__(","self","name","letters","super().__init__(","self.letters"]}),t("The Parent Never Ran",1,'`Dog("Rex", 4)` should have a `name` and an `age`. Python says that there is no attribute `name`.',`class Dog(Animal):
    def __init__(self, name, age):
        self.age = age`,`class Dog(Animal):
    def __init__(self, name, age):
        super().__init__(name)
        self.age = age`,"Your own `__init__` replaces the one of the parent. With `super().__init__(name)`, you call it yourself.","Who sets `name`? And who calls this method?",{given:`class Animal:
    def __init__(self, name):
        self.name = name`,then:'d = Dog("Rex", 4)',tests:{"d.name, d.age":"('Rex', 4)"},need:[{re:"super",say:"Let the parent class set the name, with `super()`."}]}),e("Any Band Will Do","band-drum",2,'Write two classes, `Drum` and `Bass`, with a method `play()` that returns `"bumm"` and `"dum"`. Write `concert(band)`: it calls `play()` on everybody and joins the sounds with a space. It must not test any type.',`class Drum:
    def play(self):
        return "bumm"

class Bass:
    def play(self):
        return "dum"

def concert(band):
    return " ".join(x.play() for x in band)`,"The function works with every object that has a `play`, also with a `Whistle` that somebody else wrote.","The function only calls `play()` on each one. It doesn’t need to know the class.",{then:`class Whistle:
    def play(self):
        return "fiep"`,tests:{"concert([Drum(), Bass(), Drum()])":"'bumm dum bumm'","concert([Whistle()])":"'fiep'","concert([])":"''"},need:[{re:"\\btype\\s*\\(|\\bisinstance\\b",not:!0,say:"It should work without testing the type. Just call the method."}],keys:["class","Drum:","Bass:","def","play(self):","return","concert(band):",'" ".join(',".play()","for","in"]}),e("A Plan for Alarms","doorbell",2,'Write the abstract class `Alarm`: every child must have a method `sound()`. `Alarm` itself has a finished method `ring(n)`, which repeats the sound n times without a space, like `"dingding"`. Then write `Bell`, whose sound is `"ding"`.',`class Alarm(abc.ABC):
    @abc.abstractmethod
    def sound(self): ...

    def ring(self, n):
        return self.sound() * n

class Bell(Alarm):
    def sound(self):
        return "ding"`,"The parent calls `self.sound()`, although it doesn’t know the sound. Every child must bring one, so this is safe.","You need `abc.ABC` as the parent, and one line above the method that every child must have.",{given:"import abc",then:`try:
    Alarm()
    ok = "no error"
except TypeError:
    ok = "abstract"`,tests:{"Bell().ring(2)":"'dingding'",ok:"'abstract'"},keys:["class","Alarm(abc.ABC):","@abc.abstractmethod","def","sound(self): ...","ring(self, n):","self.sound()","Bell(Alarm):","return"]}),e("Robot and Battery","battery",2,'A `Robot` **has** a `Battery`. Write the class `Robot`: every robot makes its own battery in `cell`. `work()` uses 30 of the battery and returns `"done"`. If `use` returns `False`, `work` returns `"empty"`.',`class Robot:
    def __init__(self):
        self.cell = Battery()

    def work(self):
        if self.cell.use(30):
            return "done"
        return "empty"`,"The robot doesn’t calculate with the battery level. It only asks its battery, and the battery decides.","Make the battery in `__init__`. In `work`, call its method and look at the answer.",{given:`class Battery:
    def __init__(self):
        self.left = 80
    def use(self, n):
        if n > self.left:
            return False
        self.left -= n
        return True`,then:`a, b = Robot(), Robot()
days = [a.work() for _ in range(3)]`,tests:{days:"['done', 'done', 'empty']","a.cell.left":"20","b.cell.left":"80"},keys:["class","Robot:","def","__init__(self):","self.cell","Battery()","work(self):","if",".use(30)","return"]}),t("A Method with a Typo",2,'`Duck` should replace the method `sound` of `Bird`. But `Duck().call()` still returns `"Tweet!"`.',`class Duck(Bird):
    def Sound(self):
        return "Quack"`,`class Duck(Bird):
    def sound(self):
        return "Quack"`,"A method replaces another one only if the name is exactly the same. Otherwise you just have one method more, and there is no error.","Compare the names of the two methods letter by letter.",{given:`class Bird:
    def sound(self):
        return "Tweet"
    def call(self):
        return self.sound() + "!"`,tests:{"Duck().call()":"'Quack!'"}}),e("Pay in Two Ways","idcard",3,"`Cash` is already there. Write `Card(limit)` with the same method `pay(n)`: it adds up what was `spent`, but never goes above the limit. Then write `buy(ways, n)`: it returns the first way that can pay, or `None`.",`class Card:
    def __init__(self, limit):
        self.limit = limit
        self.spent = 0

    def pay(self, n):
        if self.spent + n > self.limit:
            return False
        self.spent += n
        return True

def buy(ways, n):
    for way in ways:
        if way.pay(n):
            return way
    return None`,"The two classes have nothing in common but the method `pay`. `buy` doesn’t need to know which one it has.","The method `pay` returns True or False, as in `Cash`. In `buy`, try one way after the other.",{given:`class Cash:
    def __init__(self, money):
        self.money = money
    def pay(self, n):
        if n > self.money:
            return False
        self.money -= n
        return True`,then:`cash, card = Cash(10), Card(50)
ways = [cash, card]
a, b = buy(ways, 8), buy(ways, 30)
c = buy(ways, 25)`,tests:{"(a is cash, b is card, c)":"(True, True, None)","(cash.money, card.spent)":"(2, 30)"},keys:["class","Card:","def","__init__(self, limit):","pay(self, n):","self.limit","self.spent","if","return","True","False","buy(ways, n):","for","in"]}),e("Shout Mixin","speaker",3,"Write the mixin `Loud`. Its `say(text)` calls the `say` of the **next class in the order**, but with the text in capital letters. Then make `LoudBot` from `Loud` and `Bot`. Both `Bot` and `Duck` must work.",`class Loud:
    def say(self, text):
        return super().say(text.upper())

class LoudBot(Loud, Bot):
    pass`,"`Loud` has no parent, but it still uses `super()`. It works because it stands on the left of a class that has a `say`.","The mixin has no parent, but it still calls `super()`. On which side must it stand?",{given:`class Bot:
    def say(self, text):
        return f"Bot: {text}"
class Duck:
    def say(self, text):
        return f"{text}? Quack."`,then:"class LoudDuck(Loud, Duck): pass",tests:{'LoudBot().say("hi")':"'Bot: HI'",'LoudDuck().say("bread")':"'BREAD? Quack.'"},keys:["class","Loud:","def","say(self, text):","return","super()",".say(",".upper()","LoudBot(Loud, Bot):","pass"]})]),o=JSON.parse(`{"10t6zbw3k":{"steps":[{"l":0,"f":[{"n":"main","v":[["Ticket",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Ticket"}}},{"l":3,"f":[{"n":"main","v":[["Ticket",{"r":"1"}],["Night",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Night"}}}],"out":""},"192gd245e":{"steps":[{"l":0,"f":[{"n":"main","v":[["Animal",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Animal"}}},{"l":3,"f":[{"n":"main","v":[["Animal",{"r":"1"}],["Dog",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Dog"}}},{"l":4,"f":[{"n":"main","v":[["Animal",{"r":"1"}],["Dog",{"r":"2"}]],"l":7},{"n":"Dog.__init__","v":[["self",{"r":"3"}],["name","'Rex'"],["age","4"]]}],"o":0,"e":"call","h":{"3":{"t":"Dog","k":[]}}},{"l":1,"f":[0,{"n":"Dog.__init__","v":[["self",{"r":"3"}],["name","'Rex'"],["age","4"]],"l":5},{"n":"Animal.__init__","v":[["self",{"r":"3"}],["name","'Rex'"]]}],"o":0,"e":"call"},{"l":2,"o":0,"e":"return","h":{"3":{"t":"Dog","k":[["name","'Rex'"]]}}},{"l":5,"f":[0,{"n":"Dog.__init__","v":[["self",{"r":"3"}],["name","'Rex'"],["age","4"]]}],"o":0},{"l":6,"o":0,"e":"return","h":{"3":{"t":"Dog","k":[["name","'Rex'"],["age","4"]]}}},{"l":7,"f":[{"n":"main","v":[["Animal",{"r":"1"}],["Dog",{"r":"2"}],["d",{"r":"3"}]]}],"o":0}],"out":""},"1fjj8277n":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Alarm",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Alarm"}}},{"l":8,"f":[{"n":"main","v":[["Alarm",{"r":"1"}],["Bell",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Bell"}}},{"l":11,"o":0},{"l":12,"o":0,"e":"exc","err":"TypeError: Can't instantiate abstract class Alarm without an implementation for abstract method 'sound'"},{"l":14,"o":0,"e":"catch","err":"TypeError: Can't instantiate abstract class Alarm without an implementation for abstract method 'sound'"},{"l":15,"f":[{"n":"main","v":[["Alarm",{"r":"1"}],["Bell",{"r":"2"}],["ok","'abstract'"]]}],"o":0}],"out":""},"1j58gqn4r":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bird",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bird"}}},{"l":5,"f":[{"n":"main","v":[["Bird",{"r":"1"}],["Duck",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Duck"}}}],"out":""},"1obqz6lh7":{"steps":[{"l":0,"f":[{"n":"main","v":[["Cash",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Cash"}}},{"l":8,"f":[{"n":"main","v":[["Cash",{"r":"1"}],["Card",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Card"}}},{"l":19,"f":[{"n":"main","v":[["Cash",{"r":"1"}],["Card",{"r":"2"}],["buy",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"buy"}}},{"l":1,"f":[{"n":"main","v":[["Cash",{"r":"1"}],["Card",{"r":"2"}],["buy",{"r":"3"}]],"l":24},{"n":"Cash.__init__","v":[["self",{"r":"4"}],["money","10"]]}],"o":0,"e":"call","h":{"4":{"t":"Cash","k":[]}}},{"l":2,"o":0,"e":"return","h":{"4":{"t":"Cash","k":[["money","10"]]}}},{"l":9,"f":[0,{"n":"Card.__init__","v":[["self",{"r":"5"}],["limit","50"]]}],"o":0,"e":"call","h":{"5":{"t":"Card","k":[]}}},{"l":10,"o":0,"h":{"5":{"t":"Card","k":[["limit","50"]]}}},{"l":11,"o":0,"e":"return","h":{"5":{"t":"Card","k":[["limit","50"],["spent","0"]]}}},{"l":24,"f":[{"n":"main","v":[["Cash",{"r":"1"}],["Card",{"r":"2"}],["buy",{"r":"3"}],["cash",{"r":"4"}],["card",{"r":"5"}]]}],"o":0},{"l":25,"f":[{"n":"main","v":[["Cash",{"r":"1"}],["Card",{"r":"2"}],["buy",{"r":"3"}],["cash",{"r":"4"}],["card",{"r":"5"}],["ways",{"r":"6"}]]}],"o":0,"h":{"6":{"t":"list","i":[{"r":"4"},{"r":"5"}]}}},{"l":19,"f":[{"n":"main","v":[["Cash",{"r":"1"}],["Card",{"r":"2"}],["buy",{"r":"3"}],["cash",{"r":"4"}],["card",{"r":"5"}],["ways",{"r":"6"}]],"l":26},{"n":"buy","v":[["ways",{"r":"6"}],["n","8"]]}],"o":0,"e":"call"},{"l":20,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","8"],["way",{"r":"4"}]]}],"o":0,"t":[20,1],"b":1},{"l":3,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","8"],["way",{"r":"4"}]],"l":21},{"n":"Cash.pay","v":[["self",{"r":"4"}],["n","8"]]}],"o":0,"e":"call"},{"l":4,"o":0,"b":0},{"l":6,"o":0,"h":{"4":{"t":"Cash","k":[["money","2"]]}}},{"l":7,"o":0,"e":"return","rv":"True"},{"l":21,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","8"],["way",{"r":"4"}]]}],"o":0,"t":[20,1],"b":1},{"l":22,"o":0,"t":[20,1],"e":"return","rv":{"r":"4"}},{"l":19,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","30"]]}],"o":0,"e":"call"},{"l":20,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","30"],["way",{"r":"4"}]]}],"o":0,"t":[20,1],"b":1},{"l":3,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","30"],["way",{"r":"4"}]],"l":21},{"n":"Cash.pay","v":[["self",{"r":"4"}],["n","30"]]}],"o":0,"e":"call"},{"l":4,"o":0,"b":1},{"l":5,"o":0,"e":"return","rv":"False"},{"l":21,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","30"],["way",{"r":"4"}]]}],"o":0,"t":[20,1],"b":0},{"l":20,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","30"],["way",{"r":"5"}]]}],"o":0,"t":[20,2],"b":1},{"l":13,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","30"],["way",{"r":"5"}]],"l":21},{"n":"Card.pay","v":[["self",{"r":"5"}],["n","30"]]}],"o":0,"e":"call"},{"l":14,"o":0,"b":0},{"l":16,"o":0,"h":{"5":{"t":"Card","k":[["limit","50"],["spent","30"]]}}},{"l":17,"o":0,"e":"return","rv":"True"},{"l":21,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","30"],["way",{"r":"5"}]]}],"o":0,"t":[20,2],"b":1},{"l":22,"o":0,"t":[20,2],"e":"return","rv":{"r":"5"}},{"l":26,"f":[{"n":"main","v":[["Cash",{"r":"1"}],["Card",{"r":"2"}],["buy",{"r":"3"}],["cash",{"r":"4"}],["card",{"r":"5"}],["ways",{"r":"6"}],["a",{"r":"4"}],["b",{"r":"5"}]]}],"o":0},{"l":19,"f":[{"n":"main","v":[["Cash",{"r":"1"}],["Card",{"r":"2"}],["buy",{"r":"3"}],["cash",{"r":"4"}],["card",{"r":"5"}],["ways",{"r":"6"}],["a",{"r":"4"}],["b",{"r":"5"}]],"l":27},{"n":"buy","v":[["ways",{"r":"6"}],["n","25"]]}],"o":0,"e":"call"},{"l":20,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","25"],["way",{"r":"4"}]]}],"o":0,"t":[20,1],"b":1},{"l":3,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","25"],["way",{"r":"4"}]],"l":21},{"n":"Cash.pay","v":[["self",{"r":"4"}],["n","25"]]}],"o":0,"e":"call"},{"l":4,"o":0,"b":1},{"l":5,"o":0,"e":"return","rv":"False"},{"l":21,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","25"],["way",{"r":"4"}]]}],"o":0,"t":[20,1],"b":0},{"l":20,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","25"],["way",{"r":"5"}]]}],"o":0,"t":[20,2],"b":1},{"l":13,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","25"],["way",{"r":"5"}]],"l":21},{"n":"Card.pay","v":[["self",{"r":"5"}],["n","25"]]}],"o":0,"e":"call"},{"l":14,"o":0,"b":1},{"l":15,"o":0,"e":"return","rv":"False"},{"l":21,"f":[0,{"n":"buy","v":[["ways",{"r":"6"}],["n","25"],["way",{"r":"5"}]]}],"o":0,"t":[20,2],"b":0},{"l":20,"o":0,"b":0},{"l":23,"o":0,"e":"return","rv":"None"},{"l":27,"f":[{"n":"main","v":[["Cash",{"r":"1"}],["Card",{"r":"2"}],["buy",{"r":"3"}],["cash",{"r":"4"}],["card",{"r":"5"}],["ways",{"r":"6"}],["a",{"r":"4"}],["b",{"r":"5"}],["c","None"]]}],"o":0}],"out":""},"1pbgf3p6c":{"steps":[{"l":0,"f":[{"n":"main","v":[["Drum",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Drum"}}},{"l":4,"f":[{"n":"main","v":[["Drum",{"r":"1"}],["Bass",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Bass"}}},{"l":8,"f":[{"n":"main","v":[["Drum",{"r":"1"}],["Bass",{"r":"2"}],["concert",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"concert"}}},{"l":10,"f":[{"n":"main","v":[["Drum",{"r":"1"}],["Bass",{"r":"2"}],["concert",{"r":"3"}],["Whistle",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"class","s":"Whistle"}}}],"out":""},"2x4niw7u":{"steps":[{"l":0,"f":[{"n":"main","v":[["Bot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Bot"}}},{"l":3,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Duck",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Duck"}}},{"l":6,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Duck",{"r":"2"}],["Loud",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"class","s":"Loud"}}},{"l":10,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Duck",{"r":"2"}],["Loud",{"r":"3"}],["LoudBot",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"class","s":"LoudBot"}}},{"l":12,"f":[{"n":"main","v":[["Bot",{"r":"1"}],["Duck",{"r":"2"}],["Loud",{"r":"3"}],["LoudBot",{"r":"4"}],["LoudDuck",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"class","s":"LoudDuck"}}}],"out":""},"88bs0h60":{"steps":[{"l":0,"f":[{"n":"main","v":[["Pigeon",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Pigeon"}}},{"l":4,"f":[{"n":"main","v":[["Pigeon",{"r":"1"}],["Post",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Post"}}}],"out":""},"es36nzb8":{"steps":[{"l":0,"f":[{"n":"main","v":[["Battery",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Battery"}}},{"l":8,"f":[{"n":"main","v":[["Battery",{"r":"1"}],["Robot",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Robot"}}},{"l":9,"f":[{"n":"main","v":[["Battery",{"r":"1"}],["Robot",{"r":"2"}]],"l":16},{"n":"Robot.__init__","v":[["self",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"Robot","k":[]}}},{"l":1,"f":[0,{"n":"Robot.__init__","v":[["self",{"r":"3"}]],"l":10},{"n":"Battery.__init__","v":[["self",{"r":"4"}]]}],"o":0,"e":"call","h":{"4":{"t":"Battery","k":[]}}},{"l":2,"o":0,"e":"return","h":{"4":{"t":"Battery","k":[["left","80"]]}}},{"l":10,"f":[0,{"n":"Robot.__init__","v":[["self",{"r":"3"}]]}],"o":0,"e":"return","h":{"3":{"t":"Robot","k":[["cell",{"r":"4"}]]}}},{"l":9,"f":[0,{"n":"Robot.__init__","v":[["self",{"r":"5"}]]}],"o":0,"e":"call","h":{"5":{"t":"Robot","k":[]}}},{"l":1,"f":[0,{"n":"Robot.__init__","v":[["self",{"r":"5"}]],"l":10},{"n":"Battery.__init__","v":[["self",{"r":"6"}]]}],"o":0,"e":"call","h":{"6":{"t":"Battery","k":[]}}},{"l":2,"o":0,"e":"return","h":{"6":{"t":"Battery","k":[["left","80"]]}}},{"l":10,"f":[0,{"n":"Robot.__init__","v":[["self",{"r":"5"}]]}],"o":0,"e":"return","h":{"5":{"t":"Robot","k":[["cell",{"r":"6"}]]}}},{"l":16,"f":[{"n":"main","v":[["Battery",{"r":"1"}],["Robot",{"r":"2"}],["a",{"r":"3"}],["b",{"r":"5"}]]}],"o":0},{"l":12,"f":[{"n":"main","v":[["_","0"]],"l":17},{"n":"Robot.work","v":[["self",{"r":"3"}]]}],"o":0,"e":"call"},{"l":3,"f":[0,{"n":"Robot.work","v":[["self",{"r":"3"}]],"l":13},{"n":"Battery.use","v":[["self",{"r":"4"}],["n","30"]]}],"o":0,"e":"call"},{"l":4,"o":0,"b":0},{"l":6,"o":0,"h":{"4":{"t":"Battery","k":[["left","50"]]}}},{"l":7,"o":0,"e":"return","rv":"True"},{"l":13,"f":[0,{"n":"Robot.work","v":[["self",{"r":"3"}]]}],"o":0,"b":1},{"l":14,"o":0,"e":"return","rv":"'done'"},{"l":12,"f":[{"n":"main","v":[["_","1"]],"l":17},0],"o":0,"e":"call"},{"l":3,"f":[0,{"n":"Robot.work","v":[["self",{"r":"3"}]],"l":13},{"n":"Battery.use","v":[["self",{"r":"4"}],["n","30"]]}],"o":0,"e":"call"},{"l":4,"o":0,"b":0},{"l":6,"o":0,"h":{"4":{"t":"Battery","k":[["left","20"]]}}},{"l":7,"o":0,"e":"return","rv":"True"},{"l":13,"f":[0,{"n":"Robot.work","v":[["self",{"r":"3"}]]}],"o":0,"b":1},{"l":14,"o":0,"e":"return","rv":"'done'"},{"l":12,"f":[{"n":"main","v":[["_","2"]],"l":17},0],"o":0,"e":"call"},{"l":3,"f":[0,{"n":"Robot.work","v":[["self",{"r":"3"}]],"l":13},{"n":"Battery.use","v":[["self",{"r":"4"}],["n","30"]]}],"o":0,"e":"call"},{"l":4,"o":0,"b":1},{"l":5,"o":0,"e":"return","rv":"False"},{"l":13,"f":[0,{"n":"Robot.work","v":[["self",{"r":"3"}]]}],"o":0,"b":0},{"l":15,"o":0,"e":"return","rv":"'empty'"},{"l":17,"f":[{"n":"main","v":[["Battery",{"r":"1"}],["Robot",{"r":"2"}],["a",{"r":"3"}],["b",{"r":"5"}],["days",{"r":"7"}]]}],"o":0,"h":{"7":{"t":"list","i":["'done'","'done'","'empty'"]}}}],"out":""}}`);export{l as default,o as traces};
