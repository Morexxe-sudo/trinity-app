import{H as e,I as n}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const a=e("py11-puzzles","P11.0",[n("Too Few Rooms","calendar",2,`EXAMPLE = """9 11
10 12
11 13"""
TEXT = """22 28
20 24
36 40
19 23
29 31
16 19
34 37
16 18
21 25
35 41
34 35
17 19
22 26
24 25
35 38
25 29
18 19
18 20
34 40
23 24
35 38
27 32"""`,["Each line is a meeting: start and end. A room is free again exactly at the end. Write `part1(text)`: how many rooms do you need, so that all meetings can take place? For `EXAMPLE`, it is `2`.",`def read(text):
    return [tuple(map(int, line.split()))
            for line in text.splitlines()]

def part1(text):
    events = []
    for a, b in read(text):
        events += [(a, 1), (b, -1)]
    now = most = 0
    for time, change in sorted(events):
        now += change
        most = max(most, now)
    return most`,"Write down every start as +1 and every end as −1, and sort them. At the same time, the −1 comes first, because −1 is smaller than 1: exactly right, the room is free again.","You don’t have to know **which** room is used. When does the number of open meetings change?",{"part1(EXAMPLE)":"2","part1(TEXT)":"6"}],["There is only **one** room now. Some meetings must be cancelled. Write `part2(text)`: how many must be cancelled **at least**? For `EXAMPLE`, it is `1`.",`def part2(text):
    meetings = sorted(read(text), key=lambda m: m[1])
    kept = free = 0
    for a, b in meetings:
        if a >= free:
            kept, free = kept + 1, b
    return len(meetings) - kept`,"Keep as many as possible: always take the one that ends first. This is one of the cases in which greedy is right.","Turn the question around: how many can take place at most?",{"part2(EXAMPLE)":"1","part2(TEXT)":"13"}]),n("The Secret Word","lock",3,`EXAMPLE = """dog
ogs"""
TEXT = """osm
oem
oes
opu
exu
pxm
yfu
esx
omu
xmu
oep
epu
opf
esu
xmf
oxf
pyu
oeu
emf
pym
oxy
esf
oyu
sxy
xfu
osu
pxf
spy
sxu"""`,["Somebody has a secret word in which no letter appears twice. Each line shows three of its letters, in the right order, but there can be others between them. Write `part1(text)`: the word (it contains exactly the letters that you see). There is only one solution. For `EXAMPLE`, it is `'dogs'`.",`def part1(text):
    needs = {}
    for line in text.split():
        for c in line:
            needs.setdefault(c, set())
        for a, b in zip(line, line[1:]):
            needs[b].add(a)
    word = ""
    while len(word) < len(needs):
        word += next(c for c in needs if c not in word
                     and needs[c] <= set(word))
    return word`,"“`o` comes after `d`” is an arrow in a graph. So you look for a topological order: always take a letter for which everything before it is already there.","What must stand before each letter? Which letter waits for nothing?",{"part1(EXAMPLE)":"'dogs'","part1(TEXT)":"'oespxymfu'"}],["How many of the lines were really **necessary**? A line is unnecessary if the word can still be found with certainty without it. Write `part2(text)`: go through the lines from top to bottom, and throw out each one that you don’t need **at this moment**. How many are left? For `EXAMPLE`, it is `2`.",`def sure(lines, word):
    pairs = {a + b for line in lines
             for a, b in zip(line, line[1:])}
    return all(a + b in pairs
               for a, b in zip(word, word[1:]))

def part2(text):
    word, lines = part1(text), text.split()
    for line in list(lines):
        rest = [x for x in lines if x is not line]
        if sure(rest, word):
            lines = rest
    return len(lines)`,"The word is certain only if every two **neighbours** stand directly side by side in at least one line. If this is missing for one pair, you could swap the two letters.","When could two neighbouring letters of the word also stand the other way round? Which lines forbid this?",{"part2(EXAMPLE)":"2","part2(TEXT)":"8"}]),n("The Mountain Path","signpost",2,`EXAMPLE = """3
7 4
2 4 6
8 5 9 3"""
TEXT = """67
22 97
44 85 57
64 31 42 52
86 33 26 82 56
97 26 28 50 29 75
41 27 18 18 64 45 6
92 9 36 22 15 58 61 36
28 53 49 81 67 64 87 41 92
80 58 42 10 5 36 78 6 87 91
36 74 46 40 84 73 3 83 18 52 59
25 4 99 35 31 19 7 81 15 58 14 81
69 84 82 48 10 88 26 26 61 33 23 92 2
97 61 69 92 5 23 29 35 45 70 90 67 65 79"""`,["You stand at the top of a mountain and go down. From each number, you can step to one of the two below it: to the same place in the next line, or one to the right. Write `part1(text)`: the largest sum on a way to the bottom. For `EXAMPLE`, it is `23`: 3 + 7 + 4 + 9.",`def read(text):
    return [[int(x) for x in line.split()]
            for line in text.splitlines()]

def part1(text):
    *rows, best = read(text)
    for row in reversed(rows):
        best = [x + max(best[i], best[i + 1])
                for i, x in enumerate(row)]
    return best[0]`,"From the bottom to the top: for each number, the better one of the two ways below it is already known. With 14 lines, there would be 8,192 ways, with 100 lines more than there are atoms in the universe.","Begin in the last line but one. What is the best that you can reach from each number?",{"part1(EXAMPLE)":"23","part1(TEXT)":"1005"}],["Now you want to see the way itself. Write `part2(text)`: a list with the numbers on the best way, from top to bottom. In the data, there is only one best way. For `EXAMPLE`, it is `[3, 7, 4, 9]`.",`def part2(text):
    *rows, last = read(text)
    best = [(x, [x]) for x in last]
    for row in reversed(rows):
        new = []
        for i, x in enumerate(row):
            total, way = max(best[i], best[i + 1])
            new.append((x + total, [x] + way))
        best = new
    return best[0][1]`,"Save not only the sum, but also the way that belongs to it. `max` compares the tuples by the sum first.","Which information is missing in the table of part 1, if you want to walk the way?",{"part2(EXAMPLE)":"[3, 7, 4, 9]","part2(TEXT)":"[67, 97, 85, 42, 82, 50, 64, 58, 87, 78, 83, 81, 61, 70]"}])]),s=JSON.parse(`{"15nordrhv":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'3\\\\n7 4\\\\n2 4 6\\\\n8 5 9 3'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'3\\\\n7 4\\\\n2 4 6\\\\n8 5 9 3'"],["TEXT","'67\\\\n22 97\\\\n44 85 57\\\\n64 31 42 52\\\\n8…'"]]}],"o":0},{"l":18,"f":[{"n":"main","v":[["EXAMPLE","'3\\\\n7 4\\\\n2 4 6\\\\n8 5 9 3'"],["TEXT","'67\\\\n22 97\\\\n44 85 57\\\\n64 31 42 52\\\\n8…'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":22,"f":[{"n":"main","v":[["EXAMPLE","'3\\\\n7 4\\\\n2 4 6\\\\n8 5 9 3'"],["TEXT","'67\\\\n22 97\\\\n44 85 57\\\\n64 31 42 52\\\\n8…'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""},"1iukfuce8":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'dog\\\\nogs'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["EXAMPLE","'dog\\\\nogs'"],["TEXT","'osm\\\\noem\\\\noes\\\\nopu\\\\nexu\\\\npxm\\\\nyfu\\\\n…'"]]}],"o":0},{"l":31,"f":[{"n":"main","v":[["EXAMPLE","'dog\\\\nogs'"],["TEXT","'osm\\\\noem\\\\noes\\\\nopu\\\\nexu\\\\npxm\\\\nyfu\\\\n…'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}}],"out":""},"1j5teojpf":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'dog\\\\nogs'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["EXAMPLE","'dog\\\\nogs'"],["TEXT","'osm\\\\noem\\\\noes\\\\nopu\\\\nexu\\\\npxm\\\\nyfu\\\\n…'"]]}],"o":0},{"l":31,"f":[{"n":"main","v":[["EXAMPLE","'dog\\\\nogs'"],["TEXT","'osm\\\\noem\\\\noes\\\\nopu\\\\nexu\\\\npxm\\\\nyfu\\\\n…'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}},{"l":44,"f":[{"n":"main","v":[["EXAMPLE","'dog\\\\nogs'"],["TEXT","'osm\\\\noem\\\\noes\\\\nopu\\\\nexu\\\\npxm\\\\nyfu\\\\n…'"],["part1",{"r":"1"}],["sure",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"sure"}}},{"l":50,"f":[{"n":"main","v":[["EXAMPLE","'dog\\\\nogs'"],["TEXT","'osm\\\\noem\\\\noes\\\\nopu\\\\nexu\\\\npxm\\\\nyfu\\\\n…'"],["part1",{"r":"1"}],["sure",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"2rzv3oqd":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'3\\\\n7 4\\\\n2 4 6\\\\n8 5 9 3'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'3\\\\n7 4\\\\n2 4 6\\\\n8 5 9 3'"],["TEXT","'67\\\\n22 97\\\\n44 85 57\\\\n64 31 42 52\\\\n8…'"]]}],"o":0},{"l":18,"f":[{"n":"main","v":[["EXAMPLE","'3\\\\n7 4\\\\n2 4 6\\\\n8 5 9 3'"],["TEXT","'67\\\\n22 97\\\\n44 85 57\\\\n64 31 42 52\\\\n8…'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":22,"f":[{"n":"main","v":[["EXAMPLE","'3\\\\n7 4\\\\n2 4 6\\\\n8 5 9 3'"],["TEXT","'67\\\\n22 97\\\\n44 85 57\\\\n64 31 42 52\\\\n8…'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":29,"f":[{"n":"main","v":[["EXAMPLE","'3\\\\n7 4\\\\n2 4 6\\\\n8 5 9 3'"],["TEXT","'67\\\\n22 97\\\\n44 85 57\\\\n64 31 42 52\\\\n8…'"],["read",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"507wp1js":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'9 11\\\\n10 12\\\\n11 13'"]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["EXAMPLE","'9 11\\\\n10 12\\\\n11 13'"],["TEXT","'22 28\\\\n20 24\\\\n36 40\\\\n19 23\\\\n29 31\\\\n…'"]]}],"o":0},{"l":25,"f":[{"n":"main","v":[["EXAMPLE","'9 11\\\\n10 12\\\\n11 13'"],["TEXT","'22 28\\\\n20 24\\\\n36 40\\\\n19 23\\\\n29 31\\\\n…'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":29,"f":[{"n":"main","v":[["EXAMPLE","'9 11\\\\n10 12\\\\n11 13'"],["TEXT","'22 28\\\\n20 24\\\\n36 40\\\\n19 23\\\\n29 31\\\\n…'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":39,"f":[{"n":"main","v":[["EXAMPLE","'9 11\\\\n10 12\\\\n11 13'"],["TEXT","'22 28\\\\n20 24\\\\n36 40\\\\n19 23\\\\n29 31\\\\n…'"],["read",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"gmaic0dz":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'9 11\\\\n10 12\\\\n11 13'"]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["EXAMPLE","'9 11\\\\n10 12\\\\n11 13'"],["TEXT","'22 28\\\\n20 24\\\\n36 40\\\\n19 23\\\\n29 31\\\\n…'"]]}],"o":0},{"l":25,"f":[{"n":"main","v":[["EXAMPLE","'9 11\\\\n10 12\\\\n11 13'"],["TEXT","'22 28\\\\n20 24\\\\n36 40\\\\n19 23\\\\n29 31\\\\n…'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":29,"f":[{"n":"main","v":[["EXAMPLE","'9 11\\\\n10 12\\\\n11 13'"],["TEXT","'22 28\\\\n20 24\\\\n36 40\\\\n19 23\\\\n29 31\\\\n…'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""}}`);export{a as default,s as traces};
