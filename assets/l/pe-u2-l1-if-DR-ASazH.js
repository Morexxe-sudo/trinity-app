import{l as s,a as t,v as e,c as o,A as i,x as a,w as n,D as r,B as l,y as d,z as h,d as f}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const c=s("pe-u2-l1-if","The Edge Decides","if, elif, else, and the indent that rules them.","P1.4",[t("","Things may stay in the office for 30 days. This umbrella has been here for 2. What does this print?",["`Out it goes`",["Nothing","That is true only for the first `print`. The second one is not indented, so it isn’t part of the `if`."],["`Too old` and `Out it goes`","2 is not more than 30, so Python skips the indented line."]],"Only the **indented** line belongs to the `if`. The last line is not indented, so it always runs.","Which line is indented under the `if`?",{v:e(`days = 2
if days > 30:
    print("Too old")
print("Out it goes")`,{out:"Out it goes"})}),o("py1.4-if py1.4-indent","The colon starts a block. The lines indented by four spaces belong to it.",i(`int days = 40;
if (days > 30) {
  out.println("Too old");
  out.println("Out");
}
out.println("Next!");`,`days = 40
if days > 30:
    print("Too old")
    print("Out")
print("Next!")`,[[[1],1],[[2],2],[[3],3],[[4,5],4],[[6],5]]),"Always use four spaces. Everybody does.",{gate:!0}),a("py1.4-if","There are three possible answers, depending on the days. Fill in the two words.",`days = 12
if days < 7:
    print("New")
⟦elif⟧ days < 30:
    print("Waiting")
⟦else⟧:
    print("Out")`,["else if","then"],"`elif` is short for “else if”. `else` needs no test: it runs when all the tests above were false.","One word is followed by another test. The other word has no test.",{out:"Waiting"}),n("py1.4-indent","This program has an indent problem. Which line is wrong?",`days = 40
if days > 30:
print("Out it goes")`,3,'    print("Out it goes")',"After a colon, Python expects at least one indented line. If there is none, you get an `IndentationError`.","What must the line after a colon look like?",{err:"IndentationError: expected an indented block after 'if' statement on line 2",out:"Out it goes"}),t("py1.4-if","Now the tests are in a different order. What does this print for day 3?",["`Waiting`",["`New`","3 is less than 7, but Python never gets to that test. The first test was already true."],["Both words","`if` and `elif` together run **one** block at most."]],"Python checks the tests from top to bottom, and the **first** true one wins. So put the strictest test first.","Which test does Python check first?",{v:e(`days = 3
if days < 30:
    print("Waiting")
elif days < 7:
    print("New")`,{out:"Waiting"}),sure:!0,role:"miscon"}),n("py1.4-compare","Python can’t start this program. Which line is wrong?",`tag = "duck"
if tag = "duck":
    print("Found it")`,2,'if tag == "duck":',"`=` stores a value. `==` compares two values, and it works for text too. (In Java you need `equals` for that.)","One line should compare two values. Does it use the right sign?",{err:"SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?",out:"Found it"}),o("py1.4-chain py1.4-compare","In Python you can write both limits in one test, as in maths.",r(["days = 12",""],["0 < days < 30","True"],["days != 12","False"],['"hat" == "Hat"',"False"]),'`"hat"` and `"Hat"` are different texts.',{gate:!0}),l("py1.4-compare py1.4-chain","True or False?",["True","False"],[["30 > 30",1,"30 is equal to 30, not **more** than 30."],["30 >= 30",0],["0 < 30 <= 30",0],['"30" == 30',1,"A text is never equal to a number."],["5 < 3 < 9",1,"Both parts must be true, and 5 < 3 is false."],['"bag" != "Bag"',0]],"A test with two limits is true only when **both** parts are true."),n("py1.1-convert","Line 1 comes from the keyboard, so leave it as it is. The program crashes. Which line do you repair?",`days = "31"
if days > 30:
    print("Out")
print("Next!")`,2,"if int(days) > 30:","What somebody types is text, and you can’t compare a text with a number. Use `int()` first.","Look at line 1. Is `days` a text or a number?",{err:"TypeError: '>' not supported between instances of 'str' and 'int'",out:`Out
Next!`}),t("py1.2-floor-mod","The lift opens the left door on even floors. What does it print for floor 7?",["`Right door`",["`Left door`","`7 % 2` is 1, so the test is false."],["Both","`else` runs only when the `if` test was false."]],"`% 2` is the rest after dividing by 2. It is 0 for even numbers and 1 for odd numbers.","What is `7 % 2`?",{v:e(`floor = 7
if floor % 2 == 0:
    print("Left door")
else:
    print("Right door")`,{out:"Right door"}),grid:!0}),d("py1.4-if py1.4-indent","Over 30 days, print **Time to go**. Over 7 days, print **Ask around**. Build it, and set the indents too.",`days = 12
if days > 30:
    print("Time to go")
elif days > 7:
    print("Ask around")`,"The lines with tests start at the left edge. The `print` lines are indented by four spaces. After a line that ends with a colon, the next line is indented.","Below each line with a colon, you need one indented line.",{indent:!0,out:"Ask around"}),h("py1.4-if py1.4-compare","The lift can carry **at most** 200 kilos. If `load` is within the limit, print `Going up`.",`if load <= 200:
    print("Going up")`,"`<=` also allows exactly 200. With `<`, a load of 200 would be refused.","Is exactly 200 still allowed?",{given:"load = 200",out:"Going up",need:[{re:"\\bif\\b",say:"Start with a test: you need an `if`."}],keys:["if","load","print("]}),f(["A colon starts a block. Lines indented by **four spaces** belong to it","`if`, `elif`, `else`: the first true test wins, and Python skips the rest","`==` compares, `=` stores","`0 < days < 30` checks both limits"],"Look at the indents. They decide what runs.")]),g=JSON.parse(`{"158zea91c":{"steps":[{"l":0,"f":[{"n":"main","v":[["load","200"]]}],"o":0},{"l":1,"o":0,"b":1},{"l":2,"o":9}],"out":"Going up\\n"},"1dbmef729":{"steps":[{"l":0,"f":[{"n":"main","v":[["floor","7"]]}],"o":0},{"l":1,"o":0,"b":0},{"l":4,"o":11}],"out":"Right door\\n"},"1o95uni23":{"steps":[{"l":0,"f":[{"n":"main","v":[["days","3"]]}],"o":0},{"l":1,"o":0,"b":1},{"l":2,"o":8}],"out":"Waiting\\n"},"4d8yfq1s":{"steps":[{"l":0,"f":[{"n":"main","v":[["days","2"]]}],"o":0},{"l":1,"o":0,"b":0},{"l":3,"o":12}],"out":"Out it goes\\n"},"7mlfex1c":{"steps":[{"l":0,"f":[{"n":"main","v":[["days","40"]]}],"o":0},{"l":1,"o":0,"b":1},{"l":2,"o":12}],"out":"Out it goes\\n"},"9clz61q":{"steps":[{"l":0,"f":[{"n":"main","v":[["days","'31'"]]}],"o":0},{"l":1,"o":0,"b":1},{"l":2,"o":4},{"l":3,"o":10}],"out":"Out\\nNext!\\n"},"fv3ogg1l":{"steps":[{"l":0,"f":[{"n":"main","v":[["days","'31'"]]}],"o":0},{"l":1,"o":0,"e":"exc","err":"TypeError: '>' not supported between instances of 'str' and 'int'"}],"out":"","err":"TypeError: '>' not supported between instances of 'str' and 'int'"},"hda2c61g":{"steps":[{"l":0,"f":[{"n":"main","v":[["tag","'duck'"]]}],"o":0},{"l":1,"o":0,"b":1},{"l":2,"o":9}],"out":"Found it\\n"},"l3g4xh2e":{"steps":[{"l":0,"f":[{"n":"main","v":[["days","12"]]}],"o":0},{"l":1,"o":0,"b":0},{"l":3,"o":0,"b":1},{"l":4,"o":11}],"out":"Ask around\\n"},"mfupl12r":{"steps":[{"l":0,"f":[{"n":"main","v":[["days","12"]]}],"o":0},{"l":1,"o":0,"b":0},{"l":3,"o":0,"b":1},{"l":4,"o":8}],"out":"Waiting\\n"}}`);export{c as default,g as traces};
