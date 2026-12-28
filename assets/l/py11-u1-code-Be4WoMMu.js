import{J as t,K as e,M as s}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const a=t("py11-u1-code","Search Fast","P11.1",[e("Where Is It?","magnifier",1,"Write `find(xs, x)` with binary search. `xs` is sorted. Return the index of `x`, or `None` if it isn’t there.",`def find(xs, x):
    lo, hi = 0, len(xs) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if xs[mid] == x:
            return mid
        if xs[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1`,"Without a `return` at the end, a function returns `None` by itself.","`lo` and `hi` are the limits. Look in the middle, and throw one half away.",{tests:{"find([2, 5, 9, 14], 9)":"2","find([2, 5, 9, 14], 6)":"None","find([], 1)":"None","find(list(range(0, 2000000, 2)), 1999998)":"999999"}}),e("In Both Lists","users",1,"Write `both(a, b)`. Both lists are sorted, and no value appears twice in one list. Return a list of the values that are in both. Use two pointers.",`def both(a, b):
    i = j = 0
    out = []
    while i < len(a) and j < len(b):
        if a[i] == b[j]:
            out.append(a[i])
            i, j = i + 1, j + 1
        elif a[i] < b[j]:
            i += 1
        else:
            j += 1
    return out`,"With sets, it would be `sorted(set(a) & set(b))`. The pointers need no extra memory, and this helps with huge files.","Always move the pointer with the smaller value. If both are equal, save it and move both.",{tests:{"both([1, 3, 5, 8], [2, 3, 8, 9])":"[3, 8]","both([], [1])":"[]","both([4], [4])":"[4]"}}),e("The Best Week","calendar",2,"Write `best_week(sales)`. Return the index of the day on which the best **7 days in a row** begin. With the same sum, take the first one. There are always at least 7 days.",`def best_week(sales):
    total = most = sum(sales[:7])
    start = 0
    for r in range(7, len(sales)):
        total += sales[r] - sales[r - 7]
        if total > most:
            most, start = total, r - 6
    return start`,"If `r` is the last day of the window, it begins at `r - 6`.","One value in, one value out. When there is a new best sum, save where the window begins.",{tests:{"best_week([1, 1, 1, 1, 1, 1, 1, 5])":"1","best_week([3] * 20)":"0","best_week([0] * 1000 + [9] * 7 + [0] * 1000)":"1000"}}),e("Fast Enough","stopwatch",2,"A worker packs parcels from several piles. At the speed `s`, a pile with `n` parcels takes `math.ceil(n / s)` hours (a new pile only begins in the next hour). Write `slowest(piles, hours)`: the smallest speed (a whole number) with which all piles are finished in time. There is always enough time for one hour per pile.",`def slowest(piles, hours):
    lo, hi = 1, max(piles)
    while lo < hi:
        s = (lo + hi) // 2
        if sum(math.ceil(n / s) for n in piles) <= hours:
            hi = s
        else:
            lo = s + 1
    return lo`,"Faster than the largest pile makes no sense: then each pile takes one hour. So this is the upper limit.","Halve the possible **speeds**. If the middle is fast enough, keep it: maybe a slower one is enough, too.",{given:"import math",tests:{"slowest([3, 6, 7, 11], 8)":"4","slowest([10], 5)":"2","slowest([1, 1], 2)":"1","slowest([10 ** 9], 2)":"500000000"}}),s("One Too Few",2,"The function should count how many values are **smaller** than `x` in a sorted list. For some lists, the last value is forgotten. Repair it.",`def smaller(xs, x):
    lo, hi = 0, len(xs) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if xs[mid] < x:
            lo = mid + 1
        else:
            hi = mid
    return lo`,`def smaller(xs, x):
    lo, hi = 0, len(xs)
    while lo < hi:
        mid = (lo + hi) // 2
        if xs[mid] < x:
            lo = mid + 1
        else:
            hi = mid
    return lo`,"If all values are smaller, the answer is `len(xs)`. With `hi = len(xs) - 1`, the search can never get there. This is what `bisect_left` does.","What should come out for `[1, 2, 3]` and 9? Can `lo` ever get there?",{tests:{"smaller([1, 2, 3], 9)":"3","smaller([1, 2, 3], 2)":"1","smaller([], 5)":"0","smaller([4], 1)":"0"}}),e("No Letter Twice","code",3,"Write `longest(text)`: the longest part of the text in which no character appears twice. Return the part itself. If there are several, take the first one.",`def longest(text):
    a, best = 0, ""
    for r in range(len(text)):
        while text[r] in text[a:r]:
            a += 1
        if r - a + 1 > len(best):
            best = text[a:r + 1]
    return best`,"A window that stretches: the right end always moves on, the left end only when it must.","If the new letter is already in the window, the left end moves on until it is gone.",{tests:{'longest("abcabcbb")':"'abc'",'longest("pwwkew")':"'wke'",'longest("")':"''",'longest("aaaa")':"'a'"}})]),l=JSON.parse('{"15iqdla76":{"steps":[{"l":0,"f":[{"n":"main","v":[["both",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"both"}}}],"out":""},"1ei13416d":{"steps":[{"l":0,"f":[{"n":"main","v":[["find",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"find"}}}],"out":""},"1r2b8oi5r":{"steps":[{"l":0,"f":[{"n":"main","v":[["longest",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"longest"}}}],"out":""},"1vbhpjs59":{"steps":[{"l":0,"f":[{"n":"main","v":[["smaller",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"smaller"}}}],"out":""},"irr2ja6n":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["slowest",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"slowest"}}}],"out":""},"s1l2cy6a":{"steps":[{"l":0,"f":[{"n":"main","v":[["best_week",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"best_week"}}}],"out":""}}');export{a as default,l as traces};
