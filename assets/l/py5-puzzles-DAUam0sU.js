import{H as e,I as n}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const a=e("py5-puzzles","P5.0",[n("The Lost Vacuum","vacuum",2,`EXAMPLE = """F3 R F2 R F5"""
TEXT = """F2 L F1 L F4 L F1 L F3 R F5 R F4
R F1 R F4 L F6 R F1 R F2 L F3 R
F2 R F2 L F4 R F2 L F3 R F1 R F2
L F4 L F6 L F6 R F1 R F6 R F6 R
F6 R F2 R F6 L F4 R F2 L F4 L F1
L F4 R F5 R F2 R F6 L F6 R F3 R
F5 L F5 R F6 R F6 L F1 R F2 R F2
R F4 L F4"""`,["A robot vacuum cleaner starts at (0, 0) and looks up. `F3` means: 3 steps forward. `L` and `R` turn it to the left or right. Write `part1(text)`: how far is it from the start at the end, counted as steps sideways plus steps up or down? For `EXAMPLE`, it is `4`.",`class Robot:
    def __init__(self):
        self.x = self.y = 0
        self.dx, self.dy = 0, 1
        self.seen = {(0, 0)}

    def do(self, c):
        if c == "R":
            self.dx, self.dy = self.dy, -self.dx
        elif c == "L":
            self.dx, self.dy = -self.dy, self.dx
        else:
            for _ in range(int(c[1:])):
                self.x += self.dx
                self.y += self.dy
                self.seen.add((self.x, self.y))

def drive(text):
    r = Robot()
    for c in text.split():
        r.do(c)
    return r

def part1(text):
    r = drive(text)
    return abs(r.x) + abs(r.y)`,"Two numbers are enough for the direction. A turn to the right makes `(dx, dy)` into `(dy, -dx)`. You don’t need a list of directions.","Save the position and the direction. `(0, 1)` is up. What is the direction after `R`?",{"part1(EXAMPLE)":"4","part1(TEXT)":"26"}],["Each place where the robot has been is clean, also the start. Write `part2(text)`: how many **different** places are clean? For `EXAMPLE`, it is `11`.",`def part2(text):
    return len(drive(text).seen)`,"A set counts every place only once. If your robot is an object, one more attribute is enough.","Go every step one by one, and remember the places. Which collection keeps each value only once?",{"part2(EXAMPLE)":"11","part2(TEXT)":"136"}]),n("Three Cooks","noodles",2,`EXAMPLE = """0 5
1 4
2 2
3 3"""
TEXT = """0 12
0 10
0 9
2 2
6 8
9 6
11 8
11 11
14 7
15 8
19 10
23 3
25 9
28 8
32 7
36 7
37 5
39 9
42 4
46 10
47 7
51 4
55 7
58 12
62 5
64 10"""`,["Each line is an order: the minute in which it arrives, and how many minutes it takes to cook. **One** cook prepares the orders in this sequence, one after the other. Write `part1(text)`: in which minute is the last order ready? For `EXAMPLE`, it is `14`.",`def orders(text):
    return [tuple(map(int, line.split()))
            for line in text.splitlines()]

def part1(text):
    free = 0
    for at, takes in orders(text):
        free = max(free, at) + takes
    return free`,"The cook starts when two things are true: the order is there, and the last dish is ready. So the start is the later one of the two.","When can the cook start an order? What if the cook is still busy? And what if there is nothing to do?",{"part1(EXAMPLE)":"14","part1(TEXT)":"198"}],["Now there are **three** cooks. Each order, in the same sequence, goes to the cook who is free first. Write `part2(text)`: what is the longest time that an order must wait before a cook starts with it? For `EXAMPLE`, it is `1`. (Start with 3 cooks. The list has one time for each.)",`def part2(text):
    free, longest = [0, 0, 0], 0
    for at, takes in orders(text):
        i = free.index(min(free))
        start = max(free[i], at)
        longest = max(longest, start - at)
        free[i] = start + takes
    return longest`,"The state is a list with three numbers: when each cook is free again. `free.index(min(free))` finds the right one.","For each cook, remember the minute in which they are free again. Who gets the next order?",{"part2(EXAMPLE)":"1","part2(TEXT)":"7"}]),n("The Last Chair","sofa",3,`EXAMPLE = """Ana Bo Cem Dora Eli
3"""
TEXT = """Ana Bo Cem Dora Eli Finn Greta Hugo Ida
Jon Kim Lou Mia Nils Oma Pia Quin Rosa
7"""`,["Children sit in a circle. The last line is a number `k`. Start with the first child and count to `k`: this child must go. Then go on with the **next** child, again from 1. Write `part1(text)`: who is the last child? For `EXAMPLE`, it is `'Dora'`.",`def last(names, k):
    names, i = list(names), 0
    while len(names) > 1:
        i = (i + k - 1) % len(names)
        names.pop(i)
    return names[0]

def part1(text):
    *names, k = text.split()
    return last(names, int(k))`,"After `pop(i)`, the next child already has the index `i`. So you add only `k - 1`. The `%` makes a circle out of the list.","In a circle, you use `%`. After a child has gone, which index does the next one have?",{"part1(EXAMPLE)":"'Dora'","part1(TEXT)":"'Ida'"}],["The first child may choose the number `k`. Write `part2(text)`: what is the smallest `k` from 1 with which the **first** child stays until the end? The number in the text doesn’t matter now. For `EXAMPLE`, it is `4`.",`def part2(text):
    *names, _ = text.split()
    k = 1
    while last(names, k) != names[0]:
        k += 1
    return k`,"Trying is allowed here: a computer needs no time for a few hundred games. For big circles, there is a formula (the Josephus problem).","Use your function from the first part again. Try `k = 1`, `k = 2`, and so on.",{"part2(EXAMPLE)":"4","part2(TEXT)":"20"}])]),i=JSON.parse(`{"10vwwzoa3":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'Ana Bo Cem Dora Eli\\\\n3'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["EXAMPLE","'Ana Bo Cem Dora Eli\\\\n3'"],["TEXT","'Ana Bo Cem Dora Eli Finn Greta Hugo…'"]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["EXAMPLE","'Ana Bo Cem Dora Eli\\\\n3'"],["TEXT","'Ana Bo Cem Dora Eli Finn Greta Hugo…'"],["last",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"last"}}},{"l":12,"f":[{"n":"main","v":[["EXAMPLE","'Ana Bo Cem Dora Eli\\\\n3'"],["TEXT","'Ana Bo Cem Dora Eli Finn Greta Hugo…'"],["last",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""},"17coto0b1":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'0 5\\\\n1 4\\\\n2 2\\\\n3 3'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'0 5\\\\n1 4\\\\n2 2\\\\n3 3'"],["TEXT","'0 12\\\\n0 10\\\\n0 9\\\\n2 2\\\\n6 8\\\\n9 6\\\\n11 …'"]]}],"o":0},{"l":30,"f":[{"n":"main","v":[["EXAMPLE","'0 5\\\\n1 4\\\\n2 2\\\\n3 3'"],["TEXT","'0 12\\\\n0 10\\\\n0 9\\\\n2 2\\\\n6 8\\\\n9 6\\\\n11 …'"],["orders",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"orders"}}},{"l":34,"f":[{"n":"main","v":[["EXAMPLE","'0 5\\\\n1 4\\\\n2 2\\\\n3 3'"],["TEXT","'0 12\\\\n0 10\\\\n0 9\\\\n2 2\\\\n6 8\\\\n9 6\\\\n11 …'"],["orders",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""},"4eou8zqd":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'F3 R F2 R F5'"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["EXAMPLE","'F3 R F2 R F5'"],["TEXT","'F2 L F1 L F4 L F1 L F3 R F5 R F4\\\\nR…'"]]}],"o":0},{"l":9,"f":[{"n":"main","v":[["EXAMPLE","'F3 R F2 R F5'"],["TEXT","'F2 L F1 L F4 L F1 L F3 R F5 R F4\\\\nR…'"],["Robot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Robot"}}},{"l":26,"f":[{"n":"main","v":[["EXAMPLE","'F3 R F2 R F5'"],["TEXT","'F2 L F1 L F4 L F1 L F3 R F5 R F4\\\\nR…'"],["Robot",{"r":"1"}],["drive",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"drive"}}},{"l":32,"f":[{"n":"main","v":[["EXAMPLE","'F3 R F2 R F5'"],["TEXT","'F2 L F1 L F4 L F1 L F3 R F5 R F4\\\\nR…'"],["Robot",{"r":"1"}],["drive",{"r":"2"}],["part1",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part1"}}},{"l":36,"f":[{"n":"main","v":[["EXAMPLE","'F3 R F2 R F5'"],["TEXT","'F2 L F1 L F4 L F1 L F3 R F5 R F4\\\\nR…'"],["Robot",{"r":"1"}],["drive",{"r":"2"}],["part1",{"r":"3"}],["part2",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"part2"}}}],"out":""},"lgpw0jdi":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'Ana Bo Cem Dora Eli\\\\n3'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["EXAMPLE","'Ana Bo Cem Dora Eli\\\\n3'"],["TEXT","'Ana Bo Cem Dora Eli Finn Greta Hugo…'"]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["EXAMPLE","'Ana Bo Cem Dora Eli\\\\n3'"],["TEXT","'Ana Bo Cem Dora Eli Finn Greta Hugo…'"],["last",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"last"}}},{"l":12,"f":[{"n":"main","v":[["EXAMPLE","'Ana Bo Cem Dora Eli\\\\n3'"],["TEXT","'Ana Bo Cem Dora Eli Finn Greta Hugo…'"],["last",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":16,"f":[{"n":"main","v":[["EXAMPLE","'Ana Bo Cem Dora Eli\\\\n3'"],["TEXT","'Ana Bo Cem Dora Eli Finn Greta Hugo…'"],["last",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"n5yy4whw":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'0 5\\\\n1 4\\\\n2 2\\\\n3 3'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'0 5\\\\n1 4\\\\n2 2\\\\n3 3'"],["TEXT","'0 12\\\\n0 10\\\\n0 9\\\\n2 2\\\\n6 8\\\\n9 6\\\\n11 …'"]]}],"o":0},{"l":30,"f":[{"n":"main","v":[["EXAMPLE","'0 5\\\\n1 4\\\\n2 2\\\\n3 3'"],["TEXT","'0 12\\\\n0 10\\\\n0 9\\\\n2 2\\\\n6 8\\\\n9 6\\\\n11 …'"],["orders",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"orders"}}},{"l":34,"f":[{"n":"main","v":[["EXAMPLE","'0 5\\\\n1 4\\\\n2 2\\\\n3 3'"],["TEXT","'0 12\\\\n0 10\\\\n0 9\\\\n2 2\\\\n6 8\\\\n9 6\\\\n11 …'"],["orders",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":40,"f":[{"n":"main","v":[["EXAMPLE","'0 5\\\\n1 4\\\\n2 2\\\\n3 3'"],["TEXT","'0 12\\\\n0 10\\\\n0 9\\\\n2 2\\\\n6 8\\\\n9 6\\\\n11 …'"],["orders",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"t8ko0yoy":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'F3 R F2 R F5'"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["EXAMPLE","'F3 R F2 R F5'"],["TEXT","'F2 L F1 L F4 L F1 L F3 R F5 R F4\\\\nR…'"]]}],"o":0},{"l":9,"f":[{"n":"main","v":[["EXAMPLE","'F3 R F2 R F5'"],["TEXT","'F2 L F1 L F4 L F1 L F3 R F5 R F4\\\\nR…'"],["Robot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Robot"}}},{"l":26,"f":[{"n":"main","v":[["EXAMPLE","'F3 R F2 R F5'"],["TEXT","'F2 L F1 L F4 L F1 L F3 R F5 R F4\\\\nR…'"],["Robot",{"r":"1"}],["drive",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"drive"}}},{"l":32,"f":[{"n":"main","v":[["EXAMPLE","'F3 R F2 R F5'"],["TEXT","'F2 L F1 L F4 L F1 L F3 R F5 R F4\\\\nR…'"],["Robot",{"r":"1"}],["drive",{"r":"2"}],["part1",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part1"}}}],"out":""}}`);export{a as default,i as traces};
