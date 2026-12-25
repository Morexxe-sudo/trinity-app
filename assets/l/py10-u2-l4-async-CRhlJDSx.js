import{l as r,a as n,v as a,c as e,C as s,x as h,w as l,n as c,s as u,B as f,y,z as w,d}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const t=(i,o="Recorded with Python 3.14.")=>a(i,{lang:"pyx",caption:o}),v=r("py10-u2-l4-async","async and await","Coroutines, the event loop, and await.","P10.2",[n("py10.2-coroutine","There is one new word in front of `def`. What does the program print?",["`coroutine`",["`str`","That is what the function returns later. But it hasn’t started yet."],["`function`","`fly` is the function. `x` is what you got from the **call**."]],"If you call an `async def`, its code doesn’t run yet. You only get a ==coroutine==: an object that can run the code later.","You called `fly`. But did its code already run?",{v:a(`async def fly():
    return "letter"

x = fly()
print(type(x).__name__)`,{out:"coroutine"}),grid:!0}),e("py10.2-asyncio-run py10.2-await","`asyncio.run` runs the coroutine from start to finish. `await` means: “This takes some time. Other jobs can run now.”",s(`import asyncio

async def fly(bird):
    print(bird, "is off")
    await asyncio.sleep(1)
    print(bird, "is back")

asyncio.run(fly("Olga"))`,"vars",{5:"This function waits here. Other jobs could run now, but there are none yet.",8:"Only run starts the code."}),"`asyncio.sleep` waits without blocking the others.",{gate:!0}),h("py10.2-await py10.2-asyncio-run","Get the weight of a bag and add 5 grams. Fill in the three missing words.",`import asyncio

⟦async⟧ def weigh():
    return 20
async def main():
    total = ⟦await⟧ weigh() + 5
    print(total)
asyncio.⟦run⟧(main())`,["wait","start"],"`async` makes a coroutine function, `await` gets the value, and `run` starts everything. You will often see these three together.","One word goes before `def`, one gets a value, and one starts everything.",{out:"25"}),l("py10.2-forgotten-await","This is a very common mistake. Which line is wrong?",`import asyncio
async def weigh():
    return 20
async def main():
    total = weigh() + 5
    print(total)
asyncio.run(main())`,5,"    total = await weigh() + 5","`weigh()` gives a coroutine, and you can’t add 5 to it. If an error message says `coroutine`, an `await` is probably missing. Without the `+ 5`, you would get only a warning: “was never awaited”.","What do you get from `weigh()` without `await`?",{err:"TypeError: unsupported operand type(s) for +: 'coroutine' and 'int'",out:"25"}),e("py10.2-event-loop","The ==event loop== is one thread that runs all the coroutines. When one of them waits, the loop continues with another one. Only one runs at a time, and it can switch only at an `await`.",c(3,2,{h:["house",1,1,"the loop"],a:["envelope",0,0,'fly("Olga")'],b:["envelope",1,0,'fly("Bo")'],c:["envelope",2,0,'fly("Gus")']},["h..a","h..b","h..c"],[["h a","Olga runs until her first `await`."],["a h","Then Bo runs, then Gus. Now all three are waiting."],["b h","Bo is finished with waiting, so he continues after his `await`.","green"],["a h","Then Olga continues. Two never run at the same moment.","green"]]),"One thread, and it switches only at await."),n("py10.2-in-turn","Each flight takes one second. How long does `main` take?",["2 seconds",["1 second, because it is async","`await` lets **other** jobs run. But here there are none: Bo starts only when line 2 is finished."],["0 seconds","It waits for each of the two flights."]],"Recorded: 2.00 s. `await` means: wait here until it is **finished**, then continue. If both should run at the same time, you need tasks. You will learn that in the next lesson.","When does Bo start?",{v:t(`async def main():
    await fly("Olga")
    await fly("Bo")`),sure:!0,role:"miscon",grid:!0}),n("py10.2-blocking","Three birds start **together**, in the right way. It should take 1 second, but it takes 3. Which line blocks the others?",["Line 3: `time.sleep(1)`",["Line 2: `print`","This takes only a few millionths of a second."],["Line 1: `async def`","You need this so that they can run together."]],"`time.sleep` blocks the only thread, so all the others must wait too. Inside an `async def`, wait only with `await`.","Which line waits, but has no `await`?",{v:t(`async def fly(bird):
    print(bird, "is off")
    time.sleep(1)
    print(bird, "is back")`)}),u("py10.2-blocking py10.2-await","This line is inside an `async def`. Can the others run while it waits, or does it block them?",{"Others can run":["`await asyncio.sleep(1)`","`await web.get(url)`"],"Blocks everybody":["`time.sleep(1)`","`requests.get(url)`","`sum(range(10**9))`"]},"Without an `await`, the others can’t run. Long calculations also block them: `async` helps with waiting, but it doesn’t make a sum faster.","Look for the word `await`."),f("py10.2-await","Where can you write `await`? Does Python accept this code?",["Works","SyntaxError"],[[`async def f():
    await g()`,0],[`def f():
    await g()`,1,"You can’t use `await` in a normal `def`."],[`async def f():
    return 3`,0,"There is no `await` in it, but that is allowed."],["await g()",1,"This is outside of any `async def`."],[`async def f():
    x = await g()`,0],["f = lambda: await g()",1,"A `lambda` is a normal function."]],"You can write `await` only inside an `async def`."),y("py10.2-asyncio-run py10.2-await","Write a very small async program: get a letter and print it. One line is extra.",`import asyncio
async def fetch():
    return "Dear Hanna"
async def main():
    print(await fetch())
asyncio.run(main())`,"`fetch()` without `await` would print a coroutine object. The last line starts everything with `asyncio.run`.","First come two coroutine functions, and at the end one line that starts them.",{extra:["    print(fetch())"],accept:[`import asyncio
async def main():
    print(await fetch())
async def fetch():
    return "Dear Hanna"
asyncio.run(main())`,`async def fetch():
    return "Dear Hanna"
import asyncio
async def main():
    print(await fetch())
asyncio.run(main())`,`async def fetch():
    return "Dear Hanna"
async def main():
    print(await fetch())
import asyncio
asyncio.run(main())`,`async def main():
    print(await fetch())
import asyncio
async def fetch():
    return "Dear Hanna"
asyncio.run(main())`,`async def main():
    print(await fetch())
async def fetch():
    return "Dear Hanna"
import asyncio
asyncio.run(main())`],out:"Dear Hanna"}),w("py10.2-await py10.2-in-turn","Write the coroutine `heavier(a, b)`. It gets the weight of both bags with `weigh` and returns the bigger one.",`async def heavier(a, b):
    first = await weigh(a)
    second = await weigh(b)
    return max(first, second)`,"This looks like normal code, but with an `await` in two places. That is the advantage of `async`.","First get both values with `await`, then compare them.",{given:`async def weigh(bag):
    return len(bag) * 10`,then:`# plays asyncio.run in this app:
def run(plan):
    try: plan.send(None)
    except StopIteration as end:
        return end.value`,tests:{'run(heavier("ab", "abc"))':"30",'run(heavier("abcd", ""))':"40"},keys:["async def ","heavier(","a","b","await","weigh(","return","max("]}),d(["If you call an `async def`, you get a **coroutine**. Its code hasn’t run yet","`asyncio.run(main())` starts it. `await` gets the value, and others can run while it waits","If an error message says `coroutine`, an `await` is missing","Don’t use `time.sleep` or `requests` there. They block everybody"],"async def, await, run: these three belong together.")]),b=JSON.parse(`{"14zykn93p":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["weigh",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"weigh"}}},{"l":4,"f":[{"n":"main","v":[["weigh",{"r":"1"}],["main",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"main"}}},{"l":4,"f":[{"n":"main","v":[["weigh",{"r":"1"}],["main",{"r":"2"}]],"l":7},{"n":"main","v":[]}],"o":0,"e":"call"},{"l":2,"f":[0,{"n":"main","v":[],"l":5},{"n":"weigh","v":[]}],"o":0,"e":"call"},{"l":3,"o":0,"e":"return","rv":"20"},{"l":5,"f":[0,{"n":"main","v":[["total","25"]]}],"o":0},{"l":6,"o":3,"e":"return"},{"l":7,"f":[{"n":"main","v":[["weigh",{"r":"1"}],["main",{"r":"2"}]]}],"o":3}],"out":"25\\n"},"1o1pamn3o":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["weigh",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"weigh"}}},{"l":3,"f":[{"n":"main","v":[["weigh",{"r":"1"}],["main",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"main"}}},{"l":3,"f":[{"n":"main","v":[["weigh",{"r":"1"}],["main",{"r":"2"}]],"l":6},{"n":"main","v":[]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"main","v":[],"l":4},{"n":"weigh","v":[]}],"o":0,"e":"call"},{"l":2,"o":0,"e":"return","rv":"20"},{"l":4,"f":[0,{"n":"main","v":[["total","25"]]}],"o":0},{"l":5,"o":3,"e":"return"},{"l":6,"f":[{"n":"main","v":[["weigh",{"r":"1"}],["main",{"r":"2"}]]}],"o":3}],"out":"25\\n"},"5txd543y":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["fly",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"fly"}}},{"l":2,"f":[{"n":"main","v":[["fly",{"r":"1"}]],"l":7},{"n":"fly","v":[["bird","'Olga'"]]}],"o":0,"e":"call"},{"l":3,"o":12},{"l":4,"o":12,"e":"yield","rv":{"r":"2"},"h":{"2":{"t":"Future","s":"Future pending"}}},{"l":4,"o":12,"e":"resume"},{"l":5,"o":25,"e":"return"},{"l":7,"f":[{"n":"main","v":[["fly",{"r":"1"}]]}],"o":25}],"out":"Olga is off\\nOlga is back\\n"},"967dbr1z":{"steps":[{"l":0,"f":[{"n":"main","v":[["fly",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"fly"}}},{"l":3,"f":[{"n":"main","v":[["fly",{"r":"1"}],["x",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"coroutine","s":"coroutine object fly"}}},{"l":4,"o":10}],"out":"coroutine\\n"},"g9hwda3c":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["fetch",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"fetch"}}},{"l":3,"f":[{"n":"main","v":[["fetch",{"r":"1"}],["main",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"main"}}},{"l":3,"f":[{"n":"main","v":[["fetch",{"r":"1"}],["main",{"r":"2"}]],"l":5},{"n":"main","v":[]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"main","v":[],"l":4},{"n":"fetch","v":[]}],"o":0,"e":"call"},{"l":2,"o":0,"e":"return","rv":"'Dear Hanna'"},{"l":4,"f":[0,{"n":"main","v":[]}],"o":11,"e":"return"},{"l":5,"f":[{"n":"main","v":[["fetch",{"r":"1"}],["main",{"r":"2"}]]}],"o":11}],"out":"Dear Hanna\\n"},"u4kznp3i":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["weigh",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"weigh"}}},{"l":3,"f":[{"n":"main","v":[["weigh",{"r":"1"}],["main",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"main"}}},{"l":3,"f":[{"n":"main","v":[["weigh",{"r":"1"}],["main",{"r":"2"}]],"l":6},{"n":"main","v":[]}],"o":0,"e":"call"},{"l":4,"o":0,"e":"exc","err":"TypeError: unsupported operand type(s) for +: 'coroutine' and 'int'"},{"l":6,"f":[{"n":"main","v":[["weigh",{"r":"1"}],["main",{"r":"2"}]]}],"o":0,"e":"exc","err":"TypeError: unsupported operand type(s) for +: 'coroutine' and 'int'"}],"out":"","err":"TypeError: unsupported operand type(s) for +: 'coroutine' and 'int'"},"znm8ca7z":{"steps":[{"l":0,"f":[{"n":"main","v":[["weigh",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"weigh"}}},{"l":2,"f":[{"n":"main","v":[["weigh",{"r":"1"}],["heavier",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"heavier"}}},{"l":7,"f":[{"n":"main","v":[["weigh",{"r":"1"}],["heavier",{"r":"2"}],["run",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"run"}}}],"out":""}}`);export{v as default,b as traces};
