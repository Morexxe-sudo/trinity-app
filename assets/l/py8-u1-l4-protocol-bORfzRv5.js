import{l as s,a as t,v as e,c as n,x as a,s as l,E as i,t as h,w as c,z as o,d as u}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const m=s("py8-u1-l4-protocol","Hints for Duck Typing","Protocol, generics with [T], and Self.","P8.1",[t("","`Attic` has a method `put`, like the class `Bin`, but it doesn’t inherit from it. The hint is `to: Bin`. What happens?",["The program runs, but the type checker finds a problem",["The program crashes, and the type checker finds a problem","Python only needs a method `put`, and there is one."],["The program runs, and the type checker finds no problem","The hint names one class, and `Attic` isn’t a child of it."]],'The object has the right method, so Python can run it. But the hint wants a `Bin`: `expected "Bin"`. So the hint is too strict here.',"Python runs the code. The type checker reads the hint. Do both say the same?",{v:e(`class Attic:
    def put(self, name):
        print("attic:", name)

def clear(to: Bin) -> None:
    to.put("old.txt")

clear(Attic())`,{lang:"pyx"})}),n("py8.1-protocol","A ==Protocol== doesn’t name a class. It lists the methods that you need, with `...` as their code. Now `Attic` fits, without inheriting anything.",e(`
from typing import Protocol

class Place(Protocol):
    def put(self,
            name: str) -> None:
        ...

def clear(to: Place) -> None:
    to.put("old.txt")`,{caption:"mypy says: `Success: no issues found in 1 source file`"}),"It has put, so it fits."),a("py8.1-protocol","Write a new class that fits `Place`.",`
class Shredder:
    def ⟦put⟧(self, ⟦name⟧):
        print("Zzzt:", name)

def clear(to):
    to.put("old.txt")

clear(Shredder())`,["place","shred","to"],"The method must have the right name and one argument. The name of the class doesn’t matter.","Which method does `clear` call?",{out:"Zzzt: old.txt"}),t("py8.1-protocol","There are three more classes. Each has one method, and none returns anything. Which one fits `Place`?",["`put(self, name: str)`",["`put(self, name: str, code: int)`",'The program calls `put("old.txt")`, so nobody passes the `code`.'],["`store(self, name: str)`","The name is wrong. It must be exactly the same."]],"The name, the arguments and the result must match. The name of the class doesn’t matter.",'Would the call `to.put("old.txt")` work?'),l("py8.1-protocol-abc","In course 5 you learned about abstract classes (ABC). Is this true for a Protocol or for an ABC?",{Protocol:["It fits without inheriting","Only the type checker uses it"],ABC:["You must inherit from it","It gives an error when the program runs"]},"With an ABC, a class must inherit from it. With a Protocol, it only needs the right methods. So a Protocol also works for classes that other people wrote.","For which of the two must the author of the class know about it?"),t("py8.1-protocol-abc","You write ten classes of your own. If one of them has no `put`, you want an error when the object is made, even without a type checker. What do you use?",["An ABC with `@abstractmethod`",["A Protocol","A Protocol does nothing when the program runs."],["A comment in capital letters","A comment doesn’t check anything."]],"For your own classes, with a check when the program runs, use an ABC. (In Java, a class must also name its `interface`.)","Which of the two does something while the program runs?"),t("py8.1-generics","`first` works for every list. But with this hint, what does the type checker know about the result of `first([4, 12])`?",["Nothing at all",["That it’s an `int`","You can see that. But with `Any`, the type checker doesn’t know it."],["That it’s a `list`","A list goes in, but one of its items comes out."]],"With `Any`, the type checker knows nothing about the result, so it can’t find mistakes with it.","Which type is written after the arrow?",{v:e(`from typing import Any

def first(items: list) -> Any:
    return items[0]

print(first([4, 12]))`,{out:"4"})}),n("py8.1-generics","A ==generic== function connects the type of the result with the type of the argument. `T` stands for “the type of the items”. Tap each part.",i([["def first","a normal function","It works for every list."],["[T]","a placeholder for a type","The type checker finds the right type for T at every call."],["(items: "],["list[T]","the argument","A list of T. For `[4, 12]`, T is `int`."],[") -> "],["T","the result","The same T, so here it is also `int`."],[":"]].map(r=>r.length===1?r[0]:r)),"A list of numbers gives a number. A list of texts gives a text.",{gate:!0}),h("py8.1-generics","With `reveal_type`, mypy shows the type it has found. For `first([4, 12])`, it is `int`. What is it here?","str","Here T is `str`. One function works for all types, and the type checker still knows the result.","Which type do the items of this list have?",{v:e(`def first[T](items: list[T]) -> T:
    return items[0]

reveal_type(first(["cv.pdf"]))`,{lang:"pyx"}),text:!0}),c("py8.1-self-type","`rule` should work several times in a row: `b.rule(…).rule(…)`. The hint `Self` says that the method returns the object itself. But the program crashes. Which line is wrong?",`
from typing import Self
class Butler:
    count = 0
    def rule(self, end) -> Self:
        self.count += 1
        print(self.count, end)
b = Butler()
b.rule(".pdf").rule(".jpg")`,6,"        return self","With `return self`, you can call the next method directly. `-> Self` is better than `-> Butler`, because it is also right for child classes.","What does `rule` return now?",{err:"AttributeError: 'NoneType' object has no attribute 'rule'",wrong:"1 .pdf"}),o("py8.1-protocol","Write the method that `Attic` needs to fit `Place`. It adds the name to the list `self.kept`.",`
class Attic:
    def __init__(self) -> None:
        self.kept: list[str] = []

    def put(self,
            name: str) -> None:
        self.kept.append(name)`,"The class doesn’t inherit anything. It fits because it has the right method.","What must the method be called? And what does it return?",{starter:`
class Attic:
    def __init__(self) -> None:
        self.kept: list[str] = []
`,then:`a = Attic()
a.put("old.txt")
a.put("cv.pdf")`,tests:{"a.kept":"['old.txt', 'cv.pdf']",'a.put("x")':"None"},keys:["def","put","self","-> None",".append("]}),o("py8.1-protocol","Now **real** mypy decides. `clear` accepts everything that fits `Place`. Write the Protocol `Place` with the method `put(name)`: `name` is a text, and it returns nothing (`None`).",`class Place(Protocol):
    def put(self, name: str) -> None: ...`,"`Attic` doesn’t mention `Place` at all. mypy only compares the method and its types.","`class Place(Protocol):` and one method, with `...` as its code.",{given:"from typing import Protocol",then:`def clear(to: Place) -> None:
    to.put("old.txt")
class Attic:
    def put(self, name: str) -> None:
        print("attic:", name)
clear(Attic())
from trinity import check_types
print(check_types())`,tests:{"check_types()":"'no mistakes'","issubclass(Attic, Protocol)":"False"},keys:["class","Place(Protocol):","def","put(self, name: str)","-> None:","..."]}),u(["`class Place(Protocol):` lists the methods that you need","Every class with these methods fits, without inheriting","ABC: for your own classes, checked when the program runs","`def first[T](items: list[T]) -> T:` connects the result with the argument","`-> Self` means that the method returns the object itself"],"A Protocol is duck typing with a check.")]),y=JSON.parse(`{"10ey3993i":{"steps":[{"l":0,"f":[{"n":"main","v":[["Shredder",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Shredder"}}},{"l":4,"f":[{"n":"main","v":[["Shredder",{"r":"1"}],["clear",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"clear"}}},{"l":4,"f":[{"n":"main","v":[["Shredder",{"r":"1"}],["clear",{"r":"2"}]],"l":7},{"n":"clear","v":[["to",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"Shredder","k":[]}}},{"l":1,"f":[0,{"n":"clear","v":[["to",{"r":"3"}]],"l":5},{"n":"Shredder.put","v":[["self",{"r":"3"}],["name","'old.txt'"]]}],"o":0,"e":"call"},{"l":2,"o":14,"e":"return"},{"l":5,"f":[0,{"n":"clear","v":[["to",{"r":"3"}]]}],"o":14,"e":"return"},{"l":7,"f":[{"n":"main","v":[["Shredder",{"r":"1"}],["clear",{"r":"2"}]]}],"o":14}],"out":"Zzzt: old.txt\\n"},"1g9uebi2p":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["first",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"first"}}},{"l":2,"f":[{"n":"main","v":[["first",{"r":"1"}]],"l":5},{"n":"first","v":[["items",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"list","i":["4","12"]}}},{"l":3,"o":0,"e":"return","rv":"4"},{"l":5,"f":[{"n":"main","v":[["first",{"r":"1"}]]}],"o":2}],"out":"4\\n"},"1p7gk6f5p":{"steps":[{"l":0,"f":[{"n":"main","v":[["Attic",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Attic"}}},{"l":1,"f":[{"n":"main","v":[["Attic",{"r":"1"}]],"l":7},{"n":"Attic.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"Attic","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Attic","k":[["kept",{"r":"3"}]]},"3":{"t":"list","i":[]}}},{"l":7,"f":[{"n":"main","v":[["Attic",{"r":"1"}],["a",{"r":"2"}]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["Attic",{"r":"1"}],["a",{"r":"2"}]],"l":8},{"n":"Attic.put","v":[["self",{"r":"2"}],["name","'old.txt'"]]}],"o":0,"e":"call"},{"l":6,"o":0,"e":"return","h":{"3":{"t":"list","i":["'old.txt'"]}}},{"l":8,"f":[{"n":"main","v":[["Attic",{"r":"1"}],["a",{"r":"2"}]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["Attic",{"r":"1"}],["a",{"r":"2"}]],"l":9},{"n":"Attic.put","v":[["self",{"r":"2"}],["name","'cv.pdf'"]]}],"o":0,"e":"call"},{"l":6,"o":0,"e":"return","h":{"3":{"t":"list","i":["'old.txt'","'cv.pdf'"]}}},{"l":9,"f":[{"n":"main","v":[["Attic",{"r":"1"}],["a",{"r":"2"}]]}],"o":0}],"out":""},"1y3j7y4p":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Butler",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Butler","k":[["count","0"]]}}},{"l":6,"f":[{"n":"main","v":[["Butler",{"r":"1"}],["b",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Butler","k":[]}}},{"l":3,"f":[{"n":"main","v":[["Butler",{"r":"1"}],["b",{"r":"2"}]],"l":7},{"n":"Butler.rule","v":[["self",{"r":"2"}],["end","'.pdf'"]]}],"o":0,"e":"call"},{"l":4,"o":0,"h":{"2":{"t":"Butler","k":[["count","1"]]}}},{"l":5,"o":0,"e":"return","rv":{"r":"2"}},{"l":3,"f":[0,{"n":"Butler.rule","v":[["self",{"r":"2"}],["end","'.jpg'"]]}],"o":0,"e":"call"},{"l":4,"o":0,"h":{"2":{"t":"Butler","k":[["count","2"]]}}},{"l":5,"o":0,"e":"return","rv":{"r":"2"}},{"l":7,"f":[{"n":"main","v":[["Butler",{"r":"1"}],["b",{"r":"2"}]]}],"o":0}],"out":""},"yuoube50":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Butler",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Butler","k":[["count","0"]]}}},{"l":6,"f":[{"n":"main","v":[["Butler",{"r":"1"}],["b",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Butler","k":[]}}},{"l":3,"f":[{"n":"main","v":[["Butler",{"r":"1"}],["b",{"r":"2"}]],"l":7},{"n":"Butler.rule","v":[["self",{"r":"2"}],["end","'.pdf'"]]}],"o":0,"e":"call"},{"l":4,"o":0,"h":{"2":{"t":"Butler","k":[["count","1"]]}}},{"l":5,"o":7,"e":"return"},{"l":7,"f":[{"n":"main","v":[["Butler",{"r":"1"}],["b",{"r":"2"}]]}],"o":7,"e":"exc","err":"AttributeError: 'NoneType' object has no attribute 'rule'"}],"out":"1 .pdf\\n","err":"AttributeError: 'NoneType' object has no attribute 'rule'"}}`);export{m as default,y as traces};
