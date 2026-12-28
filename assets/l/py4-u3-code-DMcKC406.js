import{J as n,K as e,M as t}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const a=n("py4-u3-code","Debugging","P4.3",[e("Two Instead of Three","photo",1,"`newest(photos)` should return the last three photos, but it returns only two. Find the mistake and repair it.",`def newest(photos):
    return photos[-3:]`,"The end of a slice isn’t included, so `[-3:-1]` leaves out the last photo. If you leave the end empty, the slice goes to the end of the list.","What does the number after the colon mean in a slice? Is that place included?",{starter:`def newest(photos):
    return photos[-3:-1]`,tests:{'newest(["a", "b", "c", "d"])':"['b', 'c', 'd']",'newest(["a"])':"['a']"},keys:["[-3:]","return"]}),e("Only the Last Day","weather",1,"`rain([2, 5, 1])` should give 8, but it gives 1. Repair the function.",`def rain(days):
    total = 0
    for mm in days:
        total += mm
    return total`,"`total = 0` was inside the loop, so every turn started again at 0. The start value belongs before the loop.","Write down `total` after each turn. Where does it lose its value?",{starter:`def rain(days):
    for mm in days:
        total = 0
        total += mm
    return total`,tests:{"rain([2, 5, 1])":"8","rain([4])":"4","rain([])":"0"},keys:["total","= 0","+="]}),e("Weekend Every Day","sofa",1,'`weekend("Mon")` says True. That would be nice, but it is wrong. Repair the function.',`def weekend(day):
    return day in ("Sat", "Sun")`,'`"Sun"` alone always counts as true. Both sides of `or` need a complete test, or you use `in`. (The function should return True or False.)',"Look only at the part after `or`. Is that a test?",{starter:`def weekend(day):
    return bool(day == "Sat" or "Sun")`,tests:{'weekend("Mon")':"False",'weekend("Sat")':"True",'weekend("Sun")':"True"},keys:["day","==","or","in",'("Sat", "Sun")']}),e("A Cold January","thermometer",2,"`warmest([-8, -3, -5])` should give -3, but it gives 0. Repair it, so that it works for every month.",`def warmest(temps):
    best = temps[0]
    for t in temps:
        if t > best:
            best = t
    return best`,"No temperature was above 0, so `best` never changed. Start with a value that is really in the list. `max(temps)` is also right.","What is `best` before the loop starts? Is this number in the list?",{starter:`def warmest(temps):
    best = 0
    for t in temps:
        if t > best:
            best = t
    return best`,tests:{"warmest([-8, -3, -5])":"-3","warmest([4, 9, 2])":"9"},keys:["best","temps[0]","max("]}),e("The Spam That Stays","envelope",2,'`clean` should remove every `"spam"`, but one of them stays. Repair the function.',`def clean(mails):
    good = []
    for m in mails:
        if m != "spam":
            good.append(m)
    return good`,"If you remove an item from the list you loop over, the loop skips the next one. So collect what should stay, or loop over a copy.","What does the loop do after an item is removed? You could collect the good ones instead.",{starter:`def clean(mails):
    for m in mails:
        if m == "spam":
            mails.remove(m)
    return mails`,tests:{'clean(["hi", "spam", "spam", "ok"])':"['hi', 'ok']",'clean(["spam", "spam", "spam"])':"[]"},keys:["good","[]","!=",".append(","mails[:]"]}),e("Yesterday’s Guests","users",2,"Every party should start with an empty list. But at the second party, the guests of the first one are still there. Repair the function.",`def party(guest, room=None):
    if room is None:
        room = []
    room.append(guest)
    return room`,"Python makes a default value only once. All calls without a list shared the same one.","How often does Python make the `[]` in the `def` line?",{starter:`def party(guest, room=[]):
    room.append(guest)
    return room`,tests:{'(party("Lou"), party("Ines"))[1]':"['Ines']",'party("Mo", ["Jo"])':"['Jo', 'Mo']"},keys:["None","if","room","is None:","[]"]}),e("Wrong Change","coins",2,"A bill is `price` cents, and somebody pays `paid`. `change` should return euros and cents. For 1365 of 2000 it should be `(6, 35)`, but it is wrong. Two lines have a mistake.",`def change(price, paid):
    rest = paid - price
    euros = rest // 100
    cents = rest % 100
    return euros, cents`,'The subtraction was the wrong way round, and `/` gives a float. Look at the values step by step with `print(f"{rest=}")`.','Print `rest` and `euros` with `print(f"{rest=} {euros=}")`. Which one is wrong first?',{starter:`def change(price, paid):
    rest = price - paid
    euros = rest / 100
    cents = rest % 100
    return euros, cents`,tests:{"change(1365, 2000)":"(6, 35)","change(500, 500)":"(0, 0)"},keys:["paid","price","//",'print(f"{rest=}")']}),t("Find the Wrong Line",2,"`price(100, 20)` should take 20 percent off, so the result is `80.0`. It gives 99.8. Print the values in between if you like, but at the end the function must be right.",`def price(full, percent):
    part = percent / 100
    less = part * 1
    return full - less`,`def price(full, percent):
    part = percent / 100
    less = part * full
    return full - less`,"If you look at each value, you find it quickly: `part` is 0.2, which is right, but `less` is also 0.2. It should be 20.","What should `less` be for 100 and 20? And what is it?",{tests:{"price(100, 20)":"80.0","price(50, 10)":"45.0"}}),e("Never Finished","treadmill",3,"This search halves a sorted list again and again until it finds the place of `x`. For some values it runs for ever. Repair it. If `x` isn’t in the list, it returns `None`.",`def find(xs, x):
    low, high = 0, len(xs) - 1
    while low <= high:
        mid = (low + high) // 2
        if xs[mid] == x:
            return mid
        if xs[mid] < x:
            low = mid + 1
        else:
            high = mid - 1
    return None`,"You have already looked at `mid`, so the next search starts one place after or before it. With `low = mid`, the part never gets smaller than two items.","Follow `find([1, 5], 5)` step by step. Do `low` and `high` still change in the second turn?",{starter:`def find(xs, x):
    low, high = 0, len(xs) - 1
    while low <= high:
        mid = (low + high) // 2
        if xs[mid] == x:
            return mid
        if xs[mid] < x:
            low = mid
        else:
            high = mid
    return None`,tests:{"find([1, 5, 8, 12], 8)":"2","find([1, 5], 5)":"1","find([1, 5, 8], 6)":"None","find([], 3)":"None"},keys:["mid + 1","mid - 1","low","high"]}),t("Two Mistakes at Once",3,'`longest(words)` should return the longest word, and `""` for an empty list. There are two mistakes. Test after each change.',`def longest(words):
    best = words[0]
    for w in words:
        if w > best:
            best = w
    return best`,`def longest(words):
    best = ""
    for w in words:
        if len(w) > len(best):
            best = w
    return best`,"`w > best` compares the letters, not the length. And `words[0]` crashes if the list is empty. Change one thing at a time, then you know what helped.","What does `>` compare between two texts? And what is `words[0]` in an empty list?",{tests:{'longest(["zoo", "umbrella", "tea"])':"'umbrella'","longest([])":"''"}})]),i=JSON.parse('{"16n9k9y2y":{"steps":[{"l":0,"f":[{"n":"main","v":[["party",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"party"}}}],"out":""},"1701yo516":{"steps":[{"l":0,"f":[{"n":"main","v":[["newest",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"newest"}}}],"out":""},"1ok8oyw3a":{"steps":[{"l":0,"f":[{"n":"main","v":[["clean",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"clean"}}}],"out":""},"1sg3hdc3b":{"steps":[{"l":0,"f":[{"n":"main","v":[["change",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"change"}}}],"out":""},"gv9lce1e":{"steps":[{"l":0,"f":[{"n":"main","v":[["weekend",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"weekend"}}}],"out":""},"moiqk22o":{"steps":[{"l":0,"f":[{"n":"main","v":[["price",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"price"}}}],"out":""},"s1yvtk2e":{"steps":[{"l":0,"f":[{"n":"main","v":[["rain",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"rain"}}}],"out":""},"u863u375":{"steps":[{"l":0,"f":[{"n":"main","v":[["find",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"find"}}}],"out":""},"zby6si39":{"steps":[{"l":0,"f":[{"n":"main","v":[["warmest",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"warmest"}}}],"out":""},"zo0wff3d":{"steps":[{"l":0,"f":[{"n":"main","v":[["longest",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"longest"}}}],"out":""}}');export{a as default,i as traces};
