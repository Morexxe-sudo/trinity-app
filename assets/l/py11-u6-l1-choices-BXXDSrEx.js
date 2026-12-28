import{l as s,a as t,c as e,N as n,v as o,t as i,s as a,x as r,z as h,d as l}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const p=s("py11-u6-l1-choices","All Possibilities","The tree of choices, and why it explodes.","P11.6",[t("","You pack a bag. There are 3 things: a lamp, a book and a hat. Each one can come with you or stay at home. How many different bags are there (also the empty one)?",["8",["3","Then only one thing would be in the bag each time."],["6","For each thing, there are two possibilities. And they are **multiplied**."]],"2 × 2 × 2 = 8. For each new thing, there are twice as many bags: all the old ones without it, and all the old ones with it.","How many bags are there with one thing? And with two?",{art:"bag"}),e("py11.6-tree-of-choices","Draw it as a tree: at each level, you decide about **one** thing. Left: it stays at home. Right: it comes with you. At the bottom are all the bags. (L is the lamp, B the book.)",n(`t = ("?",
     ("-", ("-", None, None),
           ("B", None, None)),
     ("L", ("L", None, None),
           ("LB", None, None)))`,{tree:"t",end:!0}),"One question per level."),e("py11.6-tree-of-choices","As a program: take the first thing. Make all bags out of the **other** things. Then you have each of them once without the first thing, and once with it.",o(`def bags(things):
    if not things:
        return [[]]
    first, *rest = things
    small = bags(rest)
    return small + [[first] + b
                    for b in small]

for b in bags(["lamp", "book"]):
    print(b)`,{out:`[]
['book']
['lamp']
['lamp', 'book']`}),"All bags without it, and all bags with it."),t("py11.6-tree-of-choices","In the program, an empty list of things gives `[[]]` and not `[]`. Why?",["There is exactly one bag without things: the empty one",["It is a typing mistake","Try it with `[]`: then there would be no bags at all."],["`[]` would be an error","It would be no error, but the result would always be empty."]],"`[[]]` is a list with **one** bag, and this bag is empty. With `[]`, there would be nothing to which you could add the lamp.","How many ways are there to pack nothing?",{sure:!0,art:"bag"}),i("py11.6-explode","With 3 things, there are 8 bags. How many are there with **10** things?","1024","2 multiplied by itself ten times. With 20 things, it is a million, with 40 a trillion.","Double it seven more times: 16, 32, 64 …",{suffix:"bags",art:"bag"}),t("py11.6-explode","Your program tries all bags. With 20 things, it takes one second. How long does it take with **40** things?",["About 12 days",["2 seconds","Twice as many things, but not twice as many bags."],["20 seconds","Each single thing doubles the time. And there are 20 more."]],"A million times as long: 1,000,000 seconds are almost 12 days. This is called exponential growth. A faster computer helps only a little: it can take one or two things more.","By how much does each new thing multiply the time?",{art:"hourglass"}),e("py11.6-explode","How long does a program take if it does one small step for each thing, for each pair, or for each possible bag? Slide, and watch the last line.",{type:"growth"},"Doubling again and again: that explodes.",{gate:!0}),e("py11.6-tree-of-choices","For **orders**, the tree looks different: first you choose who is first, then who of the others is second … For 3 people, there are 3 × 2 × 1 = 6 orders. The library knows both trees.",o(`from itertools import (combinations,
    permutations)
for p in permutations("ABC", 2):
    print(*p, end="  ")
print()
for c in combinations("ABC", 2):
    print(*c, end="  ")`,{out:`A B  A C  B A  B C  C A  C B  
A B  A C  B C  `,caption:"`permutations`: the order counts. `combinations`: it doesn’t."}),"Does the order count?"),a("py11.6-tree-of-choices","Does the order count?",{"Yes (permutations)":["Gold, silver and bronze","A visit to five towns, one after the other"],"No (combinations)":["Three people for a team","Two kinds of cheese for a pizza"]},"If you swap two and get something **different**, the order counts.","Is “Ana, Bo” something else than “Bo, Ana”?",{art:"ladder"}),i("py11.6-explode","In how many orders can you visit **5** towns?","120","5 × 4 × 3 × 2 × 1 = 120. With 10 towns, it is already more than 3 million, and with 20, no computer in the world can try them all.","For the first place, there are 5 possibilities. And for the second one?",{suffix:"orders",art:"road"}),r("py11.6-tree-of-choices","The same tree as a **walk**, without a big list: decide about thing `i`, and go on with `i + 1`. How many bags weigh exactly 10?",`def ways(kg, i, left):
    if i == len(kg):
        return ⟦left == 0⟧
    without = ways(kg, i + 1, left)
    with_it = ways(kg, i + 1,
                   ⟦left - kg[i]⟧)
    return ⟦without + with_it⟧
print(ways([2, 8, 5, 5, 3], 0, 10))`,["left","kg[i]","max(without, with_it)"],"`True` counts as 1. The function gives you the number of bags without saving a single one. You know this problem: it is “Ten Coins of Cake” from the puzzles.","All things are decided: when was the bag right? What is still missing if the thing comes with you?",{out:"4"}),h("py11.6-tree-of-choices",'Write `codes(signs, n)`: a list of all texts with `n` characters out of `signs`. Every sign may come several times. For `codes("ab", 2)`, it is `["aa", "ab", "ba", "bb"]`. Use recursion.',`def codes(signs, n):
    if n == 0:
        return [""]
    return [s + rest
            for s in signs
            for rest in codes(signs, n - 1)]`,"The library calls this `itertools.product(signs, repeat=n)`. Now you see why a short password is weak, and why each extra character helps so much.","For 0 characters, there is one text: the empty one. Otherwise: choose the first sign, and put all shorter texts behind it.",{tests:{'codes("ab", 2)':"['aa', 'ab', 'ba', 'bb']",'codes("x", 3)':"['xxx']",'codes("ab", 0)':"['']",'len(codes("0123456789", 4))':"10000"},keys:["def","codes(signs, n):","if","n == 0:","return",'[""]',"[s + rest","for s in signs","for rest in","codes(signs, n - 1)","]"]}),l(["All possibilities form a tree: one choice per level","With or without: 2ⁿ. All orders: n × (n − 1) × … × 1","Both explode: 20 things are fine, 40 are not","`permutations` if the order counts, `combinations` if it doesn’t",'The end of the tree is **one** possibility: `[[]]` or `[""]`'],"Every new thing doubles the work.")]),u=JSON.parse(`{"10xkjq63o":{"steps":[{"l":0,"f":[{"n":"main","v":[["t",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"tuple","i":["'?'",{"r":"2"},{"r":"5"}]},"2":{"t":"tuple","i":["'-'",{"r":"3"},{"r":"4"}]},"3":{"t":"tuple","i":["'-'","None","None"]},"4":{"t":"tuple","i":["'B'","None","None"]},"5":{"t":"tuple","i":["'L'",{"r":"6"},{"r":"7"}]},"6":{"t":"tuple","i":["'L'","None","None"]},"7":{"t":"tuple","i":["'LB'","None","None"]}}}],"out":""},"1d9w6b244":{"steps":[{"l":0,"f":[{"n":"main","v":[["codes",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"codes"}}}],"out":""}}`);export{p as default,u as traces};
