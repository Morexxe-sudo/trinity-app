import{H as e,I as n}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const i=e("py4-puzzles","P4.0",[n("The Broken Thermometer","thermometer",1,`EXAMPLE = """12.5
err
13,5
999

10"""
TEXT = """999.0
10.0
6.1
28,2
-4.6
33,9
err
33.2
5,0
17.8

999.0
err
n/a
err

5,4
-4,0
12.0
-2.8
999.0
-273.5
4.0
err
10.7
5.9
err
n/a
22.9
21.6"""`,["A thermometer writes one value per line. But some lines are empty, some contain words, and some have a comma: `13,5`. Write `part1(text)`: how many lines can’t be changed into a number with `float`, just as they are? For `EXAMPLE`, it is `3`: `err`, `13,5` and the empty line.",`def part1(text):
    bad = 0
    for line in text.splitlines():
        try:
            float(line)
        except ValueError:
            bad += 1
    return bad`,"You don’t have to know what a number can look like. Just try it, and count the errors. Python knows the rules better than any `if`.","Don’t check the characters. Let `float` decide.",{"part1(EXAMPLE)":"3","part1(TEXT)":"14"}],["Now repair what you can: a comma becomes a point. Leave out everything that still isn’t a number, and all values below −40 or above 60. Write `part2(text)`: the mean of the rest, rounded to 1 digit. For `EXAMPLE`, it is `12.0`.",`def part2(text):
    good = []
    for line in text.splitlines():
        try:
            t = float(line.replace(",", "."))
        except ValueError:
            continue
        if -40 <= t <= 60:
            good.append(t)
    return round(sum(good) / len(good), 1)`,"Two kinds of bad data: a value that can’t be read raises an error, but `999` looks like a normal number. You need `try` for the first kind and an `if` for the second.","`try` around one line only, then `continue`. The check of the limits comes after it.",{"part2(EXAMPLE)":"12.0","part2(TEXT)":"12.1"}]),n("The Money Box","coin",2,`EXAMPLE = """+ 50
- 20
- 40
+ 5"""
TEXT = """+ 23
+ 26
+ 62
+ 20
+ 63
+ 22
+ 40
- 195
+ 62
+ 20
+ 45
- 247
+ 45
- 176
+ 89
- 85
+ 20
- 31
+ 37
- 33
+ 70
+ 18
+ 80
+ 29
- 72
- 183"""
MIXED = """+ 90
- 30
+ 12
? 7
- 500"""`,["Each line puts money in (`+ 50`) or takes money out (`- 20`). You can’t take out more than there is: such a line changes nothing. The box is empty at the start. Write `part1(text)`: how much money is in the box at the end? For `EXAMPLE`, it is `35`: the `- 40` isn’t possible.",`def part1(text):
    money = 0
    for line in text.splitlines():
        sign, n = line.split()
        n = int(n)
        if sign == "+":
            money += n
        elif n <= money:
            money -= n
    return money`,"The check must come **before** you change the number. If you subtract first, you have to repair it later.","For a minus, first ask: is there enough money?",{"part1(EXAMPLE)":"35","part1(TEXT)":"179"}],["Ignoring such lines is dangerous, because nobody notices. Write `part2(text)`. It stops at the first impossible line with a `ValueError`. The message is `line 3: not enough money`. If the sign is neither `+` nor `-`, it is `line 3: unknown sign`. If everything is fine, return the money. For `EXAMPLE`, it stops in line 3.",`def part2(text):
    money = 0
    for nr, line in enumerate(text.splitlines(), 1):
        sign, n = line.split()
        if sign not in "+-":
            raise ValueError(f"line {nr}: unknown sign")
        if sign == "-" and int(n) > money:
            raise ValueError(f"line {nr}: not enough money")
        money += int(n) if sign == "+" else -int(n)
    return money`,"A good error message says **where** and **what**. With `line 3`, somebody can repair the file in ten seconds.","`enumerate(..., 1)` counts the lines from 1. Check first, then change the money.",{"tell(EXAMPLE)":"'line 3: not enough money'","tell(TEXT)":"'line 12: not enough money'","tell(MIXED)":"'line 4: unknown sign'",'tell("+ 5\\n- 5")':"0"},`def tell(text):
    try:
        return part2(text)
    except ValueError as e:
        return str(e)`]),n("The Check Digit","scanner",3,`EXAMPLE = """40170725
96385074
12345678"""
TEXT = """17938761
45029226
26108907
42469315
49964677
31879736
74137794
09803971
60329878
34908839
20859824
98035243
70414615
57582115
12724213
45503061
10248454
78674981
92304302
44444112
94268805
35607633
49502763
89879016"""
HOLES = """7181?195
7?640292
8?657358
8824?245
?7138323
1145?222
2?590718"""`,["On every product, there is a code with a **check digit** at the end. Multiply the digits by 3, 1, 3, 1 and so on, from left to right, and add them up. If the sum can be divided by 10, the code is right. Write `part1(text)`: how many codes are right? For `EXAMPLE`, it is `2`.",`def ok(code):
    total = sum(int(d) * (1 if i % 2 else 3)
                for i, d in enumerate(code))
    return total % 10 == 0

def part1(text):
    return sum(ok(c) for c in text.split())`,"For `40170725`: 12 + 0 + 3 + 7 + 0 + 7 + 6 + 5 = 40, so this one is right. The check digit finds every single wrong digit. That is why the till beeps only when it has read the code correctly.","`enumerate` gives you the position. At the positions 0, 2, 4 …, multiply by 3.",{"part1(EXAMPLE)":"2","part1(TEXT)":"18"}],["On some old packets, one digit can’t be read: `4?170725`. Because of the check digit, you can still find it. Write `part2(text)`: a list with all **repaired** codes. For `\"9638?074\"`, it is `['96385074']`.",`def part2(text):
    fixed = []
    for code in text.split():
        for d in "0123456789":
            if ok(code.replace("?", d)):
                fixed.append(code.replace("?", d))
    return fixed`,"Trying all ten digits is the simplest way, and exactly one of them fits: 1 and 3 have no common divisor with 10. Barcode scanners use the same idea.","There are only ten possible digits. And you already have a function that checks a code.",{'part2("9638?074")':"['96385074']","part2(HOLES)":"['71810195', '76640292', '86657358', '88243245', '77138323', '11453222', '22590718']"}])]),a=JSON.parse(`{"10cp54jpp":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'+ 50\\\\n- 20\\\\n- 40\\\\n+ 5'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'+ 50\\\\n- 20\\\\n- 40\\\\n+ 5'"],["TEXT","'+ 23\\\\n+ 26\\\\n+ 62\\\\n+ 20\\\\n+ 63\\\\n+ 22\\\\…'"]]}],"o":0},{"l":30,"f":[{"n":"main","v":[["EXAMPLE","'+ 50\\\\n- 20\\\\n- 40\\\\n+ 5'"],["TEXT","'+ 23\\\\n+ 26\\\\n+ 62\\\\n+ 20\\\\n+ 63\\\\n+ 22\\\\…'"],["MIXED","'+ 90\\\\n- 30\\\\n+ 12\\\\n? 7\\\\n- 500'"]]}],"o":0},{"l":35,"f":[{"n":"main","v":[["EXAMPLE","'+ 50\\\\n- 20\\\\n- 40\\\\n+ 5'"],["TEXT","'+ 23\\\\n+ 26\\\\n+ 62\\\\n+ 20\\\\n+ 63\\\\n+ 22\\\\…'"],["MIXED","'+ 90\\\\n- 30\\\\n+ 12\\\\n? 7\\\\n- 500'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}},{"l":46,"f":[{"n":"main","v":[["EXAMPLE","'+ 50\\\\n- 20\\\\n- 40\\\\n+ 5'"],["TEXT","'+ 23\\\\n+ 26\\\\n+ 62\\\\n+ 20\\\\n+ 63\\\\n+ 22\\\\…'"],["MIXED","'+ 90\\\\n- 30\\\\n+ 12\\\\n? 7\\\\n- 500'"],["part1",{"r":"1"}],["part2",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part2"}}},{"l":56,"f":[{"n":"main","v":[["EXAMPLE","'+ 50\\\\n- 20\\\\n- 40\\\\n+ 5'"],["TEXT","'+ 23\\\\n+ 26\\\\n+ 62\\\\n+ 20\\\\n+ 63\\\\n+ 22\\\\…'"],["MIXED","'+ 90\\\\n- 30\\\\n+ 12\\\\n? 7\\\\n- 500'"],["part1",{"r":"1"}],["part2",{"r":"2"}],["tell",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"tell"}}}],"out":""},"15n56u7ko":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'40170725\\\\n96385074\\\\n12345678'"]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["EXAMPLE","'40170725\\\\n96385074\\\\n12345678'"],["TEXT","'17938761\\\\n45029226\\\\n26108907\\\\n42469…'"]]}],"o":0},{"l":27,"f":[{"n":"main","v":[["EXAMPLE","'40170725\\\\n96385074\\\\n12345678'"],["TEXT","'17938761\\\\n45029226\\\\n26108907\\\\n42469…'"],["HOLES","'7181?195\\\\n7?640292\\\\n8?657358\\\\n8824?…'"]]}],"o":0},{"l":34,"f":[{"n":"main","v":[["EXAMPLE","'40170725\\\\n96385074\\\\n12345678'"],["TEXT","'17938761\\\\n45029226\\\\n26108907\\\\n42469…'"],["HOLES","'7181?195\\\\n7?640292\\\\n8?657358\\\\n8824?…'"],["ok",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"ok"}}},{"l":39,"f":[{"n":"main","v":[["EXAMPLE","'40170725\\\\n96385074\\\\n12345678'"],["TEXT","'17938761\\\\n45029226\\\\n26108907\\\\n42469…'"],["HOLES","'7181?195\\\\n7?640292\\\\n8?657358\\\\n8824?…'"],["ok",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":42,"f":[{"n":"main","v":[["EXAMPLE","'40170725\\\\n96385074\\\\n12345678'"],["TEXT","'17938761\\\\n45029226\\\\n26108907\\\\n42469…'"],["HOLES","'7181?195\\\\n7?640292\\\\n8?657358\\\\n8824?…'"],["ok",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"1wk45k5f1":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'40170725\\\\n96385074\\\\n12345678'"]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["EXAMPLE","'40170725\\\\n96385074\\\\n12345678'"],["TEXT","'17938761\\\\n45029226\\\\n26108907\\\\n42469…'"]]}],"o":0},{"l":27,"f":[{"n":"main","v":[["EXAMPLE","'40170725\\\\n96385074\\\\n12345678'"],["TEXT","'17938761\\\\n45029226\\\\n26108907\\\\n42469…'"],["HOLES","'7181?195\\\\n7?640292\\\\n8?657358\\\\n8824?…'"]]}],"o":0},{"l":34,"f":[{"n":"main","v":[["EXAMPLE","'40170725\\\\n96385074\\\\n12345678'"],["TEXT","'17938761\\\\n45029226\\\\n26108907\\\\n42469…'"],["HOLES","'7181?195\\\\n7?640292\\\\n8?657358\\\\n8824?…'"],["ok",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"ok"}}},{"l":39,"f":[{"n":"main","v":[["EXAMPLE","'40170725\\\\n96385074\\\\n12345678'"],["TEXT","'17938761\\\\n45029226\\\\n26108907\\\\n42469…'"],["HOLES","'7181?195\\\\n7?640292\\\\n8?657358\\\\n8824?…'"],["ok",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""},"1yh9pvth8":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'12.5\\\\nerr\\\\n13,5\\\\n999\\\\n\\\\n10'"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["EXAMPLE","'12.5\\\\nerr\\\\n13,5\\\\n999\\\\n\\\\n10'"],["TEXT","'999.0\\\\n10.0\\\\n6.1\\\\n28,2\\\\n-4.6\\\\n33,9\\\\…'"]]}],"o":0},{"l":36,"f":[{"n":"main","v":[["EXAMPLE","'12.5\\\\nerr\\\\n13,5\\\\n999\\\\n\\\\n10'"],["TEXT","'999.0\\\\n10.0\\\\n6.1\\\\n28,2\\\\n-4.6\\\\n33,9\\\\…'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}},{"l":45,"f":[{"n":"main","v":[["EXAMPLE","'12.5\\\\nerr\\\\n13,5\\\\n999\\\\n\\\\n10'"],["TEXT","'999.0\\\\n10.0\\\\n6.1\\\\n28,2\\\\n-4.6\\\\n33,9\\\\…'"],["part1",{"r":"1"}],["part2",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part2"}}}],"out":""},"6h5x709p":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'12.5\\\\nerr\\\\n13,5\\\\n999\\\\n\\\\n10'"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["EXAMPLE","'12.5\\\\nerr\\\\n13,5\\\\n999\\\\n\\\\n10'"],["TEXT","'999.0\\\\n10.0\\\\n6.1\\\\n28,2\\\\n-4.6\\\\n33,9\\\\…'"]]}],"o":0},{"l":36,"f":[{"n":"main","v":[["EXAMPLE","'12.5\\\\nerr\\\\n13,5\\\\n999\\\\n\\\\n10'"],["TEXT","'999.0\\\\n10.0\\\\n6.1\\\\n28,2\\\\n-4.6\\\\n33,9\\\\…'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}}],"out":""},"t55265cg":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'+ 50\\\\n- 20\\\\n- 40\\\\n+ 5'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'+ 50\\\\n- 20\\\\n- 40\\\\n+ 5'"],["TEXT","'+ 23\\\\n+ 26\\\\n+ 62\\\\n+ 20\\\\n+ 63\\\\n+ 22\\\\…'"]]}],"o":0},{"l":30,"f":[{"n":"main","v":[["EXAMPLE","'+ 50\\\\n- 20\\\\n- 40\\\\n+ 5'"],["TEXT","'+ 23\\\\n+ 26\\\\n+ 62\\\\n+ 20\\\\n+ 63\\\\n+ 22\\\\…'"],["MIXED","'+ 90\\\\n- 30\\\\n+ 12\\\\n? 7\\\\n- 500'"]]}],"o":0},{"l":35,"f":[{"n":"main","v":[["EXAMPLE","'+ 50\\\\n- 20\\\\n- 40\\\\n+ 5'"],["TEXT","'+ 23\\\\n+ 26\\\\n+ 62\\\\n+ 20\\\\n+ 63\\\\n+ 22\\\\…'"],["MIXED","'+ 90\\\\n- 30\\\\n+ 12\\\\n? 7\\\\n- 500'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}}],"out":""}}`);export{i as default,a as traces};
