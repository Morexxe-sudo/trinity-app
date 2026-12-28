import{H as t,I as n}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const o=t("py10-puzzles","P10.0",[n("Islands","satellite",2,`EXAMPLE = """##..
.#..
...#
#..#"""
TEXT = """.#.#####..#..#..##.#.##...
#...#..#.#..#....#..#..#..
#...##...##..######......#
.#.#...#....#.#.#.#..#....
####..#.##.###..#.#...#...
..####..#.###.#....#.....#
###.....#.#......##.....#.
..#.....#.##..#....##.....
###.#..#..........#.#...##
..#...###.....#.##.##.#.#.
#....#....###.###.####.##.
.....###....#...#...#.#.#.
.#..#..##.###..##..####...
##...#...#.####..##....###
#..#....#..##.##...#....##
#........##.#....#.....#.."""`,["This is a map from above: `#` is land, and `.` is water. Pieces of land belong together if they touch at a side (not only at a corner). Write `part1(text)`: how many islands are there? For `EXAMPLE`, it is `3`.",`def islands(text):
    land = {(x, y)
            for y, row in enumerate(text.splitlines())
            for x, c in enumerate(row) if c == "#"}
    while land:
        todo = [land.pop()]
        island = set(todo)
        while todo:
            x, y = todo.pop()
            for p in ((x + 1, y), (x - 1, y),
                      (x, y + 1), (x, y - 1)):
                if p in land:
                    land.remove(p)
                    island.add(p)
                    todo.append(p)
        yield island

def part1(text):
    return sum(1 for _ in islands(text))`,"Take one piece of land and collect everything that touches it, until nothing is left. Then the next island begins. A set makes the question “is there land?” very fast.","Put all pieces of land into a set. Take one out, and then all its neighbours, and their neighbours …",{"part1(EXAMPLE)":"3","part1(TEXT)":"48"}],["Somebody wants to build a fence around the island with the most land. (There is only one.) Each side of a `#` that touches water or the edge of the map needs one piece of fence. Write `part2(text)`: how many pieces? For `EXAMPLE`, it is `8`.",`def part2(text):
    big = max(islands(text), key=len)
    return sum(p not in big
               for x, y in big
               for p in ((x + 1, y), (x - 1, y),
                         (x, y + 1), (x, y - 1)))`,"You don’t have to follow the coast. For each piece of land, count the neighbours that don’t belong to the island.","Every `#` has four sides. Which of them need a fence?",{"part2(EXAMPLE)":"8","part2(TEXT)":"36"}]),n("The Underground","road",3,`EXAMPLE = """A B 5
B D 5
A C 2
C E 2
E D 2"""
TEXT = """Garden Lake 14
Garden Mill 5
Harbour Museum 5
Harbour Park 10
Harbour Station 8
Market Bridge 8
Market School 7
Market Tower 8
Museum Park 12
Museum Station 12
Park Market 14
Park School 3
School Harbour 7
Station Tower 9
Tower Bridge 9
Tower Garden 5
Tower School 13
Tower Zoo 8
Zoo Garden 10"""`,["Each line connects two stations, in both directions, with the minutes between them. Write `part1(text, a, b)`: how many **rides** from one station to the next do you need **at least** to get from `a` to `b`? The minutes don’t matter yet. For `EXAMPLE` from `A` to `D`, it is `2`.",`from collections import defaultdict, deque

def read(text):
    net = defaultdict(dict)
    for line in text.splitlines():
        a, b, m = line.split()
        net[a][b] = net[b][a] = int(m)
    return net

def part1(text, a, b):
    net, far, todo = read(text), {a: 0}, deque([a])
    while todo:
        here = todo.popleft()
        for there in net[here]:
            if there not in far:
                far[there] = far[here] + 1
                todo.append(there)
    return far[b]`,"This is a breadth-first search: first all stations with one ride, then those with two. With `popleft`, the first time you reach a station is always the shortest way.","First build a dict: station → neighbours. Then a search with a `deque`.",{'part1(EXAMPLE, "A", "D")':"2",'part1(TEXT, "Harbour", "Mill")':"4",'part1(TEXT, "Zoo", "Museum")':"3"}],["Now the minutes matter. Write `part2(text, a, b)`: how many **minutes** does the quickest way take? For `EXAMPLE` from `A` to `D`, it is `6`: it has more rides, but it is faster.",`import heapq

def part2(text, a, b):
    net, done, todo = read(text), set(), [(0, a)]
    while todo:
        time, here = heapq.heappop(todo)
        if here == b:
            return time
        if here in done:
            continue
        done.add(here)
        for there, m in net[here].items():
            heapq.heappush(todo, (time + m, there))`,"This is Dijkstra’s algorithm. A heap always gives you the station with the smallest time. When the destination comes out of the heap, no faster way is possible.","Always go on with the station that you can reach first. Which data structure gives you the smallest entry quickly?",{'part2(EXAMPLE, "A", "D")':"6",'part2(TEXT, "Harbour", "Mill")':"27",'part2(TEXT, "Zoo", "Museum")':"29"}]),n("Strange Coins","coins",3,`EXAMPLE = """1 4 5
8"""
TEXT = """1 7 10 22
138"""`,["In this country, there are strange coins. The first line shows their values, and the second line the price. Write `part1(text)`: what is the **smallest number** of coins with which you can pay exactly? You have enough of every coin. For `EXAMPLE`, it is `2`: 4 + 4, not 5 + 1 + 1 + 1.",`def read(text):
    first, second = text.splitlines()
    return [int(c) for c in first.split()], int(second)

def part1(text):
    coins, price = read(text)
    best = [0]
    for p in range(1, price + 1):
        best.append(1 + min(best[p - c]
                            for c in coins if c <= p))
    return best[price]`,"Always taking the largest coin doesn’t work here. So calculate the best answer for 1, for 2, for 3 … Each one uses the answers before it. This is called dynamic programming.","If you know the best answer for all smaller prices, how do you find the one for this price?",{"part1(EXAMPLE)":"2","part1(TEXT)":"9"}],["Write `part2(text)`: in how many **different ways** can you pay the price? The order of the coins doesn’t matter: 4 + 1 and 1 + 4 are the same. For `EXAMPLE`, it is `4`.",`def part2(text):
    coins, price = read(text)
    ways = [1] + [0] * price
    for c in coins:
        for p in range(c, price + 1):
            ways[p] += ways[p - c]
    return ways[price]`,"The loop over the coins is outside. So first you count all ways with the first coin only, then the second coin is added. This is why no way is counted twice.","Begin with one coin. How many ways are there for each price? Then add the next coin.",{"part2(EXAMPLE)":"4","part2(TEXT)":"424"}]),n("The Festival","guitar",3,`EXAMPLE = """0 5 6
1 3 2
3 6 3
6 8 1"""
TEXT = """0 3 3
3 11 2
7 13 3
7 16 8
11 18 4
11 19 1
23 25 9
24 30 5
25 29 3
30 34 8
30 37 2
32 34 2
33 38 2
34 39 9
38 40 9
39 44 7
40 46 3
44 51 6"""`,["Each line is a concert: start, end, and how much you would enjoy it. You can hear only one at a time, always from the start to the end. The next one may start exactly when the last one ends. Write `part1(text)`: how many concerts can you hear **at most**? For `EXAMPLE`, it is `3`.",`def read(text):
    rows = [tuple(map(int, line.split()))
            for line in text.splitlines()]
    return sorted(rows, key=lambda r: r[1])

def part1(text):
    count = now = 0
    for start, end, joy in read(text):
        if start >= now:
            count, now = count + 1, end
    return count`,"Always take the concert that **ends** first. Then you have the most time left for all the others.","Sort them. But by what: the start, the length or the end?",{"part1(EXAMPLE)":"3","part1(TEXT)":"9"}],["Now the number of concerts doesn’t matter, only your joy (the third number). Write `part2(text)`: what is the largest sum of joy that you can reach? For `EXAMPLE`, it is `7`.",`def part2(text):
    best = [(0, 0)]
    for start, end, joy in read(text):
        before = max(j for e, j in best if e <= start)
        best.append((end, max(before + joy, best[-1][1])))
    return best[-1][1]`,"For each concert, there are two choices: hear it or not. If you hear it, add the best sum that was possible until its start.","Sort by the end again. For each concert, save the best sum until its end. What was the best sum until its start?",{"part2(EXAMPLE)":"7","part2(TEXT)":"53"}]),n("Lamps in a Circle","lamps",3,`EXAMPLE = """#..#."""
TEXT = """##...##..#..#"""`,["Lamps stand in a circle: `#` is on, and `.` is off. Every second, all lamps change at the same time: a lamp is on if **exactly one** of its two neighbours was on before. The first and the last lamp are neighbours, too. Write `part1(text)`: how many lamps are on after 10 seconds? For `EXAMPLE`, it is `2`.",`def step(s):
    n = len(s)
    return "".join(
        "#" if s[i - 1] != s[(i + 1) % n] else "."
        for i in range(n))

def part1(text):
    for _ in range(10):
        text = step(text)
    return text.count("#")`,"`s[i - 1]` works for the first lamp by itself, because `s[-1]` is the last one. On the other side, you need `% n`.","Write a function for one second. Which index does the neighbour of the last lamp have?",{"part1(EXAMPLE)":"2","part1(TEXT)":"8"}],["How many lamps are on after **one billion** seconds (1,000,000,000)? Write `part2(text)`. One second after the other takes too long. But there are not so many different pictures: sooner or later, one of them comes back. For `EXAMPLE`, it is `2`.",`def part2(text):
    seen, order = {}, []
    while text not in seen:
        seen[text] = len(order)
        order.append(text)
        text = step(text)
    start = seen[text]
    loop = len(order) - start
    i = start + (1_000_000_000 - start) % loop
    return order[i].count("#")`,"When a picture comes back, everything repeats from there. So you only need to know how long the loop is, and `%` jumps over all the full rounds.","Remember every picture and the second in which you saw it. What do you know when one comes back?",{"part2(EXAMPLE)":"2","part2(TEXT)":"6"}]),n("Twin Tickets","ticket",3,`EXAMPLE = [3, 7, 9993, 7, 9997, 3]
NUMS = [n * n * 7 % 9973
        for n in range(30000)]`,["You have a list of 30,000 ticket numbers. Write `part1(nums)`: how many **different** numbers appear more than once? For `EXAMPLE`, it is `2`: the 3 and the 7.",`from collections import Counter

def part1(nums):
    return sum(n > 1 for n in Counter(nums).values())`,"`nums.count(n)` for each number would go through the whole list 30,000 times. The `Counter` goes through it only once.","Count each number once. Which class does this?",{"part1(EXAMPLE)":"2","part1(NUMS)":"4987"}],["Two tickets win if their numbers add up to exactly 10,000. Write `part2(nums)`: how many winning **pairs** are there? Two tickets with the same number are different tickets. Be careful: two loops, one inside the other, are too slow for `NUMS`. For `EXAMPLE`, it is `4`: 7 + 9,993 (twice, because there are two sevens) and 3 + 9,997 (also twice).",`def part2(nums):
    seen, pairs = Counter(), 0
    for n in nums:
        pairs += seen[10_000 - n]
        seen[n] += 1
    return pairs`,"For each ticket, ask: how many of the earlier ones fit? A `Counter` answers this at once, so you go through the list only once: 30,000 steps instead of 450 million.","Go through the list once. For each number, which partner does it need? And how many of these have you already seen?",{"part2(EXAMPLE)":"4","part2(NUMS)":"45021"}])]),i=JSON.parse(`{"1132oiat9":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'##..\\\\n.#..\\\\n...#\\\\n#..#'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'##..\\\\n.#..\\\\n...#\\\\n#..#'"],["TEXT","'.#.#####..#..#..##.#.##...\\\\n#...#..…'"]]}],"o":0},{"l":20,"f":[{"n":"main","v":[["EXAMPLE","'##..\\\\n.#..\\\\n...#\\\\n#..#'"],["TEXT","'.#.#####..#..#..##.#.##...\\\\n#...#..…'"],["islands",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"islands"}}},{"l":37,"f":[{"n":"main","v":[["EXAMPLE","'##..\\\\n.#..\\\\n...#\\\\n#..#'"],["TEXT","'.#.#####..#..#..##.#.##...\\\\n#...#..…'"],["islands",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""},"1fzfmi6fg":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'#..#.'"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["EXAMPLE","'#..#.'"],["TEXT","'##...##..#..#'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["EXAMPLE","'#..#.'"],["TEXT","'##...##..#..#'"],["step",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"step"}}},{"l":8,"f":[{"n":"main","v":[["EXAMPLE","'#..#.'"],["TEXT","'##...##..#..#'"],["step",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":13,"f":[{"n":"main","v":[["EXAMPLE","'#..#.'"],["TEXT","'##...##..#..#'"],["step",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"1m1f0xjxa":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'A B 5\\\\nB D 5\\\\nA C 2\\\\nC E 2\\\\nE D 2'"]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["EXAMPLE","'A B 5\\\\nB D 5\\\\nA C 2\\\\nC E 2\\\\nE D 2'"],["TEXT","'Garden Lake 14\\\\nGarden Mill 5\\\\nHarb…'"]]}],"o":0},{"l":24,"o":0},{"l":26,"f":[{"n":"main","v":[["EXAMPLE","'A B 5\\\\nB D 5\\\\nA C 2\\\\nC E 2\\\\nE D 2'"],["TEXT","'Garden Lake 14\\\\nGarden Mill 5\\\\nHarb…'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":33,"f":[{"n":"main","v":[["EXAMPLE","'A B 5\\\\nB D 5\\\\nA C 2\\\\nC E 2\\\\nE D 2'"],["TEXT","'Garden Lake 14\\\\nGarden Mill 5\\\\nHarb…'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":43,"o":0},{"l":45,"f":[{"n":"main","v":[["EXAMPLE","'A B 5\\\\nB D 5\\\\nA C 2\\\\nC E 2\\\\nE D 2'"],["TEXT","'Garden Lake 14\\\\nGarden Mill 5\\\\nHarb…'"],["read",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"1shniiqjp":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'0 5 6\\\\n1 3 2\\\\n3 6 3\\\\n6 8 1'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'0 5 6\\\\n1 3 2\\\\n3 6 3\\\\n6 8 1'"],["TEXT","'0 3 3\\\\n3 11 2\\\\n7 13 3\\\\n7 16 8\\\\n11 1…'"]]}],"o":0},{"l":22,"f":[{"n":"main","v":[["EXAMPLE","'0 5 6\\\\n1 3 2\\\\n3 6 3\\\\n6 8 1'"],["TEXT","'0 3 3\\\\n3 11 2\\\\n7 13 3\\\\n7 16 8\\\\n11 1…'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":27,"f":[{"n":"main","v":[["EXAMPLE","'0 5 6\\\\n1 3 2\\\\n3 6 3\\\\n6 8 1'"],["TEXT","'0 3 3\\\\n3 11 2\\\\n7 13 3\\\\n7 16 8\\\\n11 1…'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":34,"f":[{"n":"main","v":[["EXAMPLE","'0 5 6\\\\n1 3 2\\\\n3 6 3\\\\n6 8 1'"],["TEXT","'0 3 3\\\\n3 11 2\\\\n7 13 3\\\\n7 16 8\\\\n11 1…'"],["read",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"1v4fnzgaf":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'1 4 5\\\\n8'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["EXAMPLE","'1 4 5\\\\n8'"],["TEXT","'1 7 10 22\\\\n138'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'1 4 5\\\\n8'"],["TEXT","'1 7 10 22\\\\n138'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":8,"f":[{"n":"main","v":[["EXAMPLE","'1 4 5\\\\n8'"],["TEXT","'1 7 10 22\\\\n138'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""},"1vr3tk6fs":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'1 4 5\\\\n8'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["EXAMPLE","'1 4 5\\\\n8'"],["TEXT","'1 7 10 22\\\\n138'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'1 4 5\\\\n8'"],["TEXT","'1 7 10 22\\\\n138'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":8,"f":[{"n":"main","v":[["EXAMPLE","'1 4 5\\\\n8'"],["TEXT","'1 7 10 22\\\\n138'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":16,"f":[{"n":"main","v":[["EXAMPLE","'1 4 5\\\\n8'"],["TEXT","'1 7 10 22\\\\n138'"],["read",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"9a32modr":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'0 5 6\\\\n1 3 2\\\\n3 6 3\\\\n6 8 1'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'0 5 6\\\\n1 3 2\\\\n3 6 3\\\\n6 8 1'"],["TEXT","'0 3 3\\\\n3 11 2\\\\n7 13 3\\\\n7 16 8\\\\n11 1…'"]]}],"o":0},{"l":22,"f":[{"n":"main","v":[["EXAMPLE","'0 5 6\\\\n1 3 2\\\\n3 6 3\\\\n6 8 1'"],["TEXT","'0 3 3\\\\n3 11 2\\\\n7 13 3\\\\n7 16 8\\\\n11 1…'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":27,"f":[{"n":"main","v":[["EXAMPLE","'0 5 6\\\\n1 3 2\\\\n3 6 3\\\\n6 8 1'"],["TEXT","'0 3 3\\\\n3 11 2\\\\n7 13 3\\\\n7 16 8\\\\n11 1…'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""},"aqcsvb9a":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["3","7","9993","7","9997","3"]}}},{"l":1,"f":[{"n":"main","v":[["EXAMPLE",{"r":"1"}],["NUMS",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["0","7","28","63","112","175","252","343","448","567","700","847","…"]}}},{"l":3,"o":0},{"l":5,"f":[{"n":"main","v":[["EXAMPLE",{"r":"1"}],["NUMS",{"r":"2"}],["part1",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part1"}}},{"l":8,"f":[{"n":"main","v":[["EXAMPLE",{"r":"1"}],["NUMS",{"r":"2"}],["part1",{"r":"3"}],["part2",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"part2"}}}],"out":""},"b7rbtz7":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'##..\\\\n.#..\\\\n...#\\\\n#..#'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'##..\\\\n.#..\\\\n...#\\\\n#..#'"],["TEXT","'.#.#####..#..#..##.#.##...\\\\n#...#..…'"]]}],"o":0},{"l":20,"f":[{"n":"main","v":[["EXAMPLE","'##..\\\\n.#..\\\\n...#\\\\n#..#'"],["TEXT","'.#.#####..#..#..##.#.##...\\\\n#...#..…'"],["islands",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"islands"}}},{"l":37,"f":[{"n":"main","v":[["EXAMPLE","'##..\\\\n.#..\\\\n...#\\\\n#..#'"],["TEXT","'.#.#####..#..#..##.#.##...\\\\n#...#..…'"],["islands",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":40,"f":[{"n":"main","v":[["EXAMPLE","'##..\\\\n.#..\\\\n...#\\\\n#..#'"],["TEXT","'.#.#####..#..#..##.#.##...\\\\n#...#..…'"],["islands",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"keb8xk5e":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["3","7","9993","7","9997","3"]}}},{"l":1,"f":[{"n":"main","v":[["EXAMPLE",{"r":"1"}],["NUMS",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["0","7","28","63","112","175","252","343","448","567","700","847","…"]}}},{"l":3,"o":0},{"l":5,"f":[{"n":"main","v":[["EXAMPLE",{"r":"1"}],["NUMS",{"r":"2"}],["part1",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part1"}}}],"out":""},"s1sbp57h":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'#..#.'"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["EXAMPLE","'#..#.'"],["TEXT","'##...##..#..#'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["EXAMPLE","'#..#.'"],["TEXT","'##...##..#..#'"],["step",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"step"}}},{"l":8,"f":[{"n":"main","v":[["EXAMPLE","'#..#.'"],["TEXT","'##...##..#..#'"],["step",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""},"zmagcvnf":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'A B 5\\\\nB D 5\\\\nA C 2\\\\nC E 2\\\\nE D 2'"]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["EXAMPLE","'A B 5\\\\nB D 5\\\\nA C 2\\\\nC E 2\\\\nE D 2'"],["TEXT","'Garden Lake 14\\\\nGarden Mill 5\\\\nHarb…'"]]}],"o":0},{"l":24,"o":0},{"l":26,"f":[{"n":"main","v":[["EXAMPLE","'A B 5\\\\nB D 5\\\\nA C 2\\\\nC E 2\\\\nE D 2'"],["TEXT","'Garden Lake 14\\\\nGarden Mill 5\\\\nHarb…'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":33,"f":[{"n":"main","v":[["EXAMPLE","'A B 5\\\\nB D 5\\\\nA C 2\\\\nC E 2\\\\nE D 2'"],["TEXT","'Garden Lake 14\\\\nGarden Mill 5\\\\nHarb…'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""}}`);export{o as default,i as traces};
