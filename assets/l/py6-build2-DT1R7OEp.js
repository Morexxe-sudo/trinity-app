import{F as t,G as e}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const s=t("py6-build2","The Drum Machine","band-drum","P6.2",`from itertools import chain, cycle, islice, repeat
from trinity import drums
`,[e("A Beat Without End","You build a drum machine that writes music as a picture. A rhythm is a text like `x..`: `x` is a hit, and `.` is a pause. Write the generator `loop(pattern)`. It gives `True` for every `x` and `False` for every `.`, and begins again at the end, forever.",`def loop(pattern):
    for c in cycle(pattern):
        yield c == "x"`,"A generator may be endless, because it only calculates the next beat when somebody asks for it.","`cycle(pattern)` repeats the text forever. `yield` one beat at a time.",{tests:{'list(islice(loop("x.."), 5))':"[True, False, False, True, False]",'sum(islice(loop("x..."), 100))':"25"},keys:["def","loop(pattern):","for c in","cycle(pattern):","while True:","yield",'c == "x"',"return"]}),e("Spread Them Evenly","Many rhythms of the world spread their hits as evenly as possible. Write `rhythm(hits, steps)`. It returns a text with `steps` characters. At place `i` (from 0), there is an `x` if `i * hits % steps` is smaller than `hits`, and otherwise a `.`",`def rhythm(hits, steps):
    return "".join(
        "x" if i * hits % steps < hits else "."
        for i in range(steps))`,"`x..x..x.` is known as the tresillo, and you hear it in music from Cuba to pop. One short formula finds it, and many others.",'A generator expression over `range(steps)`, and `"".join(…)` around it.',{tests:{"rhythm(3, 8)":"'x..x..x.'","rhythm(4, 16)":"'x...x...x...x...'","rhythm(5, 8)":"'x.x.xx.x'"},keys:["def","rhythm(hits, steps):","return",'"".join(','"x"','"."',"if","else","i * hits % steps","< hits","for i in range(steps)",")"]}),e("Draw a Line","Write `line(name, beats, n)`: a text with the name in 6 places, and then the next `n` beats: `█` for a hit, `·` for a pause. `beats` is a generator, so take only what you need.",`def line(name, beats, n):
    marks = ("█" if b else "·"
             for b in islice(beats, n))
    return f"{name:<6}" + "".join(marks)`,"`islice` takes `n` beats out of an endless generator. A slice like `beats[:n]` doesn’t work here, because a generator has no places.",'`islice(beats, n)` gives you the next `n` values. `f"{name:<6}"` fills up with spaces.',{then:`kick = loop(rhythm(3, 8))
print(line("Kick", kick, 16))
print(line("Bell", loop("x."), 16))`,out:`Kick  █··█··█·█··█··█·
Bell  █·█·█·█·█·█·█·█·`,keys:["def","line(name, beats, n):","marks",'"█"','"·"',"if b","else","for b in","islice(beats, n)","return",'f"{name:<6}"',"+",'"".join(marks)']}),e("The Band",'Write the generator `band(tracks, n)`. `tracks` is a dict like `{"Kick": "x..."}`. For each track, it yields one line with `n` beats.',`def band(tracks, n):
    for name, pattern in tracks.items():
        yield line(name, loop(pattern), n)`,"Small generators, put together like building blocks. Rhythms of different lengths run side by side here, and nobody has to calculate when they meet.","A loop over `tracks.items()`. `line` and `loop` do the work.",{play:`songs = {"Kick": rhythm(4, 16), "Snare": "....x...",
         "Hat": "x.", "Bell": rhythm(3, 8), "Tom": "x.."}
print("\\n".join(band(songs, 28)))`,then:`for row in band({"Kick": rhythm(4, 16),
                 "Snare": "....x...",
                 "Clap": rhythm(5, 8)}, 16):
    print(row)`,out:`Kick  █···█···█···█···
Snare ····█·······█···
Clap  █·█·██·██·█·██·█`,keys:["def","band(tracks, n):","for name, pattern in","tracks.items():","yield","line(name, loop(pattern), n)","return"]}),e("When Do They Meet?","Two drums play different rhythms. Write the generator `together(a, b)`: it gives the numbers of all beats (from 0) at which **both** hit. `a` and `b` are endless, so this one is endless, too.",`def together(a, b):
    for i, (x, y) in enumerate(zip(a, b)):
        if x and y:
            yield i`,"A rhythm with 3 steps and one with 4 meet every 12 beats: that is the smallest number that both 3 and 4 divide.","`zip(a, b)` gives pairs, and `enumerate` counts them. Never make a list of them: it would be endless.",{tests:{'list(islice(together(loop("x.."), loop("x...")), 3))':"[0, 12, 24]",'next(together(loop("..x"), loop("...x.")))':"8"},keys:["def","together(a, b):","for i, (x, y) in","enumerate(","zip(a, b)","):","if","x and y:","yield i"]}),e("A Whole Song","A song has parts, like three times `x...` and then once `xxxx`. Write `song(*parts)`. Each part is a pair `(pattern, times)`, and the result is one long text. Use `repeat` and `chain`, or your own way.",`def song(*parts):
    return "".join(chain.from_iterable(
        repeat(p, times) for p, times in parts))`,"`repeat(p, 3)` gives the pattern three times, and `chain.from_iterable` puts all parts one after the other.","`p * times` also repeats a text. Then join all parts.",{play:`tracks = {
    "Kick": song(("x...", 4), ("x.x.", 2)),
    "Snare": song(("....x...", 2), ("xxxxxxxx", 1)),
    "Bell": rhythm(3, 8),
    "Hat": "x."}
for row in band(tracks, 24):
    print(row)`,tests:{'song(("x...", 3), ("xxxx", 1))':"'x...x...x...xxxx'","song()":"''",'len(song((rhythm(3, 8), 4), ("x" * 8, 2)))':"48"},keys:["def","song(*parts):","return",'"".join(',"chain.from_iterable(","repeat(p, times)","p * times","for p, times in parts",")"]}),e("Turn It On","Now you want to **hear** it. The app has a helper: `drums(tracks, n, tempo)` plays the rhythms, and `tempo` is the speed, for example 110. Write `studio(tracks, n, tempo)`: first print all lines of the band, and then call `drums`.",`def studio(tracks, n, tempo):
    for row in band(tracks, n):
        print(row)
    drums(tracks, n, tempo)`,"Press Listen under the output. Then change the rhythms and the speed. Known names are Kick, Snare, Hat, Clap, Tom and Bell, and `C4` or `F#4` are notes for a melody.","A loop over `band(tracks, n)` prints the lines. After the loop comes one more call.",{play:`studio({
    "Kick": song(("x...", 6), ("x.x.", 2)),
    "Snare": song(("....x...", 3), ("....xxxx", 1)),
    "Hat": "x.",
    "D4": rhythm(3, 8),
    "A4": song(("." * 8, 1), (rhythm(5, 8), 1)),
}, 32, 112)`,then:`studio({"Kick": "x...", "Snare": "....x...",
        "Hat": "x.x.x.xx", "Bell": rhythm(3, 8)}, 16, 110)`,out:`Kick  █···█···█···█···
Snare ····█·······█···
Hat   █·█·█·███·█·█·██
Bell  █··█··█·█··█··█·`,keys:["def","studio(tracks, n, tempo):","for row in","band(tracks, n):","print(row)","drums(tracks, n, tempo)"]})]),i=JSON.parse("{}");export{s as default,i as traces};
