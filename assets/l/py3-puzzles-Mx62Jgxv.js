import{H as t,I as e}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const s=t("py3-puzzles","P3.0",[e("The Full Bus","van",1,`EXAMPLE = """3 0
4 1
0 2
5 0"""
TEXT = """1 0
8 0
3 2
7 6
3 3
2 6
2 2
9 3
3 0
6 3
1 1
6 5
2 2
8 4
9 3
7 2
3 0
4 4
1 4
1 6
2 3
5 1
0 6
7 5"""`,["Each line is one bus stop: how many people get **on**, then how many get **off**. The bus starts empty. Write `part1(text)`. It returns the largest number of people in the bus after a stop. For `EXAMPLE`, this is `9`.",`def part1(text):
    n = most = 0
    for line in text.splitlines():
        on, off = line.split()
        n += int(on) - int(off)
        most = max(most, n)
    return most`,"In the example, 3, 6, 4 and 9 people are in the bus. You need two numbers: how many are in the bus now, and the largest number so far.","Go through the lines and split each one. Keep the number of people and the maximum.",{"part1(EXAMPLE)":"9","part1(TEXT)":"38"}],["Now the bus has only 8 places. First people get off, then new people get on until the bus is full. The others must walk. The number that gets off is never more than the people in the bus: use the smaller number. Write `part2(text)`: how many people must walk in total? For `EXAMPLE`, it is `1`.",`def part2(text):
    n = walk = 0
    for line in text.splitlines():
        on, off = map(int, line.split())
        n -= min(n, off)
        free = 8 - n
        walk += max(0, on - free)
        n += min(on, free)
    return walk`,"`min` and `max` take the place of several `if`s: at most as many people as there are free places can get on.","First get off, then count the free places. How many of the new people find a place?",{"part2(EXAMPLE)":"1","part2(TEXT)":"30"}]),e("The New Shelf","shelf",2,`EXAMPLE = """20 30 25 40 10 15"""
TEXT = """11 18 31 14 32 18 34 22 27 27 11 13 11 15 30 24 12 29 28 23 19 6 13 12 7 16 17 27 28 30 34 18 9 21 32 33 10 29 21 22"""`,["The numbers are the widths of books in centimetres. They must stay in this order. One shelf is 60 cm wide. If a book doesn’t fit any more, you start a new shelf. Write `part1(text)`: how many shelves do you need? For `EXAMPLE`, it is `4`.",`def shelves(books, width):
    count, used = 1, 0
    for b in books:
        if used + b > width:
            count, used = count + 1, 0
        used += b
    return count

def part1(text):
    books = [int(x) for x in text.split()]
    return shelves(books, 60)`,"20 + 30 fit on the first shelf, 25 doesn’t. Then 25, then 40 and 10, then 15 … each time, a new shelf begins with the book that didn’t fit.","Keep two numbers: how many shelves you have, and how much of the last one is used.",{"part1(EXAMPLE)":"4","part1(TEXT)":"18"}],["You want to buy exactly **3** shelves, and they should be as narrow as possible. Write `part2(text)`: what is the smallest width (a whole number) with which 3 shelves are enough? For `EXAMPLE`, it is `65`.",`def part2(text):
    books = [int(x) for x in text.split()]
    width = max(books)
    while shelves(books, width) > 3:
        width += 1
    return width`,"If you wrote a function in the first part, the second part is short: try one width after the other. The widest book must fit, so you start there.","Which width is the smallest one that makes sense? Then try the next one, until 3 shelves are enough.",{"part2(EXAMPLE)":"65","part2(TEXT)":"287"}]),e("The Dark Street","bulb",2,`EXAMPLE = """#....#
...#.."""
TEXT = """...............##........#...#
....#..#....#....#........#...
......#.#.....#..#....#....#.#
.#...."""`,["This is a street at night: `#` is a lamp, and `.` is a dark place. The line breaks mean nothing, it is one long street. Write `part1(text)`. It returns the length of the longest piece without a lamp. For `EXAMPLE`, it is `4`.",`def part1(text):
    street = text.replace("\\n", "")
    return max(len(p) for p in street.split("#"))`,'`split("#")` cuts the street at every lamp. What is left are the dark pieces, and some of them can be empty.',"First remove the line breaks. Which method cuts a text at a certain character?",{"part1(EXAMPLE)":"4","part1(TEXT)":"15"}],["A lamp lights its own place and one place on each side. You may put new lamps on dark places. Write `part2(text)`: how many new lamps do you need **at least**, so that every place has light? For `EXAMPLE`, it is `3`.",`def part2(text):
    s = list(text.replace("\\n", ""))
    new = 0
    for i in range(len(s)):
        if "#" not in s[max(0, i - 1):i + 2]:
            s[min(i + 1, len(s) - 1)] = "#"
            new += 1
    return new`,"Go from left to right. At the first place without light, put the lamp one step **further**: it then lights three new places. This is called a greedy algorithm: always take the best next step.","Go from the left. If a place has no light, where is the best place for the new lamp?",{"part2(EXAMPLE)":"3","part2(TEXT)":"20"}]),e("Boxes in Boxes","box-open",2,`EXAMPLE = """(5(2(1))(3))"""
TEXT = """(1(4(7(5(6)(8(9(1)(3)))(3)))(4
)(8(7(2(3(8)(9)(3))(2(7)(1))(2
(6)(6)))(1(4(1))(3(1)))(6))(3(
3(5(4)))(4(4(7))(2(2)(3)(9))(3
(6)(5)))))))"""`,["Somebody has put boxes into boxes. `(5(2)(3))` is a box of 5 kg with two boxes in it: 2 kg and 3 kg. Line breaks mean nothing. Write `part1(text)`: how deep is the deepest box? The outer box has the depth 1, a box in it the depth 2. For `EXAMPLE`, it is `3`: the box with the `1`.",`def part1(text):
    depth = deepest = 0
    for c in text:
        if c == "(":
            depth += 1
            deepest = max(deepest, depth)
        elif c == ")":
            depth -= 1
    return deepest`,"`(` means one level deeper, `)` one level back. You only need a counter.","Go through the characters. What does `(` do to the depth, and what does `)` do?",{"part1(EXAMPLE)":"3","part1(TEXT)":"7"}],["A box deep inside is hard to reach. Its effort is its weight **times** its depth (the outer box has the depth 1). Write `part2(text)`: what is the sum of all efforts? All weights have one digit. For `EXAMPLE`, it is `18`.",`def part2(text):
    depth = total = 0
    for c in text:
        if c == "(":
            depth += 1
        elif c == ")":
            depth -= 1
        elif c.isdigit():
            total += int(c) * depth
    return total`,"In the example: 5 × 1 + 2 × 2 + 1 × 3 + 3 × 2 = 18. The same counter as before, and one more case for the digits.","Use the counter from the first part. What do you do when the character is a digit?",{"part2(EXAMPLE)":"18","part2(TEXT)":"1087"}])]),r=JSON.parse(`{"14ljxoph5":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'(5(2(1))(3))'"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["EXAMPLE","'(5(2(1))(3))'"],["TEXT","'(1(4(7(5(6)(8(9(1)(3)))(3)))(4\\\\n)(8…'"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["EXAMPLE","'(5(2(1))(3))'"],["TEXT","'(1(4(7(5(6)(8(9(1)(3)))(3)))(4\\\\n)(8…'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}},{"l":16,"f":[{"n":"main","v":[["EXAMPLE","'(5(2(1))(3))'"],["TEXT","'(1(4(7(5(6)(8(9(1)(3)))(3)))(4\\\\n)(8…'"],["part1",{"r":"1"}],["part2",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part2"}}}],"out":""},"18u8t3gg8":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'20 30 25 40 10 15'"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["EXAMPLE","'20 30 25 40 10 15'"],["TEXT","'11 18 31 14 32 18 34 22 27 27 11 13…'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["EXAMPLE","'20 30 25 40 10 15'"],["TEXT","'11 18 31 14 32 18 34 22 27 27 11 13…'"],["shelves",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"shelves"}}},{"l":10,"f":[{"n":"main","v":[["EXAMPLE","'20 30 25 40 10 15'"],["TEXT","'11 18 31 14 32 18 34 22 27 27 11 13…'"],["shelves",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":14,"f":[{"n":"main","v":[["EXAMPLE","'20 30 25 40 10 15'"],["TEXT","'11 18 31 14 32 18 34 22 27 27 11 13…'"],["shelves",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"1bp16qjcy":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'#....#\\\\n...#..'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["EXAMPLE","'#....#\\\\n...#..'"],["TEXT","'...............##........#...#\\\\n...…'"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["EXAMPLE","'#....#\\\\n...#..'"],["TEXT","'...............##........#...#\\\\n...…'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}},{"l":10,"f":[{"n":"main","v":[["EXAMPLE","'#....#\\\\n...#..'"],["TEXT","'...............##........#...#\\\\n...…'"],["part1",{"r":"1"}],["part2",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part2"}}}],"out":""},"1ejz7x2fa":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'3 0\\\\n4 1\\\\n0 2\\\\n5 0'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'3 0\\\\n4 1\\\\n0 2\\\\n5 0'"],["TEXT","'1 0\\\\n8 0\\\\n3 2\\\\n7 6\\\\n3 3\\\\n2 6\\\\n2 2\\\\n…'"]]}],"o":0},{"l":28,"f":[{"n":"main","v":[["EXAMPLE","'3 0\\\\n4 1\\\\n0 2\\\\n5 0'"],["TEXT","'1 0\\\\n8 0\\\\n3 2\\\\n7 6\\\\n3 3\\\\n2 6\\\\n2 2\\\\n…'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}},{"l":36,"f":[{"n":"main","v":[["EXAMPLE","'3 0\\\\n4 1\\\\n0 2\\\\n5 0'"],["TEXT","'1 0\\\\n8 0\\\\n3 2\\\\n7 6\\\\n3 3\\\\n2 6\\\\n2 2\\\\n…'"],["part1",{"r":"1"}],["part2",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part2"}}}],"out":""},"1lpxgjv8s":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'3 0\\\\n4 1\\\\n0 2\\\\n5 0'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'3 0\\\\n4 1\\\\n0 2\\\\n5 0'"],["TEXT","'1 0\\\\n8 0\\\\n3 2\\\\n7 6\\\\n3 3\\\\n2 6\\\\n2 2\\\\n…'"]]}],"o":0},{"l":28,"f":[{"n":"main","v":[["EXAMPLE","'3 0\\\\n4 1\\\\n0 2\\\\n5 0'"],["TEXT","'1 0\\\\n8 0\\\\n3 2\\\\n7 6\\\\n3 3\\\\n2 6\\\\n2 2\\\\n…'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}}],"out":""},"1pi1z5rbv":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'20 30 25 40 10 15'"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["EXAMPLE","'20 30 25 40 10 15'"],["TEXT","'11 18 31 14 32 18 34 22 27 27 11 13…'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["EXAMPLE","'20 30 25 40 10 15'"],["TEXT","'11 18 31 14 32 18 34 22 27 27 11 13…'"],["shelves",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"shelves"}}},{"l":10,"f":[{"n":"main","v":[["EXAMPLE","'20 30 25 40 10 15'"],["TEXT","'11 18 31 14 32 18 34 22 27 27 11 13…'"],["shelves",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""},"aa0ir56t":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'#....#\\\\n...#..'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["EXAMPLE","'#....#\\\\n...#..'"],["TEXT","'...............##........#...#\\\\n...…'"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["EXAMPLE","'#....#\\\\n...#..'"],["TEXT","'...............##........#...#\\\\n...…'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}}],"out":""},"bvz7a1at":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'(5(2(1))(3))'"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["EXAMPLE","'(5(2(1))(3))'"],["TEXT","'(1(4(7(5(6)(8(9(1)(3)))(3)))(4\\\\n)(8…'"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["EXAMPLE","'(5(2(1))(3))'"],["TEXT","'(1(4(7(5(6)(8(9(1)(3)))(3)))(4\\\\n)(8…'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}}],"out":""}}`);export{s as default,r as traces};
