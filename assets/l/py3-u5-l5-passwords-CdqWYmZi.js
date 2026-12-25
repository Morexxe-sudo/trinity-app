import{l as a,c as t,k as o,v as i,a as s,x as e,y as r,C as l,w as m,z as n,d as p}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const c=a("py3-u5-l5-passwords","Password Generator","It makes good passwords and checks weak ones.","P3.5",[t("","You will build this program. It makes a strong password, and it says what is missing in a weak one.",o({type:"icon",name:"lock",size:"s"},i(`
    $ uv run passwords.py
    wwIYuYEQU1mlJNnf
    lousofa is missing: digit capital

    $ uv run passwords.py
    dmhTAmmWmd5-E0oy
    lousofa is missing: digit capital
  `,{lang:"text"})),"The old password is short and has only small letters.",{role:"worked"}),s("py3.5-secrets","Somebody wants to make passwords with `random`. Why is that a bad idea?",["If you know the seed, you can make the same “random” password again",["`random` works only with numbers","It also has a `choice` for letters. It works, but it isn’t safe."],["`random` can give the same letter twice","That happens with every fair choice. It isn’t a problem."]],"`random` is made for games: it **calculates** its numbers. `secrets.choice` gets them from the operating system, and nobody can predict them.","Two runs give the same “random” number. What does that mean for a password?",{v:i(`
      import random
      random.seed(7)
      a = random.randint(1, 999)
      random.seed(7)
      b = random.randint(1, 999)
      print(a == b)
    `,{out:"True"})}),e("py3.5-string-constants","Which characters can be in the password? You need all letters and digits, 62 in total.",`
    import string
    pool = string.⟦ascii_letters⟧
    pool = pool ⟦+⟧ string.digits
    print(len(pool))
  `,["ascii_lowercase","alphabet","*"],"`ascii_letters` contains a-z and A-Z: 52 letters. The ten digits are also a text, so you can join them with `+`.","62 minus 10 digits is 52. Is that only the small letters, or both kinds?",{out:"62"}),r("py3.5-secrets py3.1-default","Now build `make`. It chooses one character after another, until the password is long enough.",`
    from secrets import choice
    def make(size=16):
        pw = ""
        for _ in range(size):
            pw += choice("abc789")
        return pw
    print(len(make(12)))
  `,'You can’t change a text, so `pw +=` makes a new one each time. In the real program, `pool` stands in place of `"abc789"`.',"What must exist before the loop? And what do you do only after the loop?",{extra:["    print(pw)"],accept:[`def make(size=16):
    pw = ""
    for _ in range(size):
        pw += choice("abc789")
    return pw
from secrets import choice
print(len(make(12)))`],out:"12"}),s("py3.2-kw-only","Some websites don’t allow special signs, so `make` has an option for that. What happens here?",["`TypeError`: you must write the name `signs`",["It makes a password without signs","That was the idea. But the star says that you must write the name."],["It makes a password with signs","It doesn’t make a password. The call gives an error."]],"Everything after the `*` needs its name. With `make(12, signs=False)`, everybody can see what `False` means.","What does the single star in the first line mean?",{v:i(`
      def make(size=16, *, signs=True):
          return "?" * size
      make(12, False)
    `,{err:"TypeError: make() takes from 0 to 1 positional arguments but 2 were given"})}),t("py3.4-dispatch py3.4-map py3.4-any","This function checks a password. It uses a dict of functions, and `any` for each test.",l(`
    TESTS = {"digit": str.isdigit,
             "capital": str.isupper}
    def missing(pw):
        out = []
        for need, ok in TESTS.items():
            if not any(map(ok, pw)):
                out.append(need)
        return out
    print(missing("a7"))
  `,"vars",{1:"`str.isdigit` has no brackets. It is a function that says yes or no for one character.",6:"This is true if there is no character for which `ok` says yes."}),"It uses functions as values, map and any.",{gate:!0}),s("py3.4-any py3.4-all-empty",'The program checks two passwords: `"LOU"` and an empty one. What does it print?',["`['digit'] ['digit', 'capital']`",["`['digit'] []`","`any` gives False if there is nothing to check. So an empty password misses both."],["`['capital'] []`","The list shows what is **missing**, not what the password has."]],'`"LOU"` has a capital letter but no digit. The empty text has nothing, so both are missing.',"What does `any` give for an empty text?",{v:i(`
      TESTS = {"digit": str.isdigit,
               "capital": str.isupper}
      def missing(pw):
          out = []
          for need, ok in TESTS.items():
              if not any(map(ok, pw)):
                  out.append(need)
          return out
      print(missing("LOU"), missing(""))
    `,{out:"['digit'] ['digit', 'capital']"})}),m("py3.1-return",'For `"??"`, the function should report **both** things, but it reports only one. Which line is wrong?',`
    TESTS = {"digit": str.isdigit,
             "capital": str.isupper}
    def missing(pw):
        out = []
        for need, ok in TESTS.items():
            if not any(map(ok, pw)):
                out.append(need)
            return out
    print(missing("??"))
  `,8,"    return out","The `return` was inside the loop, so the function ended after the first turn. Move it four spaces to the left.","How many turns does the loop make?",{wrong:"['digit']",out:"['digit', 'capital']"}),n("py3.4-first-class py3.4-dispatch",'Add one more test: the password needs a sign from `!?-_`. Write `is_sign(c)` and add it to `TESTS` under the key `"sign"`.',`
    def is_sign(c):
        return c in "!?-_"
    TESTS["sign"] = is_sign
  `,"You don’t have to change `missing`. It uses every test in the dict.","Write a function that returns True or False. Then put its name, without brackets, into the dict.",{given:`TESTS = {"digit": str.isdigit,
         "capital": str.isupper}`,tests:{'bool(TESTS["sign"]("?"))':"True",'bool(TESTS["sign"]("a"))':"False"},keys:["def","return","TESTS[",'"!?-_"']}),e("py3.5-main-guard py3.2-unpack-list","Print the report, but only if somebody starts `passwords.py`. (`missing` is shorter here.)",`
    def missing(pw):
        return ["digit", "capital"]
    def main():
        bad = missing("lousofa")
        print("Missing:", ⟦*⟧bad)
    if __name__ == ⟦"__main__"⟧:
        main()
  `,["**",'"passwords"','"main"'],"The star passes the items one by one, so you don’t see brackets or quotes. If another file imports this one, there is no report.","The output shows two words without square brackets. What passes the items of a list one by one?",{out:"Missing: digit capital"}),n("py3.5-secrets","A random password may have no digit. Write `strong(n)`. It calls `make(n)` again and again, until `missing` returns an empty list.",`
    def strong(n):
        pw = make(n)
        while missing(pw):
            pw = make(n)
        return pw
  `,"An empty list counts as false, so the loop ends when nothing is missing.","Make one password first. While something is missing, make a new one.",{given:`from secrets import choice
def make(n):
    pw = ""
    for _ in range(n):
        pw += choice("ABCabc123")
    return pw
def missing(pw):
    no = pw.isalpha()
    return ["digit"] if no else []`,tests:{"len(strong(8))":"8","sum(len(missing(strong(2))) for _ in range(40))":"0"},keys:["def","return","while","make(","missing("]}),p(["Use `secrets.choice` for passwords, `random` for games","`string.ascii_letters` and `string.digits` give you all the characters","A dict of tests with `any` shows you **what** is missing","The report is under the `if`. Other files can import `make`, `missing` and `strong`"],"For passwords, use secrets.",{play:"passwords"})],"mix"),u=JSON.parse(`{"15gtog73i":{"steps":[{"l":0,"f":[{"n":"main","v":[["TESTS",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'digit'","isdigit"],["'capital'","isupper"]]}}},{"l":2,"f":[{"n":"main","v":[["TESTS",{"r":"1"}],["is_sign",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"is_sign"}}},{"l":4,"o":0,"h":{"1":{"t":"dict","k":[["'digit'","isdigit"],["'capital'","isupper"],["'sign'",{"r":"2"}]]}}}],"out":""},"16z5do26a":{"steps":[{"l":0,"f":[{"n":"main","v":[["TESTS",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'digit'","isdigit"],["'capital'","isupper"]]}}},{"l":2,"f":[{"n":"main","v":[["TESTS",{"r":"1"}],["missing",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"missing"}}},{"l":2,"f":[{"n":"main","v":[["TESTS",{"r":"1"}],["missing",{"r":"2"}]],"l":8},{"n":"missing","v":[["pw","'a7'"]]}],"o":0,"e":"call"},{"l":3,"f":[0,{"n":"missing","v":[["pw","'a7'"],["out",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":[]}}},{"l":4,"f":[0,{"n":"missing","v":[["pw","'a7'"],["out",{"r":"3"}],["need","'digit'"],["ok","isdigit"]]}],"o":0,"t":[4,1],"b":1},{"l":5,"o":0,"t":[4,1],"b":0},{"l":4,"f":[0,{"n":"missing","v":[["pw","'a7'"],["out",{"r":"3"}],["need","'capital'"],["ok","isupper"]]}],"o":0,"t":[4,2],"b":1},{"l":5,"o":0,"t":[4,2],"b":1},{"l":6,"o":0,"t":[4,2],"h":{"3":{"t":"list","i":["'capital'"]}}},{"l":4,"o":0,"b":0},{"l":7,"o":0,"e":"return","rv":{"r":"3"}},{"l":8,"f":[{"n":"main","v":[["TESTS",{"r":"1"}],["missing",{"r":"2"}]]}],"o":12}],"out":"['capital']\\n"},"175o7fx7y":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["make",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"make"}}},{"l":6,"f":[{"n":"main","v":[["make",{"r":"1"}],["missing",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"missing"}}},{"l":9,"f":[{"n":"main","v":[["make",{"r":"1"}],["missing",{"r":"2"}],["strong",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"strong"}}}],"out":""},"18kg10k6a":{"steps":[{"l":0,"f":[{"n":"main","v":[["TESTS",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'digit'","isdigit"],["'capital'","isupper"]]}}},{"l":2,"f":[{"n":"main","v":[["TESTS",{"r":"1"}],["missing",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"missing"}}},{"l":2,"f":[{"n":"main","v":[["TESTS",{"r":"1"}],["missing",{"r":"2"}]],"l":8},{"n":"missing","v":[["pw","'??'"]]}],"o":0,"e":"call"},{"l":3,"f":[0,{"n":"missing","v":[["pw","'??'"],["out",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":[]}}},{"l":4,"f":[0,{"n":"missing","v":[["pw","'??'"],["out",{"r":"3"}],["need","'digit'"],["ok","isdigit"]]}],"o":0,"t":[4,1],"b":1},{"l":5,"o":0,"t":[4,1],"b":1},{"l":6,"o":0,"t":[4,1],"h":{"3":{"t":"list","i":["'digit'"]}}},{"l":4,"f":[0,{"n":"missing","v":[["pw","'??'"],["out",{"r":"3"}],["need","'capital'"],["ok","isupper"]]}],"o":0,"t":[4,2],"b":1},{"l":5,"o":0,"t":[4,2],"b":1},{"l":6,"o":0,"t":[4,2],"h":{"3":{"t":"list","i":["'digit'","'capital'"]}}},{"l":4,"o":0,"b":0},{"l":7,"o":0,"e":"return","rv":{"r":"3"}},{"l":8,"f":[{"n":"main","v":[["TESTS",{"r":"1"}],["missing",{"r":"2"}]]}],"o":21}],"out":"['digit', 'capital']\\n"},"19vho636o":{"steps":[{"l":0,"f":[{"n":"main","v":[["TESTS",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'digit'","isdigit"],["'capital'","isupper"]]}}},{"l":2,"f":[{"n":"main","v":[["TESTS",{"r":"1"}],["missing",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"missing"}}},{"l":2,"f":[{"n":"main","v":[["TESTS",{"r":"1"}],["missing",{"r":"2"}]],"l":8},{"n":"missing","v":[["pw","'LOU'"]]}],"o":0,"e":"call"},{"l":3,"f":[0,{"n":"missing","v":[["pw","'LOU'"],["out",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":[]}}},{"l":4,"f":[0,{"n":"missing","v":[["pw","'LOU'"],["out",{"r":"3"}],["need","'digit'"],["ok","isdigit"]]}],"o":0,"t":[4,1],"b":1},{"l":5,"o":0,"t":[4,1],"b":1},{"l":6,"o":0,"t":[4,1],"h":{"3":{"t":"list","i":["'digit'"]}}},{"l":4,"f":[0,{"n":"missing","v":[["pw","'LOU'"],["out",{"r":"3"}],["need","'capital'"],["ok","isupper"]]}],"o":0,"t":[4,2],"b":1},{"l":5,"o":0,"t":[4,2],"b":0},{"l":4,"o":0,"b":0},{"l":7,"o":0,"e":"return","rv":{"r":"3"}},{"l":2,"f":[0,{"n":"missing","v":[["pw","''"]]}],"o":0,"e":"call"},{"l":3,"f":[0,{"n":"missing","v":[["pw","''"],["out",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"list","i":[]}}},{"l":4,"f":[0,{"n":"missing","v":[["pw","''"],["out",{"r":"4"}],["need","'digit'"],["ok","isdigit"]]}],"o":0,"t":[4,1],"b":1},{"l":5,"o":0,"t":[4,1],"b":1},{"l":6,"o":0,"t":[4,1],"h":{"4":{"t":"list","i":["'digit'"]}}},{"l":4,"f":[0,{"n":"missing","v":[["pw","''"],["out",{"r":"4"}],["need","'capital'"],["ok","isupper"]]}],"o":0,"t":[4,2],"b":1},{"l":5,"o":0,"t":[4,2],"b":1},{"l":6,"o":0,"t":[4,2],"h":{"4":{"t":"list","i":["'digit'","'capital'"]}}},{"l":4,"o":0,"b":0},{"l":7,"o":0,"e":"return","rv":{"r":"4"}},{"l":8,"f":[{"n":"main","v":[["TESTS",{"r":"1"}],["missing",{"r":"2"}]]}],"o":31}],"out":"['digit'] ['digit', 'capital']\\n"},"ghrz3x2e":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["pool","'abcdefghijklmnopqrstuvwxyzABCDEFGHI…'"]]}],"o":0},{"l":2,"o":0},{"l":3,"o":3}],"out":"62\\n"},"h80fee4b":{"steps":[{"l":0,"f":[{"n":"main","v":[["missing",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"missing"}}},{"l":2,"f":[{"n":"main","v":[["missing",{"r":"1"}],["main",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"main"}}},{"l":5,"o":0,"b":1},{"l":2,"f":[{"n":"main","v":[["missing",{"r":"1"}],["main",{"r":"2"}]],"l":6},{"n":"main","v":[]}],"o":0,"e":"call"},{"l":0,"f":[0,{"n":"main","v":[],"l":3},{"n":"missing","v":[["pw","'lousofa'"]]}],"o":0,"e":"call"},{"l":1,"o":0,"e":"return","rv":{"r":"3"},"h":{"3":{"t":"list","i":["'digit'","'capital'"]}}},{"l":3,"f":[0,{"n":"main","v":[["bad",{"r":"3"}]]}],"o":0},{"l":4,"o":23,"e":"return"},{"l":6,"f":[{"n":"main","v":[["missing",{"r":"1"}],["main",{"r":"2"}]]}],"o":23}],"out":"Missing: digit capital\\n"},"i1lkby1z":{"steps":[{"l":0,"f":[{"n":"main","v":[["make",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"make"}}},{"l":2,"o":0,"e":"exc","err":"TypeError: make() takes from 0 to 1 positional arguments but 2 were given"}],"out":"","err":"TypeError: make() takes from 0 to 1 positional arguments but 2 were given"},"nh4evt33":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"f":[{"n":"main","v":[["a","332"]]}],"o":0},{"l":3,"o":0},{"l":4,"f":[{"n":"main","v":[["a","332"],["b","332"]]}],"o":0},{"l":5,"o":5}],"out":"True\\n"},"yoxyck6e":{"steps":[{"l":0,"f":[{"n":"main","v":[["TESTS",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'digit'","isdigit"],["'capital'","isupper"]]}}},{"l":2,"f":[{"n":"main","v":[["TESTS",{"r":"1"}],["missing",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"missing"}}},{"l":2,"f":[{"n":"main","v":[["TESTS",{"r":"1"}],["missing",{"r":"2"}]],"l":8},{"n":"missing","v":[["pw","'??'"]]}],"o":0,"e":"call"},{"l":3,"f":[0,{"n":"missing","v":[["pw","'??'"],["out",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":[]}}},{"l":4,"f":[0,{"n":"missing","v":[["pw","'??'"],["out",{"r":"3"}],["need","'digit'"],["ok","isdigit"]]}],"o":0,"t":[4,1],"b":1},{"l":5,"o":0,"t":[4,1],"b":1},{"l":6,"o":0,"t":[4,1],"h":{"3":{"t":"list","i":["'digit'"]}}},{"l":7,"o":0,"t":[4,1],"e":"return","rv":{"r":"3"}},{"l":8,"f":[{"n":"main","v":[["TESTS",{"r":"1"}],["missing",{"r":"2"}]]}],"o":10}],"out":"['digit']\\n"},"zfa63z45":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["make",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"make"}}},{"l":1,"f":[{"n":"main","v":[["make",{"r":"1"}]],"l":6},{"n":"make","v":[["size","12"]]}],"o":0,"e":"call"},{"l":2,"f":[0,{"n":"make","v":[["size","12"],["pw","''"]]}],"o":0},{"l":3,"f":[0,{"n":"make","v":[["size","12"],["pw","''"],["_","0"]]}],"o":0,"t":[3,1],"b":1},{"l":4,"f":[0,{"n":"make","v":[["size","12"],["pw","'7'"],["_","0"]]}],"o":0,"t":[3,1]},{"l":3,"f":[0,{"n":"make","v":[["size","12"],["pw","'7'"],["_","1"]]}],"o":0,"t":[3,2],"b":1},{"l":4,"f":[0,{"n":"make","v":[["size","12"],["pw","'78'"],["_","1"]]}],"o":0,"t":[3,2]},{"l":3,"f":[0,{"n":"make","v":[["size","12"],["pw","'78'"],["_","2"]]}],"o":0,"t":[3,3],"b":1},{"l":4,"f":[0,{"n":"make","v":[["size","12"],["pw","'78a'"],["_","2"]]}],"o":0,"t":[3,3]},{"l":3,"f":[0,{"n":"make","v":[["size","12"],["pw","'78a'"],["_","3"]]}],"o":0,"t":[3,4],"b":1},{"l":4,"f":[0,{"n":"make","v":[["size","12"],["pw","'78ab'"],["_","3"]]}],"o":0,"t":[3,4]},{"l":3,"f":[0,{"n":"make","v":[["size","12"],["pw","'78ab'"],["_","4"]]}],"o":0,"t":[3,5],"b":1},{"l":4,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba'"],["_","4"]]}],"o":0,"t":[3,5]},{"l":3,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba'"],["_","5"]]}],"o":0,"t":[3,6],"b":1},{"l":4,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba9'"],["_","5"]]}],"o":0,"t":[3,6]},{"l":3,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba9'"],["_","6"]]}],"o":0,"t":[3,7],"b":1},{"l":4,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba9c'"],["_","6"]]}],"o":0,"t":[3,7]},{"l":3,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba9c'"],["_","7"]]}],"o":0,"t":[3,8],"b":1},{"l":4,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba9ca'"],["_","7"]]}],"o":0,"t":[3,8]},{"l":3,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba9ca'"],["_","8"]]}],"o":0,"t":[3,9],"b":1},{"l":4,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba9cab'"],["_","8"]]}],"o":0,"t":[3,9]},{"l":3,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba9cab'"],["_","9"]]}],"o":0,"t":[3,10],"b":1},{"l":4,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba9cab8'"],["_","9"]]}],"o":0,"t":[3,10]},{"l":3,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba9cab8'"],["_","10"]]}],"o":0,"t":[3,11],"b":1},{"l":4,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba9cab8c'"],["_","10"]]}],"o":0,"t":[3,11]},{"l":3,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba9cab8c'"],["_","11"]]}],"o":0,"t":[3,12],"b":1},{"l":4,"f":[0,{"n":"make","v":[["size","12"],["pw","'78aba9cab8cc'"],["_","11"]]}],"o":0,"t":[3,12]},{"l":3,"o":0,"b":0},{"l":5,"o":0,"e":"return","rv":"'78aba9cab8cc'"},{"l":6,"f":[{"n":"main","v":[["make",{"r":"1"}]]}],"o":3}],"out":"12\\n"}}`);export{c as default,u as traces};
