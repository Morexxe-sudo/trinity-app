import{l as a,a as e,c as i,k as o,v as t,t as r,w as h,m as n,x as p,z as l,d as m}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const s=`from PIL import Image
size = (400, 300)
im = Image.new("RGB", size, "orange")
im.save("bike.png")`,g=a("py7-u5-l3-pictures","Change Pictures","Smaller, cut out, and 500 at once with Pillow.","P7.5",[e("","The bike shop has 500 photos, each one 6,000 pixels wide. The web page needs them 800 pixels wide. What is the best way?",["A loop: open, make smaller, save",["Open each photo in a drawing program","With one minute per photo, this takes more than eight hours."],["Put the big photos on the page","Then the page loads forever, and people on their phones leave."]],"The library for pictures is called ==Pillow==. In the program, you import it as `PIL`.","The same three steps, 500 times. What does this?",{art:"photo"}),i("py7.5-image","A picture is a grid of small coloured points, the ==pixels==. `size` gives you the width and the height, in this order.",o({type:"icon",name:"photo",size:"s"},t(s+`

im = Image.open("bike.png")
print(im.size)
print(im.getpixel((0, 0)))`,{out:`(400, 300)
(255, 165, 0)`,caption:"One pixel is three numbers: red, green and blue. Together, they are orange."})),"Width first, then height."),r("py7.5-image","A photo has 4,000 × 3,000 pixels. Each pixel needs 3 bytes. How many **megabytes** (millions of bytes) does it need in memory?","36","4,000 × 3,000 × 3 = 36,000,000 bytes. In the file, a JPG is much smaller, because it is compressed. But in memory, all pixels are there.","First count the pixels, then multiply by 3.",{suffix:"MB",art:"camera"}),e("py7.5-resize","The photo is 400 × 300. What does it look like after `im.resize((200, 200))`?",["The shape is wrong: everything looks too narrow",["Just smaller","Half of 400 is 200, but half of 300 is 150. So the shape changes."],["A part of it is missing","`resize` never cuts anything off. For this, there is `crop`."]],"`resize` does exactly what you say, even if the shape is wrong. Wheels become eggs.","Compare 400 : 300 with 200 : 200.",{art:"photo"}),i("py7.5-thumbnail","`thumbnail` is smarter: it keeps the shape, and you only say how big the picture may be **at most**. It changes the picture itself and returns nothing.",t(s.split(`
`).slice(0,3).join(`
`)+`
im.thumbnail((200, 200))
print(im.size)`,{out:"(200, 150)"}),"It fits into the box, with the right shape."),h("py7.5-thumbnail","This program should save a small picture. But it stops with an error. Which line is wrong?",`from PIL import Image
im = Image.new("RGB", (400, 300))
im = im.thumbnail((200, 200))
im.save("small.png")`,3,"im.thumbnail((200, 200))","`thumbnail` changes the picture and returns `None`, just like `list.sort()`. `resize` and `crop` are different: they return a **new** picture.","What does `thumbnail` return? The error message tells you what `im` is.",{err:"AttributeError: 'NoneType' object has no attribute 'save'"}),e("py7.5-crop","`crop` cuts out a rectangle: `(left, top, right, bottom)`. The point (0, 0) is at the **top** left. Which part do you get here?",["The right half",["The left half","It begins at 200, and that is the middle."],["The lower half","From top to bottom, it goes from 0 to 300: that is the whole height."]],"The four numbers are two corners, not a width and a height. The result is 200 pixels wide (400 − 200) and 300 pixels high.","Where does the rectangle begin on the left? And where does it end?",{v:t(`im = Image.open("bike.png")
# 400 x 300
part = im.crop((200, 0, 400, 300))`,{lang:"pyx"})}),n("py7.5-resize py7.5-thumbnail py7.5-crop","Which method do you need?",{"`thumbnail((800, 800))`":"All photos for the web page","`crop((0, 0, 90, 90))`":"Only the corner with the logo","`rotate(90, expand=True)`":"A photo that lies on its side","`resize((64, 64))`":"An icon with exactly this size"},"Without `expand=True`, `rotate` keeps the old size and cuts the corners off.","What must stay the same in each case?",{art:"scissors"}),e("py7.5-formats","Which file type fits a logo with a **transparent** background?",["PNG",["JPG","JPG doesn’t know transparency. Pillow even stops with an error."],["It makes no difference","Try it: a JPG always has a background colour."]],'JPG makes photos very small, but it loses some details. PNG keeps every pixel and can be transparent. If you want to save such a picture as JPG, first call `im.convert("RGB")`.',"Which of the two can save “no colour here”?",{art:"photo"}),p("py7.5-batch","Here is the program for all photos. The originals must stay as they are, so the small ones go into their own folder.",`out = Path("small")
out.mkdir(⟦exist_ok=True⟧)
for p in Path().glob("*.png"):
    im = Image.open(p)
    im.thumbnail((100, 100))
    im.save(⟦out / p.name⟧)
print(len(list(⟦out.iterdir()⟧)))`.split(`
`),["parents","p","Path()"],"If you save under the same name in the same folder, the big photo is gone for ever. With `exist_ok=True`, the program also works the second time.","Where should the small picture go? What if the folder is already there?",{given:`from pathlib import Path
from PIL import Image
for n in "abc":
    im = Image.new("RGB", (400, 300))
    im.save(f"{n}.png")`,out:"3"}),l("py7.5-thumbnail py7.5-crop","Write `square(im, side)`. It cuts out the largest square from the **middle** of the picture, and returns it with the size `side` × `side`.",`def square(im, side):
    w, h = im.size
    s = min(w, h)
    left, top = (w - s) // 2, (h - s) // 2
    im = im.crop((left, top, left + s, top + s))
    return im.resize((side, side))`,"Profile pictures in many apps are made exactly like this. Add `square(im, 200).show()` at the end and press Run: the app shows you the picture.","The square is as large as the shorter side. Cut off half of the rest on each end.",{given:`from PIL import Image
im = Image.new("RGB", (400, 200), "red")
im.paste("blue", (100, 0, 300, 200))`,then:`a = square(im, 50)
tall = im.rotate(90, expand=True)
b = square(tall, 80)`,tests:{"a.size, b.size":"((50, 50), (80, 80))","a.getpixel((2, 25)), a.getpixel((47, 25))":"((0, 0, 255), (0, 0, 255))","im.size":"(400, 200)"},keys:["def","square(im, side):","w, h","im.size","s","min(w, h)","left","top","(w - s) // 2","(h - s) // 2","im","im.crop(","(left, top, left + s, top + s)",")","return","im.resize(","(side, side)"]}),m(["`Image.open(p)`, change it, `im.save(new_name)`","`thumbnail` keeps the shape and changes the picture itself","`crop((left, top, right, bottom))` cuts out, and (0, 0) is at the top left","Never save over the original: use a folder of its own"],"The originals stay as they are.")]),f=JSON.parse("{}");export{g as default,f as traces};
