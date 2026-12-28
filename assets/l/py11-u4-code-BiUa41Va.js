import{J as o,K as e,M as n}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const t=`class Node:
    def __init__(self, value,
                 left=None, right=None):
        self.value = value
        self.left, self.right = left, right`,i=o("py11-u4-code","Trees","P11.4",[e("Sum of a Tree","tree",1,"Write `total(node)`: the sum of all values in a binary tree. An empty tree (`None`) has the sum 0.",`def total(node):
    if node is None:
        return 0
    return (node.value + total(node.left)
            + total(node.right))`,"Me, plus the left side, plus the right side.","What is the answer for `None`? Otherwise, ask both children.",{given:t,tests:{"total(Node(5, Node(3), Node(8, Node(6))))":"22","total(None)":"0"}}),e("How Deep?","layers",1,"Write `height(node)`: how many levels does the tree have? An empty tree has 0.",`def height(node):
    if node is None:
        return 0
    return 1 + max(height(node.left),
                   height(node.right))`,"The higher side decides, and you are one level above it.","The larger one of the two answers, plus 1.",{given:t,tests:{"height(Node(5, Node(3), Node(8, Node(6))))":"3","height(None)":"0","height(Node(1))":"1"}}),e("In a Range","shelf",2,"Write `between(node, a, b)`: a sorted list of all values from `a` to `b` in a **search tree**. Don’t visit sides that can’t contain anything.",`def between(node, a, b):
    if node is None:
        return []
    out = []
    if node.value > a:
        out += between(node.left, a, b)
    if a <= node.value <= b:
        out.append(node.value)
    if node.value < b:
        out += between(node.right, a, b)
    return out`,"Databases do this for `WHERE price BETWEEN 10 AND 20`, if there is an index.","Left, me, right. If the value is at most `a`, there is nothing useful on the left.",{given:t,then:`t = Node(50, Node(30, Node(20), Node(40)),
         Node(70, Node(60), Node(80)))`,tests:{"between(t, 35, 65)":"[40, 50, 60]","between(t, 0, 10)":"[]","between(t, 20, 30)":"[20, 30]"}}),e("The k Largest","ladder",2,"Write `top(stream, k)`: the `k` largest values, the largest one first. `stream` can be endless in length, so never keep more than `k + 1` values. Use a heap.",`def top(stream, k):
    h = []
    for x in stream:
        heapq.heappush(h, x)
        if len(h) > k:
            heapq.heappop(h)
    return sorted(h, reverse=True)`,"The smallest one of the best is on top of the heap, so it is easy to throw out.","In with the new one. If there are too many, the smallest one goes out.",{given:"import heapq",tests:{"top([4, 9, 1, 7, 8, 2], 3)":"[9, 8, 7]","top([5], 3)":"[5]","top((n * 7919 % 100003 for n in range(100000)), 2)":"[100002, 100001]"}}),n("The Forgotten Side",2,"`count(node)` should count all nodes. For some trees, the number is too small. Repair it.",`def count(node):
    if node.left is None:
        return 1
    return 1 + count(node.left) + count(node.right)`,`def count(node):
    if node is None:
        return 0
    return 1 + count(node.left) + count(node.right)`,"The safest smallest case is `None`, and not a leaf. Then you never have to ask which side is missing.","What happens with a node that has only a **right** child?",{given:t,tests:{"count(Node(1, None, Node(2, None, Node(3))))":"3","count(Node(1, Node(2)))":"2","count(None)":"0"}}),e("Is It a Search Tree?","magnifier",3,"Write `valid(node)`: `True` if the tree follows the rule: **everything** on the left is smaller, everything on the right is larger. It isn’t enough to look at the two children.",`def valid(node, lo=None, hi=None):
    if node is None:
        return True
    if lo is not None and node.value <= lo:
        return False
    if hi is not None and node.value >= hi:
        return False
    return (valid(node.left, lo, node.value)
            and valid(node.right, node.value, hi))`,"Each node gets two limits from above. On the way to the left, the upper limit gets smaller, and on the way to the right, the lower one gets larger.","Give each call two limits: the smallest and the largest allowed value. Another way: walk “left, me, right”, and check whether the values are sorted.",{given:t,tests:{"valid(Node(5, Node(3), Node(8)))":"True","valid(Node(5, Node(3, None, Node(6)), Node(8)))":"False","valid(None)":"True","valid(Node(5, Node(5)))":"False"}})]),s=JSON.parse('{"1a8sq9x78":{"steps":[{"l":0,"f":[{"n":"main","v":[["Node",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Node"}}},{"l":5,"f":[{"n":"main","v":[["Node",{"r":"1"}],["count",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"count"}}}],"out":""},"1p2mtglcn":{"steps":[{"l":0,"f":[{"n":"main","v":[["Node",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Node"}}},{"l":5,"f":[{"n":"main","v":[["Node",{"r":"1"}],["valid",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"valid"}}}],"out":""},"1p8pjs17y":{"steps":[{"l":0,"f":[{"n":"main","v":[["Node",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Node"}}},{"l":5,"f":[{"n":"main","v":[["Node",{"r":"1"}],["height",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"height"}}}],"out":""},"44ii637v":{"steps":[{"l":0,"f":[{"n":"main","v":[["Node",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Node"}}},{"l":5,"f":[{"n":"main","v":[["Node",{"r":"1"}],["total",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"total"}}}],"out":""},"iyxfi8ea":{"steps":[{"l":0,"f":[{"n":"main","v":[["Node",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Node"}}},{"l":5,"f":[{"n":"main","v":[["Node",{"r":"1"}],["between",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"between"}}},{"l":1,"f":[{"n":"main","v":[["Node",{"r":"1"}],["between",{"r":"2"}]],"l":16},{"n":"Node.__init__","v":[["self",{"r":"3"}],["value","20"],["left","None"],["right","None"]]}],"o":0,"e":"call","h":{"3":{"t":"Node","k":[]}}},{"l":3,"o":0,"h":{"3":{"t":"Node","k":[["value","20"]]}}},{"l":4,"o":0,"e":"return","h":{"3":{"t":"Node","k":[["value","20"],["left","None"],["right","None"]]}}},{"l":1,"f":[0,{"n":"Node.__init__","v":[["self",{"r":"4"}],["value","40"],["left","None"],["right","None"]]}],"o":0,"e":"call","h":{"4":{"t":"Node","k":[]}}},{"l":3,"o":0,"h":{"4":{"t":"Node","k":[["value","40"]]}}},{"l":4,"o":0,"e":"return","h":{"4":{"t":"Node","k":[["value","40"],["left","None"],["right","None"]]}}},{"l":1,"f":[0,{"n":"Node.__init__","v":[["self",{"r":"5"}],["value","30"],["left",{"r":"3"}],["right",{"r":"4"}]]}],"o":0,"e":"call","h":{"5":{"t":"Node","k":[]}}},{"l":3,"o":0,"h":{"5":{"t":"Node","k":[["value","30"]]}}},{"l":4,"o":0,"e":"return","h":{"5":{"t":"Node","k":[["value","30"],["left",{"r":"3"}],["right",{"r":"4"}]]}}},{"l":1,"f":[0,{"n":"Node.__init__","v":[["self",{"r":"6"}],["value","60"],["left","None"],["right","None"]]}],"o":0,"e":"call","h":{"6":{"t":"Node","k":[]}}},{"l":3,"o":0,"h":{"6":{"t":"Node","k":[["value","60"]]}}},{"l":4,"o":0,"e":"return","h":{"6":{"t":"Node","k":[["value","60"],["left","None"],["right","None"]]}}},{"l":1,"f":[0,{"n":"Node.__init__","v":[["self",{"r":"7"}],["value","80"],["left","None"],["right","None"]]}],"o":0,"e":"call","h":{"7":{"t":"Node","k":[]}}},{"l":3,"o":0,"h":{"7":{"t":"Node","k":[["value","80"]]}}},{"l":4,"o":0,"e":"return","h":{"7":{"t":"Node","k":[["value","80"],["left","None"],["right","None"]]}}},{"l":1,"f":[0,{"n":"Node.__init__","v":[["self",{"r":"8"}],["value","70"],["left",{"r":"6"}],["right",{"r":"7"}]]}],"o":0,"e":"call","h":{"8":{"t":"Node","k":[]}}},{"l":3,"o":0,"h":{"8":{"t":"Node","k":[["value","70"]]}}},{"l":4,"o":0,"e":"return","h":{"8":{"t":"Node","k":[["value","70"],["left",{"r":"6"}],["right",{"r":"7"}]]}}},{"l":1,"f":[0,{"n":"Node.__init__","v":[["self",{"r":"9"}],["value","50"],["left",{"r":"5"}],["right",{"r":"8"}]]}],"o":0,"e":"call","h":{"9":{"t":"Node","k":[]}}},{"l":3,"o":0,"h":{"9":{"t":"Node","k":[["value","50"]]}}},{"l":4,"o":0,"e":"return","h":{"9":{"t":"Node","k":[["value","50"],["left",{"r":"5"}],["right",{"r":"8"}]]}}},{"l":16,"f":[{"n":"main","v":[["Node",{"r":"1"}],["between",{"r":"2"}],["t",{"r":"9"}]]}],"o":0}],"out":""},"xxoh2u50":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["top",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"top"}}}],"out":""}}');export{i as default,s as traces};
