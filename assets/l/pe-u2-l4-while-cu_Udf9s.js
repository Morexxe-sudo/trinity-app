import{l,t as o,v as n,c as t,x as e,w as s,A as i,s as r,y as a,z as h,d as u}from"../make-Kd3lsVqR.js";import{l as f}from"../loopchart-BXsG-TXJ.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const w=l("pe-u2-l4-while","Until It’s Right","while, break, continue, and a guessing game.","P1.5",[o("","Dustin is a robot vacuum. Each room uses 30 % of his battery. What does this print?","3","The battery goes 100, 70, 40, 10. With 10 % left the test is false, so three rooms are clean.","Start at 100 and take away 30 each time. When do you have less than 30?",{v:n(`power = 100
rooms = 0
while power >= 30:
    power -= 30
    rooms += 1
print(rooms)`,{out:"3"})}),t("py1.5-while","`while` tests **before** every turn. Follow the program. The battery starts at 70 %.",{...f({init:["`power = 70`"],cond:"`power >= 30`?",body:["`power -= 30`"],after:"`print(power)`"}),trace:[{at:"init0",note:"power is 70"},{at:"cond",note:"70 >= 30: yes"},{at:"body0",note:"power is 40"},{at:"cond",note:"40 >= 30: yes"},{at:"body0",note:"power is 10"},{at:"cond",note:"10 >= 30: no"},{at:"after",note:"prints 10"}]},"Test, run the block, test again."),e("py1.5-while","The lift should go up to floor 5. Which sign is missing?",`floor = 1
while floor < 5:
    floor ⟦+=⟧ 1
print("Floor", floor)`,["-=","==","*="],"Something inside the loop must bring `floor` closer to 5. With `*=`, 1 times 1 is always 1, so the loop never ends. With `-=`, the lift goes down for ever.","Which sign makes `floor` bigger on every turn?",{out:"Floor 5"}),s("py1.5-while","The lift should print 3, 2, 1 and then Ground. It leaves out 1. Which line is wrong?",`floor = 3
while floor > 1:
    print(floor)
    floor -= 1
print("Ground")`,2,"while floor > 0:","When `floor` is 1, the test `1 > 1` is false. So the loop ends before it prints 1.","Is the test true or false when `floor` is 1?",{wrong:`3
2
Ground`,out:`3
2
1
Ground`}),t("py1.5-break-continue","Python has no `do … while`. Use `while True` and leave the loop with `break`.",i(`int kilos = 40;
do {
  kilos -= 5;
} while (kilos > 20);`,`kilos = 40
while True:
    kilos -= 5
    if kilos <= 20:
        break`,[[[1],1],[[2],2],[[3],3],[[4],4]]),"`break` ends the loop immediately.",{gate:!0}),o("py1.5-break-continue","What is the **last** number this prints?","3","When `n` is 4, `break` ends the loop immediately. The `print` below it doesn’t run for 4.","Does the line after `break` still run when `n` is 4?",{v:n(`for n in range(1, 10):
    if n == 4:
        break
    print(n)`,{out:`1
2
3`}),sure:!0,role:"miscon"}),e("py1.5-break-continue","The lift should skip floor 4, but still go to 5 and 6.",`for floor in range(1, 7):
    if floor == 4:
        ⟦continue⟧
    print(floor)`,["break","return"],"`continue` skips the rest of **this** turn and starts the next one. `break` would end the whole loop.","Should the loop end at 4, or only skip that number?",{out:`1
2
3
5
6`}),r("py1.5-for py1.5-while","Which loop fits each job, `for` or `while`?",{for:["Print every letter of a tag","Say “hello” ten times","Check the floors 1 to 9"],while:["Ask until the PIN is right","Clean until the battery is low"]},"Use `for` when you go through items, or when you know how many turns you need. Use `while` when you repeat until something happens.","Look for the word “until”."),a("py1.5-while py1.4-if","The program guesses a day and starts at 1. If the guess is under 12, it adds **4**. Otherwise it takes away **1**. It prints each new guess.",`guess = 1
while guess != 12:
    if guess < 12:
        guess += 4
    else:
        guess -= 1
    print(guess)`,"The guesses are 5, 9, 13, 12. The loop ends when the guess is 12.","Which line runs on every turn? Which lines depend on the test?",{indent:!0,out:`5
