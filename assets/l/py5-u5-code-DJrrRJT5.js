import{J as s,K as t,M as e}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const o=s("py5-u5-code","Modern Classes","P5.5",[t("Book Card","books",1,"Write the dataclass `Book` with `title` (a text), `year` (a whole number) and `lent`, which is `False` if you don’t say anything.",`@dataclass
class Book:
    title: str
    year: int
    lent: bool = False`,"Three lines, and you get `__init__`, `__repr__` and `__eq__`. The field with a default comes last.","One field per line: `name: type`. Which one has a default?",{given:"from dataclasses import dataclass",tests:{'Book("Fog", 1998)':"Book(title='Fog', year=1998, lent=False)",'Book("Tea", 2004, True).lent':"True",'Book("Owl", 1) == Book("Owl", 1)':"True"},keys:["@dataclass","class","Book:","title","year","lent",": str",": int",": bool","= False"]}),t("Places as Keys","signpost",1,"Write the dataclass `Spot` with `x` and `y`. It must never change, so that you can use it as a key in a dict.",`@dataclass(frozen=True)
class Spot:
    x: int
    y: int`,"A frozen dataclass has a hash, because its values can never change.","Which option of `@dataclass` forbids changes?",{given:"from dataclasses import dataclass",then:`seen = {Spot(1, 2): "bench"}
try:
    Spot(1, 2).x = 5
    ok = "changed"
except AttributeError:
    ok = "frozen"`,tests:{"seen[Spot(1, 2)]":"'bench'",ok:"'frozen'"},keys:["@dataclass(","frozen=True","class","Spot:","x: int","y: int"]}),e("A List for All",1,"Python refuses this dataclass: `mutable default <class 'list'> … use default_factory`. Every trip should start with its own empty list.",`@dataclass
class Trip:
    town: str
    stops: list = []`,`@dataclass
class Trip:
    town: str
    stops: list = field(default_factory=list)`,"A default value would be shared by all trips. `default_factory=list` calls `list()` for each new object.","The error message already tells you the name. You write it inside `field(…)`.",{given:`from dataclasses import dataclass
from dataclasses import field`,then:`a, b = Trip("Rome"), Trip("Oslo")
a.stops.append("Pisa")`,tests:{"a.stops, b.stops":"(['Pisa'], [])"}}),t("Order with a Total","waiter",2,"Write the dataclass `Order`: `table` (a number) and `prices`, an own empty list for every order. The property `total` gives the sum of the prices.",`@dataclass
class Order:
    table: int
    prices: list = field(
        default_factory=list)

    @property
    def total(self):
        return sum(self.prices)`,"`default_factory=list` makes a new list for every order. A dataclass is a normal class, so you can add methods and properties.","With `prices: list = []`, you get an error. `field(…)` needs the function that makes a list.",{given:`from dataclasses import dataclass
from dataclasses import field`,then:`a, b = Order(4), Order(7)
a.prices.append(9)
a.prices.append(3)`,tests:{"(a.total, b.total)":"(12, 0)",b:"Order(table=7, prices=[])"},keys:["@dataclass","class","Order:","table: int","prices: list","field(","default_factory=list","@property","def","total(self):","return","sum("]}),t("Traffic Light","signpost",2,"Write the enum `Light` with `RED`, `GREEN` and `YELLOW`. Then write `after(light)`: after red comes green, after green comes yellow, after yellow comes red.",`class Light(Enum):
    RED = 1
    GREEN = 2
    YELLOW = 3

def after(light):
    if light is Light.RED:
        return Light.GREEN
    if light is Light.GREEN:
        return Light.YELLOW
    return Light.RED`,"The function gives back a member, not a text. A dict with the three pairs or `Light(light.value % 3 + 1)` is also right.","Compare with `is Light.RED`. Return a member of the enum.",{given:"from enum import Enum",tests:{"after(Light.RED).name":"'GREEN'","after(after(Light.RED)).name":"'YELLOW'","after(Light.YELLOW) is Light.RED":"True","len(Light)":"3"},keys:["class","Light(Enum):","RED","GREEN","YELLOW","def","after(light):","if","is","Light.","return"]}),t("Only Good Data","shield",2,"Write the dataclass `Player` with `name` and `level`, default 1. When a player is made, remove spaces around the name. An empty name or a level below 1 raises a `ValueError`.",`@dataclass
class Player:
    name: str
    level: int = 1

    def __post_init__(self):
        self.name = self.name.strip()
        if not self.name or self.level < 1:
            raise ValueError("bad player")`,"`__post_init__` runs after the values are stored. Clean first, then test, so that a name of only spaces is also refused.","Which method runs after the generated `__init__`? Clean the name first, then test.",{given:`from dataclasses import dataclass
def error(f, *args):
    try:
        return f(*args)
    except Exception as e:
        return type(e).__name__`,tests:{'Player("  Lou ")':"Player(name='Lou', level=1)",'error(Player, "   ")':"'ValueError'",'error(Player, "Mo", 0)':"'ValueError'"},keys:["@dataclass","class","Player:","name: str","level: int","= 1","def","__post_init__(self):",".strip()","if","not","or","< 1","raise","ValueError("]}),t("Most Urgent First","hourglass",2,"Write the dataclass `Job` with `urgent` (a number, 1 is the most urgent) and `text`. `min(jobs)` must give the most urgent job, and for equal numbers the alphabet decides.",`@dataclass(order=True)
class Job:
    urgent: int
    text: str`,"`order=True` compares the fields from top to bottom. So the most important field must come first.","One option gives you `<`. Which field must come first?",{given:"from dataclasses import dataclass",then:`jobs = [Job(2, "mop"), Job(1, "tea"),
        Job(1, "rest")]`,tests:{"min(jobs).text":"'rest'","[j.text for j in sorted(jobs)]":"['rest', 'tea', 'mop']"},keys:["@dataclass(","order=True","class","Job:","urgent: int","text: str"]}),e("Compared with Text",2,"`is_red(Light.RED)` should be `True`, but it is `False`.",`def is_red(light):
    return light == "red"`,`def is_red(light):
    return light is Light.RED`,'A member of an enum is an own object, not its value. `light.value == "red"` works, too, but then a typing mistake in the text stays hidden.',"Compare with `Light.RED`.",{given:`from enum import Enum
class Light(Enum):
    RED = "red"
    GREEN = "green"`,tests:{"is_red(Light.RED), is_red(Light.GREEN)":"(True, False)"}}),t("Time Travel","stopwatch",3,"A game state is frozen. Write `move(state, dx)`: it returns a **new** state with a new `x`, one turn more, and the old state in `before`. Write `back(state)`: it returns the state before, or the same one at the start.",`def move(state, dx):
    return replace(state,
                   x=state.x + dx,
                   turn=state.turn + 1,
                   before=state)

def back(state):
    if state.before is None:
        return state
    return state.before`,"Nothing is ever changed, so every old state is still there. That is why frozen objects make “undo” so easy.","`replace(state, …)` makes a copy with some new values. The old state itself goes into `before`.",{given:`from dataclasses import dataclass
from dataclasses import replace
@dataclass(frozen=True)
class State:
    x: int = 0
    turn: int = 0
    before: object = None`,then:`s = State()
s1 = move(s, 3)
s2 = move(s1, -1)`,tests:{"(s2.x, s2.turn)":"(2, 2)","back(s2) is s1":"True","back(s) is s":"True","s.x":"0"},keys:["def","move(state, dx):","back(state):","return","replace(","state.x","state.turn","before=state","if","is None"]}),t("Till with Commands","till",3,"Write `run(orders)`. It starts at 0 and returns the total. `Add(price, n)` adds `price * n`. `Off(percent)` lowers the total so far by this percentage, with `//`. `Clear()` sets it to 0. Use `match`.",`def run(orders):
    total = 0
    for order in orders:
        match order:
            case Add(price, n):
                total += price * n
            case Off(percent):
                off = total * percent // 100
                total -= off
            case Clear():
                total = 0
    return total`,"Every kind of command is a small class, and `match` takes it apart. `Clear()` needs its brackets, or it would fit everything.","Write one `case` for each class, with names in the brackets. `Clear` needs brackets too.",{given:`from dataclasses import dataclass
@dataclass
class Add:
    price: int
    n: int = 1
@dataclass
class Off: percent: int
@dataclass
class Clear: pass`,tests:{"run([Add(10, 3), Off(50), Add(5)])":"20","run([Add(9), Clear(), Add(2)])":"2","run([])":"0"},keys:["def","run(orders):","total","for","in","match","case","Add(price, n):","Off(percent):","Clear():","+=","-=","//","return"]})]),i=JSON.parse(`{"1h4bxhs4f":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Job",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Job"}}},{"l":5,"f":[{"n":"main","v":[["Job",{"r":"1"}],["jobs",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[{"r":"3"},{"r":"4"},{"r":"5"}]},"3":{"t":"Job","k":[["urgent","2"],["text","'mop'"]]},"4":{"t":"Job","k":[["urgent","1"],["text","'tea'"]]},"5":{"t":"Job","k":[["urgent","1"],["text","'rest'"]]}}}],"out":""},"1htcurd82":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["Order",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Order"}}},{"l":11,"f":[{"n":"main","v":[["Order",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"4"}]]}],"o":0,"h":{"2":{"t":"Order","k":[["table","4"],["prices",{"r":"3"}]]},"3":{"t":"list","i":[]},"4":{"t":"Order","k":[["table","7"],["prices",{"r":"5"}]]},"5":{"t":"list","i":[]}}},{"l":12,"o":0,"h":{"3":{"t":"list","i":["9"]}}},{"l":13,"o":0,"h":{"3":{"t":"list","i":["9","3"]}}}],"out":""},"1n9jx2b5n":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["Trip",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Trip"}}},{"l":6,"f":[{"n":"main","v":[["Trip",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"4"}]]}],"o":0,"h":{"2":{"t":"Trip","k":[["town","'Rome'"],["stops",{"r":"3"}]]},"3":{"t":"list","i":[]},"4":{"t":"Trip","k":[["town","'Oslo'"],["stops",{"r":"5"}]]},"5":{"t":"list","i":[]}}},{"l":7,"o":0,"h":{"3":{"t":"list","i":["'Pisa'"]}}}],"out":""},"1q3e06730":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Book",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Book","k":[["lent","False"]]}}}],"out":""},"8px1ut6g":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Light",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Light","k":[["RED","1"],["GREEN","2"],["YELLOW","3"]]},"2":{"t":"list","i":["'RED'","'GREEN'","'YELLOW'"]},"3":{"t":"dict","k":[["'RED'","Light.RED"],["'GREEN'","Light.GREEN"],["'YELLOW'","Light.YELLOW"]]},"4":{"t":"dict","k":[["1","Light.RED"],["2","Light.GREEN"],["3","Light.YELLOW"]]},"5":{"t":"list","i":["1","2","3"]},"6":{"t":"list","i":[]},"7":{"t":"dict","k":[]}}},{"l":6,"f":[{"n":"main","v":[["Light",{"r":"1"}],["after",{"r":"8"}]]}],"o":0,"h":{"8":{"t":"function","s":"after"}}}],"out":""},"9fi4hx3h":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Light",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Light","k":[["RED","'red'"],["GREEN","'green'"]]},"2":{"t":"list","i":["'RED'","'GREEN'"]},"3":{"t":"dict","k":[["'RED'","Light.RED"],["'GREEN'","Light.GREEN"]]},"4":{"t":"dict","k":[["'red'","Light.RED"],["'green'","Light.GREEN"]]},"5":{"t":"list","i":["'red'","'green'"]},"6":{"t":"list","i":[]},"7":{"t":"dict","k":[]}}},{"l":4,"f":[{"n":"main","v":[["Light",{"r":"1"}],["is_red",{"r":"8"}]]}],"o":0,"h":{"8":{"t":"function","s":"is_red"}}}],"out":""},"dz5a2vcz":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Add",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Add","k":[["n","1"]]}}},{"l":6,"o":0},{"l":6,"o":0},{"l":6,"o":0},{"l":6,"f":[{"n":"main","v":[["Add",{"r":"1"}],["Off",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Off"}}},{"l":8,"o":0},{"l":8,"o":0},{"l":8,"o":0},{"l":8,"f":[{"n":"main","v":[["Add",{"r":"1"}],["Off",{"r":"2"}],["Clear",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"class","s":"Clear"}}},{"l":9,"f":[{"n":"main","v":[["Add",{"r":"1"}],["Off",{"r":"2"}],["Clear",{"r":"3"}],["run",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"run"}}}],"out":""},"hnv93b5q":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Spot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Spot"}}},{"l":5,"f":[{"n":"main","v":[["Spot",{"r":"1"}],["seen",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"dict","k":[[{"r":"3"},"'bench'"]]},"3":{"t":"Spot","k":[["x","1"],["y","2"]]}}},{"l":6,"o":0},{"l":7,"o":0,"e":"exc","err":"dataclasses.FrozenInstanceError: cannot assign to field 'x'"},{"l":9,"o":0,"e":"catch","err":"dataclasses.FrozenInstanceError: cannot assign to field 'x'"},{"l":10,"f":[{"n":"main","v":[["Spot",{"r":"1"}],["seen",{"r":"2"}],["ok","'frozen'"]]}],"o":0}],"out":""},"wggi9a9z":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["error",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"error"}}},{"l":7,"f":[{"n":"main","v":[["error",{"r":"1"}],["Player",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Player","k":[["level","1"]]}}}],"out":""},"xk6zp7cm":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["State",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"State","k":[["x","0"],["turn","0"],["before","None"]]}}},{"l":7,"f":[{"n":"main","v":[["State",{"r":"1"}],["move",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"move"}}},{"l":13,"f":[{"n":"main","v":[["State",{"r":"1"}],["move",{"r":"2"}],["back",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"back"}}},{"l":17,"f":[{"n":"main","v":[["State",{"r":"1"}],["move",{"r":"2"}],["back",{"r":"3"}],["s",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"State","k":[["x","0"],["turn","0"],["before","None"]]}}},{"l":7,"f":[{"n":"main","v":[["State",{"r":"1"}],["move",{"r":"2"}],["back",{"r":"3"}],["s",{"r":"4"}]],"l":18},{"n":"move","v":[["state",{"r":"4"}],["dx","3"]]}],"o":0,"e":"call"},{"l":8,"o":0,"e":"return","rv":{"r":"5"},"h":{"5":{"t":"State","k":[["x","3"],["turn","1"],["before",{"r":"4"}]]}}},{"l":18,"f":[{"n":"main","v":[["State",{"r":"1"}],["move",{"r":"2"}],["back",{"r":"3"}],["s",{"r":"4"}],["s1",{"r":"5"}]]}],"o":0},{"l":7,"f":[{"n":"main","v":[["State",{"r":"1"}],["move",{"r":"2"}],["back",{"r":"3"}],["s",{"r":"4"}],["s1",{"r":"5"}]],"l":19},{"n":"move","v":[["state",{"r":"5"}],["dx","-1"]]}],"o":0,"e":"call"},{"l":8,"o":0,"e":"return","rv":{"r":"6"},"h":{"6":{"t":"State","k":[["x","2"],["turn","2"],["before",{"r":"5"}]]}}},{"l":19,"f":[{"n":"main","v":[["State",{"r":"1"}],["move",{"r":"2"}],["back",{"r":"3"}],["s",{"r":"4"}],["s1",{"r":"5"}],["s2",{"r":"6"}]]}],"o":0}],"out":""}}`);export{o as default,i as traces};
