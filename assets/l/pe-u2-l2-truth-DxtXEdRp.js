import{l as a,a as e,v as t,c as o,A as r,x as n,w as s,D as i,B as l,z as u,d as h}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const c=a("pe-u2-l2-truth","Empty Means No","Which values count as true; and, or, not, None.","P1.4",[e("","The tag is an empty text, and the `if` doesn’t compare anything. What happens?",["It prints `No name on it`",["Nothing is printed","That would happen if an empty text counted as true. It counts as false."],["It crashes","No crash. `if` accepts any value, not only `True` and `False`."]],"An empty text counts as **false**. So `not tag` is true, and the line runs.","Would you say an empty text means yes or no?",{v:t(`tag = ""
if not tag:
    print("No name on it")`,{out:"No name on it"})}),o("py1.4-truthy","`if` accepts any value. Guess first: does it count as true or false? Then uncover the answer.",{type:"flip",rows:[["`0`","**False:** zero"],['`""`',"**False:** empty text"],["`None`","**False:** there is no value"],["`-1`","**True:** it is not zero"],['`"0"`',"**True:** it has one character"],['`"False"`',"**True:** it is a text with five letters"]]},"Is it zero or empty? Then it counts as false.",{gate:!0}),e("py1.4-truthy","Somebody typed only a space. What does this print?",["`Thanks`",["`Name, please`",'It looks empty, but a space is a character. Only `""` is empty.'],["Nothing","With `if` and `else`, one of the two blocks always runs."]],"The text has one character, a space, so it isn’t empty. `name.strip()` would remove the space first.","How many characters does this text have?",{v:t(`name = " "
if name:
    print("Thanks")
else:
    print("Name, please")`,{out:"Thanks"})}),o("py1.4-and-or-not","Java uses signs. Python uses words: `and`, `or`, `not`.",r(`int days = 40;
boolean found = false;
if (!found && days > 30) {
  out.println("Out");
}
if (found || days > 60) {
  out.println("Done");
}`,`days = 40
found = False
if not found and days > 30:
    print("Out")
if found or days > 60:
    print("Done")`,[[[1],1],[[2],2],[[3],3],[[4,5],4],[[6],5],[[7,8],6]]),"You can read it like an English sentence.",{gate:!0}),n("py1.4-and-or-not","A café closes at six o’clock and doesn’t open on Sundays. It is Sunday, 12 o’clock.",`day = "Sun"
hour = 12
if day != "Sun" ⟦and⟧ hour < 18:
    print("Open")
⟦else⟧:
    print("Closed")`,["or","not","elif"],"With `and`, both tests must be true. The day test is false, so the café is closed.","Must both tests be true, or is one enough?",{out:"Closed"}),s("py1.4-and-or-not py1.4-truthy","The ticket counter should be closed only on Saturday and Sunday. Today is Tuesday, but it prints Closed. Which line is wrong?",`day = "Tue"
if day == "Sat" or "Sun":
    print("Closed")
else:
    print("Open")`,2,'if day == "Sat" or day == "Sun":','Python sees two tests here: `day == "Sat"`, and the text `"Sun"` alone. A text that isn’t empty always counts as true.',"Read only the part after `or`. Does it compare anything?",{wrong:"Closed",out:"Open",sure:!0,role:"miscon"}),o("py1.4-none","`None` means “there is no value”. Use `is` to test for it.",i(["owner = None",""],["owner is None","True"],['owner == ""',"False"],["owner is not None","False"]),"`None` is not zero and not an empty text. It means no value.",{gate:!0}),s("py1.4-none","It is exactly 0 degrees, but the program says there is no reading. Which line is wrong?",`temp = 0
if temp:
    print("It is", temp)
else:
    print("No reading")`,2,"if temp is not None:","0 counts as false, but here it is a real temperature. If you want to know whether there is a value, compare with `None`.","Does 0 count as true or false in an `if`?",{wrong:"No reading",out:"It is 0"}),l("py1.4-truthy py1.4-and-or-not","True or False? `bool()` shows how a value counts.",["True","False"],[['bool("no")',0,"Any text that isn’t empty counts as true."],["not 0",0],["bool(None)",1],["3 > 1 and 2 > 5",1,"With `and`, both sides must be true."],["3 > 1 or 2 > 5",0],['not "hat"',1],["bool(0.0)",1,"0.0 is also zero."],["None is None",0]],"Zero, empty things and `None` count as false. Everything else counts as true."),e("py1.4-chain","The café closes at six. It is exactly 18 o’clock. What does this print?",["`Closed`",["`Open`","`18 < 18` is false, so the whole test is false."],["It crashes","No crash. Python allows two limits in one test."]],"Both parts must be true. `9 <= 18` is true, but `18 < 18` is false.","Check the second part, `hour < 18`.",{v:t(`hour = 18
if 9 <= hour < 18:
    print("Open")
else:
    print("Closed")`,{out:"Closed"}),grid:!0}),n("py1.3-methods","Somebody typed extra spaces and a capital letter. Clean the word so that it still matches `hat`.",`word = " Hat "
if word.lower()⟦.strip()⟧ == "hat":
    print("It’s here")`,[".len()",".split()",".upper()"],"`.lower()` gives a new text. Then `.strip()` works on that new text.","`.lower()` has already changed the capital H. What else is different from `hat`?",{out:"It’s here"}),u("py1.4-and-or-not",'The lift may move if `door` is `"shut"` **and** `load` is under 200. Store the answer (true or false) in `go`.','go = door == "shut" and load < 200',"You can store the result of a test in a name, like any other value. Both parts are true here, so `go` is `True`.","Write two tests with `and` between them. Store the result in `go`.",{given:`door = "shut"
load = 150`,tests:{go:"True"},need:[{re:"\\band\\b",say:"Join the two tests with `and`."},{re:"door[\\s\\S]*load|load[\\s\\S]*door",say:"You need to test both: `door` and `load`."}],then:"print(go)",keys:["go","door","load",'"shut"',"and"]}),h(["Zero, empty things and `None` count as **false**. Everything else counts as true","`and`, `or` and `not` are words. Write a complete test on each side","`is None` tests for “no value”. A plain `if` treats 0 as false too"],"Could the value be 0? Then test with `is None`.")]),f=JSON.parse(`{"176lu0p29":{"steps":[{"l":0,"f":[{"n":"main","v":[["day","'Tue'"]]}],"o":0},{"l":1,"o":0,"b":1},{"l":2,"o":7}],"out":"Closed\\n"},"18vfuo61z":{"steps":[{"l":0,"f":[{"n":"main","v":[["name","' '"]]}],"o":0},{"l":1,"o":0,"b":1},{"l":2,"o":7}],"out":"Thanks\\n"},"1m6uka12c":{"steps":[{"l":0,"f":[{"n":"main","v":[["temp","0"]]}],"o":0},{"l":1,"o":0,"b":1},{"l":2,"o":8}],"out":"It is 0\\n"},"1muiuxr1z":{"steps":[{"l":0,"f":[{"n":"main","v":[["word","' Hat '"]]}],"o":0},{"l":1,"o":0,"b":1},{"l":2,"o":10}],"out":"It’s here\\n"},"1muqntf1x":{"steps":[{"l":0,"f":[{"n":"main","v":[["door","'shut'"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["door","'shut'"],["load","150"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["door","'shut'"],["load","150"],["go","True"]]}],"o":0},{"l":3,"o":5}],"out":"True\\n"},"1rp1tj92g":{"steps":[{"l":0,"f":[{"n":"main","v":[["day","'Tue'"]]}],"o":0},{"l":1,"o":0,"b":0},{"l":4,"o":5}],"out":"Open\\n"},"1ypfa7g20":{"steps":[{"l":0,"f":[{"n":"main","v":[["temp","0"]]}],"o":0},{"l":1,"o":0,"b":0},{"l":4,"o":11}],"out":"No reading\\n"},"66ljug2o":{"steps":[{"l":0,"f":[{"n":"main","v":[["day","'Sun'"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["day","'Sun'"],["hour","12"]]}],"o":0},{"l":2,"o":0,"b":0},{"l":5,"o":7}],"out":"Closed\\n"},"lneqpe1b":{"steps":[{"l":0,"f":[{"n":"main","v":[["tag","''"]]}],"o":0},{"l":1,"o":0,"b":1},{"l":2,"o":14}],"out":"No name on it\\n"},"qeyaiy20":{"steps":[{"l":0,"f":[{"n":"main","v":[["hour","18"]]}],"o":0},{"l":1,"o":0,"b":0},{"l":4,"o":7}],"out":"Closed\\n"}}`);export{c as default,f as traces};
