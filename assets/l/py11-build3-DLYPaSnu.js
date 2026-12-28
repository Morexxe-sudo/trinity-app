import{F as r,G as e}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const a=r("py11-build3","The Maze Machine","road","P11.5",`from collections import deque
from random import Random
`,[e("A Block of Stone","You build a machine that invents mazes and finds the way out. A maze is a list of rows, and each row is a list of characters: `#` is a wall, and a space is free. It begins as solid stone. Write `block(w, h)`: a grid of `#` with `2 * h + 1` rows and `2 * w + 1` columns.",`def block(w, h):
    return [["#"] * (2 * w + 1)
            for _ in range(2 * h + 1)]`,"`w` and `h` count the rooms. Between two rooms there is one field of wall, and one around everything: that makes `2 * w + 1`.","A list of lists. Every row must be a **new** list, or a change in one row would change all of them.",{tests:{"block(2, 1)":"[['#', '#', '#', '#', '#'], ['#', '#', '#', '#', '#'], ['#', '#', '#', '#', '#']]","len(block(6, 5)), len(block(6, 5)[0])":"(11, 13)",'(g := block(2, 2), g[0].append("x"), len(g[1]))[2]':"5"},keys:["def","block(w, h):","return",'[["#"]',"* (2 * w + 1)","for _ in","range(2 * h + 1)","]"]}),e("Dig!","Write `carve(grid, rng)`. It digs from room to room, with a **stack**:\n1. Make the field `(1, 1)` free, and put it on the stack.\n2. Look at the place on top. Which places **two** fields away (up, down, left, right) are inside the grid and still stone?\n3. If there are some, take one with `rng.choice`. Make it free, and also the wall between, and put it on the stack.\n4. If there are none, take the place off the stack.\n5. Repeat 2 to 4 until the stack is empty. The function changes the grid and returns nothing.",`def carve(grid, rng):
    grid[1][1] = " "
    stack = [(1, 1)]
    while stack:
        r, c = stack[-1]
        rooms = [(a, b) for a, b in (
            (r - 2, c), (r + 2, c),
            (r, c - 2), (r, c + 2))
            if 0 < a < len(grid)
            and 0 < b < len(grid[0])
            and grid[a][b] == "#"]
        if not rooms:
            stack.pop()
            continue
        a, b = rng.choice(rooms)
        grid[(r + a) // 2][(c + b) // 2] = " "
        grid[a][b] = " "
        stack.append((a, b))`,"Dig as deep as you can, and when it doesn’t go on, go back to the last room with a free side: that is a depth-first search. Every room is reached exactly once, so there is exactly one way between two rooms.","The top of the stack is `stack[-1]`. The wall between `(r, c)` and `(a, b)` is at `((r + a) // 2, (c + b) // 2)`.",{tests:{'(g := block(6, 5), carve(g, Random(1)), sum(r.count(" ") for r in g))[2]':"59","(g := block(2, 1), carve(g, Random(1)), g[1])[2]":"['#', ' ', ' ', ' ', '#']","(g := block(4, 4), carve(g, Random(2)), set(g[0]) | {r[0] for r in g})[2]":"{'#'}"},keys:["def","carve(grid, rng):","grid[1][1]",'= " "',"stack","= [(1, 1)]","while stack:","r, c","stack[-1]","rooms","[(a, b) for a, b in","((r - 2, c), (r + 2, c),","(r, c - 2), (r, c + 2))","if 0 < a < len(grid)","and 0 < b < len(grid[0])",'and grid[a][b] == "#"]',"if not rooms:","stack.pop()","continue","a, b","rng.choice(rooms)","grid[(r + a) // 2][(c + b) // 2]","grid[a][b]","stack.append((a, b))"]}),e("Look at It","Write `show(grid)`: a text for people. A wall `#` becomes `██`, a space becomes two spaces, and a `.` becomes `··` (you will need it later for the way).",`def show(grid):
    look = {"#": "██", " ": "  ", ".": "··"}
    return "\\n".join("".join(look[x] for x in row)
                     for row in grid)`,"Two characters for each field, because a letter is about twice as high as it is wide. So the rooms look square.","A dict with three entries is the shortest way. Then one `join` for a row, and one for all rows.",{play:`g = block(8, 8)
carve(g, Random())
print(show(g))`,then:`T = [list("#######"),
     list("#   # #"),
     list("### # #"),
     list("#     #"),
     list("#######")]
print(show(T))`,out:`██████████████
██      ██  ██
██████  ██  ██
██          ██
██████████████`,keys:["def","show(grid):","look",'{"#": "██",','" ": "  ",','".": "··"}',"return",'"\\n".join(','"".join(',"look[x] for x in row","for row in grid",")"]}),e("Where Can I Go?","A maze is a graph: every free field is a node. Write `near(grid, place)`: a list with all free fields directly next to `place = (r, c)`, in the order up, down, left, right.",`def near(grid, place):
    r, c = place
    return [(a, b) for a, b in (
        (r - 1, c), (r + 1, c),
        (r, c - 1), (r, c + 1))
        if grid[a][b] != "#"]`,"There is a wall around everything, so you never look outside of the grid.","Four places, and a list comprehension with an `if`.",{then:`T = [list("#######"),
     list("#   # #"),
     list("### # #"),
     list("#     #"),
     list("#######")]`,tests:{"near(T, (3, 3))":"[(2, 3), (3, 2), (3, 4)]","near(T, (1, 1))":"[(1, 2)]","near(T, (1, 5))":"[(2, 5)]"},keys:["def","near(grid, place):","r, c","= place","return","[(a, b) for a, b in","((r - 1, c), (r + 1, c),","(r, c - 1), (r, c + 1))","if grid[a][b]",'!= "#"',"]"]}),e("The Way Out","Write `way(grid, start, goal)`: a list with all places from `start` to `goal`, both included. Use a **queue** (breadth-first search), and remember for every place where you came from. If there is no way, return an empty list.",`def way(grid, start, goal):
    came = {start: None}
    queue = deque([start])
    while queue:
        here = queue.popleft()
        for p in near(grid, here):
            if p not in came:
                came[p] = here
                queue.append(p)
    if goal not in came:
        return []
    out = [goal]
    while out[-1] != start:
        out.append(came[out[-1]])
    return out[::-1]`,"To dig, you used a stack, and to search, a queue. The queue finds the shortest way, because it looks at all near places first.","`came = {start: None}` remembers the place before. At the end, go back from the goal to the start, and turn the list around.",{then:`T = [list("#######"),
     list("#   # #"),
     list("### # #"),
     list("#     #"),
     list("#######")]`,tests:{"way(T, (1, 1), (1, 5))":"[(1, 1), (1, 2), (1, 3), (2, 3), (3, 3), (3, 4), (3, 5), (2, 5), (1, 5)]","way(T, (1, 1), (1, 1))":"[(1, 1)]","way(T, (1, 1), (0, 0))":"[]"},keys:["def","way(grid, start, goal):","came","= {start: None}","queue","= deque([start])","while queue:","here","queue.popleft()","for p in","near(grid, here):","if p not in came:","came[p]","= here","queue.append(p)","if goal not in came:","return []","out","= [goal]","while out[-1] != start:","out.append(came[out[-1]])","return out[::-1]"]}),e("The Best Hiding Place","Where do you hide a treasure? As far away as possible! Write `farthest(grid, start)`. It returns a pair: the place with the **longest** way from `start`, and the number of steps to it. (If two places are equal, any of them is fine.)",`def farthest(grid, start):
    steps = {start: 0}
    queue = deque([start])
    while queue:
        here = queue.popleft()
        for p in near(grid, here):
            if p not in steps:
                steps[p] = steps[here] + 1
                queue.append(p)
    return here, steps[here]`,"The queue takes the places in the order of their distance. So the last one that comes out is the farthest one.","Like in `way`, but store the number of steps: one more than at the place where you came from.",{then:`T = [list("#######"),
     list("#   # #"),
     list("### # #"),
     list("#     #"),
     list("#######")]`,tests:{"farthest(T, (1, 1))":"((1, 5), 8)","farthest(T, (1, 5))":"((1, 1), 8)"},keys:["def","farthest(grid, start):","steps","= {start: 0}","queue","= deque([start])","while queue:","here","queue.popleft()","for p in","near(grid, here):","if p not in steps:","steps[p]","steps[here] + 1","queue.append(p)","return","here, steps[here]","max(steps, key=steps.get)"]}),e("The Solution","The last step: write `solved(grid, start, goal)`. It returns a **copy** of the grid with a `.` on every field of the way. The maze itself must stay as it is, so that you can print it without the solution first.",`def solved(grid, start, goal):
    copy = [row[:] for row in grid]
    for r, c in way(grid, start, goal):
        copy[r][c] = "."
    return copy`,"Every run gives a new maze and its solution. Make it larger with `block(20, 15)`, print it on paper, and give it to somebody.","`grid[:]` isn’t enough, because the rows inside would still be the same lists. Copy every row.",{play:`g = block(8, 8)
carve(g, Random())
end, n = farthest(g, (1, 1))
print(show(g))
print("From the top left to", end, "in", n, "steps.")
input("Enter shows the way. ")
print(show(solved(g, (1, 1), end)))`,then:`T = [list("#######"),
     list("#   # #"),
     list("### # #"),
     list("#     #"),
     list("#######")]`,tests:{'"".join(solved(T, (1, 1), (1, 5))[3])':"'#  ...#'",'"".join(solved(T, (1, 1), (1, 5))[1])':"'#...#.#'","(solved(T, (1, 1), (1, 5)), T[1][1])[1]":"' '"},keys:["def","solved(grid, start, goal):","copy","[row[:] for row in grid]","for r, c in","way(grid, start, goal):","copy[r][c]",'= "."',"return copy"]})]),i=JSON.parse(`{"189owad1ds":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["block",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"block"}}},{"l":7,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"carve"}}},{"l":26,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"show"}}},{"l":31,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"near"}}},{"l":38,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}],["way",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"function","s":"way"}}},{"l":54,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}],["way",{"r":"5"}],["farthest",{"r":"6"}]]}],"o":0,"h":{"6":{"t":"function","s":"farthest"}}},{"l":64,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}],["way",{"r":"5"}],["farthest",{"r":"6"}],["T",{"r":"7"}]]}],"o":0,"h":{"7":{"t":"list","i":[{"r":"8"},{"r":"9"},{"r":"10"},{"r":"11"},{"r":"12"}]},"8":{"t":"list","i":["'#'","'#'","'#'","'#'","'#'","'#'","'#'"]},"9":{"t":"list","i":["'#'","' '","' '","' '","'#'","' '","'#'"]},"10":{"t":"list","i":["'#'","'#'","'#'","' '","'#'","' '","'#'"]},"11":{"t":"list","i":["'#'","' '","' '","' '","' '","' '","'#'"]},"12":{"t":"list","i":["'#'","'#'","'#'","'#'","'#'","'#'","'#'"]}}}],"out":""},"1k6af66q7":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["block",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"block"}}},{"l":7,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"carve"}}},{"l":26,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"show"}}},{"l":30,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["T",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"list","i":[{"r":"5"},{"r":"6"},{"r":"7"},{"r":"8"},{"r":"9"}]},"5":{"t":"list","i":["'#'","'#'","'#'","'#'","'#'","'#'","'#'"]},"6":{"t":"list","i":["'#'","' '","' '","' '","'#'","' '","'#'"]},"7":{"t":"list","i":["'#'","'#'","'#'","' '","'#'","' '","'#'"]},"8":{"t":"list","i":["'#'","' '","' '","' '","' '","' '","'#'"]},"9":{"t":"list","i":["'#'","'#'","'#'","'#'","'#'","'#'","'#'"]}}},{"l":26,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["T",{"r":"4"}]],"l":35},{"n":"show","v":[["grid",{"r":"4"}]]}],"o":0,"e":"call"},{"l":27,"f":[0,{"n":"show","v":[["grid",{"r":"4"}],["look",{"r":"10"}]]}],"o":0,"h":{"10":{"t":"dict","k":[["'#'","'██'"],["' '","'  '"],["'.'","'··'"]]}}},{"l":28,"o":0,"e":"return","rv":"'██████████████\\\\n██      ██  ██\\\\n███…'"},{"l":35,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["T",{"r":"4"}]]}],"o":75}],"out":"██████████████\\n██      ██  ██\\n██████  ██  ██\\n██          ██\\n██████████████\\n"},"1ugk67p1hx":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["block",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"block"}}},{"l":7,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"carve"}}},{"l":26,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"show"}}},{"l":31,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"near"}}},{"l":38,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}],["way",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"function","s":"way"}}},{"l":54,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}],["way",{"r":"5"}],["farthest",{"r":"6"}]]}],"o":0,"h":{"6":{"t":"function","s":"farthest"}}},{"l":65,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}],["way",{"r":"5"}],["farthest",{"r":"6"}],["solved",{"r":"7"}]]}],"o":0,"h":{"7":{"t":"function","s":"solved"}}},{"l":70,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}],["way",{"r":"5"}],["farthest",{"r":"6"}],["solved",{"r":"7"}],["T",{"r":"8"}]]}],"o":0,"h":{"8":{"t":"list","i":[{"r":"9"},{"r":"10"},{"r":"11"},{"r":"12"},{"r":"13"}]},"9":{"t":"list","i":["'#'","'#'","'#'","'#'","'#'","'#'","'#'"]},"10":{"t":"list","i":["'#'","' '","' '","' '","'#'","' '","'#'"]},"11":{"t":"list","i":["'#'","'#'","'#'","' '","'#'","' '","'#'"]},"12":{"t":"list","i":["'#'","' '","' '","' '","' '","' '","'#'"]},"13":{"t":"list","i":["'#'","'#'","'#'","'#'","'#'","'#'","'#'"]}}}],"out":""},"8a2t4zij":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["block",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"block"}}},{"l":7,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"carve"}}}],"out":""},"ni80jw40":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["block",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"block"}}}],"out":""},"vdwzp15k":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["block",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"block"}}},{"l":7,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"carve"}}},{"l":26,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"show"}}},{"l":31,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"near"}}},{"l":38,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}],["way",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"function","s":"way"}}},{"l":53,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}],["way",{"r":"5"}],["T",{"r":"6"}]]}],"o":0,"h":{"6":{"t":"list","i":[{"r":"7"},{"r":"8"},{"r":"9"},{"r":"10"},{"r":"11"}]},"7":{"t":"list","i":["'#'","'#'","'#'","'#'","'#'","'#'","'#'"]},"8":{"t":"list","i":["'#'","' '","' '","' '","'#'","' '","'#'"]},"9":{"t":"list","i":["'#'","'#'","'#'","' '","'#'","' '","'#'"]},"10":{"t":"list","i":["'#'","' '","' '","' '","' '","' '","'#'"]},"11":{"t":"list","i":["'#'","'#'","'#'","'#'","'#'","'#'","'#'"]}}}],"out":""},"zeh0i7ug":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["block",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"block"}}},{"l":7,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"carve"}}},{"l":26,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"show"}}},{"l":31,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"near"}}},{"l":37,"f":[{"n":"main","v":[["block",{"r":"1"}],["carve",{"r":"2"}],["show",{"r":"3"}],["near",{"r":"4"}],["T",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"list","i":[{"r":"6"},{"r":"7"},{"r":"8"},{"r":"9"},{"r":"10"}]},"6":{"t":"list","i":["'#'","'#'","'#'","'#'","'#'","'#'","'#'"]},"7":{"t":"list","i":["'#'","' '","' '","' '","'#'","' '","'#'"]},"8":{"t":"list","i":["'#'","'#'","'#'","' '","'#'","' '","'#'"]},"9":{"t":"list","i":["'#'","' '","' '","' '","' '","' '","'#'"]},"10":{"t":"list","i":["'#'","'#'","'#'","'#'","'#'","'#'","'#'"]}}}],"out":""}}`);export{a as default,i as traces};
