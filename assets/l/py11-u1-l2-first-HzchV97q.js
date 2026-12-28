import{l as t,a as e,c as s,N as o,t as i,x as n,v as a,s as h,z as r,d as l}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const u=t("py11-u1-l2-first","The First One That Fits","Halving for more than exact values.","P11.1",[e("","A parcel office has shelves with these maximum weights, sorted: 2, 5, 10, 20, 50 kg. A parcel weighs 7 kg. Which shelf do you take?",["The 10 kg shelf",["The 50 kg shelf","It fits, but then there is no place for a really heavy parcel."],["The 5 kg shelf","It is the nearest one, but it breaks."]],"You don’t look for the value 7, because there is no such shelf. You look for the **first** shelf that is strong enough. Such questions are more common than the search for an exact value.","Which shelves are strong enough? And which one of them comes first?",{art:"shelf"}),s("py11.1-first-place","Ask every shelf: “Are you strong enough?” In a sorted list, the answers are first always **no**, then always **yes**. We look for the first yes.",{type:"table",head:["shelf","2","5","10","20","50"],rows:[["7 kg?","no","no","**yes**","yes","yes"]]},"No, no, yes, yes, yes."),s("py11.1-first-place","Now with halving. If the middle says yes, it could be the first one, so we **keep** it: `hi = mid`. If it says no, the first yes comes later.",o(`xs = [2, 5, 10, 20, 50]
lo, hi = 0, len(xs)
while lo < hi:
    mid = (lo + hi) // 2
    if xs[mid] >= 7:
        hi = mid
    else:
        lo = mid + 1
print(lo, xs[lo])`,{row:"xs",at:["lo","mid","hi"],span:["lo","hi"],half:!0}),"Yes: keep the middle. No: go past it.",{gate:!0}),e("py11.1-first-place","In the last program, `hi` starts with `len(xs)`, one place **behind** the list. Why?",["Maybe no shelf is strong enough. Then the answer is this place",["It is a mistake","It is on purpose. Think of a parcel with 80 kg."],["Because `range` works like this","There is no `range` in this program."]],"For 80 kg, all shelves say no, and `lo` ends at 5. This place doesn’t exist in the list. So ask `if lo < len(xs)` before you use it.","What should the program say for a parcel with 80 kg?",{art:"scales"}),i("py11.1-first-place","In this sorted list, some values appear several times: `[3, 7, 7, 7, 9]`. You look for the **first** place with a value of at least 7. Which index do you get?","1","Halving with `hi = mid` goes on to the left until it finds the first one. This is what `bisect_left` from the library does. `bisect_right` gives you the place behind the last 7, here 4. (Java’s `Collections.binarySearch` only finds **any** of the three.)","Count from 0. Where does the first 7 stand?",{art:"stack-calls"}),n("py11.1-first-place","How many values are there **from 10 to 20** (both included)? You need only two searches, and no loop over the values.",`from bisect import (bisect_left,
    bisect_right)
xs = [4, 8, 10, 13, 13, 20, 27]
a = ⟦bisect_left⟧(xs, 10)
b = ⟦bisect_right⟧(xs, 20)
print(⟦b - a⟧)`,["a - b","b","find"],"`a` is the place of the first value that is at least 10. `b` is the place behind the last value that is at most 20. Between them are 4 values: 10, 13, 13, 20.","Should 10 itself be counted? And 20? “Left” stands before equal values, “right” behind them.",{out:"4"}),s("py11.1-search-answer","Now the best part: you don’t even need a list. Five workers need `n` minutes for 95 parcels. How many minutes are enough? With 1 minute: no. With 100: yes. Somewhere, it changes from no to yes.",a(`def enough(minutes):
    return minutes * 5 >= 95

lo, hi = 1, 100
while lo < hi:
    mid = (lo + hi) // 2
    if enough(mid):
        hi = mid
    else:
        lo = mid + 1
print(lo)`,{out:"19"}),"Halve the possible answers."),h("py11.1-search-answer","For which questions can you halve the possible answers?",{"Halving works":["The smallest box in which everything fits","The slowest speed with which I am still in time"],"It doesn’t":["The cheapest day for a flight","The number that Bo likes most"]},"It works if there is one point where “no” becomes “yes”, and it stays like this. A bigger box also fits. But a flight can be cheap today, expensive tomorrow, and cheap again.","If one answer works, do all larger ones work, too?",{art:"signpost"}),e("py11.1-search-answer","You look for the smallest whole number with a square of at least 2,000,000. Between which numbers do you halve?",["Between 0 and 2,000,000",["Between 0 and 100","100 × 100 is only 10,000. So the answer isn’t in this range."],["You must try one number after the other","That works, but it takes 1,415 steps instead of 21."]],"The upper limit may be much too large: that costs only a few more rounds. But the answer **must** be inside the range.","What happens if the limit is too small? And what if it is too large?",{art:"scales"}),r("py11.1-search-answer","Books stand in a fixed order on **3** shelves. `fits(books, width)` tells you whether they fit if each shelf is `width` cm wide. Write `narrowest(books)`: the smallest width that works. Halve between 1 and `sum(books)`.",`def narrowest(books):
    lo, hi = 1, sum(books)
    while lo < hi:
        mid = (lo + hi) // 2
        if fits(books, mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`,"You know this problem from the puzzles in course 3. There, you tried one width after the other. Now, 11 looks are enough instead of 900.","If it fits, a smaller width is maybe also enough: `hi = mid`. If not, you need more: `lo = mid + 1`.",{given:`def fits(books, width):
    count, used = 1, 0
    for b in books:
        if b > width:
            return False
        if used + b > width:
            count, used = count + 1, 0
        used += b
    return count <= 3`,tests:{"narrowest([20, 30, 25, 40, 10, 15])":"65","narrowest([5])":"5","narrowest(list(range(1, 60)))":"595"},keys:["def","narrowest(books):","lo, hi","1, sum(books)","while","lo < hi:","mid","(lo + hi) // 2","if","fits(books, mid):","hi","= mid","else:","lo","= mid + 1","return lo"]}),l(["Many searches look for the **first** value that fits, not for an exact one","Yes in the middle: keep it (`hi = mid`). No: go past it (`lo = mid + 1`)","`bisect_left` and `bisect_right` do this for a list","You can also halve possible **answers**, if no changes to yes only once"],"Find the place where no becomes yes.")]),c=JSON.parse('{"12o9ibr40":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["xs",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["4","8","10","13","13","20","27"]}}},{"l":3,"f":[{"n":"main","v":[["xs",{"r":"1"}],["a","2"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["xs",{"r":"1"}],["a","2"],["b","6"]]}],"o":0},{"l":5,"o":2}],"out":"4\\n"},"1op610q4q":{"steps":[{"l":0,"f":[{"n":"main","v":[["xs",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["2","5","10","20","50"]}}},{"l":1,"f":[{"n":"main","v":[["xs",{"r":"1"}],["lo","0"],["hi","5"]]}],"o":0},{"l":2,"o":0,"t":[2,1],"b":1},{"l":3,"f":[{"n":"main","v":[["xs",{"r":"1"}],["lo","0"],["hi","5"],["mid","2"]]}],"o":0,"t":[2,1]},{"l":4,"o":0,"t":[2,1],"b":1},{"l":5,"f":[{"n":"main","v":[["xs",{"r":"1"}],["lo","0"],["hi","2"],["mid","2"]]}],"o":0,"t":[2,1]},{"l":2,"o":0,"t":[2,2],"b":1},{"l":3,"f":[{"n":"main","v":[["xs",{"r":"1"}],["lo","0"],["hi","2"],["mid","1"]]}],"o":0,"t":[2,2]},{"l":4,"o":0,"t":[2,2],"b":0},{"l":7,"f":[{"n":"main","v":[["xs",{"r":"1"}],["lo","2"],["hi","2"],["mid","1"]]}],"o":0,"t":[2,2]},{"l":2,"o":0,"b":0},{"l":8,"o":5}],"out":"2 10\\n"},"mzzuw1bp":{"steps":[{"l":0,"f":[{"n":"main","v":[["fits",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"fits"}}},{"l":9,"f":[{"n":"main","v":[["fits",{"r":"1"}],["narrowest",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"narrowest"}}}],"out":""}}');export{u as default,c as traces};
