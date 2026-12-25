import{l as o,w as s,a as e,v as t,c as n,A as r,x as a,E as i,s as h,t as u,z as l,d}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const g=o("py3-u1-l1-def","Write Your Own Functions","def, early return and docstrings.","P3.1",[s("py3.1-return py3.1-print-vs-return py3.1-none-return py3.1-def","`short` should give back the first 8 letters of a message, but the program crashes. Which line is wrong?",`def short(msg):
    print(msg[:8])

line = short("Lou, the sofa!")
print(line + "...")`,2,"    return msg[:8]",'`def` creates the function, and `return` gives its result to the caller. This function only **prints** the text. Without `return` you get `None`, and `None + "..."` crashes.',"What is in `line` after line 4?",{err:"TypeError: unsupported operand type(s) for +: 'NoneType' and 'str'",out:"Lou, the..."}),e("py3.1-guard","The function checks a message with two tests. What does it return for an **empty** one?",["`ignored`",["`too long`","This `else` belongs to the inner `if`. Python doesn’t get there with an empty text."],["`None`","Every way through this function ends with a `return`. It is just hard to see."]],"The answer is easy, but the code is hard to read: the result stands six lines below its `if`.","Look at the indent of each `else`. Which `if` is at the same indent?",{v:t(`def check(msg):
    if msg:
        if len(msg) <= 20:
            return "sent"
        else:
            return "too long"
    else:
        return "ignored"
print(check(""))`,{out:"ignored"})}),n("py3.1-guard","Handle the special cases first and return early. Then you don’t need an `else`, because `return` ends the function. This is called a ==guard clause==.",r(`def check(msg, muted):
    if not muted:
        if msg:
            if len(msg) <= 20:
                return "sent"
            else:
                return "too long"
        else:
            return "ignored"
    else:
        return "muted"`,`def check(msg, muted):
    if muted:
        return "muted"
    if not msg:
        return "ignored"
    if len(msg) > 20:
        return "too long"
    return "sent"`,[[[1],1],[[2],2],[[11],3],[[3],4],[[9],5],[[4],6],[[7],7],[[5],8]],"Now every result is directly under its test. The normal case comes last.",["Nested","Guards first"]),"Special cases first, normal case last.",{gate:!0}),a("py3.1-guard","For an empty message, the function should return “(silence)”. Finish the guard.",`def shout(msg):
    if ⟦not msg⟧:
        ⟦return⟧ "(silence)"
    return msg.upper() + "!"

print(shout(""))
print(shout("the van is here"))`,["msg","pass"],"An empty text counts as false, so `not msg` is true. The `return` ends the function there, so the last line only gets real messages.","Which case do you want to handle first? And which word ends a function?",{out:`(silence)
THE VAN IS HERE!`}),n("py3.1-param-arg py3.1-docstring","These are the parts of a function. Tap each one.",i([["def","creates a function","The code inside runs only when somebody calls the function."]," ",["short","its name","A good name is a verb or says what you get. Write it in snake_case."],"(",["msg","parameter",'This is the parameter. In the call `short("Sofa?")`, the value `"Sofa?"` is the **argument**.'],`):
    `,['"""First 8 letters."""',"docstring","This text in the first line is the docstring. `help(short)` shows it to people who want to use the function."],`
    `,["return msg[:8]","the result","It goes back to the line that called the function."]]),"The docstring is for people.",{gate:!0}),h("py3.1-param-arg","Is this a parameter (a name in the `def`) or an argument (a value in a call)?",{Parameter:["`who` in `def tag(who):`","`day` in `def plan(day):`"],Argument:['`"Lou"` in `tag("Lou")`',"`chat[0]` in `tag(chat[0])`"]},"Parameters are the names in the `def` line. Arguments are the values in the call, and they can be different each time.","Is it in a `def` line or in a call?"),e("py3.1-docstring","The explanation is written with a `#`. What does Python know about it? (`__doc__` is the text that `help` shows.)",["`None`",["`First 8 letters.`","It would, if the text were in quotes. Python ignores everything after a `#`."],["`# First 8 letters.`","Python doesn’t keep comments."]],"A `#` comment is only for people who read the file. A docstring is stored with the function, so `help` and your editor can show it.","Does Python store a comment?",{v:t(`def short(msg):
    # First 8 letters.
    return msg[:8]

print(short.__doc__)`,{out:"None"})}),e("py3.1-last-def","There are two functions with the same name. What happens when you call `tag` with one argument?",["A `TypeError`",["`@Lou`","For that, Python would have to choose by the number of arguments. (Java does.) Python knows only one `tag`."],["`@Lou: None`","Python doesn’t fill in `None` for a missing argument. You get an error."]],"`def` gives a name to a function. The second `def` gives the name `tag` to a new function, so the first one is gone. **The last one wins.**","How many functions are called `tag` after line 5?",{v:t(`def tag(who):
    return "@" + who

def tag(who, note):
    return f"@{who}: {note}"

print(tag("Lou"))`,{err:"TypeError: tag() missing 1 required positional argument: 'note'"}),sure:!0,role:"miscon"}),e("py3.1-one-job","`count_words(msg)` counts the words **and** prints the number. Now you need only the number, without printing. What is the best change?",["Return the number, and print it where you need it",["Copy the function and delete the `print`","Then you have the same code twice. If there is a mistake, you must repair it in both."],["Add a parameter `quiet=True`","That works. But the function still does two jobs, and now it also has an extra switch."]],"A function should do one job. This one calculates, and the caller decides what to do with the result. If you need the word “and” to describe it, make two functions.","Which part do both users need?",{}),u("py3.1-return py2.5-listcomp-if","The function has a guard for an empty list. What does this print?","2","The list isn’t empty, so the guard doesn’t return. Two of the three messages contain a question mark.","Is the first `return` used here?",{v:t(`def questions(chat):
    if not chat:
        return 0
    return len([m for m in chat
                if "?" in m])

chat = ["Van?", "ok", "Sat?"]
print(questions(chat))`,{out:"2"})}),l("py3.1-def py3.1-return py3.1-guard",'Write `first_word(msg)`. `"Lou is late"` gives `"Lou"`, and an empty message gives `"?"`.',`def first_word(msg):
    if not msg:
        return "?"
    return msg.split()[0]`,"The guard comes first. After it, `msg` isn’t empty, so `split()` gives at least one word.",'What would `"".split()[0]` do? Handle this case first.',{tests:{'first_word("Lou is late")':"'Lou'",'first_word("Sofa?")':"'Sofa?'",'first_word("")':"'?'"},keys:["def","return",".split()"]}),d(["Handle special cases first: `if not msg: return ...`","`return` gives back a value and ends the function. Without it, you get `None`","The same name twice? The last `def` wins",'A `"""docstring"""` is what `help` shows',"One function, one job"],"One function, one job.")]),p=JSON.parse(`{"128qnj727":{"steps":[{"l":0,"f":[{"n":"main","v":[["short",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"short"}}},{"l":4,"o":5}],"out":"None\\n"},"1e4kyqw3t":{"steps":[{"l":0,"f":[{"n":"main","v":[["shout",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"shout"}}},{"l":0,"f":[{"n":"main","v":[["shout",{"r":"1"}]],"l":5},{"n":"shout","v":[["msg","''"]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":1},{"l":2,"o":0,"e":"return","rv":"'(silence)'"},{"l":5,"f":[{"n":"main","v":[["shout",{"r":"1"}]]}],"o":10},{"l":0,"f":[{"n":"main","v":[["shout",{"r":"1"}]],"l":6},{"n":"shout","v":[["msg","'the van is here'"]]}],"o":10,"e":"call"},{"l":1,"o":10,"b":0},{"l":3,"o":10,"e":"return","rv":"'THE VAN IS HERE!'"},{"l":6,"f":[{"n":"main","v":[["shout",{"r":"1"}]]}],"o":27}],"out":"(silence)\\nTHE VAN IS HERE!\\n"},"1h4v3n929":{"steps":[{"l":0,"f":[{"n":"main","v":[["first_word",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"first_word"}}}],"out":""},"1izseiy4q":{"steps":[{"l":0,"f":[{"n":"main","v":[["questions",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"questions"}}},{"l":6,"f":[{"n":"main","v":[["questions",{"r":"1"}],["chat",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["'Van?'","'ok'","'Sat?'"]}}},{"l":0,"f":[{"n":"main","v":[["questions",{"r":"1"}],["chat",{"r":"2"}]],"l":7},{"n":"questions","v":[["chat",{"r":"2"}]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":0},{"l":3,"o":0,"e":"return","rv":"2"},{"l":7,"f":[{"n":"main","v":[["questions",{"r":"1"}],["chat",{"r":"2"}]]}],"o":2}],"out":"2\\n"},"1m5ozzx2e":{"steps":[{"l":0,"f":[{"n":"main","v":[["short",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"short"}}},{"l":0,"f":[{"n":"main","v":[["short",{"r":"1"}]],"l":3},{"n":"short","v":[["msg","'Lou, the sofa!'"]]}],"o":0,"e":"call"},{"l":1,"o":9,"e":"return"},{"l":3,"f":[{"n":"main","v":[["short",{"r":"1"}],["line","None"]]}],"o":9},{"l":4,"o":9,"e":"exc","err":"TypeError: unsupported operand type(s) for +: 'NoneType' and 'str'"}],"out":"Lou, the\\n","err":"TypeError: unsupported operand type(s) for +: 'NoneType' and 'str'"},"1o3y9tc4w":{"steps":[{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"check"}}},{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}]],"l":8},{"n":"check","v":[["msg","''"]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":0},{"l":7,"o":0,"e":"return","rv":"'ignored'"},{"l":8,"f":[{"n":"main","v":[["check",{"r":"1"}]]}],"o":8}],"out":"ignored\\n"},"pq5fwr2v":{"steps":[{"l":0,"f":[{"n":"main","v":[["tag",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"tag"}}},{"l":3,"f":[{"n":"main","v":[["tag",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"tag"}}},{"l":6,"o":0,"e":"exc","err":"TypeError: tag() missing 1 required positional argument: 'note'"}],"out":"","err":"TypeError: tag() missing 1 required positional argument: 'note'"},"qk4eg72e":{"steps":[{"l":0,"f":[{"n":"main","v":[["short",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"short"}}},{"l":0,"f":[{"n":"main","v":[["short",{"r":"1"}]],"l":3},{"n":"short","v":[["msg","'Lou, the sofa!'"]]}],"o":0,"e":"call"},{"l":1,"o":0,"e":"return","rv":"'Lou, the'"},{"l":3,"f":[{"n":"main","v":[["short",{"r":"1"}],["line","'Lou, the'"]]}],"o":0},{"l":4,"o":12}],"out":"Lou, the...\\n"}}`);export{g as default,p as traces};
