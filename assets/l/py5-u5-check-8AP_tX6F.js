import{l as i,t as s,v as e,a,x as l,w as n,y as r,z as o}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const t={sure:!0},p=i("py5-u5-check","Unit 5 Test","Ten questions on dataclasses and enums. One try each.","P5.5",[s("py5.5-replace py5.5-dataclass","A song is copied with a new length. What does this print?","110","`replace` makes a new `Song` with 90 seconds. `live` still has 200, so the difference is 110.","",{...t,v:e(`
      from dataclasses import dataclass
      from dataclasses import replace
      @dataclass
      class Song:
          title: str
          secs: int
      live = Song("Rain", 200)
      cut = replace(live, secs=90)
      print(live.secs - cut.secs)
    `,{out:"110"})}),s("py5.2-computed py5.1-read-write","`kilos` is a property. What does this print?","9","`kilos` is calculated when you read it. At that time, `wool` is 4, so 4 + 5 is 9.","",{...t,v:e(`
      class Sheep:
          wool = 1
          @property
          def kilos(self):
              return self.wool + 5

      bo = Sheep()
      bo.wool += 3
      print(bo.kilos)
    `,{out:"9"})}),a("py5.5-strenum py5.5-enum-not-value","Here are two enums: a normal one and a `StrEnum`. What does this print?",["`False True`",["`True True`",""],["`True False`",""],["`False False`",""]],"A normal member is equal only to itself. A member of a `StrEnum` is also a text.","",{...t,grid:!0,v:e(`
      from enum import Enum, StrEnum
      class Size(Enum):
          BIG = "big"
      class Heat(StrEnum):
          HOT = "hot"

      print(Size.BIG == "big",
            Heat.HOT == "hot")
    `,{out:"False True"})}),l("py5.5-frozen py5.5-kw-only","The dict says how many books are at each place. The place must work as a key.",`
      from dataclasses import dataclass
      @dataclass(⟦frozen=True⟧,
                 kw_only=True)
      class Place:
          row: int
          col: int

      books = {Place(col=4, row=1): 30}
      print(books[Place(⟦row=1, col=4⟧)])
    `,["order=True","slots=True","1, 4"],"A frozen object has a hash, so it can be a key. With `kw_only`, you must name every value, and then the order doesn’t matter.","",{...t,out:"30"}),n("py5.5-default-factory","Every chat should start with an empty list, but the program crashes. Which line is wrong?",`
      from dataclasses import dataclass
      from dataclasses import field
      @dataclass
      class Chat:
          topic: str
          msgs: list = field(
              default_factory=[])

      print(Chat("sofa"))
    `,7,"        default_factory=list)","Python **calls** the factory for every new chat. You can call `list`, but not a finished `[]`.","",{...t,err:"TypeError: 'list' object is not callable",out:"Chat(topic='sofa', msgs=[])"}),r("py5.5-order","`min` should give the oldest file. Python should compare the year first, then the name. One line is extra.",`
      @dataclass(order=True)
      class File:
          year: int
          name: str
      a = File(2009, "final.txt")
      print(min(a, File(1998, "tax")))
    `,"The fields are compared from top to bottom, so `year` must come first. A normal `@dataclass` has no `<`.","",{...t,extra:["@dataclass"],given:"from dataclasses import dataclass",out:"File(year=1998, name='tax')"}),a("py5.5-which-record","A pigeon has a ring number and a position that changes all the time. It should print nicely and be compared by its values. What do you use?",["A `@dataclass`",["A `NamedTuple`",""],["A frozen dataclass",""],["An `Enum`",""]],"The position changes, so a tuple or a frozen class doesn’t fit. An enum is for a few fixed choices.","",{...t,grid:!0}),a("py5.5-namedtuple py5.4-add","You add two `NamedTuple` objects. What does this print?",["`(1, 5, 2, 9)`",["`Step(up=3, secs=14)`",""],["`(3, 14)`",""],["`TypeError`",""]],"A `NamedTuple` is a tuple, and `+` joins two tuples. If you want to add the numbers, write your own `__add__`.","",{...t,v:e(`
      from typing import NamedTuple

      class Step(NamedTuple):
          up: int
          secs: int

      print(Step(1, 5) + Step(2, 9))
    `,{out:"(1, 5, 2, 9)"})}),o("py5.5-match-class",'The function already handles `Rain`. Now add `Wind`: `Wind(0)` gives `"calm"`, and any other one gives its speed, so `Wind(90)` gives `"wind 90"`.',["        case Wind(0):",'            return "calm"',"        case Wind(n):",'            return f"wind {n}"'],"The special case comes first, because `Wind(n)` fits every wind, also 0.","",{...t,given:["from dataclasses import dataclass","@dataclass","class Wind: kmh: int","@dataclass","class Rain: mm: int","def alarm(report):","    match report:","        case Rain(n):",'            return f"rain {n}"'],starter:["        case "],tests:{"alarm(Wind(90))":"'wind 90'","alarm(Wind(0))":"'calm'","alarm(Rain(0))":"'rain 0'"},keys:["case","Wind(","0","n","):","return",'"calm"','f"']}),o("py5.5-dataclass py5.5-default py5.5-post-init py4.2-raise","Write the dataclass `Ticket`: `who` is a text, and `days` is a whole number with the default 0. If `days` is less than 0, raise a `ValueError`.",["@dataclass","class Ticket:","    who: str","    days: int = 0","    def __post_init__(self):","        if self.days < 0:","            raise ValueError"],"The `__init__` you get stores the values. Then `__post_init__` checks them.","",{...t,given:["from dataclasses import dataclass"],then:["def attempt(days):","    try:",'        return Ticket("Jon", days)',"    except ValueError:",'        return "no"'],tests:{'Ticket("Jon")':"Ticket(who='Jon', days=0)","attempt(41).days":"41","attempt(-1)":"'no'"},keys:["@dataclass","class",": str",": int","def","__post_init__","self.days","raise ValueError"]})],"check"),h=JSON.parse(`{"10fb7iq7z":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"o":0},{"l":2,"o":0},{"l":2,"o":0},{"l":2,"f":[{"n":"main","v":[["Wind",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Wind"}}},{"l":4,"o":0},{"l":4,"o":0},{"l":4,"o":0},{"l":4,"f":[{"n":"main","v":[["Wind",{"r":"1"}],["Rain",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Rain"}}},{"l":5,"f":[{"n":"main","v":[["Wind",{"r":"1"}],["Rain",{"r":"2"}],["alarm",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"alarm"}}}],"out":""},"1ayuzpf34":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Step",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Step","k":[["_fields",{"r":"2"}],["_field_defaults",{"r":"3"}]]},"2":{"t":"tuple","i":["'up'","'secs'"]},"3":{"t":"dict","k":[]}}},{"l":6,"o":13}],"out":"(1, 5, 2, 9)\\n"},"1epl1im5j":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["Song",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Song"}}},{"l":6,"f":[{"n":"main","v":[["Song",{"r":"1"}],["live",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Song","k":[["title","'Rain'"],["secs","200"]]}}},{"l":7,"f":[{"n":"main","v":[["Song",{"r":"1"}],["live",{"r":"2"}],["cut",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"Song","k":[["title","'Rain'"],["secs","90"]]}}},{"l":8,"o":4}],"out":"110\\n"},"1gz7hmv48":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Size",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Size","k":[["BIG","'big'"]]},"2":{"t":"list","i":["'BIG'"]},"3":{"t":"dict","k":[["'BIG'","Size.BIG"]]},"4":{"t":"dict","k":[["'big'","Size.BIG"]]},"5":{"t":"list","i":["'big'"]},"6":{"t":"list","i":[]},"7":{"t":"dict","k":[]}}},{"l":3,"f":[{"n":"main","v":[["Size",{"r":"1"}],["Heat",{"r":"8"}]]}],"o":0,"h":{"8":{"t":"class","s":"Heat","k":[["HOT","'hot'"]]},"9":{"t":"list","i":["'HOT'"]},"10":{"t":"dict","k":[["'HOT'","Heat.HOT"]]},"11":{"t":"dict","k":[["'hot'","Heat.HOT"]]},"12":{"t":"list","i":["'hot'"]},"13":{"t":"list","i":[]},"14":{"t":"dict","k":[]}}},{"l":6,"o":11}],"out":"False True\\n"},"1helbk75a":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":3,"f":[{"n":"main","v":[["Place",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Place"}}},{"l":7,"f":[{"n":"main","v":[["Place",{"r":"1"}],["books",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"dict","k":[[{"r":"3"},"30"]]},"3":{"t":"Place","k":[["row","1"],["col","4"]]}}},{"l":8,"o":3}],"out":"30\\n"},"c6colc4u":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["Chat",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Chat"}}},{"l":8,"o":0,"e":"exc","err":"TypeError: 'list' object is not callable"}],"out":"","err":"TypeError: 'list' object is not callable"},"lct8p04w":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["Chat",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Chat"}}},{"l":8,"o":28}],"out":"Chat(topic='sofa', msgs=[])\\n"},"lifw5f3o":{"steps":[{"l":0,"f":[{"n":"main","v":[["Sheep",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Sheep","k":[["wool","1"]]}}},{"l":6,"f":[{"n":"main","v":[["Sheep",{"r":"1"}],["bo",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Sheep","k":[]}}},{"l":7,"o":0,"h":{"2":{"t":"Sheep","k":[["wool","4"]]}}},{"l":3,"f":[{"n":"main","v":[["Sheep",{"r":"1"}],["bo",{"r":"2"}]],"l":8},{"n":"Sheep.kilos","v":[["self",{"r":"2"}]]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"return","rv":"9"},{"l":8,"f":[{"n":"main","v":[["Sheep",{"r":"1"}],["bo",{"r":"2"}]]}],"o":2}],"out":"9\\n"},"ydpjqd7r":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Ticket",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Ticket","k":[["days","0"]]}}},{"l":8,"f":[{"n":"main","v":[["Ticket",{"r":"1"}],["attempt",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"attempt"}}}],"out":""},"zmw4td4d":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["File",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"File"}}},{"l":5,"f":[{"n":"main","v":[["File",{"r":"1"}],["a",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"File","k":[["year","2009"],["name","'final.txt'"]]}}},{"l":6,"o":28}],"out":"File(year=1998, name='tax')\\n"}}`);export{p as default,h as traces};
