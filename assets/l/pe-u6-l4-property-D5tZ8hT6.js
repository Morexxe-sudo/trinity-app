import{l as o,a as e,v as r,c as t,C as a,A as s,x as n,z as l,d as i}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const c=o("pe-u6-l4-property","Attributes That Check","Properties when you need them, and raise to refuse.","P5.2",[e("","200 places in the program use `bag.owner`. From today, the name must stay secret until somebody has checked the person. How many of the 200 lines must change?",["None",["All 200","That would be a lot of work. Python has a better way."],["Only the ones that strangers use","You would have to find them first. There is a better way."]],"None of them. You add the check **inside** the class, and all the other code still uses `bag.owner`.","Can you make the change inside the class?",{v:r(`class Item:
    def __init__(self, owner):
        self.owner = owner
bag = Item("R. Adler")
print(bag.owner)`,{out:"R. Adler"})}),t("py5.2-property","Here is the check. The last line still says `bag.owner`. Watch what happens.",a(`class Item:
    @property
    def owner(self):
        return "ask Noor"
bag = Item()
print(bag.owner)`,"stack",{2:"`@property` means: you read this method like an attribute, without brackets.",6:"It looks like a normal attribute, but Python ran the method."}),"The line is the same. Now it runs a method.",{gate:!0}),e("py5.2-property","Here somebody added brackets after a property. What happens?",["`TypeError`: you can’t call a text",["`ask Noor`","`bag.owner` already gives you that text. Then the brackets try to call the text."],["The same as without brackets","A normal method needs brackets. A property must not have them."]],'`bag.owner` runs the method and gives you the text `"ask Noor"`. Then `()` tries to call this text like a function, and that fails.',"What does `bag.owner` give you? Can you call that with brackets?",{v:r(`class Item:
    @property
    def owner(self):
        return "ask Noor"
bag = Item()
print(bag.owner())`,{err:"TypeError: 'str' object is not callable"}),sure:!0,role:"miscon"}),t("py5.2-property","In Java you write getters early, because you might need a check later, and then **nobody has to change their code**. In Python you can add the check when you need it.",s(`class Item {
  private String owner;
  Item(String owner) {
    this.owner = owner;
  }
  String getOwner() {
    return owner;
  }
}
// everywhere: bag.getOwner()`,`class Item:
    def __init__(self, owner):
        self.owner = owner
# everywhere: bag.owner`,[[[1],1],[[3],2],[[4],3],[[10],4]],"In Java, the getter is there **from the start**, just in case. In Python you start with a normal attribute and add `@property` **later**, only if you need it."),"Start simple. Add the check when you need it.",{gate:!0}),e("py5.2-underscore","The real name must be stored somewhere: in `_owner`. What does the underscore do if somebody reads it from outside?",["Nothing, `R. Adler` is printed",["An error: it is private","Python doesn’t lock anything. The underscore is only a sign for other programmers."],["It prints `None`","The value is there, and you get it."]],"`_owner` means: *please don’t use this from outside*. Python doesn’t stop you, but programmers follow this rule, and some editors warn you.","Does the underscore stop you, or does it only ask you not to?",{v:r(`class Item:
    def __init__(self, owner):
        self._owner = owner
bag = Item("R. Adler")
print(bag._owner)`,{out:"R. Adler"})}),n("py5.2-property py5.2-underscore","Other people may see only the first letter of the name. Fill in the property.",`class Item:
    def __init__(self, owner):
        self.⟦_owner⟧ = owner
    ⟦@property⟧
    def owner(self):
        return self._owner[0]
bag = Item("Adler")
print(⟦bag.owner⟧)`,["bag.owner()","@getter","owner"],"The real value is in `_owner`. The property decides what to show, and you still write `bag.owner`.","Where does line 6 read the value from? And do you write brackets after a property?",{out:"A"}),n("py4.2-raise","Sometimes a wrong value should cause an error. Refuse days below 0.",`def check(days):
    if days < 0:
        ⟦raise⟧ ⟦ValueError⟧("no")
    return days
try:
    check(-4)
except ValueError:
    print("Refused")`,["throw","return","print"],"`raise` creates an error. The function stops there, and the caller has to handle the error. (In Java it is `throw`.)","`except` catches an error. Which word creates one?",{out:"Refused"}),t("py5.2-setter py4.2-raise","Now for setting a value: a **setter** gets every new value first and can refuse it. Watch the last line.",a(`class Item:
    @property
    def days(self):
        return self._days
    @days.setter
    def days(self, new):
        if new < 0:
            raise ValueError("no")
        self._days = new
bag = Item()
bag.days = 5
bag.days = -4`,"vars",{8:"The value is refused. Line 9 doesn’t run, so the bag still has 5.",9:"The value was checked, so now it is stored in `_days`.",12:"It is a normal `=`, but it runs the setter."}),"The first value is fine. The second is negative.",{gate:!0}),n("py5.2-setter","Wind speed can’t be negative. Finish the setter.",`@property
def wind(self):
    return self._wind
⟦@wind.setter⟧
def wind(self, new):
    ⟦self._wind⟧ = max(new, 0)`,["@property","self.wind"],"The value is stored in `self._wind`. If you wrote `self.wind = …` here, it would call this same setter again and again, and you would get a `RecursionError`.","What would `self.wind = …` call, inside this method?",{given:"class Day:",then:`day = Day()
day.wind = -8
print(day.wind)`,out:"0"}),l("py5.2-property py5.2-underscore",'Finish the property. If `checked` is true, `owner` returns the real name. If not, it returns `"ask Noor"`.',["    @property","    def owner(self):","        if self.checked:","            return self._owner",'        return "ask Noor"'],"This attribute checks first. All 200 lines still use `bag.owner`, and none of them had to change.","You need three lines: a test of `self.checked`, and two `return` lines. In which attribute is the real name?",{given:`class Item:
    checked = False
    def __init__(self, owner):
        self._owner = owner`,starter:["    @property","    def owner(self):"],then:`bag = Item("R. Adler")
print(bag.owner)
bag.checked = True
print(bag.owner)`,out:`ask Noor
R. Adler`,keys:["if","self",".checked","._owner","return",'"ask Noor"']}),e("py5.2-property","Now a person should **type a PIN** to see the name. Can `bag.owner` take the PIN?",["No. Make it a method: `bag.reveal(1234)`",["Yes: `def owner(self, pin)`","Then `bag.owner` crashes: “missing 1 required positional argument: ’pin’”. Without brackets, you can’t pass a value."],["Yes: `bag.owner(1234)`","That tries to call the *result* of `bag.owner`, and the result is a text."]],"A property can’t take arguments. It can test something in the object, calculate or refuse. If the caller must pass a value, you need a method, and then the calling lines have to change.","Is there a place in `bag.owner` where you could write 1234?",{v:r(`@property
def owner(self):
    if self.checked:
        return self._owner
    return "ask Noor"`,{lang:"pyx"}),sure:!0}),i(["Start with a normal attribute. Don’t write getters in advance","If you need a check later, add `@property`. The other code doesn’t change","The value is stored in `_owner`. The underscore asks people not to use it","`@days.setter` checks new values. `raise ValueError(…)` refuses them","Must the caller pass a value, like a PIN? Then write a method"],"The check is inside the class. The other code stays the same.")]),u=JSON.parse(`{"10a2v7m7v":{"steps":[{"l":0,"f":[{"n":"main","v":[["Item",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Item","k":[["checked","False"]]}}},{"l":2,"f":[{"n":"main","v":[["Item",{"r":"1"}]],"l":9},{"n":"Item.__init__","v":[["self",{"r":"2"}],["owner","'R. Adler'"]]}],"o":0,"e":"call","h":{"2":{"t":"Item","k":[]}}},{"l":3,"o":0,"e":"return","h":{"2":{"t":"Item","k":[["_owner","'R. Adler'"]]}}},{"l":9,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]],"l":10},{"n":"Item.owner","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":6,"o":0,"b":0},{"l":8,"o":0,"e":"return","rv":"'ask Noor'"},{"l":10,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":9},{"l":11,"o":9,"h":{"2":{"t":"Item","k":[["_owner","'R. Adler'"],["checked","True"]]}}},{"l":5,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]],"l":12},{"n":"Item.owner","v":[["self",{"r":"2"}]]}],"o":9,"e":"call"},{"l":6,"o":9,"b":1},{"l":7,"o":9,"e":"return","rv":"'R. Adler'"},{"l":12,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":18}],"out":"ask Noor\\nR. Adler\\n"},"13j0hps2w":{"steps":[{"l":0,"f":[{"n":"main","v":[["Item",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Item"}}},{"l":4,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Item","k":[]}}},{"l":2,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]],"l":5},{"n":"Item.owner","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":3,"o":0,"e":"return","rv":"'ask Noor'"},{"l":5,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":0,"e":"exc","err":"TypeError: 'str' object is not callable"}],"out":"","err":"TypeError: 'str' object is not callable"},"1lx7lk96h":{"steps":[{"l":0,"f":[{"n":"main","v":[["Item",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Item"}}},{"l":9,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Item","k":[]}}},{"l":5,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]],"l":10},{"n":"Item.days","v":[["self",{"r":"2"}],["new","5"]]}],"o":0,"e":"call"},{"l":6,"o":0,"b":0},{"l":8,"o":0,"e":"return","h":{"2":{"t":"Item","k":[["_days","5"]]}}},{"l":10,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]],"l":11},{"n":"Item.days","v":[["self",{"r":"2"}],["new","-4"]]}],"o":0,"e":"call"},{"l":6,"o":0,"b":1},{"l":7,"o":0,"e":"exc","err":"ValueError: no"},{"l":11,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":0,"e":"exc","err":"ValueError: no"}],"out":"","err":"ValueError: no"},"1xhmzlj4s":{"steps":[{"l":0,"f":[{"n":"main","v":[["Item",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Item"}}},{"l":1,"f":[{"n":"main","v":[["Item",{"r":"1"}]],"l":6},{"n":"Item.__init__","v":[["self",{"r":"2"}],["owner","'Adler'"]]}],"o":0,"e":"call","h":{"2":{"t":"Item","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Item","k":[["_owner","'Adler'"]]}}},{"l":6,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]],"l":7},{"n":"Item.owner","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":5,"o":0,"e":"return","rv":"'A'"},{"l":7,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":2}],"out":"A\\n"},"3xj4dk31":{"steps":[{"l":0,"f":[{"n":"main","v":[["Item",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Item"}}},{"l":1,"f":[{"n":"main","v":[["Item",{"r":"1"}]],"l":3},{"n":"Item.__init__","v":[["self",{"r":"2"}],["owner","'R. Adler'"]]}],"o":0,"e":"call","h":{"2":{"t":"Item","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Item","k":[["owner","'R. Adler'"]]}}},{"l":3,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":0},{"l":4,"o":9}],"out":"R. Adler\\n"},"b5m5fx57":{"steps":[{"l":0,"f":[{"n":"main","v":[["Day",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Day"}}},{"l":7,"f":[{"n":"main","v":[["Day",{"r":"1"}],["day",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Day","k":[]}}},{"l":5,"f":[{"n":"main","v":[["Day",{"r":"1"}],["day",{"r":"2"}]],"l":8},{"n":"Day.wind","v":[["self",{"r":"2"}],["new","-8"]]}],"o":0,"e":"call"},{"l":6,"o":0,"e":"return","h":{"2":{"t":"Day","k":[["_wind","0"]]}}},{"l":8,"f":[{"n":"main","v":[["Day",{"r":"1"}],["day",{"r":"2"}]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Day",{"r":"1"}],["day",{"r":"2"}]],"l":9},{"n":"Day.wind","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":3,"o":0,"e":"return","rv":"0"},{"l":9,"f":[{"n":"main","v":[["Day",{"r":"1"}],["day",{"r":"2"}]]}],"o":2}],"out":"0\\n"},"hbk6z52u":{"steps":[{"l":0,"f":[{"n":"main","v":[["Item",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Item"}}},{"l":4,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Item","k":[]}}},{"l":2,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]],"l":5},{"n":"Item.owner","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":3,"o":0,"e":"return","rv":"'ask Noor'"},{"l":5,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":9}],"out":"ask Noor\\n"},"lase653v":{"steps":[{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"check"}}},{"l":4,"o":0},{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}]],"l":5},{"n":"check","v":[["days","-4"]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":1},{"l":2,"o":0,"e":"exc","err":"ValueError: no"},{"l":5,"f":[{"n":"main","v":[["check",{"r":"1"}]]}],"o":0,"e":"exc","err":"ValueError: no"},{"l":6,"o":0,"e":"catch","err":"ValueError: no"},{"l":7,"o":8}],"out":"Refused\\n"},"sod8js33":{"steps":[{"l":0,"f":[{"n":"main","v":[["Item",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Item"}}},{"l":1,"f":[{"n":"main","v":[["Item",{"r":"1"}]],"l":3},{"n":"Item.__init__","v":[["self",{"r":"2"}],["owner","'R. Adler'"]]}],"o":0,"e":"call","h":{"2":{"t":"Item","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"Item","k":[["_owner","'R. Adler'"]]}}},{"l":3,"f":[{"n":"main","v":[["Item",{"r":"1"}],["bag",{"r":"2"}]]}],"o":0},{"l":4,"o":9}],"out":"R. Adler\\n"}}`);export{c as default,u as traces};
