import{l as n,c as e,A as i,a as t,x as s,t as a,v as r,y as l,u,w as h,z as o,d}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const c=`g = [[0, 0, 0, 0],
     [3, 0, 4, 0],
     [0, 3, 0, 0],
     [4, 0, 0, 1]]`,y=n("py3-u3-l5-sudoku","Sudoku Solver","A project: test a number, go on, take it back.","P3.3",[e("py3.3-backtrack","You will write a program that solves a sudoku. This is the small version: the numbers 1 to 4, each only once in every row, column and 2 × 2 box. 0 means empty.",i(`[0, 0, 0, 0],
[3, 0, 4, 0],
[0, 3, 0, 0],
[4, 0, 0, 1],`,`[2, 4, 1, 3],
[3, 1, 4, 2],
[1, 3, 2, 4],
[4, 2, 3, 1],`,[[[1],1],[[2],2],[[3],3],[[4],4]],"The program tries a number and goes on. If that doesn’t work, it takes the number back.",["Puzzle","Solved"]),"At the end, you will have a working solver.",{gate:!0}),t("py2.1-list-create py2.1-mutable","First you need to store the grid. The program will write numbers into it and delete them again. Which type is best?",["A list of rows, and each row is a list",["One text with 16 characters","You can’t change a text. For every try, you would have to make a new one."],["A set of the numbers","A set has no places and no duplicates. A sudoku needs both."]],"`grid[r][c]` reads a cell, and `grid[r][c] = 2` fills it. The rows are already lists, so they are easy to check.","You need fixed places, and you must be able to change them."),s("py2.5-listcomp py1.3-in-text","Is the number `n` allowed in row `r`, column `c`? Check the row and the column.",`def ok(grid, r, c, n):
    row = grid[⟦r⟧]
    col = [x[⟦c⟧] for x in grid]
    return n not in row + col

g = [[0, 3], [0, 0]]
print(ok(g, 1, 0, 3))
print(ok(g, 1, 1, 3))`,["n","0"],"The row is easy to get. For the column, you take item `c` from every row.","Which index gives you a whole row? Which one gives you a place in the row?",{out:`True
False`}),a("py1.2-floor-mod","Now for the box. Every box starts at row 0 or row 2. For a cell in row 3, the start is `3 // 2 * 2`. What does this print?","2","`3 // 2` is 1, and 1 times 2 is 2. So the box starts at row 2. For rows 0 and 1, you get 0.","Go from left to right: first `//`, then `*`.",{v:r("print(3 // 2 * 2)",{out:"2"})}),l("py2.2-enumerate py3.1-guard","Build `empty`. It returns the row and column of the first 0, or `None` if the grid is full.",`def empty(grid):
    for r, row in enumerate(grid):
        if 0 in row:
            return r, row.index(0)
    return None
print(empty([[1, 2], [0, 3]]))`,"`return` ends the function at the first 0. The last line runs only if no row has a 0.","Which `return` may run only after the loop has checked **all** rows?",{out:"(1, 0)"}),e("py3.3-backtrack py3.3-recursion","Now you have two helper functions. Next comes the main idea. Choose what `solve` should do in four situations.",u(["duck","There is no empty cell. So the grid is solved: return `True` to all the calls that are waiting."],["py-value","There is an empty cell. The numbers 1 and 2 are both allowed, and you can’t know which one is right.","Write 1 and go on",["Skip it and look for an easier cell","In a hard sudoku, there may be no easier cell. You have to try one."],["Give up and return `False`","It is too early for that. You haven’t tried the two numbers yet."],"This is a try. It may be wrong, and that is no problem."],["stack-calls","Now there is one empty cell less. How do you go on?","Call `solve` again",["Write a loop for each empty cell","You would need a loop inside a loop for every empty cell."],["Stop, because the first number is enough","There are ten more empty cells."],"It is the same problem, but smaller. That is recursion."],["scissors","Three calls later, no number fits in a cell.","Return `False` to the call that is waiting",["Start again with an empty grid","Then you would also lose the numbers that are right."],["Write a number that doesn’t fit","Then the grid is full, but wrong."],"This means: it can’t work from here. One of the earlier numbers was wrong."],["ladder","You are in the call that wrote the 1, and the inner call returned `False`.","Delete the 1 and try the 2",["Keep the 1, go to the next cell","The 1 is the reason why it didn’t work."],["Return `False` as well","Do that only when the 2 has failed too."],"Try, go on, take back. This is called ==backtracking==."]),"Try a number. If it fails, take it back.",{gate:!0}),t("py1.4-truthy py2.2-tuple","The first empty cell is in row 0, column 0. A 0 counts as false. What does this print?",["Yes, it prints `False`",["No, it prints `True`","The tuple has two items, even if both are 0. Only `()` is an empty tuple."],["It crashes","`not` works with every value, also with a tuple."]],"A tuple counts as false only if it is **empty**. The values in it don’t matter. `None` also counts as false, so `not spot` means “no empty cell left”. `spot is None` would be even clearer.","When does a tuple count as false?",{v:r(`spot = (0, 0)
print(not spot)`,{out:"False"}),sure:!0,role:"miscon"}),h("py2.1-copy py3.3-mutate-rebind","`puzzle` should keep the original numbers, but it has changed. Which line is wrong?",`grid = [[1, 0], [0, 1]]
puzzle = grid.copy()

grid[0][1] = 2
print(puzzle)`,2,"puzzle = [r.copy() for r in grid]","`grid.copy()` makes a new outer list, but it contains the **same rows**. You have to copy every row.","How many lists are in a grid? How many of them did `copy()` copy?",{wrong:"[[1, 2], [0, 1]]",out:"[[1, 0], [0, 1]]"}),o("py3.2-unpack-list py1.5-for","Print a grid without brackets and commas, one row per line, like `1 2` and `3 4`. You need only two lines.",`for row in g:
    print(*row)`,"The star passes the numbers of the row one by one, and `print` puts spaces between them.","What does a star before a list do in a call?",{given:"g = [[1, 2], [3, 4]]",out:`1 2
3 4`,keys:["for","in","print(","*"]}),o("py3.3-backtrack py3.3-recursion","Now put it all together. Complete `solve`: write `n` into the cell. If `solve(grid)` then works, return `True`. If no number worked, set the cell back to 0.",`def solve(grid):
    spot = empty(grid)
    if not spot:
        return True
    r, c = spot
    for n in range(1, 5):
        if ok(grid, r, c, n):
            grid[r][c] = n
            if solve(grid):
                return True
    grid[r][c] = 0
    return False`,"You wrote four lines, and the program solves every 4 × 4 sudoku. A 9 × 9 sudoku needs the same idea with bigger numbers.","You need three lines inside the `if ok`, and one line after the loop that empties the cell again.",{given:`def ok(grid, r, c, n):
    col = [row[c] for row in grid]
    t, s = r // 2 * 2, c // 2 * 2
    a, b = grid[t:t + 2]
    box = a[s:s + 2] + b[s:s + 2]
    seen = grid[r] + col + box
    return n not in seen
def empty(grid):
    for r, row in enumerate(grid):
        if 0 in row:
            return r, row.index(0)`,starter:`def solve(grid):
    spot = empty(grid)
    if not spot:
        return True
    r, c = spot
    for n in range(1, 5):
        if ok(grid, r, c, n):
            # three lines
    # wipe the cell
    return False`,then:c+`
done = solve(g)
for row in g:
    print(*row)`,tests:{done:"True",g:"[[2, 4, 1, 3], [3, 1, 4, 2], [1, 3, 2, 4], [4, 2, 3, 1]]","solve([[1, 2, 3, 0], [0, 0, 0, 4], [0, 0, 0, 0], [0, 0, 0, 0]])":"False"},keys:["grid[r][c]","= n","solve(grid)","return True"]}),d(["You have written a sudoku solver","`ok` checks a number, `empty` finds the next cell, `solve` does the rest","**Backtracking**: try, go on, take back","The same idea finds the way out of a maze","To copy a grid, copy every row"],"Recursion plus “take it back” solves hard puzzles.",{play:"sudoku"})],"mix"),w=JSON.parse('{"12mlgux2f":{"steps":[{"l":0,"f":[{"n":"main","v":[["grid",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[{"r":"2"},{"r":"3"}]},"2":{"t":"list","i":["1","0"]},"3":{"t":"list","i":["0","1"]}}},{"l":1,"f":[{"n":"main","v":[["grid",{"r":"1"}],["puzzle",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"list","i":[{"r":"5"},{"r":"6"}]},"5":{"t":"list","i":["1","0"]},"6":{"t":"list","i":["0","1"]}}},{"l":3,"o":0,"h":{"2":{"t":"list","i":["1","2"]}}},{"l":4,"o":17}],"out":"[[1, 0], [0, 1]]\\n"},"dkoqwqt":{"steps":[{"l":0,"f":[{"n":"main","v":[["spot",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"tuple","i":["0","0"]}}},{"l":1,"o":6}],"out":"False\\n"},"emoyekh":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":2}],"out":"2\\n"},"h95gru1e":{"steps":[{"l":0,"f":[{"n":"main","v":[["g",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[{"r":"2"},{"r":"3"}]},"2":{"t":"list","i":["1","2"]},"3":{"t":"list","i":["3","4"]}}},{"l":1,"f":[{"n":"main","v":[["g",{"r":"1"}],["row",{"r":"2"}]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":4,"t":[1,1]},{"l":1,"f":[{"n":"main","v":[["g",{"r":"1"}],["row",{"r":"3"}]]}],"o":4,"t":[1,2],"b":1},{"l":2,"o":8,"t":[1,2]},{"l":1,"o":8,"b":0}],"out":"1 2\\n3 4\\n"},"kllic84n":{"steps":[{"l":0,"f":[{"n":"main","v":[["ok",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"ok"}}},{"l":5,"f":[{"n":"main","v":[["ok",{"r":"1"}],["g",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[{"r":"3"},{"r":"4"}]},"3":{"t":"list","i":["0","3"]},"4":{"t":"list","i":["0","0"]}}},{"l":0,"f":[{"n":"main","v":[["ok",{"r":"1"}],["g",{"r":"2"}]],"l":6},{"n":"ok","v":[["grid",{"r":"2"}],["r","1"],["c","0"],["n","3"]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"ok","v":[["grid",{"r":"2"}],["r","1"],["c","0"],["n","3"],["row",{"r":"4"}]]}],"o":0},{"l":2,"f":[0,{"n":"ok","v":[["grid",{"r":"2"}],["r","1"],["c","0"],["n","3"],["row",{"r":"4"}],["col",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"list","i":["0","0"]}}},{"l":3,"o":0,"e":"return","rv":"True"},{"l":6,"f":[{"n":"main","v":[["ok",{"r":"1"}],["g",{"r":"2"}]]}],"o":5},{"l":0,"f":[{"n":"main","v":[["ok",{"r":"1"}],["g",{"r":"2"}]],"l":7},{"n":"ok","v":[["grid",{"r":"2"}],["r","1"],["c","1"],["n","3"]]}],"o":5,"e":"call"},{"l":1,"f":[0,{"n":"ok","v":[["grid",{"r":"2"}],["r","1"],["c","1"],["n","3"],["row",{"r":"4"}]]}],"o":5},{"l":2,"f":[0,{"n":"ok","v":[["grid",{"r":"2"}],["r","1"],["c","1"],["n","3"],["row",{"r":"4"}],["col",{"r":"6"}]]}],"o":5,"h":{"6":{"t":"list","i":["3","0"]}}},{"l":3,"o":5,"e":"return","rv":"False"},{"l":7,"f":[{"n":"main","v":[["ok",{"r":"1"}],["g",{"r":"2"}]]}],"o":11}],"out":"True\\nFalse\\n"},"o7err722":{"steps":[{"l":0,"f":[{"n":"main","v":[["grid",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[{"r":"2"},{"r":"3"}]},"2":{"t":"list","i":["1","0"]},"3":{"t":"list","i":["0","1"]}}},{"l":1,"f":[{"n":"main","v":[["grid",{"r":"1"}],["puzzle",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"list","i":[{"r":"2"},{"r":"3"}]}}},{"l":3,"o":0,"h":{"2":{"t":"list","i":["1","2"]}}},{"l":4,"o":17}],"out":"[[1, 2], [0, 1]]\\n"},"qppil44a":{"steps":[{"l":0,"f":[{"n":"main","v":[["empty",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"empty"}}},{"l":0,"f":[{"n":"main","v":[["empty",{"r":"1"}]],"l":5},{"n":"empty","v":[["grid",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"list","i":[{"r":"3"},{"r":"4"}]},"3":{"t":"list","i":["1","2"]},"4":{"t":"list","i":["0","3"]}}},{"l":1,"f":[0,{"n":"empty","v":[["grid",{"r":"2"}],["r","0"],["row",{"r":"3"}]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1],"b":0},{"l":1,"f":[0,{"n":"empty","v":[["grid",{"r":"2"}],["r","1"],["row",{"r":"4"}]]}],"o":0,"t":[1,2],"b":1},{"l":2,"o":0,"t":[1,2],"b":1},{"l":3,"o":0,"t":[1,2],"e":"return","rv":{"r":"5"},"h":{"5":{"t":"tuple","i":["1","0"]}}},{"l":5,"f":[{"n":"main","v":[["empty",{"r":"1"}]]}],"o":7}],"out":"(1, 0)\\n"}}');export{y as default,w as traces};
