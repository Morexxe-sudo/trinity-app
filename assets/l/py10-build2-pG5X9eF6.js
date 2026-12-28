import{F as t,G as e}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const a=`from math import cos, radians, sin
from PIL import Image, ImageDraw`,n=`class Count(Pen):
    n = 0
    def forward(self, length):
        self.n += 1
        super().forward(length)

`,i=t("py10-build2","The Picture Machine","tree","P10.0",a,[e("The Pen",'You build a pen that draws lines. Write the class `Pen(size)`. It has a white picture `self.im` (`size` × `size`), and it stands in the middle: `self.x`, `self.y`. `self.angle` is 90: that means **up**. `turn(d)` adds `d` to the angle. `forward(n)` draws a line and moves the pen. The colour is in `self.color` (first `"black"`).',`class Pen:
    def __init__(self, size):
        self.im = Image.new(
            "RGB", (size, size), "white")
        self.draw = ImageDraw.Draw(self.im)
        self.x = self.y = size / 2
        self.angle, self.color = 90, "black"

    def turn(self, d):
        self.angle += d

    def forward(self, n):
        x = self.x + n * cos(radians(self.angle))
        y = self.y - n * sin(radians(self.angle))
        self.draw.line((self.x, self.y, x, y),
                       self.color)
        self.x, self.y = x, y`,"`cos` says how far you go to the side, and `sin` how far you go up. In a picture, `y` grows **downwards**, so there is a minus sign.","The new place: `x + n * cos(radians(angle))` and `y - n * sin(radians(angle))`. Draw with `self.draw.line((x1, y1, x2, y2), color)`.",{then:`p = Pen(200)
p.forward(60)
a = round(p.x), round(p.y)
p.turn(-90)
p.forward(50)
b = round(p.x), round(p.y)
p.im.show()`,tests:{"a, b":"((100, 40), (150, 40))","p.im.getpixel((100, 70)), p.im.getpixel((10, 10))":"((0, 0, 0), (255, 255, 255))"},keys:["class","Pen:","def","__init__(self, size):","self.im",'Image.new("RGB", (size, size), "white")',"self.draw","ImageDraw.Draw(self.im)","self.x","self.y","size / 2","self.angle","self.color","turn(self, d):","+= d","forward(self, n):","n * cos(radians(self.angle))","n * sin(radians(self.angle))","self.draw.line(","(self.x, self.y, x, y)",")"]}),e("Shapes","Write `shape(pen, sides, length)`. It draws a closed shape: 3 sides are a triangle, 4 a square, 6 a hexagon. After each side, the pen turns by `360 / sides`.",`def shape(pen, sides, length):
    for _ in range(sides):
        pen.forward(length)
        pen.turn(360 / sides)`,"At the end, the pen has turned once completely. So it stands exactly where it began, and looks in the same direction.","A loop with `sides` rounds: one line, one turn.",{then:n+`p = Count(200)
shape(p, 6, 40)
shape(p, 3, 80)
p.im.show()`,tests:{"p.n":"9","round(p.x), round(p.y), round(p.angle) % 360":"(100, 100, 90)"},keys:["def","shape(pen, sides, length):","for _ in range(sides):","pen.forward(length)","pen.turn(360 / sides)"]}),e("A Flower of Shapes","Write `flower(pen, times, sides, length)`. It draws the same shape `times` times, and turns the pen by `360 / times` after each one. If `times` is 24, you get a pattern that looks difficult, but isn’t.",`def flower(pen, times, sides, length):
    for _ in range(times):
        shape(pen, sides, length)
        pen.turn(360 / times)`,"Three lines, and a pattern with 144 lines. Change the numbers at the bottom in the Playground later: 5 sides, 36 times …","It is the same idea as in `shape`. But now you call `shape` in the loop.",{then:n+`p = Count(300)
p.color = "royalblue"
flower(p, 24, 6, 55)
p.im.show()`,tests:{"p.n":"144","round(p.x), round(p.y)":"(150, 150)"},keys:["def","flower(pen, times, sides, length):","for _ in range(times):","shape(pen, sides, length)","pen.turn(360 / times)"]}),e("A Tree","A tree is a branch with two smaller trees at its end. Write `tree(pen, length)`. If `length` is **smaller than 5**, do nothing. Otherwise: draw the branch, turn 25 to the left, draw a tree with `length * 0.75`. Go back to the end of the branch, turn 25 to the right, and draw another one. At the end, the pen stands where it began.",`def tree(pen, length):
    if length < 5:
        return
    start = pen.x, pen.y, pen.angle
    pen.color = "green" if length < 14 else "brown"
    pen.forward(length)
    end = pen.x, pen.y, pen.angle
    for d in 25, -25:
        pen.turn(d)
        tree(pen, length * 0.75)
        pen.x, pen.y, pen.angle = end
    pen.x, pen.y, pen.angle = start`,"The function calls itself, and each call draws a smaller tree. This is recursion: 511 branches, but you have described only one. (Our tree also has brown and green branches. That is an extra.)","Save `pen.x, pen.y, pen.angle` in a tuple before you go away, and put them back later.",{then:n+`p = Count(300)
p.y = 290
tree(p, 65)
p.im.show()`,tests:{"p.n":"511","round(p.x), round(p.y), p.angle":"(150, 290, 90)"},keys:["def","tree(pen, length):","if","length < 5:","return","start","end","= pen.x, pen.y, pen.angle","pen.forward(length)","pen.turn(25)","pen.turn(-25)","tree(pen, length * 0.75)","pen.x, pen.y, pen.angle =","pen.color",'"green"','"brown"']}),e("A Snowflake","Write `edge(pen, length, depth)`. With the depth 0, it is one line. Otherwise, the line has a corner in the middle: four edges with a third of the length and `depth - 1`. Between them, the pen turns by 60, −120 and 60. Then write `snowflake(pen, length, depth)`: three edges, and after each one the pen turns by −120.",`def edge(pen, length, depth):
    if depth == 0:
        pen.forward(length)
        return
    for d in 60, -120, 60, 0:
        edge(pen, length / 3, depth - 1)
        pen.turn(d)

def snowflake(pen, length, depth):
    for _ in range(3):
        edge(pen, length, depth)
        pen.turn(-120)`,"With every level, there are four times as many lines: 3, 12, 48, 192, 768 … The outline gets longer and longer, but the snowflake never gets bigger than its circle.","A loop over the turns `60, -120, 60, 0`: first an edge, then a turn.",{then:n+`p = Count(300)
p.x, p.y, p.angle = 30, 80, 0
snowflake(p, 240, 4)
p.im.show()`,tests:{"p.n":"768","round(p.x), round(p.y)":"(30, 80)"},keys:["def","edge(pen, length, depth):","if depth == 0:","pen.forward(length)","return","for d in 60, -120, 60, 0:","edge(pen, length / 3, depth - 1)","pen.turn(d)","snowflake(pen, length, depth):","for _ in range(3):","edge(pen, length, depth)","pen.turn(-120)"]}),e("A Plant from Text","Now a plant grows from a text. Write `grow(text, rules, days)`: every day, each letter becomes what `rules` says, and other signs stay. Then write `draw(pen, text, length, angle)`: `F` is a line, `+` turns left by `angle`, `-` turns right, `[` remembers the place and the angle, and `]` goes back there.",`def grow(text, rules, days):
    for _ in range(days):
        text = "".join(rules.get(c, c) for c in text)
    return text

def draw(pen, text, length, angle):
    stack = []
    for c in text:
        if c == "F":
            pen.forward(length)
        elif c == "+":
            pen.turn(angle)
        elif c == "-":
            pen.turn(-angle)
        elif c == "[":
            stack.append((pen.x, pen.y, pen.angle))
        elif c == "]":
            pen.x, pen.y, pen.angle = stack.pop()`,"A biologist, Aristid Lindenmayer, invented this in 1968 to describe how plants grow. Films and games use it for whole forests. `[` and `]` are a stack: the last place that you saved is the first one that you go back to.","For `grow`: `rules.get(c, c)` gives the new text, or the sign itself. For `[` and `]`, use a list with `append` and `pop`.",{then:n+`R = {"X": "F+[[X]-X]-F[-FX]+X",
     "F": "FF"}
p = Count(300)
p.x, p.y, p.angle = 55, 295, 65
p.color = "seagreen"
draw(p, grow("X", R, 5), 2.9, 25)
p.im.show()`,tests:{'grow("F-X", {"F": "FF"}, 2)':"'FFFF-X'","p.n":"1488",'len(grow("X", R, 5))':"6263"},keys:["def","grow(text, rules, days):","for _ in range(days):","text",'"".join(',"rules.get(c, c)","for c in text",")","return text","draw(pen, text, length, angle):","stack","= []","for c in text:","if c ==","elif c ==",'"F":','"+":','"-":','"[":','"]":',"pen.forward(length)","pen.turn(angle)","pen.turn(-angle)","stack.append(","(pen.x, pen.y, pen.angle)","pen.x, pen.y, pen.angle = stack.pop()"]}),e("A Film","Write `film(path)`: a tree that grows. For the lengths 6, 12, 18 … up to 66, make a new `Pen(300)`, put it at the bottom (`pen.y = 290`), and draw a tree. Collect the pictures in a list `frames`. Save them as **one** GIF: `frames[0].save(path, save_all=True, append_images=frames[1:], duration=120, loop=0)`.",`def film(path):
    frames = []
    for length in range(6, 67, 6):
        pen = Pen(300)
        pen.y = 290
        tree(pen, length)
        frames.append(pen.im)
    frames[0].save(
        path, save_all=True,
        append_images=frames[1:],
        duration=120, loop=0)`,"A film is only a row of pictures. `duration` is the time for each one in milliseconds, and `loop=0` means: again and again. Your picture machine is finished. Play with it: other angles, other colours, other rules.","A loop over `range(6, 67, 6)`. Each round makes one picture (`pen.im`).",{play:`p = Pen(400)
p.color = "royalblue"
flower(p, 24, 6, 75)
p.im.show()

film("tree.gif")`,then:`film("tree.gif")
gif = Image.open("tree.gif")`,tests:{"gif.n_frames, gif.size":"(11, (300, 300))"},keys:["def","film(path):","frames","[]","for length in","range(6, 67, 6):","pen","Pen(300)","pen.y","= 290","tree(pen, length)",".append(","pen.im",")","frames[0].save(","path,","save_all=True,","append_images=frames[1:],","duration=120, loop=0"]})]),o=JSON.parse("{}");export{i as default,o as traces};
