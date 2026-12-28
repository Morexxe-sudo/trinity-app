import{F as e,G as t}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const i=e("py1-build4","The Painter","turtle","P1.5",`import turtle

t = turtle.Turtle()
t.pensize(3)
`,[t("A Square","`t` is a pen that you control with commands. `t.forward(100)` walks 100 steps and draws a line. `t.left(90)` turns the pen to the left by 90 degrees. Draw a square with sides of 100, and use a **loop**. At the end, the pen should be back at the start, and look to the right again.",`for side in range(4):
    t.forward(100)
    t.left(90)`,"Four times the same: walk, turn. After four turns of 90 degrees, the pen has turned 360 degrees, so it looks to the right again.","`for side in range(4):`, and inside the loop two commands.",{then:"from trinity import lines, filled  # for the check",tests:{"lines()":"4","t.pos()":"(0.00,0.00)","t.heading()":"0.0"},keys:["for side in","range(4):","t.forward(100)","t.left(90)"]}),t("Jump and Change the Colour",'Now a red triangle, next to the square. With `t.penup()`, the pen walks without drawing, and with `t.pendown()`, it draws again. Jump to the place `(150, 0)` with `t.goto(150, 0)`, without a line. Then set `t.color("tomato")`, and draw a triangle with sides of 100.',`t.penup()
t.goto(150, 0)
t.pendown()
t.color("tomato")
for side in range(3):
    t.forward(100)
    t.left(120)`,"For each closed shape, the turns together are 360 degrees: 4 × 90 for the square, 3 × 120 for the triangle.","How much must you turn at each corner? 360 divided by 3.",{then:"from trinity import lines, filled  # for the check",tests:{'lines("tomato")':"3","lines()":"7","t.pos()":"(150.00,0.00)","t.isdown()":"True"},keys:["t.penup()","t.pendown()","t.goto(150, 0)",'t.color("tomato")',"for side in","range(3):","t.forward(100)","t.left(120)","t.left(60)"]}),t("A Golden Star",'Jump to `(0, -60)`, again without a line. Draw a star with 5 lines of 100, and turn to the **right** by 144 degrees each time. The star is filled: set `t.color("orange", "gold")` (line and inside), call `t.begin_fill()` before the first line and `t.end_fill()` after the last one.',`t.penup()
t.goto(0, -60)
t.pendown()
t.color("orange", "gold")
t.begin_fill()
for point in range(5):
    t.forward(100)
    t.right(144)
t.end_fill()`,"5 × 144 is 720: for a star, the pen turns around twice. The middle can stay empty, because the star lies over itself there.","`begin_fill` and `end_fill` stand outside of the loop, one before it and one after it.",{then:"from trinity import lines, filled  # for the check",tests:{'lines("orange")':"5","filled()":"['gold']","t.pos()":"(0.00,-60.00)"},keys:["t.penup()","t.pendown()","t.goto(0, -60)",'t.color("orange", "gold")',"t.begin_fill()","t.end_fill()","for point in","range(5):","t.forward(100)","t.right(144)"]}),t("A Spiral","Jump to `(210, -100)`, without a line, and set the colour `violet`. Draw 40 lines. The first one is 2 long, the next one 4, then 6, and so on up to 80. After each line, turn to the left by 91 degrees.",`t.penup()
t.goto(210, -100)
t.pendown()
t.color("violet")
for n in range(2, 81, 2):
    t.forward(n)
    t.left(91)`,"With 90 degrees, it would be a spiral of squares. This one degree more turns it slowly, and it looks like a tunnel. Try 121, too.","The loop variable is the length: `range(2, 81, 2)` gives 2, 4, 6 … 80.",{then:"from trinity import lines, filled  # for the check",tests:{'lines("violet")':"40","round(t.heading())":"40","round(t.xcor()), round(t.ycor())":"(205, -156)"},keys:["t.penup()","t.pendown()","t.goto(210, -100)",'t.color("violet")',"for n in","range(2, 81, 2):","range(40):","t.forward(n)","t.left(91)"]}),t("A Flower of Squares","A loop inside a loop: jump to `(125, 195)`, without a line, and set the colour `light green`. Look to the right with `t.setheading(0)`. Draw **12** squares with sides of 60. After each square, turn to the left by 30 degrees.",`t.penup()
t.goto(125, 195)
t.pendown()
t.color("light green")
t.setheading(0)
for square in range(12):
    for side in range(4):
        t.forward(60)
        t.left(90)
    t.left(30)`,"The inner loop draws one square, and the outer loop repeats it 12 times and turns a little. That makes 48 lines from 5 lines of code.","The last command, `t.left(30)`, belongs to the outer loop: it is indented only once.",{then:"from trinity import lines, filled  # for the check",tests:{'lines("lightgreen")':"48","t.pos()":"(125.00,195.00)","t.heading()":"0.0"},keys:["t.penup()","t.pendown()","t.goto(125, 195)",'t.color("light green")',"t.setheading(0)","for square in range(12):","for side in range(4):","t.forward(60)","t.left(90)","t.left(30)"]}),t("A Night Sky",'The last step makes it your picture. `turtle.bgcolor("midnight blue")` changes the background. The first square is black, and on a dark background nobody sees it: set the colour `white` **before** it is drawn. At the end, hide the pen with `t.hideturtle()`.',`turtle.bgcolor("midnight blue")
t.color("white")
for side in range(4):
    t.forward(100)
    t.left(90)

t.penup()
t.goto(150, 0)
t.pendown()
t.color("tomato")
for side in range(3):
    t.forward(100)
    t.left(120)

t.penup()
t.goto(0, -60)
t.pendown()
t.color("orange", "gold")
t.begin_fill()
for point in range(5):
    t.forward(100)
    t.right(144)
t.end_fill()

t.penup()
t.goto(210, -100)
t.pendown()
t.color("violet")
for n in range(2, 81, 2):
    t.forward(n)
    t.left(91)

t.penup()
t.goto(125, 195)
t.pendown()
t.color("light green")
t.setheading(0)
for square in range(12):
    for side in range(4):
        t.forward(60)
        t.left(90)
    t.left(30)
t.hideturtle()`,"Every line gets the colour that is set at this moment. The program also runs on a computer: only add `turtle.done()` at the end, so that the window stays open. Now draw what you like.",'`t.color("white")` must stand above the first loop. The other shapes set their own colours.',{swap:`for side in range(4):
    t.forward(100)
    t.left(90)

t.penup()
t.goto(150, 0)
t.pendown()
t.color("tomato")
for side in range(3):
    t.forward(100)
    t.left(120)

t.penup()
t.goto(0, -60)
t.pendown()
t.color("orange", "gold")
t.begin_fill()
for point in range(5):
    t.forward(100)
    t.right(144)
t.end_fill()

t.penup()
t.goto(210, -100)
t.pendown()
t.color("violet")
for n in range(2, 81, 2):
    t.forward(n)
    t.left(91)

t.penup()
t.goto(125, 195)
t.pendown()
t.color("light green")
t.setheading(0)
for square in range(12):
    for side in range(4):
        t.forward(60)
        t.left(90)
    t.left(30)`,then:"from trinity import lines, filled  # for the check",tests:{"turtle.bgcolor()":"'midnight blue'",'lines("white"), lines("black")':"(4, 0)","t.isvisible()":"False","lines()":"100"},keys:['turtle.bgcolor("midnight blue")','t.color("white")',"t.hideturtle()"]})]),l=JSON.parse("{}");export{i as default,l as traces};
