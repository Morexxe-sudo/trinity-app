import{l as n,a as e,v as t,c as o,D as s,x as a,t as r,w as i,z as l,d as m}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const h=n("py5-u5-l3-enum","Enums: a Fixed Set of Choices","Enum, StrEnum, and match with your own classes.","P5.5",[e("","Read the two texts carefully. What does this program print?",["`Zzz.`",["`Brr.`","That was the idea. But compare the two words letter by letter."],["`NameError`","You would get an error for a misspelled **name**. But this is a text, and every text is allowed."]],'One text is `"cleaning"`, the other is `"cleanning"`. Python doesn’t warn you about a typing mistake in a text. Fixed words like this in many places are called ==magic strings==, and they are dangerous.',"Compare line 1 and line 2 very carefully.",{grid:!0,v:t(`
      mode = "cleaning"
      if mode == "cleanning":
          print("Brr.")
      else:
          print("Zzz.")
    `,{out:"Zzz."})}),o("py5.5-enum","If there are only a few choices, write them down **once** in an enum. Then a typing mistake gives an error.",s(["from enum import Enum",""],[`class Mode(Enum):
    DOCK = 1
    CLEAN = 2`,""],["Mode.CLEAN","<Mode.CLEAN: 2>"],["Mode.CLEAN.name","'CLEAN'"],["Mode.CLEAN.value","2"],['Mode["CLEAN"]',"<Mode.CLEAN: 2>"],["Mode.CLEEN","AttributeError: type object 'Mode' has no attribute 'CLEEN'. Did you mean: 'CLEAN'?"]),"A name that isn’t in the enum gives an error.",{gate:!0}),a("py5.5-enum py5.5-auto py5.5-enum-is","If the numbers don’t matter, `auto()` chooses them for you: 1, 2, 3.",`
      from enum import Enum, auto

      class Mode(⟦Enum⟧):
          DOCK = ⟦auto()⟧
          CLEAN = auto()

      mode = Mode.CLEAN
      if mode is Mode.CLEAN:
          print(mode.name, "Brr.")
    `,["str","auto","object"],"Every member exists only once, so you can compare it with `is`, like `None`. (Java has enums too.)","Which class makes an enum? And you must call `auto`, with brackets.",{out:"CLEAN Brr."}),e("py5.5-enum-not-value","`CLEAN` has the value 2. Is the member equal to 2?",["`False`",["`True`","Its `.value` is 2. But the member itself isn’t a number."],["`TypeError`","You can compare any two values with `==`."]],"A member is equal only to itself. So nobody can use the number 2 by accident. To get the member for a value, **call** the enum: `Mode(2)`.","Is `Mode.CLEAN` a number, or does it have one?",{sure:!0,role:"miscon",grid:!0,v:t(`
      from enum import Enum

      class Mode(Enum):
          DOCK = 1
          CLEAN = 2

      print(Mode.CLEAN == 2)
    `,{out:"False"})}),r("py5.5-enum-loop py5.5-auto","You can loop over an enum. What does this print?","6","There are three members, and `auto()` starts at 1: 1 + 2 + 3 is 6. Such a loop is useful for a menu with one button for each member.","At which number does `auto()` start?",{v:t(`
      from enum import Enum, auto

      class Mode(Enum):
          DOCK = auto()
          CLEAN = auto()
          STUCK = auto()

      print(sum(m.value for m in Mode))
    `,{out:"6"})}),o("py5.5-strenum","Files and web pages use texts. For them there is `StrEnum`: every member **is** also a text.",s(["from enum import StrEnum, auto",""],[`class Mode(StrEnum):
    DOCK = auto()
    CLEAN = auto()`,""],['Mode.CLEAN == "clean"',"True"],['f"mode={Mode.CLEAN}"',"'mode=clean'"],['Mode("dock")',"<Mode.DOCK: 'dock'>"],['Mode("dokc")',"ValueError: 'dokc' is not a valid Mode"]),"In a StrEnum, auto() uses the name in small letters.",{gate:!0}),a("py5.5-strenum","An app sends you a text. Turn it into a `Mode`, so that a wrong text is refused immediately.",`
      from enum import StrEnum, auto
      class Mode(⟦StrEnum⟧):
          DOCK = auto()
          CLEAN = auto()
      for text in ["dock", "fly"]:
          try:
              print(⟦Mode(text)⟧.name)
          except ValueError:
              print("No mode:", text)
    `,["str","Mode.text","Mode[text]"],"If you call the enum with a value, you get the member or a `ValueError`. After this line, the rest of the program can trust the value.","The members must also be texts. And you have a value and need its member.",{out:`DOCK
No mode: fly`}),a("py5.5-match-enum py2.5-match-name-trap","`match` works well with an enum. But be careful: one of these chips would fit **every** value.",`
      from enum import Enum
      class Mode(Enum):
          DOCK = 1
          CLEAN = 2
      match Mode.DOCK:
          case ⟦Mode.DOCK⟧:
              print("Zzz.")
          case Mode.CLEAN:
              print("Brr.")
    `,["DOCK",'"DOCK"',"1"],"A name **with a dot** is compared. The simple name `DOCK` would fit everything and store the value. Python even gives an error here, because it could never reach the second case.","In a `case`, a simple name stores the value. What does a name need, so that it is compared?",{out:"Zzz."}),o("py5.5-match-class","`match` can also look into your own classes: which class is it, and which values does it have?",{type:"climb",dir:"down",setup:["from dataclasses import dataclass","@dataclass","class Go: room: str","@dataclass","class Wait: mins: int"],asks:[{ask:'Go("dock")',hit:0,note:'It is a `Go`, and its room is `"dock"`. So the first case fits.'},{ask:'Go("hall")',hit:1,note:"It is a `Go`, but with another room. The name `room` gets the value."},{ask:"Wait(5)",hit:2,note:"You can also use the names of the fields."}],rungs:[{label:'`case Go("dock")`'},{label:"`case Go(room)`",has:["room = 'hall'"]},{label:"`case Wait(mins=m)`",has:["m = 5"]}]},"It looks like a call, but it takes the object apart.",{gate:!0}),i("py5.5-match-class py2.5-match-name-trap","There are two buttons, `Go` and `Stop`. But for both, the program says “Click.” Which line is wrong?",`
      class Go: pass
      class Stop: pass

      def press(button):
          match button:
              case Stop:
                  return "Click."
          return "Brr."
      print(press(Go()))
    `,6,"        case Stop():","Without brackets, `Stop` is a simple name, and that fits everything. With brackets, `Stop()` asks: is this **an object of the class** `Stop`?","What does a name in a `case` do if it has no dot and no brackets?",{wrong:"Click.",out:"Brr."}),e("py5.5-enum-when","For which of these is an enum a good choice?",["The state of a lift: up, down, waiting, broken",["The names of all guests","There are new guests every day, but an enum is fixed. Use a list."],["The title and the length of a song","These are two values that belong together. Use a dataclass."]],"If there are only a few choices and you know them all in advance, use an enum. If users can add more, it is normal data.","Which list is short and never changes?"),l("py5.5-match-class",'`answer` gets different orders. Add the two cases: `Go("hall")` gives `"to hall"`, and `Wait(5)` gives `"5 min"`.',["        case Go(room):",'            return "to " + room',"        case Wait(mins):",'            return f"{mins} min"'],"Every kind of order is a small class, and `match` takes it apart. You don’t need `isinstance`.","Write one `case` for each class, with a simple name in the brackets for the value.",{given:["from dataclasses import dataclass","@dataclass","class Go: room: str","@dataclass","class Wait: mins: int","","def answer(order):","    match order:"],starter:["        case "],tests:{'answer(Go("hall"))':"'to hall'","answer(Wait(5))":"'5 min'",'answer(Go("den"))':"'to den'"},keys:["case","Go(room):","Wait(","mins","return",'f"']}),m(["For a few fixed choices, use `class Mode(Enum)`. `auto()` gives the numbers",'Compare with `is`. `Mode(2)` and `Mode["CLEAN"]` find a member',"For texts from outside, use `StrEnum` and `Mode(text)`","Write `case Mode.DOCK:` with a dot, and `case Go(room):` with brackets. A simple name fits everything"],"A few fixed choices? Use an enum.")]),p=JSON.parse(`{"15gas2j":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Mode",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Mode","k":[["DOCK","1"],["CLEAN","2"]]},"2":{"t":"list","i":["'DOCK'","'CLEAN'"]},"3":{"t":"dict","k":[["'DOCK'","Mode.DOCK"],["'CLEAN'","Mode.CLEAN"]]},"4":{"t":"dict","k":[["1","Mode.DOCK"],["2","Mode.CLEAN"]]},"5":{"t":"list","i":["1","2"]},"6":{"t":"list","i":[]},"7":{"t":"dict","k":[]}}},{"l":6,"o":6}],"out":"False\\n"},"1ajt7f13t":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Mode",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Mode","k":[["DOCK","1"],["CLEAN","2"],["STUCK","3"]]},"2":{"t":"list","i":["'DOCK'","'CLEAN'","'STUCK'"]},"3":{"t":"dict","k":[["'DOCK'","Mode.DOCK"],["'CLEAN'","Mode.CLEAN"],["'STUCK'","Mode.STUCK"]]},"4":{"t":"dict","k":[["1","Mode.DOCK"],["2","Mode.CLEAN"],["3","Mode.STUCK"]]},"5":{"t":"list","i":["1","2","3"]},"6":{"t":"list","i":[]},"7":{"t":"dict","k":[]}}},{"l":7,"o":2}],"out":"6\\n"},"1e2wbra4a":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Mode",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Mode","k":[["DOCK","1"],["CLEAN","2"]]},"2":{"t":"list","i":["'DOCK'","'CLEAN'"]},"3":{"t":"dict","k":[["'DOCK'","Mode.DOCK"],["'CLEAN'","Mode.CLEAN"]]},"4":{"t":"dict","k":[["1","Mode.DOCK"],["2","Mode.CLEAN"]]},"5":{"t":"list","i":["1","2"]},"6":{"t":"list","i":[]},"7":{"t":"dict","k":[]}}},{"l":6,"f":[{"n":"main","v":[["Mode",{"r":"1"}],["mode","Mode.CLEAN"]]}],"o":0},{"l":7,"o":0,"b":1},{"l":8,"o":11}],"out":"CLEAN Brr.\\n"},"1owms1v5w":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Mode",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Mode","k":[["DOCK","'dock'"],["CLEAN","'clean'"]]},"2":{"t":"list","i":["'DOCK'","'CLEAN'"]},"3":{"t":"dict","k":[["'DOCK'","Mode.DOCK"],["'CLEAN'","Mode.CLEAN"]]},"4":{"t":"dict","k":[["'dock'","Mode.DOCK"],["'clean'","Mode.CLEAN"]]},"5":{"t":"list","i":["'dock'","'clean'"]},"6":{"t":"list","i":[]},"7":{"t":"dict","k":[]}}},{"l":4,"f":[{"n":"main","v":[["Mode",{"r":"1"}],["text","'dock'"]]}],"o":0,"t":[4,1],"b":1},{"l":5,"o":0,"t":[4,1]},{"l":6,"o":5,"t":[4,1]},{"l":4,"f":[{"n":"main","v":[["Mode",{"r":"1"}],["text","'fly'"]]}],"o":5,"t":[4,2],"b":1},{"l":5,"o":5,"t":[4,2]},{"l":6,"o":5,"t":[4,2],"e":"exc","err":"ValueError: 'fly' is not a valid Mode"},{"l":7,"o":5,"t":[4,2],"e":"catch","err":"ValueError: 'fly' is not a valid Mode"},{"l":8,"o":18,"t":[4,2]},{"l":4,"o":18,"b":0}],"out":"DOCK\\nNo mode: fly\\n"},"1qbyb6p6v":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"o":0},{"l":2,"o":0},{"l":2,"o":0},{"l":2,"f":[{"n":"main","v":[["Go",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Go"}}},{"l":4,"o":0},{"l":4,"o":0},{"l":4,"o":0},{"l":4,"f":[{"n":"main","v":[["Go",{"r":"1"}],["Wait",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Wait"}}},{"l":6,"f":[{"n":"main","v":[["Go",{"r":"1"}],["Wait",{"r":"2"}],["answer",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"answer"}}}],"out":""},"2fckbn4b":{"steps":[{"l":0,"f":[{"n":"main","v":[["Go",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Go"}}},{"l":1,"f":[{"n":"main","v":[["Go",{"r":"1"}],["Stop",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Stop"}}},{"l":3,"f":[{"n":"main","v":[["Go",{"r":"1"}],["Stop",{"r":"2"}],["press",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"press"}}},{"l":3,"f":[{"n":"main","v":[["Go",{"r":"1"}],["Stop",{"r":"2"}],["press",{"r":"3"}]],"l":8},{"n":"press","v":[["button",{"r":"4"}]]}],"o":0,"e":"call","h":{"4":{"t":"Go","k":[]}}},{"l":4,"o":0},{"l":5,"o":0,"b":0},{"l":7,"o":0,"e":"return","rv":"'Brr.'"},{"l":8,"f":[{"n":"main","v":[["Go",{"r":"1"}],["Stop",{"r":"2"}],["press",{"r":"3"}]]}],"o":5}],"out":"Brr.\\n"},"43ee1q2b":{"steps":[{"l":0,"f":[{"n":"main","v":[["mode","'cleaning'"]]}],"o":0},{"l":1,"o":0,"b":0},{"l":4,"o":5}],"out":"Zzz.\\n"},"hvhnz649":{"steps":[{"l":0,"f":[{"n":"main","v":[["Go",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Go"}}},{"l":1,"f":[{"n":"main","v":[["Go",{"r":"1"}],["Stop",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Stop"}}},{"l":3,"f":[{"n":"main","v":[["Go",{"r":"1"}],["Stop",{"r":"2"}],["press",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"press"}}},{"l":3,"f":[{"n":"main","v":[["Go",{"r":"1"}],["Stop",{"r":"2"}],["press",{"r":"3"}]],"l":8},{"n":"press","v":[["button",{"r":"4"}]]}],"o":0,"e":"call","h":{"4":{"t":"Go","k":[]}}},{"l":4,"o":0},{"l":5,"f":[0,{"n":"press","v":[["button",{"r":"4"}],["Stop",{"r":"4"}]]}],"o":0,"b":1},{"l":6,"o":0,"e":"return","rv":"'Click.'"},{"l":8,"f":[{"n":"main","v":[["Go",{"r":"1"}],["Stop",{"r":"2"}],["press",{"r":"3"}]]}],"o":7}],"out":"Click.\\n"},"v11cgj7sge":{},"ynus3b4o":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Mode",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Mode","k":[["DOCK","1"],["CLEAN","2"]]},"2":{"t":"list","i":["'DOCK'","'CLEAN'"]},"3":{"t":"dict","k":[["'DOCK'","Mode.DOCK"],["'CLEAN'","Mode.CLEAN"]]},"4":{"t":"dict","k":[["1","Mode.DOCK"],["2","Mode.CLEAN"]]},"5":{"t":"list","i":["1","2"]},"6":{"t":"list","i":[]},"7":{"t":"dict","k":[]}}},{"l":4,"o":0},{"l":5,"o":0,"b":1},{"l":6,"o":5}],"out":"Zzz.\\n"}}`);export{h as default,p as traces};
