import{J as t,K as e}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const a=t("py11-u5-code","Graphs","P11.5",[e("From Pairs to a Graph","road",1,'Write `graph(pairs)`. `pairs` is a list like `[("A", "B"), ("B", "C")]`. Return a dict: node → **sorted** list of its neighbours. Every road goes in both directions.',`def graph(pairs):
    net = {}
    for a, b in pairs:
        net.setdefault(a, []).append(b)
        net.setdefault(b, []).append(a)
    return {k: sorted(v) for k, v in net.items()}`,"Every connection is written down twice: once on each side.","For each pair: `b` is a neighbour of `a`, and `a` is a neighbour of `b`.",{tests:{'graph([("A", "B"), ("B", "C")])':"{'A': ['B'], 'B': ['A', 'C'], 'C': ['B']}","graph([])":"{}"}}),e("Can I Get There?","signpost",1,"Write `can(net, a, b)`: `True` if there is a way from `a` to `b`.",`def can(net, a, b):
    seen, todo = {a}, [a]
    while todo:
        here = todo.pop()
        if here == b:
            return True
        for n in net[here]:
            if n not in seen:
                seen.add(n)
                todo.append(n)
    return False`,"Without `seen`, it would run for ever in a circle.","A list with the open nodes, and a set with those that you have seen.",{given:`NET = {"A": ["B"], "B": ["A", "C"],
       "C": ["B"], "X": ["Y"], "Y": ["X"]}`,tests:{'can(NET, "A", "C")':"True",'can(NET, "A", "Y")':"False",'can(NET, "X", "X")':"True"}}),e("The Whole Way","road",2,"Write `way(net, a, b)`: a list with the nodes on a **shortest** way from `a` to `b` (with both ends), or `None`. In the tests, there is only one shortest way.",`def way(net, a, b):
    came, q = {a: None}, deque([a])
    while q:
        here = q.popleft()
        for n in net[here]:
            if n not in came:
                came[n] = here
                q.append(n)
    if b not in came:
        return None
    out = []
    while b is not None:
        out.append(b)
        b = came[b]
    return out[::-1]`,"`came` does two jobs: it knows the way back, and it remembers who has been seen.","Breadth first with a dict “where did I come from?”. Then walk back from `b`.",{given:`from collections import deque
NET = {"A": "BC", "B": "AD", "C": "AE",
       "D": "BEF", "E": "CDG", "F": "D",
       "G": "E", "X": ""}`,tests:{'way(NET, "A", "G")':"['A', 'C', 'E', 'G']",'way(NET, "A", "A")':"['A']",'way(NET, "A", "X")':"None"}}),e("How Big Is the Lake?","aquarium",2,"A map is a list of texts. `~` is water. Write `lake(rows)`: the size of the **largest** lake (fields that touch at a side). If there is no water, it is 0.",`def lake(rows):
    water = {(r, c) for r, row in enumerate(rows)
             for c, x in enumerate(row) if x == "~"}
    best = 0
    while water:
        todo, n = [water.pop()], 0
        while todo:
            r, c = todo.pop()
            n += 1
            for p in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                if p in water:
                    water.remove(p)
                    todo.append(p)
        best = max(best, n)
    return best`,"You take every field out of the set as soon as you find it. So the set is also the memory.","Collect all water fields in a set. Take one, and then all its neighbours, until this lake is empty. Then the next lake begins.",{tests:{'lake(["~~..", "..~~", "~.~."])':"3",'lake(["...."])':"0",'lake(["~" * 100] * 100)':"10000"}}),e("Which Course Next?","books",2,"Write `plan(needs)`. `needs` is a dict: course → list of the courses that you need before. Return one order that works. If there are several free courses, take the one that comes first in the **alphabet**. If there is a circle, return `None`.",`def plan(needs):
    order = []
    while len(order) < len(needs):
        free = [c for c in needs if c not in order
                and all(n in order for n in needs[c])]
        if not free:
            return None
        order.append(min(free))
    return order`,"In each round, you take only **one** course, because after it, another one could be free that comes earlier in the alphabet.","Who isn’t in the plan yet, but everything that they need is? Nobody? Then it is a circle.",{tests:{'plan({"web": ["py", "db"], "db": ["py"], "py": [], "art": []})':"['art', 'py', 'db', 'web']",'plan({"a": ["b"], "b": ["a"]})':"None","plan({})":"[]"}}),e("The Cheapest Flight","plane",3,"Write `price(net, a, b)`. `net` is a dict: town → `{neighbour: price}`. Return the smallest total price, or `None` if there is no way. Use a heap.",`def price(net, a, b):
    best, todo = {a: 0}, [(0, a)]
    while todo:
        c, here = heapq.heappop(todo)
        if here == b:
            return c
        if c > best[here]:
            continue
        for n, more in net[here].items():
            if c + more < best.get(n, float("inf")):
                best[n] = c + more
                heapq.heappush(todo, (c + more, n))`,"When the goal comes out of the heap, its price is final. If the heap gets empty before that, there is no way, and the function returns `None`.","Dijkstra: always go on from the town with the smallest total so far.",{given:`import heapq
NET = {"Rome": {"Paris": 90, "Oslo": 200},
       "Paris": {"Oslo": 80, "Cairo": 300},
       "Oslo": {"Cairo": 150}, "Cairo": {},
       "Lima": {}}`,tests:{'price(NET, "Rome", "Cairo")':"320",'price(NET, "Rome", "Oslo")':"170",'price(NET, "Rome", "Lima")':"None",'price(NET, "Rome", "Rome")':"0"}})]),i=JSON.parse(`{"124yk0g7e":{"steps":[{"l":0,"f":[{"n":"main","v":[["plan",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"plan"}}}],"out":""},"1lcjv5kct":{"steps":[{"l":0,"f":[{"n":"main","v":[["lake",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"lake"}}}],"out":""},"1mcya37do":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["NET",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'A'","'BC'"],["'B'","'AD'"],["'C'","'AE'"],["'D'","'BEF'"],["'E'","'CDG'"],["'F'","'D'"],["'G'","'E'"],["'X'","''"]]}}},{"l":4,"f":[{"n":"main","v":[["NET",{"r":"1"}],["way",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"way"}}}],"out":""},"ialxeg53":{"steps":[{"l":0,"f":[{"n":"main","v":[["graph",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"graph"}}}],"out":""},"kjcj6e9m":{"steps":[{"l":0,"f":[{"n":"main","v":[["NET",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'A'",{"r":"2"}],["'B'",{"r":"3"}],["'C'",{"r":"4"}],["'X'",{"r":"5"}],["'Y'",{"r":"6"}]]},"2":{"t":"list","i":["'B'"]},"3":{"t":"list","i":["'A'","'C'"]},"4":{"t":"list","i":["'B'"]},"5":{"t":"list","i":["'Y'"]},"6":{"t":"list","i":["'X'"]}}},{"l":2,"f":[{"n":"main","v":[["NET",{"r":"1"}],["can",{"r":"7"}]]}],"o":0,"h":{"7":{"t":"function","s":"can"}}}],"out":""},"uqz0puf5":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["NET",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'Rome'",{"r":"2"}],["'Paris'",{"r":"3"}],["'Oslo'",{"r":"4"}],["'Cairo'",{"r":"5"}],["'Lima'",{"r":"6"}]]},"2":{"t":"dict","k":[["'Paris'","90"],["'Oslo'","200"]]},"3":{"t":"dict","k":[["'Oslo'","80"],["'Cairo'","300"]]},"4":{"t":"dict","k":[["'Cairo'","150"]]},"5":{"t":"dict","k":[]},"6":{"t":"dict","k":[]}}},{"l":5,"f":[{"n":"main","v":[["NET",{"r":"1"}],["price",{"r":"7"}]]}],"o":0,"h":{"7":{"t":"function","s":"price"}}}],"out":""}}`);export{a as default,i as traces};
