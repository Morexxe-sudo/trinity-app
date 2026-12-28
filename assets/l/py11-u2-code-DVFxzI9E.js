import{J as e,K as t,M as r}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const i=e("py11-u2-code","Sort It Yourself","P11.2",[t("Is It in Order?","playing-cards",1,"Write `in_order(xs)`: `True` if every value is at least as large as the one before it. Don’t sort.",`def in_order(xs):
    return all(a <= b for a, b in zip(xs, xs[1:]))`,"With this function, you can test every sort that you write.","Compare each value with the next one. `zip(xs, xs[1:])` gives you the neighbours.",{tests:{"in_order([1, 2, 2, 5])":"True","in_order([1, 3, 2])":"False","in_order([])":"True"}}),t("Insertion Sort","playing-cards",1,"Write `sort(xs)` with insertion sort. It changes the list itself, and returns nothing. Don’t use `sorted` or `.sort()`.",`def sort(xs):
    for i in range(1, len(xs)):
        j = i
        while j > 0 and xs[j - 1] > xs[j]:
            xs[j - 1], xs[j] = xs[j], xs[j - 1]
            j -= 1`,"Take the next one, and move it to the left until it fits.","Outside: `i` goes from 1 to the end. Inside: swap with the left neighbour as long as it is larger.",{need:[{re:"^(?![\\s\\S]*(sorted\\(|\\.sort\\())",say:"Without `sorted` and `.sort()`, please."}],then:`a = [5, 2, 9, 2, 1]
sort(a)
b = []
sort(b)`,tests:{"a, b":"([1, 2, 2, 5, 9], [])"}}),t("Merge Sort","layers",2,"Write `sort(xs)` with merge sort. It returns a new list. `merge(a, b)` is already there.",`def sort(xs):
    if len(xs) < 2:
        return xs[:]
    m = len(xs) // 2
    return merge(sort(xs[:m]), sort(xs[m:]))`,"Only four lines: the smallest case, the middle, and “sort both halves and merge them”.","What do you do with a list that has at most one value? Otherwise: cut in the middle.",{given:`def merge(a, b):
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    return out + a[i:] + b[j:]`,need:[{re:"^(?![\\s\\S]*(sorted\\(|\\.sort\\())",say:"Without `sorted` and `.sort()`, please."}],tests:{"sort([5, 2, 8, 1, 9, 2])":"[1, 2, 2, 5, 8, 9]","sort([])":"[]","sort(list(range(3000, 0, -1))) == list(range(1, 3001))":"True"}}),t("Three Colours","dice",2,"A list contains only the numbers 0, 1 and 2 (red, white, blue). Write `flag(xs)`: a sorted copy, without `sorted`. Count!",`def flag(xs):
    return [v for v in (0, 1, 2)
            for _ in range(xs.count(v))]`,"Counting sort: three passes, and no value is ever compared with another one.","How many zeros are there? `[0] * 3` is a list with three zeros.",{need:[{re:"^(?![\\s\\S]*(sorted\\(|\\.sort\\())",say:"Without `sorted` and `.sort()`, please."}],tests:{"flag([2, 0, 1, 2, 0])":"[0, 0, 1, 2, 2]","flag([])":"[]"}}),r("Not Stable",2,"This merge sorts correctly, but **equal** values change their order: a word from `b` comes before an equally long word from `a`. Repair it, so that the one from `a` comes first.",`def merge(a, b):
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if len(a[i]) < len(b[j]):
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    return out + a[i:] + b[j:]`,`def merge(a, b):
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if len(a[i]) <= len(b[j]):
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    return out + a[i:] + b[j:]`,"One small sign decides whether a sort is stable. With `<=`, the left one wins if both are equal.","What happens if both words have the same length? Which branch is taken?",{tests:{'merge(["ox", "cat"], ["it", "bee"])':"['ox', 'it', 'cat', 'bee']",'merge(["a"], [])':"['a']"}}),t("How Mixed Is It?","scales",3,"Two values are in the wrong order if the larger one stands before the smaller one. Write `wrong(xs)`: how many such **pairs** are there? For `[3, 1, 2]`, it is 2. For a long list, two loops are too slow: count while you merge.",`def wrong(xs):
    def go(xs):
        if len(xs) < 2:
            return xs, 0
        m = len(xs) // 2
        a, n = go(xs[:m])
        b, k = go(xs[m:])
        out, i, n = [], 0, n + k
        for y in b:
            while i < len(a) and a[i] <= y:
                out.append(a[i])
                i += 1
            n += len(a) - i
            out.append(y)
        return out + a[i:], n
    return go(xs)[1]`,"If a value from the right half comes first, it passes **all** values that are still left in the left half. So you can count them all at once.","Merge sort, but each call returns two things: the sorted list and the number. When `y` from the right is smaller, `len(a) - i` pairs are wrong.",{tests:{"wrong([3, 1, 2])":"2","wrong([1, 2, 3])":"0","wrong([4, 3, 2, 1])":"6","wrong(list(range(20000, 0, -1)))":"199990000"}})]),a=JSON.parse('{"2yxcuu1w":{"steps":[{"l":0,"f":[{"n":"main","v":[["in_order",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"in_order"}}}],"out":""},"cmcuae9j":{"steps":[{"l":0,"f":[{"n":"main","v":[["merge",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"merge"}}},{"l":8,"f":[{"n":"main","v":[["merge",{"r":"1"}],["sort",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"sort"}}}],"out":""},"ge30ri5w":{"steps":[{"l":0,"f":[{"n":"main","v":[["sort",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"sort"}}},{"l":6,"f":[{"n":"main","v":[["sort",{"r":"1"}],["a",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["5","2","9","2","1"]}}},{"l":0,"f":[{"n":"main","v":[["sort",{"r":"1"}],["a",{"r":"2"}]],"l":7},{"n":"sort","v":[["xs",{"r":"2"}]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","1"]]}],"o":0,"t":[1,1],"b":1},{"l":2,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","1"],["j","1"]]}],"o":0,"t":[1,1]},{"l":3,"o":0,"t":[3,1],"b":1},{"l":4,"o":0,"t":[3,1],"h":{"2":{"t":"list","i":["2","5","9","2","1"]}}},{"l":5,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","1"],["j","0"]]}],"o":0,"t":[3,1]},{"l":3,"o":0,"t":[1,1],"b":0},{"l":1,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","2"],["j","0"]]}],"o":0,"t":[1,2],"b":1},{"l":2,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","2"],["j","2"]]}],"o":0,"t":[1,2]},{"l":3,"o":0,"t":[1,2],"b":0},{"l":1,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","3"],["j","2"]]}],"o":0,"t":[1,3],"b":1},{"l":2,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","3"],["j","3"]]}],"o":0,"t":[1,3]},{"l":3,"o":0,"t":[3,1],"b":1},{"l":4,"o":0,"t":[3,1],"h":{"2":{"t":"list","i":["2","5","2","9","1"]}}},{"l":5,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","3"],["j","2"]]}],"o":0,"t":[3,1]},{"l":3,"o":0,"t":[3,2],"b":1},{"l":4,"o":0,"t":[3,2],"h":{"2":{"t":"list","i":["2","2","5","9","1"]}}},{"l":5,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","3"],["j","1"]]}],"o":0,"t":[3,2]},{"l":3,"o":0,"t":[1,3],"b":0},{"l":1,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","4"],["j","1"]]}],"o":0,"t":[1,4],"b":1},{"l":2,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","4"],["j","4"]]}],"o":0,"t":[1,4]},{"l":3,"o":0,"t":[3,1],"b":1},{"l":4,"o":0,"t":[3,1],"h":{"2":{"t":"list","i":["2","2","5","1","9"]}}},{"l":5,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","4"],["j","3"]]}],"o":0,"t":[3,1]},{"l":3,"o":0,"t":[3,2],"b":1},{"l":4,"o":0,"t":[3,2],"h":{"2":{"t":"list","i":["2","2","1","5","9"]}}},{"l":5,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","4"],["j","2"]]}],"o":0,"t":[3,2]},{"l":3,"o":0,"t":[3,3],"b":1},{"l":4,"o":0,"t":[3,3],"h":{"2":{"t":"list","i":["2","1","2","5","9"]}}},{"l":5,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","4"],["j","1"]]}],"o":0,"t":[3,3]},{"l":3,"o":0,"t":[3,4],"b":1},{"l":4,"o":0,"t":[3,4],"h":{"2":{"t":"list","i":["1","2","2","5","9"]}}},{"l":5,"f":[0,{"n":"sort","v":[["xs",{"r":"2"}],["i","4"],["j","0"]]}],"o":0,"t":[3,4]},{"l":3,"o":0,"t":[1,4],"b":0},{"l":1,"o":0,"e":"return","b":0},{"l":7,"f":[{"n":"main","v":[["sort",{"r":"1"}],["a",{"r":"2"}]]}],"o":0},{"l":8,"f":[{"n":"main","v":[["sort",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":[]}}},{"l":0,"f":[{"n":"main","v":[["sort",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]],"l":9},{"n":"sort","v":[["xs",{"r":"3"}]]}],"o":0,"e":"call"},{"l":1,"o":0,"e":"return","b":0},{"l":9,"f":[{"n":"main","v":[["sort",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]]}],"o":0}],"out":""},"qdi8d5bi":{"steps":[{"l":0,"f":[{"n":"main","v":[["wrong",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"wrong"}}}],"out":""},"qmfgkq6g":{"steps":[{"l":0,"f":[{"n":"main","v":[["merge",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"merge"}}}],"out":""},"t7oljk2f":{"steps":[{"l":0,"f":[{"n":"main","v":[["flag",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"flag"}}}],"out":""}}');export{i as default,a as traces};
