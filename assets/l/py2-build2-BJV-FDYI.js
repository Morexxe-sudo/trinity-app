import{F as r,G as e}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const a=r("py2-build2","The Treasure Island","signpost","P2.5",`ROWS = ["..~..",
        ".~...",
        "...~.",
        "~~..~",
        "..~.$"]
MOVES = {"n": (-1, 0), "s": (1, 0),
         "w": (0, -1), "e": (0, 1)}
`,[e("Where Is the Treasure?","You build a treasure hunt on an island. `ROWS` is the map: `.` is grass, `~` is water, and `$` is the treasure. Find the `$` and store its place as a tuple `(row, column)` in `treasure`. Count from 0. Your code must work for every map.",`for r, row in enumerate(ROWS):
    if "$" in row:
        treasure = (r, row.index("$"))`,'`enumerate` gives you the number of the row together with the row. `row.index("$")` gives the column.','Loop over the rows with `enumerate`. Is `"$"` in this row? Then `row.index("$")` is the column.',{tests:{treasure:"(4, 4)"},keys:["for","r, row","in","enumerate(ROWS):","if",'"$"',"row:","treasure","=","(r,",'row.index("$"))']}),e("Take a Walk",'You begin at `place = (0, 0)`, in the top left corner. Ask `input("Where? ")` again and again. `n`, `s`, `w` and `e` change the place: `MOVES` tells you by how much. `stop` ends the walk. For all other words, print `Use n, s, w or e.`',`place = (0, 0)
while True:
    word = input("Where? ")
    if word == "stop":
        break
    if word not in MOVES:
        print("Use n, s, w or e.")
        continue
    down, right = MOVES[word]
    place = (place[0] + down, place[1] + right)`,'`MOVES` is a dict with tuples: `MOVES["s"]` is `(1, 0)`, so one row down and no column to the right. You don’t need four `if`s.',"`while True:` with a `break` for `stop`. A tuple can’t be changed, so make a new one from the old place and the move.",{typed:["s","up","e","stop"],tests:{place:"(1, 1)"},out:`Where? s
Where? up
Use n, s, w or e.
Where? e
Where? stop`,keys:["place","=","(0, 0)","while True:","word",'input("Where? ")',"if",'== "stop":',"break","not in MOVES:",'print("Use n, s, w or e.")',"continue","down, right","MOVES[word]","(place[0] + down,","place[1] + right)"]}),e("No Swimming","Now you can walk into the water, and even off the map. Change the last line: calculate the new row and column first. Only go there if they are on the map and there is no water (`~`). Otherwise, print `You can't go there.`",`    r, c = place[0] + down, place[1] + right
    if (r in range(5) and c in range(5)
            and ROWS[r][c] != "~"):
        place = (r, c)
    else:
        print("You can't go there.")`,"First check that the place is on the map, and only then look into `ROWS[r][c]`. In the other order, the program could crash. And -1 would be the **last** row!","Store the new place in `r, c`. Are both in `range(5)`? What is at `ROWS[r][c]`?",{swap:"    place = (place[0] + down, place[1] + right)",typed:["w","s","e","s","stop"],tests:{place:"(2, 0)"},out:`Where? w
You can't go there.
Where? s
Where? e
You can't go there.
Where? s
Where? stop`,keys:["r, c","=","place[0] + down,","place[1] + right","if","r in range(5)","and","c in range(5)","ROWS[r][c]",'!= "~"',":","place","(r, c)","else:",`print("You can't go there.")`]}),e("Draw What You Know","At the beginning, you know nothing about the island. Keep all places where you have been in the set `seen`. Before every question, print the map, row by row: `@` is you, a place in `seen` shows its field, and everything else is a `?`.",`seen = set()
while True:
    seen.add(place)
    for r, row in enumerate(ROWS):
        line = ""
        for c, field in enumerate(row):
            if (r, c) == place:
                line += "@"
            elif (r, c) in seen:
                line += field
            else:
                line += "?"
        print(line)
    word = input("Where? ")`,"Two loops, one inside the other: the rows, and in each row the fields. The set remembers every place only once, even if you walk around in circles.","Start with an empty set before the loop. At the top of the loop, add your place. Then build one text for each row.",{swap:`while True:
    word = input("Where? ")`,typed:["s","s","stop"],out:`@????
?????
?????
?????
?????
Where? s
.????
@????
?????
?????
?????
Where? s
.????
.????
@????
?????
?????
Where? stop`,keys:["seen","set()","while True:","seen.add(place)","for r, row in enumerate(ROWS):","line",'""',"for c, field in enumerate(row):","if","(r, c)","== place:","elif","in seen:","else:","+=",'"@"',"field",'"?"',"print(line)","word",'input("Where? ")']}),e("Remember the Water","When you try to walk into the water, you see it. So the map should show this `~` from now on. One new line is enough. Where does it go?",`    seen.add((r, c))
    if (r in range(5) and c in range(5)`,"One line, because `seen` and the drawing do the rest. Places outside of the map may be in the set, too: nobody draws them.","The new place `(r, c)` goes into `seen`, no matter if you can walk there. So add it before the `if`.",{swap:"    if (r in range(5) and c in range(5)",typed:["s","e","stop"],out:`@????
?????
?????
?????
?????
Where? s
.????
@????
?????
?????
?????
Where? e
You can't go there.
.????
@~???
?????
?????
?????
Where? stop`,keys:["seen.add(","(r, c)",")","place"]}),e("Warmer, Colder","After the map, tell the player how far the treasure is: the rows plus the columns between you and it, like `Fields to go: 8`. If you are **at** the treasure, print `You have it!` instead, and end the game.",`        print(line)
    if place == treasure:
        print("You have it!")
        break
    far = (abs(place[0] - treasure[0])
           + abs(place[1] - treasure[1]))
    print("Fields to go:", far)
    word = input("Where? ")`,"The game is ready. Draw your own island in `ROWS`, and let somebody else find the treasure. For a larger map, change `range(5)`, too.","`abs` makes a negative number positive. How many rows are between `place[0]` and `treasure[0]`? And how many columns?",{swap:`        print(line)
    word = input("Where? ")`,typed:["s","s","e","e","s","e","s","e"],out:`@????
?????
?????
?????
?????
Fields to go: 8
Where? s
.????
@????
?????
?????
?????
Fields to go: 7
Where? s
.????
.????
@????
?????
?????
Fields to go: 6
Where? e
.????
.????
.@???
?????
?????
Fields to go: 5
Where? e
.????
.????
..@??
?????
?????
Fields to go: 4
Where? s
.????
.????
...??
??@??
?????
Fields to go: 3
Where? e
.????
.????
...??
??.@?
?????
Fields to go: 2
Where? s
.????
.????
...??
??..?
???@?
Fields to go: 1
Where? e
.????
.????
...??
??..?
???.@
You have it!`,keys:["if","place","== treasure:",'print("You have it!")',"break","far","=","abs(place[0] - treasure[0])","+","abs(place[1] - treasure[1])",'print("Fields to go:", far)',"print(line)","word",'input("Where? ")']})]),i=JSON.parse(`{"16yv3h6i3":{"steps":[{"l":0,"f":[{"n":"main","v":[["ROWS",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'..~..'","'.~...'","'...~.'","'~~..~'","'..~.$'"]}}},{"l":5,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"dict","k":[["'n'",{"r":"3"}],["'s'",{"r":"4"}],["'w'",{"r":"5"}],["'e'",{"r":"6"}]]},"3":{"t":"tuple","i":["-1","0"]},"4":{"t":"tuple","i":["1","0"]},"5":{"t":"tuple","i":["0","-1"]},"6":{"t":"tuple","i":["0","1"]}}},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","0"],["row","'..~..'"]]}],"o":0,"t":[8,1],"b":1},{"l":9,"o":0,"t":[8,1],"b":0},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","1"],["row","'.~...'"]]}],"o":0,"t":[8,2],"b":1},{"l":9,"o":0,"t":[8,2],"b":0},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","2"],["row","'...~.'"]]}],"o":0,"t":[8,3],"b":1},{"l":9,"o":0,"t":[8,3],"b":0},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","3"],["row","'~~..~'"]]}],"o":0,"t":[8,4],"b":1},{"l":9,"o":0,"t":[8,4],"b":0},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"]]}],"o":0,"t":[8,5],"b":1},{"l":9,"o":0,"t":[8,5],"b":1},{"l":10,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}]]}],"o":0,"t":[8,5],"h":{"7":{"t":"tuple","i":["4","4"]}}},{"l":8,"o":0,"b":0},{"l":12,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"8"}]]}],"o":0,"h":{"8":{"t":"tuple","i":["0","0"]}}},{"l":13,"o":0,"t":[13,1],"b":1},{"l":14,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"8"}],["word","'w'"]]}],"o":9,"t":[13,1]},{"l":15,"o":9,"t":[13,1],"b":0},{"l":17,"o":9,"t":[13,1],"b":0},{"l":20,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"8"}],["word","'w'"],["down","0"],["right","-1"]]}],"o":9,"t":[13,1]},{"l":21,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","0"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"8"}],["word","'w'"],["down","0"],["right","-1"],["c","-1"]]}],"o":9,"t":[13,1]},{"l":22,"o":9,"t":[13,1],"b":0},{"l":26,"o":29,"t":[13,1]},{"l":13,"o":29,"t":[13,2],"b":1},{"l":14,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","0"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"8"}],["word","'s'"],["down","0"],["right","-1"],["c","-1"]]}],"o":38,"t":[13,2]},{"l":15,"o":38,"t":[13,2],"b":0},{"l":17,"o":38,"t":[13,2],"b":0},{"l":20,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","0"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"8"}],["word","'s'"],["down","1"],["right","0"],["c","-1"]]}],"o":38,"t":[13,2]},{"l":21,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","1"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"8"}],["word","'s'"],["down","1"],["right","0"],["c","0"]]}],"o":38,"t":[13,2]},{"l":22,"o":38,"t":[13,2],"b":1},{"l":24,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","1"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"9"}],["word","'s'"],["down","1"],["right","0"],["c","0"]]}],"o":38,"t":[13,2],"h":{"9":{"t":"tuple","i":["1","0"]}}},{"l":13,"o":38,"t":[13,3],"b":1},{"l":14,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","1"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"9"}],["word","'e'"],["down","1"],["right","0"],["c","0"]]}],"o":47,"t":[13,3]},{"l":15,"o":47,"t":[13,3],"b":0},{"l":17,"o":47,"t":[13,3],"b":0},{"l":20,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","1"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"9"}],["word","'e'"],["down","0"],["right","1"],["c","0"]]}],"o":47,"t":[13,3]},{"l":21,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","1"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"9"}],["word","'e'"],["down","0"],["right","1"],["c","1"]]}],"o":47,"t":[13,3]},{"l":22,"o":47,"t":[13,3],"b":0},{"l":26,"o":67,"t":[13,3]},{"l":13,"o":67,"t":[13,4],"b":1},{"l":14,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","1"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"9"}],["word","'s'"],["down","0"],["right","1"],["c","1"]]}],"o":76,"t":[13,4]},{"l":15,"o":76,"t":[13,4],"b":0},{"l":17,"o":76,"t":[13,4],"b":0},{"l":20,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","1"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"9"}],["word","'s'"],["down","1"],["right","0"],["c","1"]]}],"o":76,"t":[13,4]},{"l":21,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","2"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"9"}],["word","'s'"],["down","1"],["right","0"],["c","0"]]}],"o":76,"t":[13,4]},{"l":22,"o":76,"t":[13,4],"b":1},{"l":24,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","2"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"10"}],["word","'s'"],["down","1"],["right","0"],["c","0"]]}],"o":76,"t":[13,4],"h":{"10":{"t":"tuple","i":["2","0"]}}},{"l":13,"o":76,"t":[13,5],"b":1},{"l":14,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","2"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"10"}],["word","'stop'"],["down","1"],["right","0"],["c","0"]]}],"o":88,"t":[13,5]},{"l":15,"o":88,"t":[13,5],"b":1},{"l":16,"o":88,"t":[13,5]}],"out":"Where? w\\nYou can't go there.\\nWhere? s\\nWhere? e\\nYou can't go there.\\nWhere? s\\nWhere? stop\\n"},"1m9ja6d6u":{"steps":[{"l":0,"f":[{"n":"main","v":[["ROWS",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'..~..'","'.~...'","'...~.'","'~~..~'","'..~.$'"]}}},{"l":5,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"dict","k":[["'n'",{"r":"3"}],["'s'",{"r":"4"}],["'w'",{"r":"5"}],["'e'",{"r":"6"}]]},"3":{"t":"tuple","i":["-1","0"]},"4":{"t":"tuple","i":["1","0"]},"5":{"t":"tuple","i":["0","-1"]},"6":{"t":"tuple","i":["0","1"]}}},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","0"],["row","'..~..'"]]}],"o":0,"t":[8,1],"b":1},{"l":9,"o":0,"t":[8,1],"b":0},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","1"],["row","'.~...'"]]}],"o":0,"t":[8,2],"b":1},{"l":9,"o":0,"t":[8,2],"b":0},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","2"],["row","'...~.'"]]}],"o":0,"t":[8,3],"b":1},{"l":9,"o":0,"t":[8,3],"b":0},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","3"],["row","'~~..~'"]]}],"o":0,"t":[8,4],"b":1},{"l":9,"o":0,"t":[8,4],"b":0},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"]]}],"o":0,"t":[8,5],"b":1},{"l":9,"o":0,"t":[8,5],"b":1},{"l":10,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}]]}],"o":0,"t":[8,5],"h":{"7":{"t":"tuple","i":["4","4"]}}},{"l":8,"o":0,"b":0}],"out":""},"gl7p6we3":{"steps":[{"l":0,"f":[{"n":"main","v":[["ROWS",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'..~..'","'.~...'","'...~.'","'~~..~'","'..~.$'"]}}},{"l":5,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"dict","k":[["'n'",{"r":"3"}],["'s'",{"r":"4"}],["'w'",{"r":"5"}],["'e'",{"r":"6"}]]},"3":{"t":"tuple","i":["-1","0"]},"4":{"t":"tuple","i":["1","0"]},"5":{"t":"tuple","i":["0","-1"]},"6":{"t":"tuple","i":["0","1"]}}},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","0"],["row","'..~..'"]]}],"o":0,"t":[8,1],"b":1},{"l":9,"o":0,"t":[8,1],"b":0},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","1"],["row","'.~...'"]]}],"o":0,"t":[8,2],"b":1},{"l":9,"o":0,"t":[8,2],"b":0},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","2"],["row","'...~.'"]]}],"o":0,"t":[8,3],"b":1},{"l":9,"o":0,"t":[8,3],"b":0},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","3"],["row","'~~..~'"]]}],"o":0,"t":[8,4],"b":1},{"l":9,"o":0,"t":[8,4],"b":0},{"l":8,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"]]}],"o":0,"t":[8,5],"b":1},{"l":9,"o":0,"t":[8,5],"b":1},{"l":10,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}]]}],"o":0,"t":[8,5],"h":{"7":{"t":"tuple","i":["4","4"]}}},{"l":8,"o":0,"b":0},{"l":12,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"8"}]]}],"o":0,"h":{"8":{"t":"tuple","i":["0","0"]}}},{"l":13,"o":0,"t":[13,1],"b":1},{"l":14,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"8"}],["word","'s'"]]}],"o":9,"t":[13,1]},{"l":15,"o":9,"t":[13,1],"b":0},{"l":17,"o":9,"t":[13,1],"b":0},{"l":20,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"8"}],["word","'s'"],["down","1"],["right","0"]]}],"o":9,"t":[13,1]},{"l":21,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"9"}],["word","'s'"],["down","1"],["right","0"]]}],"o":9,"t":[13,1],"h":{"9":{"t":"tuple","i":["1","0"]}}},{"l":13,"o":9,"t":[13,2],"b":1},{"l":14,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"9"}],["word","'up'"],["down","1"],["right","0"]]}],"o":19,"t":[13,2]},{"l":15,"o":19,"t":[13,2],"b":0},{"l":17,"o":19,"t":[13,2],"b":1},{"l":18,"o":37,"t":[13,2]},{"l":19,"o":37,"t":[13,2]},{"l":13,"o":37,"t":[13,3],"b":1},{"l":14,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"9"}],["word","'e'"],["down","1"],["right","0"]]}],"o":46,"t":[13,3]},{"l":15,"o":46,"t":[13,3],"b":0},{"l":17,"o":46,"t":[13,3],"b":0},{"l":20,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"9"}],["word","'e'"],["down","0"],["right","1"]]}],"o":46,"t":[13,3]},{"l":21,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"10"}],["word","'e'"],["down","0"],["right","1"]]}],"o":46,"t":[13,3],"h":{"10":{"t":"tuple","i":["1","1"]}}},{"l":13,"o":46,"t":[13,4],"b":1},{"l":14,"f":[{"n":"main","v":[["ROWS",{"r":"1"}],["MOVES",{"r":"2"}],["r","4"],["row","'..~.$'"],["treasure",{"r":"7"}],["place",{"r":"10"}],["word","'stop'"],["down","0"],["right","1"]]}],"o":58,"t":[13,4]},{"l":15,"o":58,"t":[13,4],"b":1},{"l":16,"o":58,"t":[13,4]}],"out":"Where? s\\nWhere? up\\nUse n, s, w or e.\\nWhere? e\\nWhere? stop\\n"}}`);export{a as default,i as traces};
