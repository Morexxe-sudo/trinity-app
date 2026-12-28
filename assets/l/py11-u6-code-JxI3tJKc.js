import{J as n,K as e,M as t}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const o=n("py11-u6-code","Try and Remember","P11.6",[e("All Bags","bag",1,"Write `bags(things)`: a list of all possible bags, each one as a list. The order of the bags doesn’t matter, but the things in a bag keep their order. For 3 things, there are 8 bags.",`def bags(things):
    if not things:
        return [[]]
    small = bags(things[1:])
    return small + [[things[0]] + b for b in small]`,"All bags without the first thing, and the same ones with it.","For no things, there is one bag: the empty one. Otherwise: all smaller bags, once without and once with the first thing.",{tests:{'sorted(bags(["a", "b"]))':"[[], ['a'], ['a', 'b'], ['b']]","len(bags(list(range(10))))":"1024","bags([])":"[[]]"}}),t("Too Slow for Stairs",1,"The answer is right, but for 60 stairs, the program would need years. Repair it with **one** line.",`from functools import cache
def ways(n):
    if n < 2:
        return 1
    return ways(n - 1) + ways(n - 2)`,`from functools import cache
@cache
def ways(n):
    if n < 2:
        return 1
    return ways(n - 1) + ways(n - 2)`,"There are only 61 different questions. `@cache` makes sure that each one is calculated only once.","The same small questions come again and again. What saves an answer?",{tests:{"ways(5)":"8","ways(60)":"2504730781961"}}),e("Fewest Coins","coins",2,"Write `fewest(coins, price)`: the smallest number of coins that make exactly `price`. There are enough of each. If it isn’t possible, return `None`.",`def fewest(coins, price):
    best = [0]
    for p in range(1, price + 1):
        ways = [best[p - c] for c in coins
                if c <= p and best[p - c] is not None]
        best.append(1 + min(ways) if ways else None)
    return best[price]`,"The table begins with price 0, and each answer uses smaller ones. `None` means: this price isn’t possible.","For each price from 1 up: try each coin as the last one. How many coins did the rest need?",{tests:{"fewest([1, 5, 7], 10)":"2","fewest([5], 7)":"None","fewest([3, 7], 0)":"0","fewest([1, 7, 10, 22], 1000)":"46"}}),e("Eight Queens","ladder",3,"Write `queens(n)`: in how many ways can you put `n` queens on an `n` × `n` board, so that none attacks another one? Two queens attack each other in the same row, column or diagonal.",`def queens(n, cols=()):
    r = len(cols)
    if r == n:
        return 1
    return sum(queens(n, cols + (c,)) for c in range(n)
               if all(c != k and abs(c - k) != r - i
                      for i, k in enumerate(cols)))`,"One queen per row, so you only choose the column. A tuple is practical here: `cols + (c,)` makes a new one, and you don’t have to take anything back.","Go row by row. A column `c` is free if no earlier queen is in it, and `abs(c - k)` is different from the distance of the rows.",{tests:{"queens(4)":"2","queens(1)":"1","queens(3)":"0","queens(6)":"4","queens(8)":"92"}}),e("Did You Mean …?","magnifier",3,"Write `distance(a, b)`: how many changes make `a` into `b`? One change is: put in, delete or replace one letter.",`@cache
def distance(a, b):
    if not a or not b:
        return len(a) + len(b)
    if a[0] == b[0]:
        return distance(a[1:], b[1:])
    return 1 + min(distance(a[1:], b),
                   distance(a, b[1:]),
                   distance(a[1:], b[1:]))`,"With this function, you can build “Did you mean …?”: `min(words, key=lambda w: distance(w, typed))`.","Look at the first letters. Are they equal? Then go on. If not: delete, put in or replace, and take the smallest one of the three.",{given:"from functools import cache",tests:{'distance("cat", "cart")':"1",'distance("", "abc")':"3",'distance("kitten", "sitting")':"3",'distance("algorithm", "logarithm")':"3"}}),e("Solve the Sudoku","puzzle",3,"Write `solve(g)`. `g` is a 4 × 4 Sudoku: a list of lists, and 0 is an empty field. In each row, column and 2 × 2 box, the numbers 1 to 4 appear once. `free(g, r, c)` gives you the numbers that fit. Fill `g` itself, and return `True` if it worked.",`def solve(g):
    for r in range(4):
        for c in range(4):
            if g[r][c] == 0:
                for n in free(g, r, c):
                    g[r][c] = n
                    if solve(g):
                        return True
                    g[r][c] = 0
                return False
    return True`,"Choose, go on, take it back. If no number fits, `False` tells the call before that its choice was wrong.","Look for the first empty field. Try each number that fits, and call `solve` again. If it fails, write 0 again.",{given:`def free(g, r, c):
    a, b = r // 2 * 2, c // 2 * 2
    used = {*g[r], *(x[c] for x in g),
            *g[a][b:b+2], *g[a+1][b:b+2]}
    return {1, 2, 3, 4} - used`,then:`S = [[1, 0, 0, 0], [0, 0, 3, 0],
     [0, 4, 0, 0], [0, 0, 0, 2]]
ok = solve(S)
BAD = [[1, 1, 0, 0], [0] * 4,
       [0, 0, 1, 0], [2, 3, 4, 0]]`,tests:{ok:"True","all(sorted(r) == [1, 2, 3, 4] for r in S)":"True","all(sorted(c) == [1, 2, 3, 4] for c in zip(*S))":"True","S[0][0], S[1][2], S[2][1], S[3][3]":"(1, 3, 4, 2)","solve(BAD)":"False"}})]),i=JSON.parse('{"13q6aer37":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["ways",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"_lru_cache_wrapper","s":"functools._lru_cache_wrapper ob…"}}}],"out":""},"1ltvtgv80":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["distance",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"_lru_cache_wrapper","s":"functools._lru_cache_wrapper ob…"}}}],"out":""},"1oxcptz6w":{"steps":[{"l":0,"f":[{"n":"main","v":[["fewest",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"fewest"}}}],"out":""},"1pp2qu46i":{"steps":[{"l":0,"f":[{"n":"main","v":[["queens",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"queens","k":[["cols=",{"r":"2"}]]},"2":{"t":"tuple","i":[]}}}],"out":""},"t8px0d3t":{"steps":[{"l":0,"f":[{"n":"main","v":[["bags",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"bags"}}}],"out":""}}');export{o as default,i as traces};