9
13
12`}),o("py1.1-concat","A PIN needs four characters. What does this print?","7000",'`pin` is text, so `+=` adds a `"0"` at the end. The loop stops when the length is 4.',"Is `pin` a number or a text?",{v:n(`pin = "7"
while len(pin) < 4:
    pin += "0"
print(pin)`,{out:"7000"})}),h("py1.5-while py1.5-input","A guessing game: `day` is a secret number from 1 to 30, chosen from your name. Write the loop: until `guess` is right, ask for a day. Then press **Run** and play.",`while guess != day:
    guess = int(input("Day? "))`,"The loop doesn’t know how many turns it needs. It stops when the guess is right. Type another name to get another secret day.","Repeat **while** `guess` is not equal to `day`. Inside, ask with `input()` and turn the answer into a number.",{given:`import random
random.seed(input("Name? "))
day = random.randint(1, 30)
guess = 0`,then:`    if guess < day:
        print("Higher")
    elif guess > day:
        print("Lower")
print("Found it!")`,typed:["Noor","29","19","23"],out:`Name? Noor
Day? 29
Lower
Day? 19
Higher
Day? 23
Found it!`,need:[{re:"\\bwhile\\b",say:"Use a `while` loop to ask again and again."}],keys:["while","guess","day","int(","input("]}),u(["`while` repeats as long as its test is true. Something inside the loop must change","`break` ends the loop, `continue` skips to the next turn","Use `while True:` with `break` when the block must run at least once"],"A loop never ends? Check what changes inside it.",{play:"guess"})]),g=JSON.parse(`{"1bccfjj34":{"steps":[{"l":0,"f":[{"n":"main","v":[["guess","1"]]}],"o":0},{"l":1,"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1],"b":1},{"l":3,"f":[{"n":"main","v":[["guess","5"]]}],"o":0,"t":[1,1]},{"l":6,"o":2,"t":[1,1]},{"l":1,"o":2,"t":[1,2],"b":1},{"l":2,"o":2,"t":[1,2],"b":1},{"l":3,"f":[{"n":"main","v":[["guess","9"]]}],"o":2,"t":[1,2]},{"l":6,"o":4,"t":[1,2]},{"l":1,"o":4,"t":[1,3],"b":1},{"l":2,"o":4,"t":[1,3],"b":1},{"l":3,"f":[{"n":"main","v":[["guess","13"]]}],"o":4,"t":[1,3]},{"l":6,"o":7,"t":[1,3]},{"l":1,"o":7,"t":[1,4],"b":1},{"l":2,"o":7,"t":[1,4],"b":0},{"l":5,"f":[{"n":"main","v":[["guess","12"]]}],"o":7,"t":[1,4]},{"l":6,"o":10,"t":[1,4]},{"l":1,"o":10,"b":0}],"out":"5\\n9\\n13\\n12\\n"},"1lihp982c":{"steps":[{"l":0,"f":[{"n":"main","v":[["power","100"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["power","100"],["rooms","0"]]}],"o":0},{"l":2,"o":0,"t":[2,1],"b":1},{"l":3,"f":[{"n":"main","v":[["power","70"],["rooms","0"]]}],"o":0,"t":[2,1]},{"l":4,"f":[{"n":"main","v":[["power","70"],["rooms","1"]]}],"o":0,"t":[2,1]},{"l":2,"o":0,"t":[2,2],"b":1},{"l":3,"f":[{"n":"main","v":[["power","40"],["rooms","1"]]}],"o":0,"t":[2,2]},{"l":4,"f":[{"n":"main","v":[["power","40"],["rooms","2"]]}],"o":0,"t":[2,2]},{"l":2,"o":0,"t":[2,3],"b":1},{"l":3,"f":[{"n":"main","v":[["power","10"],["rooms","2"]]}],"o":0,"t":[2,3]},{"l":4,"f":[{"n":"main","v":[["power","10"],["rooms","3"]]}],"o":0,"t":[2,3]},{"l":2,"o":0,"b":0},{"l":5,"o":2}],"out":"3\\n"},"1ljo5qc22":{"steps":[{"l":0,"f":[{"n":"main","v":[["floor","3"]]}],"o":0},{"l":1,"o":0,"t":[1,1],"b":1},{"l":2,"o":2,"t":[1,1]},{"l":3,"f":[{"n":"main","v":[["floor","2"]]}],"o":2,"t":[1,1]},{"l":1,"o":2,"t":[1,2],"b":1},{"l":2,"o":4,"t":[1,2]},{"l":3,"f":[{"n":"main","v":[["floor","1"]]}],"o":4,"t":[1,2]},{"l":1,"o":4,"t":[1,3],"b":1},{"l":2,"o":6,"t":[1,3]},{"l":3,"f":[{"n":"main","v":[["floor","0"]]}],"o":6,"t":[1,3]},{"l":1,"o":6,"b":0},{"l":4,"o":13}],"out":"3\\n2\\n1\\nGround\\n"},"1qy4uuw1j":{"steps":[{"l":0,"f":[{"n":"main","v":[["pin","'7'"]]}],"o":0},{"l":1,"o":0,"t":[1,1],"b":1},{"l":2,"f":[{"n":"main","v":[["pin","'70'"]]}],"o":0,"t":[1,1]},{"l":1,"o":0,"t":[1,2],"b":1},{"l":2,"f":[{"n":"main","v":[["pin","'700'"]]}],"o":0,"t":[1,2]},{"l":1,"o":0,"t":[1,3],"b":1},{"l":2,"f":[{"n":"main","v":[["pin","'7000'"]]}],"o":0,"t":[1,3]},{"l":1,"o":0,"b":0},{"l":3,"o":5}],"out":"7000\\n"},"1r5v4r01r":{"steps":[{"l":0,"f":[{"n":"main","v":[["floor","1"]]}],"o":0},{"l":1,"o":0,"t":[1,1],"b":1},{"l":2,"f":[{"n":"main","v":[["floor","2"]]}],"o":0,"t":[1,1]},{"l":1,"o":0,"t":[1,2],"b":1},{"l":2,"f":[{"n":"main","v":[["floor","3"]]}],"o":0,"t":[1,2]},{"l":1,"o":0,"t":[1,3],"b":1},{"l":2,"f":[{"n":"main","v":[["floor","4"]]}],"o":0,"t":[1,3]},{"l":1,"o":0,"t":[1,4],"b":1},{"l":2,"f":[{"n":"main","v":[["floor","5"]]}],"o":0,"t":[1,4]},{"l":1,"o":0,"b":0},{"l":3,"o":8}],"out":"Floor 5\\n"},"68a7fp22":{"steps":[{"l":0,"f":[{"n":"main","v":[["floor","3"]]}],"o":0},{"l":1,"o":0,"t":[1,1],"b":1},{"l":2,"o":2,"t":[1,1]},{"l":3,"f":[{"n":"main","v":[["floor","2"]]}],"o":2,"t":[1,1]},{"l":1,"o":2,"t":[1,2],"b":1},{"l":2,"o":4,"t":[1,2]},{"l":3,"f":[{"n":"main","v":[["floor","1"]]}],"o":4,"t":[1,2]},{"l":1,"o":4,"b":0},{"l":4,"o":11}],"out":"3\\n2\\nGround\\n"},"8o12id72":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":11},{"l":2,"f":[{"n":"main","v":[["day","23"]]}],"o":11},{"l":3,"f":[{"n":"main","v":[["day","23"],["guess","0"]]}],"o":11},{"l":4,"o":11,"t":[4,1],"b":1},{"l":5,"f":[{"n":"main","v":[["day","23"],["guess","29"]]}],"o":19,"t":[4,1]},{"l":6,"o":19,"t":[4,1],"b":0},{"l":8,"o":19,"t":[4,1],"b":1},{"l":9,"o":25,"t":[4,1]},{"l":4,"o":25,"t":[4,2],"b":1},{"l":5,"f":[{"n":"main","v":[["day","23"],["guess","19"]]}],"o":33,"t":[4,2]},{"l":6,"o":33,"t":[4,2],"b":1},{"l":7,"o":40,"t":[4,2]},{"l":4,"o":40,"t":[4,3],"b":1},{"l":5,"f":[{"n":"main","v":[["day","23"],["guess","23"]]}],"o":48,"t":[4,3]},{"l":6,"o":48,"t":[4,3],"b":0},{"l":8,"o":48,"t":[4,3],"b":0},{"l":4,"o":48,"b":0},{"l":10,"o":58}],"out":"Name? Noor\\nDay? 29\\nLower\\nDay? 19\\nHigher\\nDay? 23\\nFound it!\\n"},"xf7d6d26":{"steps":[{"l":0,"f":[{"n":"main","v":[["floor","1"]]}],"o":0,"t":[0,1],"b":1},{"l":1,"o":0,"t":[0,1],"b":0},{"l":3,"o":2,"t":[0,1]},{"l":0,"f":[{"n":"main","v":[["floor","2"]]}],"o":2,"t":[0,2],"b":1},{"l":1,"o":2,"t":[0,2],"b":0},{"l":3,"o":4,"t":[0,2]},{"l":0,"f":[{"n":"main","v":[["floor","3"]]}],"o":4,"t":[0,3],"b":1},{"l":1,"o":4,"t":[0,3],"b":0},{"l":3,"o":6,"t":[0,3]},{"l":0,"f":[{"n":"main","v":[["floor","4"]]}],"o":6,"t":[0,4],"b":1},{"l":1,"o":6,"t":[0,4],"b":1},{"l":2,"o":6,"t":[0,4]},{"l":0,"f":[{"n":"main","v":[["floor","5"]]}],"o":6,"t":[0,5],"b":1},{"l":1,"o":6,"t":[0,5],"b":0},{"l":3,"o":8,"t":[0,5]},{"l":0,"f":[{"n":"main","v":[["floor","6"]]}],"o":8,"t":[0,6],"b":1},{"l":1,"o":8,"t":[0,6],"b":0},{"l":3,"o":10,"t":[0,6]},{"l":0,"o":10,"b":0}],"out":"1\\n2\\n3\\n5\\n6\\n"},"yh00nf1s":{"steps":[{"l":0,"f":[{"n":"main","v":[["n","1"]]}],"o":0,"t":[0,1],"b":1},{"l":1,"o":0,"t":[0,1],"b":0},{"l":3,"o":2,"t":[0,1]},{"l":0,"f":[{"n":"main","v":[["n","2"]]}],"o":2,"t":[0,2],"b":1},{"l":1,"o":2,"t":[0,2],"b":0},{"l":3,"o":4,"t":[0,2]},{"l":0,"f":[{"n":"main","v":[["n","3"]]}],"o":4,"t":[0,3],"b":1},{"l":1,"o":4,"t":[0,3],"b":0},{"l":3,"o":6,"t":[0,3]},{"l":0,"f":[{"n":"main","v":[["n","4"]]}],"o":6,"t":[0,4],"b":1},{"l":1,"o":6,"t":[0,4],"b":1},{"l":2,"o":6,"t":[0,4]}],"out":"1\\n2\\n3\\n"}}`);export{w as default,g as traces};
