(function(){"use strict";const b="trinity-python",o=s=>postMessage(s),g=WebAssembly.Memory.prototype.grow;WebAssembly.Memory.prototype.grow=function(s){if(this.buffer.byteLength+s*65536>536870912)throw new RangeError("enough");return g.call(this,s)};const w=String.raw`
import sys, types, builtins, traceback, os, shutil, json, re, time, warnings, importlib, io
import _tri
_FILE, _ROOT, _LIMIT = '<you>', '/tmp/you', 20000
_clean, _path = dict(builtins.__dict__), list(sys.path)

_mono, _sleep, _CLOCKS = time.monotonic, time.sleep, {n: getattr(time, n) for n in ('time', 'monotonic', 'perf_counter')}

class _Ask(BaseException):
    """No typed line is left: the program stops here, and is played again with one line more when the learner has typed it."""

class _Keys:
    """The keyboard. typed: the lines so far; at: when each was typed (seconds after the start), so that a replay lives through the same hours:
    clocks go back to the first run, and a sleep before the last typed line takes no time."""
    def __init__(self, typed, at):
        self.typed, self.used, self.asked = typed, 0, False
        self.at = at if len(at) > len(typed) else [0] * (len(typed) + 1); self.t0 = _mono(); self.skew = -self.at[-1]
    def replaying(self): return self.used < len(self.typed)
    def next(self):
        line = self.typed[self.used]; self.used += 1; self.skew = self.at[self.used] - self.at[-1] - (_mono() - self.t0); return line
_keys = _Keys([], [])

def _sleep_now(s, /):
    if s < 0: raise ValueError('sleep length must be non-negative')
    if _keys.replaying(): _keys.skew += s
    else: _sleep(s)
def _input(prompt='', /):
    out = sys.stdout
    if not _keys.asked: out.write(str(prompt))
    if _keys.asked or not _keys.replaying():
        if not _keys.asked:
            _keys.asked = True
            for o in _deaf: o.flush(); o.deaf = True
            _tri.asks()
        sys.monitoring.set_events(4, sys.monitoring.events.LINE)  # a bare except would catch us and go on: from here on every line of the program stops it
        raise _Ask
    line = _keys.next()
    if isinstance(out, _Out): out.echo(line)
    else: out.write(line + '\n')
    return line
_deaf = []
def _wall(code, line):
    if code.co_filename == _FILE or code.co_filename.startswith(_ROOT): raise _Ask
sys.monitoring.use_tool_id(4, 'trinity'); sys.monitoring.register_callback(4, sys.monitoring.events.LINE, _wall)

class _In(io.TextIOBase):
    def readable(self): return True
    def readline(self, size=-1, /): return _input() + '\n'

class _Out(io.TextIOBase):
    """Collects print()s, sends them on in pieces (so an endless loop still shows its first lines) and stops listening when it gets silly."""
    def __init__(self, send=None): self.send, self.buf, self.n, self.cut, self.sent, self.t = send, [], 0, False, 0, _mono(); self.u, self.echoes, self.deaf = 0, [], False
    def writable(self): return True
    def write(self, s):
        if not isinstance(s, str): raise TypeError(f"write() argument must be str, not {type(s).__name__}")
        if self.deaf: return len(s)
        room = _LIMIT - self.n
        if room <= 0: self.cut = self.cut or bool(s); return len(s)
        if len(s) > room: self.cut = True
        self.buf.append(s[:room]); self.n += min(len(s), room); self.u += len(s[:room]) + sum(ord(c) > 0xffff for c in s[:room]) # u: as JavaScript counts
        if self.send: # the first pieces go at once: a silent endless loop may follow, and then nothing gets out any more
            now = _mono(); self.sent += 1
            if self.sent < 200 or self.cut or now - self.t > .1: self.t = now; self.flush()
        return len(s)
    def flush(self):
        if self.send and self.buf: self.send(''.join(self.buf)); self.buf.clear()
    def echo(self, line): # what somebody typed shows up in the output, like in a terminal; echoes: where
        a = self.u; self.write(line); self.echoes.append([a, self.u]); self.write('\n')
    def text(self): return ''.join(self.buf)

def _error(e, lo, hi, mine):
    """The last line of the traceback, and the line of the learner's own part it points at."""
    if isinstance(e, SyntaxError) and e.filename == _FILE:
        n = (e.lineno or 1) - lo
        said = re.sub(r'on line (\d+)', lambda m: f'on line {int(m[1]) - lo}' if int(m[1]) > lo else 'above', e.msg or 'invalid syntax')
        last = max((i for i, l in enumerate(mine, 1) if l.strip()), default=1)
        return {'err': f'{type(e).__name__}: {said}', 'errLine': min(n, last) if n > 0 else None, 'where': 'mine' if n > 0 else 'before'}
    line, where, tb = None, None, e.__traceback__
    while tb:
        if tb.tb_frame.f_code.co_filename == _FILE:
            n = tb.tb_lineno
            if lo < n <= hi: line, where = n - lo, 'mine'
            elif where != 'mine': where = 'before' if n <= lo else 'after'
        tb = tb.tb_next
    try: text = ''.join(traceback.TracebackException(type(e), e, e.__traceback__, limit=-3, lookup_lines=False).format_exception_only()).strip()
    except BaseException: text = type(e).__name__
    return {'err': text[:400], 'errLine': line, 'where': where}

def _same(v, got, want):
    if got == want: return True
    if '{' not in want: return False
    try: w = eval(want, {}); return type(v) is type(w) and v == w   # sets and dicts: the order they print in is nobody's fault
    except Exception: return False

def _run(job):
    global _keys
    job = json.loads(job); _keys = _Keys(job.get('typed') or [], job.get('at') or [])
    mine = job['src'].split('\n'); lo = len(job['before']); hi = lo + len(mine)
    text = '\n'.join([*job['before'], *mine, *job['after']]) + '\n'
    b = builtins.__dict__
    for k in [k for k in b if k not in _clean]: del b[k]
    b.update(_clean); b['input'] = _input
    os.chdir('/'); shutil.rmtree(_ROOT, ignore_errors=True); os.makedirs(_ROOT); os.chdir(_ROOT)
    sys.path[:] = [_ROOT, *_path]; importlib.invalidate_caches(); sys.setrecursionlimit(1000)
    main = types.ModuleType('__main__'); ns = main.__dict__; keep = sys.modules['__main__']; sys.modules['__main__'] = main
    out, log, res = _Out(_tri.out), _Out(_tri.log), {}
    old = sys.stdout, sys.stderr, sys.stdin; sys.stdout, sys.stderr, sys.stdin = out, log, _In(); _deaf[:] = [out, log]
    time.sleep = _sleep_now
    for n, f in _CLOCKS.items(): setattr(time, n, lambda f=f, k=_keys: f() + k.skew)
    if 'random' in text and job.get('seed') is not None: import random; random.seed(job['seed']) # the same luck in every replay of one run
    had = set(sys.modules)
    try:
        with warnings.catch_warnings():
            warnings.simplefilter('ignore')
            try: exec(compile(text, _FILE, 'exec', dont_inherit=True), ns)
            except SystemExit: pass
            except _Ask: pass
            except BaseException as e: res = _error(e, lo, hi, mine)
            sys.monitoring.set_events(4, 0); out.flush(); log.flush()
            if _keys.asked: res = {'asks': True} # whatever happened after that never happened
            used = most = _keys.used
            if not res:
                res['tests'] = []
                for t in job['tests']:
                    sys.stdout = said = _Out(); _deaf[:] = [said, log]; r = {'call': t['call'], 'want': t['is']}
                    _keys.used = used # every call finds the lines that the program itself left over
                    try:
                        v = eval(compile(t['call'], '<test>', 'eval', dont_inherit=True), ns); got = repr(v)
                        r |= {'got': got[:300], 'ok': _same(v, got, t['is'])}
                    except BaseException as e: r |= {'got': '', 'ok': False, **({} if _keys.asked else _error(e, lo, hi, mine))}
                    sys.monitoring.set_events(4, 0); most = max(most, _keys.used)
                    r['said'] = said.text(); r['echo'] = said.echoes; res['tests'].append(r)
                    if _keys.asked: r |= {'got': '', 'ok': False}; res['asks'] = r['asks'] = True; break
            res['used'], res['echo'] = most, out.echoes
    finally:
        sys.monitoring.set_events(4, 0); sys.stdout, sys.stderr, sys.stdin = old; time.sleep = _sleep
        for n, f in _CLOCKS.items(): setattr(time, n, f)
        sys.modules['__main__'] = keep
        for k in set(sys.modules) - had:
            if (getattr(sys.modules[k], '__file__', None) or '').startswith(_ROOT): del sys.modules[k]   # modules the program wrote itself
        ns.clear()
    res['cut'] = out.cut
    return json.dumps(res)
_run
`;let u=null,_=0;async function k(s,r){const t=typeof caches>"u"?null:await caches.open(b).catch(()=>null),i=(e,n)=>n*(e.endsWith(".zip")?1:e.endsWith(".wasm")?.37:.21),a=Object.entries(r).reduce((e,[n,f])=>e+i(n,f),0);let l=0,m=-1;const y=e=>{l+=e;const n=Math.min(100,Math.floor(l/a*100));n!==m&&o({pct:m=n})};await Promise.all(Object.entries(r).map(async([e,n])=>{const f=s+e;if(await(t==null?void 0:t.match(f))){y(i(e,n));return}const d=await fetch(f);if(!d.ok||!d.body)throw new Error(`${e}: ${d.status}`);const h=[],x=d.body.getReader();let c=0;for(;;){const{done:v,value:p}=await x.read();if(v)break;h.push(p),c+=p.length,y(i(e,p.length))}if(c!==n)throw new Error(`${e}: ${c} of ${n} bytes`);await(t==null?void 0:t.put(f,new Response(new Blob(h),{headers:{"Content-Type":d.headers.get("Content-Type")??"application/octet-stream"}})).catch(()=>{}))}));for(const e of await(t==null?void 0:t.keys())??[])e.url.startsWith(s)||t.delete(e)}onmessage=async({data:s})=>{if(s.load){try{await k(s.load.base,s.load.sizes),o({starting:!0});const{loadPyodide:i}=await import(s.load.base+"pyodide.mjs"),a=await i({indexURL:s.load.base});a.registerJsModule("_tri",{out:l=>o({out:l,id:_}),log:l=>o({log:l,id:_}),asks:()=>o({asks:!0,id:_})}),u=a.runPython(w,{globals:a.toPy({__name__:"bench"})}),u(JSON.stringify({before:[],src:`x = [n for n in range(3)]
print(f"{x}")`,after:[],tests:[{call:"nope",is:""}]})),o({ready:!0})}catch(i){o({fail:String(i)})}return}const{id:r,...t}=s.run;_=r;try{o({done:JSON.parse(u(JSON.stringify(t))),id:r})}catch(i){o({dead:String(i),id:r})}}})();
