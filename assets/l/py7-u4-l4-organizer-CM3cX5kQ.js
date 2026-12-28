import{l,c as p,O as s,w as h,z as e,x as t,a,b as d,d as m}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const i=`cat > butler.py <<'END'
import argparse
import sys
from pathlib import Path

KIND = {".jpg": "photos",
        ".pdf": "papers",
        ".mp3": "music"}
LOG = Path(__file__).with_name("butler.log")


def target(p):
    end = p.suffix.lower()
    return KIND.get(end, "other")


def plan(top):
    return [(p, top / target(p) / p.name)
            for p in sorted(top.iterdir())
            if p.is_file()]


def free(new):
    # never on top of another file
    n, first = 1, new
    end = first.suffix
    while new.exists():
        n += 1
        new = first.with_name(
            f"{first.stem}_{n}{end}")
    return new


def move(old, new, dry):
    print(old, "->", new)
    if dry:
        return
    new.parent.mkdir(exist_ok=True)
    old.rename(new)


def note(log, moves):
    with open(log, "a",
              encoding="utf-8") as f:
        for old, new in moves:
            print(old, "->", new, file=f)


def main(words=None):
    p = argparse.ArgumentParser()
    p.add_argument("folder", type=Path,
                   help="what to tidy")
    p.add_argument("--dry-run",
                   action="store_true",
                   help="only say it")
    a = p.parse_args(words)
    if not a.folder.is_dir():
        print("No such folder:", a.folder,
              file=sys.stderr)
        return 1
    moves = []
    for old, new in plan(a.folder):
        new = free(new)
        move(old, new, a.dry_run)
        moves.append((old, new))
    if not a.dry_run:
        note(LOG, moves)
    return 0


if __name__ == "__main__":
    sys.exit(main())
END
mkdir mess; echo Al > mess/CAT.JPG; echo 12 > mess/bill.pdf`,f="; mkdir mess/photos; echo Mo > mess/photos/CAT.JPG",o="python3 butler.py mess --dry-run",n="python3 butler.py mess",r="cat butler.log",w=l("py7-u4-l4-organizer","Folder Butler","A real command: plan, dry run, move, log, test.","P7.4",[p("py7.4-help py7.4-flag py7.1-dry-run","This is the finished program. It cleans up a folder and sorts the files by their type. Try it first. Then you will build it.",s(i,[["python3 butler.py --help","Nobody wrote this page. `argparse` made it."],[o,"This only prints what it would do. The files haven’t moved."],["?"+n,"This time the files have really moved."],["?python3 butler.py",void 0,"The folder is required, so `argparse` gives an error."],"?python3 butler.py nope","?ls","?ls mess",["?"+r,void 0,"It writes a log only when it really moves files."]],[["Show the help page with `--help`.",{ran:"python3 butler.py --help"}],["Run it for the folder `mess`, but only as a dry run.",{ran:o}]]),"A dry run shows the plan and changes nothing.",{gate:!0}),h("py7.1-path-parts","Every file type has its folder. The photo should go to `photos`, but it goes to `other`. Which line is wrong?",`from pathlib import Path
KIND = {".jpg": "photos",
        ".pdf": "papers"}
p = Path("CAT.JPG")
end = p.suffix
print(KIND.get(end, "other"))`,5,"end = p.suffix.lower()","The ending is `.JPG` in capital letters, and for a dict that is another key than `.jpg`. `get` gives the default, so there is no error.","What exactly is `p.suffix` here? Look at the letters.",{wrong:"other",out:"photos"}),e("py7.1-path-parts py2.3-get",'Write `target(p)`. It returns the folder for the path `p`, by its ending, with capital or small letters. If the ending isn’t in `KIND`, it returns `"other"`.',`def target(p):
    end = p.suffix.lower()
    return KIND.get(end, "other")`,"For a new file type, you only add an entry to the dict.","You have just repaired this. Now write it as a function.",{given:`from pathlib import Path
KIND = {".jpg": "photos",
        ".pdf": "papers"}`,tests:{'target(Path("a/CAT.JPG"))':"'photos'",'target(Path("bill.pdf"))':"'papers'",'target(Path("README"))':"'other'"},keys:["def","return","KIND",".get(","p.suffix",".lower()",'"other"']}),t("py7.1-glob py7.1-path","Now make the plan: a list of pairs with the old and the new path. Leave out the folders.",`from pathlib import Path
top = Path("mess")
(top / "old").mkdir(parents=True)
(top / "a.jpg").write_text("")
to = top / "photos"
plan = [(p, to / p.⟦name⟧)
        for p in top.⟦iterdir⟧()
        if p.⟦is_file⟧()]
print(len(plan), plan[0][1].name)`,["exists","rglob","mkdir"],"The plan is a list of pairs, and nothing has moved yet. So you can look at it and test it. Without `is_file`, the program would also move its own folders.","You want everything in this folder, but only the files.",{out:"1 a.jpg"}),t("py7.1-exists-mkdir py7.1-rename-unlink py1.5-while","The most important rule: **never lose a file**. There are already two photos with this name, so look for a name that is free.",`from pathlib import Path
Path("CAT.JPG").write_text("Mo")
Path("CAT_2.JPG").write_text("Al")
n, new = 1, Path("CAT.JPG")
⟦while⟧ new.⟦exists⟧():
    n += 1
    new = Path(f"CAT_{⟦n⟧}.JPG")
print(new)`,["if","new","is_dir"],"The loop goes on until it finds a free name. With `if`, it would check only once, and `rename` would replace the second photo.","One check isn’t enough. What do you check in every turn? And which number grows?",{out:"CAT_3.JPG"}),e("py7.1-dry-run py7.1-rename-unlink py7.1-exists-mkdir","Write the rest of `move`. In a dry run, stop after the `print`. Otherwise create the folder `new.parent` if it is missing, and move `old` to `new`.",`def move(old, new, dry):
    print(old, "->", new)
    if dry:
        return
    home = new.parent
    home.mkdir(exist_ok=True)
    old.rename(new)`,"The `print` runs in both cases, so the dry run shows exactly what will happen. Only the last lines change the disk. `new` must be a free name, because on Linux `rename` replaces a file without asking.","When should the function return early? And what must exist before you can move the file?",{given:`from pathlib import Path
a = Path("a.jpg")
b = Path("photos/a.jpg")
a.write_text("")`,starter:`def move(old, new, dry):
    print(old, "->", new)
    `,then:`move(a, b, True)
after_dry = b.exists()
move(a, b, False)`,tests:{after_dry:"False","b.exists()":"True","a.exists()":"False"},keys:["if","dry","return","new.parent",".mkdir(","exist_ok=True",".rename("]}),t("py7.4-positional py7.4-exit-code","Read the folder from the command line, and return an error code if it doesn’t exist.",`def main(words=None):
    p = argparse.ArgumentParser()
    p.add_argument("folder",
                   type=⟦Path⟧)
    a = p.parse_args(⟦words⟧)
    if not a.folder.is_dir():
        return ⟦1⟧
print(main(["nope"]))`,["str","0","folder"],"`type=` accepts every function that converts a text, also `Path`. With `words=None`, `argparse` reads the real command line. In a test, you can pass a list.","What should the text become, so that you can call `is_dir`? And which number means that it failed?",{given:`import argparse
from pathlib import Path`,out:"1"}),e("py7.1-modes py7.1-encoding","Write `note(log, moves)`. For each pair `(old, new)`, it **adds** a line like `a.jpg -> photos/a.jpg` to the file `log`, in UTF-8.",`def note(log, moves):
    with open(log, "a",
          encoding="utf-8") as f:
        for old, new in moves:
            print(old, "->", new,
                  file=f)`,'`print` can also write into a file, and it adds the line end. `f.write(f"{old} -> {new}\\n")` is also right. Later you can look up where a file went.',"Which mode keeps the old lines? Then write one line for each pair, with `print(…, file=f)` or `f.write`.",{given:`from pathlib import Path
mon = [("a.jpg", "photos/a.jpg")]
tue = [("Zoë.md", "other/Zoë.md"),
       ("b.txt", "other/b.txt")]
log = Path("butler.log")`,then:`note(log, mon)
note(log, tue)`,tests:{'log.read_text(encoding="utf-8").splitlines()':"['a.jpg -> photos/a.jpg', 'Zoë.md -> other/Zoë.md', 'b.txt -> other/b.txt']"},need:[{re:"encod",say:"Name the encoding. Otherwise the computer chooses one."}],keys:["with open(","encoding=","as f:","for old, new in","print(","file=f","f.write("]}),a("py7.1-cwd py7.1-glob","You put `butler.log` into the same folder that the program cleans up. What happens at the next run?",["The program also moves its own log",["The log is emptied",'`"a"` adds at the end, so nothing is lost.'],["Nothing special","For the program, `butler.log` is a normal file. Its ending isn’t in `KIND`, so it goes to `other`."]],"Then it starts a new log, and that is moved next time too. So put the log next to the script, or leave it out of the plan.","Which files does `iterdir` find in this folder?"),a("py4.4-edge-cases py4.4-tmp-path","You want a test for the most important rule: never lose a file. Which one?",["Two photos with the same name, and count the files before and after",['Check that `target` gives `"photos"` for a jpg',"This is a useful test. But it doesn’t notice a lost file."],["Check that `main` returns 0","It would also return 0 if a file were lost."]],"Test it in a temporary folder with the most difficult case. If the number of files is the same before and after, nothing was lost.","In which situation could a file be lost? Test exactly that."),d("py7.4-positional py7.1-dry-run","All the parts are now together. Let the program clean up `mess`, then read `butler.log`.",s(i+f,[[n,"The files have moved. There was already a photo with this name, so the new one is called `CAT_2.JPG`."],[o,"This is only a dry run. Nothing moved, and there is nothing in the log."],[r,"The log shows where every file went.","There is no log yet. It is written only when files really move."],"?python3 butler.py --help","?python3 butler.py","?python3 butler.py nope","?ls","?ls mess","?ls mess/photos"],[["",{ran:[n,r]}]]),"Two files moved, there are two lines in the log, and nothing was lost. If you run it again, there is nothing left to do. You have built your own command.","One of the commands is only a dry run. And `cat` shows a file."),m(["First make a plan, then do it. So a dry run is easy","Use `exists()` to find a free name. Never replace a file","You can test `main(words=None)` without a terminal. It returns 1 if the folder doesn’t exist",'Write the log in mode `"a"`, but not in the folder you clean up',"Test the most difficult case"],"Plan, dry run, then move.",{play:"butler"})],"mix"),v=JSON.parse(`{"10cn7w39s":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["mon",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[{"r":"2"}]},"2":{"t":"tuple","i":["'a.jpg'","'photos/a.jpg'"]}}},{"l":2,"f":[{"n":"main","v":[["mon",{"r":"1"}],["tue",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":[{"r":"4"},{"r":"5"}]},"4":{"t":"tuple","i":["'Zoë.md'","'other/Zoë.md'"]},"5":{"t":"tuple","i":["'b.txt'","'other/b.txt'"]}}},{"l":4,"f":[{"n":"main","v":[["mon",{"r":"1"}],["tue",{"r":"3"}],["log",{"r":"6"}]]}],"o":0,"h":{"6":{"t":"PosixPath","s":"PosixPath('butler.log')"}}},{"l":5,"f":[{"n":"main","v":[["mon",{"r":"1"}],["tue",{"r":"3"}],["log",{"r":"6"}],["note",{"r":"7"}]]}],"o":0,"h":{"7":{"t":"function","s":"note"}}},{"l":5,"f":[{"n":"main","v":[["mon",{"r":"1"}],["tue",{"r":"3"}],["log",{"r":"6"}],["note",{"r":"7"}]],"l":11},{"n":"note","v":[["log",{"r":"6"}],["moves",{"r":"1"}]]}],"o":0,"e":"call"},{"l":6,"f":[0,{"n":"note","v":[["log",{"r":"6"}],["moves",{"r":"1"}],["f",{"r":"8"}]]}],"o":0,"h":{"8":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='butler.…"}}},{"l":8,"f":[0,{"n":"note","v":[["log",{"r":"6"}],["moves",{"r":"1"}],["f",{"r":"8"}],["old","'a.jpg'"],["new","'photos/a.jpg'"]]}],"o":0,"t":[8,1],"b":1},{"l":9,"o":0,"t":[8,1]},{"l":8,"o":0,"b":0},{"l":6,"o":0,"e":"return"},{"l":11,"f":[{"n":"main","v":[["mon",{"r":"1"}],["tue",{"r":"3"}],["log",{"r":"6"}],["note",{"r":"7"}]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["mon",{"r":"1"}],["tue",{"r":"3"}],["log",{"r":"6"}],["note",{"r":"7"}]],"l":12},{"n":"note","v":[["log",{"r":"6"}],["moves",{"r":"3"}]]}],"o":0,"e":"call"},{"l":6,"f":[0,{"n":"note","v":[["log",{"r":"6"}],["moves",{"r":"3"}],["f",{"r":"9"}]]}],"o":0,"h":{"9":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='butler.…"}}},{"l":8,"f":[0,{"n":"note","v":[["log",{"r":"6"}],["moves",{"r":"3"}],["f",{"r":"9"}],["old","'Zoë.md'"],["new","'other/Zoë.md'"]]}],"o":0,"t":[8,1],"b":1},{"l":9,"o":0,"t":[8,1]},{"l":8,"f":[0,{"n":"note","v":[["log",{"r":"6"}],["moves",{"r":"3"}],["f",{"r":"9"}],["old","'b.txt'"],["new","'other/b.txt'"]]}],"o":0,"t":[8,2],"b":1},{"l":9,"o":0,"t":[8,2]},{"l":8,"o":0,"b":0},{"l":6,"o":0,"e":"return"},{"l":12,"f":[{"n":"main","v":[["mon",{"r":"1"}],["tue",{"r":"3"}],["log",{"r":"6"}],["note",{"r":"7"}]]}],"o":0}],"out":""},"15myxsl6q":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["top",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"PosixPath","s":"PosixPath('mess')"}}},{"l":2,"o":0},{"l":3,"o":0},{"l":4,"f":[{"n":"main","v":[["top",{"r":"1"}],["to",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"PosixPath","s":"PosixPath('mess/photos')"}}},{"l":5,"f":[{"n":"main","v":[["top",{"r":"1"}],["to",{"r":"2"}],["plan",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":[{"r":"4"}]},"4":{"t":"tuple","i":[{"r":"5"},{"r":"6"}]},"5":{"t":"PosixPath","s":"PosixPath('mess/a.jpg')"},"6":{"t":"PosixPath","s":"PosixPath('mess/photos/a.jpg')"}}},{"l":8,"o":8}],"out":"1 a.jpg\\n"},"1powdng45":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["KIND",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'.jpg'","'photos'"],["'.pdf'","'papers'"]]}}},{"l":3,"f":[{"n":"main","v":[["KIND",{"r":"1"}],["p",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"PosixPath","s":"PosixPath('CAT.JPG')"}}},{"l":4,"f":[{"n":"main","v":[["KIND",{"r":"1"}],["p",{"r":"2"}],["end","'.jpg'"]]}],"o":0},{"l":5,"o":7}],"out":"photos\\n"},"1s7ve6170":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"f":[{"n":"main","v":[["main",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"main"}}},{"l":2,"f":[{"n":"main","v":[["main",{"r":"1"}]],"l":9},{"n":"main","v":[["words",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"list","i":["'nope'"]}}},{"l":3,"f":[0,{"n":"main","v":[["words",{"r":"2"}],["p",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"ArgumentParser","s":"ArgumentParser(prog='lesson.py'…"}}},{"l":4,"o":0},{"l":6,"f":[0,{"n":"main","v":[["words",{"r":"2"}],["p",{"r":"3"}],["a",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"Namespace","s":"Namespace(folder=PosixPath('nop…"}}},{"l":7,"o":0,"b":1},{"l":8,"o":0,"e":"return","rv":"1"},{"l":9,"f":[{"n":"main","v":[["main",{"r":"1"}]]}],"o":2}],"out":"1\\n"},"1z6ln43x":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["KIND",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'.jpg'","'photos'"],["'.pdf'","'papers'"]]}}},{"l":3,"f":[{"n":"main","v":[["KIND",{"r":"1"}],["p",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"PosixPath","s":"PosixPath('CAT.JPG')"}}},{"l":4,"f":[{"n":"main","v":[["KIND",{"r":"1"}],["p",{"r":"2"}],["end","'.JPG'"]]}],"o":0},{"l":5,"o":6}],"out":"other\\n"},"7agvr184":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["a",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"PosixPath","s":"PosixPath('a.jpg')"}}},{"l":2,"f":[{"n":"main","v":[["a",{"r":"1"}],["b",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"PosixPath","s":"PosixPath('photos/a.jpg')"}}},{"l":3,"o":0},{"l":4,"f":[{"n":"main","v":[["a",{"r":"1"}],["b",{"r":"2"}],["move",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"move"}}},{"l":4,"f":[{"n":"main","v":[["a",{"r":"1"}],["b",{"r":"2"}],["move",{"r":"3"}]],"l":11},{"n":"move","v":[["old",{"r":"1"}],["new",{"r":"2"}],["dry","True"]]}],"o":0,"e":"call"},{"l":5,"o":22},{"l":6,"o":22,"b":1},{"l":7,"o":22,"e":"return","rv":"None"},{"l":11,"f":[{"n":"main","v":[["a",{"r":"1"}],["b",{"r":"2"}],["move",{"r":"3"}]]}],"o":22},{"l":12,"f":[{"n":"main","v":[["a",{"r":"1"}],["b",{"r":"2"}],["move",{"r":"3"}],["after_dry","False"]]}],"o":22},{"l":4,"f":[{"n":"main","v":[["a",{"r":"1"}],["b",{"r":"2"}],["move",{"r":"3"}],["after_dry","False"]],"l":13},{"n":"move","v":[["old",{"r":"1"}],["new",{"r":"2"}],["dry","False"]]}],"o":22,"e":"call"},{"l":5,"o":44},{"l":6,"o":44,"b":0},{"l":8,"f":[0,{"n":"move","v":[["old",{"r":"1"}],["new",{"r":"2"}],["dry","False"],["home",{"r":"4"}]]}],"o":44,"h":{"4":{"t":"PosixPath","s":"PosixPath('photos')"}}},{"l":9,"o":44},{"l":10,"o":44,"e":"return"},{"l":13,"f":[{"n":"main","v":[["a",{"r":"1"}],["b",{"r":"2"}],["move",{"r":"3"}],["after_dry","False"]]}],"o":44}],"out":"a.jpg -> photos/a.jpg\\na.jpg -> photos/a.jpg\\n"},"crcmn348":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["KIND",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'.jpg'","'photos'"],["'.pdf'","'papers'"]]}}},{"l":3,"f":[{"n":"main","v":[["KIND",{"r":"1"}],["target",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"target"}}}],"out":""},"m9ytng5d":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"o":0},{"l":3,"f":[{"n":"main","v":[["n","1"],["new",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"PosixPath","s":"PosixPath('CAT.JPG')"}}},{"l":4,"o":0,"t":[4,1],"b":1},{"l":5,"f":[{"n":"main","v":[["n","2"],["new",{"r":"1"}]]}],"o":0,"t":[4,1]},{"l":6,"f":[{"n":"main","v":[["n","2"],["new",{"r":"2"}]]}],"o":0,"t":[4,1],"h":{"2":{"t":"PosixPath","s":"PosixPath('CAT_2.JPG')"}}},{"l":4,"o":0,"t":[4,2],"b":1},{"l":5,"f":[{"n":"main","v":[["n","3"],["new",{"r":"2"}]]}],"o":0,"t":[4,2]},{"l":6,"f":[{"n":"main","v":[["n","3"],["new",{"r":"3"}]]}],"o":0,"t":[4,2],"h":{"3":{"t":"PosixPath","s":"PosixPath('CAT_3.JPG')"}}},{"l":4,"o":0,"b":0},{"l":7,"o":10}],"out":"CAT_3.JPG\\n"},"s1uker501hn":{"worlds":[{"cwd":"~","files":[["mess",1,"",""],["mess/CAT.JPG",0,"","92a2"],["mess/bill.pdf",0,"","ad55"],["butler.py",0,"","f1b8"]],"py":"/usr/bin/python"},{"cwd":"~","files":[["mess",1,"",""],["mess/papers",1,"",""],["mess/papers/bill.pdf",0,"","ad55"],["mess/photos",1,"",""],["mess/photos/CAT.JPG",0,"","92a2"],["butler.log",0,"","6d87"],["butler.py",0,"","f1b8"]],"py":"/usr/bin/python"}],"outs":["usage: butler.py [-h] [--dry-run] folder\\n\\npositional arguments:\\n  folder      what to tidy\\n\\noptions:\\n  -h, --help  show this help message and exit\\n  --dry-run   only say it","mess/CAT.JPG -> mess/photos/CAT.JPG\\nmess/bill.pdf -> mess/papers/bill.pdf","usage: butler.py [-h] [--dry-run] folder\\nbutler.py: error: the following arguments are required: folder","No such folder: nope","butler.py  mess","CAT.JPG  bill.pdf","cat: butler.log: No such file or directory","","butler.log  butler.py  mess","papers\\tphotos"],"go":[[[0,0,0],[0,1,0],[1,1,0],[0,2,2],[0,3,1],[0,4,0],[0,5,0],[0,6,1]],[[1,0,0],[1,7,0],[1,7,0],[1,2,2],[1,3,1],[1,8,0],[1,9,0],[1,1,0]]]},"s1am30f51ji":{"worlds":[{"cwd":"~","files":[["mess",1,"",""],["mess/photos",1,"",""],["mess/photos/CAT.JPG",0,"","98e4"],["mess/CAT.JPG",0,"","92a2"],["mess/bill.pdf",0,"","ad55"],["butler.py",0,"","f1b8"]],"py":"/usr/bin/python"},{"cwd":"~","files":[["mess",1,"",""],["mess/papers",1,"",""],["mess/papers/bill.pdf",0,"","ad55"],["mess/photos",1,"",""],["mess/photos/CAT.JPG",0,"","98e4"],["mess/photos/CAT_2.JPG",0,"","92a2"],["butler.log",0,"","7783"],["butler.py",0,"","f1b8"]],"py":"/usr/bin/python"}],"outs":["mess/CAT.JPG -> mess/photos/CAT_2.JPG\\nmess/bill.pdf -> mess/papers/bill.pdf","cat: butler.log: No such file or directory","usage: butler.py [-h] [--dry-run] folder\\n\\npositional arguments:\\n  folder      what to tidy\\n\\noptions:\\n  -h, --help  show this help message and exit\\n  --dry-run   only say it","usage: butler.py [-h] [--dry-run] folder\\nbutler.py: error: the following arguments are required: folder","No such folder: nope","butler.py  mess","CAT.JPG  bill.pdf  photos","CAT.JPG","","butler.log  butler.py  mess","papers\\tphotos","CAT.JPG  CAT_2.JPG"],"go":[[[1,0,0],[0,0,0],[0,1,1],[0,2,0],[0,3,2],[0,4,1],[0,5,0],[0,6,0],[0,7,0]],[[1,8,0],[1,8,0],[1,0,0],[1,2,0],[1,3,2],[1,4,1],[1,9,0],[1,10,0],[1,11,0]]]}}`);export{w as default,v as traces};
