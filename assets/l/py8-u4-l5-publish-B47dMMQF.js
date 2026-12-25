import{l as n,c as o,k as r,v as e,y as s,z as i,x as a,a as t,i as l,o as h,w as p,t as u,d}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const y=n("py8-u4-l5-publish","Publish Your Program","A project: turn the Butler into a command.","P8.4",[o("py8.4-entry-point","This is the goal: people install your program and use it as a command. They don’t need your Python files.",r({type:"scene",cols:3,rows:1,seq:!0,nodes:[{id:"src",icon:"code",col:0,row:0,label:"your code"},{id:"whl",icon:"parcel",col:1,row:0,label:"a package"},{id:"usr",icon:"laptop",col:2,row:0,label:"other people"}],links:[{from:"src",to:"whl"},{from:"whl",to:"usr"}],flows:[{path:["src","whl"],hue:"yellow",label:"You build the package once."},{path:["whl","usr"],hue:"green",label:"Everybody can install it."}]},e(`$ butler Downloads --dry-run
cat.JPG -> photos/
cv.pdf -> papers/`,{lang:"text"})),"The user doesn’t even see that it is Python.",{role:"hook"}),s("py8.4-entry-point","First the most important function. It finds the right folder, for small and capital letters. One line is extra.",`
RULES = {".pdf": "papers",
         ".jpg": "photos"}
def folder(name):
    end = name[name.rfind("."):]
    end = end.lower()
    return RULES.get(end, "other")
print(folder("cat.JPG"))`,'Get the ending, change it to small letters, look it up. For an unknown ending, use `"other"`.',"First you need the ending. Then you can change it.",{extra:["return RULES[name]"],accept:[`
def folder(name):
    end = name[name.rfind("."):]
    end = end.lower()
    return RULES.get(end, "other")
RULES = {".pdf": "papers",
         ".jpg": "photos"}
print(folder("cat.JPG"))`],out:"photos"}),i("py8.4-entry-point","Now the output. Write `plan(names)`. It returns a list with one line for each file, like `cv.pdf -> papers/`.",`
def plan(names):
    return [f"{n} -> {folder(n)}/"
            for n in names]`,"The function returns the lines and doesn’t print them. So you can test it easily.","Use an f-string in a comprehension. `folder(n)` gives you the folder.",{given:`
def folder(name):
    if name.endswith(".pdf"):
        return "papers"
    return "other"`,starter:"def plan(names):",tests:{'plan(["cv.pdf"])':"['cv.pdf -> papers/']",'plan(["cv.pdf", "a.txt"])':"['cv.pdf -> papers/', 'a.txt -> other/']","plan([])":"[]"},keys:["return",'f"',"folder(","for","names"]}),a("py8.4-entry-point py8.2-pyproject","A command needs an ==entry point==: its name, and then `module:function`. The code is in `src/butler/`, and the function is called `main`.",`
import tomllib
t = tomllib.loads("""
[project.⟦scripts⟧]
butler = "⟦butler:main⟧"
""")
cmd = t["project"]["scripts"]
print(cmd["butler"].split(":"))`,["commands","main:butler","butler.main"],"On the left is what people type. On the right is what Python calls.","First the module, then a colon, then the function.",{out:"['butler', 'main']"}),t("py8.4-entry-point","Jon renames the function `main` to `start`. All tests pass. But the command `butler` doesn’t work any more. What is wrong?",["`pyproject.toml` still says `butler:main`",["The tests are wrong","The tests check `folder` and `plan`, not the start of the program."],["`uv.lock` is too old","No package has changed."]],"The entry point is only a text in a TOML file, so no tool checks it. Before you publish, install the program and try the command yourself.","Where else is the name of this function written?",{v:e(`$ uv run butler Downloads
…
ImportError: cannot import name
'main' from 'butler'`,{lang:"text"})}),l("py8.4-wheel","A stranger opens your README and has only 30 seconds. What must be in it?",["What the program does, in one sentence","How to install it","An example with its output"],["The history of the project","A list of all functions"],"What is it, how do I install it, what does it look like? If that is interesting, people read more.","What do you want to know before you install a program?"),t("py8.4-wheel","`uv build` makes two files in `dist/`. Which one is installed on a user’s computer?",["`butler-3.1.0-py3-none-any.whl`",["`butler-3.1.0.tar.gz`","This is the source code. It is used only if no wheel fits."],["Both files","One is enough. The other is for people who want to build it themselves."]],"A ==wheel== is ready to install. Its name says that it works with every Python 3 on every system.","Which one is ready to use, and which one is source code?",{v:e(`$ uv build
…
Successfully built
dist/butler-3.1.0.tar.gz
Successfully built
dist/butler-3.1.0-py3-none-any.whl`,{lang:"text"})}),t("py8.4-testpypi","On PyPI, you can use a version number only once, even if you delete the version. Where can Jon practise?",["On TestPyPI",["On PyPI, with version `0.0.1`","Then this number is used, and strangers can install the test version."],["Nowhere, he just publishes it","The first time, something usually goes wrong."]],"TestPyPI is a separate website for practice. With uv, you write it into `pyproject.toml` and use `uv publish --index testpypi`. Without this option, your package goes to the real PyPI.","Is there a separate website for practice?"),h("py8.4-version-tag py8.4-wheel py8.4-testpypi","It is time to publish, first as a test. In which order do you type the commands?",["`uv version --bump minor`",'`git commit -am "Release 3.1.0"`',"`git tag v3.1.0`","`uv build`","`uv publish --index testpypi`"],"Raise the number, commit, mark this commit, build the files, upload them. A ==tag== is a name for exactly this commit.","The tag marks a commit, and you can only upload finished files. So what must exist first?"),p("py8.4-version-tag py8.2-semver","Before publishing, a script compares the tag with the version. It says that they are different, although they fit. Which line is wrong?",`
tag = "v3.1.0"
version = "3.1.0"
same = tag == version
if same:
    print("Ship it.")
else:
    print("They differ!")`,3,'same = tag == f"v{version}"',"The tag has a `v` in front, but the version in `pyproject.toml` doesn’t. Many projects do it this way.","Compare the two texts letter by letter.",{wrong:"They differ!",out:"Ship it."}),u("py8.4-entry-point py8.2-uvx","Your program is published. Somebody wants to try it once, without installing it: `… butler Downloads --dry-run`. Which word is missing?","uvx","uvx downloads the program and runs it. Now everybody can use your code with one line.","Which command runs a tool only once?",{text:!0}),d(['A command: `butler = "butler:main"` under `[project.scripts]`',"A README: what it does, how to install it, an example","`uv version`, commit, `git tag`, `uv build`","Try TestPyPI first. You can use a version number only once","Test the installed command too, not only the functions"],"Now everybody can install your program.")],"mix"),v=JSON.parse(`{"19yq0763f":{"steps":[{"l":0,"f":[{"n":"main","v":[["tag","'v3.1.0'"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["tag","'v3.1.0'"],["version","'3.1.0'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["tag","'v3.1.0'"],["version","'3.1.0'"],["same","True"]]}],"o":0},{"l":3,"o":0,"b":1},{"l":4,"o":9}],"out":"Ship it.\\n"},"1k8ax2n40":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["t",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'project'",{"r":"2"}]]},"2":{"t":"dict","k":[["'scripts'",{"r":"3"}]]},"3":{"t":"dict","k":[["'butler'","'butler:main'"]]}}},{"l":5,"f":[{"n":"main","v":[["t",{"r":"1"}],["cmd",{"r":"3"}]]}],"o":0},{"l":6,"o":19}],"out":"['butler', 'main']\\n"},"8f600k39":{"steps":[{"l":0,"f":[{"n":"main","v":[["tag","'v3.1.0'"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["tag","'v3.1.0'"],["version","'3.1.0'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["tag","'v3.1.0'"],["version","'3.1.0'"],["same","False"]]}],"o":0},{"l":3,"o":0,"b":0},{"l":6,"o":13}],"out":"They differ!\\n"},"fh5g5156":{"steps":[{"l":0,"f":[{"n":"main","v":[["RULES",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'.pdf'","'papers'"],["'.jpg'","'photos'"]]}}},{"l":2,"f":[{"n":"main","v":[["RULES",{"r":"1"}],["folder",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"folder"}}},{"l":2,"f":[{"n":"main","v":[["RULES",{"r":"1"}],["folder",{"r":"2"}]],"l":6},{"n":"folder","v":[["name","'cat.JPG'"]]}],"o":0,"e":"call"},{"l":3,"f":[0,{"n":"folder","v":[["name","'cat.JPG'"],["end","'.JPG'"]]}],"o":0},{"l":4,"f":[0,{"n":"folder","v":[["name","'cat.JPG'"],["end","'.jpg'"]]}],"o":0},{"l":5,"o":0,"e":"return","rv":"'photos'"},{"l":6,"f":[{"n":"main","v":[["RULES",{"r":"1"}],["folder",{"r":"2"}]]}],"o":7}],"out":"photos\\n"},"kjrgbu4q":{"steps":[{"l":0,"f":[{"n":"main","v":[["folder",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"folder"}}},{"l":4,"f":[{"n":"main","v":[["folder",{"r":"1"}],["plan",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"plan"}}}],"out":""}}`);export{y as default,v as traces};
