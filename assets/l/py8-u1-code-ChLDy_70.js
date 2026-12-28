import{J as n,K as e,M as t}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const o=n("py8-u1-code","Type Hints","P8.1",[e("Price Tag","coins",1,"Write `total(price, n)` with type hints: `price` is a decimal number, `n` is a whole number, and the result is a decimal number. It returns the price of all n things.",`def total(price: float, n: int) -> float:
    return price * n`,"A colon and a type after each parameter, an arrow and a type before the last colon.","The types are `float`, `int` and `float`. Where does the arrow go?",{given:"from typing import get_type_hints",tests:{"total(2.5, 4)":"10.0",'get_type_hints(total) == {"price": float, "n": int, "return": float}':"True"},need:[{re:"->",say:"Say with an arrow what the function returns."}],keys:["def","total(","price:","n:","float","int","->","return","*"]}),e("Place in the Queue","users",1,"Write `place(names, who)` with hints. It gets a list of texts and a text. It returns the place of `who`, starting at 1, or `None` if the name isn’t in the list.",`def place(names: list[str],
          who: str) -> int | None:
    if who not in names:
        return None
    return names.index(who) + 1`,"The hint `int | None` reminds everybody who calls the function that there may be no place.","The function returns a number **or** `None`. How do you write “or” in a hint?",{given:"from typing import get_type_hints",tests:{'place(["Lou", "Mo"], "Mo")':"2",'place(["Lou"], "Tom")':"None",'get_type_hints(place)["names"] == list[str]':"True",'get_type_hints(place)["return"] == int | None':"True"},keys:["def","place(","names:","list[str]","who:","str","->","int | None","if","not in","return",".index(","+ 1"]}),t("Make mypy Happy",1,"This program is checked by **real** mypy. (The app loads it the first time, about 7 MB.) The code itself is right, but one hint isn’t true. Press **Run**, read what mypy says, and repair the hint.",`def average(marks: list[int]) -> int:
    return sum(marks) / len(marks)`,`def average(marks: list[int]) -> float:
    return sum(marks) / len(marks)`,"`/` always gives a `float`. So the function returned something else than it promised. mypy found that without running the function.","Which type does `/` give? Compare it with the word after `->`.",{then:`from trinity import check_types
print(check_types())`,tests:{"check_types()":"'no mistakes'","average([2, 3])":"2.5"}}),e("Who Likes What","guitar",2,"Write `fans(likes)` with hints. It gets a dict from a person to a song. It returns a dict from a song to a **list** of persons.",`def fans(likes: dict[str, str]
         ) -> dict[str, list[str]]:
    out: dict[str, list[str]] = {}
    for who, song in likes.items():
        out.setdefault(song, []).append(who)
    return out`,"An empty dict says nothing about its content, so `out` needs its own hint. Otherwise mypy asks for one.","Both hints are dicts. In the second one, the values are lists of texts.",{given:"from typing import get_type_hints",tests:{'fans({"Lou": "Rain", "Mo": "Ash", "Ines": "Rain"})':"{'Rain': ['Lou', 'Ines'], 'Ash': ['Mo']}",'get_type_hints(fans)["likes"] == dict[str, str]':"True",'get_type_hints(fans)["return"] == dict[str, list[str]]':"True"},keys:["def","fans(","likes:","dict[str, str]","->","dict[str, list[str]]","out","{}","for","in",".items()",".setdefault(",".append(","return"]}),e("Up or Down","lift",2,'Only `"up"` and `"down"` are allowed. Make the type `Way` with `Literal`. Write `move(floor, way)` with hints: it returns the next floor. For any other word, raise a `ValueError`, because Python doesn’t check hints.',`Way = Literal["up", "down"]

def move(floor: int, way: Way) -> int:
    if way == "up":
        return floor + 1
    if way == "down":
        return floor - 1
    raise ValueError(way)`,"The hint helps the author, and the `ValueError` helps when the word comes from outside. `type Way = …` is the newer way to write it.",'`Literal["up", "down"]` allows only these two. What happens at the end, if neither fits?',{given:"from typing import Literal, get_type_hints",then:`try:
    move(3, "left")
    odd = "no error"
except ValueError:
    odd = "refused"`,tests:{'move(3, "up")':"4",'move(3, "down")':"2",odd:"'refused'",'"way" in get_type_hints(move)':"True"},need:[{re:"Literal\\s*\\[",say:"Use `Literal` for the two allowed words."}],keys:["Way","Literal[",'"up"','"down"',"def","move(","floor:","way:","int","->","if","==","return","raise","ValueError("]}),e("Pass a Rule","signpost",2,"Write `count(items, rule)` with hints. `items` is anything you can loop over, with texts in it. `rule` is a function that gets a text and returns True or False. The result is how many items fit.",`def count(items: Iterable[str],
          rule: Callable[[str], bool]
          ) -> int:
    return sum(1 for x in items
               if rule(x))`,"With `Iterable`, the function also accepts a set or a generator. `len(items)` wouldn’t work for those.","`Callable[[…], …]`: first the types of the arguments, then the type of the result.",{given:`from typing import get_type_hints
from collections.abc import (
    Callable, Iterable)`,tests:{'count(["a.jpg", "b.md"], lambda n: n.endswith(".md"))':"1",'count((c for c in "aXbY"), str.isupper)':"2",'get_type_hints(count)["items"] == Iterable[str]':"True",'get_type_hints(count)["rule"] == Callable[[str], bool]':"True"},keys:["def","count(","items:","Iterable[str]","rule:","Callable[[str], bool]","->","int","return","sum(","for","in","if","rule(x)"]}),e("Hints for All of It","clipboard",2,"Add type hints to both functions, for every parameter and every result. `prices` is a dict with names and whole numbers. Real mypy checks your hints.",`def total(prices: dict[str, int]) -> int:
    return sum(prices.values())

def show(prices: dict[str, int], unit: str) -> str:
    return f"{total(prices)} {unit}"`,"Now your editor can help you, and mypy finds every wrong call before a user does.","The dict is `dict[str, int]`. What do the two functions return?",{starter:`def total(prices):
    return sum(prices.values())

def show(prices, unit):
    return f"{total(prices)} {unit}"`,then:`from trinity import check_types
print(check_types())`,tests:{"check_types()":"'no mistakes'",'show({"tea": 2, "pen": 1}, "coins")':"'3 coins'",'total.__annotations__["return"]':"<class 'int'>"},keys:["prices:","dict[str, int]","unit:","str","->","int",":"]}),t("None Has No Letters",2,'The type checker says: `Item "None" of "str | None" has no attribute "upper"`. Repair the function: without a nickname, it should return the name.',`def label(name: str, nick: str | None) -> str:
    return nick.upper()`,`def label(name: str, nick: str | None) -> str:
    if nick is None:
        return name
    return nick.upper()`,"The type `str | None` tells you that `None` is possible. The checker wants you to handle it before the program crashes for a user.","First ask `if nick is None`.",{tests:{'label("Mia", "mimi")':"'MIMI'",'label("Mia", None)':"'Mia'"}}),t("The Hint Isn’t True",2,"The function promises a `list[str]`. But for an unknown town it returns `None`, and the program crashes later. Keep the promise.",`def shops(town: str) -> list[str]:
    if town in DATA:
        return DATA[town]`,`def shops(town: str) -> list[str]:
    return DATA.get(town, [])`,"Type hints aren’t checked while the program runs. If a function ends without `return`, it gives `None`. mypy finds this: `Missing return statement`.","What does the function return if the town isn’t in `DATA`?",{given:'DATA = {"Rome": ["Luca", "Gino"]}',tests:{'shops("Rome")':"['Luca', 'Gino']",'shops("Oslo")':"[]"}}),t("What If There Is None?",2,'`find` returns the number or `None`. mypy finds a mistake in `call`. Repair `call`: if there is no number, it returns `"unknown"`.',`def call(name: str) -> str:
    number = find(name)
    return "Calling " + number`,`def call(name: str) -> str:
    number = find(name)
    if number is None:
        return "unknown"
    return "Calling " + number`,"After the `if`, mypy knows that `number` can’t be `None` any more. This is called narrowing.","Handle the case `number is None` first.",{given:`BOOK = {"Mia": "0170"}

def find(name: str) -> str | None:
    return BOOK.get(name)`,then:`from trinity import check_types
print(check_types())`,tests:{"check_types()":"'no mistakes'",'call("Mia")':"'Calling 0170'",'call("Bo")':"'unknown'"}}),e("Anything with a Price","till",3,"Write the Protocol `Priced`: it has one method `price()` that returns an `int`. Then write `cheapest(things)` with hints: it returns the thing with the lowest price. The classes below don’t inherit from anything.",`class Priced(Protocol):
    def price(self) -> int: ...

def cheapest(things: Iterable[Priced]
             ) -> Priced:
    return min(things,
               key=lambda t: t.price())`,"A Protocol describes what the function needs. `Ride` and `Snack` fit because they have the method, not because of a parent class.","A Protocol is a class with `Protocol` in the brackets. The method has `...` as its code.",{given:`from typing import Protocol
from typing import get_type_hints
from collections.abc import Iterable`,then:`class Ride:
    def price(self): return 5
class Snack:
    def price(self): return 3`,tests:{"type(cheapest([Ride(), Snack()])).__name__":"'Snack'",'get_type_hints(cheapest)["things"] == Iterable[Priced]':"True",'get_type_hints(Priced.price)["return"]':"<class 'int'>"},keys:["class","Priced(Protocol):","def","price(self)","->","int","...","cheapest(","things:","Iterable[Priced]","return","min(","key=","lambda t:","t.price()"]}),e("Same Type In and Out","mould",3,"Write the generic function `middle[T](items)`: it gets a list of T and returns a list of T without the first and the last item. Then write `swap[K, V](d)`: it gets a dict from K to V and returns a dict from V to K.",`def middle[T](items: list[T]) -> list[T]:
    return items[1:-1]

def swap[K, V](d: dict[K, V]
               ) -> dict[V, K]:
    return {v: k for k, v in d.items()}`,"The names in the square brackets stand for types. mypy fills them in at every call: for a list of numbers, the result is a list of numbers.","Write the placeholders after the name of the function. The hint of the result uses the same letters.",{then:`names = [p.__name__ for p in
         swap.__type_params__]`,tests:{"middle([4, 5, 6, 7])":"[5, 6]",'middle(["a"])':"[]",'swap({"a": 1, "b": 2})':"{1: 'a', 2: 'b'}",names:"['K', 'V']",'"return" in middle.__annotations__':"True"},keys:["def","middle[T](","swap[K, V](","items:","d:","list[T]","dict[K, V]","dict[V, K]","->","return","[1:-1]","{","}","for","in",".items()"]}),e("A Protocol for mypy","mould",3,"`loudest` must accept every object that has a method `volume()` with a whole number. Write the `Protocol` `Loud`, so that mypy accepts the calls below. `Radio` and `Dog` must not inherit from it.",`class Loud(Protocol):
    def volume(self) -> int: ...`,"mypy compares the methods and their types. Neither `Radio` nor `Dog` knows anything about `Loud`.","A class that inherits from `Protocol`, and one method with `...` as its code.",{given:"from typing import Protocol",then:`def loudest(xs: "list[Loud]") -> int:
    return max(x.volume() for x in xs)
class Radio:
    def volume(self) -> int: return 7
class Dog:
    def volume(self) -> int: return 9
print(loudest([Radio(), Dog()]))
from trinity import check_types
print(check_types())`,tests:{"check_types()":"'no mistakes'","loudest([Dog()])":"9"},need:[{re:"Protocol",say:"Write a `Protocol`."}],keys:["class","Loud(Protocol):","def","volume(self)","-> int:","..."]})]),a=JSON.parse(`{"13q884u33":{"steps":[{"l":0,"f":[{"n":"main","v":[["label",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"label"}}}],"out":""},"1b5cj2e6k":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["count",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"count"}}}],"out":""},"1jeak586a":{"steps":[{"l":0,"f":[{"n":"main","v":[["middle",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"middle"}}},{"l":3,"f":[{"n":"main","v":[["middle",{"r":"1"}],["swap",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"swap"}}},{"l":6,"f":[{"n":"main","v":[["middle",{"r":"1"}],["swap",{"r":"2"}],["names",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":["'K'","'V'"]}}}],"out":""},"1jqj8ch6f":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["fans",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"fans"}}}],"out":""},"1ymego72o":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["total",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"total"}}}],"out":""},"2ullwk4t":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["place",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"place"}}}],"out":""},"okrweo2q":{"steps":[{"l":0,"f":[{"n":"main","v":[["DATA",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'Rome'",{"r":"2"}]]},"2":{"t":"list","i":["'Luca'","'Gino'"]}}},{"l":1,"f":[{"n":"main","v":[["DATA",{"r":"1"}],["shops",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"shops"}}}],"out":""},"pcl04oa7":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"o":0},{"l":3,"f":[{"n":"main","v":[["Priced",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Priced","k":[["_is_protocol","True"]]}}},{"l":6,"f":[{"n":"main","v":[["Priced",{"r":"1"}],["cheapest",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"cheapest"}}},{"l":10,"f":[{"n":"main","v":[["Priced",{"r":"1"}],["cheapest",{"r":"2"}],["Ride",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"class","s":"Ride"}}},{"l":12,"f":[{"n":"main","v":[["Priced",{"r":"1"}],["cheapest",{"r":"2"}],["Ride",{"r":"3"}],["Snack",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"class","s":"Snack"}}}],"out":""},"wsxx1a8p":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Way",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"_LiteralGenericAlias","s":"typing.Literal['up', 'down']"}}},{"l":3,"f":[{"n":"main","v":[["Way",{"r":"1"}],["move",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"move"}}},{"l":9,"o":0},{"l":3,"f":[{"n":"main","v":[["Way",{"r":"1"}],["move",{"r":"2"}]],"l":10},{"n":"move","v":[["floor","3"],["way","'left'"]]}],"o":0,"e":"call"},{"l":4,"o":0,"b":0},{"l":6,"o":0,"b":0},{"l":8,"o":0,"e":"exc","err":"ValueError: left"},{"l":10,"f":[{"n":"main","v":[["Way",{"r":"1"}],["move",{"r":"2"}]]}],"o":0,"e":"exc","err":"ValueError: left"},{"l":12,"o":0,"e":"catch","err":"ValueError: left"},{"l":13,"f":[{"n":"main","v":[["Way",{"r":"1"}],["move",{"r":"2"}],["odd","'refused'"]]}],"o":0}],"out":""}}`);export{o as default,a as traces};
