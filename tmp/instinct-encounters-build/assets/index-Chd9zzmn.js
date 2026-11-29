(function () {
  const e = document.createElement("link").relList;
  if (e && e.supports && e.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) i(s);
  new MutationObserver((s) => {
    for (const r of s)
      if (r.type === "childList")
        for (const a of r.addedNodes) a.tagName === "LINK" && a.rel === "modulepreload" && i(a);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(s) {
    const r = {};
    return (
      s.integrity && (r.integrity = s.integrity),
      s.referrerPolicy && (r.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (r.credentials = "include")
        : s.crossOrigin === "anonymous"
          ? (r.credentials = "omit")
          : (r.credentials = "same-origin"),
      r
    );
  }
  function i(s) {
    if (s.ep) return;
    s.ep = !0;
    const r = t(s);
    fetch(s.href, r);
  }
})();
/**
 * @vue/shared v3.5.46
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ function Xl(n) {
  const e = Object.create(null);
  for (const t of n.split(",")) e[t] = 1;
  return (t) => t in e;
}
const Tt = {},
  rs = [],
  Qn = () => {},
  Mh = () => !1,
  Ga = (n) => n.charCodeAt(0) === 111 && n.charCodeAt(1) === 110 && (n.charCodeAt(2) > 122 || n.charCodeAt(2) < 97),
  ka = (n) => n.startsWith("onUpdate:"),
  Bt = Object.assign,
  ql = (n, e) => {
    const t = n.indexOf(e);
    t > -1 && n.splice(t, 1);
  },
  Ud = Object.prototype.hasOwnProperty,
  pt = (n, e) => Ud.call(n, e),
  je = Array.isArray,
  zi = (n) => Vs(n) === "[object Map]",
  Ta = (n) => Vs(n) === "[object Set]",
  Nc = (n) => Vs(n) === "[object Date]",
  it = (n) => typeof n == "function",
  It = (n) => typeof n == "string",
  ti = (n) => typeof n == "symbol",
  Et = (n) => n !== null && typeof n == "object",
  Sh = (n) => (Et(n) || it(n)) && it(n.then) && it(n.catch),
  yh = Object.prototype.toString,
  Vs = (n) => yh.call(n),
  Fd = (n) => Vs(n).slice(8, -1),
  Eh = (n) => Vs(n) === "[object Object]",
  Yl = (n) => It(n) && n !== "NaN" && n[0] !== "-" && "" + parseInt(n, 10) === n,
  or = Xl(
    ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted",
  ),
  Od = 1e4,
  Va = (n) => {
    let e = Object.create(null),
      t = 0;
    return (i) => {
      const s = e[i];
      return s !== void 0 ? s : (++t > Od && ((e = Object.create(null)), (t = 1)), (e[i] = n(i)));
    };
  },
  Bd = /-\w/g,
  On = Va((n) => n.replace(Bd, (e) => e.slice(1).toUpperCase())),
  zd = /\B([A-Z])/g,
  qi = Va((n) => n.replace(zd, "-$1").toLowerCase()),
  bh = Va((n) => n.charAt(0).toUpperCase() + n.slice(1)),
  no = Va((n) => (n ? `on${bh(n)}` : "")),
  $n = (n, e) => !Object.is(n, e),
  da = (n, ...e) => {
    for (let t = 0; t < n.length; t++) n[t](...e);
  },
  Th = (n, e, t, i = !1) => {
    Object.defineProperty(n, e, { configurable: !0, enumerable: !1, writable: i, value: t });
  },
  $l = (n) => {
    const e = parseFloat(n);
    return isNaN(e) ? n : e;
  };
let Uc;
const Wa = () =>
  Uc ||
  (Uc =
    typeof globalThis < "u"
      ? globalThis
      : typeof self < "u"
        ? self
        : typeof window < "u"
          ? window
          : typeof global < "u"
            ? global
            : {});
function Mn(n) {
  if (je(n)) {
    const e = {};
    for (let t = 0; t < n.length; t++) {
      const i = n[t],
        s = It(i) ? Vd(i) : Mn(i);
      if (s) for (const r in s) e[r] = s[r];
    }
    return e;
  } else if (It(n) || Et(n)) return n;
}
const Hd = /;(?![^(]*\))/g,
  Gd = /:([^]+)/,
  kd = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Vd(n) {
  const e = {};
  return (
    n
      .replace(kd, (t) => (t.startsWith("/*") ? "" : t))
      .split(Hd)
      .forEach((t) => {
        if (t) {
          const i = t.split(Gd);
          i.length > 1 && (e[i[0].trim()] = i[1].trim());
        }
      }),
    e
  );
}
function In(n) {
  let e = "";
  if (It(n)) e = n;
  else if (je(n))
    for (let t = 0; t < n.length; t++) {
      const i = In(n[t]);
      i && (e += i + " ");
    }
  else if (Et(n)) for (const t in n) n[t] && (e += t + " ");
  return e.trim();
}
const Wd =
    "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",
  Xd = Xl(Wd);
function Ah(n) {
  return !!n || n === "";
}
function qd(n, e, t) {
  if (n.length !== e.length) return !1;
  let i = !0;
  for (let s = 0; i && s < n.length; s++) i = Xa(n[s], e[s], t);
  return i;
}
function Fc(n, e, t) {
  if (n.size !== e.size) return !1;
  const i = Array.from(e),
    s = new Uint8Array(i.length);
  for (const r of n) {
    let a = -1;
    for (let o = 0; o < i.length; o++)
      if (!s[o] && Xa(r, i[o], t)) {
        a = o;
        break;
      }
    if (a < 0) return !1;
    s[a] = 1;
  }
  return !0;
}
function Yd(n, e, t) {
  let i = zi(n),
    s = zi(e);
  if (i || s || ((i = Ta(n)), (s = Ta(e)), i || s)) return i && s ? Fc(n, e, t) : !1;
  const r = Object.keys(n).length,
    a = Object.keys(e).length;
  if (r !== a) return !1;
  for (const o in n) {
    const l = pt(n, o),
      c = pt(e, o);
    if ((l && !c) || (!l && c) || !Xa(n[o], e[o], t)) return !1;
  }
  return Bc(n) === Bc(e);
}
function Oc(n, e, t, i) {
  t || (t = [new Map(), new Map()]);
  const [s, r] = t;
  if (s.has(n) || r.has(e)) return s.get(n) === e && r.get(e) === n;
  (s.set(n, e), r.set(e, n));
  const a = i(n, e, t);
  return (s.delete(n), r.delete(e), a);
}
function Xa(n, e, t) {
  if (n === e) return !0;
  let i = Nc(n),
    s = Nc(e);
  return i || s
    ? i && s
      ? n.getTime() === e.getTime()
      : !1
    : ((i = ti(n)),
      (s = ti(e)),
      i || s
        ? n === e
        : ((i = je(n)),
          (s = je(e)),
          i || s
            ? i && s
              ? Oc(n, e, t, qd)
              : !1
            : ((i = Et(n)), (s = Et(e)), i || s ? (!i || !s ? !1 : Oc(n, e, t, Yd)) : String(n) === String(e))));
}
function Bc(n) {
  return Object.getPrototypeOf(n) === null &&
    n[Symbol.toPrimitive] == null &&
    typeof n.toString != "function" &&
    typeof n.valueOf != "function"
    ? Vs(n)
    : String(n);
}
const wh = (n) => !!(n && n.__v_isRef === !0),
  ht = (n) =>
    It(n)
      ? n
      : n == null
        ? ""
        : je(n) || (Et(n) && (n.toString === yh || !it(n.toString)))
          ? wh(n)
            ? ht(n.value)
            : JSON.stringify(n, Rh, 2)
          : String(n),
  Rh = (n, e) =>
    wh(e)
      ? Rh(n, e.value)
      : zi(e)
        ? { [`Map(${e.size})`]: [...e.entries()].reduce((t, [i, s], r) => ((t[io(i, r) + " =>"] = s), t), {}) }
        : Ta(e)
          ? { [`Set(${e.size})`]: [...e.values()].map((t) => io(t)) }
          : ti(e)
            ? io(e)
            : Et(e) && !je(e) && !Eh(e)
              ? String(e)
              : e,
  io = (n, e = "") => {
    var t;
    return ti(n) ? `Symbol(${(t = n.description) != null ? t : e})` : n;
  };
/**
 * @vue/reactivity v3.5.46
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ let Wt;
class $d {
  constructor(e = !1) {
    ((this.detached = e),
      (this._active = !0),
      (this._on = 0),
      (this.effects = []),
      (this.cleanups = []),
      (this._isPaused = !1),
      (this._warnOnRun = !0),
      (this.__v_skip = !0),
      !e &&
        Wt &&
        (Wt.active
          ? ((this.parent = Wt), (this.index = (Wt.scopes || (Wt.scopes = [])).push(this) - 1))
          : ((this._active = !1), (this._warnOnRun = !1))));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let e, t;
      if (this.scopes) {
        const i = this.scopes.slice();
        for (e = 0, t = i.length; e < t; e++) i[e].pause();
      }
      for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
    }
  }
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let e, t;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (e = 0, t = s.length; e < t; e++) s[e].resume();
      }
      const i = this.effects.slice();
      for (e = 0, t = i.length; e < t; e++) i[e].resume();
    }
  }
  run(e) {
    if (this._active) {
      const t = Wt;
      try {
        return ((Wt = this), e());
      } finally {
        Wt = t;
      }
    }
  }
  on() {
    ++this._on === 1 && ((this.prevScope = Wt), (Wt = this));
  }
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Wt === this) Wt = this.prevScope;
      else {
        let e = Wt;
        for (; e; ) {
          if (e.prevScope === this) {
            e.prevScope = this.prevScope;
            break;
          }
          e = e.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(e) {
    if (this._active) {
      this._active = !1;
      let t, i;
      for (t = 0, i = this.effects.length; t < i; t++) this.effects[t].stop();
      for (this.effects.length = 0, t = 0, i = this.cleanups.length; t < i; t++) this.cleanups[t]();
      if (((this.cleanups.length = 0), this.scopes)) {
        const s = this.scopes.slice();
        for (t = 0, i = s.length; t < i; t++) s[t].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !e) {
        const s = this.parent.scopes.pop();
        s && s !== this && ((this.parent.scopes[this.index] = s), (s.index = this.index));
      }
      this.parent = void 0;
    }
  }
}
function Kd() {
  return Wt;
}
let wt;
const so = new WeakSet();
class Ch {
  constructor(e) {
    ((this.fn = e),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 5),
      (this.next = void 0),
      (this.cleanup = void 0),
      (this.scheduler = void 0),
      Wt && (Wt.active ? Wt.effects.push(this) : (this.flags &= -2)));
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && ((this.flags &= -65), so.has(this) && (so.delete(this), this.trigger()));
  }
  notify() {
    (this.flags & 2 && !(this.flags & 32)) || this.flags & 8 || Lh(this);
  }
  run() {
    if (!(this.flags & 1)) return this.fn();
    ((this.flags |= 2), zc(this), Dh(this));
    const e = wt,
      t = Bn;
    ((wt = this), (Bn = !0));
    try {
      return this.fn();
    } finally {
      (Ih(this), (wt = e), (Bn = t), (this.flags &= -3));
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let e = this.deps; e; e = e.nextDep) Jl(e);
      ((this.deps = this.depsTail = void 0), zc(this), this.onStop && this.onStop(), (this.flags &= -2));
    }
  }
  trigger() {
    this.flags & 64 ? so.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  runIfDirty() {
    qo(this) && this.run();
  }
  get dirty() {
    return qo(this);
  }
}
let Ph = 0,
  lr,
  cr;
function Lh(n, e = !1) {
  if (((n.flags |= 8), e)) {
    ((n.next = cr), (cr = n));
    return;
  }
  ((n.next = lr), (lr = n));
}
function Kl() {
  Ph++;
}
function Zl() {
  if (--Ph > 0) return;
  if (cr) {
    let e = cr;
    for (cr = void 0; e; ) {
      const t = e.next;
      ((e.next = void 0), (e.flags &= -9), (e = t));
    }
  }
  let n;
  for (; lr; ) {
    let e = lr;
    for (lr = void 0; e; ) {
      const t = e.next;
      if (((e.next = void 0), (e.flags &= -9), e.flags & 1))
        try {
          e.trigger();
        } catch (i) {
          n || (n = i);
        }
      e = t;
    }
  }
  if (n) throw n;
}
function Dh(n) {
  for (let e = n.deps; e; e = e.nextDep)
    ((e.version = -1), (e.prevActiveLink = e.dep.activeLink), (e.dep.activeLink = e));
}
function Ih(n) {
  let e,
    t = n.depsTail,
    i = t;
  for (; i; ) {
    const s = i.prevDep;
    (i.version === -1 ? (i === t && (t = s), Jl(i), Zd(i)) : (e = i),
      (i.dep.activeLink = i.prevActiveLink),
      (i.prevActiveLink = void 0),
      (i = s));
  }
  ((n.deps = e), (n.depsTail = t));
}
function qo(n) {
  for (let e = n.deps; e; e = e.nextDep)
    if (e.dep.version !== e.version || (e.dep.computed && (Nh(e.dep.computed) || e.dep.version !== e.version)))
      return !0;
  return !!n._dirty;
}
function Nh(n) {
  if (
    (n.flags & 4 && !(n.flags & 16)) ||
    ((n.flags &= -17), n.globalVersion === vr) ||
    ((n.globalVersion = vr), !n.isSSR && n.flags & 128 && ((!n.deps && !n._dirty) || !qo(n)))
  )
    return;
  n.flags |= 2;
  const e = n.dep,
    t = wt,
    i = Bn;
  ((wt = n), (Bn = !0));
  try {
    Dh(n);
    const s = n.fn(n._value);
    (e.version === 0 || $n(s, n._value)) && ((n.flags |= 128), (n._value = s), e.version++);
  } catch (s) {
    throw (e.version++, s);
  } finally {
    ((wt = t), (Bn = i), Ih(n), (n.flags &= -3));
  }
}
function Jl(n, e = !1) {
  const { dep: t, prevSub: i, nextSub: s } = n;
  if (
    (i && ((i.nextSub = s), (n.prevSub = void 0)),
    s && ((s.prevSub = i), (n.nextSub = void 0)),
    t.subs === n && ((t.subs = i), !i && t.computed))
  ) {
    t.computed.flags &= -5;
    for (let r = t.computed.deps; r; r = r.nextDep) Jl(r, !0);
  }
  !e && !--t.sc && t.map && t.map.delete(t.key);
}
function Zd(n) {
  const { prevDep: e, nextDep: t } = n;
  (e && ((e.nextDep = t), (n.prevDep = void 0)), t && ((t.prevDep = e), (n.nextDep = void 0)));
}
let Bn = !0;
const Uh = [];
function ni() {
  (Uh.push(Bn), (Bn = !1));
}
function ii() {
  const n = Uh.pop();
  Bn = n === void 0 ? !0 : n;
}
function zc(n) {
  const { cleanup: e } = n;
  if (((n.cleanup = void 0), e)) {
    const t = wt;
    wt = void 0;
    try {
      e();
    } finally {
      wt = t;
    }
  }
}
let vr = 0;
class Jd {
  constructor(e, t) {
    ((this.sub = e),
      (this.dep = t),
      (this.version = t.version),
      (this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0));
  }
}
class Ql {
  constructor(e) {
    ((this.computed = e),
      (this.version = 0),
      (this.activeLink = void 0),
      (this.subs = void 0),
      (this.map = void 0),
      (this.key = void 0),
      (this.sc = 0),
      (this.__v_skip = !0));
  }
  track(e) {
    if (!wt || !Bn || wt === this.computed) return;
    let t = this.activeLink;
    if (t === void 0 || t.sub !== wt)
      ((t = this.activeLink = new Jd(wt, this)),
        wt.deps
          ? ((t.prevDep = wt.depsTail), (wt.depsTail.nextDep = t), (wt.depsTail = t))
          : (wt.deps = wt.depsTail = t),
        Fh(t));
    else if (t.version === -1 && ((t.version = this.version), t.nextDep)) {
      const i = t.nextDep;
      ((i.prevDep = t.prevDep),
        t.prevDep && (t.prevDep.nextDep = i),
        (t.prevDep = wt.depsTail),
        (t.nextDep = void 0),
        (wt.depsTail.nextDep = t),
        (wt.depsTail = t),
        wt.deps === t && (wt.deps = i));
    }
    return t;
  }
  trigger(e) {
    (this.version++, vr++, this.notify(e));
  }
  notify(e) {
    Kl();
    try {
      for (let t = this.subs; t; t = t.prevSub) t.sub.notify() && t.sub.dep.notify();
    } finally {
      Zl();
    }
  }
}
function Fh(n) {
  if ((n.dep.sc++, n.sub.flags & 4)) {
    const e = n.dep.computed;
    if (e && !n.dep.subs) {
      e.flags |= 20;
      for (let i = e.deps; i; i = i.nextDep) Fh(i);
    }
    const t = n.dep.subs;
    (t !== n && ((n.prevSub = t), t && (t.nextSub = n)), (n.dep.subs = n));
  }
}
const Yo = new WeakMap(),
  os = Symbol(""),
  $o = Symbol(""),
  xr = Symbol("");
function Jt(n, e, t) {
  if (Bn && wt) {
    let i = Yo.get(n);
    i || Yo.set(n, (i = new Map()));
    let s = i.get(t);
    (s || (i.set(t, (s = new Ql())), (s.map = i), (s.key = t)), s.track());
  }
}
function Mi(n, e, t, i, s, r) {
  const a = Yo.get(n);
  if (!a) {
    vr++;
    return;
  }
  const o = (l) => {
    l && l.trigger();
  };
  if ((Kl(), e === "clear")) a.forEach(o);
  else {
    const l = je(n),
      c = l && Yl(t);
    if (l && t === "length") {
      const u = Number(i);
      a.forEach((f, h) => {
        (h === "length" || h === xr || (!ti(h) && h >= u)) && o(f);
      });
    } else
      switch (((t !== void 0 || a.has(void 0)) && o(a.get(t)), c && o(a.get(xr)), e)) {
        case "add":
          l ? c && o(a.get("length")) : (o(a.get(os)), zi(n) && o(a.get($o)));
          break;
        case "delete":
          l || (o(a.get(os)), zi(n) && o(a.get($o)));
          break;
        case "set":
          zi(n) && o(a.get(os));
          break;
      }
  }
  Zl();
}
function ms(n) {
  const e = vt(n);
  return e === n || (Jt(e, "iterate", xr), En(n))
    ? e
    : si(n)
      ? Hi(n)
        ? e.map((t) => ki(bn(t)))
        : e.map(ki)
      : e.map(bn);
}
function qa(n) {
  return (Jt((n = vt(n)), "iterate", xr), n);
}
function Wn(n, e) {
  return si(n) ? ki(Hi(n) ? bn(e) : e) : bn(e);
}
const Qd = {
  __proto__: null,
  [Symbol.iterator]() {
    return ro(this, Symbol.iterator, (n) => Wn(this, n));
  },
  concat(...n) {
    return ms(this).concat(...n.map((e) => (je(e) ? ms(e) : e)));
  },
  entries() {
    return ro(this, "entries", (n) => ((n[1] = Wn(this, n[1])), n));
  },
  every(n, e) {
    return hi(this, "every", n, e, void 0, arguments);
  },
  filter(n, e) {
    return hi(this, "filter", n, e, (t) => t.map((i) => Wn(this, i)), arguments);
  },
  find(n, e) {
    return hi(this, "find", n, e, (t) => Wn(this, t), arguments);
  },
  findIndex(n, e) {
    return hi(this, "findIndex", n, e, void 0, arguments);
  },
  findLast(n, e) {
    return hi(this, "findLast", n, e, (t) => Wn(this, t), arguments);
  },
  findLastIndex(n, e) {
    return hi(this, "findLastIndex", n, e, void 0, arguments);
  },
  forEach(n, e) {
    return hi(this, "forEach", n, e, void 0, arguments);
  },
  includes(...n) {
    return ao(this, "includes", n);
  },
  indexOf(...n) {
    return ao(this, "indexOf", n);
  },
  join(n) {
    return ms(this).join(n);
  },
  lastIndexOf(...n) {
    return ao(this, "lastIndexOf", n);
  },
  map(n, e) {
    return hi(this, "map", n, e, void 0, arguments);
  },
  pop() {
    return Zs(this, "pop");
  },
  push(...n) {
    return Zs(this, "push", n);
  },
  reduce(n, ...e) {
    return Gc(this, "reduce", n, e);
  },
  reduceRight(n, ...e) {
    return Gc(this, "reduceRight", n, e);
  },
  shift() {
    return Zs(this, "shift");
  },
  some(n, e) {
    return hi(this, "some", n, e, void 0, arguments);
  },
  splice(...n) {
    return Zs(this, "splice", n);
  },
  toReversed() {
    return ms(this).toReversed();
  },
  toSorted(n) {
    return ms(this).toSorted(n);
  },
  toSpliced(...n) {
    return ms(this).toSpliced(...n);
  },
  unshift(...n) {
    return Zs(this, "unshift", n);
  },
  values() {
    return ro(this, "values", (n) => Wn(this, n));
  },
};
function ro(n, e, t) {
  const i = qa(n),
    s = i[e],
    r = s.call(i);
  if (i !== n && !En(n)) {
    if (r[Symbol.toStringTag] === "Array Iterator") {
      const a = Object.create(Object.getPrototypeOf(r));
      return (
        (a.next = () => Hc(r.next(), t)),
        s !== Oh[e] &&
          Object.defineProperties(a, {
            return: {
              get() {
                const o = r.return;
                return typeof o == "function" ? o.bind(r) : o;
              },
            },
            throw: {
              get() {
                const o = r.throw;
                return typeof o == "function" ? o.bind(r) : o;
              },
            },
          }),
        a
      );
    }
    ((r._next = r.next), (r.next = () => Hc(r._next(), t)));
  }
  return r;
}
function Hc(n, e) {
  return (n.done || (n.value = e(n.value)), n);
}
const Oh = Array.prototype;
function hi(n, e, t, i, s, r) {
  const a = qa(n),
    o = a !== n && !En(n),
    l = a[e];
  if (l !== Oh[e]) {
    const f = l.apply(n, r);
    return o ? bn(f) : f;
  }
  let c = t;
  a !== n &&
    (o
      ? (c = function (f, h) {
          return t.call(this, Wn(n, f), h, n);
        })
      : t.length > 2 &&
        (c = function (f, h) {
          return t.call(this, f, h, n);
        }));
  const u = l.call(a, c, i);
  return o && s ? s(u) : u;
}
function Gc(n, e, t, i) {
  const s = qa(n),
    r = s !== n && !En(n);
  let a = t,
    o = !1;
  s !== n &&
    (r
      ? ((o = i.length === 0),
        (a = function (c, u, f) {
          return (o && ((o = !1), (c = Wn(n, c))), t.call(this, c, Wn(n, u), f, n));
        }))
      : t.length > 3 &&
        (a = function (c, u, f) {
          return t.call(this, c, u, f, n);
        }));
  const l = s[e](a, ...i);
  return o ? Wn(n, l) : l;
}
function ao(n, e, t) {
  const i = vt(n);
  Jt(i, "iterate", xr);
  const s = i[e](...t);
  return (s === -1 || s === !1) && nc(t[0]) ? ((t[0] = vt(t[0])), i[e](...t)) : s;
}
function Zs(n, e, t = []) {
  (ni(), Kl());
  const i = vt(n)[e].apply(n, t);
  return (Zl(), ii(), i);
}
const jd = Xl("__proto__,__v_isRef,__isVue"),
  Bh = new Set(
    Object.getOwnPropertyNames(Symbol)
      .filter((n) => n !== "arguments" && n !== "caller")
      .map((n) => Symbol[n])
      .filter(ti),
  );
function ep(n) {
  ti(n) || (n = String(n));
  const e = vt(this);
  return (Jt(e, "has", n), e.hasOwnProperty(n));
}
class zh {
  constructor(e = !1, t = !1) {
    ((this._isReadonly = e), (this._isShallow = t));
  }
  get(e, t, i) {
    if (t === "__v_skip") return e.__v_skip;
    const s = this._isReadonly,
      r = this._isShallow;
    if (t === "__v_isReactive") return !s;
    if (t === "__v_isReadonly") return s;
    if (t === "__v_isShallow") return r;
    if (t === "__v_raw")
      return i === (s ? (r ? up : Vh) : r ? kh : Gh).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(i)
        ? e
        : void 0;
    const a = je(e);
    if (!s) {
      let l;
      if (a && (l = Qd[t])) return l;
      if (t === "hasOwnProperty") return ep;
    }
    const o = Reflect.get(e, t, Qt(e) ? e : i);
    if ((ti(t) ? Bh.has(t) : jd(t)) || (s || Jt(e, "get", t), r)) return o;
    if (Qt(o)) {
      const l = a && Yl(t) ? o : o.value;
      return s && Et(l) ? Zo(l) : l;
    }
    return Et(o) ? (s ? Zo(o) : ec(o)) : o;
  }
}
class Hh extends zh {
  constructor(e = !1) {
    super(!1, e);
  }
  set(e, t, i, s) {
    let r = e[t];
    const a = je(e) && Yl(t);
    if (!this._isShallow) {
      const c = si(r);
      if ((!En(i) && !si(i) && ((r = vt(r)), (i = vt(i))), !a && Qt(r) && !Qt(i))) return (c || (r.value = i), !0);
    }
    const o = a ? Number(t) < e.length : pt(e, t),
      l = Reflect.set(e, t, i, Qt(e) ? e : s);
    return (e === vt(s) && l && (o ? $n(i, r) && Mi(e, "set", t, i) : Mi(e, "add", t, i)), l);
  }
  deleteProperty(e, t) {
    const i = pt(e, t);
    e[t];
    const s = Reflect.deleteProperty(e, t);
    return (s && i && Mi(e, "delete", t, void 0), s);
  }
  has(e, t) {
    const i = Reflect.has(e, t);
    return ((!ti(t) || !Bh.has(t)) && Jt(e, "has", t), i);
  }
  ownKeys(e) {
    return (Jt(e, "iterate", je(e) ? "length" : os), Reflect.ownKeys(e));
  }
}
class tp extends zh {
  constructor(e = !1) {
    super(!0, e);
  }
  set(e, t) {
    return !0;
  }
  deleteProperty(e, t) {
    return !0;
  }
}
const np = new Hh(),
  ip = new tp(),
  sp = new Hh(!0);
const Ko = (n) => n,
  Br = (n) => Reflect.getPrototypeOf(n);
function rp(n, e, t) {
  return function (...i) {
    const s = this.__v_raw,
      r = vt(s),
      a = zi(r),
      o = n === "entries" || (n === Symbol.iterator && a),
      l = n === "keys" && a,
      c = s[n](...i),
      u = t ? Ko : e ? ki : bn;
    return (
      !e && Jt(r, "iterate", l ? $o : os),
      Bt(Object.create(c), {
        next() {
          const { value: f, done: h } = c.next();
          return h ? { value: f, done: h } : { value: o ? [u(f[0]), u(f[1])] : u(f), done: h };
        },
      })
    );
  };
}
function zr(n) {
  return function (...e) {
    return n === "delete" ? !1 : n === "clear" ? void 0 : this;
  };
}
function ap(n, e) {
  const t = {
    get(s) {
      const r = this.__v_raw,
        a = vt(r),
        o = vt(s);
      n || ($n(s, o) && Jt(a, "get", s), Jt(a, "get", o));
      const { has: l } = Br(a),
        c = e ? Ko : n ? ki : bn;
      if (l.call(a, s)) return c(r.get(s));
      if (l.call(a, o)) return c(r.get(o));
      r !== a && r.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return (!n && Jt(vt(s), "iterate", os), s.size);
    },
    has(s) {
      const r = this.__v_raw,
        a = vt(r),
        o = vt(s);
      return (n || ($n(s, o) && Jt(a, "has", s), Jt(a, "has", o)), s === o ? r.has(s) : r.has(s) || r.has(o));
    },
    forEach(s, r) {
      const a = this,
        o = a.__v_raw,
        l = vt(o),
        c = e ? Ko : n ? ki : bn;
      return (!n && Jt(l, "iterate", os), o.forEach((u, f) => s.call(r, c(u), c(f), a)));
    },
  };
  return (
    Bt(
      t,
      n
        ? { add: zr("add"), set: zr("set"), delete: zr("delete"), clear: zr("clear") }
        : {
            add(s) {
              const r = vt(this),
                a = Br(r),
                o = vt(s),
                l = !e && !En(s) && !si(s) ? o : s;
              return (
                a.has.call(r, l) ||
                  ($n(s, l) && a.has.call(r, s)) ||
                  ($n(o, l) && a.has.call(r, o)) ||
                  (r.add(l), Mi(r, "add", l, l)),
                this
              );
            },
            set(s, r) {
              !e && !En(r) && !si(r) && (r = vt(r));
              const a = vt(this),
                { has: o, get: l } = Br(a);
              let c = o.call(a, s);
              c || ((s = vt(s)), (c = o.call(a, s)));
              const u = l.call(a, s);
              return (a.set(s, r), c ? $n(r, u) && Mi(a, "set", s, r) : Mi(a, "add", s, r), this);
            },
            delete(s) {
              const r = vt(this),
                { has: a, get: o } = Br(r);
              let l = a.call(r, s);
              (l || ((s = vt(s)), (l = a.call(r, s))), o && o.call(r, s));
              const c = r.delete(s);
              return (l && Mi(r, "delete", s, void 0), c);
            },
            clear() {
              const s = vt(this),
                r = s.size !== 0,
                a = s.clear();
              return (r && Mi(s, "clear", void 0, void 0), a);
            },
          },
    ),
    ["keys", "values", "entries", Symbol.iterator].forEach((s) => {
      t[s] = rp(s, n, e);
    }),
    t
  );
}
function jl(n, e) {
  const t = ap(n, e);
  return (i, s, r) =>
    s === "__v_isReactive"
      ? !n
      : s === "__v_isReadonly"
        ? n
        : s === "__v_isShallow"
          ? e
          : s === "__v_raw"
            ? i
            : Reflect.get(pt(t, s) && s in i ? t : i, s, r);
}
const op = { get: jl(!1, !1) },
  lp = { get: jl(!1, !0) },
  cp = { get: jl(!0, !1) };
const Gh = new WeakMap(),
  kh = new WeakMap(),
  Vh = new WeakMap(),
  up = new WeakMap();
function hp(n) {
  switch (n) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function ec(n) {
  return si(n) ? n : tc(n, !1, np, op, Gh);
}
function fp(n) {
  return tc(n, !1, sp, lp, kh);
}
function Zo(n) {
  return tc(n, !0, ip, cp, Vh);
}
function tc(n, e, t, i, s) {
  if (!Et(n) || (n.__v_raw && !(e && n.__v_isReactive)) || n.__v_skip || !Object.isExtensible(n)) return n;
  const r = s.get(n);
  if (r) return r;
  const a = hp(Fd(n));
  if (a === 0) return n;
  const o = new Proxy(n, a === 2 ? i : t);
  return (s.set(n, o), o);
}
function Hi(n) {
  return si(n) ? Hi(n.__v_raw) : !!(n && n.__v_isReactive);
}
function si(n) {
  return !!(n && n.__v_isReadonly);
}
function En(n) {
  return !!(n && n.__v_isShallow);
}
function nc(n) {
  return n ? !!n.__v_raw : !1;
}
function vt(n) {
  const e = n && n.__v_raw;
  return e ? vt(e) : n;
}
function dp(n) {
  return (!pt(n, "__v_skip") && Object.isExtensible(n) && Th(n, "__v_skip", !0), n);
}
const bn = (n) => (Et(n) ? ec(n) : n),
  ki = (n) => (Et(n) ? Zo(n) : n);
function Qt(n) {
  return n ? n.__v_isRef === !0 : !1;
}
function ut(n) {
  return pp(n, !1);
}
function pp(n, e) {
  return Qt(n) ? n : new mp(n, e);
}
class mp {
  constructor(e, t) {
    ((this.dep = new Ql()),
      (this.__v_isRef = !0),
      (this.__v_isShallow = !1),
      (this._rawValue = t ? e : vt(e)),
      (this._value = t ? e : bn(e)),
      (this.__v_isShallow = t));
  }
  get value() {
    return (this.dep.track(), this._value);
  }
  set value(e) {
    const t = this._rawValue,
      i = this.__v_isShallow || En(e) || si(e);
    ((e = i ? e : vt(e)), $n(e, t) && ((this._rawValue = e), (this._value = i ? e : bn(e)), this.dep.trigger()));
  }
}
function pa(n) {
  return Qt(n) ? n.value : n;
}
const gp = {
  get: (n, e, t) => (e === "__v_raw" ? n : pa(Reflect.get(n, e, t))),
  set: (n, e, t, i) => {
    const s = n[e];
    return Qt(s) && !Qt(t) ? ((s.value = t), !0) : Reflect.set(n, e, t, i);
  },
};
function Wh(n) {
  return Hi(n) ? n : new Proxy(n, gp);
}
class _p {
  constructor(e, t, i) {
    ((this.fn = e),
      (this.setter = t),
      (this._value = void 0),
      (this.dep = new Ql(this)),
      (this.__v_isRef = !0),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 16),
      (this.globalVersion = vr - 1),
      (this.next = void 0),
      (this.effect = this),
      (this.__v_isReadonly = !t),
      (this.isSSR = i));
  }
  notify() {
    if (((this.flags |= 16), !(this.flags & 8) && wt !== this)) return (Lh(this, !0), !0);
  }
  get value() {
    const e = this.dep.track();
    return (Nh(this), e && (e.version = this.dep.version), this._value);
  }
  set value(e) {
    this.setter && this.setter(e);
  }
}
function vp(n, e, t = !1) {
  let i, s;
  return (it(n) ? (i = n) : ((i = n.get), (s = n.set)), new _p(i, s, t));
}
const Hr = {},
  Aa = new WeakMap();
let ss;
function xp(n, e = !1, t = ss) {
  if (t) {
    let i = Aa.get(t);
    (i || Aa.set(t, (i = [])), i.push(n));
  }
}
function Mp(n, e, t = Tt) {
  const { immediate: i, deep: s, once: r, scheduler: a, augmentJob: o, call: l } = t,
    c = (y) => (s ? y : En(y) || s === !1 || s === 0 ? Si(y, 1) : Si(y));
  let u,
    f,
    h,
    d,
    _ = !1,
    x = !1;
  if (
    (Qt(n)
      ? ((f = () => n.value), (_ = En(n)))
      : Hi(n)
        ? ((f = () => c(n)), (_ = !0))
        : je(n)
          ? ((x = !0),
            (_ = n.some((y) => Hi(y) || En(y))),
            (f = () =>
              n.map((y) => {
                if (Qt(y)) return y.value;
                if (Hi(y)) return c(y);
                if (it(y)) return l ? l(y, 2) : y();
              })))
          : it(n)
            ? e
              ? (f = l ? () => l(n, 2) : n)
              : (f = () => {
                  if (h) {
                    ni();
                    try {
                      h();
                    } finally {
                      ii();
                    }
                  }
                  const y = ss;
                  ss = u;
                  try {
                    return l ? l(n, 3, [d]) : n(d);
                  } finally {
                    ss = y;
                  }
                })
            : (f = Qn),
    e && s)
  ) {
    const y = f,
      C = s === !0 ? 1 / 0 : s;
    f = () => Si(y(), C);
  }
  const g = Kd(),
    m = () => {
      (u.stop(), g && g.active && ql(g.effects, u));
    };
  if (r && e) {
    const y = e;
    e = (...C) => {
      try {
        return y(...C);
      } finally {
        m();
      }
    };
  }
  let E = x ? new Array(n.length).fill(Hr) : Hr;
  const w = (y) => {
    if (!(!(u.flags & 1) || (!u.dirty && !y)))
      if (e) {
        const C = u.run();
        if (y || s || _ || (x ? C.some((b, p) => $n(b, E[p])) : $n(C, E))) {
          const b = ss;
          ni();
          try {
            (h && h(), (ss = u));
            const p = [C, E === Hr ? void 0 : x && E[0] === Hr ? [] : E, d];
            ((E = C), l ? l(e, 3, p) : e(...p));
          } finally {
            ((ss = b), ii());
          }
        }
      } else u.run();
  };
  return (
    o && o(w),
    (u = new Ch(f)),
    (u.scheduler = a ? () => a(w, !1) : w),
    (d = (y) => xp(y, !1, u)),
    (h = u.onStop =
      () => {
        const y = Aa.get(u);
        if (y) {
          if (l) l(y, 4);
          else for (const C of y) C();
          Aa.delete(u);
        }
      }),
    e ? (i ? w(!0) : (E = u.run())) : a ? a(w.bind(null, !0), !0) : u.run(),
    (m.pause = u.pause.bind(u)),
    (m.resume = u.resume.bind(u)),
    (m.stop = m),
    m
  );
}
function Si(n, e = 1 / 0, t) {
  if (e <= 0 || !Et(n) || n.__v_skip || ((t = t || new Map()), (t.get(n) || 0) >= e)) return n;
  if ((t.set(n, e), e--, Qt(n))) Si(n.value, e, t);
  else if (je(n)) for (let i = 0; i < n.length; i++) Si(n[i], e, t);
  else if (Ta(n) || zi(n))
    n.forEach((i) => {
      Si(i, e, t);
    });
  else if (Eh(n)) {
    for (const i in n) Si(n[i], e, t);
    for (const i of Object.getOwnPropertySymbols(n)) Object.prototype.propertyIsEnumerable.call(n, i) && Si(n[i], e, t);
  }
  return n;
}
/**
 * @vue/runtime-core v3.5.46
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ function Lr(n, e, t, i) {
  try {
    return i ? n(...i) : n();
  } catch (s) {
    Ya(s, e, t);
  }
}
function zn(n, e, t, i) {
  if (it(n)) {
    const s = Lr(n, e, t, i);
    return (
      s &&
        Sh(s) &&
        s.catch((r) => {
          Ya(r, e, t, void 0, !0);
        }),
      s
    );
  }
  if (je(n)) {
    const s = [];
    for (let r = 0; r < n.length; r++) s.push(zn(n[r], e, t, i));
    return s;
  }
}
function Ya(n, e, t, i = !0, s = !1) {
  const r = e ? e.vnode : null,
    { errorHandler: a, throwUnhandledErrorInProduction: o } = (e && e.appContext.config) || Tt;
  if (e) {
    let l = e.parent;
    const c = e.proxy,
      u = `https://vuejs.org/error-reference/#runtime-${t}`;
    for (; l; ) {
      const f = l.ec;
      if (f && !l.isUnmounted && (!s || l.scope.active)) {
        for (let h = 0; h < f.length; h++) if (f[h](n, c, u) === !1) return;
      }
      l = l.parent;
    }
    if (a) {
      (ni(), Lr(a, null, 10, [n, c, u]), ii());
      return;
    }
  }
  Sp(n, t, r, i, o);
}
function Sp(n, e, t, i = !0, s = !1) {
  if (s) throw n;
  console.error(n);
}
const an = [];
let Dn = -1;
const Xn = [];
let Ii = null,
  Rs = 0;
const Xh = Promise.resolve();
let wa = null;
function Ni(n) {
  const e = wa || Xh;
  return n ? e.then(this ? n.bind(this) : n) : e;
}
function yp(n) {
  let e = Dn + 1,
    t = an.length;
  for (; e < t; ) {
    const i = (e + t) >>> 1,
      s = an[i],
      r = Mr(s);
    r < n || (r === n && s.flags & 2) ? (e = i + 1) : (t = i);
  }
  return e;
}
function ic(n) {
  if (!(n.flags & 1)) {
    const e = Mr(n),
      t = an[an.length - 1];
    (!t || (!(n.flags & 2) && e >= Mr(t)) ? an.push(n) : an.splice(yp(e), 0, n), (n.flags |= 1), qh());
  }
}
function qh() {
  wa || (wa = Xh.then(Kh));
}
function Ep(n) {
  if (!je(n)) Ii && n.id === -1 ? Ii.splice(Rs + 1, 0, n) : n.flags & 1 || (Xn.push(n), (n.flags |= 1));
  else for (let e = 0; e < n.length; e++) Xn.push(n[e]);
  qh();
}
function Yh(n, e, t, i = Dn + 1) {
  for (; i < an.length; i++) {
    const s = an[i];
    if (s && s.flags & 2) {
      if ((n && s.id !== n.uid) || (e !== void 0 && !(s.id >= e))) continue;
      (an.splice(i, 1), (i = n ? i - 1 : Dn), s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2));
    }
  }
}
function $h(n, e, t = 0) {
  if (Xn.length) {
    let i = Xn,
      s = 0;
    if (e) {
      i = [];
      for (let a = 0; a < Xn.length; a++) {
        const o = Xn[a];
        (o.i !== void 0 ? !o.i || o.i.uid < t : e.has(o)) ? (Xn[s++] = o) : i.push(o);
      }
    }
    const r = [...new Set(i)].sort((a, o) => Mr(a) - Mr(o));
    if (((Xn.length = s), Ii)) {
      for (let a = 0; a < r.length; a++) Ii.push(r[a]);
      return;
    }
    for (Ii = r, Rs = 0; Rs < Ii.length; Rs++) {
      const a = Ii[Rs];
      (a.flags & 4 && (a.flags &= -2), a.flags & 8 || a(), (a.flags &= -2));
    }
    ((Ii = null), (Rs = 0));
  }
}
let oo = !1;
function bp(n, e) {
  if (oo) {
    n();
    return;
  }
  const t = e === void 0 ? void 0 : new Set(Xn);
  (n(), (oo = !0));
  try {
    (Yh(void 0, e), $h(void 0, t, e));
  } finally {
    oo = !1;
  }
}
const Mr = (n) => (n.id == null ? (n.flags & 2 ? -1 : 1 / 0) : n.id);
function Kh(n) {
  try {
    for (Dn = 0; Dn < an.length; Dn++) {
      const e = an[Dn];
      e &&
        !(e.flags & 8) &&
        (e.flags & 4 && (e.flags &= -2), Lr(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
    }
  } finally {
    for (; Dn < an.length; Dn++) {
      const e = an[Dn];
      e && (e.flags &= -2);
    }
    ((Dn = -1), (an.length = 0), $h(), (wa = null), (an.length || Xn.length) && Kh());
  }
}
let yn = null,
  Zh = null;
function Ra(n) {
  const e = yn;
  return ((yn = n), (Zh = (n && n.type.__scopeId) || null), e);
}
function Tp(n, e = yn, t) {
  if (!e || n._n) return n;
  const i = (...s) => {
    i._d && Qc(-1);
    const r = Ra(e),
      a = cs.length;
    let o;
    try {
      o = n(...s);
    } finally {
      for (let l = cs.length; l > a; l--) Sf();
      (Ra(r), i._d && Qc(1));
    }
    return o;
  };
  return ((i._n = !0), (i._c = !0), (i._d = !0), i);
}
function Ap(n, e) {
  if (yn === null) return n;
  const t = Ja(yn),
    i = n.dirs || (n.dirs = []);
  for (let s = 0; s < e.length; s++) {
    let [r, a, o, l = Tt] = e[s];
    r &&
      (it(r) && (r = { mounted: r, updated: r }),
      r.deep && Si(a),
      i.push({ dir: r, instance: t, value: a, oldValue: void 0, arg: o, modifiers: l }));
  }
  return n;
}
function Qi(n, e, t, i) {
  let s = n;
  if (i === "beforeMount") n._mount = n;
  else if (i === "beforeUpdate") {
    const o = e && e._mount;
    o && ((o._latest = n), (n._mount = o));
  } else if (i === "mounted") {
    const o = n._latest;
    ((n._mount = n._latest = void 0), o && ((s = o), (o._mount = void 0)));
  }
  const r = s.dirs,
    a = e && e.dirs;
  for (let o = 0; o < r.length; o++) {
    let l = r[o];
    a ? (l.oldValue = a[o].value) : i === "mounted" && l.oldValue !== void 0 && (l = Bt({}, l, { oldValue: void 0 }));
    let c = l.dir[i];
    c && (ni(), zn(c, t, 8, [n.el, l, s, e]), ii());
  }
}
function wp(n, e) {
  if (on) {
    let t = on.provides;
    const i = on.parent && on.parent.provides;
    (i === t && (t = on.provides = Object.create(i)), (t[n] = e));
  }
}
function ma(n, e, t = !1) {
  const i = bm();
  if (i || Ds) {
    let s = Ds
      ? Ds._context.provides
      : i
        ? i.parent == null || i.ce
          ? i.vnode.appContext && i.vnode.appContext.provides
          : i.parent.provides
        : void 0;
    if (s && n in s) return s[n];
    if (arguments.length > 1) return t && it(e) ? e.call(i && i.proxy) : e;
  }
}
const Rp = Symbol.for("v-scx"),
  Cp = () => ma(Rp);
function ls(n, e, t) {
  return Jh(n, e, t);
}
function Jh(n, e, t = Tt) {
  const { immediate: i, deep: s, flush: r, once: a } = t,
    o = Bt({}, t),
    l = (e && i) || (!e && r !== "post");
  let c;
  if (br) {
    if (r === "sync") {
      const d = Cp();
      c = d.__watcherHandles || (d.__watcherHandles = []);
    } else if (!l) {
      const d = () => {};
      return ((d.stop = Qn), (d.resume = Qn), (d.pause = Qn), d);
    }
  }
  const u = on;
  o.call = (d, _, x) => zn(d, u, _, x);
  let f = !1;
  (r === "post"
    ? (o.scheduler = (d) => {
        ((d.i = u), sn(d, u && u.suspense));
      })
    : r !== "sync" &&
      ((f = !0),
      (o.scheduler = (d, _) => {
        _ ? d() : ic(d);
      })),
    (o.augmentJob = (d) => {
      (e && (d.flags |= 4), f && ((d.flags |= 2), u && ((d.id = u.uid), (d.i = u))));
    }));
  const h = Mp(n, e, o);
  return (br && (c ? c.push(h) : l && h()), h);
}
function Pp(n, e, t) {
  const i = this.proxy,
    s = It(n) ? (n.includes(".") ? Qh(i, n) : () => i[n]) : n.bind(i, i);
  let r;
  it(e) ? (r = e) : ((r = e.handler), (t = e));
  const a = Dr(this),
    o = Jh(s, r.bind(i), t);
  return (a(), o);
}
function Qh(n, e) {
  const t = e.split(".");
  return () => {
    let i = n;
    for (let s = 0; s < t.length && i; s++) i = i[t[s]];
    return i;
  };
}
const Lp = Symbol("_vte"),
  $a = (n) => n.__isTeleport,
  lo = Symbol("_leaveCb");
function Dp(n) {
  let e = n[0];
  if (n.length > 1) {
    for (const t of n)
      if (t.type !== Hn) {
        e = t;
        break;
      }
  }
  return e;
}
function jh(n) {
  if (!sc(n)) return $a(n.type) && n.children ? Dp(n.children) : n;
  if (n.component) return n.component.subTree;
  const { shapeFlag: e, children: t } = n;
  if (t) {
    if (e & 16) return t[0];
    if (e & 32 && it(t.default)) return t.default();
  }
}
function ur(n, e) {
  if (n.shapeFlag & 6 && n.component) {
    n.transition = e;
    const t = n.component.subTree;
    ur(($a(t.type) && jh(t)) || t, e);
  } else if (n.shapeFlag & 128) {
    const t = n.suspense;
    if (t) {
      const i = t.isHydrating ? t.pendingBranch : t.activeBranch;
      i && ur(i, e.clone(i));
    } else ((n.ssContent.transition = e.clone(n.ssContent)), (n.ssFallback.transition = e.clone(n.ssFallback)));
  } else if (((n.transition = e), n.type === St && je(n.children))) {
    const t = lf(n.children, !1);
    t && ur(t, e);
  }
}
function Jo(n) {
  if (n.component) return Jo(n.component.subTree);
  if (n.type === St) {
    const e = je(n.children) && lf(n.children, !1);
    return e ? Jo(e) : void 0;
  }
  if (n.type !== Hn) return n;
}
function ef(n, e) {
  return it(n) ? Bt({ name: n.name }, e, { setup: n }) : n;
}
function tf(n) {
  n.ids = [n.ids[0] + n.ids[2]++ + "-", 0, 0];
}
function kc(n, e) {
  let t;
  return !!((t = Object.getOwnPropertyDescriptor(n, e)) && !t.configurable);
}
const Ca = new WeakMap();
function hr(n, e, t, i, s = !1) {
  if (je(n)) {
    n.forEach((x, g) => hr(x, e && (je(e) ? e[g] : e), t, i, s));
    return;
  }
  if (fr(i) && !s) {
    i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && hr(n, e, t, i.component.subTree);
    return;
  }
  const r = i.shapeFlag & 4 ? Ja(i.component) : i.el,
    a = s ? null : r,
    { i: o, r: l } = n,
    c = e && e.r,
    u = o.refs === Tt ? (o.refs = {}) : o.refs,
    f = o.setupState,
    h = vt(f),
    d = f === Tt ? Mh : (x) => (kc(u, x) ? !1 : pt(h, x)),
    _ = (x, g) => !(g && kc(u, g));
  if (c != null && c !== l) {
    if ((Vc(e), It(c))) ((u[c] = null), d(c) && (f[c] = null));
    else if (Qt(c)) {
      const x = e;
      (_(c, x.k) && (c.value = null), x.k && (u[x.k] = null));
    }
  }
  if (it(l)) Lr(l, o, 12, [a, u]);
  else {
    const x = It(l),
      g = Qt(l);
    if (x || g) {
      const m = () => {
        if (n.f) {
          const E = x ? (d(l) ? f[l] : u[l]) : _() || !n.k ? l.value : u[n.k];
          if (s) je(E) && ql(E, r);
          else if (je(E)) E.includes(r) || E.push(r);
          else if (x) ((u[l] = [r]), d(l) && (f[l] = u[l]));
          else {
            const w = [r];
            (_(l, n.k) && (l.value = w), n.k && (u[n.k] = w));
          }
        } else x ? ((u[l] = a), d(l) && (f[l] = a)) : g && (_(l, n.k) && (l.value = a), n.k && (u[n.k] = a));
      };
      if (a) {
        const E = () => {
          (m(), Ca.delete(n));
        };
        ((E.id = -1), Ca.set(n, E), sn(E, t));
      } else (Vc(n), m());
    }
  }
}
function Vc(n) {
  const e = Ca.get(n);
  e && ((e.flags |= 8), Ca.delete(n));
}
Wa().requestIdleCallback;
Wa().cancelIdleCallback;
const fr = (n) => !!n.type.__asyncLoader,
  sc = (n) => n.type.__isKeepAlive;
function Ip(n, e) {
  nf(n, "a", e);
}
function Np(n, e) {
  nf(n, "da", e);
}
function nf(n, e, t = on) {
  const i =
    n.__wdc ||
    (n.__wdc = () => {
      let s = t;
      for (; s; ) {
        if (s.isDeactivated) return;
        s = s.parent;
      }
      return n();
    });
  if ((Sr(e, i, t), t)) {
    let s = t.parent;
    for (; s && s.parent; ) (sc(s.parent.vnode) && Up(i, e, t, s), (s = s.parent));
  }
}
function Up(n, e, t, i) {
  const s = Sr(e, n, i, !0),
    r = Sr("um", () => ql(i[e], s), t);
  r.flags = 16;
}
function Sr(n, e, t = on, i = !1) {
  if (t) {
    const s = t[n] || (t[n] = []),
      r =
        e.__weh ||
        (e.__weh = (...a) => {
          ni();
          const o = Dr(t),
            l = zn(e, t, n, a);
          return (o(), ii(), l);
        });
    return (i ? s.unshift(r) : s.push(r), r);
  }
}
const Ti =
    (n) =>
    (e, t = on) => {
      (!br || n === "sp") && Sr(n, (...i) => e(...i), t);
    },
  Fp = Ti("bm"),
  rc = Ti("m"),
  Op = Ti("bu"),
  Bp = Ti("u"),
  zp = Ti("bum"),
  ac = Ti("um"),
  Hp = Ti("sp"),
  Gp = Ti("rtg"),
  kp = Ti("rtc");
function Vp(n, e = on) {
  Sr("ec", n, e);
}
const Wp = Symbol.for("v-ndc");
function nn(n, e, t, i) {
  let s;
  const r = t,
    a = je(n);
  if (a || It(n)) {
    const o = a && Hi(n);
    let l = !1,
      c = !1;
    (o && ((l = !En(n)), (c = si(n)), (n = qa(n))), (s = new Array(n.length)));
    for (let u = 0, f = n.length; u < f; u++) s[u] = e(l ? (c ? ki(bn(n[u])) : bn(n[u])) : n[u], u, void 0, r);
  } else if (typeof n == "number")
    if (!Number.isInteger(n) || n < 0) s = [];
    else {
      s = new Array(n);
      for (let o = 0; o < n; o++) s[o] = e(o + 1, o, void 0, r);
    }
  else if (Et(n))
    if (n[Symbol.iterator]) s = Array.from(n, (o, l) => e(o, l, void 0, r));
    else {
      const o = Object.keys(n);
      s = new Array(o.length);
      for (let l = 0, c = o.length; l < c; l++) {
        const u = o[l];
        s[l] = e(n[u], u, l, r);
      }
    }
  else s = [];
  return s;
}
const Qo = (n) => (n ? (Af(n) ? Ja(n) : Qo(n.parent)) : null),
  dr = Bt(Object.create(null), {
    $: (n) => n,
    $el: (n) => n.vnode.el,
    $data: (n) => n.data,
    $props: (n) => n.props,
    $attrs: (n) => n.attrs,
    $slots: (n) => n.slots,
    $refs: (n) => n.refs,
    $parent: (n) => Qo(n.parent),
    $root: (n) => Qo(n.root),
    $host: (n) => n.ce,
    $emit: (n) => n.emit,
    $options: (n) => rf(n),
    $forceUpdate: (n) =>
      n.f ||
      (n.f = () => {
        ic(n.update);
      }),
    $nextTick: (n) => n.n || (n.n = Ni.bind(n.proxy)),
    $watch: (n) => Pp.bind(n),
  }),
  co = (n, e) => n !== Tt && !n.__isScriptSetup && pt(n, e),
  Xp = {
    get({ _: n }, e) {
      if (e === "__v_skip") return !0;
      const { ctx: t, setupState: i, data: s, props: r, accessCache: a, type: o, appContext: l } = n;
      if (e[0] !== "$") {
        const h = a[e];
        if (h !== void 0)
          switch (h) {
            case 1:
              return i[e];
            case 2:
              return s[e];
            case 4:
              return t[e];
            case 3:
              return r[e];
          }
        else {
          if (co(i, e)) return ((a[e] = 1), i[e]);
          if (s !== Tt && pt(s, e)) return ((a[e] = 2), s[e]);
          if (pt(r, e)) return ((a[e] = 3), r[e]);
          if (t !== Tt && pt(t, e)) return ((a[e] = 4), t[e]);
          jo && (a[e] = 0);
        }
      }
      const c = dr[e];
      let u, f;
      if (c) return (e === "$attrs" && Jt(n.attrs, "get", ""), c(n));
      if ((u = o.__cssModules) && (u = u[e])) return u;
      if (t !== Tt && pt(t, e)) return ((a[e] = 4), t[e]);
      if (((f = l.config.globalProperties), pt(f, e))) return f[e];
    },
    set({ _: n }, e, t) {
      const { data: i, setupState: s, ctx: r } = n;
      return co(s, e)
        ? ((s[e] = t), !0)
        : i !== Tt && pt(i, e)
          ? ((i[e] = t), !0)
          : pt(n.props, e) || (e[0] === "$" && e.slice(1) in n)
            ? !1
            : ((r[e] = t), !0);
    },
    has({ _: { data: n, setupState: e, accessCache: t, ctx: i, appContext: s, props: r, type: a } }, o) {
      let l;
      return !!(
        t[o] ||
        (n !== Tt && o[0] !== "$" && pt(n, o)) ||
        co(e, o) ||
        pt(r, o) ||
        pt(i, o) ||
        pt(dr, o) ||
        pt(s.config.globalProperties, o) ||
        ((l = a.__cssModules) && l[o])
      );
    },
    defineProperty(n, e, t) {
      return (
        t.get != null ? (n._.accessCache[e] = 0) : pt(t, "value") && this.set(n, e, t.value, null),
        Reflect.defineProperty(n, e, t)
      );
    },
  };
function Wc(n) {
  return je(n) ? n.reduce((e, t) => ((e[t] = null), e), {}) : n;
}
let jo = !0;
function qp(n) {
  const e = rf(n),
    t = n.proxy,
    i = n.ctx;
  ((jo = !1), e.beforeCreate && Xc(e.beforeCreate, n, "bc"));
  const {
    data: s,
    computed: r,
    methods: a,
    watch: o,
    provide: l,
    inject: c,
    created: u,
    beforeMount: f,
    mounted: h,
    beforeUpdate: d,
    updated: _,
    activated: x,
    deactivated: g,
    beforeDestroy: m,
    beforeUnmount: E,
    destroyed: w,
    unmounted: y,
    render: C,
    renderTracked: b,
    renderTriggered: p,
    errorCaptured: S,
    serverPrefetch: O,
    expose: R,
    inheritAttrs: I,
    components: G,
    directives: X,
    filters: L,
  } = e;
  if ((c && Yp(c, i, null), a))
    for (const B in a) {
      const k = a[B];
      it(k) && (i[B] = k.bind(t));
    }
  if (s) {
    const B = s.call(t, t);
    Et(B) && (n.data = ec(B));
  }
  if (((jo = !0), r))
    for (const B in r) {
      const k = r[B],
        U = it(k) ? k.bind(t, t) : it(k.get) ? k.get.bind(t, t) : Qn,
        V = !it(k) && it(k.set) ? k.set.bind(t) : Qn,
        ue = Is({ get: U, set: V });
      Object.defineProperty(i, B, {
        enumerable: !0,
        configurable: !0,
        get: () => ue.value,
        set: (xe) => (ue.value = xe),
      });
    }
  if (o) for (const B in o) sf(o[B], i, t, B);
  if (l) {
    const B = it(l) ? l.call(t) : l;
    Reflect.ownKeys(B).forEach((k) => {
      wp(k, B[k]);
    });
  }
  u && Xc(u, n, "c");
  function Q(B, k) {
    je(k) ? k.forEach((U) => B(U.bind(t))) : k && B(k.bind(t));
  }
  if (
    (Q(Fp, f),
    Q(rc, h),
    Q(Op, d),
    Q(Bp, _),
    Q(Ip, x),
    Q(Np, g),
    Q(Vp, S),
    Q(kp, b),
    Q(Gp, p),
    Q(zp, E),
    Q(ac, y),
    Q(Hp, O),
    je(R))
  )
    if (R.length) {
      const B = n.exposed || (n.exposed = {});
      R.forEach((k) => {
        Object.defineProperty(B, k, { get: () => t[k], set: (U) => (t[k] = U), enumerable: !0 });
      });
    } else n.exposed || (n.exposed = {});
  (C && n.render === Qn && (n.render = C),
    I != null && (n.inheritAttrs = I),
    G && (n.components = G),
    X && (n.directives = X),
    O && tf(n));
}
function Yp(n, e, t = Qn) {
  je(n) && (n = el(n));
  for (const i in n) {
    const s = n[i];
    let r;
    (Et(s) ? ("default" in s ? (r = ma(s.from || i, s.default, !0)) : (r = ma(s.from || i))) : (r = ma(s)),
      Qt(r)
        ? Object.defineProperty(e, i, {
            enumerable: !0,
            configurable: !0,
            get: () => r.value,
            set: (a) => (r.value = a),
          })
        : (e[i] = r));
  }
}
function Xc(n, e, t) {
  zn(je(n) ? n.map((i) => i.bind(e.proxy)) : n.bind(e.proxy), e, t);
}
function sf(n, e, t, i) {
  let s = i.includes(".") ? Qh(t, i) : () => t[i];
  if (It(n)) {
    const r = e[n];
    it(r) && ls(s, r);
  } else if (it(n)) ls(s, n.bind(t));
  else if (Et(n))
    if (je(n)) n.forEach((r) => sf(r, e, t, i));
    else {
      const r = it(n.handler) ? n.handler.bind(t) : e[n.handler];
      it(r) && ls(s, r, n);
    }
}
function rf(n) {
  const e = n.type,
    { mixins: t, extends: i } = e,
    {
      mixins: s,
      optionsCache: r,
      config: { optionMergeStrategies: a },
    } = n.appContext,
    o = r.get(e);
  let l;
  return (
    o
      ? (l = o)
      : !s.length && !t && !i
        ? (l = e)
        : ((l = {}), s.length && s.forEach((c) => Pa(l, c, a, !0)), Pa(l, e, a)),
    Et(e) && r.set(e, l),
    l
  );
}
function Pa(n, e, t, i = !1) {
  const { mixins: s, extends: r } = e;
  (r && Pa(n, r, t, !0), s && s.forEach((a) => Pa(n, a, t, !0)));
  for (const a in e)
    if (!(i && a === "expose")) {
      const o = $p[a] || (t && t[a]);
      n[a] = o ? o(n[a], e[a]) : e[a];
    }
  return n;
}
const $p = {
  data: qc,
  props: Yc,
  emits: Yc,
  methods: ir,
  computed: ir,
  beforeCreate: tn,
  created: tn,
  beforeMount: tn,
  mounted: tn,
  beforeUpdate: tn,
  updated: tn,
  beforeDestroy: tn,
  beforeUnmount: tn,
  destroyed: tn,
  unmounted: tn,
  activated: tn,
  deactivated: tn,
  errorCaptured: tn,
  serverPrefetch: tn,
  components: ir,
  directives: ir,
  watch: Zp,
  provide: qc,
  inject: Kp,
};
function qc(n, e) {
  return e
    ? n
      ? function () {
          return Bt(it(n) ? n.call(this, this) : n, it(e) ? e.call(this, this) : e);
        }
      : e
    : n;
}
function Kp(n, e) {
  return ir(el(n), el(e));
}
function el(n) {
  if (je(n)) {
    const e = {};
    for (let t = 0; t < n.length; t++) e[n[t]] = n[t];
    return e;
  }
  return n;
}
function tn(n, e) {
  return n ? [...new Set([].concat(n, e))] : e;
}
function ir(n, e) {
  return n ? Bt(Object.create(null), n, e) : e;
}
function Yc(n, e) {
  return n ? (je(n) && je(e) ? [...new Set([...n, ...e])] : Bt(Object.create(null), Wc(n), Wc(e ?? {}))) : e;
}
function Zp(n, e) {
  if (!n) return e;
  if (!e) return n;
  const t = Bt(Object.create(null), n);
  for (const i in e) t[i] = tn(n[i], e[i]);
  return t;
}
function af() {
  return {
    app: null,
    config: {
      isNativeTag: Mh,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {},
    },
    mixins: [],
    components: {},
    directives: {},
    provides: Object.create(null),
    optionsCache: new WeakMap(),
    propsCache: new WeakMap(),
    emitsCache: new WeakMap(),
  };
}
let Jp = 0;
function Qp(n, e) {
  return function (i, s = null) {
    (it(i) || (i = Bt({}, i)), s != null && !Et(s) && (s = null));
    const r = af(),
      a = new WeakSet(),
      o = [];
    let l = !1;
    const c = (r.app = {
      _uid: Jp++,
      _component: i,
      _props: s,
      _container: null,
      _context: r,
      _instance: null,
      version: Pm,
      get config() {
        return r.config;
      },
      set config(u) {},
      use(u, ...f) {
        return (a.has(u) || (u && it(u.install) ? (a.add(u), u.install(c, ...f)) : it(u) && (a.add(u), u(c, ...f))), c);
      },
      mixin(u) {
        return (r.mixins.includes(u) || r.mixins.push(u), c);
      },
      component(u, f) {
        return f ? ((r.components[u] = f), c) : r.components[u];
      },
      directive(u, f) {
        return f ? ((r.directives[u] = f), c) : r.directives[u];
      },
      mount(u, f, h) {
        if (!l) {
          const d = c._ceVNode || jn(i, s);
          return (
            (d.appContext = r),
            h === !0 ? (h = "svg") : h === !1 && (h = void 0),
            n(d, u, h),
            (l = !0),
            (c._container = u),
            (u.__vue_app__ = c),
            Ja(d.component)
          );
        }
      },
      onUnmount(u) {
        o.push(u);
      },
      unmount() {
        l && (zn(o, c._instance, 16), n(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, f) {
        return ((r.provides[u] = f), c);
      },
      runWithContext(u) {
        const f = Ds;
        Ds = c;
        try {
          return u();
        } finally {
          Ds = f;
        }
      },
    });
    return c;
  };
}
let Ds = null;
const jp = (n, e) =>
  e === "modelValue" || e === "model-value"
    ? n.modelModifiers
    : n[`${e}Modifiers`] || n[`${On(e)}Modifiers`] || n[`${qi(e)}Modifiers`];
function em(n, e, ...t) {
  if (n.isUnmounted) return;
  const i = n.vnode.props || Tt;
  let s = t;
  const r = e.startsWith("update:"),
    a = r && jp(i, e.slice(7));
  a && (a.trim && (s = t.map((u) => (It(u) ? u.trim() : u))), a.number && (s = s.map($l)));
  let o,
    l = i[(o = no(e))] || i[(o = no(On(e)))];
  (!l && r && (l = i[(o = no(qi(e)))]), l && zn(l, n, 6, s));
  const c = i[o + "Once"];
  if (c) {
    if (!n.emitted) n.emitted = {};
    else if (n.emitted[o]) return;
    ((n.emitted[o] = !0), zn(c, n, 6, s));
  }
}
const tm = new WeakMap();
function of(n, e, t = !1) {
  const i = t ? tm : e.emitsCache,
    s = i.get(n);
  if (s !== void 0) return s;
  const r = n.emits;
  let a = {},
    o = !1;
  if (!it(n)) {
    const l = (c) => {
      const u = of(c, e, !0);
      u && ((o = !0), Bt(a, u));
    };
    (!t && e.mixins.length && e.mixins.forEach(l), n.extends && l(n.extends), n.mixins && n.mixins.forEach(l));
  }
  return !r && !o
    ? (Et(n) && i.set(n, null), null)
    : (je(r) ? r.forEach((l) => (a[l] = null)) : Bt(a, r), Et(n) && i.set(n, a), a);
}
function Ka(n, e) {
  return !n || !Ga(e)
    ? !1
    : ((e = e.slice(2)),
      (e = e === "Once" ? e : e.replace(/Once$/, "")),
      pt(n, e[0].toLowerCase() + e.slice(1)) || pt(n, qi(e)) || pt(n, e));
}
function $c(n) {
  const {
      type: e,
      vnode: t,
      proxy: i,
      withProxy: s,
      propsOptions: [r],
      slots: a,
      attrs: o,
      emit: l,
      render: c,
      renderCache: u,
      props: f,
      data: h,
      setupState: d,
      ctx: _,
      inheritAttrs: x,
    } = n,
    g = Ra(n);
  let m, E;
  try {
    if (t.shapeFlag & 4) {
      const y = s || i,
        C = y;
      ((m = qn(c.call(C, y, u, f, d, h, _))), (E = o));
    } else {
      const y = e;
      ((m = qn(y.length > 1 ? y(f, { attrs: o, slots: a, emit: l }) : y(f, null))), (E = e.props ? o : nm(o)));
    }
  } catch (y) {
    ((cs.length = 0), Ya(y, n, 1), (m = jn(Hn)));
  }
  let w = m;
  if (E && x !== !1) {
    const y = Object.keys(E),
      { shapeFlag: C } = w;
    y.length && C & 7 && (r && y.some(ka) && (E = im(E, r)), (w = Bs(w, E, !1, !0)));
  }
  if ((t.dirs && ((w = Bs(w, null, !1, !0)), (w.dirs = w.dirs ? w.dirs.concat(t.dirs) : t.dirs)), t.transition)) {
    const y = ($a(w.type) && jh(w)) || w;
    ur(y, t.transition);
  }
  return ((m = w), Ra(g), m);
}
function lf(n, e = !0) {
  let t;
  for (let i = 0; i < n.length; i++) {
    const s = n[i];
    if (cc(s)) {
      if (s.type !== Hn || s.children === "v-if") {
        if (t) return;
        t = s;
      }
    } else return;
  }
  return t;
}
const nm = (n) => {
    let e;
    for (const t in n) (t === "class" || t === "style" || Ga(t)) && ((e || (e = {}))[t] = n[t]);
    return e;
  },
  im = (n, e) => {
    const t = {};
    for (const i in n) (!ka(i) || !(i.slice(9) in e)) && (t[i] = n[i]);
    return t;
  };
function sm(n, e, t) {
  const { props: i, children: s, component: r } = n,
    { props: a, children: o, patchFlag: l } = e,
    c = r.emitsOptions;
  if (e.dirs || e.transition) return !0;
  if (t && l >= 0) {
    if (l & 1024) return !0;
    if (l & 16) return i ? Kc(i, a, c) : !!a;
    if (l & 8) {
      const u = e.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        const h = u[f];
        if (cf(a, i, h) && !Ka(c, h)) return !0;
      }
    }
  } else return (s || o) && (!o || !o.$stable) ? !0 : i === a ? !1 : i ? (a ? Kc(i, a, c) : !0) : !!a;
  return !1;
}
function Kc(n, e, t) {
  const i = Object.keys(e);
  if (i.length !== Object.keys(n).length) return !0;
  for (let s = 0; s < i.length; s++) {
    const r = i[s];
    if (!pt(n, r) || (cf(e, n, r) && !Ka(t, r))) return !0;
  }
  return !1;
}
function cf(n, e, t) {
  const i = n[t],
    s = e[t];
  return t === "style" && Et(i) && Et(s) ? !Xa(i, s) : i !== s;
}
function rm({ vnode: n, parent: e, suspense: t }, i) {
  for (; e; ) {
    const s = e.subTree;
    if ((s.suspense && s.suspense.activeBranch === n && ((s.suspense.vnode.el = s.el = i), (n = s)), s === n))
      (((n = e.vnode).el = i), (e = e.parent));
    else break;
  }
  t && t.activeBranch === n && (t.vnode.el = i);
}
const uf = {},
  hf = () => Object.create(uf),
  ff = (n) => Object.getPrototypeOf(n) === uf;
function am(n, e, t, i = !1) {
  const s = {},
    r = hf();
  ((n.propsDefaults = Object.create(null)), df(n, e, s, r));
  for (const a in n.propsOptions[0]) a in s || (s[a] = void 0);
  (t ? (n.props = i ? s : fp(s)) : n.type.props ? (n.props = s) : (n.props = r), (n.attrs = r));
}
function om(n, e, t, i) {
  const {
      props: s,
      attrs: r,
      vnode: { patchFlag: a },
    } = n,
    o = vt(s),
    [l] = n.propsOptions;
  let c = !1;
  if ((i || a > 0) && !(a & 16)) {
    if (a & 8) {
      const u = n.vnode.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        let h = u[f];
        if (Ka(n.emitsOptions, h)) continue;
        const d = e[h];
        if (l)
          if (pt(r, h)) d !== r[h] && ((r[h] = d), (c = !0));
          else {
            const _ = On(h);
            s[_] = tl(l, o, _, d, n, !1);
          }
        else d !== r[h] && ((r[h] = d), (c = !0));
      }
    }
  } else {
    df(n, e, s, r) && (c = !0);
    let u;
    for (const f in o)
      (!e || (!pt(e, f) && ((u = qi(f)) === f || !pt(e, u)))) &&
        (l ? t && (t[f] !== void 0 || t[u] !== void 0) && (s[f] = tl(l, o, f, void 0, n, !0)) : delete s[f]);
    if (r !== o) for (const f in r) (!e || !pt(e, f)) && (delete r[f], (c = !0));
  }
  c && Mi(n.attrs, "set", "");
}
function df(n, e, t, i) {
  const [s, r] = n.propsOptions;
  let a = !1,
    o;
  if (e)
    for (let l in e) {
      if (or(l)) continue;
      const c = e[l];
      let u;
      s && pt(s, (u = On(l)))
        ? !r || !r.includes(u)
          ? (t[u] = c)
          : ((o || (o = {}))[u] = c)
        : Ka(n.emitsOptions, l) || ((!(l in i) || c !== i[l]) && ((i[l] = c), (a = !0)));
    }
  if (r) {
    const l = vt(t),
      c = o || Tt;
    for (let u = 0; u < r.length; u++) {
      const f = r[u];
      t[f] = tl(s, l, f, c[f], n, !pt(c, f));
    }
  }
  return a;
}
function tl(n, e, t, i, s, r) {
  const a = n[t];
  if (a != null) {
    const o = pt(a, "default");
    if (o && i === void 0) {
      const l = a.default;
      if (a.type !== Function && !a.skipFactory && it(l)) {
        const { propsDefaults: c } = s;
        if (t in c) i = c[t];
        else {
          const u = Dr(s);
          ((i = c[t] = l.call(null, e)), u());
        }
      } else i = l;
      s.ce && s.ce._setProp(t, i);
    }
    a[0] && (r && !o ? (i = !1) : a[1] && (i === "" || i === qi(t)) && (i = !0));
  }
  return i;
}
const lm = new WeakMap();
function pf(n, e, t = !1) {
  const i = t ? lm : e.propsCache,
    s = i.get(n);
  if (s) return s;
  const r = n.props,
    a = {},
    o = [];
  let l = !1;
  if (!it(n)) {
    const u = (f) => {
      l = !0;
      const [h, d] = pf(f, e, !0);
      (Bt(a, h), d && o.push(...d));
    };
    (!t && e.mixins.length && e.mixins.forEach(u), n.extends && u(n.extends), n.mixins && n.mixins.forEach(u));
  }
  if (!r && !l) return (Et(n) && i.set(n, rs), rs);
  if (je(r))
    for (let u = 0; u < r.length; u++) {
      const f = On(r[u]);
      Zc(f) && (a[f] = Tt);
    }
  else if (r)
    for (const u in r) {
      const f = On(u);
      if (Zc(f)) {
        const h = r[u],
          d = (a[f] = je(h) || it(h) ? { type: h } : Bt({}, h)),
          _ = d.type;
        let x = !1,
          g = !0;
        if (je(_))
          for (let m = 0; m < _.length; ++m) {
            const E = _[m],
              w = it(E) && E.name;
            if (w === "Boolean") {
              x = !0;
              break;
            } else w === "String" && (g = !1);
          }
        else x = it(_) && _.name === "Boolean";
        ((d[0] = x), (d[1] = g), (x || pt(d, "default")) && o.push(f));
      }
    }
  const c = [a, o];
  return (Et(n) && i.set(n, c), c);
}
function Zc(n) {
  return n[0] !== "$" && !or(n);
}
const oc = (n) => n === "_" || n === "_ctx" || n === "$stable",
  lc = (n) => (je(n) ? n.map(qn) : [qn(n)]),
  cm = (n, e, t) => {
    if (e._n) return e;
    const i = Tp((...s) => lc(e(...s)), t);
    return ((i._c = !1), i);
  },
  mf = (n, e, t) => {
    const i = n._ctx;
    for (const s in n) {
      if (oc(s)) continue;
      const r = n[s];
      if (it(r)) e[s] = cm(s, r, i);
      else if (r != null) {
        const a = lc(r);
        e[s] = () => a;
      }
    }
  },
  gf = (n, e) => {
    const t = lc(e);
    n.slots.default = () => t;
  },
  _f = (n, e, t) => {
    for (const i in e) (t || !oc(i)) && (n[i] = e[i]);
  },
  um = (n, e, t) => {
    const i = (n.slots = hf());
    if (n.vnode.shapeFlag & 32) {
      const s = e._;
      s ? (_f(i, e, t), t && Th(i, "_", s, !0)) : mf(e, i);
    } else e && gf(n, e);
  },
  hm = (n, e, t) => {
    const { vnode: i, slots: s } = n;
    let r = !0,
      a = Tt;
    if (i.shapeFlag & 32) {
      const o = e._;
      (o ? (t && o === 1 ? (r = !1) : _f(s, e, t)) : ((r = !e.$stable), mf(e, s)), (a = e));
    } else e && (gf(n, e), (a = { default: 1 }));
    if (r) for (const o in s) !oc(o) && a[o] == null && delete s[o];
  },
  sn = _m;
function fm(n) {
  return dm(n);
}
function dm(n, e) {
  const t = Wa();
  t.__VUE__ = !0;
  const {
      insert: i,
      remove: s,
      patchProp: r,
      createElement: a,
      createText: o,
      createComment: l,
      setText: c,
      setElementText: u,
      parentNode: f,
      nextSibling: h,
      setScopeId: d = Qn,
      insertStaticContent: _,
    } = n,
    x = (T, N, K, ee = null, se = null, ae = null, ve = void 0, de = null, _e = !!N.dynamicChildren) => {
      if (T === N) return;
      (T && !Js(T, N) && ((ee = We(T)), xe(T, se, ae, !0), (T = null)),
        N.patchFlag === -2 && ((_e = !1), (N.dynamicChildren = null)),
        N.dynamicChildren &&
          T &&
          T.dynamicChildren &&
          T.dynamicChildren.hasOnce &&
          (N.dynamicChildren === rs && (N.dynamicChildren = []), (N.dynamicChildren.hasOnce = !0)));
      const { type: oe, ref: Ie, shapeFlag: ye } = N;
      switch (oe) {
        case Za:
          g(T, N, K, ee);
          break;
        case Hn:
          m(T, N, K, ee);
          break;
        case ga:
          T == null && E(N, K, ee, ve);
          break;
        case St:
          G(T, N, K, ee, se, ae, ve, de, _e);
          break;
        default:
          ye & 1
            ? C(T, N, K, ee, se, ae, ve, de, _e)
            : ye & 6
              ? X(T, N, K, ee, se, ae, ve, de, _e)
              : (ye & 64 || ye & 128) && oe.process(T, N, K, ee, se, ae, ve, de, _e, Ye);
      }
      Ie != null && se
        ? hr(Ie, T && T.ref, ae, N || T, !N)
        : Ie == null && T && T.ref != null && hr(T.ref, null, ae, T, !0);
    },
    g = (T, N, K, ee) => {
      if (T == null) i((N.el = o(N.children)), K, ee);
      else {
        const se = (N.el = T.el);
        N.children !== T.children && c(se, N.children);
      }
    },
    m = (T, N, K, ee) => {
      T == null ? i((N.el = l(N.children || "")), K, ee) : (N.el = T.el);
    },
    E = (T, N, K, ee) => {
      [T.el, T.anchor] = _(T.children, N, K, ee, T.el, T.anchor);
    },
    w = ({ el: T, anchor: N }, K, ee) => {
      let se;
      for (; T && T !== N; ) ((se = h(T)), i(T, K, ee), (T = se));
      i(N, K, ee);
    },
    y = ({ el: T, anchor: N }) => {
      let K;
      for (; T && T !== N; ) ((K = h(T)), s(T), (T = K));
      s(N);
    },
    C = (T, N, K, ee, se, ae, ve, de, _e) => {
      if ((N.type === "svg" ? (ve = "svg") : N.type === "math" && (ve = "mathml"), T == null))
        b(N, K, ee, se, ae, ve, de, _e);
      else {
        const oe = T.el && T.el._isVueCE ? T.el : null;
        try {
          (oe && oe._beginPatch(), O(T, N, se, ae, ve, de, _e));
        } finally {
          oe && oe._endPatch();
        }
      }
    },
    b = (T, N, K, ee, se, ae, ve, de) => {
      let _e, oe;
      const { props: Ie, shapeFlag: ye, transition: Ne, dirs: P } = T;
      if (
        ((_e = T.el = a(T.type, ae, Ie && Ie.is, Ie)),
        ye & 8 ? u(_e, T.children) : ye & 16 && S(T.children, _e, null, ee, se, uo(T, ae), ve, de),
        P && Qi(T, null, ee, "created"),
        p(_e, T, T.scopeId, ve, ee),
        Ie)
      ) {
        for (const $e in Ie) $e !== "value" && !or($e) && r(_e, $e, null, Ie[$e], ae, ee);
        ("value" in Ie && r(_e, "value", null, Ie.value, ae), (oe = Ie.onVnodeBeforeMount) && Gn(oe, ee, T));
      }
      P && Qi(T, null, ee, "beforeMount");
      const Je = pm(se, Ne);
      (Je ? Ne.beforeEnter(_e) : Ne && !Ne.persisted && (_e[gm] = !0),
        i(_e, N, K),
        ((oe = Ie && Ie.onVnodeMounted) || Je || P) &&
          sn(() => {
            try {
              (oe && Gn(oe, ee, T), Je && Ne.enter(_e), P && Qi(T, null, ee, "mounted"));
            } finally {
            }
          }, se));
    },
    p = (T, N, K, ee, se) => {
      if ((K && d(T, K), ee)) for (let ae = 0; ae < ee.length; ae++) d(T, ee[ae]);
      if (se) {
        let ae = se.subTree;
        if (N === ae || (Mf(ae.type) && (ae.ssContent === N || ae.ssFallback === N))) {
          const ve = se.vnode;
          p(T, ve, ve.scopeId, ve.slotScopeIds, se.parent);
        }
      }
    },
    S = (T, N, K, ee, se, ae, ve, de, _e = 0) => {
      for (let oe = _e; oe < T.length; oe++) {
        const Ie = (T[oe] = de ? vi(T[oe]) : qn(T[oe]));
        x(null, Ie, N, K, ee, se, ae, ve, de);
      }
    },
    O = (T, N, K, ee, se, ae, ve) => {
      const de = (N.el = T.el);
      let { patchFlag: _e, dynamicChildren: oe, dirs: Ie } = N;
      _e |= T.patchFlag & 16;
      const ye = T.props || Tt,
        Ne = N.props || Tt;
      let P;
      if (
        (K && ji(K, !1),
        (P = Ne.onVnodeBeforeUpdate) && Gn(P, K, N, T),
        Ie && Qi(N, T, K, "beforeUpdate"),
        K && ji(K, !0),
        oe && (!T.dynamicChildren || T.dynamicChildren.length !== oe.length) && ((_e = 0), (ve = !1), (oe = null)),
        ((ye.innerHTML && Ne.innerHTML == null) || (ye.textContent && Ne.textContent == null)) && u(de, ""),
        oe ? R(T.dynamicChildren, oe, de, K, ee, uo(N, se), ae) : ve || k(T, N, de, null, K, ee, uo(N, se), ae, !1),
        _e > 0)
      ) {
        if (_e & 16) I(de, ye, Ne, K, se);
        else if (
          (_e & 2 && ye.class !== Ne.class && r(de, "class", null, Ne.class, se),
          _e & 4 && r(de, "style", ye.style, Ne.style, se),
          _e & 8)
        ) {
          const Je = N.dynamicProps;
          for (let $e = 0; $e < Je.length; $e++) {
            const ze = Je[$e],
              pe = ye[ze],
              ot = Ne[ze];
            (ot !== pe || ze === "value") && r(de, ze, pe, ot, se, K);
          }
        }
        _e & 1 && T.children !== N.children && u(de, N.children);
      } else !ve && oe == null && I(de, ye, Ne, K, se);
      ((P = Ne.onVnodeUpdated) || Ie) &&
        sn(() => {
          (P && Gn(P, K, N, T), Ie && Qi(N, T, K, "updated"));
        }, ee);
    },
    R = (T, N, K, ee, se, ae, ve) => {
      for (let de = 0; de < N.length; de++) {
        const _e = T[de],
          oe = N[de],
          Ie = _e.el || pr(_e),
          ye = Ie && (_e.type === St || !Js(_e, oe) || _e.shapeFlag & 198) ? f(Ie) : K;
        x(_e, oe, ye, null, ee, se, ae, ve, !0);
      }
    },
    I = (T, N, K, ee, se) => {
      if (N !== K) {
        if (N !== Tt) for (const ae in N) !or(ae) && !(ae in K) && r(T, ae, N[ae], null, se, ee);
        for (const ae in K) {
          if (or(ae)) continue;
          const ve = K[ae],
            de = N[ae];
          ve !== de && ae !== "value" && r(T, ae, de, ve, se, ee);
        }
        "value" in K && r(T, "value", N.value, K.value, se);
      }
    },
    G = (T, N, K, ee, se, ae, ve, de, _e) => {
      const oe = (N.el = T ? T.el : o("")),
        Ie = (N.anchor = T ? T.anchor : o(""));
      let { patchFlag: ye, dynamicChildren: Ne, slotScopeIds: P } = N;
      (P && (de = de ? de.concat(P) : P),
        T == null
          ? (i(oe, K, ee), i(Ie, K, ee), S(N.children || [], K, Ie, se, ae, ve, de, _e))
          : ye > 0 && ye & 64 && Ne && T.dynamicChildren && T.dynamicChildren.length === Ne.length
            ? (R(T.dynamicChildren, Ne, K, se, ae, ve, de), (N.key != null || (se && N === se.subTree)) && vf(T, N, !0))
            : k(T, N, K, Ie, se, ae, ve, de, _e));
    },
    X = (T, N, K, ee, se, ae, ve, de, _e) => {
      ((N.slotScopeIds = de),
        T == null
          ? N.shapeFlag & 512
            ? se.ctx.activate(N, K, ee, ve, _e)
            : L(N, K, ee, se, ae, ve, _e)
          : Y(T, N, _e));
    },
    L = (T, N, K, ee, se, ae, ve) => {
      const de = (T.component = Em(T, ee, se));
      if ((sc(T) && (de.ctx.renderer = Ye), Tm(de, !1, ve), de.asyncDep)) {
        if ((se && se.registerDep(de, Q, ve, ae), !T.el)) {
          const _e = (de.subTree = jn(Hn));
          (m(null, _e, N, K), (T.placeholder = _e.el));
        }
      } else Q(de, T, N, K, se, ae, ve);
    },
    Y = (T, N, K) => {
      const ee = (N.component = T.component);
      if (sm(T, N, K))
        if (ee.asyncDep && !ee.asyncResolved) {
          ((N.el = T.el), (N.placeholder = T.placeholder), B(ee, N, K));
          return;
        } else ((ee.next = N), ee.update());
      else ((N.el = T.el), (N.placeholder = T.placeholder), (ee.vnode = N));
    },
    Q = (T, N, K, ee, se, ae, ve) => {
      const de = () => {
        if (T.isMounted) {
          let { next: ye, bu: Ne, u: P, parent: Je, vnode: $e } = T;
          {
            const qe = xf(T);
            if (qe) {
              (ye && ((ye.el = $e.el), B(T, ye, ve)),
                qe.asyncDep.then(() => {
                  const A = () => {
                    T.job.flags & 8 || (se && se.pendingBranch ? sn(A, se) : oe());
                  };
                  ((A.flags = 48), sn(A, se));
                }));
              return;
            }
          }
          let ze = ye,
            pe;
          (ji(T, !1),
            ye ? ((ye.el = $e.el), B(T, ye, ve)) : (ye = $e),
            Ne && da(Ne),
            (pe = ye.props && ye.props.onVnodeBeforeUpdate) && Gn(pe, Je, ye, $e),
            ji(T, !0));
          const ot = $c(T),
            He = T.subTree;
          ((T.subTree = ot),
            x(He, ot, f(He.el || pr(He)), We(He), T, se, ae),
            (ye.el = ot.el),
            ze === null && rm(T, ot.el),
            P && sn(P, se),
            (pe = ye.props && ye.props.onVnodeUpdated) && sn(() => Gn(pe, Je, ye, $e), se));
        } else {
          let ye;
          const { el: Ne, props: P } = N,
            { bm: Je, m: $e, parent: ze, root: pe, type: ot } = T,
            He = fr(N);
          (ji(T, !1), Je && da(Je), !He && (ye = P && P.onVnodeBeforeMount) && Gn(ye, ze, N), ji(T, !0));
          {
            pe.ce && pe.ce._hasShadowRoot() && pe.ce._injectChildStyle(ot, T.parent ? T.parent.type : void 0);
            const qe = (T.subTree = $c(T));
            (x(null, qe, K, ee, T, se, ae), (N.el = qe.el));
          }
          if (($e && sn($e, se), !He && (ye = P && P.onVnodeMounted))) {
            const qe = N;
            sn(() => Gn(ye, ze, qe), se);
          }
          ((N.shapeFlag & 256 || (ze && fr(ze.vnode) && ze.vnode.shapeFlag & 256)) && T.a && sn(T.a, se),
            (T.isMounted = !0),
            (N = K = ee = null));
        }
      };
      T.scope.on();
      const _e = (T.effect = new Ch(de));
      T.scope.off();
      const oe = (T.update = _e.run.bind(_e)),
        Ie = (T.job = _e.runIfDirty.bind(_e));
      ((Ie.i = T), (Ie.id = T.uid), (_e.scheduler = () => ic(Ie)), ji(T, !0), oe());
    },
    B = (T, N, K) => {
      N.component = T;
      const ee = T.vnode.props;
      ((T.vnode = N), (T.next = null), om(T, N.props, ee, K), hm(T, N.children, K), ni(), Yh(T), ii());
    },
    k = (T, N, K, ee, se, ae, ve, de, _e = !1) => {
      const oe = T && T.children,
        Ie = T ? T.shapeFlag : 0,
        ye = N.children,
        { patchFlag: Ne, shapeFlag: P } = N;
      if (Ne > 0) {
        if (Ne & 128) {
          V(oe, ye, K, ee, se, ae, ve, de, _e);
          return;
        } else if (Ne & 256) {
          U(oe, ye, K, ee, se, ae, ve, de, _e);
          return;
        }
      }
      P & 8
        ? (Ie & 16 && De(oe, se, ae), ye !== oe && u(K, ye))
        : Ie & 16
          ? P & 16
            ? V(oe, ye, K, ee, se, ae, ve, de, _e)
            : De(oe, se, ae, !0)
          : (Ie & 8 && u(K, ""), P & 16 && S(ye, K, ee, se, ae, ve, de, _e));
    },
    U = (T, N, K, ee, se, ae, ve, de, _e) => {
      ((T = T || rs), (N = N || rs));
      const oe = T.length,
        Ie = N.length,
        ye = Math.min(oe, Ie);
      let Ne;
      for (Ne = 0; Ne < ye; Ne++) {
        const P = (N[Ne] = _e ? vi(N[Ne]) : qn(N[Ne]));
        x(T[Ne], P, K, null, se, ae, ve, de, _e);
      }
      oe > Ie ? De(T, se, ae, !0, !1, ye) : S(N, K, ee, se, ae, ve, de, _e, ye);
    },
    V = (T, N, K, ee, se, ae, ve, de, _e) => {
      let oe = 0;
      const Ie = N.length;
      let ye = T.length - 1,
        Ne = Ie - 1;
      for (; oe <= ye && oe <= Ne; ) {
        const P = T[oe],
          Je = (N[oe] = _e ? vi(N[oe]) : qn(N[oe]));
        if (Js(P, Je)) x(P, Je, K, null, se, ae, ve, de, _e);
        else break;
        oe++;
      }
      for (; oe <= ye && oe <= Ne; ) {
        const P = T[ye],
          Je = (N[Ne] = _e ? vi(N[Ne]) : qn(N[Ne]));
        if (Js(P, Je)) x(P, Je, K, null, se, ae, ve, de, _e);
        else break;
        (ye--, Ne--);
      }
      if (oe > ye) {
        if (oe <= Ne) {
          const P = Ne + 1,
            Je = P < Ie ? N[P].el : ee;
          for (; oe <= Ne; ) (x(null, (N[oe] = _e ? vi(N[oe]) : qn(N[oe])), K, Je, se, ae, ve, de, _e), oe++);
        }
      } else if (oe > Ne) for (; oe <= ye; ) (xe(T[oe], se, ae, !0), oe++);
      else {
        const P = oe,
          Je = oe,
          $e = new Map();
        for (oe = Je; oe <= Ne; oe++) {
          const W = (N[oe] = _e ? vi(N[oe]) : qn(N[oe]));
          W.key != null && $e.set(W.key, oe);
        }
        let ze,
          pe = 0;
        const ot = Ne - Je + 1;
        let He = !1,
          qe = 0;
        const A = new Array(ot);
        for (oe = 0; oe < ot; oe++) A[oe] = 0;
        for (oe = P; oe <= ye; oe++) {
          const W = T[oe];
          if (pe >= ot) {
            xe(W, se, ae, !0);
            continue;
          }
          let fe;
          if (W.key != null) fe = $e.get(W.key);
          else
            for (ze = Je; ze <= Ne; ze++)
              if (A[ze - Je] === 0 && Js(W, N[ze])) {
                fe = ze;
                break;
              }
          fe === void 0
            ? xe(W, se, ae, !0)
            : ((A[fe - Je] = oe + 1), fe >= qe ? (qe = fe) : (He = !0), x(W, N[fe], K, null, se, ae, ve, de, _e), pe++);
        }
        const v = He ? mm(A) : rs;
        for (ze = v.length - 1, oe = ot - 1; oe >= 0; oe--) {
          const W = Je + oe,
            fe = N[W],
            he = N[W + 1],
            Se = W + 1 < Ie ? he.el || pr(he) : ee;
          A[oe] === 0
            ? x(null, fe, K, Se, se, ae, ve, de, _e)
            : He && (ze < 0 || oe !== v[ze] ? ue(fe, K, Se, 2) : ze--);
        }
      }
    },
    ue = (T, N, K, ee, se = null) => {
      const { el: ae, type: ve, transition: de, children: _e, shapeFlag: oe } = T;
      if (oe & 6) {
        ue(T.component.subTree, N, K, ee);
        return;
      }
      if (oe & 128) {
        T.suspense.move(N, K, ee);
        return;
      }
      if (oe & 64) {
        ve.move(T, N, K, Ye);
        return;
      }
      if (ve === St) {
        i(ae, N, K);
        for (let ye = 0; ye < _e.length; ye++) ue(_e[ye], N, K, ee);
        i(T.anchor, N, K);
        return;
      }
      if (ve === ga) {
        w(T, N, K);
        return;
      }
      if (ee !== 2 && oe & 1 && de)
        if (ee === 0)
          de.persisted && !ae[lo] ? i(ae, N, K) : (de.beforeEnter(ae), i(ae, N, K), sn(() => de.enter(ae), se));
        else {
          const { leave: ye, delayLeave: Ne, afterLeave: P } = de,
            Je = () => {
              T.ctx.isUnmounted ? s(ae) : i(ae, N, K);
            },
            $e = () => {
              const ze = ae._isLeaving || !!ae[lo];
              (ae._isLeaving && ae[lo](!0),
                de.persisted && !ze
                  ? Je()
                  : ye(ae, () => {
                      (Je(), P && P());
                    }));
            };
          Ne ? Ne(ae, Je, $e) : $e();
        }
      else i(ae, N, K);
    },
    xe = (T, N, K, ee = !1, se = !1) => {
      const {
        type: ae,
        props: ve,
        ref: de,
        children: _e,
        dynamicChildren: oe,
        shapeFlag: Ie,
        patchFlag: ye,
        dirs: Ne,
        cacheIndex: P,
        memo: Je,
      } = T;
      if (
        ((ye === -2 || (oe && oe.hasOnce)) && (se = !1),
        de != null && (ni(), hr(de, null, K, T, !0), ii()),
        P != null && (!T.ctx || T.ctx === N) && (N.renderCache[P] = void 0),
        Ie & 256 && N.ctx.deactivate(T))
      )
        return;
      const $e = Ie & 1 && Ne,
        ze = !fr(T);
      let pe;
      if ((ze && (pe = ve && ve.onVnodeBeforeUnmount) && Gn(pe, N, T), Ie & 6)) Ae(T.component, K, ee);
      else {
        if (Ie & 128) {
          T.suspense.unmount(K, ee);
          return;
        }
        ($e && Qi(T, null, N, "beforeUnmount"),
          Ie & 64
            ? T.type.remove(T, N, K, Ye, ee)
            : oe && !oe.hasOnce && (ae !== St || (ye > 0 && ye & 64))
              ? De(oe, N, K, !1, !0)
              : ((ae === St && ye & 384) || (!se && Ie & 16)) && De(_e, N, K),
          ee && Be(T));
      }
      const ot = Je != null && P == null;
      ((ze && (pe = ve && ve.onVnodeUnmounted)) || $e || ot) &&
        sn(() => {
          (pe && Gn(pe, N, T), $e && Qi(T, null, N, "unmounted"), ot && (T.el = null));
        }, K);
    },
    Be = (T) => {
      const { type: N, el: K, anchor: ee, transition: se } = T,
        ae = N === St;
      if (ae && !se) {
        re(K, ee);
        return;
      }
      if (N === ga) {
        (y(T), se && !se.persisted && se.afterLeave && se.afterLeave());
        return;
      }
      const ve = ae ? Jo(T) : T,
        de = () => {
          (ae ? f(K) && re(K, ee) : s(K), se && !se.persisted && se.afterLeave && se.afterLeave());
        };
      if (ve && ve.shapeFlag & 1 && se && !se.persisted) {
        const { leave: _e, delayLeave: oe } = se,
          Ie = ve.el,
          ye = () => _e(Ie, de);
        oe ? oe(Ie, de, ye) : ye();
      } else de();
    },
    re = (T, N) => {
      let K;
      for (; T !== N; ) ((K = h(T)), s(T), (T = K));
      s(N);
    },
    Ae = (T, N, K) => {
      const { bum: ee, scope: se, job: ae, subTree: ve, um: de, m: _e, a: oe } = T;
      (Jc(_e),
        Jc(oe),
        ee && da(ee),
        se.stop(),
        ae ? ((ae.flags |= 8), xe(ve, T, N, K)) : ve && ((ve.transition = T.vnode.transition), xe(ve, T, N, K)),
        de && sn(de, N));
      const Ie = () => {
        T.isUnmounted = !0;
      };
      ((Ie.flags = 16), sn(Ie, N));
    },
    De = (T, N, K, ee = !1, se = !1, ae = 0) => {
      for (let ve = ae; ve < T.length; ve++) xe(T[ve], N, K, ee, se);
    },
    We = (T) => {
      if (T.shapeFlag & 6) return We(T.component.subTree);
      if (T.shapeFlag & 128) return T.suspense.next();
      const N = h(T.anchor || T.el),
        K = N && N[Lp];
      return K ? h(K) : N;
    },
    Le = (T, N, K) => {
      const ee = T && N._vnode ? void 0 : T && T.component ? T.component.uid : ym();
      bp(() => {
        (T == null ? N._vnode && xe(N._vnode, null, null, !0) : x(N._vnode || null, T, N, null, null, null, K),
          (N._vnode = T));
      }, ee);
    },
    Ye = { p: x, um: xe, m: ue, r: Be, mt: L, mc: S, pc: k, pbc: R, n: We, o: n };
  return { render: Le, hydrate: void 0, createApp: Qp(Le) };
}
function uo({ type: n, props: e }, t) {
  return (t === "svg" && n === "foreignObject") ||
    (t === "mathml" && n === "annotation-xml" && e && e.encoding && e.encoding.includes("html"))
    ? void 0
    : t;
}
function ji({ effect: n, job: e }, t) {
  t ? ((n.flags |= 32), (e.flags |= 4)) : ((n.flags &= -33), (e.flags &= -5));
}
function pm(n, e) {
  return (!n || (n && !n.pendingBranch)) && e && !e.persisted;
}
function vf(n, e, t = !1) {
  const i = n.children,
    s = e.children;
  if (je(i) && je(s))
    for (let r = 0; r < i.length; r++) {
      const a = i[r];
      let o = s[r];
      (o.shapeFlag & 1 &&
        !o.dynamicChildren &&
        ((o.patchFlag <= 0 || o.patchFlag === 32) && ((o = s[r] = vi(s[r])), (o.el = a.el)),
        !t && o.patchFlag !== -2 && vf(a, o)),
        o.type === Za && (o.patchFlag === -1 && (o = s[r] = vi(o)), (o.el = a.el)),
        o.type === Hn && !o.el && (o.el = a.el));
    }
}
function mm(n) {
  const e = n.slice(),
    t = [0];
  let i, s, r, a, o;
  const l = n.length;
  for (i = 0; i < l; i++) {
    const c = n[i];
    if (c !== 0) {
      if (((s = t[t.length - 1]), n[s] < c)) {
        ((e[i] = s), t.push(i));
        continue;
      }
      for (r = 0, a = t.length - 1; r < a; ) ((o = (r + a) >> 1), n[t[o]] < c ? (r = o + 1) : (a = o));
      c < n[t[r]] && (r > 0 && (e[i] = t[r - 1]), (t[r] = i));
    }
  }
  for (r = t.length, a = t[r - 1]; r-- > 0; ) ((t[r] = a), (a = e[a]));
  return t;
}
function xf(n) {
  const e = n.subTree.component;
  if (e) return e.asyncDep && !e.asyncResolved ? e : xf(e);
}
function Jc(n) {
  if (n) for (let e = 0; e < n.length; e++) n[e].flags |= 8;
}
function pr(n) {
  if (n.placeholder) return n.placeholder;
  const e = n.component;
  if (e) return pr(e.subTree);
  const t = n.suspense;
  return t && t.activeBranch ? pr(t.activeBranch) : null;
}
const Mf = (n) => n.__isSuspense,
  gm = Symbol("_deferredEnter");
function _m(n, e) {
  e && e.pendingBranch ? (je(n) ? e.effects.push(...n) : e.effects.push(n)) : Ep(n);
}
const St = Symbol.for("v-fgt"),
  Za = Symbol.for("v-txt"),
  Hn = Symbol.for("v-cmt"),
  ga = Symbol.for("v-stc"),
  cs = [];
let _n = null;
function Qe(n = !1) {
  cs.push((_n = n ? null : []));
}
function Sf() {
  (cs.pop(), (_n = cs[cs.length - 1] || null));
}
let yr = 1;
function Qc(n, e = !1) {
  ((yr += n), n < 0 && _n && e && (_n.hasOnce = !0));
}
function yf(n) {
  return ((n.dynamicChildren = yr > 0 ? _n || rs : null), Sf(), yr > 0 && _n && _n.push(n), n);
}
function et(n, e, t, i, s, r) {
  return yf(H(n, e, t, i, s, r, !0));
}
function Ef(n, e, t, i, s) {
  return yf(jn(n, e, t, i, s, !0));
}
function cc(n) {
  return n ? n.__v_isVNode === !0 : !1;
}
function Js(n, e) {
  return n.type === e.type && n.key === e.key;
}
const bf = ({ key: n }) => n ?? null,
  _a = ({ ref: n, ref_key: e, ref_for: t }) => (
    typeof n == "number" && (n = "" + n),
    n != null ? (It(n) || Qt(n) || it(n) ? { i: yn, r: n, k: e, f: !!t } : n) : null
  );
function H(n, e = null, t = null, i = 0, s = null, r = n === St ? 0 : 1, a = !1, o = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: n,
    props: e,
    key: e && bf(e),
    ref: e && _a(e),
    scopeId: Zh,
    slotScopeIds: null,
    children: t,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: r,
    patchFlag: i,
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: yn,
  };
  return (
    o ? (La(l, t), r & 128 && n.normalize(l)) : t && (l.shapeFlag |= It(t) ? 8 : 16),
    yr > 0 && !a && _n && (l.patchFlag > 0 || r & 6) && l.patchFlag !== 32 && _n.push(l),
    l
  );
}
const jn = vm;
function vm(n, e = null, t = null, i = 0, s = null, r = !1) {
  if (((!n || n === Wp) && (n = Hn), cc(n))) {
    const o = Bs(n, e, !0);
    return (
      t && La(o, t),
      yr > 0 && !r && _n && (o.shapeFlag & 6 ? (_n[_n.indexOf(n)] = o) : _n.push(o)),
      (o.patchFlag = -2),
      o
    );
  }
  if ((Cm(n) && (n = n.__vccOpts), e)) {
    e = xm(e);
    let { class: o, style: l } = e;
    (o && !It(o) && (e.class = In(o)), Et(l) && (nc(l) && !je(l) && (l = Bt({}, l)), (e.style = Mn(l))));
  }
  const a = It(n) ? 1 : Mf(n) ? 128 : $a(n) ? 64 : Et(n) ? 4 : it(n) ? 2 : 0;
  return H(n, e, t, i, s, a, r, !0);
}
function xm(n) {
  return n ? (nc(n) ? Bt({}, n) : ff(n) ? Bt({}, n[Rf] || n) : n) : null;
}
function Bs(n, e, t = !1, i = !1) {
  const { props: s, ref: r, patchFlag: a, children: o, transition: l } = n,
    c = e ? Mm(s || {}, e) : s,
    u = {
      __v_isVNode: !0,
      __v_skip: !0,
      type: n.type,
      props: c,
      key: c && bf(c),
      ref: e && e.ref ? (t && r ? (je(r) ? r.concat(_a(e)) : [r, _a(e)]) : _a(e)) : r,
      scopeId: n.scopeId,
      slotScopeIds: n.slotScopeIds,
      children: o,
      target: n.target,
      targetStart: n.targetStart,
      targetAnchor: n.targetAnchor,
      staticCount: n.staticCount,
      shapeFlag: n.shapeFlag,
      patchFlag: e && n.type !== St ? (a === -1 ? 16 : a | 16) : a,
      dynamicProps: n.dynamicProps,
      dynamicChildren: n.dynamicChildren,
      appContext: n.appContext,
      dirs: n.dirs,
      transition: l,
      component: n.component,
      suspense: n.suspense,
      ssContent: n.ssContent && Bs(n.ssContent),
      ssFallback: n.ssFallback && Bs(n.ssFallback),
      placeholder: n.placeholder,
      el: n.el,
      anchor: n.anchor,
      ctx: n.ctx,
      ce: n.ce,
      cacheIndex: n.cacheIndex,
    };
  return (l && i && ur(u, l.clone(u)), u);
}
function Sn(n = " ", e = 0) {
  return jn(Za, null, n, e);
}
function jc(n, e) {
  const t = jn(ga, null, n);
  return ((t.staticCount = e), t);
}
function vn(n = "", e = !1) {
  return e ? (Qe(), Ef(Hn, null, n)) : jn(Hn, null, n);
}
function qn(n) {
  return n == null || typeof n == "boolean"
    ? jn(Hn)
    : je(n)
      ? jn(St, null, n.slice())
      : cc(n)
        ? vi(n)
        : jn(Za, null, String(n));
}
function vi(n) {
  return (n.el === null && n.patchFlag !== -1) || n.memo ? n : Bs(n);
}
function La(n, e) {
  let t = 0;
  const { shapeFlag: i } = n;
  if (e == null) e = null;
  else if (je(e)) t = 16;
  else if (typeof e == "object")
    if (i & 65) {
      const s = e.default;
      s && (s._c && (s._d = !1), La(n, s()), s._c && (s._d = !0));
      return;
    } else {
      t = 32;
      const s = e._;
      !s && !ff(e)
        ? (e._ctx = yn)
        : s === 3 && yn && (yn.slots._ === 1 ? (e._ = 1) : ((e._ = 2), (n.patchFlag |= 1024)));
    }
  else if (it(e)) {
    if (i & 65) {
      La(n, { default: e });
      return;
    }
    ((e = { default: e, _ctx: yn }), (t = 32));
  } else ((e = String(e)), i & 64 ? ((t = 16), (e = [Sn(e)])) : (t = 8));
  ((n.children = e), (n.shapeFlag |= t));
}
function Mm(...n) {
  const e = {};
  for (let t = 0; t < n.length; t++) {
    const i = n[t];
    for (const s in i)
      if (s === "class") e.class !== i.class && (e.class = In([e.class, i.class]));
      else if (s === "style") e.style = Mn([e.style, i.style]);
      else if (Ga(s)) {
        const r = e[s],
          a = i[s];
        a && r !== a && !(je(r) && r.includes(a))
          ? (e[s] = r ? [].concat(r, a) : a)
          : a == null && r == null && !ka(s) && (e[s] = a);
      } else s !== "" && (e[s] = i[s]);
  }
  return e;
}
function Gn(n, e, t, i = null) {
  zn(n, e, 7, [t, i]);
}
const Sm = af();
let Tf = 0;
function ym() {
  return Tf;
}
function Em(n, e, t) {
  const i = n.type,
    s = (e ? e.appContext : n.appContext) || Sm,
    r = {
      uid: Tf++,
      vnode: n,
      type: i,
      parent: e,
      appContext: s,
      root: null,
      next: null,
      subTree: null,
      effect: null,
      update: null,
      job: null,
      scope: new $d(!0),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: e ? e.provides : Object.create(s.provides),
      ids: e ? e.ids : ["", 0, 0],
      accessCache: null,
      renderCache: [],
      components: null,
      directives: null,
      propsOptions: pf(i, s),
      emitsOptions: of(i, s),
      emit: null,
      emitted: null,
      propsDefaults: Tt,
      inheritAttrs: i.inheritAttrs,
      ctx: Tt,
      data: Tt,
      props: Tt,
      attrs: Tt,
      slots: Tt,
      refs: Tt,
      setupState: Tt,
      setupContext: null,
      suspense: t,
      suspenseId: t ? t.pendingId : 0,
      asyncDep: null,
      asyncResolved: !1,
      isMounted: !1,
      isUnmounted: !1,
      isDeactivated: !1,
      bc: null,
      c: null,
      bm: null,
      m: null,
      bu: null,
      u: null,
      um: null,
      bum: null,
      da: null,
      a: null,
      rtg: null,
      rtc: null,
      ec: null,
      sp: null,
    };
  return ((r.ctx = { _: r }), (r.root = e ? e.root : r), (r.emit = em.bind(null, r)), n.ce && n.ce(r), r);
}
let on = null;
const bm = () => on || yn;
let Da, Er;
{
  const n = Wa(),
    e = (t, i) => {
      let s;
      return (
        (s = n[t]) || (s = n[t] = []),
        s.push(i),
        (r) => {
          s.length > 1 ? s.forEach((a) => a(r)) : s[0](r);
        }
      );
    };
  ((Da = e("__VUE_INSTANCE_SETTERS__", (t) => (on = t))), (Er = e("__VUE_SSR_SETTERS__", (t) => (br = t))));
}
const Dr = (n) => {
    const e = on;
    return (
      Da(n),
      n.scope.on(),
      () => {
        (n.scope.off(), Da(e));
      }
    );
  },
  eu = () => {
    (on && on.scope.off(), Da(null));
  };
function Af(n) {
  return n.vnode.shapeFlag & 4;
}
let br = !1;
function Tm(n, e = !1, t = !1) {
  e && Er(e);
  const { props: i, children: s } = n.vnode,
    r = Af(n);
  (am(n, i, r, e), um(n, s, t || e));
  const a = r ? Am(n, e) : void 0;
  return (e && Er(!1), a);
}
function Am(n, e) {
  const t = n.type;
  ((n.accessCache = Object.create(null)), (n.proxy = new Proxy(n.ctx, Xp)));
  const { setup: i } = t;
  if (i) {
    ni();
    const s = (n.setupContext = i.length > 1 ? Rm(n) : null),
      r = Dr(n),
      a = Lr(i, n, 0, [n.props, s]),
      o = Sh(a);
    if ((ii(), r(), (o || n.sp) && !fr(n) && tf(n), o)) {
      if ((a.then(eu, eu), e))
        return a
          .then((l) => {
            Er(!0);
            try {
              tu(n, l, e);
            } finally {
              Er(!1);
            }
          })
          .catch((l) => {
            (Ya(l, n, 0, void 0, !0), (n.ssrRender = (c, u) => u("<!---->")));
          });
      n.asyncDep = a;
    } else tu(n, a);
  } else wf(n);
}
function tu(n, e, t) {
  (it(e) ? (n.type.__ssrInlineRender ? (n.ssrRender = e) : (n.render = e)) : Et(e) && (n.setupState = Wh(e)), wf(n));
}
function wf(n, e, t) {
  const i = n.type;
  n.render || (n.render = i.render || Qn);
  {
    const s = Dr(n);
    ni();
    try {
      qp(n);
    } finally {
      (ii(), s());
    }
  }
}
const Rf = Symbol(),
  wm = {
    get(n, e) {
      return (Jt(n, "get", ""), e === Rf ? n : n[e]);
    },
  };
function Rm(n) {
  const e = (t) => {
    n.exposed = t || {};
  };
  return { attrs: new Proxy(n.attrs, wm), slots: n.slots, emit: n.emit, expose: e };
}
function Ja(n) {
  return n.exposed
    ? n.exposeProxy ||
        (n.exposeProxy = new Proxy(Wh(dp(n.exposed)), {
          get(e, t) {
            if (t in e) return e[t];
            if (t in dr) return dr[t](n);
          },
          has(e, t) {
            return t in e || t in dr;
          },
        }))
    : n.proxy;
}
function Cm(n) {
  return it(n) && "__vccOpts" in n;
}
const Is = (n, e) => vp(n, e, br),
  Pm = "3.5.46";
/**
 * @vue/runtime-dom v3.5.46
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ let nl;
const nu = typeof window < "u" && window.trustedTypes;
if (nu)
  try {
    nl = nu.createPolicy("vue", { createHTML: (n) => n });
  } catch {}
const Cf = nl ? (n) => nl.createHTML(n) : (n) => n,
  Lm = "http://www.w3.org/2000/svg",
  Dm = "http://www.w3.org/1998/Math/MathML",
  _i = typeof document < "u" ? document : null,
  iu = _i && _i.createElement("template"),
  Im = {
    insert: (n, e, t) => {
      e.insertBefore(n, t || null);
    },
    remove: (n) => {
      const e = n.parentNode;
      e && e.removeChild(n);
    },
    createElement: (n, e, t, i) => {
      const s =
        e === "svg"
          ? _i.createElementNS(Lm, n)
          : e === "mathml"
            ? _i.createElementNS(Dm, n)
            : t
              ? _i.createElement(n, { is: t })
              : _i.createElement(n);
      return (n === "select" && i && i.multiple != null && s.setAttribute("multiple", i.multiple), s);
    },
    createText: (n) => _i.createTextNode(n),
    createComment: (n) => _i.createComment(n),
    setText: (n, e) => {
      n.nodeValue = e;
    },
    setElementText: (n, e) => {
      n.textContent = e;
    },
    parentNode: (n) => n.parentNode,
    nextSibling: (n) => n.nextSibling,
    querySelector: (n) => _i.querySelector(n),
    setScopeId(n, e) {
      n.setAttribute(e, "");
    },
    insertStaticContent(n, e, t, i, s, r) {
      const a = t ? t.previousSibling : e.lastChild;
      if (s && (s === r || s.nextSibling))
        for (; e.insertBefore(s.cloneNode(!0), t), !(s === r || !(s = s.nextSibling)); );
      else {
        iu.innerHTML = Cf(i === "svg" ? `<svg>${n}</svg>` : i === "mathml" ? `<math>${n}</math>` : n);
        const o = iu.content;
        if (i === "svg" || i === "mathml") {
          const l = o.firstChild;
          for (; l.firstChild; ) o.appendChild(l.firstChild);
          o.removeChild(l);
        }
        e.insertBefore(o, t);
      }
      return [a ? a.nextSibling : e.firstChild, t ? t.previousSibling : e.lastChild];
    },
  },
  Nm = Symbol("_vtc");
function Um(n, e, t) {
  const i = n[Nm];
  (i && (e = (e ? [e, ...i] : [...i]).join(" ")),
    e == null ? n.removeAttribute("class") : t ? n.setAttribute("class", e) : (n.className = e));
}
const su = Symbol("_vod"),
  Fm = Symbol("_vsh"),
  Om = Symbol(""),
  Bm = /(?:^|;)\s*display\s*:/;
function zm(n, e, t) {
  const i = n.style,
    s = It(t);
  let r = !1;
  if (t && !s) {
    if (e)
      if (It(e))
        for (const a of e.split(";")) {
          const o = a.slice(0, a.indexOf(":")).trim();
          t[o] == null && sr(i, o, "");
        }
      else for (const a in e) t[a] == null && sr(i, a, "");
    for (const a in t) {
      a === "display" && (r = !0);
      const o = t[a];
      o != null ? Gm(n, a, !It(e) && e ? e[a] : void 0, o) || sr(i, a, o) : sr(i, a, "");
    }
  } else if (s) {
    if (e !== t) {
      const a = i[Om];
      (a && (t += ";" + a), (i.cssText = t), (r = Bm.test(t)));
    }
  } else e && n.removeAttribute("style");
  su in n && ((!s || e !== t) && (n[su] = r ? i.display : ""), n[Fm] && (i.display = "none"));
}
const Gr = /\s*!important$/;
function sr(n, e, t) {
  if (je(t)) t.forEach((i) => sr(n, e, i));
  else if ((t == null && (t = ""), e.startsWith("--")))
    Gr.test(t) ? n.setProperty(e, t.replace(Gr, ""), "important") : n.setProperty(e, t);
  else {
    const i = Hm(n, e);
    Gr.test(t) ? n.setProperty(qi(i), t.replace(Gr, ""), "important") : (n[i] = t);
  }
}
const ru = ["Webkit", "Moz", "ms"],
  ho = {};
function Hm(n, e) {
  const t = ho[e];
  if (t) return t;
  let i = On(e);
  if (i !== "filter" && i in n) return (ho[e] = i);
  i = bh(i);
  for (let s = 0; s < ru.length; s++) {
    const r = ru[s] + i;
    if (r in n) return (ho[e] = r);
  }
  return e;
}
function Gm(n, e, t, i) {
  return n.tagName === "TEXTAREA" && (e === "width" || e === "height") && It(i) && t === i;
}
const au = "http://www.w3.org/1999/xlink";
function ou(n, e, t, i, s, r = Xd(e)) {
  i && e.startsWith("xlink:")
    ? t == null
      ? n.removeAttributeNS(au, e.slice(6, e.length))
      : n.setAttributeNS(au, e, t)
    : t == null || (r && !Ah(t))
      ? n.removeAttribute(e)
      : n.setAttribute(e, r ? "" : ti(t) ? String(t) : t);
}
function lu(n, e, t, i, s) {
  if (e === "innerHTML" || e === "textContent") {
    t != null && (n[e] = e === "innerHTML" ? Cf(t) : t);
    return;
  }
  const r = n.tagName;
  if (e === "value" && r !== "PROGRESS" && !r.includes("-")) {
    const o = r === "OPTION" ? n.getAttribute("value") || "" : n.value,
      l = t == null ? (n.type === "checkbox" ? "on" : "") : String(t);
    ((o !== l || !("_value" in n)) && (n.value = l), t == null && n.removeAttribute(e), (n._value = t));
    return;
  }
  let a = !1;
  if (t === "" || t == null) {
    const o = typeof n[e];
    o === "boolean"
      ? (t = Ah(t))
      : t == null && o === "string"
        ? ((t = ""), (a = !0))
        : o === "number" && ((t = 0), (a = !0));
  }
  try {
    n[e] = t;
  } catch {}
  a && n.removeAttribute(s || e);
}
function Cs(n, e, t, i) {
  n.addEventListener(e, t, i);
}
function km(n, e, t, i) {
  n.removeEventListener(e, t, i);
}
const cu = Symbol("_vei");
function Vm(n, e, t, i, s = null) {
  const r = n[cu] || (n[cu] = {}),
    a = r[e];
  if (i && a) a.value = i;
  else {
    const [o, l] = qm(e);
    if (i) {
      const c = (r[e] = Km(i, s));
      Cs(n, o, c, l);
    } else a && (km(n, o, a, l), (r[e] = void 0));
  }
}
const Wm = /(Once|Passive|Capture)$/,
  Xm = /^on:?(?:Once|Passive|Capture)$/;
function qm(n) {
  let e, t;
  for (; (t = n.match(Wm)) && !Xm.test(n); )
    (e || (e = {}), (n = n.slice(0, n.length - t[1].length)), (e[t[1].toLowerCase()] = !0));
  return [n[2] === ":" ? n.slice(3) : qi(n.slice(2)), e];
}
let fo = 0;
const Ym = Promise.resolve(),
  $m = () => fo || (Ym.then(() => (fo = 0)), (fo = Date.now()));
function Km(n, e) {
  const t = (i) => {
    if (!i._vts) i._vts = Date.now();
    else if (i._vts <= t.attached) return;
    const s = t.value;
    if (je(s)) {
      const r = i.stopImmediatePropagation;
      i.stopImmediatePropagation = () => {
        (r.call(i), (i._stopped = !0));
      };
      const a = s.slice(),
        o = [i];
      for (let l = 0; l < a.length && !i._stopped; l++) {
        const c = a[l];
        c && zn(c, e, 5, o);
      }
    } else zn(s, e, 5, [i]);
  };
  return ((t.value = n), (t.attached = $m()), t);
}
const uu = (n) => n.charCodeAt(0) === 111 && n.charCodeAt(1) === 110 && n.charCodeAt(2) > 96 && n.charCodeAt(2) < 123,
  Zm = (n, e, t, i, s, r) => {
    const a = s === "svg";
    e === "class"
      ? Um(n, i, a)
      : e === "style"
        ? zm(n, t, i)
        : Ga(e)
          ? ka(e) || Vm(n, e, t, i, r)
          : (e[0] === "." ? ((e = e.slice(1)), !0) : e[0] === "^" ? ((e = e.slice(1)), !1) : Jm(n, e, i, a))
            ? (lu(n, e, i),
              !n.tagName.includes("-") &&
                (e === "value" || e === "checked" || e === "selected") &&
                ou(n, e, i, a, r, e !== "value"))
            : n._isVueCE && (Qm(n, e) || (n._def.__asyncLoader && (/[A-Z]/.test(e) || !It(i))))
              ? lu(n, On(e), i, r, e)
              : (e === "true-value" ? (n._trueValue = i) : e === "false-value" && (n._falseValue = i), ou(n, e, i, a));
  };
function Jm(n, e, t, i) {
  if (i) return !!(e === "innerHTML" || e === "textContent" || (e in n && uu(e) && it(t)));
  if (
    e === "spellcheck" ||
    e === "draggable" ||
    e === "translate" ||
    e === "autocorrect" ||
    (e === "sandbox" && n.tagName === "IFRAME") ||
    e === "form" ||
    (e === "list" && n.tagName === "INPUT") ||
    (e === "type" && n.tagName === "TEXTAREA")
  )
    return !1;
  if (e === "width" || e === "height") {
    const s = n.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE") return !1;
  }
  return uu(e) && It(t) ? !1 : e in n;
}
function Qm(n, e) {
  const t = n._def.props;
  if (!t) return !1;
  const i = On(e);
  return Array.isArray(t) ? t.some((s) => On(s) === i) : Object.keys(t).some((s) => On(s) === i);
}
const hu = (n) => {
  const e = n.props["onUpdate:modelValue"] || !1;
  return je(e) ? (t) => da(e, t) : e;
};
function jm(n) {
  n.target.composing = !0;
}
function fu(n) {
  const e = n.target;
  e.composing && ((e.composing = !1), e.dispatchEvent(new Event("input")));
}
const kr = Symbol("_assign"),
  Vr = Symbol("_initialValue");
function po(n, e, t) {
  return (e && (n = n.trim()), t && (n = $l(n)), n);
}
const eg = {
    created(n, { modifiers: { lazy: e, trim: t, number: i } }, s) {
      (n.parentNode &&
        (n.type === "text"
          ? (n[Vr] = n.defaultValue.replace(/[\r\n]/g, ""))
          : n.type === "textarea" &&
            (n[Vr] = n.defaultValue.replace(
              /\r\n?/g,
              `
`,
            ))),
        (n[kr] = hu(s)));
      const r = i || (s.props && s.props.type === "number");
      (Cs(n, e ? "change" : "input", (a) => {
        a.target.composing || n[kr](po(n.value, t, r));
      }),
        (t || r) &&
          Cs(n, "change", () => {
            n.value = po(n.value, t, r);
          }),
        e || (Cs(n, "compositionstart", jm), Cs(n, "compositionend", fu), Cs(n, "change", fu)));
    },
    mounted(n, { value: e, modifiers: { trim: t, number: i } }) {
      const s = e ?? "",
        r = n[Vr];
      (delete n[Vr],
        r !== void 0 && (n.type === "text" || n.type === "textarea") && n.value !== r
          ? n[kr](po(n.value, t, i))
          : (n.value = s));
    },
    beforeUpdate(n, { value: e, oldValue: t, modifiers: { lazy: i, trim: s, number: r } }, a) {
      if (((n[kr] = hu(a)), n.composing)) return;
      const o = (r || n.type === "number") && !/^0\d/.test(n.value) ? $l(n.value) : n.value,
        l = e ?? "";
      if (o === l) return;
      const c = n.getRootNode();
      ((c instanceof Document || c instanceof ShadowRoot) &&
        c.activeElement === n &&
        n.type !== "range" &&
        ((i && e === t) || (s && n.value.trim() === l))) ||
        (n.value = l);
    },
  },
  tg = ["ctrl", "shift", "alt", "meta"],
  ng = {
    stop: (n) => n.stopPropagation(),
    prevent: (n) => n.preventDefault(),
    self: (n) => n.target !== n.currentTarget,
    ctrl: (n) => !n.ctrlKey,
    shift: (n) => !n.shiftKey,
    alt: (n) => !n.altKey,
    meta: (n) => !n.metaKey,
    left: (n) => "button" in n && n.button !== 0,
    middle: (n) => "button" in n && n.button !== 1,
    right: (n) => "button" in n && n.button !== 2,
    exact: (n, e) => tg.some((t) => n[`${t}Key`] && !e.includes(t)),
  },
  Fi = (n, e) => {
    if (!n) return n;
    const t = n._withMods || (n._withMods = {}),
      i = e.join(".");
    return (
      t[i] ||
      (t[i] = (s, ...r) => {
        for (let a = 0; a < e.length; a++) {
          const o = ng[e[a]];
          if (o && o(s, e)) return;
        }
        return n(s, ...r);
      })
    );
  },
  ig = {
    esc: "escape",
    space: " ",
    up: "arrow-up",
    left: "arrow-left",
    right: "arrow-right",
    down: "arrow-down",
    delete: "backspace",
  },
  du = (n, e) => {
    const t = n._withKeys || (n._withKeys = {}),
      i = e.join(".");
    return (
      t[i] ||
      (t[i] = (s) => {
        if (!("key" in s)) return;
        const r = qi(s.key);
        if (e.some((a) => a === r || ig[a] === r)) return n(s);
      })
    );
  },
  sg = Bt({ patchProp: Zm }, Im);
let pu;
function rg() {
  return pu || (pu = fm(sg));
}
const ag = (...n) => {
  const e = rg().createApp(...n),
    { mount: t } = e;
  return (
    (e.mount = (i) => {
      const s = lg(i);
      if (!s) return;
      const r = e._component;
      (!it(r) && !r.render && !r.template && (r.template = s.innerHTML), s.nodeType === 1 && (s.textContent = ""));
      const a = t(s, !1, og(s));
      return (s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), a);
    }),
    e
  );
};
function og(n) {
  if (n instanceof SVGElement) return "svg";
  if (typeof MathMLElement == "function" && n instanceof MathMLElement) return "mathml";
}
function lg(n) {
  return It(n) ? document.querySelector(n) : n;
}
const Pf = {
    Radiolaria: ["fenestrated lantern", "helical reliquary", "double cage"],
    Tentacularia: ["feeding veil", "ribbon siphon", "bell colony"],
    Amorphia: ["pleated mantle", "bilateral swimmer", "ruffled funnel"],
    Mycelia: ["vascular crown", "filter fan", "sensory thicket"],
    Colonialia: ["chambered swimmer", "spiral collective", "paired colony"],
    Anomalia: ["axial collector", "radial choir", "coiled vessel"],
  },
  Lf = (n, e) => Math.abs(Math.trunc(e ?? n.morphology ?? n.seed)) % 3;
function Df(n) {
  return (
    {
      188: [188, 202, 215, 170],
      142: [142, 166, 292, 195],
      22: [22, 350, 42, 28],
      275: [275, 195, 32, 250],
      42: [42, 28, 186, 55],
      322: [322, 176, 65, 280],
    }[n] ?? [n, (n + 48) % 360, (n + 176) % 360, (n + 278) % 360]
  );
}
function cg(n) {
  const e = ((n % 360) + 360) % 360;
  return e < 15
    ? "red"
    : e < 35
      ? "amber"
      : e < 60
        ? "gold"
        : e < 90
          ? "yellow-green"
          : e < 155
            ? "green"
            : e < 185
              ? "blue-green"
              : e < 205
                ? "cyan"
                : e < 255
                  ? "blue"
                  : e < 290
                    ? "violet"
                    : e < 335
                      ? "magenta"
                      : "rose";
}
const ug = {
  Vitreous: "A polished surface shifts colour at its edges.",
  Bioluminescent: "Coloured tissue carries a low, continuous glow.",
  Mineralized: "Opaque surfaces carry a matte, mineral finish.",
  Engraved: "Rough, opaque surfaces break up the reflected light.",
  Membranous: "A soft reflective finish gives the surface the suggestion of membrane.",
};
function mu(n, e = !1) {
  const t = [
      "Vespera",
      "Thalassa",
      "Noctiluca",
      "Auralis",
      "Mnemora",
      "Umbra",
      "Pellucida",
      "Eidolon",
      "Sylva",
      "Aether",
    ],
    i = [
      "resonans",
      "memoria",
      "tenuis",
      "vitrata",
      "radialis",
      "profunda",
      "lucens",
      "filamenta",
      "mutabilis",
      "silens",
    ],
    s = `${t[n.seed % t.length]} ${i[Math.floor(n.seed / 11) % i.length]}`,
    r = [...new Set(Df(n.hue).map(cg))],
    a = r.length === 1 ? r[0] : `${r.slice(0, -1).join(", ")} and ${r.at(-1)}`,
    o = e
      ? "The specimen is held still for observation."
      : n.family === "Mycelia"
        ? "Distal branches sway around their supporting conduits."
        : "Contraction waves travel through its anatomy at offset phases.",
    l = `${Pf[n.family][Lf(n)]}. ${Math.max(4, Math.min(24, Math.round(n.chambers)))} filtration chambers follow its growth structure.`;
  return {
    name: s,
    description: [l[0].toUpperCase() + l.slice(1), ug[n.material], `The surfaces carry ${a} tones.`, o]
      .filter(Boolean)
      .join(" "),
    note: [
      "This anatomy is a translation of traces, rather than a likeness.",
      "Its lineage records a process of formation, rather than a biological ancestry.",
      "The specimen gives temporary structure to an otherwise intangible encounter.",
    ][Math.floor(n.seed / 7) % 3],
  };
}
const If = ["Radiolaria", "Amorphia", "Tentacularia", "Mycelia", "Colonialia", "Anomalia"],
  Nf = ["Vitreous", "Bioluminescent", "Mineralized", "Engraved", "Membranous"];
function Ia(n) {
  let e = n >>> 0;
  return () => {
    e += 1831565813;
    let t = e;
    return (
      (t = Math.imul(t ^ (t >>> 15), t | 1)),
      (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)),
      ((t ^ (t >>> 14)) >>> 0) / 4294967296
    );
  };
}
function hg(n, e, t) {
  const i = Ia(n),
    s = e ?? If[Math.floor(i() * 6)],
    r = t ?? Nf[Math.floor(i() * 5)];
  return {
    seed: n >>> 0,
    family: s,
    material: r,
    hue: 160 + i() * 125,
    asymmetry: 0.12 + i() * 0.82,
    complexity: 0.22 + i() * 0.78,
    elongation: 0.68 + i() * 1.05,
    chambers: 5 + Math.floor(i() * 20),
    appendages: 3 + Math.floor(i() * 21),
    phase: i() * Math.PI * 2,
    lobes: 3 + Math.floor(i() * 8),
    density: 0.28 + i() * 0.68,
    width: 0.45 + i() * 0.85,
  };
}
const va = (n) => Math.max(0, Math.min(1, Number.isFinite(n) ? n : 0)),
  fn = (n, e, t = 0.5) => va(n[e] ?? t);
function fg(n) {
  let e = 2166136261;
  for (const t of n.normalize("NFC")) e = Math.imul(e ^ t.codePointAt(0), 16777619);
  return e >>> 0;
}
function dg(n) {
  if (n.length < 2) return { gesture: [0.35, 0.4, 0.25] };
  const e = [0];
  let t = 0;
  for (let l = 1; l < n.length; l++) {
    const c = n[l - 1],
      u = n[l];
    e.push(e[l - 1] + Math.hypot(u.x - c.x, u.y - c.y));
  }
  const i = e.at(-1);
  if (i < 0.001) return { gesture: [0.35, 0.4, 0.25] };
  const s = [];
  let r = 1;
  for (let l = 0; l < 9; l++) {
    const c = (i * l) / 8;
    for (; r < n.length - 1 && e[r] < c; ) r++;
    const u = n[r - 1],
      f = n[r],
      h = (c - e[r - 1]) / Math.max(1e-6, e[r] - e[r - 1]);
    s.push([u.x + (f.x - u.x) * h, u.y + (f.y - u.y) * h]);
  }
  for (let l = 2; l < s.length; l++) {
    const c = s[l - 2],
      u = s[l - 1],
      f = s[l];
    t += Math.abs(
      Math.atan2(
        (f[1] - u[1]) * (u[0] - c[0]) - (f[0] - u[0]) * (u[1] - c[1]),
        (f[0] - u[0]) * (u[0] - c[0]) + (f[1] - u[1]) * (u[1] - c[1]),
      ),
    );
  }
  const a = Math.max(0.1, (n.at(-1).t - n[0].t) / 1e3),
    o = i / a;
  return {
    gesture: [i / (i + 1.5), t / (t + Math.PI * 2), o / (o + 0.8), Math.atan2(s[8][1] - s[0][1], s[8][0] - s[0][0])],
    path: s,
  };
}
function pg(n, e) {
  var _;
  const { gesture: t, resonance: i, instinct: s, thought: r } = n,
    a = (fg(r) ^ e) >>> 0,
    o = If[Math.min(5, Math.floor(fn(s, 1) * 6))],
    l = Nf[Math.min(4, Math.floor(fn(s, 2) * 5))],
    c = hg(a, o, l),
    u = r.trim().split(/\s+/u).filter(Boolean),
    f = r.split(/[.!?;\n]+/u).filter((x) => x.trim()).length,
    h = new Set(Array.from(r.toLocaleLowerCase())).size,
    d = u.length / (u.length + 8);
  return (
    (c.hue = [188, 142, 22, 275, 42, 322][Math.min(5, Math.floor(fn(s, 4, 0) * 6))]),
    (c.phase = Number.isFinite(t[3]) ? t[3] : 0),
    (c.elongation = 0.65 + fn(t, 0) * 1.7),
    (c.asymmetry = 0.08 + fn(t, 1) * 0.92),
    (c.complexity = va(0.15 + fn(i, 1) * 0.55 + h / 100)),
    (c.chambers = 4 + Math.round(d * 16)),
    (c.appendages = 4 + Math.round(fn(t, 2) * 12 + fn(i, 2) * 12)),
    (c.density = 0.2 + fn(s, 3) * 0.8),
    (c.width = 0.45 + fn(s, 0) * 0.95),
    (c.morphology = f % 3),
    (c.branching = 0.15 + d * 0.5 + fn(i, 2) * 0.35),
    (c.motionRate = 0.35 + fn(i, 0) * 1.8),
    (c.motionAmplitude = 0.025 + fn(i, 1) * 0.085),
    (c.spine = (_ = n.path) == null ? void 0 : _.map(([x, g]) => [va(x) - 0.5, va(g) - 0.5])),
    (c.materialSeed = (a ^ 2376512323) >>> 0),
    c
  );
}
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */ const uc = "187",
  Ns = { ROTATE: 0, DOLLY: 1, PAN: 2 },
  Ls = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 },
  mg = 0,
  gu = 1,
  gg = 2,
  xa = 1,
  _g = 2,
  rr = 3,
  us = 0,
  hn = 1,
  Kn = 2,
  Us = 0,
  mr = 1,
  _u = 2,
  vu = 3,
  xu = 4,
  vg = 5,
  Ps = 100,
  xg = 101,
  Mg = 102,
  Sg = 103,
  yg = 104,
  Eg = 200,
  bg = 201,
  Tg = 202,
  Ag = 203,
  Uf = 204,
  Ff = 205,
  wg = 206,
  Rg = 207,
  Cg = 208,
  Pg = 209,
  Lg = 210,
  Dg = 211,
  Ig = 212,
  Ng = 213,
  Ug = 214,
  il = 0,
  sl = 1,
  rl = 2,
  Tr = 3,
  al = 4,
  ol = 5,
  ll = 6,
  cl = 7,
  Of = 0,
  Fg = 1,
  Og = 2,
  Ei = 0,
  Bf = 1,
  zf = 2,
  Hf = 3,
  hc = 4,
  Gf = 5,
  kf = 6,
  Vf = 7,
  Wf = 300,
  zs = 301,
  Ar = 302,
  mo = 303,
  go = 304,
  ul = 1e3,
  yi = 1001,
  hl = 1002,
  Xt = 1003,
  Bg = 1004,
  Wr = 1005,
  un = 1006,
  _o = 1007,
  Oi = 1008,
  gn = 1009,
  Xf = 1010,
  qf = 1011,
  wr = 1012,
  fc = 1013,
  ri = 1014,
  Zn = 1015,
  ai = 1016,
  dc = 1017,
  pc = 1018,
  Hs = 1020,
  Yf = 35902,
  $f = 35899,
  Kf = 1021,
  Zf = 1022,
  Jn = 1023,
  Vi = 1026,
  Bi = 1027,
  Jf = 1028,
  mc = 1029,
  hs = 1030,
  gc = 1031,
  _c = 1033,
  Ma = 33776,
  Sa = 33777,
  ya = 33778,
  Ea = 33779,
  fl = 35840,
  dl = 35841,
  pl = 35842,
  ml = 35843,
  gl = 36196,
  _l = 37492,
  vl = 37496,
  xl = 37488,
  Ml = 37489,
  Na = 37490,
  Sl = 37491,
  yl = 37808,
  El = 37809,
  bl = 37810,
  Tl = 37811,
  Al = 37812,
  wl = 37813,
  Rl = 37814,
  Cl = 37815,
  Pl = 37816,
  Ll = 37817,
  Dl = 37818,
  Il = 37819,
  Nl = 37820,
  Ul = 37821,
  Fl = 36492,
  Ol = 36494,
  Bl = 36495,
  zl = 36283,
  Hl = 36284,
  Ua = 36285,
  Gl = 36286,
  zg = 3200,
  kl = 0,
  Hg = 1,
  Ui = "",
  mn = "srgb",
  Fa = "srgb-linear",
  Oa = "linear",
  Mt = "srgb",
  vo = 7680,
  Gg = 519,
  kg = 512,
  Vg = 513,
  Wg = 514,
  Qf = 515,
  Xg = 516,
  qg = 517,
  jf = 518,
  ed = 519,
  Yg = 35044,
  Mu = "300 es",
  Fn = 2e3,
  Rr = 2001;
function $g(n) {
  for (let e = n.length - 1; e >= 0; --e) if (n[e] >= 65535) return !0;
  return !1;
}
function Ba(n) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", n);
}
function Kg() {
  const n = Ba("canvas");
  return ((n.style.display = "block"), n);
}
const Su = {};
function yu(...n) {
  const e = "THREE." + n.shift();
  console.log(e, ...n);
}
function td(n) {
  const e = n[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    const t = n[1];
    t && t.isStackTrace
      ? (n[0] += " " + t.getLocation())
      : (n[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.');
  }
  return n;
}
function Ze(...n) {
  n = td(n);
  const e = "THREE." + n.shift();
  {
    const t = n[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...n);
  }
}
function gt(...n) {
  n = td(n);
  const e = "THREE." + n.shift();
  {
    const t = n[0];
    t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...n);
  }
}
function Fs(...n) {
  const e = n.join(" ");
  e in Su || ((Su[e] = !0), Ze(...n));
}
function Zg(n, e, t) {
  return new Promise(function (i, s) {
    function r() {
      switch (n.clientWaitSync(e, n.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case n.WAIT_FAILED:
          s();
          break;
        case n.TIMEOUT_EXPIRED:
          setTimeout(r, t);
          break;
        default:
          i();
      }
    }
    setTimeout(r, t);
  });
}
const Jg = { [il]: il, [rl]: ll, [al]: al, [Tr]: ol, [sl]: sl, [ll]: rl, [cl]: cl, [ol]: Tr };
class Yi {
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    const i = this._listeners;
    (i[e] === void 0 && (i[e] = []), i[e].indexOf(t) === -1 && i[e].push(t));
  }
  hasEventListener(e, t) {
    const i = this._listeners;
    return i === void 0 ? !1 : i[e] !== void 0 && i[e].indexOf(t) !== -1;
  }
  removeEventListener(e, t) {
    const i = this._listeners;
    if (i === void 0) return;
    const s = i[e];
    if (s !== void 0) {
      const r = s.indexOf(t);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(e) {
    const t = this._listeners;
    if (t === void 0) return;
    const i = t[e.type];
    if (i !== void 0) {
      e.target = this;
      const s = i.slice(0);
      for (let r = 0, a = s.length; r < a; r++) s[r].call(this, e);
      e.target = null;
    }
  }
}
const Kt = [
  "00",
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "0a",
  "0b",
  "0c",
  "0d",
  "0e",
  "0f",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "1a",
  "1b",
  "1c",
  "1d",
  "1e",
  "1f",
  "20",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "2a",
  "2b",
  "2c",
  "2d",
  "2e",
  "2f",
  "30",
  "31",
  "32",
  "33",
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "3a",
  "3b",
  "3c",
  "3d",
  "3e",
  "3f",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "47",
  "48",
  "49",
  "4a",
  "4b",
  "4c",
  "4d",
  "4e",
  "4f",
  "50",
  "51",
  "52",
  "53",
  "54",
  "55",
  "56",
  "57",
  "58",
  "59",
  "5a",
  "5b",
  "5c",
  "5d",
  "5e",
  "5f",
  "60",
  "61",
  "62",
  "63",
  "64",
  "65",
  "66",
  "67",
  "68",
  "69",
  "6a",
  "6b",
  "6c",
  "6d",
  "6e",
  "6f",
  "70",
  "71",
  "72",
  "73",
  "74",
  "75",
  "76",
  "77",
  "78",
  "79",
  "7a",
  "7b",
  "7c",
  "7d",
  "7e",
  "7f",
  "80",
  "81",
  "82",
  "83",
  "84",
  "85",
  "86",
  "87",
  "88",
  "89",
  "8a",
  "8b",
  "8c",
  "8d",
  "8e",
  "8f",
  "90",
  "91",
  "92",
  "93",
  "94",
  "95",
  "96",
  "97",
  "98",
  "99",
  "9a",
  "9b",
  "9c",
  "9d",
  "9e",
  "9f",
  "a0",
  "a1",
  "a2",
  "a3",
  "a4",
  "a5",
  "a6",
  "a7",
  "a8",
  "a9",
  "aa",
  "ab",
  "ac",
  "ad",
  "ae",
  "af",
  "b0",
  "b1",
  "b2",
  "b3",
  "b4",
  "b5",
  "b6",
  "b7",
  "b8",
  "b9",
  "ba",
  "bb",
  "bc",
  "bd",
  "be",
  "bf",
  "c0",
  "c1",
  "c2",
  "c3",
  "c4",
  "c5",
  "c6",
  "c7",
  "c8",
  "c9",
  "ca",
  "cb",
  "cc",
  "cd",
  "ce",
  "cf",
  "d0",
  "d1",
  "d2",
  "d3",
  "d4",
  "d5",
  "d6",
  "d7",
  "d8",
  "d9",
  "da",
  "db",
  "dc",
  "dd",
  "de",
  "df",
  "e0",
  "e1",
  "e2",
  "e3",
  "e4",
  "e5",
  "e6",
  "e7",
  "e8",
  "e9",
  "ea",
  "eb",
  "ec",
  "ed",
  "ee",
  "ef",
  "f0",
  "f1",
  "f2",
  "f3",
  "f4",
  "f5",
  "f6",
  "f7",
  "f8",
  "f9",
  "fa",
  "fb",
  "fc",
  "fd",
  "fe",
  "ff",
];
let Eu = 1234567;
const gr = Math.PI / 180,
  Cr = 180 / Math.PI;
function Ws() {
  const n = (Math.random() * 4294967295) | 0,
    e = (Math.random() * 4294967295) | 0,
    t = (Math.random() * 4294967295) | 0,
    i = (Math.random() * 4294967295) | 0;
  return (
    Kt[n & 255] +
    Kt[(n >> 8) & 255] +
    Kt[(n >> 16) & 255] +
    Kt[(n >> 24) & 255] +
    "-" +
    Kt[e & 255] +
    Kt[(e >> 8) & 255] +
    "-" +
    Kt[((e >> 16) & 15) | 64] +
    Kt[(e >> 24) & 255] +
    "-" +
    Kt[(t & 63) | 128] +
    Kt[(t >> 8) & 255] +
    "-" +
    Kt[(t >> 16) & 255] +
    Kt[(t >> 24) & 255] +
    Kt[i & 255] +
    Kt[(i >> 8) & 255] +
    Kt[(i >> 16) & 255] +
    Kt[(i >> 24) & 255]
  ).toLowerCase();
}
function st(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function vc(n, e) {
  return ((n % e) + e) % e;
}
function Qg(n, e, t, i, s) {
  return i + ((n - e) * (s - i)) / (t - e);
}
function jg(n, e, t) {
  return n !== e ? (t - n) / (e - n) : 0;
}
function _r(n, e, t) {
  return (1 - t) * n + t * e;
}
function e_(n, e, t, i) {
  return _r(n, e, 1 - Math.exp(-t * i));
}
function t_(n, e = 1) {
  return e - Math.abs(vc(n, e * 2) - e);
}
function n_(n, e, t) {
  return n <= e ? 0 : n >= t ? 1 : ((n = (n - e) / (t - e)), n * n * (3 - 2 * n));
}
function i_(n, e, t) {
  return n <= e ? 0 : n >= t ? 1 : ((n = (n - e) / (t - e)), n * n * n * (n * (n * 6 - 15) + 10));
}
function s_(n, e) {
  return n + Math.floor(Math.random() * (e - n + 1));
}
function r_(n, e) {
  return n + Math.random() * (e - n);
}
function a_(n) {
  return n * (0.5 - Math.random());
}
function o_(n) {
  n !== void 0 && (Eu = n);
  let e = (Eu += 1831565813);
  return (
    (e = Math.imul(e ^ (e >>> 15), e | 1)),
    (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
    ((e ^ (e >>> 14)) >>> 0) / 4294967296
  );
}
function l_(n) {
  return n * gr;
}
function c_(n) {
  return n * Cr;
}
function u_(n) {
  return n > 0 && Number.isInteger(n) && 2 ** Math.round(Math.log2(n)) === n;
}
function h_(n) {
  return Math.pow(2, Math.ceil(Math.log(n) / Math.LN2));
}
function nd(n) {
  return Math.pow(2, Math.floor(Math.log(n) / Math.LN2));
}
function f_(n, e, t, i, s) {
  const r = Math.cos,
    a = Math.sin,
    o = r(t / 2),
    l = a(t / 2),
    c = r((e + i) / 2),
    u = a((e + i) / 2),
    f = r((e - i) / 2),
    h = a((e - i) / 2),
    d = r((i - e) / 2),
    _ = a((i - e) / 2);
  switch (s) {
    case "XYX":
      n.set(o * u, l * f, l * h, o * c);
      break;
    case "YZY":
      n.set(l * h, o * u, l * f, o * c);
      break;
    case "ZXZ":
      n.set(l * f, l * h, o * u, o * c);
      break;
    case "XZX":
      n.set(o * u, l * _, l * d, o * c);
      break;
    case "YXY":
      n.set(l * d, o * u, l * _, o * c);
      break;
    case "ZYZ":
      n.set(l * _, l * d, o * u, o * c);
      break;
    default:
      Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + s);
  }
}
function xc(n) {
  switch (n.constructor) {
    case Uint32Array:
      return 4294967295;
    case Uint16Array:
      return 65535;
    case Uint8Array:
    case Uint8ClampedArray:
      return 255;
    case Int32Array:
      return 2147483647;
    case Int16Array:
      return 32767;
    case Int8Array:
      return 127;
    default:
      return;
  }
}
function id(n, e) {
  if (e.constructor === Float32Array) return n;
  const t = xc(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.max(n / t, -1);
}
function sd(n, e) {
  if (e.constructor === Float32Array) return n;
  const t = xc(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.round(n * t);
}
const rd = {
    DEG2RAD: gr,
    RAD2DEG: Cr,
    generateUUID: Ws,
    clamp: st,
    euclideanModulo: vc,
    mapLinear: Qg,
    inverseLerp: jg,
    lerp: _r,
    damp: e_,
    pingpong: t_,
    smoothstep: n_,
    smootherstep: i_,
    randInt: s_,
    randFloat: r_,
    randFloatSpread: a_,
    seededRandom: o_,
    degToRad: l_,
    radToDeg: c_,
    isPowerOfTwo: u_,
    ceilPowerOfTwo: h_,
    floorPowerOfTwo: nd,
    setQuaternionFromProperEuler: f_,
    normalize: sd,
    denormalize: id,
  },
  Ac = class Ac {
    constructor(e = 0, t = 0) {
      ((this.x = e), (this.y = t));
    }
    get width() {
      return this.x;
    }
    set width(e) {
      this.x = e;
    }
    get height() {
      return this.y;
    }
    set height(e) {
      this.y = e;
    }
    set(e, t) {
      return ((this.x = e), (this.y = t), this);
    }
    setScalar(e) {
      return ((this.x = e), (this.y = e), this);
    }
    setX(e) {
      return ((this.x = e), this);
    }
    setY(e) {
      return ((this.y = e), this);
    }
    setComponent(e, t) {
      switch (e) {
        case 0:
          this.x = t;
          break;
        case 1:
          this.y = t;
          break;
        default:
          throw new Error("THREE.Vector2: index is out of range: " + e);
      }
      return this;
    }
    getComponent(e) {
      switch (e) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error("THREE.Vector2: index is out of range: " + e);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(e) {
      return ((this.x = e.x), (this.y = e.y), this);
    }
    add(e) {
      return ((this.x += e.x), (this.y += e.y), this);
    }
    addScalar(e) {
      return ((this.x += e), (this.y += e), this);
    }
    addVectors(e, t) {
      return ((this.x = e.x + t.x), (this.y = e.y + t.y), this);
    }
    addScaledVector(e, t) {
      return ((this.x += e.x * t), (this.y += e.y * t), this);
    }
    sub(e) {
      return ((this.x -= e.x), (this.y -= e.y), this);
    }
    subScalar(e) {
      return ((this.x -= e), (this.y -= e), this);
    }
    subVectors(e, t) {
      return ((this.x = e.x - t.x), (this.y = e.y - t.y), this);
    }
    multiply(e) {
      return ((this.x *= e.x), (this.y *= e.y), this);
    }
    multiplyScalar(e) {
      return ((this.x *= e), (this.y *= e), this);
    }
    divide(e) {
      return ((this.x /= e.x), (this.y /= e.y), this);
    }
    divideScalar(e) {
      return this.multiplyScalar(1 / e);
    }
    applyMatrix3(e) {
      const t = this.x,
        i = this.y,
        s = e.elements;
      return ((this.x = s[0] * t + s[3] * i + s[6]), (this.y = s[1] * t + s[4] * i + s[7]), this);
    }
    min(e) {
      return ((this.x = Math.min(this.x, e.x)), (this.y = Math.min(this.y, e.y)), this);
    }
    max(e) {
      return ((this.x = Math.max(this.x, e.x)), (this.y = Math.max(this.y, e.y)), this);
    }
    clamp(e, t) {
      return ((this.x = st(this.x, e.x, t.x)), (this.y = st(this.y, e.y, t.y)), this);
    }
    clampScalar(e, t) {
      return ((this.x = st(this.x, e, t)), (this.y = st(this.y, e, t)), this);
    }
    clampLength(e, t) {
      const i = this.length();
      return this.divideScalar(i || 1).multiplyScalar(st(i, e, t));
    }
    floor() {
      return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this);
    }
    ceil() {
      return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this);
    }
    round() {
      return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this);
    }
    roundToZero() {
      return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), this);
    }
    negate() {
      return ((this.x = -this.x), (this.y = -this.y), this);
    }
    dot(e) {
      return this.x * e.x + this.y * e.y;
    }
    cross(e) {
      return this.x * e.y - this.y * e.x;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    angle() {
      return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(e) {
      const t = Math.sqrt(this.lengthSq() * e.lengthSq());
      if (t === 0) return Math.PI / 2;
      const i = this.dot(e) / t;
      return Math.acos(st(i, -1, 1));
    }
    distanceTo(e) {
      return Math.sqrt(this.distanceToSquared(e));
    }
    distanceToSquared(e) {
      const t = this.x - e.x,
        i = this.y - e.y;
      return t * t + i * i;
    }
    manhattanDistanceTo(e) {
      return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
    }
    setLength(e) {
      return this.normalize().multiplyScalar(e);
    }
    lerp(e, t) {
      return ((this.x += (e.x - this.x) * t), (this.y += (e.y - this.y) * t), this);
    }
    lerpVectors(e, t, i) {
      return ((this.x = e.x + (t.x - e.x) * i), (this.y = e.y + (t.y - e.y) * i), this);
    }
    equals(e) {
      return e.x === this.x && e.y === this.y;
    }
    fromArray(e, t = 0) {
      return ((this.x = e[t]), (this.y = e[t + 1]), this);
    }
    toArray(e = [], t = 0) {
      return ((e[t] = this.x), (e[t + 1] = this.y), e);
    }
    fromBufferAttribute(e, t) {
      return ((this.x = e.getX(t)), (this.y = e.getY(t)), this);
    }
    rotateAround(e, t) {
      const i = Math.cos(t),
        s = Math.sin(t),
        r = this.x - e.x,
        a = this.y - e.y;
      return ((this.x = r * i - a * s + e.x), (this.y = r * s + a * i + e.y), this);
    }
    random() {
      return ((this.x = Math.random()), (this.y = Math.random()), this);
    }
    *[Symbol.iterator]() {
      (yield this.x, yield this.y);
    }
  };
Ac.prototype.isVector2 = !0;
let Ke = Ac;
class Wi {
  constructor(e = 0, t = 0, i = 0, s = 1) {
    ((this.isQuaternion = !0), (this._x = e), (this._y = t), (this._z = i), (this._w = s));
  }
  static slerpFlat(e, t, i, s, r, a, o) {
    let l = i[s + 0],
      c = i[s + 1],
      u = i[s + 2],
      f = i[s + 3],
      h = r[a + 0],
      d = r[a + 1],
      _ = r[a + 2],
      x = r[a + 3];
    if (f !== x || l !== h || c !== d || u !== _) {
      let g = l * h + c * d + u * _ + f * x;
      g < 0 && ((h = -h), (d = -d), (_ = -_), (x = -x), (g = -g));
      let m = 1 - o;
      if (g < 0.9995) {
        const E = Math.acos(g),
          w = Math.sin(E);
        ((m = Math.sin(m * E) / w),
          (o = Math.sin(o * E) / w),
          (l = l * m + h * o),
          (c = c * m + d * o),
          (u = u * m + _ * o),
          (f = f * m + x * o));
      } else {
        ((l = l * m + h * o), (c = c * m + d * o), (u = u * m + _ * o), (f = f * m + x * o));
        const E = 1 / Math.sqrt(l * l + c * c + u * u + f * f);
        ((l *= E), (c *= E), (u *= E), (f *= E));
      }
    }
    ((e[t] = l), (e[t + 1] = c), (e[t + 2] = u), (e[t + 3] = f));
  }
  static multiplyQuaternionsFlat(e, t, i, s, r, a) {
    const o = i[s],
      l = i[s + 1],
      c = i[s + 2],
      u = i[s + 3],
      f = r[a],
      h = r[a + 1],
      d = r[a + 2],
      _ = r[a + 3];
    return (
      (e[t] = o * _ + u * f + l * d - c * h),
      (e[t + 1] = l * _ + u * h + c * f - o * d),
      (e[t + 2] = c * _ + u * d + o * h - l * f),
      (e[t + 3] = u * _ - o * f - l * h - c * d),
      e
    );
  }
  get x() {
    return this._x;
  }
  set x(e) {
    ((this._x = e), this._onChangeCallback());
  }
  get y() {
    return this._y;
  }
  set y(e) {
    ((this._y = e), this._onChangeCallback());
  }
  get z() {
    return this._z;
  }
  set z(e) {
    ((this._z = e), this._onChangeCallback());
  }
  get w() {
    return this._w;
  }
  set w(e) {
    ((this._w = e), this._onChangeCallback());
  }
  set(e, t, i, s) {
    return ((this._x = e), (this._y = t), (this._z = i), (this._w = s), this._onChangeCallback(), this);
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return ((this._x = e.x), (this._y = e.y), (this._z = e.z), (this._w = e.w), this._onChangeCallback(), this);
  }
  setFromEuler(e, t = !0) {
    const i = e._x,
      s = e._y,
      r = e._z,
      a = e._order,
      o = Math.cos,
      l = Math.sin,
      c = o(i / 2),
      u = o(s / 2),
      f = o(r / 2),
      h = l(i / 2),
      d = l(s / 2),
      _ = l(r / 2);
    switch (a) {
      case "XYZ":
        ((this._x = h * u * f + c * d * _),
          (this._y = c * d * f - h * u * _),
          (this._z = c * u * _ + h * d * f),
          (this._w = c * u * f - h * d * _));
        break;
      case "YXZ":
        ((this._x = h * u * f + c * d * _),
          (this._y = c * d * f - h * u * _),
          (this._z = c * u * _ - h * d * f),
          (this._w = c * u * f + h * d * _));
        break;
      case "ZXY":
        ((this._x = h * u * f - c * d * _),
          (this._y = c * d * f + h * u * _),
          (this._z = c * u * _ + h * d * f),
          (this._w = c * u * f - h * d * _));
        break;
      case "ZYX":
        ((this._x = h * u * f - c * d * _),
          (this._y = c * d * f + h * u * _),
          (this._z = c * u * _ - h * d * f),
          (this._w = c * u * f + h * d * _));
        break;
      case "YZX":
        ((this._x = h * u * f + c * d * _),
          (this._y = c * d * f + h * u * _),
          (this._z = c * u * _ - h * d * f),
          (this._w = c * u * f - h * d * _));
        break;
      case "XZY":
        ((this._x = h * u * f - c * d * _),
          (this._y = c * d * f - h * u * _),
          (this._z = c * u * _ + h * d * f),
          (this._w = c * u * f + h * d * _));
        break;
      default:
        Ze("Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return (t === !0 && this._onChangeCallback(), this);
  }
  setFromAxisAngle(e, t) {
    const i = t / 2,
      s = Math.sin(i);
    return (
      (this._x = e.x * s),
      (this._y = e.y * s),
      (this._z = e.z * s),
      (this._w = Math.cos(i)),
      this._onChangeCallback(),
      this
    );
  }
  setFromRotationMatrix(e) {
    const t = e.elements,
      i = t[0],
      s = t[4],
      r = t[8],
      a = t[1],
      o = t[5],
      l = t[9],
      c = t[2],
      u = t[6],
      f = t[10],
      h = i + o + f;
    if (h > 0) {
      const d = 0.5 / Math.sqrt(h + 1);
      ((this._w = 0.25 / d), (this._x = (u - l) * d), (this._y = (r - c) * d), (this._z = (a - s) * d));
    } else if (i > o && i > f) {
      const d = 2 * Math.sqrt(1 + i - o - f);
      ((this._w = (u - l) / d), (this._x = 0.25 * d), (this._y = (s + a) / d), (this._z = (r + c) / d));
    } else if (o > f) {
      const d = 2 * Math.sqrt(1 + o - i - f);
      ((this._w = (r - c) / d), (this._x = (s + a) / d), (this._y = 0.25 * d), (this._z = (l + u) / d));
    } else {
      const d = 2 * Math.sqrt(1 + f - i - o);
      ((this._w = (a - s) / d), (this._x = (r + c) / d), (this._y = (l + u) / d), (this._z = 0.25 * d));
    }
    return (this._onChangeCallback(), this);
  }
  setFromUnitVectors(e, t) {
    let i = e.dot(t) + 1;
    return (
      i < 1e-8
        ? ((i = 0),
          Math.abs(e.x) > Math.abs(e.z)
            ? ((this._x = -e.y), (this._y = e.x), (this._z = 0), (this._w = i))
            : ((this._x = 0), (this._y = -e.z), (this._z = e.y), (this._w = i)))
        : ((this._x = e.y * t.z - e.z * t.y),
          (this._y = e.z * t.x - e.x * t.z),
          (this._z = e.x * t.y - e.y * t.x),
          (this._w = i)),
      this.normalize()
    );
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(st(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    const i = this.angleTo(e);
    if (i === 0) return this;
    const s = Math.min(1, t / i);
    return (this.slerp(e, s), this);
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return ((this._x *= -1), (this._y *= -1), (this._z *= -1), this._onChangeCallback(), this);
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e = this.length();
    return (
      e === 0
        ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
        : ((e = 1 / e),
          (this._x = this._x * e),
          (this._y = this._y * e),
          (this._z = this._z * e),
          (this._w = this._w * e)),
      this._onChangeCallback(),
      this
    );
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, t) {
    const i = e._x,
      s = e._y,
      r = e._z,
      a = e._w,
      o = t._x,
      l = t._y,
      c = t._z,
      u = t._w;
    return (
      (this._x = i * u + a * o + s * c - r * l),
      (this._y = s * u + a * l + r * o - i * c),
      (this._z = r * u + a * c + i * l - s * o),
      (this._w = a * u - i * o - s * l - r * c),
      this._onChangeCallback(),
      this
    );
  }
  slerp(e, t) {
    let i = e._x,
      s = e._y,
      r = e._z,
      a = e._w,
      o = this.dot(e);
    o < 0 && ((i = -i), (s = -s), (r = -r), (a = -a), (o = -o));
    let l = 1 - t;
    if (o < 0.9995) {
      const c = Math.acos(o),
        u = Math.sin(c);
      ((l = Math.sin(l * c) / u),
        (t = Math.sin(t * c) / u),
        (this._x = this._x * l + i * t),
        (this._y = this._y * l + s * t),
        (this._z = this._z * l + r * t),
        (this._w = this._w * l + a * t),
        this._onChangeCallback());
    } else
      ((this._x = this._x * l + i * t),
        (this._y = this._y * l + s * t),
        (this._z = this._z * l + r * t),
        (this._w = this._w * l + a * t),
        this.normalize());
    return this;
  }
  slerpQuaternions(e, t, i) {
    return this.copy(e).slerp(t, i);
  }
  random() {
    const e = 2 * Math.PI * Math.random(),
      t = 2 * Math.PI * Math.random(),
      i = Math.random(),
      s = Math.sqrt(1 - i),
      r = Math.sqrt(i);
    return this.set(s * Math.sin(e), s * Math.cos(e), r * Math.sin(t), r * Math.cos(t));
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, t = 0) {
    return (
      (this._x = e[t]),
      (this._y = e[t + 1]),
      (this._z = e[t + 2]),
      (this._w = e[t + 3]),
      this._onChangeCallback(),
      this
    );
  }
  toArray(e = [], t = 0) {
    return ((e[t] = this._x), (e[t + 1] = this._y), (e[t + 2] = this._z), (e[t + 3] = this._w), e);
  }
  fromBufferAttribute(e, t) {
    return (
      (this._x = e.getX(t)),
      (this._y = e.getY(t)),
      (this._z = e.getZ(t)),
      (this._w = e.getW(t)),
      this._onChangeCallback(),
      this
    );
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return ((this._onChangeCallback = e), this);
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    (yield this._x, yield this._y, yield this._z, yield this._w);
  }
}
const wc = class wc {
  constructor(e = 0, t = 0, i = 0) {
    ((this.x = e), (this.y = t), (this.z = i));
  }
  set(e, t, i) {
    return (i === void 0 && (i = this.z), (this.x = e), (this.y = t), (this.z = i), this);
  }
  setScalar(e) {
    return ((this.x = e), (this.y = e), (this.z = e), this);
  }
  setX(e) {
    return ((this.x = e), this);
  }
  setY(e) {
    return ((this.y = e), this);
  }
  setZ(e) {
    return ((this.z = e), this);
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return ((this.x = e.x), (this.y = e.y), (this.z = e.z), this);
  }
  add(e) {
    return ((this.x += e.x), (this.y += e.y), (this.z += e.z), this);
  }
  addScalar(e) {
    return ((this.x += e), (this.y += e), (this.z += e), this);
  }
  addVectors(e, t) {
    return ((this.x = e.x + t.x), (this.y = e.y + t.y), (this.z = e.z + t.z), this);
  }
  addScaledVector(e, t) {
    return ((this.x += e.x * t), (this.y += e.y * t), (this.z += e.z * t), this);
  }
  sub(e) {
    return ((this.x -= e.x), (this.y -= e.y), (this.z -= e.z), this);
  }
  subScalar(e) {
    return ((this.x -= e), (this.y -= e), (this.z -= e), this);
  }
  subVectors(e, t) {
    return ((this.x = e.x - t.x), (this.y = e.y - t.y), (this.z = e.z - t.z), this);
  }
  multiply(e) {
    return ((this.x *= e.x), (this.y *= e.y), (this.z *= e.z), this);
  }
  multiplyScalar(e) {
    return ((this.x *= e), (this.y *= e), (this.z *= e), this);
  }
  multiplyVectors(e, t) {
    return ((this.x = e.x * t.x), (this.y = e.y * t.y), (this.z = e.z * t.z), this);
  }
  applyEuler(e) {
    return this.applyQuaternion(bu.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(bu.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    const t = this.x,
      i = this.y,
      s = this.z,
      r = e.elements;
    return (
      (this.x = r[0] * t + r[3] * i + r[6] * s),
      (this.y = r[1] * t + r[4] * i + r[7] * s),
      (this.z = r[2] * t + r[5] * i + r[8] * s),
      this
    );
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    const t = this.x,
      i = this.y,
      s = this.z,
      r = e.elements,
      a = 1 / (r[3] * t + r[7] * i + r[11] * s + r[15]);
    return (
      (this.x = (r[0] * t + r[4] * i + r[8] * s + r[12]) * a),
      (this.y = (r[1] * t + r[5] * i + r[9] * s + r[13]) * a),
      (this.z = (r[2] * t + r[6] * i + r[10] * s + r[14]) * a),
      this
    );
  }
  applyQuaternion(e) {
    const t = this.x,
      i = this.y,
      s = this.z,
      r = e.x,
      a = e.y,
      o = e.z,
      l = e.w,
      c = 2 * (a * s - o * i),
      u = 2 * (o * t - r * s),
      f = 2 * (r * i - a * t);
    return (
      (this.x = t + l * c + a * f - o * u),
      (this.y = i + l * u + o * c - r * f),
      (this.z = s + l * f + r * u - a * c),
      this
    );
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    const t = this.x,
      i = this.y,
      s = this.z,
      r = e.elements;
    return (
      (this.x = r[0] * t + r[4] * i + r[8] * s),
      (this.y = r[1] * t + r[5] * i + r[9] * s),
      (this.z = r[2] * t + r[6] * i + r[10] * s),
      this.normalize()
    );
  }
  divide(e) {
    return ((this.x /= e.x), (this.y /= e.y), (this.z /= e.z), this);
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return ((this.x = Math.min(this.x, e.x)), (this.y = Math.min(this.y, e.y)), (this.z = Math.min(this.z, e.z)), this);
  }
  max(e) {
    return ((this.x = Math.max(this.x, e.x)), (this.y = Math.max(this.y, e.y)), (this.z = Math.max(this.z, e.z)), this);
  }
  clamp(e, t) {
    return ((this.x = st(this.x, e.x, t.x)), (this.y = st(this.y, e.y, t.y)), (this.z = st(this.z, e.z, t.z)), this);
  }
  clampScalar(e, t) {
    return ((this.x = st(this.x, e, t)), (this.y = st(this.y, e, t)), (this.z = st(this.z, e, t)), this);
  }
  clampLength(e, t) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(st(i, e, t));
  }
  floor() {
    return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), (this.z = Math.floor(this.z)), this);
  }
  ceil() {
    return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), (this.z = Math.ceil(this.z)), this);
  }
  round() {
    return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), (this.z = Math.round(this.z)), this);
  }
  roundToZero() {
    return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), (this.z = Math.trunc(this.z)), this);
  }
  negate() {
    return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this);
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return ((this.x += (e.x - this.x) * t), (this.y += (e.y - this.y) * t), (this.z += (e.z - this.z) * t), this);
  }
  lerpVectors(e, t, i) {
    return ((this.x = e.x + (t.x - e.x) * i), (this.y = e.y + (t.y - e.y) * i), (this.z = e.z + (t.z - e.z) * i), this);
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, t) {
    const i = e.x,
      s = e.y,
      r = e.z,
      a = t.x,
      o = t.y,
      l = t.z;
    return ((this.x = s * l - r * o), (this.y = r * a - i * l), (this.z = i * o - s * a), this);
  }
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const i = e.dot(this) / t;
    return this.copy(e).multiplyScalar(i);
  }
  projectOnPlane(e) {
    return (xo.copy(this).projectOnVector(e), this.sub(xo));
  }
  reflect(e) {
    return this.sub(xo.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const i = this.dot(e) / t;
    return Math.acos(st(i, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x,
      i = this.y - e.y,
      s = this.z - e.z;
    return t * t + i * i + s * s;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, i) {
    const s = Math.sin(t) * e;
    return ((this.x = s * Math.sin(i)), (this.y = Math.cos(t) * e), (this.z = s * Math.cos(i)), this);
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, t, i) {
    return ((this.x = e * Math.sin(t)), (this.y = i), (this.z = e * Math.cos(t)), this);
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return ((this.x = t[12]), (this.y = t[13]), (this.z = t[14]), this);
  }
  setFromMatrixScale(e) {
    const t = this.setFromMatrixColumn(e, 0).length(),
      i = this.setFromMatrixColumn(e, 1).length(),
      s = this.setFromMatrixColumn(e, 2).length();
    return ((this.x = t), (this.y = i), (this.z = s), this);
  }
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  setFromEuler(e) {
    return ((this.x = e._x), (this.y = e._y), (this.z = e._z), this);
  }
  setFromColor(e) {
    return ((this.x = e.r), (this.y = e.g), (this.z = e.b), this);
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, t = 0) {
    return ((this.x = e[t]), (this.y = e[t + 1]), (this.z = e[t + 2]), this);
  }
  toArray(e = [], t = 0) {
    return ((e[t] = this.x), (e[t + 1] = this.y), (e[t + 2] = this.z), e);
  }
  fromBufferAttribute(e, t) {
    return ((this.x = e.getX(t)), (this.y = e.getY(t)), (this.z = e.getZ(t)), this);
  }
  random() {
    return ((this.x = Math.random()), (this.y = Math.random()), (this.z = Math.random()), this);
  }
  randomDirection() {
    const e = Math.random() * Math.PI * 2,
      t = Math.random() * 2 - 1,
      i = Math.sqrt(1 - t * t);
    return ((this.x = i * Math.cos(e)), (this.y = t), (this.z = i * Math.sin(e)), this);
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y, yield this.z);
  }
};
wc.prototype.isVector3 = !0;
let q = wc;
const xo = new q(),
  bu = new Wi(),
  Rc = class Rc {
    constructor(e, t, i, s, r, a, o, l, c) {
      ((this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]), e !== void 0 && this.set(e, t, i, s, r, a, o, l, c));
    }
    set(e, t, i, s, r, a, o, l, c) {
      const u = this.elements;
      return (
        (u[0] = e),
        (u[1] = s),
        (u[2] = o),
        (u[3] = t),
        (u[4] = r),
        (u[5] = l),
        (u[6] = i),
        (u[7] = a),
        (u[8] = c),
        this
      );
    }
    identity() {
      return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
    }
    copy(e) {
      const t = this.elements,
        i = e.elements;
      return (
        (t[0] = i[0]),
        (t[1] = i[1]),
        (t[2] = i[2]),
        (t[3] = i[3]),
        (t[4] = i[4]),
        (t[5] = i[5]),
        (t[6] = i[6]),
        (t[7] = i[7]),
        (t[8] = i[8]),
        this
      );
    }
    extractBasis(e, t, i) {
      return (e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), i.setFromMatrix3Column(this, 2), this);
    }
    setFromMatrix4(e) {
      const t = e.elements;
      return (this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this);
    }
    multiply(e) {
      return this.multiplyMatrices(this, e);
    }
    premultiply(e) {
      return this.multiplyMatrices(e, this);
    }
    multiplyMatrices(e, t) {
      const i = e.elements,
        s = t.elements,
        r = this.elements,
        a = i[0],
        o = i[3],
        l = i[6],
        c = i[1],
        u = i[4],
        f = i[7],
        h = i[2],
        d = i[5],
        _ = i[8],
        x = s[0],
        g = s[3],
        m = s[6],
        E = s[1],
        w = s[4],
        y = s[7],
        C = s[2],
        b = s[5],
        p = s[8];
      return (
        (r[0] = a * x + o * E + l * C),
        (r[3] = a * g + o * w + l * b),
        (r[6] = a * m + o * y + l * p),
        (r[1] = c * x + u * E + f * C),
        (r[4] = c * g + u * w + f * b),
        (r[7] = c * m + u * y + f * p),
        (r[2] = h * x + d * E + _ * C),
        (r[5] = h * g + d * w + _ * b),
        (r[8] = h * m + d * y + _ * p),
        this
      );
    }
    multiplyScalar(e) {
      const t = this.elements;
      return (
        (t[0] *= e),
        (t[3] *= e),
        (t[6] *= e),
        (t[1] *= e),
        (t[4] *= e),
        (t[7] *= e),
        (t[2] *= e),
        (t[5] *= e),
        (t[8] *= e),
        this
      );
    }
    determinant() {
      const e = this.elements,
        t = e[0],
        i = e[1],
        s = e[2],
        r = e[3],
        a = e[4],
        o = e[5],
        l = e[6],
        c = e[7],
        u = e[8];
      return t * a * u - t * o * c - i * r * u + i * o * l + s * r * c - s * a * l;
    }
    invert() {
      const e = this.elements,
        t = e[0],
        i = e[1],
        s = e[2],
        r = e[3],
        a = e[4],
        o = e[5],
        l = e[6],
        c = e[7],
        u = e[8],
        f = u * a - o * c,
        h = o * l - u * r,
        d = c * r - a * l,
        _ = t * f + i * h + s * d;
      if (_ === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      const x = 1 / _;
      return (
        (e[0] = f * x),
        (e[1] = (s * c - u * i) * x),
        (e[2] = (o * i - s * a) * x),
        (e[3] = h * x),
        (e[4] = (u * t - s * l) * x),
        (e[5] = (s * r - o * t) * x),
        (e[6] = d * x),
        (e[7] = (i * l - c * t) * x),
        (e[8] = (a * t - i * r) * x),
        this
      );
    }
    transpose() {
      let e;
      const t = this.elements;
      return (
        (e = t[1]),
        (t[1] = t[3]),
        (t[3] = e),
        (e = t[2]),
        (t[2] = t[6]),
        (t[6] = e),
        (e = t[5]),
        (t[5] = t[7]),
        (t[7] = e),
        this
      );
    }
    getNormalMatrix(e) {
      return this.setFromMatrix4(e).invert().transpose();
    }
    transposeIntoArray(e) {
      const t = this.elements;
      return (
        (e[0] = t[0]),
        (e[1] = t[3]),
        (e[2] = t[6]),
        (e[3] = t[1]),
        (e[4] = t[4]),
        (e[5] = t[7]),
        (e[6] = t[2]),
        (e[7] = t[5]),
        (e[8] = t[8]),
        this
      );
    }
    setUvTransform(e, t, i, s, r, a, o) {
      const l = Math.cos(r),
        c = Math.sin(r);
      return (
        this.set(i * l, i * c, -i * (l * a + c * o) + a + e, -s * c, s * l, -s * (-c * a + l * o) + o + t, 0, 0, 1),
        this
      );
    }
    scale(e, t) {
      return (
        Fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),
        this.premultiply(Mo.makeScale(e, t)),
        this
      );
    }
    rotate(e) {
      return (
        Fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),
        this.premultiply(Mo.makeRotation(-e)),
        this
      );
    }
    translate(e, t) {
      return (
        Fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),
        this.premultiply(Mo.makeTranslation(e, t)),
        this
      );
    }
    makeTranslation(e, t) {
      return (e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this);
    }
    makeRotation(e) {
      const t = Math.cos(e),
        i = Math.sin(e);
      return (this.set(t, -i, 0, i, t, 0, 0, 0, 1), this);
    }
    makeScale(e, t) {
      return (this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this);
    }
    equals(e) {
      const t = this.elements,
        i = e.elements;
      for (let s = 0; s < 9; s++) if (t[s] !== i[s]) return !1;
      return !0;
    }
    fromArray(e, t = 0) {
      for (let i = 0; i < 9; i++) this.elements[i] = e[i + t];
      return this;
    }
    toArray(e = [], t = 0) {
      const i = this.elements;
      return (
        (e[t] = i[0]),
        (e[t + 1] = i[1]),
        (e[t + 2] = i[2]),
        (e[t + 3] = i[3]),
        (e[t + 4] = i[4]),
        (e[t + 5] = i[5]),
        (e[t + 6] = i[6]),
        (e[t + 7] = i[7]),
        (e[t + 8] = i[8]),
        e
      );
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  };
Rc.prototype.isMatrix3 = !0;
let tt = Rc;
const Mo = new tt(),
  Tu = new tt().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322),
  Au = new tt().set(
    3.2409699,
    -1.5373832,
    -0.4986108,
    -0.9692436,
    1.8759675,
    0.0415551,
    0.0556301,
    -0.203977,
    1.0569715,
  );
function d_() {
  const n = {
      enabled: !0,
      workingColorSpace: Fa,
      spaces: {},
      convert: function (s, r, a) {
        return (
          this.enabled === !1 ||
            r === a ||
            !r ||
            !a ||
            (this.spaces[r].transfer === Mt && ((s.r = bi(s.r)), (s.g = bi(s.g)), (s.b = bi(s.b))),
            this.spaces[r].primaries !== this.spaces[a].primaries &&
              (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[a].fromXYZ)),
            this.spaces[a].transfer === Mt && ((s.r = Os(s.r)), (s.g = Os(s.g)), (s.b = Os(s.b)))),
          s
        );
      },
      workingToColorSpace: function (s, r) {
        return this.convert(s, this.workingColorSpace, r);
      },
      colorSpaceToWorking: function (s, r) {
        return this.convert(s, r, this.workingColorSpace);
      },
      getPrimaries: function (s) {
        return this.spaces[s].primaries;
      },
      getTransfer: function (s) {
        return s === Ui ? Oa : this.spaces[s].transfer;
      },
      getToneMappingMode: function (s) {
        return this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard";
      },
      getLuminanceCoefficients: function (s, r = this.workingColorSpace) {
        return s.fromArray(this.spaces[r].luminanceCoefficients);
      },
      define: function (s) {
        Object.assign(this.spaces, s);
      },
      _getMatrix: function (s, r, a) {
        return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ);
      },
      _getDrawingBufferColorSpace: function (s) {
        return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
      },
      _getUnpackColorSpace: function (s = this.workingColorSpace) {
        return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
      },
    },
    e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
    t = [0.2126, 0.7152, 0.0722],
    i = [0.3127, 0.329];
  return (
    n.define({
      [Fa]: {
        primaries: e,
        whitePoint: i,
        transfer: Oa,
        toXYZ: Tu,
        fromXYZ: Au,
        luminanceCoefficients: t,
        workingColorSpaceConfig: { unpackColorSpace: mn },
        outputColorSpaceConfig: { drawingBufferColorSpace: mn },
      },
      [mn]: {
        primaries: e,
        whitePoint: i,
        transfer: Mt,
        toXYZ: Tu,
        fromXYZ: Au,
        luminanceCoefficients: t,
        outputColorSpaceConfig: { drawingBufferColorSpace: mn },
      },
    }),
    n
  );
}
const ft = d_();
function bi(n) {
  return n < 0.04045 ? n * 0.0773993808 : Math.pow(n * 0.9478672986 + 0.0521327014, 2.4);
}
function Os(n) {
  return n < 0.0031308 ? n * 12.92 : 1.055 * Math.pow(n, 0.41666) - 0.055;
}
let gs;
class p_ {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let i;
    if (e instanceof HTMLCanvasElement) i = e;
    else {
      (gs === void 0 && (gs = Ba("canvas")), (gs.width = e.width), (gs.height = e.height));
      const s = gs.getContext("2d");
      (e instanceof ImageData ? s.putImageData(e, 0, 0) : s.drawImage(e, 0, 0, e.width, e.height), (i = gs));
    }
    return i.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (
      (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement) ||
      (typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement) ||
      (typeof ImageBitmap < "u" && e instanceof ImageBitmap)
    ) {
      const t = Ba("canvas");
      ((t.width = e.width), (t.height = e.height));
      const i = t.getContext("2d");
      i.drawImage(e, 0, 0, e.width, e.height);
      const s = i.getImageData(0, 0, e.width, e.height),
        r = s.data;
      for (let a = 0; a < r.length; a++) r[a] = bi(r[a] / 255) * 255;
      return (i.putImageData(s, 0, 0), t);
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let i = 0; i < t.length; i++)
        t instanceof Uint8Array || t instanceof Uint8ClampedArray
          ? (t[i] = Math.floor(bi(t[i] / 255) * 255))
          : (t[i] = bi(t[i]));
      return { data: t, width: e.width, height: e.height };
    } else return (Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e);
  }
}
let m_ = 0;
class Mc {
  constructor(e = null) {
    ((this.isTextureSource = !0),
      Object.defineProperty(this, "id", { value: m_++ }),
      (this.uuid = Ws()),
      (this.data = e),
      (this.dataReady = !0),
      (this.version = 0));
  }
  getSize(e) {
    const t = this.data;
    return (
      typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement
        ? e.set(t.videoWidth, t.videoHeight, 0)
        : typeof VideoFrame < "u" && t instanceof VideoFrame
          ? e.set(t.displayWidth, t.displayHeight, 0)
          : t !== null
            ? e.set(t.width || 0, t.height || 0, t.depth || 0)
            : e.set(0, 0, 0),
      e
    );
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
    const i = { uuid: this.uuid, url: "" },
      s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let a = 0, o = s.length; a < o; a++) s[a].isDataTexture ? r.push(So(s[a].image)) : r.push(So(s[a]));
      } else r = So(s);
      i.url = r;
    }
    return (t || (e.images[this.uuid] = i), i);
  }
}
function So(n) {
  return (typeof HTMLImageElement < "u" && n instanceof HTMLImageElement) ||
    (typeof HTMLCanvasElement < "u" && n instanceof HTMLCanvasElement) ||
    (typeof ImageBitmap < "u" && n instanceof ImageBitmap)
    ? p_.getDataURL(n)
    : n.data
      ? { data: Array.from(n.data), width: n.width, height: n.height, type: n.data.constructor.name }
      : (Ze("Texture: Unable to serialize Texture."), {});
}
let g_ = 0;
const yo = new q();
class ln extends Yi {
  constructor(
    e = ln.DEFAULT_IMAGE,
    t = ln.DEFAULT_MAPPING,
    i = yi,
    s = yi,
    r = un,
    a = Oi,
    o = Jn,
    l = gn,
    c = ln.DEFAULT_ANISOTROPY,
    u = Ui,
  ) {
    (super(),
      (this.isTexture = !0),
      Object.defineProperty(this, "id", { value: g_++ }),
      (this.uuid = Ws()),
      (this.name = ""),
      (this.source = new Mc(e)),
      (this.mipmaps = []),
      (this.mapping = t),
      (this.channel = 0),
      (this.wrapS = i),
      (this.wrapT = s),
      (this.magFilter = r),
      (this.minFilter = a),
      (this.anisotropy = c),
      (this.format = o),
      (this.internalFormat = null),
      (this.type = l),
      (this.offset = new Ke(0, 0)),
      (this.repeat = new Ke(1, 1)),
      (this.center = new Ke(0, 0)),
      (this.rotation = 0),
      (this.matrixAutoUpdate = !0),
      (this.matrix = new tt()),
      (this.generateMipmaps = !0),
      (this.mipmapsAutoUpdate = !0),
      (this.premultiplyAlpha = !1),
      (this.flipY = !0),
      (this.unpackAlignment = 4),
      (this.colorSpace = u),
      (this.userData = {}),
      (this.updateRanges = []),
      (this.version = 0),
      (this.onUpdate = null),
      (this.renderTarget = null),
      (this.isRenderTargetTexture = !1),
      (this.isArrayTexture = !!(e && e.depth && e.depth > 1)),
      (this.pmremVersion = 0),
      (this.isPMREMTexture = !1),
      (this.normalized = !1));
  }
  get width() {
    return this.source.getSize(yo).x;
  }
  get height() {
    return this.source.getSize(yo).y;
  }
  get depth() {
    return this.source.getSize(yo).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(
      this.offset.x,
      this.offset.y,
      this.repeat.x,
      this.repeat.y,
      this.rotation,
      this.center.x,
      this.center.y,
    );
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return (
      (this.name = e.name),
      (this.source = e.source),
      (this.mipmaps = e.mipmaps.slice(0)),
      (this.mapping = e.mapping),
      (this.channel = e.channel),
      (this.wrapS = e.wrapS),
      (this.wrapT = e.wrapT),
      (this.magFilter = e.magFilter),
      (this.minFilter = e.minFilter),
      (this.anisotropy = e.anisotropy),
      (this.format = e.format),
      (this.internalFormat = e.internalFormat),
      (this.type = e.type),
      (this.normalized = e.normalized),
      this.offset.copy(e.offset),
      this.repeat.copy(e.repeat),
      this.center.copy(e.center),
      (this.rotation = e.rotation),
      (this.matrixAutoUpdate = e.matrixAutoUpdate),
      this.matrix.copy(e.matrix),
      (this.generateMipmaps = e.generateMipmaps),
      (this.mipmapsAutoUpdate = e.mipmapsAutoUpdate),
      (this.premultiplyAlpha = e.premultiplyAlpha),
      (this.flipY = e.flipY),
      (this.unpackAlignment = e.unpackAlignment),
      (this.colorSpace = e.colorSpace),
      (this.renderTarget = e.renderTarget),
      (this.isRenderTargetTexture = e.isRenderTargetTexture),
      (this.isPMREMTexture = e.isPMREMTexture),
      (this.isArrayTexture = e.isArrayTexture),
      (this.userData = JSON.parse(JSON.stringify(e.userData))),
      (this.needsUpdate = !0),
      this
    );
  }
  setValues(e) {
    for (const t in e) {
      const i = e[t];
      if (i === void 0) {
        Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      const s = this[t];
      if (s === void 0) {
        Ze(`Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      (s && i && s.isVector2 && i.isVector2) ||
      (s && i && s.isVector3 && i.isVector3) ||
      (s && i && s.isMatrix3 && i.isMatrix3)
        ? s.copy(i)
        : (this[t] = i);
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
    const i = {
      metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(e).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      normalized: this.normalized,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      mipmapsAutoUpdate: this.mipmapsAutoUpdate,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment,
    };
    return (Object.keys(this.userData).length > 0 && (i.userData = this.userData), t || (e.textures[this.uuid] = i), i);
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== Wf) return e;
    if ((e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1))
      switch (this.wrapS) {
        case ul:
          e.x = e.x - Math.floor(e.x);
          break;
        case yi:
          e.x = e.x < 0 ? 0 : 1;
          break;
        case hl:
          Math.abs(Math.floor(e.x) % 2) === 1 ? (e.x = Math.ceil(e.x) - e.x) : (e.x = e.x - Math.floor(e.x));
          break;
      }
    if (e.y < 0 || e.y > 1)
      switch (this.wrapT) {
        case ul:
          e.y = e.y - Math.floor(e.y);
          break;
        case yi:
          e.y = e.y < 0 ? 0 : 1;
          break;
        case hl:
          Math.abs(Math.floor(e.y) % 2) === 1 ? (e.y = Math.ceil(e.y) - e.y) : (e.y = e.y - Math.floor(e.y));
          break;
      }
    return (this.flipY && (e.y = 1 - e.y), e);
  }
  set needsUpdate(e) {
    e === !0 && (this.version++, (this.source.needsUpdate = !0));
  }
  set needsPMREMUpdate(e) {
    e === !0 && this.pmremVersion++;
  }
}
ln.DEFAULT_IMAGE = null;
ln.DEFAULT_MAPPING = Wf;
ln.DEFAULT_ANISOTROPY = 1;
const Cc = class Cc {
  constructor(e = 0, t = 0, i = 0, s = 1) {
    ((this.x = e), (this.y = t), (this.z = i), (this.w = s));
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, t, i, s) {
    return ((this.x = e), (this.y = t), (this.z = i), (this.w = s), this);
  }
  setScalar(e) {
    return ((this.x = e), (this.y = e), (this.z = e), (this.w = e), this);
  }
  setX(e) {
    return ((this.x = e), this);
  }
  setY(e) {
    return ((this.y = e), this);
  }
  setZ(e) {
    return ((this.z = e), this);
  }
  setW(e) {
    return ((this.w = e), this);
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return ((this.x = e.x), (this.y = e.y), (this.z = e.z), (this.w = e.w !== void 0 ? e.w : 1), this);
  }
  add(e) {
    return ((this.x += e.x), (this.y += e.y), (this.z += e.z), (this.w += e.w), this);
  }
  addScalar(e) {
    return ((this.x += e), (this.y += e), (this.z += e), (this.w += e), this);
  }
  addVectors(e, t) {
    return ((this.x = e.x + t.x), (this.y = e.y + t.y), (this.z = e.z + t.z), (this.w = e.w + t.w), this);
  }
  addScaledVector(e, t) {
    return ((this.x += e.x * t), (this.y += e.y * t), (this.z += e.z * t), (this.w += e.w * t), this);
  }
  sub(e) {
    return ((this.x -= e.x), (this.y -= e.y), (this.z -= e.z), (this.w -= e.w), this);
  }
  subScalar(e) {
    return ((this.x -= e), (this.y -= e), (this.z -= e), (this.w -= e), this);
  }
  subVectors(e, t) {
    return ((this.x = e.x - t.x), (this.y = e.y - t.y), (this.z = e.z - t.z), (this.w = e.w - t.w), this);
  }
  multiply(e) {
    return ((this.x *= e.x), (this.y *= e.y), (this.z *= e.z), (this.w *= e.w), this);
  }
  multiplyScalar(e) {
    return ((this.x *= e), (this.y *= e), (this.z *= e), (this.w *= e), this);
  }
  applyMatrix4(e) {
    const t = this.x,
      i = this.y,
      s = this.z,
      r = this.w,
      a = e.elements;
    return (
      (this.x = a[0] * t + a[4] * i + a[8] * s + a[12] * r),
      (this.y = a[1] * t + a[5] * i + a[9] * s + a[13] * r),
      (this.z = a[2] * t + a[6] * i + a[10] * s + a[14] * r),
      (this.w = a[3] * t + a[7] * i + a[11] * s + a[15] * r),
      this
    );
  }
  divide(e) {
    return ((this.x /= e.x), (this.y /= e.y), (this.z /= e.z), (this.w /= e.w), this);
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    const t = Math.sqrt(1 - e.w * e.w);
    return (
      t < 1e-4
        ? ((this.x = 1), (this.y = 0), (this.z = 0))
        : ((this.x = e.x / t), (this.y = e.y / t), (this.z = e.z / t)),
      this
    );
  }
  setAxisAngleFromRotationMatrix(e) {
    let t, i, s, r;
    const l = e.elements,
      c = l[0],
      u = l[4],
      f = l[8],
      h = l[1],
      d = l[5],
      _ = l[9],
      x = l[2],
      g = l[6],
      m = l[10];
    if (Math.abs(u - h) < 0.01 && Math.abs(f - x) < 0.01 && Math.abs(_ - g) < 0.01) {
      if (Math.abs(u + h) < 0.1 && Math.abs(f + x) < 0.1 && Math.abs(_ + g) < 0.1 && Math.abs(c + d + m - 3) < 0.1)
        return (this.set(1, 0, 0, 0), this);
      t = Math.PI;
      const w = (c + 1) / 2,
        y = (d + 1) / 2,
        C = (m + 1) / 2,
        b = (u + h) / 4,
        p = (f + x) / 4,
        S = (_ + g) / 4;
      return (
        w > y && w > C
          ? w < 0.01
            ? ((i = 0), (s = 0.707106781), (r = 0.707106781))
            : ((i = Math.sqrt(w)), (s = b / i), (r = p / i))
          : y > C
            ? y < 0.01
              ? ((i = 0.707106781), (s = 0), (r = 0.707106781))
              : ((s = Math.sqrt(y)), (i = b / s), (r = S / s))
            : C < 0.01
              ? ((i = 0.707106781), (s = 0.707106781), (r = 0))
              : ((r = Math.sqrt(C)), (i = p / r), (s = S / r)),
        this.set(i, s, r, t),
        this
      );
    }
    let E = Math.sqrt((g - _) * (g - _) + (f - x) * (f - x) + (h - u) * (h - u));
    return (
      Math.abs(E) < 0.001 && (E = 1),
      (this.x = (g - _) / E),
      (this.y = (f - x) / E),
      (this.z = (h - u) / E),
      (this.w = Math.acos((c + d + m - 1) / 2)),
      this
    );
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return ((this.x = t[12]), (this.y = t[13]), (this.z = t[14]), (this.w = t[15]), this);
  }
  min(e) {
    return (
      (this.x = Math.min(this.x, e.x)),
      (this.y = Math.min(this.y, e.y)),
      (this.z = Math.min(this.z, e.z)),
      (this.w = Math.min(this.w, e.w)),
      this
    );
  }
  max(e) {
    return (
      (this.x = Math.max(this.x, e.x)),
      (this.y = Math.max(this.y, e.y)),
      (this.z = Math.max(this.z, e.z)),
      (this.w = Math.max(this.w, e.w)),
      this
    );
  }
  clamp(e, t) {
    return (
      (this.x = st(this.x, e.x, t.x)),
      (this.y = st(this.y, e.y, t.y)),
      (this.z = st(this.z, e.z, t.z)),
      (this.w = st(this.w, e.w, t.w)),
      this
    );
  }
  clampScalar(e, t) {
    return (
      (this.x = st(this.x, e, t)),
      (this.y = st(this.y, e, t)),
      (this.z = st(this.z, e, t)),
      (this.w = st(this.w, e, t)),
      this
    );
  }
  clampLength(e, t) {
    const i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(st(i, e, t));
  }
  floor() {
    return (
      (this.x = Math.floor(this.x)),
      (this.y = Math.floor(this.y)),
      (this.z = Math.floor(this.z)),
      (this.w = Math.floor(this.w)),
      this
    );
  }
  ceil() {
    return (
      (this.x = Math.ceil(this.x)),
      (this.y = Math.ceil(this.y)),
      (this.z = Math.ceil(this.z)),
      (this.w = Math.ceil(this.w)),
      this
    );
  }
  round() {
    return (
      (this.x = Math.round(this.x)),
      (this.y = Math.round(this.y)),
      (this.z = Math.round(this.z)),
      (this.w = Math.round(this.w)),
      this
    );
  }
  roundToZero() {
    return (
      (this.x = Math.trunc(this.x)),
      (this.y = Math.trunc(this.y)),
      (this.z = Math.trunc(this.z)),
      (this.w = Math.trunc(this.w)),
      this
    );
  }
  negate() {
    return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), (this.w = -this.w), this);
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return (
      (this.x += (e.x - this.x) * t),
      (this.y += (e.y - this.y) * t),
      (this.z += (e.z - this.z) * t),
      (this.w += (e.w - this.w) * t),
      this
    );
  }
  lerpVectors(e, t, i) {
    return (
      (this.x = e.x + (t.x - e.x) * i),
      (this.y = e.y + (t.y - e.y) * i),
      (this.z = e.z + (t.z - e.z) * i),
      (this.w = e.w + (t.w - e.w) * i),
      this
    );
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, t = 0) {
    return ((this.x = e[t]), (this.y = e[t + 1]), (this.z = e[t + 2]), (this.w = e[t + 3]), this);
  }
  toArray(e = [], t = 0) {
    return ((e[t] = this.x), (e[t + 1] = this.y), (e[t + 2] = this.z), (e[t + 3] = this.w), e);
  }
  fromBufferAttribute(e, t) {
    return ((this.x = e.getX(t)), (this.y = e.getY(t)), (this.z = e.getZ(t)), (this.w = e.getW(t)), this);
  }
  random() {
    return (
      (this.x = Math.random()),
      (this.y = Math.random()),
      (this.z = Math.random()),
      (this.w = Math.random()),
      this
    );
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y, yield this.z, yield this.w);
  }
};
Cc.prototype.isVector4 = !0;
let Lt = Cc;
class __ extends Yi {
  constructor(e = 1, t = 1, i = {}) {
    (super(),
      (i = Object.assign(
        {
          generateMipmaps: !1,
          internalFormat: null,
          minFilter: un,
          depthBuffer: !0,
          stencilBuffer: !1,
          resolveColorBuffer: !0,
          resolveDepthBuffer: !0,
          resolveStencilBuffer: !0,
          storeMultisampledColorBuffer: !0,
          storeMultisampledDepthBuffer: !0,
          storeMultisampledStencilBuffer: !0,
          depthTexture: null,
          samples: 0,
          count: 1,
          depth: 1,
          multiview: !1,
          useArrayDepthTexture: !1,
        },
        i,
      )),
      (this.isRenderTarget = !0),
      (this.width = e),
      (this.height = t),
      (this.depth = i.depth),
      (this.scissor = new Lt(0, 0, e, t)),
      (this.scissorTest = !1),
      (this.viewport = new Lt(0, 0, e, t)),
      (this.textures = []));
    const s = i.count;
    for (let r = 0; r < s; r++)
      ((this.textures[r] = new ln({ width: e, height: t, depth: i.depth })),
        (this.textures[r].isRenderTargetTexture = !0),
        (this.textures[r].renderTarget = this));
    (this._setTextureOptions(i),
      (this.depthBuffer = i.depthBuffer),
      (this.stencilBuffer = i.stencilBuffer),
      (this.resolveColorBuffer = i.resolveColorBuffer),
      (this.resolveDepthBuffer = i.resolveDepthBuffer),
      (this.resolveStencilBuffer = i.resolveStencilBuffer),
      (this.storeMultisampledColorBuffer = i.storeMultisampledColorBuffer),
      (this.storeMultisampledDepthBuffer = i.storeMultisampledDepthBuffer),
      (this.storeMultisampledStencilBuffer = i.storeMultisampledStencilBuffer),
      (this._depthTexture = null),
      (this.depthTexture = i.depthTexture),
      (this.samples = i.samples),
      (this.multiview = i.multiview),
      (this.useArrayDepthTexture = i.useArrayDepthTexture));
  }
  _setTextureOptions(e = {}) {
    const t = { minFilter: un, generateMipmaps: !1, flipY: !1, internalFormat: null };
    (e.mapping !== void 0 && (t.mapping = e.mapping),
      e.wrapS !== void 0 && (t.wrapS = e.wrapS),
      e.wrapT !== void 0 && (t.wrapT = e.wrapT),
      e.wrapR !== void 0 && (t.wrapR = e.wrapR),
      e.magFilter !== void 0 && (t.magFilter = e.magFilter),
      e.minFilter !== void 0 && (t.minFilter = e.minFilter),
      e.format !== void 0 && (t.format = e.format),
      e.type !== void 0 && (t.type = e.type),
      e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy),
      e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace),
      e.flipY !== void 0 && (t.flipY = e.flipY),
      e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps),
      e.mipmapsAutoUpdate !== void 0 && (t.mipmapsAutoUpdate = e.mipmapsAutoUpdate),
      e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat));
    for (let i = 0; i < this.textures.length; i++) this.textures[i].setValues(t);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    (this._depthTexture !== null &&
      this._depthTexture.renderTarget === this &&
      (this._depthTexture.renderTarget = null),
      e !== null && e.renderTarget === null && (e.renderTarget = this),
      (this._depthTexture = e));
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(e, t, i = 1) {
    if (this.width !== e || this.height !== t || this.depth !== i) {
      ((this.width = e), (this.height = t), (this.depth = i));
      for (let s = 0, r = this.textures.length; s < r; s++)
        ((this.textures[s].image.width = e),
          (this.textures[s].image.height = t),
          (this.textures[s].image.depth = i),
          this.textures[s].isData3DTexture !== !0 &&
            (this.textures[s].isArrayTexture = this.textures[s].image.depth > 1));
      this.dispose();
    }
    (this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t));
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    ((this.width = e.width),
      (this.height = e.height),
      (this.depth = e.depth),
      this.scissor.copy(e.scissor),
      (this.scissorTest = e.scissorTest),
      this.viewport.copy(e.viewport),
      (this.textures.length = 0));
    for (let t = 0, i = e.textures.length; t < i; t++) {
      ((this.textures[t] = e.textures[t].clone()),
        (this.textures[t].isRenderTargetTexture = !0),
        (this.textures[t].renderTarget = this));
      const s = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new Mc(s);
    }
    if (
      ((this.depthBuffer = e.depthBuffer),
      (this.stencilBuffer = e.stencilBuffer),
      (this.resolveColorBuffer = e.resolveColorBuffer),
      (this.resolveDepthBuffer = e.resolveDepthBuffer),
      (this.resolveStencilBuffer = e.resolveStencilBuffer),
      (this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer),
      (this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer),
      (this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer),
      e.depthTexture !== null)
    )
      if (e.depthTexture.renderTarget === e) {
        const t = e.depthTexture.clone();
        ((t.renderTarget = null), (this.depthTexture = t));
      } else this.depthTexture = e.depthTexture;
    else this.depthTexture = null;
    return (
      (this.samples = e.samples),
      (this.multiview = e.multiview),
      (this.useArrayDepthTexture = e.useArrayDepthTexture),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class ei extends __ {
  constructor(e = 1, t = 1, i = {}) {
    (super(e, t, i), (this.isWebGLRenderTarget = !0));
  }
}
class ad extends ln {
  constructor(e = null, t = 1, i = 1, s = 1) {
    (super(null),
      (this.isDataArrayTexture = !0),
      (this.image = { data: e, width: t, height: i, depth: s }),
      (this.magFilter = Xt),
      (this.minFilter = Xt),
      (this.wrapR = yi),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1),
      (this.layerUpdates = new Set()));
  }
  copy(e) {
    return (super.copy(e), (this.wrapR = e.wrapR), this);
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class v_ extends ln {
  constructor(e = null, t = 1, i = 1, s = 1) {
    (super(null),
      (this.isData3DTexture = !0),
      (this.image = { data: e, width: t, height: i, depth: s }),
      (this.magFilter = Xt),
      (this.minFilter = Xt),
      (this.wrapR = yi),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
  copy(e) {
    return (super.copy(e), (this.wrapR = e.wrapR), this);
  }
}
const Ha = class Ha {
  constructor(e, t, i, s, r, a, o, l, c, u, f, h, d, _, x, g) {
    ((this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
      e !== void 0 && this.set(e, t, i, s, r, a, o, l, c, u, f, h, d, _, x, g));
  }
  set(e, t, i, s, r, a, o, l, c, u, f, h, d, _, x, g) {
    const m = this.elements;
    return (
      (m[0] = e),
      (m[4] = t),
      (m[8] = i),
      (m[12] = s),
      (m[1] = r),
      (m[5] = a),
      (m[9] = o),
      (m[13] = l),
      (m[2] = c),
      (m[6] = u),
      (m[10] = f),
      (m[14] = h),
      (m[3] = d),
      (m[7] = _),
      (m[11] = x),
      (m[15] = g),
      this
    );
  }
  identity() {
    return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
  }
  clone() {
    return new Ha().fromArray(this.elements);
  }
  copy(e) {
    const t = this.elements,
      i = e.elements;
    return (
      (t[0] = i[0]),
      (t[1] = i[1]),
      (t[2] = i[2]),
      (t[3] = i[3]),
      (t[4] = i[4]),
      (t[5] = i[5]),
      (t[6] = i[6]),
      (t[7] = i[7]),
      (t[8] = i[8]),
      (t[9] = i[9]),
      (t[10] = i[10]),
      (t[11] = i[11]),
      (t[12] = i[12]),
      (t[13] = i[13]),
      (t[14] = i[14]),
      (t[15] = i[15]),
      this
    );
  }
  copyPosition(e) {
    const t = this.elements,
      i = e.elements;
    return ((t[12] = i[12]), (t[13] = i[13]), (t[14] = i[14]), this);
  }
  setFromMatrix3(e) {
    const t = e.elements;
    return (this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this);
  }
  extractBasis(e, t, i) {
    return this.determinantAffine() === 0
      ? (e.set(1, 0, 0), t.set(0, 1, 0), i.set(0, 0, 1), this)
      : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), i.setFromMatrixColumn(this, 2), this);
  }
  makeBasis(e, t, i) {
    return (this.set(e.x, t.x, i.x, 0, e.y, t.y, i.y, 0, e.z, t.z, i.z, 0, 0, 0, 0, 1), this);
  }
  extractRotation(e) {
    if (e.determinantAffine() === 0) return this.identity();
    const t = this.elements,
      i = e.elements,
      s = 1 / _s.setFromMatrixColumn(e, 0).length(),
      r = 1 / _s.setFromMatrixColumn(e, 1).length(),
      a = 1 / _s.setFromMatrixColumn(e, 2).length();
    return (
      (t[0] = i[0] * s),
      (t[1] = i[1] * s),
      (t[2] = i[2] * s),
      (t[3] = 0),
      (t[4] = i[4] * r),
      (t[5] = i[5] * r),
      (t[6] = i[6] * r),
      (t[7] = 0),
      (t[8] = i[8] * a),
      (t[9] = i[9] * a),
      (t[10] = i[10] * a),
      (t[11] = 0),
      (t[12] = 0),
      (t[13] = 0),
      (t[14] = 0),
      (t[15] = 1),
      this
    );
  }
  makeRotationFromEuler(e) {
    const t = this.elements,
      i = e.x,
      s = e.y,
      r = e.z,
      a = Math.cos(i),
      o = Math.sin(i),
      l = Math.cos(s),
      c = Math.sin(s),
      u = Math.cos(r),
      f = Math.sin(r);
    if (e.order === "XYZ") {
      const h = a * u,
        d = a * f,
        _ = o * u,
        x = o * f;
      ((t[0] = l * u),
        (t[4] = -l * f),
        (t[8] = c),
        (t[1] = d + _ * c),
        (t[5] = h - x * c),
        (t[9] = -o * l),
        (t[2] = x - h * c),
        (t[6] = _ + d * c),
        (t[10] = a * l));
    } else if (e.order === "YXZ") {
      const h = l * u,
        d = l * f,
        _ = c * u,
        x = c * f;
      ((t[0] = h + x * o),
        (t[4] = _ * o - d),
        (t[8] = a * c),
        (t[1] = a * f),
        (t[5] = a * u),
        (t[9] = -o),
        (t[2] = d * o - _),
        (t[6] = x + h * o),
        (t[10] = a * l));
    } else if (e.order === "ZXY") {
      const h = l * u,
        d = l * f,
        _ = c * u,
        x = c * f;
      ((t[0] = h - x * o),
        (t[4] = -a * f),
        (t[8] = _ + d * o),
        (t[1] = d + _ * o),
        (t[5] = a * u),
        (t[9] = x - h * o),
        (t[2] = -a * c),
        (t[6] = o),
        (t[10] = a * l));
    } else if (e.order === "ZYX") {
      const h = a * u,
        d = a * f,
        _ = o * u,
        x = o * f;
      ((t[0] = l * u),
        (t[4] = _ * c - d),
        (t[8] = h * c + x),
        (t[1] = l * f),
        (t[5] = x * c + h),
        (t[9] = d * c - _),
        (t[2] = -c),
        (t[6] = o * l),
        (t[10] = a * l));
    } else if (e.order === "YZX") {
      const h = a * l,
        d = a * c,
        _ = o * l,
        x = o * c;
      ((t[0] = l * u),
        (t[4] = x - h * f),
        (t[8] = _ * f + d),
        (t[1] = f),
        (t[5] = a * u),
        (t[9] = -o * u),
        (t[2] = -c * u),
        (t[6] = d * f + _),
        (t[10] = h - x * f));
    } else if (e.order === "XZY") {
      const h = a * l,
        d = a * c,
        _ = o * l,
        x = o * c;
      ((t[0] = l * u),
        (t[4] = -f),
        (t[8] = c * u),
        (t[1] = h * f + x),
        (t[5] = a * u),
        (t[9] = d * f - _),
        (t[2] = _ * f - d),
        (t[6] = o * u),
        (t[10] = x * f + h));
    }
    return ((t[3] = 0), (t[7] = 0), (t[11] = 0), (t[12] = 0), (t[13] = 0), (t[14] = 0), (t[15] = 1), this);
  }
  makeRotationFromQuaternion(e) {
    return this.compose(x_, e, M_);
  }
  lookAt(e, t, i) {
    const s = this.elements;
    return (
      dn.subVectors(e, t),
      dn.lengthSq() === 0 && (dn.z = 1),
      dn.normalize(),
      Ri.crossVectors(i, dn),
      Ri.lengthSq() === 0 &&
        (Math.abs(i.z) === 1 ? (dn.x += 1e-4) : (dn.z += 1e-4), dn.normalize(), Ri.crossVectors(i, dn)),
      Ri.normalize(),
      Xr.crossVectors(dn, Ri),
      (s[0] = Ri.x),
      (s[4] = Xr.x),
      (s[8] = dn.x),
      (s[1] = Ri.y),
      (s[5] = Xr.y),
      (s[9] = dn.y),
      (s[2] = Ri.z),
      (s[6] = Xr.z),
      (s[10] = dn.z),
      this
    );
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const i = e.elements,
      s = t.elements,
      r = this.elements,
      a = i[0],
      o = i[4],
      l = i[8],
      c = i[12],
      u = i[1],
      f = i[5],
      h = i[9],
      d = i[13],
      _ = i[2],
      x = i[6],
      g = i[10],
      m = i[14],
      E = i[3],
      w = i[7],
      y = i[11],
      C = i[15],
      b = s[0],
      p = s[4],
      S = s[8],
      O = s[12],
      R = s[1],
      I = s[5],
      G = s[9],
      X = s[13],
      L = s[2],
      Y = s[6],
      Q = s[10],
      B = s[14],
      k = s[3],
      U = s[7],
      V = s[11],
      ue = s[15];
    return (
      (r[0] = a * b + o * R + l * L + c * k),
      (r[4] = a * p + o * I + l * Y + c * U),
      (r[8] = a * S + o * G + l * Q + c * V),
      (r[12] = a * O + o * X + l * B + c * ue),
      (r[1] = u * b + f * R + h * L + d * k),
      (r[5] = u * p + f * I + h * Y + d * U),
      (r[9] = u * S + f * G + h * Q + d * V),
      (r[13] = u * O + f * X + h * B + d * ue),
      (r[2] = _ * b + x * R + g * L + m * k),
      (r[6] = _ * p + x * I + g * Y + m * U),
      (r[10] = _ * S + x * G + g * Q + m * V),
      (r[14] = _ * O + x * X + g * B + m * ue),
      (r[3] = E * b + w * R + y * L + C * k),
      (r[7] = E * p + w * I + y * Y + C * U),
      (r[11] = E * S + w * G + y * Q + C * V),
      (r[15] = E * O + w * X + y * B + C * ue),
      this
    );
  }
  multiplyScalar(e) {
    const t = this.elements;
    return (
      (t[0] *= e),
      (t[4] *= e),
      (t[8] *= e),
      (t[12] *= e),
      (t[1] *= e),
      (t[5] *= e),
      (t[9] *= e),
      (t[13] *= e),
      (t[2] *= e),
      (t[6] *= e),
      (t[10] *= e),
      (t[14] *= e),
      (t[3] *= e),
      (t[7] *= e),
      (t[11] *= e),
      (t[15] *= e),
      this
    );
  }
  determinant() {
    const e = this.elements,
      t = e[0],
      i = e[4],
      s = e[8],
      r = e[12],
      a = e[1],
      o = e[5],
      l = e[9],
      c = e[13],
      u = e[2],
      f = e[6],
      h = e[10],
      d = e[14],
      _ = e[3],
      x = e[7],
      g = e[11],
      m = e[15],
      E = l * d - c * h,
      w = o * d - c * f,
      y = o * h - l * f,
      C = a * d - c * u,
      b = a * h - l * u,
      p = a * f - o * u;
    return (
      t * (x * E - g * w + m * y) -
      i * (_ * E - g * C + m * b) +
      s * (_ * w - x * C + m * p) -
      r * (_ * y - x * b + g * p)
    );
  }
  determinantAffine() {
    const e = this.elements,
      t = e[0],
      i = e[4],
      s = e[8],
      r = e[1],
      a = e[5],
      o = e[9],
      l = e[2],
      c = e[6],
      u = e[10];
    return t * (a * u - o * c) - i * (r * u - o * l) + s * (r * c - a * l);
  }
  transpose() {
    const e = this.elements;
    let t;
    return (
      (t = e[1]),
      (e[1] = e[4]),
      (e[4] = t),
      (t = e[2]),
      (e[2] = e[8]),
      (e[8] = t),
      (t = e[6]),
      (e[6] = e[9]),
      (e[9] = t),
      (t = e[3]),
      (e[3] = e[12]),
      (e[12] = t),
      (t = e[7]),
      (e[7] = e[13]),
      (e[13] = t),
      (t = e[11]),
      (e[11] = e[14]),
      (e[14] = t),
      this
    );
  }
  setPosition(e, t, i) {
    const s = this.elements;
    return (
      e.isVector3 ? ((s[12] = e.x), (s[13] = e.y), (s[14] = e.z)) : ((s[12] = e), (s[13] = t), (s[14] = i)),
      this
    );
  }
  invert() {
    const e = this.elements,
      t = e[0],
      i = e[1],
      s = e[2],
      r = e[3],
      a = e[4],
      o = e[5],
      l = e[6],
      c = e[7],
      u = e[8],
      f = e[9],
      h = e[10],
      d = e[11],
      _ = e[12],
      x = e[13],
      g = e[14],
      m = e[15],
      E = t * o - i * a,
      w = t * l - s * a,
      y = t * c - r * a,
      C = i * l - s * o,
      b = i * c - r * o,
      p = s * c - r * l,
      S = u * x - f * _,
      O = u * g - h * _,
      R = u * m - d * _,
      I = f * g - h * x,
      G = f * m - d * x,
      X = h * m - d * g,
      L = E * X - w * G + y * I + C * R - b * O + p * S;
    if (L === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const Y = 1 / L;
    return (
      (e[0] = (o * X - l * G + c * I) * Y),
      (e[1] = (s * G - i * X - r * I) * Y),
      (e[2] = (x * p - g * b + m * C) * Y),
      (e[3] = (h * b - f * p - d * C) * Y),
      (e[4] = (l * R - a * X - c * O) * Y),
      (e[5] = (t * X - s * R + r * O) * Y),
      (e[6] = (g * y - _ * p - m * w) * Y),
      (e[7] = (u * p - h * y + d * w) * Y),
      (e[8] = (a * G - o * R + c * S) * Y),
      (e[9] = (i * R - t * G - r * S) * Y),
      (e[10] = (_ * b - x * y + m * E) * Y),
      (e[11] = (f * y - u * b - d * E) * Y),
      (e[12] = (o * O - a * I - l * S) * Y),
      (e[13] = (t * I - i * O + s * S) * Y),
      (e[14] = (x * w - _ * C - g * E) * Y),
      (e[15] = (u * C - f * w + h * E) * Y),
      this
    );
  }
  scale(e) {
    const t = this.elements,
      i = e.x,
      s = e.y,
      r = e.z;
    return (
      (t[0] *= i),
      (t[4] *= s),
      (t[8] *= r),
      (t[1] *= i),
      (t[5] *= s),
      (t[9] *= r),
      (t[2] *= i),
      (t[6] *= s),
      (t[10] *= r),
      (t[3] *= i),
      (t[7] *= s),
      (t[11] *= r),
      this
    );
  }
  getMaxScaleOnAxis() {
    const e = this.elements,
      t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2],
      i = e[4] * e[4] + e[5] * e[5] + e[6] * e[6],
      s = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, i, s));
  }
  makeTranslation(e, t, i) {
    return (
      e.isVector3
        ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1)
        : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, i, 0, 0, 0, 1),
      this
    );
  }
  makeRotationX(e) {
    const t = Math.cos(e),
      i = Math.sin(e);
    return (this.set(1, 0, 0, 0, 0, t, -i, 0, 0, i, t, 0, 0, 0, 0, 1), this);
  }
  makeRotationY(e) {
    const t = Math.cos(e),
      i = Math.sin(e);
    return (this.set(t, 0, i, 0, 0, 1, 0, 0, -i, 0, t, 0, 0, 0, 0, 1), this);
  }
  makeRotationZ(e) {
    const t = Math.cos(e),
      i = Math.sin(e);
    return (this.set(t, -i, 0, 0, i, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
  }
  makeRotationAxis(e, t) {
    const i = Math.cos(t),
      s = Math.sin(t),
      r = 1 - i,
      a = e.x,
      o = e.y,
      l = e.z,
      c = r * a,
      u = r * o;
    return (
      this.set(
        c * a + i,
        c * o - s * l,
        c * l + s * o,
        0,
        c * o + s * l,
        u * o + i,
        u * l - s * a,
        0,
        c * l - s * o,
        u * l + s * a,
        r * l * l + i,
        0,
        0,
        0,
        0,
        1,
      ),
      this
    );
  }
  makeScale(e, t, i) {
    return (this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, i, 0, 0, 0, 0, 1), this);
  }
  makeShear(e, t, i, s, r, a) {
    return (this.set(1, i, r, 0, e, 1, a, 0, t, s, 1, 0, 0, 0, 0, 1), this);
  }
  compose(e, t, i) {
    const s = this.elements,
      r = t._x,
      a = t._y,
      o = t._z,
      l = t._w,
      c = r + r,
      u = a + a,
      f = o + o,
      h = r * c,
      d = r * u,
      _ = r * f,
      x = a * u,
      g = a * f,
      m = o * f,
      E = l * c,
      w = l * u,
      y = l * f,
      C = i.x,
      b = i.y,
      p = i.z;
    return (
      (s[0] = (1 - (x + m)) * C),
      (s[1] = (d + y) * C),
      (s[2] = (_ - w) * C),
      (s[3] = 0),
      (s[4] = (d - y) * b),
      (s[5] = (1 - (h + m)) * b),
      (s[6] = (g + E) * b),
      (s[7] = 0),
      (s[8] = (_ + w) * p),
      (s[9] = (g - E) * p),
      (s[10] = (1 - (h + x)) * p),
      (s[11] = 0),
      (s[12] = e.x),
      (s[13] = e.y),
      (s[14] = e.z),
      (s[15] = 1),
      this
    );
  }
  decompose(e, t, i) {
    const s = this.elements;
    ((e.x = s[12]), (e.y = s[13]), (e.z = s[14]));
    const r = this.determinantAffine();
    if (r === 0) return (i.set(1, 1, 1), t.identity(), this);
    let a = _s.set(s[0], s[1], s[2]).length();
    const o = _s.set(s[4], s[5], s[6]).length(),
      l = _s.set(s[8], s[9], s[10]).length();
    (r < 0 && (a = -a), Cn.copy(this));
    const c = 1 / a,
      u = 1 / o,
      f = 1 / l;
    return (
      (Cn.elements[0] *= c),
      (Cn.elements[1] *= c),
      (Cn.elements[2] *= c),
      (Cn.elements[4] *= u),
      (Cn.elements[5] *= u),
      (Cn.elements[6] *= u),
      (Cn.elements[8] *= f),
      (Cn.elements[9] *= f),
      (Cn.elements[10] *= f),
      t.setFromRotationMatrix(Cn),
      (i.x = a),
      (i.y = o),
      (i.z = l),
      this
    );
  }
  makePerspective(e, t, i, s, r, a, o = Fn, l = !1) {
    const c = this.elements,
      u = (2 * r) / (t - e),
      f = (2 * r) / (i - s),
      h = (t + e) / (t - e),
      d = (i + s) / (i - s);
    let _, x;
    if (l) ((_ = r / (a - r)), (x = (a * r) / (a - r)));
    else if (o === Fn) ((_ = -(a + r) / (a - r)), (x = (-2 * a * r) / (a - r)));
    else if (o === Rr) ((_ = -a / (a - r)), (x = (-a * r) / (a - r)));
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return (
      (c[0] = u),
      (c[4] = 0),
      (c[8] = h),
      (c[12] = 0),
      (c[1] = 0),
      (c[5] = f),
      (c[9] = d),
      (c[13] = 0),
      (c[2] = 0),
      (c[6] = 0),
      (c[10] = _),
      (c[14] = x),
      (c[3] = 0),
      (c[7] = 0),
      (c[11] = -1),
      (c[15] = 0),
      this
    );
  }
  makeOrthographic(e, t, i, s, r, a, o = Fn, l = !1) {
    const c = this.elements,
      u = 2 / (t - e),
      f = 2 / (i - s),
      h = -(t + e) / (t - e),
      d = -(i + s) / (i - s);
    let _, x;
    if (l) ((_ = 1 / (a - r)), (x = a / (a - r)));
    else if (o === Fn) ((_ = -2 / (a - r)), (x = -(a + r) / (a - r)));
    else if (o === Rr) ((_ = -1 / (a - r)), (x = -r / (a - r)));
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return (
      (c[0] = u),
      (c[4] = 0),
      (c[8] = 0),
      (c[12] = h),
      (c[1] = 0),
      (c[5] = f),
      (c[9] = 0),
      (c[13] = d),
      (c[2] = 0),
      (c[6] = 0),
      (c[10] = _),
      (c[14] = x),
      (c[3] = 0),
      (c[7] = 0),
      (c[11] = 0),
      (c[15] = 1),
      this
    );
  }
  equals(e) {
    const t = this.elements,
      i = e.elements;
    for (let s = 0; s < 16; s++) if (t[s] !== i[s]) return !1;
    return !0;
  }
  fromArray(e, t = 0) {
    for (let i = 0; i < 16; i++) this.elements[i] = e[i + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const i = this.elements;
    return (
      (e[t] = i[0]),
      (e[t + 1] = i[1]),
      (e[t + 2] = i[2]),
      (e[t + 3] = i[3]),
      (e[t + 4] = i[4]),
      (e[t + 5] = i[5]),
      (e[t + 6] = i[6]),
      (e[t + 7] = i[7]),
      (e[t + 8] = i[8]),
      (e[t + 9] = i[9]),
      (e[t + 10] = i[10]),
      (e[t + 11] = i[11]),
      (e[t + 12] = i[12]),
      (e[t + 13] = i[13]),
      (e[t + 14] = i[14]),
      (e[t + 15] = i[15]),
      e
    );
  }
};
Ha.prototype.isMatrix4 = !0;
let Rt = Ha;
const _s = new q(),
  Cn = new Rt(),
  x_ = new q(0, 0, 0),
  M_ = new q(1, 1, 1),
  Ri = new q(),
  Xr = new q(),
  dn = new q(),
  wu = new Rt(),
  Ru = new Wi();
class Xi {
  constructor(e = 0, t = 0, i = 0, s = Xi.DEFAULT_ORDER) {
    ((this.isEuler = !0), (this._x = e), (this._y = t), (this._z = i), (this._order = s));
  }
  get x() {
    return this._x;
  }
  set x(e) {
    ((this._x = e), this._onChangeCallback());
  }
  get y() {
    return this._y;
  }
  set y(e) {
    ((this._y = e), this._onChangeCallback());
  }
  get z() {
    return this._z;
  }
  set z(e) {
    ((this._z = e), this._onChangeCallback());
  }
  get order() {
    return this._order;
  }
  set order(e) {
    ((this._order = e), this._onChangeCallback());
  }
  set(e, t, i, s = this._order) {
    return ((this._x = e), (this._y = t), (this._z = i), (this._order = s), this._onChangeCallback(), this);
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return (
      (this._x = e._x),
      (this._y = e._y),
      (this._z = e._z),
      (this._order = e._order),
      this._onChangeCallback(),
      this
    );
  }
  setFromRotationMatrix(e, t = this._order, i = !0) {
    const s = e.elements,
      r = s[0],
      a = s[4],
      o = s[8],
      l = s[1],
      c = s[5],
      u = s[9],
      f = s[2],
      h = s[6],
      d = s[10];
    switch (t) {
      case "XYZ":
        ((this._y = Math.asin(st(o, -1, 1))),
          Math.abs(o) < 0.9999999
            ? ((this._x = Math.atan2(-u, d)), (this._z = Math.atan2(-a, r)))
            : ((this._x = Math.atan2(h, c)), (this._z = 0)));
        break;
      case "YXZ":
        ((this._x = Math.asin(-st(u, -1, 1))),
          Math.abs(u) < 0.9999999
            ? ((this._y = Math.atan2(o, d)), (this._z = Math.atan2(l, c)))
            : ((this._y = Math.atan2(-f, r)), (this._z = 0)));
        break;
      case "ZXY":
        ((this._x = Math.asin(st(h, -1, 1))),
          Math.abs(h) < 0.9999999
            ? ((this._y = Math.atan2(-f, d)), (this._z = Math.atan2(-a, c)))
            : ((this._y = 0), (this._z = Math.atan2(l, r))));
        break;
      case "ZYX":
        ((this._y = Math.asin(-st(f, -1, 1))),
          Math.abs(f) < 0.9999999
            ? ((this._x = Math.atan2(h, d)), (this._z = Math.atan2(l, r)))
            : ((this._x = 0), (this._z = Math.atan2(-a, c))));
        break;
      case "YZX":
        ((this._z = Math.asin(st(l, -1, 1))),
          Math.abs(l) < 0.9999999
            ? ((this._x = Math.atan2(-u, c)), (this._y = Math.atan2(-f, r)))
            : ((this._x = 0), (this._y = Math.atan2(o, d))));
        break;
      case "XZY":
        ((this._z = Math.asin(-st(a, -1, 1))),
          Math.abs(a) < 0.9999999
            ? ((this._x = Math.atan2(h, c)), (this._y = Math.atan2(o, r)))
            : ((this._x = Math.atan2(-u, d)), (this._y = 0)));
        break;
      default:
        Ze("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return ((this._order = t), i === !0 && this._onChangeCallback(), this);
  }
  setFromQuaternion(e, t, i) {
    return (wu.makeRotationFromQuaternion(e), this.setFromRotationMatrix(wu, t, i));
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return (Ru.setFromEuler(this), this.setFromQuaternion(Ru, e));
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return (
      (this._x = e[0]),
      (this._y = e[1]),
      (this._z = e[2]),
      e[3] !== void 0 && (this._order = e[3]),
      this._onChangeCallback(),
      this
    );
  }
  toArray(e = [], t = 0) {
    return ((e[t] = this._x), (e[t + 1] = this._y), (e[t + 2] = this._z), (e[t + 3] = this._order), e);
  }
  _onChange(e) {
    return ((this._onChangeCallback = e), this);
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    (yield this._x, yield this._y, yield this._z, yield this._order);
  }
}
Xi.DEFAULT_ORDER = "XYZ";
class od {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = ((1 << e) | 0) >>> 0;
  }
  enable(e) {
    this.mask |= (1 << e) | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= (1 << e) | 0;
  }
  disable(e) {
    this.mask &= ~((1 << e) | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & ((1 << e) | 0)) !== 0;
  }
}
let S_ = 0;
const Cu = new q(),
  vs = new Wi(),
  fi = new Rt(),
  qr = new q(),
  Qs = new q(),
  y_ = new q(),
  E_ = new Wi(),
  Pu = new q(1, 0, 0),
  Lu = new q(0, 1, 0),
  Du = new q(0, 0, 1),
  Iu = { type: "added" },
  b_ = { type: "removed" },
  xs = { type: "childadded", child: null },
  Eo = { type: "childremoved", child: null };
class qt extends Yi {
  constructor() {
    (super(),
      (this.isObject3D = !0),
      Object.defineProperty(this, "id", { value: S_++ }),
      (this.uuid = Ws()),
      (this.name = ""),
      (this.type = "Object3D"),
      (this.parent = null),
      (this.children = []),
      (this.up = qt.DEFAULT_UP.clone()));
    const e = new q(),
      t = new Xi(),
      i = new Wi(),
      s = new q(1, 1, 1);
    function r() {
      i.setFromEuler(t, !1);
    }
    function a() {
      t.setFromQuaternion(i, void 0, !1);
    }
    (t._onChange(r),
      i._onChange(a),
      Object.defineProperties(this, {
        position: { configurable: !0, enumerable: !0, value: e },
        rotation: { configurable: !0, enumerable: !0, value: t },
        quaternion: { configurable: !0, enumerable: !0, value: i },
        scale: { configurable: !0, enumerable: !0, value: s },
        modelViewMatrix: { value: new Rt() },
        normalMatrix: { value: new tt() },
      }),
      (this.matrix = new Rt()),
      (this.matrixWorld = new Rt()),
      (this.matrixAutoUpdate = qt.DEFAULT_MATRIX_AUTO_UPDATE),
      (this.matrixWorldAutoUpdate = qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
      (this.matrixWorldNeedsUpdate = !1),
      (this.layers = new od()),
      (this.visible = !0),
      (this.castShadow = !1),
      (this.receiveShadow = !1),
      (this.frustumCulled = !0),
      (this.renderOrder = 0),
      (this.animations = []),
      (this.customDepthMaterial = void 0),
      (this.customDistanceMaterial = void 0),
      (this.static = !1),
      (this.userData = {}),
      (this.pivot = null));
  }
  onBeforeShadow() {}
  onAfterShadow() {}
  onBeforeRender() {}
  onAfterRender() {}
  applyMatrix4(e) {
    (this.matrixAutoUpdate && this.updateMatrix(),
      this.matrix.premultiply(e),
      this.matrix.decompose(this.position, this.quaternion, this.scale),
      this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot));
  }
  applyQuaternion(e) {
    return (this.quaternion.premultiply(e), this);
  }
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, !0);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, t) {
    return (vs.setFromAxisAngle(e, t), this.quaternion.multiply(vs), this);
  }
  rotateOnWorldAxis(e, t) {
    return (vs.setFromAxisAngle(e, t), this.quaternion.premultiply(vs), this);
  }
  rotateX(e) {
    return this.rotateOnAxis(Pu, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(Lu, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(Du, e);
  }
  translateOnAxis(e, t) {
    return (Cu.copy(e).applyQuaternion(this.quaternion), this.position.add(Cu.multiplyScalar(t)), this);
  }
  translateX(e) {
    return this.translateOnAxis(Pu, e);
  }
  translateY(e) {
    return this.translateOnAxis(Lu, e);
  }
  translateZ(e) {
    return this.translateOnAxis(Du, e);
  }
  localToWorld(e) {
    return (this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld));
  }
  worldToLocal(e) {
    return (this.updateWorldMatrix(!0, !1), e.applyMatrix4(fi.copy(this.matrixWorld).invert()));
  }
  lookAt(e, t, i) {
    e.isVector3 ? qr.copy(e) : qr.set(e, t, i);
    const s = this.parent;
    (this.updateWorldMatrix(!0, !1),
      Qs.setFromMatrixPosition(this.matrixWorld),
      this.isCamera || this.isLight ? fi.lookAt(Qs, qr, this.up) : fi.lookAt(qr, Qs, this.up),
      this.quaternion.setFromRotationMatrix(fi),
      s && (fi.extractRotation(s.matrixWorld), vs.setFromRotationMatrix(fi), this.quaternion.premultiply(vs.invert())));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
      return this;
    }
    return e === this
      ? (gt("Object3D.add: object can't be added as a child of itself.", e), this)
      : (e && e.isObject3D
          ? (e.removeFromParent(),
            (e.parent = this),
            this.children.push(e),
            e.dispatchEvent(Iu),
            (xs.child = e),
            this.dispatchEvent(xs),
            (xs.child = null))
          : gt("Object3D.add: object not an instance of THREE.Object3D.", e),
        this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let i = 0; i < arguments.length; i++) this.remove(arguments[i]);
      return this;
    }
    const t = this.children.indexOf(e);
    return (
      t !== -1 &&
        ((e.parent = null),
        this.children.splice(t, 1),
        e.dispatchEvent(b_),
        (Eo.child = e),
        this.dispatchEvent(Eo),
        (Eo.child = null)),
      this
    );
  }
  removeFromParent() {
    const e = this.parent;
    return (e !== null && e.remove(this), this);
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return (
      this.updateWorldMatrix(!0, !1),
      fi.copy(this.matrixWorld).invert(),
      e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), fi.multiply(e.parent.matrixWorld)),
      e.applyMatrix4(fi),
      e.removeFromParent(),
      (e.parent = this),
      this.children.push(e),
      e.updateWorldMatrix(!1, !0),
      e.dispatchEvent(Iu),
      (xs.child = e),
      this.dispatchEvent(xs),
      (xs.child = null),
      this
    );
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let i = 0, s = this.children.length; i < s; i++) {
      const a = this.children[i].getObjectByProperty(e, t);
      if (a !== void 0) return a;
    }
  }
  getObjectsByProperty(e, t, i = []) {
    this[e] === t && i.push(this);
    const s = this.children;
    for (let r = 0, a = s.length; r < a; r++) s[r].getObjectsByProperty(e, t, i);
    return i;
  }
  getWorldPosition(e) {
    return (this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld));
  }
  getWorldQuaternion(e) {
    return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Qs, e, y_), e);
  }
  getWorldScale(e) {
    return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Qs, E_, e), e);
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(!0, !1);
    const t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  raycast() {}
  intersectsFrustum() {
    return !0;
  }
  traverse(e) {
    e(this);
    const t = this.children;
    for (let i = 0, s = t.length; i < s; i++) t[i].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === !1) return;
    e(this);
    const t = this.children;
    for (let i = 0, s = t.length; i < s; i++) t[i].traverseVisible(e);
  }
  traverseAncestors(e) {
    const t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    const e = this.pivot;
    if (e !== null) {
      const t = e.x,
        i = e.y,
        s = e.z,
        r = this.matrix.elements;
      ((r[12] += t - r[0] * t - r[4] * i - r[8] * s),
        (r[13] += i - r[1] * t - r[5] * i - r[9] * s),
        (r[14] += s - r[2] * t - r[6] * i - r[10] * s));
    }
    this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(e) {
    (this.matrixAutoUpdate && this.updateMatrix(),
      (this.matrixWorldNeedsUpdate || e) &&
        (this.matrixWorldAutoUpdate === !0 &&
          (this.parent === null
            ? this.matrixWorld.copy(this.matrix)
            : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
        (this.matrixWorldNeedsUpdate = !1),
        (e = !0)));
    const t = this.children;
    for (let i = 0, s = t.length; i < s; i++) t[i].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t, i = !1) {
    const s = this.parent;
    if (
      (e === !0 && s !== null && s.updateWorldMatrix(!0, !1),
      this.matrixAutoUpdate && this.updateMatrix(),
      (this.matrixWorldNeedsUpdate || i) &&
        (this.matrixWorldAutoUpdate === !0 &&
          (this.parent === null
            ? this.matrixWorld.copy(this.matrix)
            : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
        (this.matrixWorldNeedsUpdate = !1),
        (i = !0)),
      t === !0)
    ) {
      const r = this.children;
      for (let a = 0, o = r.length; a < o; a++) r[a].updateWorldMatrix(!1, !0, i);
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string",
      i = {};
    t &&
      ((e = {
        geometries: {},
        materials: {},
        textures: {},
        images: {},
        shapes: {},
        skeletons: {},
        animations: {},
        nodes: {},
      }),
      (i.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" }));
    const s = {};
    ((s.uuid = this.uuid),
      (s.type = this.type),
      (s.name = this.name),
      (s.castShadow = this.castShadow),
      (s.receiveShadow = this.receiveShadow),
      (s.visible = this.visible),
      (s.frustumCulled = this.frustumCulled),
      (s.renderOrder = this.renderOrder),
      (s.static = this.static),
      (s.matrixAutoUpdate = this.matrixAutoUpdate),
      Object.keys(this.userData).length > 0 && (s.userData = this.userData),
      (s.layers = this.layers.mask),
      (s.matrix = this.matrix.toArray()),
      (s.up = this.up.toArray()),
      this.pivot !== null && (s.pivot = this.pivot.toArray()),
      this.morphTargetDictionary !== void 0 &&
        (s.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)),
      this.morphTargetInfluences !== void 0 && (s.morphTargetInfluences = this.morphTargetInfluences.slice()),
      this.isInstancedMesh &&
        ((s.type = "InstancedMesh"),
        (s.count = this.count),
        (s.instanceMatrix = this.instanceMatrix.toJSON()),
        this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())),
      this.isBatchedMesh &&
        ((s.type = "BatchedMesh"),
        (s.perObjectFrustumCulled = this.perObjectFrustumCulled),
        (s.sortObjects = this.sortObjects),
        (s.drawRanges = this._drawRanges),
        (s.reservedRanges = this._reservedRanges),
        (s.geometryInfo = this._geometryInfo.map((o) => ({
          ...o,
          boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0,
          boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0,
        }))),
        (s.instanceInfo = this._instanceInfo.map((o) => ({ ...o }))),
        (s.availableInstanceIds = this._availableInstanceIds.slice()),
        (s.availableGeometryIds = this._availableGeometryIds.slice()),
        (s.nextIndexStart = this._nextIndexStart),
        (s.nextVertexStart = this._nextVertexStart),
        (s.geometryCount = this._geometryCount),
        (s.maxInstanceCount = this._maxInstanceCount),
        (s.maxVertexCount = this._maxVertexCount),
        (s.maxIndexCount = this._maxIndexCount),
        (s.geometryInitialized = this._geometryInitialized),
        (s.matricesTexture = this._matricesTexture.toJSON(e)),
        (s.indirectTexture = this._indirectTexture.toJSON(e)),
        this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(e)),
        this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()),
        this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON())));
    function r(o, l) {
      return (o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(e)), l.uuid);
    }
    if (this.isScene)
      (this.background &&
        (this.background.isColor
          ? (s.background = this.background.toJSON())
          : this.background.isTexture && (s.background = this.background.toJSON(e).uuid)),
        this.environment &&
          this.environment.isTexture &&
          this.environment.isRenderTargetTexture !== !0 &&
          (s.environment = this.environment.toJSON(e).uuid));
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(e.geometries, this.geometry);
      const o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        const l = o.shapes;
        if (Array.isArray(l))
          for (let c = 0, u = l.length; c < u; c++) {
            const f = l[c];
            r(e.shapes, f);
          }
        else r(e.shapes, l);
      }
    }
    if (
      (this.isSkinnedMesh &&
        ((s.bindMode = this.bindMode),
        (s.bindMatrix = this.bindMatrix.toArray()),
        this.skeleton !== void 0 && (r(e.skeletons, this.skeleton), (s.skeleton = this.skeleton.uuid))),
      this.material !== void 0)
    )
      if (Array.isArray(this.material)) {
        const o = [];
        for (let l = 0, c = this.material.length; l < c; l++) o.push(r(e.materials, this.material[l]));
        s.material = o;
      } else s.material = r(e.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let o = 0; o < this.children.length; o++) s.children.push(this.children[o].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const l = this.animations[o];
        s.animations.push(r(e.animations, l));
      }
    }
    if (t) {
      const o = a(e.geometries),
        l = a(e.materials),
        c = a(e.textures),
        u = a(e.images),
        f = a(e.shapes),
        h = a(e.skeletons),
        d = a(e.animations),
        _ = a(e.nodes);
      (o.length > 0 && (i.geometries = o),
        l.length > 0 && (i.materials = l),
        c.length > 0 && (i.textures = c),
        u.length > 0 && (i.images = u),
        f.length > 0 && (i.shapes = f),
        h.length > 0 && (i.skeletons = h),
        d.length > 0 && (i.animations = d),
        _.length > 0 && (i.nodes = _));
    }
    return ((i.object = s), i);
    function a(o) {
      const l = [];
      for (const c in o) {
        const u = o[c];
        (delete u.metadata, l.push(u));
      }
      return l;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = !0) {
    if (
      ((this.name = e.name),
      this.up.copy(e.up),
      this.position.copy(e.position),
      (this.rotation.order = e.rotation.order),
      this.quaternion.copy(e.quaternion),
      this.scale.copy(e.scale),
      (this.pivot = e.pivot !== null ? e.pivot.clone() : null),
      this.matrix.copy(e.matrix),
      this.matrixWorld.copy(e.matrixWorld),
      (this.matrixAutoUpdate = e.matrixAutoUpdate),
      (this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate),
      (this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate),
      (this.layers.mask = e.layers.mask),
      (this.visible = e.visible),
      (this.castShadow = e.castShadow),
      (this.receiveShadow = e.receiveShadow),
      (this.frustumCulled = e.frustumCulled),
      (this.renderOrder = e.renderOrder),
      (this.static = e.static),
      (this.animations = e.animations.slice()),
      (this.userData = JSON.parse(JSON.stringify(e.userData))),
      t === !0)
    )
      for (let i = 0; i < e.children.length; i++) {
        const s = e.children[i];
        this.add(s.clone());
      }
    return this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
qt.DEFAULT_UP = new q(0, 1, 0);
qt.DEFAULT_MATRIX_AUTO_UPDATE = !0;
qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
class as extends qt {
  constructor() {
    (super(), (this.isGroup = !0), (this.type = "Group"));
  }
}
const T_ = { type: "move" };
class bo {
  constructor() {
    ((this._targetRay = null), (this._grip = null), (this._hand = null));
  }
  getHandSpace() {
    return (
      this._hand === null &&
        ((this._hand = new as()),
        (this._hand.matrixAutoUpdate = !1),
        (this._hand.visible = !1),
        (this._hand.joints = {}),
        (this._hand.inputState = { pinching: !1 })),
      this._hand
    );
  }
  getTargetRaySpace() {
    return (
      this._targetRay === null &&
        ((this._targetRay = new as()),
        (this._targetRay.matrixAutoUpdate = !1),
        (this._targetRay.visible = !1),
        (this._targetRay.hasLinearVelocity = !1),
        (this._targetRay.linearVelocity = new q()),
        (this._targetRay.hasAngularVelocity = !1),
        (this._targetRay.angularVelocity = new q())),
      this._targetRay
    );
  }
  getGripSpace() {
    return (
      this._grip === null &&
        ((this._grip = new as()),
        (this._grip.matrixAutoUpdate = !1),
        (this._grip.visible = !1),
        (this._grip.hasLinearVelocity = !1),
        (this._grip.linearVelocity = new q()),
        (this._grip.hasAngularVelocity = !1),
        (this._grip.angularVelocity = new q()),
        (this._grip.eventsEnabled = !1)),
      this._grip
    );
  }
  dispatchEvent(e) {
    return (
      this._targetRay !== null && this._targetRay.dispatchEvent(e),
      this._grip !== null && this._grip.dispatchEvent(e),
      this._hand !== null && this._hand.dispatchEvent(e),
      this
    );
  }
  connect(e) {
    if (e && e.hand) {
      const t = this._hand;
      if (t) for (const i of e.hand.values()) this._getHandJoint(t, i);
    }
    return (this.dispatchEvent({ type: "connected", data: e }), this);
  }
  disconnect(e) {
    return (
      this.dispatchEvent({ type: "disconnected", data: e }),
      this._targetRay !== null && (this._targetRay.visible = !1),
      this._grip !== null && (this._grip.visible = !1),
      this._hand !== null && (this._hand.visible = !1),
      this
    );
  }
  update(e, t, i) {
    let s = null,
      r = null,
      a = null;
    const o = this._targetRay,
      l = this._grip,
      c = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (c && e.hand) {
        a = !0;
        for (const x of e.hand.values()) {
          const g = t.getJointPose(x, i),
            m = this._getHandJoint(c, x);
          (g !== null &&
            (m.matrix.fromArray(g.transform.matrix),
            m.matrix.decompose(m.position, m.quaternion, m.scale),
            (m.matrixWorldNeedsUpdate = !0),
            (m.jointRadius = g.radius)),
            (m.visible = g !== null));
        }
        const u = c.joints["index-finger-tip"],
          f = c.joints["thumb-tip"],
          h = u.position.distanceTo(f.position),
          d = 0.02,
          _ = 0.005;
        c.inputState.pinching && h > d + _
          ? ((c.inputState.pinching = !1),
            this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this }))
          : !c.inputState.pinching &&
            h <= d - _ &&
            ((c.inputState.pinching = !0),
            this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
      } else
        l !== null &&
          e.gripSpace &&
          ((r = t.getPose(e.gripSpace, i)),
          r !== null &&
            (l.matrix.fromArray(r.transform.matrix),
            l.matrix.decompose(l.position, l.quaternion, l.scale),
            (l.matrixWorldNeedsUpdate = !0),
            r.linearVelocity
              ? ((l.hasLinearVelocity = !0), l.linearVelocity.copy(r.linearVelocity))
              : (l.hasLinearVelocity = !1),
            r.angularVelocity
              ? ((l.hasAngularVelocity = !0), l.angularVelocity.copy(r.angularVelocity))
              : (l.hasAngularVelocity = !1),
            l.eventsEnabled && l.dispatchEvent({ type: "gripUpdated", data: e, target: this })));
      o !== null &&
        ((s = t.getPose(e.targetRaySpace, i)),
        s === null && r !== null && (s = r),
        s !== null &&
          (o.matrix.fromArray(s.transform.matrix),
          o.matrix.decompose(o.position, o.quaternion, o.scale),
          (o.matrixWorldNeedsUpdate = !0),
          s.linearVelocity
            ? ((o.hasLinearVelocity = !0), o.linearVelocity.copy(s.linearVelocity))
            : (o.hasLinearVelocity = !1),
          s.angularVelocity
            ? ((o.hasAngularVelocity = !0), o.angularVelocity.copy(s.angularVelocity))
            : (o.hasAngularVelocity = !1),
          this.dispatchEvent(T_)));
    }
    return (
      o !== null && (o.visible = s !== null),
      l !== null && (l.visible = r !== null),
      c !== null && (c.visible = a !== null),
      this
    );
  }
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      const i = new as();
      ((i.matrixAutoUpdate = !1), (i.visible = !1), (e.joints[t.jointName] = i), e.add(i));
    }
    return e.joints[t.jointName];
  }
}
const ld = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  },
  Ci = { h: 0, s: 0, l: 0 },
  Yr = { h: 0, s: 0, l: 0 };
function To(n, e, t) {
  return (
    t < 0 && (t += 1),
    t > 1 && (t -= 1),
    t < 1 / 6 ? n + (e - n) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? n + (e - n) * 6 * (2 / 3 - t) : n
  );
}
class at {
  constructor(e, t, i) {
    return ((this.isColor = !0), (this.r = 1), (this.g = 1), (this.b = 1), this.set(e, t, i));
  }
  set(e, t, i) {
    if (t === void 0 && i === void 0) {
      const s = e;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else this.setRGB(e, t, i);
    return this;
  }
  setScalar(e) {
    return ((this.r = e), (this.g = e), (this.b = e), this);
  }
  setHex(e, t = mn) {
    return (
      (e = Math.floor(e)),
      (this.r = ((e >> 16) & 255) / 255),
      (this.g = ((e >> 8) & 255) / 255),
      (this.b = (e & 255) / 255),
      ft.colorSpaceToWorking(this, t),
      this
    );
  }
  setRGB(e, t, i, s = ft.workingColorSpace) {
    return ((this.r = e), (this.g = t), (this.b = i), ft.colorSpaceToWorking(this, s), this);
  }
  setHSL(e, t, i, s = ft.workingColorSpace) {
    if (((e = vc(e, 1)), (t = st(t, 0, 1)), (i = st(i, 0, 1)), t === 0)) this.r = this.g = this.b = i;
    else {
      const r = i <= 0.5 ? i * (1 + t) : i + t - i * t,
        a = 2 * i - r;
      ((this.r = To(a, r, e + 1 / 3)), (this.g = To(a, r, e)), (this.b = To(a, r, e - 1 / 3)));
    }
    return (ft.colorSpaceToWorking(this, s), this);
  }
  setStyle(e, t = mn) {
    function i(r) {
      r !== void 0 && parseFloat(r) < 1 && Ze("Color: Alpha component of " + e + " will be ignored.");
    }
    let s;
    if ((s = /^(\w+)\(([^\)]*)\)/.exec(e))) {
      let r;
      const a = s[1],
        o = s[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if ((r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)))
            return (
              i(r[4]),
              this.setRGB(
                Math.min(255, parseInt(r[1], 10)) / 255,
                Math.min(255, parseInt(r[2], 10)) / 255,
                Math.min(255, parseInt(r[3], 10)) / 255,
                t,
              )
            );
          if (
            (r =
              /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(
                o,
              ))
          )
            return (
              i(r[4]),
              this.setRGB(
                Math.min(100, parseFloat(r[1])) / 100,
                Math.min(100, parseFloat(r[2])) / 100,
                Math.min(100, parseFloat(r[3])) / 100,
                t,
              )
            );
          break;
        case "hsl":
        case "hsla":
          if (
            (r =
              /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(
                o,
              ))
          )
            return (i(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, t));
          break;
        default:
          Ze("Color: Unknown color model " + e);
      }
    } else if ((s = /^\#([A-Fa-f\d]+)$/.exec(e))) {
      const r = s[1],
        a = r.length;
      if (a === 3)
        return this.setRGB(
          parseInt(r.charAt(0), 16) / 15,
          parseInt(r.charAt(1), 16) / 15,
          parseInt(r.charAt(2), 16) / 15,
          t,
        );
      if (a === 6) return this.setHex(parseInt(r, 16), t);
      Ze("Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = mn) {
    const i = ld[e.toLowerCase()];
    return (i !== void 0 ? this.setHex(i, t) : Ze("Color: Unknown color " + e), this);
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return ((this.r = e.r), (this.g = e.g), (this.b = e.b), this);
  }
  copySRGBToLinear(e) {
    return ((this.r = bi(e.r)), (this.g = bi(e.g)), (this.b = bi(e.b)), this);
  }
  copyLinearToSRGB(e) {
    return ((this.r = Os(e.r)), (this.g = Os(e.g)), (this.b = Os(e.b)), this);
  }
  convertSRGBToLinear() {
    return (this.copySRGBToLinear(this), this);
  }
  convertLinearToSRGB() {
    return (this.copyLinearToSRGB(this), this);
  }
  getHex(e = mn) {
    return (
      ft.workingToColorSpace(Zt.copy(this), e),
      Math.round(st(Zt.r * 255, 0, 255)) * 65536 +
        Math.round(st(Zt.g * 255, 0, 255)) * 256 +
        Math.round(st(Zt.b * 255, 0, 255))
    );
  }
  getHexString(e = mn) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = ft.workingColorSpace) {
    ft.workingToColorSpace(Zt.copy(this), t);
    const i = Zt.r,
      s = Zt.g,
      r = Zt.b,
      a = Math.max(i, s, r),
      o = Math.min(i, s, r);
    let l, c;
    const u = (o + a) / 2;
    if (o === a) ((l = 0), (c = 0));
    else {
      const f = a - o;
      switch (((c = u <= 0.5 ? f / (a + o) : f / (2 - a - o)), a)) {
        case i:
          l = (s - r) / f + (s < r ? 6 : 0);
          break;
        case s:
          l = (r - i) / f + 2;
          break;
        case r:
          l = (i - s) / f + 4;
          break;
      }
      l /= 6;
    }
    return ((e.h = l), (e.s = c), (e.l = u), e);
  }
  getRGB(e, t = ft.workingColorSpace) {
    return (ft.workingToColorSpace(Zt.copy(this), t), (e.r = Zt.r), (e.g = Zt.g), (e.b = Zt.b), e);
  }
  getStyle(e = mn) {
    ft.workingToColorSpace(Zt.copy(this), e);
    const t = Zt.r,
      i = Zt.g,
      s = Zt.b;
    return e !== mn
      ? `color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`
      : `rgb(${Math.round(t * 255)},${Math.round(i * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(e, t, i) {
    return (this.getHSL(Ci), this.setHSL(Ci.h + e, Ci.s + t, Ci.l + i));
  }
  add(e) {
    return ((this.r += e.r), (this.g += e.g), (this.b += e.b), this);
  }
  addColors(e, t) {
    return ((this.r = e.r + t.r), (this.g = e.g + t.g), (this.b = e.b + t.b), this);
  }
  addScalar(e) {
    return ((this.r += e), (this.g += e), (this.b += e), this);
  }
  sub(e) {
    return (
      (this.r = Math.max(0, this.r - e.r)),
      (this.g = Math.max(0, this.g - e.g)),
      (this.b = Math.max(0, this.b - e.b)),
      this
    );
  }
  multiply(e) {
    return ((this.r *= e.r), (this.g *= e.g), (this.b *= e.b), this);
  }
  multiplyScalar(e) {
    return ((this.r *= e), (this.g *= e), (this.b *= e), this);
  }
  lerp(e, t) {
    return ((this.r += (e.r - this.r) * t), (this.g += (e.g - this.g) * t), (this.b += (e.b - this.b) * t), this);
  }
  lerpColors(e, t, i) {
    return ((this.r = e.r + (t.r - e.r) * i), (this.g = e.g + (t.g - e.g) * i), (this.b = e.b + (t.b - e.b) * i), this);
  }
  lerpHSL(e, t) {
    (this.getHSL(Ci), e.getHSL(Yr));
    const i = _r(Ci.h, Yr.h, t),
      s = _r(Ci.s, Yr.s, t),
      r = _r(Ci.l, Yr.l, t);
    return (this.setHSL(i, s, r), this);
  }
  setFromVector3(e) {
    return ((this.r = e.x), (this.g = e.y), (this.b = e.z), this);
  }
  applyMatrix3(e) {
    const t = this.r,
      i = this.g,
      s = this.b,
      r = e.elements;
    return (
      (this.r = r[0] * t + r[3] * i + r[6] * s),
      (this.g = r[1] * t + r[4] * i + r[7] * s),
      (this.b = r[2] * t + r[5] * i + r[8] * s),
      this
    );
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, t = 0) {
    return ((this.r = e[t]), (this.g = e[t + 1]), (this.b = e[t + 2]), this);
  }
  toArray(e = [], t = 0) {
    return ((e[t] = this.r), (e[t + 1] = this.g), (e[t + 2] = this.b), e);
  }
  fromBufferAttribute(e, t) {
    return ((this.r = e.getX(t)), (this.g = e.getY(t)), (this.b = e.getZ(t)), this);
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    (yield this.r, yield this.g, yield this.b);
  }
}
const Zt = new at();
at.NAMES = ld;
class A_ extends qt {
  constructor() {
    (super(),
      (this.isScene = !0),
      (this.type = "Scene"),
      (this.background = null),
      (this.environment = null),
      (this.fog = null),
      (this.backgroundBlurriness = 0),
      (this.backgroundIntensity = 1),
      (this.backgroundRotation = new Xi()),
      (this.environmentIntensity = 1),
      (this.environmentRotation = new Xi()),
      (this.overrideMaterial = null),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
  }
  copy(e, t) {
    return (
      super.copy(e, t),
      (this.background = e.background !== null ? e.background.clone() : null),
      (this.environment = e.environment !== null ? e.environment.clone() : null),
      (this.fog = e.fog !== null ? e.fog.clone() : null),
      (this.backgroundBlurriness = e.backgroundBlurriness),
      (this.backgroundIntensity = e.backgroundIntensity),
      this.backgroundRotation.copy(e.backgroundRotation),
      (this.environmentIntensity = e.environmentIntensity),
      this.environmentRotation.copy(e.environmentRotation),
      (this.overrideMaterial = e.overrideMaterial !== null ? e.overrideMaterial.clone() : null),
      (this.matrixAutoUpdate = e.matrixAutoUpdate),
      this
    );
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return (
      this.fog !== null && (t.object.fog = this.fog.toJSON()),
      (t.object.backgroundBlurriness = this.backgroundBlurriness),
      (t.object.backgroundIntensity = this.backgroundIntensity),
      (t.object.backgroundRotation = this.backgroundRotation.toArray()),
      (t.object.environmentIntensity = this.environmentIntensity),
      (t.object.environmentRotation = this.environmentRotation.toArray()),
      t
    );
  }
}
const Pn = new q(),
  di = new q(),
  Ao = new q(),
  pi = new q(),
  Ms = new q(),
  Ss = new q(),
  Nu = new q(),
  wo = new q(),
  Ro = new q(),
  Co = new q(),
  Po = new Lt(),
  Lo = new Lt(),
  Do = new Lt();
class Un {
  constructor(e = new q(), t = new q(), i = new q()) {
    ((this.a = e), (this.b = t), (this.c = i));
  }
  static getNormal(e, t, i, s) {
    (s.subVectors(i, t), Pn.subVectors(e, t), s.cross(Pn));
    const r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  static getBarycoord(e, t, i, s, r) {
    (Pn.subVectors(s, t), di.subVectors(i, t), Ao.subVectors(e, t));
    const a = Pn.dot(Pn),
      o = Pn.dot(di),
      l = Pn.dot(Ao),
      c = di.dot(di),
      u = di.dot(Ao),
      f = a * c - o * o;
    if (f === 0) return (r.set(0, 0, 0), null);
    const h = 1 / f,
      d = (c * l - o * u) * h,
      _ = (a * u - o * l) * h;
    return r.set(1 - d - _, _, d);
  }
  static containsPoint(e, t, i, s) {
    return this.getBarycoord(e, t, i, s, pi) === null ? !1 : pi.x >= 0 && pi.y >= 0 && pi.x + pi.y <= 1;
  }
  static getInterpolation(e, t, i, s, r, a, o, l) {
    return this.getBarycoord(e, t, i, s, pi) === null
      ? ((l.x = 0), (l.y = 0), "z" in l && (l.z = 0), "w" in l && (l.w = 0), null)
      : (l.setScalar(0), l.addScaledVector(r, pi.x), l.addScaledVector(a, pi.y), l.addScaledVector(o, pi.z), l);
  }
  static getInterpolatedAttribute(e, t, i, s, r, a) {
    return (
      Po.setScalar(0),
      Lo.setScalar(0),
      Do.setScalar(0),
      Po.fromBufferAttribute(e, t),
      Lo.fromBufferAttribute(e, i),
      Do.fromBufferAttribute(e, s),
      a.setScalar(0),
      a.addScaledVector(Po, r.x),
      a.addScaledVector(Lo, r.y),
      a.addScaledVector(Do, r.z),
      a
    );
  }
  static isFrontFacing(e, t, i, s) {
    return (Pn.subVectors(i, t), di.subVectors(e, t), Pn.cross(di).dot(s) < 0);
  }
  set(e, t, i) {
    return (this.a.copy(e), this.b.copy(t), this.c.copy(i), this);
  }
  setFromPointsAndIndices(e, t, i, s) {
    return (this.a.copy(e[t]), this.b.copy(e[i]), this.c.copy(e[s]), this);
  }
  setFromAttributeAndIndices(e, t, i, s) {
    return (this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, i), this.c.fromBufferAttribute(e, s), this);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return (this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this);
  }
  getArea() {
    return (Pn.subVectors(this.c, this.b), di.subVectors(this.a, this.b), Pn.cross(di).length() * 0.5);
  }
  getMidpoint(e) {
    return e
      .addVectors(this.a, this.b)
      .add(this.c)
      .multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return Un.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return Un.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, i, s, r) {
    return Un.getInterpolation(e, this.a, this.b, this.c, t, i, s, r);
  }
  containsPoint(e) {
    return Un.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return Un.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    const i = this.a,
      s = this.b,
      r = this.c;
    let a, o;
    (Ms.subVectors(s, i), Ss.subVectors(r, i), wo.subVectors(e, i));
    const l = Ms.dot(wo),
      c = Ss.dot(wo);
    if (l <= 0 && c <= 0) return t.copy(i);
    Ro.subVectors(e, s);
    const u = Ms.dot(Ro),
      f = Ss.dot(Ro);
    if (u >= 0 && f <= u) return t.copy(s);
    const h = l * f - u * c;
    if (h <= 0 && l >= 0 && u <= 0 && l - u > 0) return ((a = l / (l - u)), t.copy(i).addScaledVector(Ms, a));
    Co.subVectors(e, r);
    const d = Ms.dot(Co),
      _ = Ss.dot(Co);
    if (_ >= 0 && d <= _) return t.copy(r);
    const x = d * c - l * _;
    if (x <= 0 && c >= 0 && _ <= 0) return ((o = c / (c - _)), t.copy(i).addScaledVector(Ss, o));
    const g = u * _ - d * f;
    if (g <= 0 && f - u >= 0 && d - _ >= 0)
      return (Nu.subVectors(r, s), (o = (f - u) / (f - u + (d - _))), t.copy(s).addScaledVector(Nu, o));
    const m = 1 / (g + x + h);
    return ((a = x * m), (o = h * m), t.copy(i).addScaledVector(Ms, a).addScaledVector(Ss, o));
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
class Xs {
  constructor(e = new q(1 / 0, 1 / 0, 1 / 0), t = new q(-1 / 0, -1 / 0, -1 / 0)) {
    ((this.isBox3 = !0), (this.min = e), (this.max = t));
  }
  set(e, t) {
    return (this.min.copy(e), this.max.copy(t), this);
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, i = e.length; t < i; t += 3) this.expandByPoint(Ln.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, i = e.count; t < i; t++) this.expandByPoint(Ln.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, i = e.length; t < i; t++) this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    const i = Ln.copy(t).multiplyScalar(0.5);
    return (this.min.copy(e).sub(i), this.max.copy(e).add(i), this);
  }
  setFromObject(e, t = !1) {
    return (this.makeEmpty(), this.expandByObject(e, t));
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return (this.min.copy(e.min), this.max.copy(e.max), this);
  }
  makeEmpty() {
    return ((this.min.x = this.min.y = this.min.z = 1 / 0), (this.max.x = this.max.y = this.max.z = -1 / 0), this);
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return (this.min.min(e), this.max.max(e), this);
  }
  expandByVector(e) {
    return (this.min.sub(e), this.max.add(e), this);
  }
  expandByScalar(e) {
    return (this.min.addScalar(-e), this.max.addScalar(e), this);
  }
  expandByObject(e, t = !1) {
    e.updateWorldMatrix(!1, !1);
    const i = e.geometry;
    if (i !== void 0) {
      const r = i.getAttribute("position");
      if (t === !0 && r !== void 0 && e.isInstancedMesh !== !0 && e.isBatchedMesh !== !0)
        for (let a = 0, o = r.count; a < o; a++)
          (e.isMesh === !0 ? e.getVertexPosition(a, Ln) : Ln.fromBufferAttribute(r, a),
            Ln.applyMatrix4(e.matrixWorld),
            this.expandByPoint(Ln));
      else
        (e.boundingBox !== void 0
          ? (e.boundingBox === null && e.computeBoundingBox(), $r.copy(e.boundingBox))
          : (i.boundingBox === null && i.computeBoundingBox(), $r.copy(i.boundingBox)),
          $r.applyMatrix4(e.matrixWorld),
          this.union($r));
    }
    const s = e.children;
    for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], t);
    return this;
  }
  containsPoint(e) {
    return (
      e.x >= this.min.x &&
      e.x <= this.max.x &&
      e.y >= this.min.y &&
      e.y <= this.max.y &&
      e.z >= this.min.z &&
      e.z <= this.max.z
    );
  }
  containsBox(e) {
    return (
      this.min.x <= e.min.x &&
      e.max.x <= this.max.x &&
      this.min.y <= e.min.y &&
      e.max.y <= this.max.y &&
      this.min.z <= e.min.z &&
      e.max.z <= this.max.z
    );
  }
  getParameter(e, t) {
    return t.set(
      (e.x - this.min.x) / (this.max.x - this.min.x),
      (e.y - this.min.y) / (this.max.y - this.min.y),
      (e.z - this.min.z) / (this.max.z - this.min.z),
    );
  }
  intersectsBox(e) {
    return (
      e.max.x >= this.min.x &&
      e.min.x <= this.max.x &&
      e.max.y >= this.min.y &&
      e.min.y <= this.max.y &&
      e.max.z >= this.min.z &&
      e.min.z <= this.max.z
    );
  }
  intersectsSphere(e) {
    return (this.clampPoint(e.center, Ln), Ln.distanceToSquared(e.center) <= e.radius * e.radius);
  }
  intersectsPlane(e) {
    let t, i;
    return (
      e.normal.x > 0
        ? ((t = e.normal.x * this.min.x), (i = e.normal.x * this.max.x))
        : ((t = e.normal.x * this.max.x), (i = e.normal.x * this.min.x)),
      e.normal.y > 0
        ? ((t += e.normal.y * this.min.y), (i += e.normal.y * this.max.y))
        : ((t += e.normal.y * this.max.y), (i += e.normal.y * this.min.y)),
      e.normal.z > 0
        ? ((t += e.normal.z * this.min.z), (i += e.normal.z * this.max.z))
        : ((t += e.normal.z * this.max.z), (i += e.normal.z * this.min.z)),
      t <= -e.constant && i >= -e.constant
    );
  }
  intersectsTriangle(e) {
    if (this.isEmpty()) return !1;
    (this.getCenter(js),
      Kr.subVectors(this.max, js),
      ys.subVectors(e.a, js),
      Es.subVectors(e.b, js),
      bs.subVectors(e.c, js),
      Pi.subVectors(Es, ys),
      Li.subVectors(bs, Es),
      es.subVectors(ys, bs));
    let t = [
      0,
      -Pi.z,
      Pi.y,
      0,
      -Li.z,
      Li.y,
      0,
      -es.z,
      es.y,
      Pi.z,
      0,
      -Pi.x,
      Li.z,
      0,
      -Li.x,
      es.z,
      0,
      -es.x,
      -Pi.y,
      Pi.x,
      0,
      -Li.y,
      Li.x,
      0,
      -es.y,
      es.x,
      0,
    ];
    return !Io(t, ys, Es, bs, Kr) || ((t = [1, 0, 0, 0, 1, 0, 0, 0, 1]), !Io(t, ys, Es, bs, Kr))
      ? !1
      : (Zr.crossVectors(Pi, Li), (t = [Zr.x, Zr.y, Zr.z]), Io(t, ys, Es, bs, Kr));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, Ln).distanceTo(e);
  }
  getBoundingSphere(e) {
    return (
      this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), (e.radius = this.getSize(Ln).length() * 0.5)),
      e
    );
  }
  intersect(e) {
    return (this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this);
  }
  union(e) {
    return (this.min.min(e.min), this.max.max(e.max), this);
  }
  applyMatrix4(e) {
    return this.isEmpty()
      ? this
      : (mi[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e),
        mi[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e),
        mi[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e),
        mi[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e),
        mi[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e),
        mi[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e),
        mi[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e),
        mi[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e),
        this.setFromPoints(mi),
        this);
  }
  translate(e) {
    return (this.min.add(e), this.max.add(e), this);
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(e) {
    return (this.min.fromArray(e.min), this.max.fromArray(e.max), this);
  }
}
const mi = [new q(), new q(), new q(), new q(), new q(), new q(), new q(), new q()],
  Ln = new q(),
  $r = new Xs(),
  ys = new q(),
  Es = new q(),
  bs = new q(),
  Pi = new q(),
  Li = new q(),
  es = new q(),
  js = new q(),
  Kr = new q(),
  Zr = new q(),
  ts = new q();
function Io(n, e, t, i, s) {
  for (let r = 0, a = n.length - 3; r <= a; r += 3) {
    ts.fromArray(n, r);
    const o = s.x * Math.abs(ts.x) + s.y * Math.abs(ts.y) + s.z * Math.abs(ts.z),
      l = e.dot(ts),
      c = t.dot(ts),
      u = i.dot(ts);
    if (Math.max(-Math.max(l, c, u), Math.min(l, c, u)) > o) return !1;
  }
  return !0;
}
const Ut = new q(),
  Jr = new Ke();
let w_ = 0;
class Gi extends Yi {
  constructor(e, t, i = !1) {
    if ((super(), Array.isArray(e))) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    ((this.isBufferAttribute = !0),
      Object.defineProperty(this, "id", { value: w_++ }),
      (this.name = ""),
      (this.array = e),
      (this.itemSize = t),
      (this.count = e !== void 0 ? e.length / t : 0),
      (this.normalized = i),
      (this.usage = Yg),
      (this.updateRanges = []),
      (this.gpuType = Zn),
      (this.version = 0),
      (this._normalizationScale = e !== void 0 ? xc(e) : void 0));
  }
  onUploadCallback() {}
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
  setUsage(e) {
    return ((this.usage = e), this);
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return (
      (this.name = e.name),
      (this.array = new e.array.constructor(e.array)),
      (this.itemSize = e.itemSize),
      (this.count = e.count),
      (this.normalized = e.normalized),
      (this.usage = e.usage),
      (this.gpuType = e.gpuType),
      (this._normalizationScale = e._normalizationScale),
      this
    );
  }
  copyAt(e, t, i) {
    ((e *= this.itemSize), (i *= t.itemSize));
    for (let s = 0, r = this.itemSize; s < r; s++) this.array[e + s] = t.array[i + s];
    return this;
  }
  copyArray(e) {
    return (this.array.set(e), this);
  }
  applyMatrix3(e) {
    if (this.itemSize === 2)
      for (let t = 0, i = this.count; t < i; t++)
        (Jr.fromBufferAttribute(this, t), Jr.applyMatrix3(e), this.setXY(t, Jr.x, Jr.y));
    else if (this.itemSize === 3)
      for (let t = 0, i = this.count; t < i; t++)
        (Ut.fromBufferAttribute(this, t), Ut.applyMatrix3(e), this.setXYZ(t, Ut.x, Ut.y, Ut.z));
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, i = this.count; t < i; t++)
      (Ut.fromBufferAttribute(this, t), Ut.applyMatrix4(e), this.setXYZ(t, Ut.x, Ut.y, Ut.z));
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, i = this.count; t < i; t++)
      (Ut.fromBufferAttribute(this, t), Ut.applyNormalMatrix(e), this.setXYZ(t, Ut.x, Ut.y, Ut.z));
    return this;
  }
  transformDirection(e) {
    for (let t = 0, i = this.count; t < i; t++)
      (Ut.fromBufferAttribute(this, t), Ut.transformDirection(e), this.setXYZ(t, Ut.x, Ut.y, Ut.z));
    return this;
  }
  set(e, t = 0) {
    return (this.array.set(e, t), this);
  }
  getComponent(e, t) {
    let i = this.array[e * this.itemSize + t];
    return (this.normalized && (i = this._denormalize(i)), i);
  }
  setComponent(e, t, i) {
    return (this.normalized && (i = this._normalize(i)), (this.array[e * this.itemSize + t] = i), this);
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return (this.normalized && (t = this._denormalize(t)), t);
  }
  setX(e, t) {
    return (this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize] = t), this);
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return (this.normalized && (t = this._denormalize(t)), t);
  }
  setY(e, t) {
    return (this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize + 1] = t), this);
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return (this.normalized && (t = this._denormalize(t)), t);
  }
  setZ(e, t) {
    return (this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize + 2] = t), this);
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return (this.normalized && (t = this._denormalize(t)), t);
  }
  setW(e, t) {
    return (this.normalized && (t = this._normalize(t)), (this.array[e * this.itemSize + 3] = t), this);
  }
  setXY(e, t, i) {
    return (
      (e *= this.itemSize),
      this.normalized && ((t = this._normalize(t)), (i = this._normalize(i))),
      (this.array[e + 0] = t),
      (this.array[e + 1] = i),
      this
    );
  }
  setXYZ(e, t, i, s) {
    return (
      (e *= this.itemSize),
      this.normalized && ((t = this._normalize(t)), (i = this._normalize(i)), (s = this._normalize(s))),
      (this.array[e + 0] = t),
      (this.array[e + 1] = i),
      (this.array[e + 2] = s),
      this
    );
  }
  setXYZW(e, t, i, s, r) {
    return (
      (e *= this.itemSize),
      this.normalized &&
        ((t = this._normalize(t)), (i = this._normalize(i)), (s = this._normalize(s)), (r = this._normalize(r))),
      (this.array[e + 0] = t),
      (this.array[e + 1] = i),
      (this.array[e + 2] = s),
      (this.array[e + 3] = r),
      this
    );
  }
  onUpload(e) {
    return ((this.onUploadCallback = e), this);
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const e = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized,
    };
    return ((e.name = this.name), (e.usage = this.usage), (e.gpuType = this.gpuType), e);
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  _denormalize(e) {
    const t = this._normalizationScale;
    return t !== void 0 ? Math.max(e / t, -1) : id(e, this.array);
  }
  _normalize(e) {
    const t = this._normalizationScale;
    return t !== void 0 ? Math.round(e * t) : sd(e, this.array);
  }
}
class cd extends Gi {
  constructor(e, t, i) {
    super(new Uint16Array(e), t, i);
  }
}
class ud extends Gi {
  constructor(e, t, i) {
    super(new Uint32Array(e), t, i);
  }
}
class Ot extends Gi {
  constructor(e, t, i) {
    super(new Float32Array(e), t, i);
  }
}
const R_ = new Xs(),
  er = new q(),
  No = new q();
class Qa {
  constructor(e = new q(), t = -1) {
    ((this.isSphere = !0), (this.center = e), (this.radius = t));
  }
  set(e, t) {
    return (this.center.copy(e), (this.radius = t), this);
  }
  setFromPoints(e, t) {
    const i = this.center;
    t !== void 0 ? i.copy(t) : R_.setFromPoints(e).getCenter(i);
    let s = 0;
    for (let r = 0, a = e.length; r < a; r++) s = Math.max(s, i.distanceToSquared(e[r]));
    return ((this.radius = Math.sqrt(s)), this);
  }
  copy(e) {
    return (this.center.copy(e.center), (this.radius = e.radius), this);
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return (this.center.set(0, 0, 0), (this.radius = -1), this);
  }
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    const t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, t) {
    const i = this.center.distanceToSquared(e);
    return (
      t.copy(e),
      i > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)),
      t
    );
  }
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return (this.center.applyMatrix4(e), (this.radius = this.radius * e.getMaxScaleOnAxis()), this);
  }
  translate(e) {
    return (this.center.add(e), this);
  }
  expandByPoint(e) {
    if (this.isEmpty()) return (this.center.copy(e), (this.radius = 0), this);
    er.subVectors(e, this.center);
    const t = er.lengthSq();
    if (t > this.radius * this.radius) {
      const i = Math.sqrt(t),
        s = (i - this.radius) * 0.5;
      (this.center.addScaledVector(er, s / i), (this.radius += s));
    }
    return this;
  }
  union(e) {
    return e.isEmpty()
      ? this
      : this.isEmpty()
        ? (this.copy(e), this)
        : (this.center.equals(e.center) === !0
            ? (this.radius = Math.max(this.radius, e.radius))
            : (No.subVectors(e.center, this.center).setLength(e.radius),
              this.expandByPoint(er.copy(e.center).add(No)),
              this.expandByPoint(er.copy(e.center).sub(No))),
          this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(e) {
    return ((this.radius = e.radius), this.center.fromArray(e.center), this);
  }
}
let C_ = 0;
const xn = new Rt(),
  Uo = new qt(),
  Ts = new q(),
  pn = new Xs(),
  tr = new Xs(),
  kt = new q();
class Tn extends Yi {
  constructor() {
    (super(),
      (this.isBufferGeometry = !0),
      Object.defineProperty(this, "id", { value: C_++ }),
      (this.uuid = Ws()),
      (this.name = ""),
      (this.type = "BufferGeometry"),
      (this.index = null),
      (this.indirect = null),
      (this.indirectOffset = 0),
      (this.attributes = {}),
      (this.morphAttributes = {}),
      (this.morphTargetsRelative = !1),
      (this.groups = []),
      (this.boundingBox = null),
      (this.boundingSphere = null),
      (this.drawRange = { start: 0, count: 1 / 0 }),
      (this.userData = {}),
      (this._transformed = !1));
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return (Array.isArray(e) ? (this.index = new ($g(e) ? ud : cd)(e, 1)) : (this.index = e), this);
  }
  setIndirect(e, t = 0) {
    return ((this.indirect = e), (this.indirectOffset = t), this);
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, t) {
    return ((this.attributes[e] = t), this);
  }
  deleteAttribute(e) {
    return (delete this.attributes[e], this);
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, t, i = 0) {
    this.groups.push({ start: e, count: t, materialIndex: i });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, t) {
    ((this.drawRange.start = e), (this.drawRange.count = t));
  }
  applyMatrix4(e) {
    const t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), (t.needsUpdate = !0));
    const i = this.attributes.normal;
    if (i !== void 0) {
      const r = new tt().getNormalMatrix(e);
      (i.applyNormalMatrix(r), (i.needsUpdate = !0));
    }
    const s = this.attributes.tangent;
    return (
      s !== void 0 && (s.transformDirection(e), (s.needsUpdate = !0)),
      this.boundingBox !== null && this.computeBoundingBox(),
      this.boundingSphere !== null && this.computeBoundingSphere(),
      (this._transformed = !0),
      this
    );
  }
  applyQuaternion(e) {
    return (xn.makeRotationFromQuaternion(e), this.applyMatrix4(xn), this);
  }
  rotateX(e) {
    return (xn.makeRotationX(e), this.applyMatrix4(xn), this);
  }
  rotateY(e) {
    return (xn.makeRotationY(e), this.applyMatrix4(xn), this);
  }
  rotateZ(e) {
    return (xn.makeRotationZ(e), this.applyMatrix4(xn), this);
  }
  translate(e, t, i) {
    return (xn.makeTranslation(e, t, i), this.applyMatrix4(xn), this);
  }
  scale(e, t, i) {
    return (xn.makeScale(e, t, i), this.applyMatrix4(xn), this);
  }
  lookAt(e) {
    return (Uo.lookAt(e), Uo.updateMatrix(), this.applyMatrix4(Uo.matrix), this);
  }
  center() {
    return (this.computeBoundingBox(), this.boundingBox.getCenter(Ts).negate(), this.translate(Ts.x, Ts.y, Ts.z), this);
  }
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const i = [];
      for (let s = 0, r = e.length; s < r; s++) {
        const a = e[s];
        i.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new Ot(i, 3));
    } else {
      const i = Math.min(e.length, t.count);
      for (let s = 0; s < i; s++) {
        const r = e[s];
        t.setXYZ(s, r.x, r.y, r.z || 0);
      }
      (e.length > t.count &&
        Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),
        (t.needsUpdate = !0));
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Xs());
    const e = this.attributes.position,
      t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      (gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this),
        this.boundingBox.set(new q(-1 / 0, -1 / 0, -1 / 0), new q(1 / 0, 1 / 0, 1 / 0)));
      return;
    }
    if (e !== void 0) {
      if ((this.boundingBox.setFromBufferAttribute(e), t))
        for (let i = 0, s = t.length; i < s; i++) {
          const r = t[i];
          (pn.setFromBufferAttribute(r),
            this.morphTargetsRelative
              ? (kt.addVectors(this.boundingBox.min, pn.min),
                this.boundingBox.expandByPoint(kt),
                kt.addVectors(this.boundingBox.max, pn.max),
                this.boundingBox.expandByPoint(kt))
              : (this.boundingBox.expandByPoint(pn.min), this.boundingBox.expandByPoint(pn.max)));
        }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) &&
      gt(
        'BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
        this,
      );
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Qa());
    const e = this.attributes.position,
      t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      (gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this),
        this.boundingSphere.set(new q(), 1 / 0));
      return;
    }
    if (e) {
      const i = this.boundingSphere.center;
      if ((pn.setFromBufferAttribute(e), t))
        for (let r = 0, a = t.length; r < a; r++) {
          const o = t[r];
          (tr.setFromBufferAttribute(o),
            this.morphTargetsRelative
              ? (kt.addVectors(pn.min, tr.min),
                pn.expandByPoint(kt),
                kt.addVectors(pn.max, tr.max),
                pn.expandByPoint(kt))
              : (pn.expandByPoint(tr.min), pn.expandByPoint(tr.max)));
        }
      pn.getCenter(i);
      let s = 0;
      for (let r = 0, a = e.count; r < a; r++)
        (kt.fromBufferAttribute(e, r), (s = Math.max(s, i.distanceToSquared(kt))));
      if (t)
        for (let r = 0, a = t.length; r < a; r++) {
          const o = t[r],
            l = this.morphTargetsRelative;
          for (let c = 0, u = o.count; c < u; c++)
            (kt.fromBufferAttribute(o, c),
              l && (Ts.fromBufferAttribute(e, c), kt.add(Ts)),
              (s = Math.max(s, i.distanceToSquared(kt))));
        }
      ((this.boundingSphere.radius = Math.sqrt(s)),
        isNaN(this.boundingSphere.radius) &&
          gt(
            'BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
            this,
          ));
    }
  }
  computeTangents() {
    const e = this.index,
      t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const i = t.position,
      s = t.normal,
      r = t.uv;
    let a = this.getAttribute("tangent");
    (a === void 0 || a.count !== i.count) &&
      ((a = new Gi(new Float32Array(4 * i.count), 4)), this.setAttribute("tangent", a));
    const o = [],
      l = [],
      c = new Uint8Array(i.count);
    for (let O = 0; O < i.count; O++) ((o[O] = new q()), (l[O] = new q()));
    const u = new q(),
      f = new q(),
      h = new q(),
      d = new Ke(),
      _ = new Ke(),
      x = new Ke(),
      g = new q(),
      m = new q();
    function E(O, R, I) {
      ((c[O] = c[R] = c[I] = 1),
        u.fromBufferAttribute(i, O),
        f.fromBufferAttribute(i, R),
        h.fromBufferAttribute(i, I),
        d.fromBufferAttribute(r, O),
        _.fromBufferAttribute(r, R),
        x.fromBufferAttribute(r, I),
        f.sub(u),
        h.sub(u),
        _.sub(d),
        x.sub(d));
      const G = 1 / (_.x * x.y - x.x * _.y);
      isFinite(G) &&
        (g.copy(f).multiplyScalar(x.y).addScaledVector(h, -_.y).multiplyScalar(G),
        m.copy(h).multiplyScalar(_.x).addScaledVector(f, -x.x).multiplyScalar(G),
        o[O].add(g),
        o[R].add(g),
        o[I].add(g),
        l[O].add(m),
        l[R].add(m),
        l[I].add(m));
    }
    let w = this.groups;
    w.length === 0 && (w = [{ start: 0, count: e.count }]);
    for (let O = 0, R = w.length; O < R; ++O) {
      const I = w[O],
        G = I.start,
        X = I.count;
      for (let L = G, Y = G + X; L < Y; L += 3) E(e.getX(L + 0), e.getX(L + 1), e.getX(L + 2));
    }
    const y = new q(),
      C = new q(),
      b = new q(),
      p = new q();
    function S(O) {
      (b.fromBufferAttribute(s, O), p.copy(b));
      const R = o[O];
      (y.copy(R), y.sub(b.multiplyScalar(b.dot(R))).normalize(), C.crossVectors(p, R));
      const G = C.dot(l[O]) < 0 ? -1 : 1;
      a.setXYZW(O, y.x, y.y, y.z, G);
    }
    for (let O = 0, R = i.count; O < R; ++O) c[O] && S(O);
    this._transformed = !0;
  }
  computeVertexNormals() {
    const e = this.index,
      t = this.getAttribute("position");
    if (t !== void 0) {
      let i = this.getAttribute("normal");
      if (i === void 0 || i.count !== t.count)
        ((i = new Gi(new Float32Array(t.count * 3), 3)), this.setAttribute("normal", i));
      else for (let h = 0, d = i.count; h < d; h++) i.setXYZ(h, 0, 0, 0);
      const s = new q(),
        r = new q(),
        a = new q(),
        o = new q(),
        l = new q(),
        c = new q(),
        u = new q(),
        f = new q();
      if (e)
        for (let h = 0, d = e.count; h < d; h += 3) {
          const _ = e.getX(h + 0),
            x = e.getX(h + 1),
            g = e.getX(h + 2);
          (s.fromBufferAttribute(t, _),
            r.fromBufferAttribute(t, x),
            a.fromBufferAttribute(t, g),
            u.subVectors(a, r),
            f.subVectors(s, r),
            u.cross(f),
            o.fromBufferAttribute(i, _),
            l.fromBufferAttribute(i, x),
            c.fromBufferAttribute(i, g),
            o.add(u),
            l.add(u),
            c.add(u),
            i.setXYZ(_, o.x, o.y, o.z),
            i.setXYZ(x, l.x, l.y, l.z),
            i.setXYZ(g, c.x, c.y, c.z));
        }
      else
        for (let h = 0, d = t.count; h < d; h += 3)
          (s.fromBufferAttribute(t, h + 0),
            r.fromBufferAttribute(t, h + 1),
            a.fromBufferAttribute(t, h + 2),
            u.subVectors(a, r),
            f.subVectors(s, r),
            u.cross(f),
            i.setXYZ(h + 0, u.x, u.y, u.z),
            i.setXYZ(h + 1, u.x, u.y, u.z),
            i.setXYZ(h + 2, u.x, u.y, u.z));
      (this.normalizeNormals(), (i.needsUpdate = !0));
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, i = e.count; t < i; t++)
      (kt.fromBufferAttribute(e, t), kt.normalize(), e.setXYZ(t, kt.x, kt.y, kt.z));
  }
  toNonIndexed() {
    function e(o, l) {
      const c = o.array,
        u = o.itemSize,
        f = o.normalized,
        h = new c.constructor(l.length * u);
      let d = 0,
        _ = 0;
      for (let x = 0, g = l.length; x < g; x++) {
        o.isInterleavedBufferAttribute ? (d = l[x] * o.data.stride + o.offset) : (d = l[x] * u);
        for (let m = 0; m < u; m++) h[_++] = c[d++];
      }
      return new Gi(h, u, f);
    }
    if (this.index === null) return (Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this);
    const t = new Tn(),
      i = this.index.array,
      s = this.attributes;
    for (const o in s) {
      const l = s[o],
        c = e(l, i);
      t.setAttribute(o, c);
    }
    const r = this.morphAttributes;
    for (const o in r) {
      const l = [],
        c = r[o];
      for (let u = 0, f = c.length; u < f; u++) {
        const h = c[u],
          d = e(h, i);
        l.push(d);
      }
      t.morphAttributes[o] = l;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const a = this.groups;
    for (let o = 0, l = a.length; o < l; o++) {
      const c = a[o];
      t.addGroup(c.start, c.count, c.materialIndex);
    }
    return t;
  }
  toJSON() {
    const e = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (
      ((e.uuid = this.uuid),
      (e.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type),
      (e.name = this.name),
      Object.keys(this.userData).length > 0 && (e.userData = this.userData),
      this.parameters !== void 0 && this._transformed !== !0)
    ) {
      const l = this.parameters;
      for (const c in l) l[c] !== void 0 && (e[c] = l[c]);
      return e;
    }
    e.data = { attributes: {} };
    const t = this.index;
    t !== null && (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
    const i = this.attributes;
    for (const l in i) {
      const c = i[l];
      e.data.attributes[l] = c.toJSON(e.data);
    }
    const s = {};
    let r = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l],
        u = [];
      for (let f = 0, h = c.length; f < h; f++) {
        const d = c[f];
        u.push(d.toJSON(e.data));
      }
      u.length > 0 && ((s[l] = u), (r = !0));
    }
    r && ((e.data.morphAttributes = s), (e.data.morphTargetsRelative = this.morphTargetsRelative));
    const a = this.groups;
    a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
    const o = this.boundingSphere;
    return (o !== null && (e.data.boundingSphere = o.toJSON()), e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    ((this.index = null),
      (this.attributes = {}),
      (this.morphAttributes = {}),
      (this.groups = []),
      (this.boundingBox = null),
      (this.boundingSphere = null));
    const t = {};
    this.name = e.name;
    const i = e.index;
    i !== null && this.setIndex(i.clone());
    const s = e.attributes;
    for (const c in s) {
      const u = s[c];
      this.setAttribute(c, u.clone(t));
    }
    const r = e.morphAttributes;
    for (const c in r) {
      const u = [],
        f = r[c];
      for (let h = 0, d = f.length; h < d; h++) u.push(f[h].clone(t));
      this.morphAttributes[c] = u;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const a = e.groups;
    for (let c = 0, u = a.length; c < u; c++) {
      const f = a[c];
      this.addGroup(f.start, f.count, f.materialIndex);
    }
    const o = e.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    const l = e.boundingSphere;
    return (
      l !== null && (this.boundingSphere = l.clone()),
      (this.drawRange.start = e.drawRange.start),
      (this.drawRange.count = e.drawRange.count),
      (this.userData = e.userData),
      (this._transformed = e._transformed),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const Fo = new q(),
  P_ = new q(),
  L_ = new tt();
class xi {
  constructor(e = new q(1, 0, 0), t = 0) {
    ((this.isPlane = !0), (this.normal = e), (this.constant = t));
  }
  set(e, t) {
    return (this.normal.copy(e), (this.constant = t), this);
  }
  setComponents(e, t, i, s) {
    return (this.normal.set(e, t, i), (this.constant = s), this);
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return (this.normal.copy(e), (this.constant = -t.dot(this.normal)), this);
  }
  setFromCoplanarPoints(e, t, i) {
    const s = Fo.subVectors(i, t).cross(P_.subVectors(e, t)).normalize();
    return (this.setFromNormalAndCoplanarPoint(s, e), this);
  }
  copy(e) {
    return (this.normal.copy(e.normal), (this.constant = e.constant), this);
  }
  normalize() {
    const e = 1 / this.normal.length();
    return (this.normal.multiplyScalar(e), (this.constant *= e), this);
  }
  negate() {
    return ((this.constant *= -1), this.normal.negate(), this);
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, t, i = !0) {
    const s = e.delta(Fo),
      r = this.normal.dot(s);
    if (r === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const a = -(e.start.dot(this.normal) + this.constant) / r;
    return i === !0 && (a < 0 || a > 1) ? null : t.copy(e.start).addScaledVector(s, a);
  }
  intersectsLine(e) {
    const t = this.distanceToPoint(e.start),
      i = this.distanceToPoint(e.end);
    return (t < 0 && i > 0) || (i < 0 && t > 0);
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, t) {
    const i = t || L_.getNormalMatrix(e),
      s = this.coplanarPoint(Fo).applyMatrix4(e),
      r = this.normal.applyMatrix3(i).normalize();
    return ((this.constant = -s.dot(r)), this);
  }
  translate(e) {
    return ((this.constant -= e.dot(this.normal)), this);
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { normal: this.normal.toArray(), constant: this.constant };
  }
  fromJSON(e) {
    return (this.normal.fromArray(e.normal), (this.constant = e.constant), this);
  }
}
let D_ = 0;
class Ir extends Yi {
  constructor() {
    (super(),
      (this.isMaterial = !0),
      Object.defineProperty(this, "id", { value: D_++ }),
      (this.uuid = Ws()),
      (this.name = ""),
      (this.type = "Material"),
      (this.blending = mr),
      (this.side = us),
      (this.vertexColors = !1),
      (this.opacity = 1),
      (this.transparent = !1),
      (this.alphaHash = !1),
      (this.blendSrc = Uf),
      (this.blendDst = Ff),
      (this.blendEquation = Ps),
      (this.blendSrcAlpha = null),
      (this.blendDstAlpha = null),
      (this.blendEquationAlpha = null),
      (this.blendColor = new at(0, 0, 0)),
      (this.blendAlpha = 0),
      (this.depthFunc = Tr),
      (this.depthTest = !0),
      (this.depthWrite = !0),
      (this.stencilWriteMask = 255),
      (this.stencilFunc = Gg),
      (this.stencilRef = 0),
      (this.stencilFuncMask = 255),
      (this.stencilFail = vo),
      (this.stencilZFail = vo),
      (this.stencilZPass = vo),
      (this.stencilWrite = !1),
      (this.clippingPlanes = null),
      (this.clipIntersection = !1),
      (this.clipShadows = !1),
      (this.shadowSide = null),
      (this.colorWrite = !0),
      (this.precision = null),
      (this.polygonOffset = !1),
      (this.polygonOffsetFactor = 0),
      (this.polygonOffsetUnits = 0),
      (this.dithering = !1),
      (this.alphaToCoverage = !1),
      (this.premultipliedAlpha = !1),
      (this.forceSinglePass = !1),
      (this.allowOverride = !0),
      (this.visible = !0),
      (this.toneMapped = !0),
      (this.userData = {}),
      (this.version = 0),
      (this._alphaTest = 0));
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    (this._alphaTest > 0 != e > 0 && this.version++, (this._alphaTest = e));
  }
  onBeforeRender() {}
  onBeforeCompile() {}
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0)
      for (const t in e) {
        const i = e[t];
        if (i === void 0) {
          Ze(`Material: parameter '${t}' has value of undefined.`);
          continue;
        }
        const s = this[t];
        if (s === void 0) {
          Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);
          continue;
        }
        s && s.isColor
          ? s.set(i)
          : (s && s.isVector2 && i && i.isVector2) ||
              (s && s.isEuler && i && i.isEuler) ||
              (s && s.isVector3 && i && i.isVector3)
            ? s.copy(i)
            : (this[t] = i);
      }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = { textures: {}, images: {} });
    const i = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    ((i.uuid = this.uuid),
      (i.type = this.type),
      (i.blending = this.blending),
      (i.side = this.side),
      (i.shadowSide = this.shadowSide),
      (i.vertexColors = this.vertexColors),
      (i.opacity = this.opacity),
      (i.transparent = this.transparent),
      (i.blendSrc = this.blendSrc),
      (i.blendDst = this.blendDst),
      (i.blendEquation = this.blendEquation),
      (i.blendSrcAlpha = this.blendSrcAlpha),
      (i.blendDstAlpha = this.blendDstAlpha),
      (i.blendEquationAlpha = this.blendEquationAlpha),
      (i.blendColor = this.blendColor.getHex()),
      (i.blendAlpha = this.blendAlpha),
      (i.depthFunc = this.depthFunc),
      (i.depthTest = this.depthTest),
      (i.depthWrite = this.depthWrite),
      (i.colorWrite = this.colorWrite),
      (i.clipIntersection = this.clipIntersection),
      (i.clipShadows = this.clipShadows),
      (i.stencilWriteMask = this.stencilWriteMask),
      (i.stencilFunc = this.stencilFunc),
      (i.stencilRef = this.stencilRef),
      (i.stencilFuncMask = this.stencilFuncMask),
      (i.stencilFail = this.stencilFail),
      (i.stencilZFail = this.stencilZFail),
      (i.stencilZPass = this.stencilZPass),
      (i.stencilWrite = this.stencilWrite),
      (i.polygonOffset = this.polygonOffset),
      (i.polygonOffsetFactor = this.polygonOffsetFactor),
      (i.polygonOffsetUnits = this.polygonOffsetUnits),
      (i.dithering = this.dithering),
      (i.alphaTest = this.alphaTest),
      (i.alphaHash = this.alphaHash),
      (i.alphaToCoverage = this.alphaToCoverage),
      (i.premultipliedAlpha = this.premultipliedAlpha),
      (i.forceSinglePass = this.forceSinglePass),
      (i.allowOverride = this.allowOverride),
      (i.visible = this.visible),
      (i.toneMapped = this.toneMapped),
      (i.name = this.name),
      this.color && this.color.isColor && (i.color = this.color.getHex()),
      this.roughness !== void 0 && (i.roughness = this.roughness),
      this.metalness !== void 0 && (i.metalness = this.metalness),
      this.sheen !== void 0 && (i.sheen = this.sheen),
      this.sheenColor && this.sheenColor.isColor && (i.sheenColor = this.sheenColor.getHex()),
      this.sheenRoughness !== void 0 && (i.sheenRoughness = this.sheenRoughness),
      this.emissive && this.emissive.isColor && (i.emissive = this.emissive.getHex()),
      this.emissiveIntensity !== void 0 && (i.emissiveIntensity = this.emissiveIntensity),
      this.specular && this.specular.isColor && (i.specular = this.specular.getHex()),
      this.specularIntensity !== void 0 && (i.specularIntensity = this.specularIntensity),
      this.specularColor && this.specularColor.isColor && (i.specularColor = this.specularColor.getHex()),
      this.shininess !== void 0 && (i.shininess = this.shininess),
      this.clearcoat !== void 0 && (i.clearcoat = this.clearcoat),
      this.clearcoatRoughness !== void 0 && (i.clearcoatRoughness = this.clearcoatRoughness),
      this.diffuseRoughness !== void 0 && (i.diffuseRoughness = this.diffuseRoughness),
      this.diffuseRoughnessMap &&
        this.diffuseRoughnessMap.isTexture &&
        (i.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid),
      this.clearcoatMap && this.clearcoatMap.isTexture && (i.clearcoatMap = this.clearcoatMap.toJSON(e).uuid),
      this.clearcoatRoughnessMap &&
        this.clearcoatRoughnessMap.isTexture &&
        (i.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid),
      this.clearcoatNormalMap &&
        this.clearcoatNormalMap.isTexture &&
        ((i.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid),
        (i.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
      this.sheenColorMap && this.sheenColorMap.isTexture && (i.sheenColorMap = this.sheenColorMap.toJSON(e).uuid),
      this.sheenRoughnessMap &&
        this.sheenRoughnessMap.isTexture &&
        (i.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid),
      this.dispersion !== void 0 && (i.dispersion = this.dispersion),
      this.retroreflectivity !== void 0 && (i.retroreflectivity = this.retroreflectivity),
      this.iridescence !== void 0 && (i.iridescence = this.iridescence),
      this.iridescenceIOR !== void 0 && (i.iridescenceIOR = this.iridescenceIOR),
      this.iridescenceThicknessMinimum !== void 0 && (i.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum),
      this.iridescenceThicknessMaximum !== void 0 && (i.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum),
      this.iridescenceMap && this.iridescenceMap.isTexture && (i.iridescenceMap = this.iridescenceMap.toJSON(e).uuid),
      this.iridescenceThicknessMap &&
        this.iridescenceThicknessMap.isTexture &&
        (i.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid),
      this.anisotropy !== void 0 && (i.anisotropy = this.anisotropy),
      this.anisotropyRotation !== void 0 && (i.anisotropyRotation = this.anisotropyRotation),
      this.anisotropyMap && this.anisotropyMap.isTexture && (i.anisotropyMap = this.anisotropyMap.toJSON(e).uuid),
      this.map && this.map.isTexture && (i.map = this.map.toJSON(e).uuid),
      this.matcap && this.matcap.isTexture && (i.matcap = this.matcap.toJSON(e).uuid),
      this.alphaMap && this.alphaMap.isTexture && (i.alphaMap = this.alphaMap.toJSON(e).uuid),
      this.lightMap &&
        this.lightMap.isTexture &&
        ((i.lightMap = this.lightMap.toJSON(e).uuid), (i.lightMapIntensity = this.lightMapIntensity)),
      this.aoMap &&
        this.aoMap.isTexture &&
        ((i.aoMap = this.aoMap.toJSON(e).uuid), (i.aoMapIntensity = this.aoMapIntensity)),
      this.bumpMap &&
        this.bumpMap.isTexture &&
        ((i.bumpMap = this.bumpMap.toJSON(e).uuid), (i.bumpScale = this.bumpScale)),
      this.normalMap &&
        this.normalMap.isTexture &&
        ((i.normalMap = this.normalMap.toJSON(e).uuid),
        (i.normalMapType = this.normalMapType),
        (i.normalScale = this.normalScale.toArray())),
      this.displacementMap &&
        this.displacementMap.isTexture &&
        ((i.displacementMap = this.displacementMap.toJSON(e).uuid),
        (i.displacementScale = this.displacementScale),
        (i.displacementBias = this.displacementBias)),
      this.roughnessMap && this.roughnessMap.isTexture && (i.roughnessMap = this.roughnessMap.toJSON(e).uuid),
      this.metalnessMap && this.metalnessMap.isTexture && (i.metalnessMap = this.metalnessMap.toJSON(e).uuid),
      this.emissiveMap && this.emissiveMap.isTexture && (i.emissiveMap = this.emissiveMap.toJSON(e).uuid),
      this.specularMap && this.specularMap.isTexture && (i.specularMap = this.specularMap.toJSON(e).uuid),
      this.specularIntensityMap &&
        this.specularIntensityMap.isTexture &&
        (i.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid),
      this.specularColorMap &&
        this.specularColorMap.isTexture &&
        (i.specularColorMap = this.specularColorMap.toJSON(e).uuid),
      this.envMap &&
        this.envMap.isTexture &&
        ((i.envMap = this.envMap.toJSON(e).uuid), this.combine !== void 0 && (i.combine = this.combine)),
      this.envMapRotation !== void 0 && (i.envMapRotation = this.envMapRotation.toArray()),
      this.envMapIntensity !== void 0 && (i.envMapIntensity = this.envMapIntensity),
      this.reflectivity !== void 0 && (i.reflectivity = this.reflectivity),
      this.refractionRatio !== void 0 && (i.refractionRatio = this.refractionRatio),
      this.gradientMap && this.gradientMap.isTexture && (i.gradientMap = this.gradientMap.toJSON(e).uuid),
      this.transmission !== void 0 && (i.transmission = this.transmission),
      this.transmissionMap &&
        this.transmissionMap.isTexture &&
        (i.transmissionMap = this.transmissionMap.toJSON(e).uuid),
      this.thickness !== void 0 && (i.thickness = this.thickness),
      this.thicknessMap && this.thicknessMap.isTexture && (i.thicknessMap = this.thicknessMap.toJSON(e).uuid),
      this.attenuationDistance !== void 0 && (i.attenuationDistance = this.attenuationDistance),
      this.attenuationColor !== void 0 && (i.attenuationColor = this.attenuationColor.getHex()),
      this.size !== void 0 && (i.size = this.size),
      this.sizeAttenuation !== void 0 && (i.sizeAttenuation = this.sizeAttenuation),
      Array.isArray(this.clippingPlanes) &&
        this.clippingPlanes.length > 0 &&
        (i.clippingPlanes = this.clippingPlanes.map((r) => r.toJSON())),
      this.rotation !== void 0 && (i.rotation = this.rotation),
      this.depthPacking !== void 0 && (i.depthPacking = this.depthPacking),
      this.linewidth !== void 0 && (i.linewidth = this.linewidth),
      this.linecap !== void 0 && (i.linecap = this.linecap),
      this.linejoin !== void 0 && (i.linejoin = this.linejoin),
      this.dashSize !== void 0 && (i.dashSize = this.dashSize),
      this.gapSize !== void 0 && (i.gapSize = this.gapSize),
      this.scale !== void 0 && (i.scale = this.scale),
      this.wireframe !== void 0 && (i.wireframe = this.wireframe),
      this.wireframeLinewidth !== void 0 && (i.wireframeLinewidth = this.wireframeLinewidth),
      this.wireframeLinecap !== void 0 && (i.wireframeLinecap = this.wireframeLinecap),
      this.wireframeLinejoin !== void 0 && (i.wireframeLinejoin = this.wireframeLinejoin),
      this.flatShading !== void 0 && (i.flatShading = this.flatShading),
      this.fog !== void 0 && (i.fog = this.fog),
      Object.keys(this.userData).length > 0 && (i.userData = this.userData));
    function s(r) {
      const a = [];
      for (const o in r) {
        const l = r[o];
        (delete l.metadata, a.push(l));
      }
      return a;
    }
    if (t) {
      const r = s(e.textures),
        a = s(e.images);
      (r.length > 0 && (i.textures = r), a.length > 0 && (i.images = a));
    }
    return i;
  }
  fromJSON(e, t) {
    if (
      (e.uuid !== void 0 && (this.uuid = e.uuid),
      e.name !== void 0 && (this.name = e.name),
      e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color),
      e.roughness !== void 0 && (this.roughness = e.roughness),
      e.metalness !== void 0 && (this.metalness = e.metalness),
      e.sheen !== void 0 && (this.sheen = e.sheen),
      e.sheenColor !== void 0 && (this.sheenColor = new at().setHex(e.sheenColor)),
      e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness),
      e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive),
      e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular),
      e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity),
      e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor),
      e.shininess !== void 0 && (this.shininess = e.shininess),
      e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat),
      e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness),
      e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness),
      e.dispersion !== void 0 && (this.dispersion = e.dispersion),
      e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity),
      e.iridescence !== void 0 && (this.iridescence = e.iridescence),
      e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR),
      e.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum),
      e.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum),
      e.iridescenceThicknessRange !== void 0 &&
        ((this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0]),
        (this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1])),
      e.transmission !== void 0 && (this.transmission = e.transmission),
      e.thickness !== void 0 && (this.thickness = e.thickness),
      e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance),
      e.attenuationColor !== void 0 &&
        this.attenuationColor !== void 0 &&
        this.attenuationColor.setHex(e.attenuationColor),
      e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy),
      e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation),
      e.fog !== void 0 && (this.fog = e.fog),
      e.flatShading !== void 0 && (this.flatShading = e.flatShading),
      e.blending !== void 0 && (this.blending = e.blending),
      e.combine !== void 0 && (this.combine = e.combine),
      e.side !== void 0 && (this.side = e.side),
      e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide),
      e.opacity !== void 0 && (this.opacity = e.opacity),
      e.transparent !== void 0 && (this.transparent = e.transparent),
      e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest),
      e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash),
      e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc),
      e.depthTest !== void 0 && (this.depthTest = e.depthTest),
      e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite),
      e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite),
      e.clippingPlanes !== void 0 && (this.clippingPlanes = e.clippingPlanes.map((i) => new xi().fromJSON(i))),
      e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection),
      e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows),
      e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking),
      e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc),
      e.blendDst !== void 0 && (this.blendDst = e.blendDst),
      e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation),
      e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha),
      e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha),
      e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha),
      e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor),
      e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha),
      e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask),
      e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc),
      e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef),
      e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask),
      e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail),
      e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail),
      e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass),
      e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite),
      e.wireframe !== void 0 && (this.wireframe = e.wireframe),
      e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth),
      e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap),
      e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin),
      e.rotation !== void 0 && (this.rotation = e.rotation),
      e.linewidth !== void 0 && (this.linewidth = e.linewidth),
      e.linecap !== void 0 && (this.linecap = e.linecap),
      e.linejoin !== void 0 && (this.linejoin = e.linejoin),
      e.dashSize !== void 0 && (this.dashSize = e.dashSize),
      e.gapSize !== void 0 && (this.gapSize = e.gapSize),
      e.scale !== void 0 && (this.scale = e.scale),
      e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset),
      e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor),
      e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits),
      e.dithering !== void 0 && (this.dithering = e.dithering),
      e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage),
      e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha),
      e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass),
      e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride),
      e.visible !== void 0 && (this.visible = e.visible),
      e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped),
      e.userData !== void 0 && (this.userData = e.userData),
      e.vertexColors !== void 0 &&
        (typeof e.vertexColors == "number"
          ? (this.vertexColors = e.vertexColors > 0)
          : (this.vertexColors = e.vertexColors)),
      e.size !== void 0 && (this.size = e.size),
      e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation),
      e.map !== void 0 && (this.map = t[e.map] || null),
      e.matcap !== void 0 && (this.matcap = t[e.matcap] || null),
      e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null),
      e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null),
      e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale),
      e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null),
      e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType),
      e.normalScale !== void 0)
    ) {
      let i = e.normalScale;
      (Array.isArray(i) === !1 && (i = [i, i]), (this.normalScale = new Ke().fromArray(i)));
    }
    return (
      e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null),
      e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale),
      e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias),
      e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null),
      e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null),
      e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null),
      e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity),
      e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null),
      e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null),
      e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null),
      e.envMap !== void 0 && (this.envMap = t[e.envMap] || null),
      e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation),
      e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity),
      e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity),
      e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio),
      e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null),
      e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity),
      e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null),
      e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity),
      e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null),
      e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null),
      e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null),
      e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null),
      e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new Ke().fromArray(e.clearcoatNormalScale)),
      e.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = t[e.diffuseRoughnessMap] || null),
      e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null),
      e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null),
      e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null),
      e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null),
      e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null),
      e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null),
      e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null),
      this
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    ((this.name = e.name),
      (this.blending = e.blending),
      (this.side = e.side),
      (this.vertexColors = e.vertexColors),
      (this.opacity = e.opacity),
      (this.transparent = e.transparent),
      (this.blendSrc = e.blendSrc),
      (this.blendDst = e.blendDst),
      (this.blendEquation = e.blendEquation),
      (this.blendSrcAlpha = e.blendSrcAlpha),
      (this.blendDstAlpha = e.blendDstAlpha),
      (this.blendEquationAlpha = e.blendEquationAlpha),
      this.blendColor.copy(e.blendColor),
      (this.blendAlpha = e.blendAlpha),
      (this.depthFunc = e.depthFunc),
      (this.depthTest = e.depthTest),
      (this.depthWrite = e.depthWrite),
      (this.stencilWriteMask = e.stencilWriteMask),
      (this.stencilFunc = e.stencilFunc),
      (this.stencilRef = e.stencilRef),
      (this.stencilFuncMask = e.stencilFuncMask),
      (this.stencilFail = e.stencilFail),
      (this.stencilZFail = e.stencilZFail),
      (this.stencilZPass = e.stencilZPass),
      (this.stencilWrite = e.stencilWrite));
    const t = e.clippingPlanes;
    let i = null;
    if (t !== null) {
      const s = t.length;
      i = new Array(s);
      for (let r = 0; r !== s; ++r) i[r] = t[r].clone();
    }
    return (
      (this.clippingPlanes = i),
      (this.clipIntersection = e.clipIntersection),
      (this.clipShadows = e.clipShadows),
      (this.shadowSide = e.shadowSide),
      (this.colorWrite = e.colorWrite),
      (this.precision = e.precision),
      (this.polygonOffset = e.polygonOffset),
      (this.polygonOffsetFactor = e.polygonOffsetFactor),
      (this.polygonOffsetUnits = e.polygonOffsetUnits),
      (this.dithering = e.dithering),
      (this.alphaTest = e.alphaTest),
      (this.alphaHash = e.alphaHash),
      (this.alphaToCoverage = e.alphaToCoverage),
      (this.premultipliedAlpha = e.premultipliedAlpha),
      (this.forceSinglePass = e.forceSinglePass),
      (this.allowOverride = e.allowOverride),
      (this.visible = e.visible),
      (this.toneMapped = e.toneMapped),
      (this.userData = JSON.parse(JSON.stringify(e.userData))),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === !0 && this.version++;
  }
}
const gi = new q(),
  Oo = new q(),
  Qr = new q(),
  jr = new q();
class hd {
  constructor(e = new q(), t = new q(0, 0, -1)) {
    ((this.origin = e), (this.direction = t));
  }
  set(e, t) {
    return (this.origin.copy(e), this.direction.copy(t), this);
  }
  copy(e) {
    return (this.origin.copy(e.origin), this.direction.copy(e.direction), this);
  }
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return (this.direction.copy(e).sub(this.origin).normalize(), this);
  }
  recast(e) {
    return (this.origin.copy(this.at(e, gi)), this);
  }
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    const i = t.dot(this.direction);
    return i < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, i);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    const t = gi.subVectors(e, this.origin).dot(this.direction);
    return t < 0
      ? this.origin.distanceToSquared(e)
      : (gi.copy(this.origin).addScaledVector(this.direction, t), gi.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, i, s) {
    (Oo.copy(e).add(t).multiplyScalar(0.5), Qr.copy(t).sub(e).normalize(), jr.copy(this.origin).sub(Oo));
    const r = e.distanceTo(t) * 0.5,
      a = -this.direction.dot(Qr),
      o = jr.dot(this.direction),
      l = -jr.dot(Qr),
      c = jr.lengthSq(),
      u = Math.abs(1 - a * a);
    let f, h, d, _;
    if (u > 0)
      if (((f = a * l - o), (h = a * o - l), (_ = r * u), f >= 0))
        if (h >= -_)
          if (h <= _) {
            const x = 1 / u;
            ((f *= x), (h *= x), (d = f * (f + a * h + 2 * o) + h * (a * f + h + 2 * l) + c));
          } else ((h = r), (f = Math.max(0, -(a * h + o))), (d = -f * f + h * (h + 2 * l) + c));
        else ((h = -r), (f = Math.max(0, -(a * h + o))), (d = -f * f + h * (h + 2 * l) + c));
      else
        h <= -_
          ? ((f = Math.max(0, -(-a * r + o))),
            (h = f > 0 ? -r : Math.min(Math.max(-r, -l), r)),
            (d = -f * f + h * (h + 2 * l) + c))
          : h <= _
            ? ((f = 0), (h = Math.min(Math.max(-r, -l), r)), (d = h * (h + 2 * l) + c))
            : ((f = Math.max(0, -(a * r + o))),
              (h = f > 0 ? r : Math.min(Math.max(-r, -l), r)),
              (d = -f * f + h * (h + 2 * l) + c));
    else ((h = a > 0 ? -r : r), (f = Math.max(0, -(a * h + o))), (d = -f * f + h * (h + 2 * l) + c));
    return (i && i.copy(this.origin).addScaledVector(this.direction, f), s && s.copy(Oo).addScaledVector(Qr, h), d);
  }
  intersectSphere(e, t) {
    if (e.radius < 0) return null;
    gi.subVectors(e.center, this.origin);
    const i = gi.dot(this.direction),
      s = gi.dot(gi) - i * i,
      r = e.radius * e.radius;
    if (s > r) return null;
    const a = Math.sqrt(r - s),
      o = i - a,
      l = i + a;
    return l < 0 ? null : o < 0 ? this.at(l, t) : this.at(o, t);
  }
  intersectsSphere(e) {
    return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    const t = e.normal.dot(this.direction);
    if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const i = -(this.origin.dot(e.normal) + e.constant) / t;
    return i >= 0 ? i : null;
  }
  intersectPlane(e, t) {
    const i = this.distanceToPlane(e);
    return i === null ? null : this.at(i, t);
  }
  intersectsPlane(e) {
    const t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  intersectBox(e, t) {
    let i, s, r, a, o, l;
    const c = 1 / this.direction.x,
      u = 1 / this.direction.y,
      f = 1 / this.direction.z,
      h = this.origin;
    return (
      c >= 0
        ? ((i = (e.min.x - h.x) * c), (s = (e.max.x - h.x) * c))
        : ((i = (e.max.x - h.x) * c), (s = (e.min.x - h.x) * c)),
      u >= 0
        ? ((r = (e.min.y - h.y) * u), (a = (e.max.y - h.y) * u))
        : ((r = (e.max.y - h.y) * u), (a = (e.min.y - h.y) * u)),
      i > a ||
      r > s ||
      ((r > i || isNaN(i)) && (i = r),
      (a < s || isNaN(s)) && (s = a),
      f >= 0
        ? ((o = (e.min.z - h.z) * f), (l = (e.max.z - h.z) * f))
        : ((o = (e.max.z - h.z) * f), (l = (e.min.z - h.z) * f)),
      i > l || o > s) ||
      ((o > i || i !== i) && (i = o), (l < s || s !== s) && (s = l), s < 0)
        ? null
        : this.at(i >= 0 ? i : s, t)
    );
  }
  intersectsBox(e) {
    return this.intersectBox(e, gi) !== null;
  }
  intersectTriangle(e, t, i, s, r) {
    const a = this.origin,
      o = this.direction,
      l = o.x,
      c = o.y,
      u = o.z,
      f = e.x - a.x,
      h = e.y - a.y,
      d = e.z - a.z,
      _ = t.x - a.x,
      x = t.y - a.y,
      g = t.z - a.z,
      m = i.x - a.x,
      E = i.y - a.y,
      w = i.z - a.z,
      y = Math.abs(l),
      C = Math.abs(c),
      b = Math.abs(u);
    let p, S, O, R, I, G, X, L, Y, Q, B, k;
    if (
      (y >= C && y >= b
        ? ((O = l),
          (G = f),
          (Y = _),
          (k = m),
          l >= 0
            ? ((p = c), (S = u), (R = h), (I = d), (X = x), (L = g), (Q = E), (B = w))
            : ((p = u), (S = c), (R = d), (I = h), (X = g), (L = x), (Q = w), (B = E)))
        : C >= b
          ? ((O = c),
            (G = h),
            (Y = x),
            (k = E),
            c >= 0
              ? ((p = u), (S = l), (R = d), (I = f), (X = g), (L = _), (Q = w), (B = m))
              : ((p = l), (S = u), (R = f), (I = d), (X = _), (L = g), (Q = m), (B = w)))
          : ((O = u),
            (G = d),
            (Y = g),
            (k = w),
            u >= 0
              ? ((p = l), (S = c), (R = f), (I = h), (X = _), (L = x), (Q = m), (B = E))
              : ((p = c), (S = l), (R = h), (I = f), (X = x), (L = _), (Q = E), (B = m))),
      O === 0)
    )
      return null;
    const U = p / O,
      V = S / O,
      ue = 1 / O,
      xe = R - U * G,
      Be = I - V * G,
      re = X - U * Y,
      Ae = L - V * Y,
      De = Q - U * k,
      We = B - V * k,
      Le = De * Ae - We * re,
      Ye = xe * We - Be * De,
      yt = re * Be - Ae * xe;
    if (s) {
      if (Le < 0 || Ye < 0 || yt < 0) return null;
    } else if ((Le < 0 || Ye < 0 || yt < 0) && (Le > 0 || Ye > 0 || yt > 0)) return null;
    const T = Le + Ye + yt;
    if (T === 0) return null;
    const N = ue * (Le * G + Ye * Y + yt * k);
    return (T > 0 ? N < 0 : N > 0) ? null : this.at(N / T, r);
  }
  applyMatrix4(e) {
    return (this.origin.applyMatrix4(e), this.direction.transformDirection(e), this);
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class I_ extends Ir {
  constructor(e) {
    (super(),
      (this.isMeshBasicMaterial = !0),
      (this.type = "MeshBasicMaterial"),
      (this.color = new at(16777215)),
      (this.map = null),
      (this.lightMap = null),
      (this.lightMapIntensity = 1),
      (this.aoMap = null),
      (this.aoMapIntensity = 1),
      (this.specularMap = null),
      (this.alphaMap = null),
      (this.envMap = null),
      (this.envMapRotation = new Xi()),
      (this.combine = Of),
      (this.reflectivity = 1),
      (this.refractionRatio = 0.98),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.wireframeLinecap = "round"),
      (this.wireframeLinejoin = "round"),
      (this.fog = !0),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      this.color.copy(e.color),
      (this.map = e.map),
      (this.lightMap = e.lightMap),
      (this.lightMapIntensity = e.lightMapIntensity),
      (this.aoMap = e.aoMap),
      (this.aoMapIntensity = e.aoMapIntensity),
      (this.specularMap = e.specularMap),
      (this.alphaMap = e.alphaMap),
      (this.envMap = e.envMap),
      this.envMapRotation.copy(e.envMapRotation),
      (this.combine = e.combine),
      (this.reflectivity = e.reflectivity),
      (this.refractionRatio = e.refractionRatio),
      (this.wireframe = e.wireframe),
      (this.wireframeLinewidth = e.wireframeLinewidth),
      (this.wireframeLinecap = e.wireframeLinecap),
      (this.wireframeLinejoin = e.wireframeLinejoin),
      (this.fog = e.fog),
      this
    );
  }
}
const Uu = new Rt(),
  ns = new hd(),
  ea = new Qa(),
  Fu = new q(),
  ta = new q(),
  na = new q(),
  ia = new q(),
  Bo = new q(),
  sa = new q(),
  Ou = new q(),
  ra = new q();
class oi extends qt {
  constructor(e = new Tn(), t = new I_()) {
    (super(),
      (this.isMesh = !0),
      (this.type = "Mesh"),
      (this.geometry = e),
      (this.material = t),
      (this.morphTargetDictionary = void 0),
      (this.morphTargetInfluences = void 0),
      (this.count = 1),
      this.updateMorphTargets());
  }
  copy(e, t) {
    return (
      super.copy(e, t),
      e.morphTargetInfluences !== void 0
        ? (this.morphTargetInfluences = e.morphTargetInfluences.slice())
        : (this.morphTargetInfluences = void 0),
      e.morphTargetDictionary !== void 0
        ? (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary))
        : (this.morphTargetDictionary = void 0),
      (this.material = Array.isArray(e.material) ? e.material.slice() : e.material),
      (this.geometry = e.geometry),
      this
    );
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes,
      i = Object.keys(t);
    if (i.length > 0) {
      const s = t[i[0]];
      if (s !== void 0) {
        ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
        for (let r = 0, a = s.length; r < a; r++) {
          const o = s[r].name || String(r);
          (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[o] = r));
        }
      }
    }
  }
  getVertexPosition(e, t) {
    const i = this.geometry,
      s = i.attributes.position,
      r = i.morphAttributes.position,
      a = i.morphTargetsRelative;
    t.fromBufferAttribute(s, e);
    const o = this.morphTargetInfluences;
    if (r && o) {
      sa.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const u = o[l],
          f = r[l];
        u !== 0 && (Bo.fromBufferAttribute(f, e), a ? sa.addScaledVector(Bo, u) : sa.addScaledVector(Bo.sub(t), u));
      }
      t.add(sa);
    }
    return t;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    const i = this.geometry,
      s = this.material,
      r = this.matrixWorld;
    s !== void 0 &&
      (i.boundingSphere === null && i.computeBoundingSphere(),
      ea.copy(i.boundingSphere),
      ea.applyMatrix4(r),
      ns.copy(e.ray).recast(e.near),
      !(
        ea.containsPoint(ns.origin) === !1 &&
        (ns.intersectSphere(ea, Fu) === null || ns.origin.distanceToSquared(Fu) > (e.far - e.near) ** 2)
      ) &&
        (Uu.copy(r).invert(),
        ns.copy(e.ray).applyMatrix4(Uu),
        !(i.boundingBox !== null && ns.intersectsBox(i.boundingBox) === !1) && this._computeIntersections(e, t, ns)));
  }
  _computeIntersections(e, t, i) {
    let s;
    const r = this.geometry,
      a = this.material,
      o = r.index,
      l = r.attributes.position,
      c = r.attributes.uv,
      u = r.attributes.uv1,
      f = r.attributes.normal,
      h = r.groups,
      d = r.drawRange;
    if (o !== null)
      if (Array.isArray(a))
        for (let _ = 0, x = h.length; _ < x; _++) {
          const g = h[_],
            m = a[g.materialIndex],
            E = Math.max(g.start, d.start),
            w = Math.min(o.count, Math.min(g.start + g.count, d.start + d.count));
          for (let y = E, C = w; y < C; y += 3) {
            const b = o.getX(y),
              p = o.getX(y + 1),
              S = o.getX(y + 2);
            ((s = aa(this, m, e, i, c, u, f, b, p, S)),
              s && ((s.faceIndex = Math.floor(y / 3)), (s.face.materialIndex = g.materialIndex), t.push(s)));
          }
        }
      else {
        const _ = Math.max(0, d.start),
          x = Math.min(o.count, d.start + d.count);
        for (let g = _, m = x; g < m; g += 3) {
          const E = o.getX(g),
            w = o.getX(g + 1),
            y = o.getX(g + 2);
          ((s = aa(this, a, e, i, c, u, f, E, w, y)), s && ((s.faceIndex = Math.floor(g / 3)), t.push(s)));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(a))
        for (let _ = 0, x = h.length; _ < x; _++) {
          const g = h[_],
            m = a[g.materialIndex],
            E = Math.max(g.start, d.start),
            w = Math.min(l.count, Math.min(g.start + g.count, d.start + d.count));
          for (let y = E, C = w; y < C; y += 3) {
            const b = y,
              p = y + 1,
              S = y + 2;
            ((s = aa(this, m, e, i, c, u, f, b, p, S)),
              s && ((s.faceIndex = Math.floor(y / 3)), (s.face.materialIndex = g.materialIndex), t.push(s)));
          }
        }
      else {
        const _ = Math.max(0, d.start),
          x = Math.min(l.count, d.start + d.count);
        for (let g = _, m = x; g < m; g += 3) {
          const E = g,
            w = g + 1,
            y = g + 2;
          ((s = aa(this, a, e, i, c, u, f, E, w, y)), s && ((s.faceIndex = Math.floor(g / 3)), t.push(s)));
        }
      }
  }
}
function N_(n, e, t, i, s, r, a, o) {
  let l;
  if (
    (e.side === hn ? (l = i.intersectTriangle(a, r, s, !0, o)) : (l = i.intersectTriangle(s, r, a, e.side === us, o)),
    l === null)
  )
    return null;
  (ra.copy(o), ra.applyMatrix4(n.matrixWorld));
  const c = t.ray.origin.distanceTo(ra);
  return c < t.near || c > t.far ? null : { distance: c, point: ra.clone(), object: n };
}
function aa(n, e, t, i, s, r, a, o, l, c) {
  (n.getVertexPosition(o, ta), n.getVertexPosition(l, na), n.getVertexPosition(c, ia));
  const u = N_(n, e, t, i, ta, na, ia, Ou);
  if (u) {
    const f = new q();
    (Un.getBarycoord(Ou, ta, na, ia, f),
      s && (u.uv = Un.getInterpolatedAttribute(s, o, l, c, f, new Ke())),
      r && (u.uv1 = Un.getInterpolatedAttribute(r, o, l, c, f, new Ke())),
      a &&
        ((u.normal = Un.getInterpolatedAttribute(a, o, l, c, f, new q())),
        u.normal.dot(i.direction) > 0 && u.normal.multiplyScalar(-1)));
    const h = { a: o, b: l, c, normal: new q(), materialIndex: 0 };
    (Un.getNormal(ta, na, ia, h.normal), (u.face = h), (u.barycoord = f));
  }
  return u;
}
class U_ extends ln {
  constructor(e = null, t = 1, i = 1, s, r, a, o, l, c = Xt, u = Xt, f, h) {
    (super(null, a, o, l, c, u, s, r, f, h),
      (this.isDataTexture = !0),
      (this.image = { data: e, width: t, height: i }),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
}
const is = new Qa(),
  F_ = new Ke(0.5, 0.5),
  oa = new q();
class Pr {
  constructor(e = new xi(), t = new xi(), i = new xi(), s = new xi(), r = new xi(), a = new xi()) {
    this.planes = [e, t, i, s, r, a];
  }
  set(e, t, i, s, r, a) {
    const o = this.planes;
    return (o[0].copy(e), o[1].copy(t), o[2].copy(i), o[3].copy(s), o[4].copy(r), o[5].copy(a), this);
  }
  copy(e) {
    const t = this.planes;
    for (let i = 0; i < 6; i++) t[i].copy(e.planes[i]);
    return this;
  }
  setFromProjectionMatrix(e, t = Fn, i = !1) {
    const s = this.planes,
      r = e.elements,
      a = r[0],
      o = r[1],
      l = r[2],
      c = r[3],
      u = r[4],
      f = r[5],
      h = r[6],
      d = r[7],
      _ = r[8],
      x = r[9],
      g = r[10],
      m = r[11],
      E = r[12],
      w = r[13],
      y = r[14],
      C = r[15];
    if (
      (s[0].setComponents(c - a, d - u, m - _, C - E).normalize(),
      s[1].setComponents(c + a, d + u, m + _, C + E).normalize(),
      s[2].setComponents(c + o, d + f, m + x, C + w).normalize(),
      s[3].setComponents(c - o, d - f, m - x, C - w).normalize(),
      i)
    )
      (s[4].setComponents(l, h, g, y).normalize(), s[5].setComponents(c - l, d - h, m - g, C - y).normalize());
    else if ((s[4].setComponents(c - l, d - h, m - g, C - y).normalize(), t === Fn))
      s[5].setComponents(c + l, d + h, m + g, C + y).normalize();
    else if (t === Rr) s[5].setComponents(l, h, g, y).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0)
      (e.boundingSphere === null && e.computeBoundingSphere(), is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld));
    else {
      const t = e.geometry;
      (t.boundingSphere === null && t.computeBoundingSphere(), is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld));
    }
    return this.intersectsSphere(is);
  }
  intersectsSprite(e) {
    is.center.set(0, 0, 0);
    const t = F_.distanceTo(e.center);
    return ((is.radius = 0.7071067811865476 + t), is.applyMatrix4(e.matrixWorld), this.intersectsSphere(is));
  }
  intersectsSphere(e) {
    const t = this.planes,
      i = e.center,
      s = -e.radius;
    for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(i) < s) return !1;
    return !0;
  }
  intersectsBox(e) {
    const t = this.planes;
    for (let i = 0; i < 6; i++) {
      const s = t[i];
      if (
        ((oa.x = s.normal.x > 0 ? e.max.x : e.min.x),
        (oa.y = s.normal.y > 0 ? e.max.y : e.min.y),
        (oa.z = s.normal.z > 0 ? e.max.z : e.min.z),
        s.distanceToPoint(oa) < 0)
      )
        return !1;
    }
    return !0;
  }
  containsPoint(e) {
    const t = this.planes;
    for (let i = 0; i < 6; i++) if (t[i].distanceToPoint(e) < 0) return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Bu = new Rt();
class Sc {
  constructor() {
    ((this.coordinateSystem = Fn), (this._frustums = []), (this._count = 0));
  }
  setFromArrayCamera(e) {
    const t = e.cameras,
      i = this._frustums;
    for (let s = 0; s < t.length; s++) {
      const r = t[s];
      (Bu.multiplyMatrices(r.projectionMatrix, r.matrixWorldInverse),
        i[s] === void 0 && (i[s] = new Pr()),
        i[s].setFromProjectionMatrix(Bu, r.coordinateSystem, r.reversedDepth));
    }
    return ((this._count = t.length), this);
  }
  getFrustum(e) {
    return this._frustums[e];
  }
  intersectsObject(e) {
    const t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsObject(e)) return !0;
    return !1;
  }
  intersectsSprite(e) {
    const t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsSprite(e)) return !0;
    return !1;
  }
  intersectsSphere(e) {
    const t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsSphere(e)) return !0;
    return !1;
  }
  intersectsBox(e) {
    const t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsBox(e)) return !0;
    return !1;
  }
  containsPoint(e) {
    const t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].containsPoint(e)) return !0;
    return !1;
  }
  copy(e) {
    this.coordinateSystem = e.coordinateSystem;
    const t = this._frustums,
      i = e._frustums;
    for (let s = 0; s < e._count; s++) (t[s] === void 0 && (t[s] = new Pr()), t[s].copy(i[s]));
    return ((this._count = e._count), this);
  }
  clone() {
    return new Sc().copy(this);
  }
}
class fd extends ln {
  constructor(e = [], t = zs, i, s, r, a, o, l, c, u) {
    (super(e, t, i, s, r, a, o, l, c, u), (this.isCubeTexture = !0), (this.flipY = !1));
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class Gs extends ln {
  constructor(e, t, i = ri, s, r, a, o = Xt, l = Xt, c, u = Vi, f = 1) {
    if (u !== Vi && u !== Bi)
      throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    const h = { width: e, height: t, depth: f };
    (super(h, s, r, a, o, l, u, i, c),
      (this.isDepthTexture = !0),
      (this.flipY = !1),
      (this.generateMipmaps = !1),
      (this.compareFunction = null));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.source = new Mc(Object.assign({}, e.image))),
      (this.compareFunction = e.compareFunction),
      this
    );
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return ((t.compareFunction = this.compareFunction), t);
  }
}
class dd extends Gs {
  constructor(e, t = ri, i = zs, s, r, a = Xt, o = Xt, l, c = Vi) {
    const u = { width: e, height: e, depth: 1 },
      f = [u, u, u, u, u, u];
    (super(e, e, t, i, s, r, a, o, l, c), (this.image = f), (this.isCubeDepthTexture = !0), (this.isCubeTexture = !0));
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class pd extends ln {
  constructor(e = null) {
    (super(), (this.sourceTexture = e), (this.isExternalTexture = !0));
  }
  copy(e) {
    return (super.copy(e), (this.sourceTexture = e.sourceTexture), this);
  }
}
class Nr extends Tn {
  constructor(e = 1, t = 1, i = 1, s = 1, r = 1, a = 1) {
    (super(),
      (this.type = "BoxGeometry"),
      (this.parameters = { width: e, height: t, depth: i, widthSegments: s, heightSegments: r, depthSegments: a }));
    const o = this;
    ((s = Math.floor(s)), (r = Math.floor(r)), (a = Math.floor(a)));
    const l = [],
      c = [],
      u = [],
      f = [];
    let h = 0,
      d = 0;
    (_("z", "y", "x", -1, -1, i, t, e, a, r, 0),
      _("z", "y", "x", 1, -1, i, t, -e, a, r, 1),
      _("x", "z", "y", 1, 1, e, i, t, s, a, 2),
      _("x", "z", "y", 1, -1, e, i, -t, s, a, 3),
      _("x", "y", "z", 1, -1, e, t, i, s, r, 4),
      _("x", "y", "z", -1, -1, e, t, -i, s, r, 5),
      this.setIndex(l),
      this.setAttribute("position", new Ot(c, 3)),
      this.setAttribute("normal", new Ot(u, 3)),
      this.setAttribute("uv", new Ot(f, 2)));
    function _(x, g, m, E, w, y, C, b, p, S, O) {
      const R = y / p,
        I = C / S,
        G = y / 2,
        X = C / 2,
        L = b / 2,
        Y = p + 1,
        Q = S + 1;
      let B = 0,
        k = 0;
      const U = new q();
      for (let V = 0; V < Q; V++) {
        const ue = V * I - X;
        for (let xe = 0; xe < Y; xe++) {
          const Be = xe * R - G;
          ((U[x] = Be * E),
            (U[g] = ue * w),
            (U[m] = L),
            c.push(U.x, U.y, U.z),
            (U[x] = 0),
            (U[g] = 0),
            (U[m] = b > 0 ? 1 : -1),
            u.push(U.x, U.y, U.z),
            f.push(xe / p),
            f.push(1 - V / S),
            (B += 1));
        }
      }
      for (let V = 0; V < S; V++)
        for (let ue = 0; ue < p; ue++) {
          const xe = h + ue + Y * V,
            Be = h + ue + Y * (V + 1),
            re = h + (ue + 1) + Y * (V + 1),
            Ae = h + (ue + 1) + Y * V;
          (l.push(xe, Be, Ae), l.push(Be, re, Ae), (k += 6));
        }
      (o.addGroup(d, k, O), (d += k), (h += B));
    }
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  static fromJSON(e) {
    return new Nr(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
class O_ {
  constructor() {
    ((this.type = "Curve"), (this.arcLengthDivisions = 200), (this.needsUpdate = !1), (this.cacheArcLengths = null));
  }
  getPoint() {
    Ze("Curve: .getPoint() not implemented.");
  }
  getPointAt(e, t) {
    const i = this.getUtoTmapping(e);
    return this.getPoint(i, t);
  }
  getPoints(e = 5) {
    const t = [];
    for (let i = 0; i <= e; i++) t.push(this.getPoint(i / e));
    return t;
  }
  getSpacedPoints(e = 5) {
    const t = [];
    for (let i = 0; i <= e; i++) t.push(this.getPointAt(i / e));
    return t;
  }
  getLength() {
    const e = this.getLengths();
    return e[e.length - 1];
  }
  getLengths(e = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = !1;
    const t = [];
    let i,
      s = this.getPoint(0),
      r = 0;
    t.push(0);
    for (let a = 1; a <= e; a++) ((i = this.getPoint(a / e)), (r += i.distanceTo(s)), t.push(r), (s = i));
    return ((this.cacheArcLengths = t), t);
  }
  updateArcLengths() {
    ((this.needsUpdate = !0), this.getLengths());
  }
  getUtoTmapping(e, t = null) {
    const i = this.getLengths();
    let s = 0;
    const r = i.length;
    let a;
    t ? (a = t) : (a = e * i[r - 1]);
    let o = 0,
      l = r - 1,
      c;
    for (; o <= l; )
      if (((s = Math.floor(o + (l - o) / 2)), (c = i[s] - a), c < 0)) o = s + 1;
      else if (c > 0) l = s - 1;
      else {
        l = s;
        break;
      }
    if (((s = l), i[s] === a)) return s / (r - 1);
    const u = i[s],
      h = i[s + 1] - u,
      d = (a - u) / h;
    return (s + d) / (r - 1);
  }
  getTangent(e, t) {
    let s = e - 1e-4,
      r = e + 1e-4;
    (s < 0 && (s = 0), r > 1 && (r = 1));
    const a = this.getPoint(s),
      o = this.getPoint(r),
      l = t || (a.isVector2 ? new Ke() : new q());
    return (l.copy(o).sub(a).normalize(), l);
  }
  getTangentAt(e, t) {
    const i = this.getUtoTmapping(e);
    return this.getTangent(i, t);
  }
  computeFrenetFrames(e, t = !1) {
    const i = new q(),
      s = [],
      r = [],
      a = [],
      o = new q(),
      l = new Rt();
    for (let d = 0; d <= e; d++) {
      const _ = d / e;
      s[d] = this.getTangentAt(_, new q());
    }
    ((r[0] = new q()), (a[0] = new q()));
    let c = Number.MAX_VALUE;
    const u = Math.abs(s[0].x),
      f = Math.abs(s[0].y),
      h = Math.abs(s[0].z);
    (u <= c && ((c = u), i.set(1, 0, 0)),
      f <= c && ((c = f), i.set(0, 1, 0)),
      h <= c && i.set(0, 0, 1),
      o.crossVectors(s[0], i).normalize(),
      r[0].crossVectors(s[0], o),
      a[0].crossVectors(s[0], r[0]));
    for (let d = 1; d <= e; d++) {
      if (
        ((r[d] = r[d - 1].clone()),
        (a[d] = a[d - 1].clone()),
        o.crossVectors(s[d - 1], s[d]),
        o.length() > Number.EPSILON)
      ) {
        o.normalize();
        const _ = Math.acos(st(s[d - 1].dot(s[d]), -1, 1));
        r[d].applyMatrix4(l.makeRotationAxis(o, _));
      }
      a[d].crossVectors(s[d], r[d]);
    }
    if (t === !0) {
      let d = Math.acos(st(r[0].dot(r[e]), -1, 1));
      ((d /= e), s[0].dot(o.crossVectors(r[0], r[e])) > 0 && (d = -d));
      for (let _ = 1; _ <= e; _++) (r[_].applyMatrix4(l.makeRotationAxis(s[_], d * _)), a[_].crossVectors(s[_], r[_]));
    }
    return { tangents: s, normals: r, binormals: a };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return ((this.arcLengthDivisions = e.arcLengthDivisions), (this.cacheArcLengths = null), this);
  }
  toJSON() {
    const e = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
    return ((e.arcLengthDivisions = this.arcLengthDivisions), (e.type = this.type), e);
  }
  fromJSON(e) {
    return ((this.arcLengthDivisions = e.arcLengthDivisions), (this.cacheArcLengths = null), this);
  }
}
function yc() {
  let n = 0,
    e = 0,
    t = 0,
    i = 0;
  function s(r, a, o, l) {
    ((n = r), (e = o), (t = -3 * r + 3 * a - 2 * o - l), (i = 2 * r - 2 * a + o + l));
  }
  return {
    initCatmullRom: function (r, a, o, l, c) {
      s(a, o, c * (o - r), c * (l - a));
    },
    initNonuniformCatmullRom: function (r, a, o, l, c, u, f) {
      let h = (a - r) / c - (o - r) / (c + u) + (o - a) / u,
        d = (o - a) / u - (l - a) / (u + f) + (l - o) / f;
      ((h *= u), (d *= u), s(a, o, h, d));
    },
    calc: function (r) {
      const a = r * r,
        o = a * r;
      return n + e * r + t * a + i * o;
    },
  };
}
const zu = new q(),
  Hu = new q(),
  zo = new yc(),
  Ho = new yc(),
  Go = new yc();
class B_ extends O_ {
  constructor(e = [], t = !1, i = "centripetal", s = 0.5) {
    (super(),
      (this.isCatmullRomCurve3 = !0),
      (this.type = "CatmullRomCurve3"),
      (this.points = e),
      (this.closed = t),
      (this.curveType = i),
      (this.tension = s));
  }
  getPoint(e, t = new q()) {
    const i = t,
      s = this.points,
      r = s.length,
      a = (r - (this.closed ? 0 : 1)) * e;
    let o = Math.floor(a),
      l = a - o;
    this.closed
      ? (o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r)
      : l === 0 && o === r - 1 && ((o = r - 2), (l = 1));
    let c, u;
    this.closed || o > 0 ? (c = s[(o - 1) % r]) : (Hu.subVectors(s[0], s[1]).add(s[0]), (c = Hu));
    const f = s[o % r],
      h = s[(o + 1) % r];
    if (
      (this.closed || o + 2 < r ? (u = s[(o + 2) % r]) : (zu.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), (u = zu)),
      this.curveType === "centripetal" || this.curveType === "chordal")
    ) {
      const d = this.curveType === "chordal" ? 0.5 : 0.25;
      let _ = Math.pow(c.distanceToSquared(f), d),
        x = Math.pow(f.distanceToSquared(h), d),
        g = Math.pow(h.distanceToSquared(u), d);
      (x < 1e-4 && (x = 1),
        _ < 1e-4 && (_ = x),
        g < 1e-4 && (g = x),
        zo.initNonuniformCatmullRom(c.x, f.x, h.x, u.x, _, x, g),
        Ho.initNonuniformCatmullRom(c.y, f.y, h.y, u.y, _, x, g),
        Go.initNonuniformCatmullRom(c.z, f.z, h.z, u.z, _, x, g));
    } else
      this.curveType === "catmullrom" &&
        (zo.initCatmullRom(c.x, f.x, h.x, u.x, this.tension),
        Ho.initCatmullRom(c.y, f.y, h.y, u.y, this.tension),
        Go.initCatmullRom(c.z, f.z, h.z, u.z, this.tension));
    return (i.set(zo.calc(l), Ho.calc(l), Go.calc(l)), i);
  }
  copy(e) {
    (super.copy(e), (this.points = []));
    for (let t = 0, i = e.points.length; t < i; t++) {
      const s = e.points[t];
      this.points.push(s.clone());
    }
    return ((this.closed = e.closed), (this.curveType = e.curveType), (this.tension = e.tension), this);
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let t = 0, i = this.points.length; t < i; t++) {
      const s = this.points[t];
      e.points.push(s.toArray());
    }
    return ((e.closed = this.closed), (e.curveType = this.curveType), (e.tension = this.tension), e);
  }
  fromJSON(e) {
    (super.fromJSON(e), (this.points = []));
    for (let t = 0, i = e.points.length; t < i; t++) {
      const s = e.points[t];
      this.points.push(new q().fromArray(s));
    }
    return ((this.closed = e.closed), (this.curveType = e.curveType), (this.tension = e.tension), this);
  }
}
class Ec extends Tn {
  constructor(e = [new Ke(0, -0.5), new Ke(0.5, 0), new Ke(0, 0.5)], t = 12, i = 0, s = Math.PI * 2) {
    (super(),
      (this.type = "LatheGeometry"),
      (this.parameters = { points: e, segments: t, phiStart: i, phiLength: s }),
      (t = Math.floor(t)),
      (s = st(s, 0, Math.PI * 2)));
    const r = [],
      a = [],
      o = [],
      l = [],
      c = [],
      u = 1 / t,
      f = new q(),
      h = new Ke(),
      d = new q(),
      _ = new q(),
      x = new q();
    let g = 0,
      m = 0;
    for (let E = 0; E <= e.length - 1; E++)
      switch (E) {
        case 0:
          ((g = e[E + 1].x - e[E].x),
            (m = e[E + 1].y - e[E].y),
            (d.x = m * 1),
            (d.y = -g),
            (d.z = m * 0),
            x.copy(d),
            d.normalize(),
            l.push(d.x, d.y, d.z));
          break;
        case e.length - 1:
          (x.normalize(), l.push(x.x, x.y, x.z));
          break;
        default:
          ((g = e[E + 1].x - e[E].x),
            (m = e[E + 1].y - e[E].y),
            (d.x = m * 1),
            (d.y = -g),
            (d.z = m * 0),
            _.copy(d),
            (d.x += x.x),
            (d.y += x.y),
            (d.z += x.z),
            d.normalize(),
            l.push(d.x, d.y, d.z),
            x.copy(_));
      }
    for (let E = 0; E <= t; E++) {
      const w = i + E * u * s,
        y = Math.sin(w),
        C = Math.cos(w);
      for (let b = 0; b <= e.length - 1; b++) {
        ((f.x = e[b].x * y),
          (f.y = e[b].y),
          (f.z = e[b].x * C),
          a.push(f.x, f.y, f.z),
          (h.x = E / t),
          (h.y = b / (e.length - 1)),
          o.push(h.x, h.y));
        const p = l[3 * b + 0] * y,
          S = l[3 * b + 1],
          O = l[3 * b + 0] * C;
        c.push(p, S, O);
      }
    }
    for (let E = 0; E < t; E++)
      for (let w = 0; w < e.length - 1; w++) {
        const y = w + E * e.length,
          C = y,
          b = y + e.length,
          p = y + e.length + 1,
          S = y + 1;
        (r.push(C, b, S), r.push(p, S, b));
      }
    (this.setIndex(r),
      this.setAttribute("position", new Ot(a, 3)),
      this.setAttribute("uv", new Ot(o, 2)),
      this.setAttribute("normal", new Ot(c, 3)));
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  static fromJSON(e) {
    return new Ec(e.points, e.segments, e.phiStart, e.phiLength);
  }
}
class ja extends Tn {
  constructor(e = 1, t = 1, i = 1, s = 1) {
    (super(),
      (this.type = "PlaneGeometry"),
      (this.parameters = { width: e, height: t, widthSegments: i, heightSegments: s }));
    const r = e / 2,
      a = t / 2,
      o = Math.floor(i),
      l = Math.floor(s),
      c = o + 1,
      u = l + 1,
      f = e / o,
      h = t / l,
      d = [],
      _ = [],
      x = [],
      g = [];
    for (let m = 0; m < u; m++) {
      const E = m * h - a;
      for (let w = 0; w < c; w++) {
        const y = w * f - r;
        (_.push(y, -E, 0), x.push(0, 0, 1), g.push(w / o), g.push(1 - m / l));
      }
    }
    for (let m = 0; m < l; m++)
      for (let E = 0; E < o; E++) {
        const w = E + c * m,
          y = E + c * (m + 1),
          C = E + 1 + c * (m + 1),
          b = E + 1 + c * m;
        (d.push(w, y, b), d.push(y, C, b));
      }
    (this.setIndex(d),
      this.setAttribute("position", new Ot(_, 3)),
      this.setAttribute("normal", new Ot(x, 3)),
      this.setAttribute("uv", new Ot(g, 2)));
  }
  copy(e) {
    return (super.copy(e), (this.parameters = Object.assign({}, e.parameters)), this);
  }
  static fromJSON(e) {
    return new ja(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
function ks(n) {
  const e = {};
  for (const t in n) {
    e[t] = {};
    for (const i in n[t]) {
      const s = n[t][i];
      if (Gu(s))
        s.isRenderTargetTexture
          ? (Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),
            (e[t][i] = null))
          : (e[t][i] = s.clone());
      else if (Array.isArray(s))
        if (Gu(s[0])) {
          const r = [];
          for (let a = 0, o = s.length; a < o; a++) r[a] = s[a].clone();
          e[t][i] = r;
        } else e[t][i] = s.slice();
      else e[t][i] = s;
    }
  }
  return e;
}
function rn(n) {
  const e = {};
  for (let t = 0; t < n.length; t++) {
    const i = ks(n[t]);
    for (const s in i) e[s] = i[s];
  }
  return e;
}
function Gu(n) {
  return (
    n &&
    (n.isColor ||
      n.isMatrix3 ||
      n.isMatrix4 ||
      n.isVector2 ||
      n.isVector3 ||
      n.isVector4 ||
      n.isTexture ||
      n.isQuaternion)
  );
}
function z_(n) {
  const e = [];
  for (let t = 0; t < n.length; t++) e.push(n[t].clone());
  return e;
}
function md(n) {
  const e = n.getRenderTarget();
  return e === null ? n.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : ft.workingColorSpace;
}
const H_ = { clone: ks, merge: rn };
var G_ = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
  k_ = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class fs extends Ir {
  constructor(e) {
    (super(),
      (this.isShaderMaterial = !0),
      (this.type = "ShaderMaterial"),
      (this.defines = {}),
      (this.uniforms = {}),
      (this.uniformsGroups = []),
      (this.vertexShader = G_),
      (this.fragmentShader = k_),
      (this.linewidth = 1),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.fog = !1),
      (this.lights = !1),
      (this.clipping = !1),
      (this.forceSinglePass = !0),
      (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
      (this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }),
      (this.index0AttributeName = void 0),
      (this.uniformsNeedUpdate = !1),
      (this.glslVersion = null),
      e !== void 0 && this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.fragmentShader = e.fragmentShader),
      (this.vertexShader = e.vertexShader),
      (this.uniforms = ks(e.uniforms)),
      (this.uniformsGroups = z_(e.uniformsGroups)),
      (this.defines = Object.assign({}, e.defines)),
      (this.wireframe = e.wireframe),
      (this.wireframeLinewidth = e.wireframeLinewidth),
      (this.fog = e.fog),
      (this.lights = e.lights),
      (this.clipping = e.clipping),
      (this.extensions = Object.assign({}, e.extensions)),
      (this.glslVersion = e.glslVersion),
      (this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues)),
      (this.index0AttributeName = e.index0AttributeName),
      (this.uniformsNeedUpdate = e.uniformsNeedUpdate),
      this
    );
  }
  toJSON(e) {
    const t = super.toJSON(e);
    ((t.glslVersion = this.glslVersion), (t.uniforms = {}));
    for (const s in this.uniforms) {
      const a = this.uniforms[s].value;
      a && a.isTexture
        ? (t.uniforms[s] = { type: "t", value: a.toJSON(e).uuid })
        : a && a.isColor
          ? (t.uniforms[s] = { type: "c", value: a.getHex() })
          : a && a.isVector2
            ? (t.uniforms[s] = { type: "v2", value: a.toArray() })
            : a && a.isVector3
              ? (t.uniforms[s] = { type: "v3", value: a.toArray() })
              : a && a.isVector4
                ? (t.uniforms[s] = { type: "v4", value: a.toArray() })
                : a && a.isMatrix3
                  ? (t.uniforms[s] = { type: "m3", value: a.toArray() })
                  : a && a.isMatrix4
                    ? (t.uniforms[s] = { type: "m4", value: a.toArray() })
                    : (t.uniforms[s] = { value: a });
    }
    (Object.keys(this.defines).length > 0 && (t.defines = this.defines),
      (t.vertexShader = this.vertexShader),
      (t.fragmentShader = this.fragmentShader),
      (t.lights = this.lights),
      (t.clipping = this.clipping));
    const i = {};
    for (const s in this.extensions) this.extensions[s] === !0 && (i[s] = !0);
    return (Object.keys(i).length > 0 && (t.extensions = i), t);
  }
  fromJSON(e, t) {
    if ((super.fromJSON(e, t), e.uniforms !== void 0))
      for (const i in e.uniforms) {
        const s = e.uniforms[i];
        switch (((this.uniforms[i] = {}), s.type)) {
          case "t":
            this.uniforms[i].value = t[s.value] || null;
            break;
          case "c":
            this.uniforms[i].value = new at().setHex(s.value);
            break;
          case "v2":
            this.uniforms[i].value = new Ke().fromArray(s.value);
            break;
          case "v3":
            this.uniforms[i].value = new q().fromArray(s.value);
            break;
          case "v4":
            this.uniforms[i].value = new Lt().fromArray(s.value);
            break;
          case "m3":
            this.uniforms[i].value = new tt().fromArray(s.value);
            break;
          case "m4":
            this.uniforms[i].value = new Rt().fromArray(s.value);
            break;
          default:
            this.uniforms[i].value = s.value;
        }
      }
    if (
      (e.defines !== void 0 && (this.defines = e.defines),
      e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader),
      e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader),
      e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion),
      e.extensions !== void 0)
    )
      for (const i in e.extensions) this.extensions[i] = e.extensions[i];
    return (
      e.lights !== void 0 && (this.lights = e.lights),
      e.clipping !== void 0 && (this.clipping = e.clipping),
      this
    );
  }
}
class V_ extends fs {
  constructor(e) {
    (super(e), (this.isRawShaderMaterial = !0), (this.type = "RawShaderMaterial"));
  }
}
class W_ extends Ir {
  constructor(e) {
    (super(),
      (this.isMeshStandardMaterial = !0),
      (this.type = "MeshStandardMaterial"),
      (this.defines = { STANDARD: "" }),
      (this.color = new at(16777215)),
      (this.roughness = 1),
      (this.metalness = 0),
      (this.map = null),
      (this.lightMap = null),
      (this.lightMapIntensity = 1),
      (this.aoMap = null),
      (this.aoMapIntensity = 1),
      (this.emissive = new at(0)),
      (this.emissiveIntensity = 1),
      (this.emissiveMap = null),
      (this.bumpMap = null),
      (this.bumpScale = 1),
      (this.normalMap = null),
      (this.normalMapType = kl),
      (this.normalScale = new Ke(1, 1)),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      (this.roughnessMap = null),
      (this.metalnessMap = null),
      (this.alphaMap = null),
      (this.envMap = null),
      (this.envMapRotation = new Xi()),
      (this.envMapIntensity = 1),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.wireframeLinecap = "round"),
      (this.wireframeLinejoin = "round"),
      (this.flatShading = !1),
      (this.fog = !0),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.defines = { STANDARD: "" }),
      this.color.copy(e.color),
      (this.roughness = e.roughness),
      (this.metalness = e.metalness),
      (this.map = e.map),
      (this.lightMap = e.lightMap),
      (this.lightMapIntensity = e.lightMapIntensity),
      (this.aoMap = e.aoMap),
      (this.aoMapIntensity = e.aoMapIntensity),
      this.emissive.copy(e.emissive),
      (this.emissiveMap = e.emissiveMap),
      (this.emissiveIntensity = e.emissiveIntensity),
      (this.bumpMap = e.bumpMap),
      (this.bumpScale = e.bumpScale),
      (this.normalMap = e.normalMap),
      (this.normalMapType = e.normalMapType),
      this.normalScale.copy(e.normalScale),
      (this.displacementMap = e.displacementMap),
      (this.displacementScale = e.displacementScale),
      (this.displacementBias = e.displacementBias),
      (this.roughnessMap = e.roughnessMap),
      (this.metalnessMap = e.metalnessMap),
      (this.alphaMap = e.alphaMap),
      (this.envMap = e.envMap),
      this.envMapRotation.copy(e.envMapRotation),
      (this.envMapIntensity = e.envMapIntensity),
      (this.wireframe = e.wireframe),
      (this.wireframeLinewidth = e.wireframeLinewidth),
      (this.wireframeLinecap = e.wireframeLinecap),
      (this.wireframeLinejoin = e.wireframeLinejoin),
      (this.flatShading = e.flatShading),
      (this.fog = e.fog),
      this
    );
  }
}
class X_ extends W_ {
  constructor(e) {
    (super(),
      (this.isMeshPhysicalMaterial = !0),
      (this.defines = { STANDARD: "", PHYSICAL: "" }),
      (this.type = "MeshPhysicalMaterial"),
      (this.anisotropyRotation = 0),
      (this.anisotropyMap = null),
      (this.clearcoatMap = null),
      (this.clearcoatRoughness = 0),
      (this.clearcoatRoughnessMap = null),
      (this.clearcoatNormalScale = new Ke(1, 1)),
      (this.clearcoatNormalMap = null),
      (this.diffuseRoughnessMap = null),
      (this.ior = 1.5),
      Object.defineProperty(this, "reflectivity", {
        get: function () {
          return st((2.5 * (this.ior - 1)) / (this.ior + 1), 0, 1);
        },
        set: function (t) {
          this.ior = (1 + 0.4 * t) / (1 - 0.4 * t);
        },
      }),
      (this.iridescenceMap = null),
      (this.iridescenceIOR = 1.3),
      (this.iridescenceThicknessMinimum = 100),
      (this.iridescenceThicknessMaximum = 400),
      (this.iridescenceThicknessMap = null),
      (this.sheenColor = new at(0)),
      (this.sheenColorMap = null),
      (this.sheenRoughness = 1),
      (this.sheenRoughnessMap = null),
      (this.transmissionMap = null),
      (this.thickness = 0),
      (this.thicknessMap = null),
      (this.attenuationDistance = 1 / 0),
      (this.attenuationColor = new at(1, 1, 1)),
      (this.specularIntensity = 1),
      (this.specularIntensityMap = null),
      (this.specularColor = new at(1, 1, 1)),
      (this.specularColorMap = null),
      (this._anisotropy = 0),
      (this._clearcoat = 0),
      (this._diffuseRoughness = 0),
      (this._dispersion = 0),
      (this._iridescence = 0),
      (this._retroreflectivity = 0),
      (this._sheen = 0),
      (this._transmission = 0),
      this.setValues(e));
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(e) {
    (this._anisotropy > 0 != e > 0 && this.version++, (this._anisotropy = e));
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(e) {
    (this._clearcoat > 0 != e > 0 && this.version++, (this._clearcoat = e));
  }
  get diffuseRoughness() {
    return this._diffuseRoughness;
  }
  set diffuseRoughness(e) {
    (this._diffuseRoughness > 0 != e > 0 && this.version++, (this._diffuseRoughness = e));
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(e) {
    (this._iridescence > 0 != e > 0 && this.version++, (this._iridescence = e));
  }
  get dispersion() {
    return this._dispersion;
  }
  set dispersion(e) {
    (this._dispersion > 0 != e > 0 && this.version++, (this._dispersion = e));
  }
  get retroreflectivity() {
    return this._retroreflectivity;
  }
  set retroreflectivity(e) {
    (this._retroreflectivity > 0 != e > 0 && this.version++, (this._retroreflectivity = e));
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(e) {
    (this._sheen > 0 != e > 0 && this.version++, (this._sheen = e));
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(e) {
    (this._transmission > 0 != e > 0 && this.version++, (this._transmission = e));
  }
  get iridescenceThicknessRange() {
    return (
      Fs(
        'MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".',
      ),
      [this.iridescenceThicknessMinimum, this.iridescenceThicknessMaximum]
    );
  }
  set iridescenceThicknessRange(e) {
    (Fs(
      'MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".',
    ),
      (this.iridescenceThicknessMinimum = e[0]),
      (this.iridescenceThicknessMaximum = e[1]));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.defines = { STANDARD: "", PHYSICAL: "" }),
      (this.anisotropy = e.anisotropy),
      (this.anisotropyRotation = e.anisotropyRotation),
      (this.anisotropyMap = e.anisotropyMap),
      (this.clearcoat = e.clearcoat),
      (this.clearcoatMap = e.clearcoatMap),
      (this.clearcoatRoughness = e.clearcoatRoughness),
      (this.clearcoatRoughnessMap = e.clearcoatRoughnessMap),
      (this.clearcoatNormalMap = e.clearcoatNormalMap),
      this.clearcoatNormalScale.copy(e.clearcoatNormalScale),
      (this.diffuseRoughness = e.diffuseRoughness),
      (this.diffuseRoughnessMap = e.diffuseRoughnessMap),
      (this.dispersion = e.dispersion),
      (this.ior = e.ior),
      (this.iridescence = e.iridescence),
      (this.iridescenceMap = e.iridescenceMap),
      (this.iridescenceIOR = e.iridescenceIOR),
      (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum),
      (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum),
      (this.iridescenceThicknessMap = e.iridescenceThicknessMap),
      (this.retroreflectivity = e.retroreflectivity),
      (this.sheen = e.sheen),
      this.sheenColor.copy(e.sheenColor),
      (this.sheenColorMap = e.sheenColorMap),
      (this.sheenRoughness = e.sheenRoughness),
      (this.sheenRoughnessMap = e.sheenRoughnessMap),
      (this.transmission = e.transmission),
      (this.transmissionMap = e.transmissionMap),
      (this.thickness = e.thickness),
      (this.thicknessMap = e.thicknessMap),
      (this.attenuationDistance = e.attenuationDistance),
      this.attenuationColor.copy(e.attenuationColor),
      (this.specularIntensity = e.specularIntensity),
      (this.specularIntensityMap = e.specularIntensityMap),
      this.specularColor.copy(e.specularColor),
      (this.specularColorMap = e.specularColorMap),
      this
    );
  }
}
class q_ extends Ir {
  constructor(e) {
    (super(),
      (this.isMeshDepthMaterial = !0),
      (this.type = "MeshDepthMaterial"),
      (this.depthPacking = zg),
      (this.map = null),
      (this.alphaMap = null),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.depthPacking = e.depthPacking),
      (this.map = e.map),
      (this.alphaMap = e.alphaMap),
      (this.displacementMap = e.displacementMap),
      (this.displacementScale = e.displacementScale),
      (this.displacementBias = e.displacementBias),
      (this.wireframe = e.wireframe),
      (this.wireframeLinewidth = e.wireframeLinewidth),
      this
    );
  }
}
class Y_ extends Ir {
  constructor(e) {
    (super(),
      (this.isMeshDistanceMaterial = !0),
      (this.type = "MeshDistanceMaterial"),
      (this.map = null),
      (this.alphaMap = null),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      this.setValues(e));
  }
  copy(e) {
    return (
      super.copy(e),
      (this.map = e.map),
      (this.alphaMap = e.alphaMap),
      (this.displacementMap = e.displacementMap),
      (this.displacementScale = e.displacementScale),
      (this.displacementBias = e.displacementBias),
      this
    );
  }
}
class gd extends qt {
  static registerNode(e) {
    this.prototype._lightNode = e;
  }
  constructor(e, t = 1) {
    (super(), (this.isLight = !0), (this.type = "Light"), (this.color = new at(e)), (this.intensity = t));
  }
  copy(e, t) {
    return (super.copy(e, t), this.color.copy(e.color), (this.intensity = e.intensity), this);
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return ((t.object.color = this.color.getHex()), (t.object.intensity = this.intensity), t);
  }
}
class $_ extends gd {
  constructor(e, t, i) {
    (super(e, i),
      (this.isHemisphereLight = !0),
      (this.type = "HemisphereLight"),
      this.position.copy(qt.DEFAULT_UP),
      this.updateMatrix(),
      (this.groundColor = new at(t)));
  }
  copy(e, t) {
    return (super.copy(e, t), this.groundColor.copy(e.groundColor), this);
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return ((t.object.groundColor = this.groundColor.getHex()), t);
  }
}
const ko = new Rt(),
  ku = new q(),
  Vu = new q();
class K_ {
  constructor(e) {
    ((this.camera = e),
      (this.intensity = 1),
      (this.bias = 0),
      (this.biasNode = null),
      (this.normalBias = 0),
      (this.radius = 1),
      (this.blurSamples = 8),
      (this.mapSize = new Ke(512, 512)),
      (this.mapType = gn),
      (this.map = null),
      (this.mapPass = null),
      (this.matrix = new Rt()),
      (this.autoUpdate = !0),
      (this.needsUpdate = !1),
      (this._frustum = new Pr()),
      (this._frameExtents = new Ke(1, 1)),
      (this._viewportCount = 1),
      (this._viewports = [new Lt(0, 0, 1, 1)]));
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getCamera() {
    return this.camera;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e) {
    const t = this.camera;
    (ku.setFromMatrixPosition(e.matrixWorld),
      t.position.copy(ku),
      Vu.setFromMatrixPosition(e.target.matrixWorld),
      t.lookAt(Vu),
      t.updateMatrixWorld(),
      this._updateMatrix(t, this.matrix, this._frustum));
  }
  _updateMatrix(e, t, i, s) {
    (ko.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
      i.setFromProjectionMatrix(ko, e.coordinateSystem, e.reversedDepth));
    const r = this._frameExtents,
      a = s ? s.z / r.x : 1,
      o = s ? s.w / r.y : 1,
      l = s ? s.x / r.x : 0,
      c = s ? s.y / r.y : 0;
    (e.coordinateSystem === Rr || e.reversedDepth
      ? t.set(0.5 * a, 0, 0, 0.5 * a + l, 0, 0.5 * o, 0, 0.5 * o + c, 0, 0, 1, 0, 0, 0, 0, 1)
      : t.set(0.5 * a, 0, 0, 0.5 * a + l, 0, 0.5 * o, 0, 0.5 * o + c, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
      t.multiply(ko));
  }
  getViewport(e) {
    return this._viewports[e];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    (this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose());
  }
  copy(e) {
    return (
      (this.camera = e.camera.clone()),
      (this.intensity = e.intensity),
      (this.bias = e.bias),
      (this.radius = e.radius),
      (this.autoUpdate = e.autoUpdate),
      (this.needsUpdate = e.needsUpdate),
      (this.normalBias = e.normalBias),
      (this.blurSamples = e.blurSamples),
      this.mapSize.copy(e.mapSize),
      (this.mapType = e.mapType),
      (this.biasNode = e.biasNode),
      this
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const e = {};
    return (
      (e.intensity = this.intensity),
      (e.bias = this.bias),
      (e.normalBias = this.normalBias),
      (e.radius = this.radius),
      (e.blurSamples = this.blurSamples),
      (e.mapSize = this.mapSize.toArray()),
      (e.mapType = this.mapType),
      (e.camera = this.camera.toJSON(!1).object),
      delete e.camera.matrix,
      e
    );
  }
}
const la = new q(),
  ca = new Wi(),
  kn = new q();
class _d extends qt {
  constructor() {
    (super(),
      (this.isCamera = !0),
      (this.type = "Camera"),
      (this.matrixWorldInverse = new Rt()),
      (this.projectionMatrix = new Rt()),
      (this.projectionMatrixInverse = new Rt()),
      (this.coordinateSystem = Fn),
      (this._reversedDepth = !1));
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return (
      super.copy(e, t),
      this.matrixWorldInverse.copy(e.matrixWorldInverse),
      this.projectionMatrix.copy(e.projectionMatrix),
      this.projectionMatrixInverse.copy(e.projectionMatrixInverse),
      (this.coordinateSystem = e.coordinateSystem),
      this
    );
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    (super.updateMatrixWorld(e),
      this.matrixWorld.decompose(la, ca, kn),
      kn.x === 1 && kn.y === 1 && kn.z === 1
        ? this.matrixWorldInverse.copy(this.matrixWorld).invert()
        : this.matrixWorldInverse.compose(la, ca, kn.set(1, 1, 1)).invert());
  }
  updateWorldMatrix(e, t, i = !1) {
    (super.updateWorldMatrix(e, t, i),
      this.matrixWorld.decompose(la, ca, kn),
      kn.x === 1 && kn.y === 1 && kn.z === 1
        ? this.matrixWorldInverse.copy(this.matrixWorld).invert()
        : this.matrixWorldInverse.compose(la, ca, kn.set(1, 1, 1)).invert());
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Di = new q(),
  Wu = new Ke(),
  Xu = new Ke();
class Nn extends _d {
  constructor(e = 50, t = 1, i = 0.1, s = 2e3) {
    (super(),
      (this.isPerspectiveCamera = !0),
      (this.type = "PerspectiveCamera"),
      (this.fov = e),
      (this.zoom = 1),
      (this.near = i),
      (this.far = s),
      (this.focus = 10),
      (this.aspect = t),
      (this.view = null),
      (this.filmGauge = 35),
      (this.filmOffset = 0),
      this.updateProjectionMatrix());
  }
  copy(e, t) {
    return (
      super.copy(e, t),
      (this.fov = e.fov),
      (this.zoom = e.zoom),
      (this.near = e.near),
      (this.far = e.far),
      (this.focus = e.focus),
      (this.aspect = e.aspect),
      (this.view = e.view === null ? null : Object.assign({}, e.view)),
      (this.filmGauge = e.filmGauge),
      (this.filmOffset = e.filmOffset),
      this
    );
  }
  setFocalLength(e) {
    const t = (0.5 * this.getFilmHeight()) / e;
    ((this.fov = Cr * 2 * Math.atan(t)), this.updateProjectionMatrix());
  }
  getFocalLength() {
    const e = Math.tan(gr * 0.5 * this.fov);
    return (0.5 * this.getFilmHeight()) / e;
  }
  getEffectiveFOV() {
    return Cr * 2 * Math.atan(Math.tan(gr * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, i) {
    (Di.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
      t.set(Di.x, Di.y).multiplyScalar(-e / Di.z),
      Di.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
      i.set(Di.x, Di.y).multiplyScalar(-e / Di.z));
  }
  getViewSize(e, t) {
    return (this.getViewBounds(e, Wu, Xu), t.subVectors(Xu, Wu));
  }
  setViewOffset(e, t, i, s, r, a) {
    ((this.aspect = e / t),
      this.view === null &&
        (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
      (this.view.enabled = !0),
      (this.view.fullWidth = e),
      (this.view.fullHeight = t),
      (this.view.offsetX = i),
      (this.view.offsetY = s),
      (this.view.width = r),
      (this.view.height = a),
      this.updateProjectionMatrix());
  }
  clearViewOffset() {
    (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
  }
  updateProjectionMatrix() {
    const e = this.near;
    let t = (e * Math.tan(gr * 0.5 * this.fov)) / this.zoom,
      i = 2 * t,
      s = this.aspect * i,
      r = -0.5 * s;
    const a = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = a.fullWidth,
        c = a.fullHeight;
      ((r += (a.offsetX * s) / l), (t -= (a.offsetY * i) / c), (s *= a.width / l), (i *= a.height / c));
    }
    const o = this.filmOffset;
    (o !== 0 && (r += (e * o) / this.getFilmWidth()),
      this.projectionMatrix.makePerspective(r, r + s, t, t - i, e, this.far, this.coordinateSystem, this.reversedDepth),
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return (
      (t.object.fov = this.fov),
      (t.object.zoom = this.zoom),
      (t.object.near = this.near),
      (t.object.far = this.far),
      (t.object.focus = this.focus),
      (t.object.aspect = this.aspect),
      this.view !== null && (t.object.view = Object.assign({}, this.view)),
      (t.object.filmGauge = this.filmGauge),
      (t.object.filmOffset = this.filmOffset),
      t
    );
  }
}
class vd extends _d {
  constructor(e = -1, t = 1, i = 1, s = -1, r = 0.1, a = 2e3) {
    (super(),
      (this.isOrthographicCamera = !0),
      (this.type = "OrthographicCamera"),
      (this.zoom = 1),
      (this.view = null),
      (this.left = e),
      (this.right = t),
      (this.top = i),
      (this.bottom = s),
      (this.near = r),
      (this.far = a),
      this.updateProjectionMatrix());
  }
  copy(e, t) {
    return (
      super.copy(e, t),
      (this.left = e.left),
      (this.right = e.right),
      (this.top = e.top),
      (this.bottom = e.bottom),
      (this.near = e.near),
      (this.far = e.far),
      (this.zoom = e.zoom),
      (this.view = e.view === null ? null : Object.assign({}, e.view)),
      this
    );
  }
  setViewOffset(e, t, i, s, r, a) {
    (this.view === null &&
      (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
      (this.view.enabled = !0),
      (this.view.fullWidth = e),
      (this.view.fullHeight = t),
      (this.view.offsetX = i),
      (this.view.offsetY = s),
      (this.view.width = r),
      (this.view.height = a),
      this.updateProjectionMatrix());
  }
  clearViewOffset() {
    (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
  }
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom),
      t = (this.top - this.bottom) / (2 * this.zoom),
      i = (this.right + this.left) / 2,
      s = (this.top + this.bottom) / 2;
    let r = i - e,
      a = i + e,
      o = s + t,
      l = s - t;
    if (this.view !== null && this.view.enabled) {
      const c = (this.right - this.left) / this.view.fullWidth / this.zoom,
        u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      ((r += c * this.view.offsetX),
        (a = r + c * this.view.width),
        (o -= u * this.view.offsetY),
        (l = o - u * this.view.height));
    }
    (this.projectionMatrix.makeOrthographic(r, a, o, l, this.near, this.far, this.coordinateSystem, this.reversedDepth),
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return (
      (t.object.zoom = this.zoom),
      (t.object.left = this.left),
      (t.object.right = this.right),
      (t.object.top = this.top),
      (t.object.bottom = this.bottom),
      (t.object.near = this.near),
      (t.object.far = this.far),
      this.view !== null && (t.object.view = Object.assign({}, this.view)),
      t
    );
  }
}
class Z_ extends K_ {
  constructor() {
    (super(new vd(-5, 5, 5, -5, 0.5, 500)), (this.isDirectionalLightShadow = !0));
  }
}
class qu extends gd {
  constructor(e, t) {
    (super(e, t),
      (this.isDirectionalLight = !0),
      (this.type = "DirectionalLight"),
      this.position.copy(qt.DEFAULT_UP),
      this.updateMatrix(),
      (this.target = new qt()),
      (this.shadow = new Z_()));
  }
  dispose() {
    (super.dispose(), this.shadow.dispose());
  }
  copy(e) {
    return (super.copy(e), (this.target = e.target.clone()), (this.shadow = e.shadow.clone()), this);
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return ((t.object.shadow = this.shadow.toJSON()), (t.object.target = this.target.uuid), t);
  }
}
const As = -90,
  ws = 1;
class Vl extends qt {
  constructor(e, t, i) {
    (super(),
      (this.type = "CubeCamera"),
      (this.renderTarget = i),
      (this.coordinateSystem = null),
      (this.activeMipmapLevel = 0));
    const s = new Nn(As, ws, e, t);
    ((s.layers = this.layers), this.add(s));
    const r = new Nn(As, ws, e, t);
    ((r.layers = this.layers), this.add(r));
    const a = new Nn(As, ws, e, t);
    ((a.layers = this.layers), this.add(a));
    const o = new Nn(As, ws, e, t);
    ((o.layers = this.layers), this.add(o));
    const l = new Nn(As, ws, e, t);
    ((l.layers = this.layers), this.add(l));
    const c = new Nn(As, ws, e, t);
    ((c.layers = this.layers), this.add(c));
  }
  updateCoordinateSystem() {
    const e = this.coordinateSystem,
      t = this.children.concat(),
      [i, s, r, a, o, l] = t;
    for (const c of t) this.remove(c);
    if (e === Fn)
      (i.up.set(0, 1, 0),
        i.lookAt(1, 0, 0),
        s.up.set(0, 1, 0),
        s.lookAt(-1, 0, 0),
        r.up.set(0, 0, -1),
        r.lookAt(0, 1, 0),
        a.up.set(0, 0, 1),
        a.lookAt(0, -1, 0),
        o.up.set(0, 1, 0),
        o.lookAt(0, 0, 1),
        l.up.set(0, 1, 0),
        l.lookAt(0, 0, -1));
    else if (e === Rr)
      (i.up.set(0, -1, 0),
        i.lookAt(-1, 0, 0),
        s.up.set(0, -1, 0),
        s.lookAt(1, 0, 0),
        r.up.set(0, 0, 1),
        r.lookAt(0, 1, 0),
        a.up.set(0, 0, -1),
        a.lookAt(0, -1, 0),
        o.up.set(0, -1, 0),
        o.lookAt(0, 0, 1),
        l.up.set(0, -1, 0),
        l.lookAt(0, 0, -1));
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const c of t) (this.add(c), c.updateMatrixWorld());
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: i, activeMipmapLevel: s } = this;
    this.coordinateSystem !== e.coordinateSystem &&
      ((this.coordinateSystem = e.coordinateSystem), this.updateCoordinateSystem());
    const [r, a, o, l, c, u] = this.children,
      f = e.getRenderTarget(),
      h = e.getActiveCubeFace(),
      d = e.getActiveMipmapLevel(),
      _ = e.xr.enabled;
    e.xr.enabled = !1;
    const x = i.texture.mipmapsAutoUpdate;
    i.texture.mipmapsAutoUpdate = !1;
    let g = !1;
    (e.isWebGLRenderer === !0 ? (g = e.state.buffers.depth.getReversed()) : (g = e.reversedDepthBuffer),
      e.setRenderTarget(i, 0, s),
      g && e.autoClear === !1 && e.clearDepth(),
      e.render(t, r),
      e.setRenderTarget(i, 1, s),
      g && e.autoClear === !1 && e.clearDepth(),
      e.render(t, a),
      e.setRenderTarget(i, 2, s),
      g && e.autoClear === !1 && e.clearDepth(),
      e.render(t, o),
      e.setRenderTarget(i, 3, s),
      g && e.autoClear === !1 && e.clearDepth(),
      e.render(t, l),
      e.setRenderTarget(i, 4, s),
      g && e.autoClear === !1 && e.clearDepth(),
      e.render(t, c),
      (i.texture.mipmapsAutoUpdate = x),
      e.setRenderTarget(i, 5, s),
      g && e.autoClear === !1 && e.clearDepth(),
      e.render(t, u),
      e.setRenderTarget(f, h, d),
      (e.xr.enabled = _),
      (i.texture.needsPMREMUpdate = !0));
  }
}
class J_ extends Nn {
  constructor(e = []) {
    (super(),
      (this.isArrayCamera = !0),
      (this.isMultiViewCamera = !1),
      (this.cameras = e),
      (this.perCameraFrustumCulled = !1));
  }
}
class Q_ {
  constructor(e = !0) {
    ((this.autoStart = e),
      (this.startTime = 0),
      (this.oldTime = 0),
      (this.elapsedTime = 0),
      (this.running = !1),
      Ze("Clock: This module has been deprecated. Please use THREE.Timer instead."));
  }
  start() {
    ((this.startTime = performance.now()),
      (this.oldTime = this.startTime),
      (this.elapsedTime = 0),
      (this.running = !0));
  }
  stop() {
    (this.getElapsedTime(), (this.running = !1), (this.autoStart = !1));
  }
  getElapsedTime() {
    return (this.getDelta(), this.elapsedTime);
  }
  getDelta() {
    let e = 0;
    if (this.autoStart && !this.running) return (this.start(), 0);
    if (this.running) {
      const t = performance.now();
      ((e = (t - this.oldTime) / 1e3), (this.oldTime = t), (this.elapsedTime += e));
    }
    return e;
  }
}
class Yu {
  constructor(e = 1, t = 0, i = 0) {
    ((this.radius = e), (this.phi = t), (this.theta = i));
  }
  set(e, t, i) {
    return ((this.radius = e), (this.phi = t), (this.theta = i), this);
  }
  copy(e) {
    return ((this.radius = e.radius), (this.phi = e.phi), (this.theta = e.theta), this);
  }
  makeSafe() {
    return ((this.phi = st(this.phi, 1e-6, Math.PI - 1e-6)), this);
  }
  setFromVector3(e) {
    return this.setFromCartesianCoords(e.x, e.y, e.z);
  }
  setFromCartesianCoords(e, t, i) {
    return (
      (this.radius = Math.sqrt(e * e + t * t + i * i)),
      this.radius === 0
        ? ((this.theta = 0), (this.phi = 0))
        : ((this.theta = Math.atan2(e, i)), (this.phi = Math.acos(st(t / this.radius, -1, 1)))),
      this
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class j_ extends Yi {
  constructor(e, t = null) {
    (super(),
      (this.object = e),
      (this.domElement = t),
      (this.enabled = !0),
      (this.state = -1),
      (this.keys = {}),
      (this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }),
      (this.touches = { ONE: null, TWO: null }));
  }
  connect(e) {
    (this.domElement !== null && this.disconnect(), (this.domElement = e));
  }
  disconnect() {}
  dispose() {}
  update() {}
}
function $u(n, e, t, i) {
  const s = e0(i);
  switch (t) {
    case Kf:
      return n * e;
    case Jf:
      return ((n * e) / s.components) * s.byteLength;
    case mc:
      return ((n * e) / s.components) * s.byteLength;
    case hs:
      return ((n * e * 2) / s.components) * s.byteLength;
    case gc:
      return ((n * e * 2) / s.components) * s.byteLength;
    case Zf:
      return ((n * e * 3) / s.components) * s.byteLength;
    case Jn:
      return ((n * e * 4) / s.components) * s.byteLength;
    case _c:
      return ((n * e * 4) / s.components) * s.byteLength;
    case Ma:
    case Sa:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case ya:
    case Ea:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case dl:
    case ml:
      return (Math.max(n, 16) * Math.max(e, 8)) / 4;
    case fl:
    case pl:
      return (Math.max(n, 8) * Math.max(e, 8)) / 2;
    case gl:
    case _l:
    case xl:
    case Ml:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case vl:
    case Na:
    case Sl:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case yl:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case El:
      return Math.floor((n + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case bl:
      return Math.floor((n + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Tl:
      return Math.floor((n + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Al:
      return Math.floor((n + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case wl:
      return Math.floor((n + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Rl:
      return Math.floor((n + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case Cl:
      return Math.floor((n + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case Pl:
      return Math.floor((n + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case Ll:
      return Math.floor((n + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case Dl:
      return Math.floor((n + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Il:
      return Math.floor((n + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Nl:
      return Math.floor((n + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Ul:
      return Math.floor((n + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case Fl:
    case Ol:
    case Bl:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 16;
    case zl:
    case Hl:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 8;
    case Ua:
    case Gl:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function e0(n) {
  switch (n) {
    case gn:
    case Xf:
      return { byteLength: 1, components: 1 };
    case wr:
    case qf:
    case ai:
      return { byteLength: 2, components: 1 };
    case dc:
    case pc:
      return { byteLength: 2, components: 4 };
    case ri:
    case fc:
    case Zn:
      return { byteLength: 4, components: 1 };
    case Yf:
    case $f:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`);
}
typeof __THREE_DEVTOOLS__ < "u" &&
  __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: uc } }));
typeof window < "u" &&
  (window.__THREE__ ? Ze("WARNING: Multiple instances of Three.js being imported.") : (window.__THREE__ = uc));
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */ function xd() {
  let n = null,
    e = !1,
    t = null,
    i = null;
  function s(r, a) {
    ((i = n.requestAnimationFrame(s)), t(r, a));
  }
  return {
    start: function () {
      e !== !0 && t !== null && n !== null && ((i = n.requestAnimationFrame(s)), (e = !0));
    },
    stop: function () {
      (n !== null && n.cancelAnimationFrame(i), (e = !1));
    },
    setAnimationLoop: function (r) {
      t = r;
    },
    setContext: function (r) {
      n = r;
    },
  };
}
function t0(n) {
  const e = new WeakMap();
  function t(o, l) {
    const c = o.array,
      u = o.usage,
      f = c.byteLength,
      h = n.createBuffer();
    (n.bindBuffer(l, h), n.bufferData(l, c, u), o.onUploadCallback());
    let d;
    if (c instanceof Float32Array) d = n.FLOAT;
    else if (typeof Float16Array < "u" && c instanceof Float16Array) d = n.HALF_FLOAT;
    else if (c instanceof Uint16Array) o.isFloat16BufferAttribute ? (d = n.HALF_FLOAT) : (d = n.UNSIGNED_SHORT);
    else if (c instanceof Int16Array) d = n.SHORT;
    else if (c instanceof Uint32Array) d = n.UNSIGNED_INT;
    else if (c instanceof Int32Array) d = n.INT;
    else if (c instanceof Int8Array) d = n.BYTE;
    else if (c instanceof Uint8Array) d = n.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) d = n.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return { buffer: h, type: d, bytesPerElement: c.BYTES_PER_ELEMENT, version: o.version, size: f };
  }
  function i(o, l, c) {
    const u = l.array,
      f = l.updateRanges;
    if ((n.bindBuffer(c, o), f.length === 0)) n.bufferSubData(c, 0, u);
    else {
      f.sort((d, _) => d.start - _.start);
      let h = 0;
      for (let d = 1; d < f.length; d++) {
        const _ = f[h],
          x = f[d];
        x.start <= _.start + _.count + 1
          ? (_.count = Math.max(_.count, x.start + x.count - _.start))
          : (++h, (f[h] = x));
      }
      f.length = h + 1;
      for (let d = 0, _ = f.length; d < _; d++) {
        const x = f[d];
        n.bufferSubData(c, x.start * u.BYTES_PER_ELEMENT, u, x.start, x.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function s(o) {
    return (o.isInterleavedBufferAttribute && (o = o.data), e.get(o));
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    const l = e.get(o);
    l && (n.deleteBuffer(l.buffer), e.delete(o));
  }
  function a(o, l) {
    if ((o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute)) {
      const u = e.get(o);
      (!u || u.version < o.version) &&
        e.set(o, { buffer: o.buffer, type: o.type, bytesPerElement: o.elementSize, version: o.version });
      return;
    }
    const c = e.get(o);
    if (c === void 0) e.set(o, t(o, l));
    else if (c.version < o.version) {
      if (c.size !== o.array.byteLength)
        throw new Error(
          "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
        );
      (i(c.buffer, o, l), (c.version = o.version));
    }
  }
  return { get: s, remove: r, update: a };
}
var n0 = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
  i0 = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
  s0 = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
  r0 = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  a0 = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
  o0 = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
  l0 = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
  c0 = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
  u0 = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,
  h0 = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
  f0 = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
  d0 = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
  p0 = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
  m0 = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
  g0 = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
  _0 = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
  v0 = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
  x0 = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
  M0 = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
  S0 = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,
  y0 = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,
  E0 = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,
  b0 = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,
  T0 = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
  A0 = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,
  w0 = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
  R0 = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
  C0 = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
  P0 = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
  L0 = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
  D0 = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
  I0 = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,
  N0 = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,
  U0 = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
  F0 = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
  O0 = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
  B0 = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
  z0 = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
  H0 = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
  G0 = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
  k0 = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
  V0 = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
  W0 = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
  X0 = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
  q0 = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,
  Y0 = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,
  $0 = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
  K0 = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
  Z0 = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
  J0 = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
  Q0 = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
  j0 = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
  ev = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
  tv = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  nv = `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
  iv = `#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,
  sv = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
  rv = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  av = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  ov = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
  lv = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
  cv = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
  uv = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
  hv = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  fv = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
  dv = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
  pv = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
  mv = `#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
  gv = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  _v = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
  vv = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  xv = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
  Mv = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
  Sv = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  yv = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  Ev = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,
  bv = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
  Tv = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
  Av = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
  wv = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
  Rv = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
  Cv = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
  Pv = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,
  Lv = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
  Dv = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
  Iv = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
  Nv = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
  Uv = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
  Fv = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
  Ov = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,
  Bv = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
  zv = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
  Hv = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
  Gv = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
  kv = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
  Vv = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
  Wv = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
  Xv = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
  qv = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
  Yv = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
  $v = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
  Kv = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
  Zv = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
  Jv = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  Qv = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  jv = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
  ex = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const tx = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
  nx = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  ix = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  sx = `uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  rx = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  ax = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  ox = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
  lx = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
  cx = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
  ux = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,
  hx = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
  fx = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  dx = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  px = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  mx = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
  gx = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  _x = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  vx = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  xx = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
  Mx = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Sx = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
  yx = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
  Ex = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  bx = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Tx = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
  Ax = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  wx = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  Rx = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Cx = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
  Px = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  Lx = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  Dx = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  Ix = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  Nx = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  rt = {
    alphahash_fragment: n0,
    alphahash_pars_fragment: i0,
    alphamap_fragment: s0,
    alphamap_pars_fragment: r0,
    alphatest_fragment: a0,
    alphatest_pars_fragment: o0,
    aomap_fragment: l0,
    aomap_pars_fragment: c0,
    batching_pars_vertex: u0,
    batching_vertex: h0,
    begin_vertex: f0,
    beginnormal_vertex: d0,
    bsdfs: p0,
    iridescence_fragment: m0,
    bumpmap_pars_fragment: g0,
    clipping_planes_fragment: _0,
    clipping_planes_pars_fragment: v0,
    clipping_planes_pars_vertex: x0,
    clipping_planes_vertex: M0,
    color_fragment: S0,
    color_pars_fragment: y0,
    color_pars_vertex: E0,
    color_vertex: b0,
    common: T0,
    defaultnormal_vertex: A0,
    displacementmap_pars_vertex: w0,
    displacementmap_vertex: R0,
    emissivemap_fragment: C0,
    emissivemap_pars_fragment: P0,
    colorspace_fragment: L0,
    colorspace_pars_fragment: D0,
    envmap_fragment: I0,
    envmap_common_pars_fragment: N0,
    envmap_pars_fragment: U0,
    envmap_pars_vertex: F0,
    envmap_physical_pars_fragment: Y0,
    envmap_vertex: O0,
    fog_vertex: B0,
    fog_pars_vertex: z0,
    fog_fragment: H0,
    fog_pars_fragment: G0,
    gradientmap_pars_fragment: k0,
    lightmap_pars_fragment: V0,
    lights_lambert_fragment: W0,
    lights_lambert_pars_fragment: X0,
    lights_pars_begin: q0,
    lights_toon_fragment: $0,
    lights_toon_pars_fragment: K0,
    lights_phong_fragment: Z0,
    lights_phong_pars_fragment: J0,
    lights_physical_fragment: Q0,
    lights_physical_pars_fragment: j0,
    lights_fragment_begin: ev,
    lights_fragment_maps: tv,
    lights_fragment_end: nv,
    lightprobes_pars_fragment: iv,
    logdepthbuf_fragment: sv,
    logdepthbuf_pars_fragment: rv,
    logdepthbuf_pars_vertex: av,
    logdepthbuf_vertex: ov,
    map_fragment: lv,
    map_pars_fragment: cv,
    map_particle_fragment: uv,
    map_particle_pars_fragment: hv,
    metalnessmap_fragment: fv,
    metalnessmap_pars_fragment: dv,
    morphinstance_vertex: pv,
    morphcolor_vertex: mv,
    morphnormal_vertex: gv,
    morphtarget_pars_vertex: _v,
    morphtarget_vertex: vv,
    normal_fragment_begin: xv,
    normal_fragment_maps: Mv,
    normal_pars_fragment: Sv,
    normal_pars_vertex: yv,
    normal_vertex: Ev,
    normalmap_pars_fragment: bv,
    clearcoat_normal_fragment_begin: Tv,
    clearcoat_normal_fragment_maps: Av,
    clearcoat_pars_fragment: wv,
    iridescence_pars_fragment: Rv,
    opaque_fragment: Cv,
    packing: Pv,
    premultiplied_alpha_fragment: Lv,
    project_vertex: Dv,
    dithering_fragment: Iv,
    dithering_pars_fragment: Nv,
    roughnessmap_fragment: Uv,
    roughnessmap_pars_fragment: Fv,
    shadowmap_pars_fragment: Ov,
    shadowmap_pars_vertex: Bv,
    shadowmap_vertex: zv,
    shadowmask_pars_fragment: Hv,
    skinbase_vertex: Gv,
    skinning_pars_vertex: kv,
    skinning_vertex: Vv,
    skinnormal_vertex: Wv,
    specularmap_fragment: Xv,
    specularmap_pars_fragment: qv,
    tonemapping_fragment: Yv,
    tonemapping_pars_fragment: $v,
    transmission_fragment: Kv,
    transmission_pars_fragment: Zv,
    uv_pars_fragment: Jv,
    uv_pars_vertex: Qv,
    uv_vertex: jv,
    worldpos_vertex: ex,
    background_vert: tx,
    background_frag: nx,
    backgroundCube_vert: ix,
    backgroundCube_frag: sx,
    cube_vert: rx,
    cube_frag: ax,
    depth_vert: ox,
    depth_frag: lx,
    distance_vert: cx,
    distance_frag: ux,
    equirect_vert: hx,
    equirect_frag: fx,
    linedashed_vert: dx,
    linedashed_frag: px,
    meshbasic_vert: mx,
    meshbasic_frag: gx,
    meshlambert_vert: _x,
    meshlambert_frag: vx,
    meshmatcap_vert: xx,
    meshmatcap_frag: Mx,
    meshnormal_vert: Sx,
    meshnormal_frag: yx,
    meshphong_vert: Ex,
    meshphong_frag: bx,
    meshphysical_vert: Tx,
    meshphysical_frag: Ax,
    meshtoon_vert: wx,
    meshtoon_frag: Rx,
    points_vert: Cx,
    points_frag: Px,
    shadow_vert: Lx,
    shadow_frag: Dx,
    sprite_vert: Ix,
    sprite_frag: Nx,
  },
  Fe = {
    common: {
      diffuse: { value: new at(16777215) },
      opacity: { value: 1 },
      map: { value: null },
      mapTransform: { value: new tt() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new tt() },
      alphaTest: { value: 0 },
    },
    specularmap: { specularMap: { value: null }, specularMapTransform: { value: new tt() } },
    envmap: {
      envMap: { value: null },
      envMapRotation: { value: new tt() },
      reflectivity: { value: 1 },
      ior: { value: 1.5 },
      refractionRatio: { value: 0.98 },
      dfgLUT: { value: null },
    },
    aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new tt() } },
    lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new tt() } },
    bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new tt() }, bumpScale: { value: 1 } },
    normalmap: {
      normalMap: { value: null },
      normalMapTransform: { value: new tt() },
      normalScale: { value: new Ke(1, 1) },
    },
    displacementmap: {
      displacementMap: { value: null },
      displacementMapTransform: { value: new tt() },
      displacementScale: { value: 1 },
      displacementBias: { value: 0 },
    },
    emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new tt() } },
    metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new tt() } },
    roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new tt() } },
    gradientmap: { gradientMap: { value: null } },
    fog: {
      fogDensity: { value: 25e-5 },
      fogNear: { value: 1 },
      fogFar: { value: 2e3 },
      fogColor: { value: new at(16777215) },
    },
    lights: {
      ambientLightColor: { value: [] },
      lightProbe: { value: [] },
      sunLights: { value: [], properties: { direction: {}, color: {} } },
      sunLightShadows: {
        value: [],
        properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} },
      },
      sunShadowMatrix: { value: [] },
      sunShadowCascade: { value: [] },
      directionalLights: { value: [], properties: { direction: {}, color: {} } },
      directionalLightShadows: {
        value: [],
        properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} },
      },
      directionalShadowMatrix: { value: [] },
      spotLights: {
        value: [],
        properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} },
      },
      spotLightShadows: {
        value: [],
        properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} },
      },
      spotLightMap: { value: [] },
      spotLightMatrix: { value: [] },
      pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } },
      pointLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {},
        },
      },
      pointShadowMatrix: { value: [] },
      hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } },
      rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } },
      ltc_1: { value: null },
      ltc_2: { value: null },
      probesSH: { value: [] },
      probesMin: { value: [] },
      probesMax: { value: [] },
      probesResolution: { value: [] },
    },
    points: {
      diffuse: { value: new at(16777215) },
      opacity: { value: 1 },
      size: { value: 1 },
      scale: { value: 1 },
      map: { value: null },
      alphaMap: { value: null },
      alphaMapTransform: { value: new tt() },
      alphaTest: { value: 0 },
      uvTransform: { value: new tt() },
    },
    sprite: {
      diffuse: { value: new at(16777215) },
      opacity: { value: 1 },
      center: { value: new Ke(0.5, 0.5) },
      rotation: { value: 0 },
      map: { value: null },
      mapTransform: { value: new tt() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new tt() },
      alphaTest: { value: 0 },
    },
  },
  Yn = {
    basic: {
      uniforms: rn([Fe.common, Fe.specularmap, Fe.envmap, Fe.aomap, Fe.lightmap, Fe.fog]),
      vertexShader: rt.meshbasic_vert,
      fragmentShader: rt.meshbasic_frag,
    },
    lambert: {
      uniforms: rn([
        Fe.common,
        Fe.specularmap,
        Fe.envmap,
        Fe.aomap,
        Fe.lightmap,
        Fe.emissivemap,
        Fe.bumpmap,
        Fe.normalmap,
        Fe.displacementmap,
        Fe.fog,
        Fe.lights,
        { emissive: { value: new at(0) }, envMapIntensity: { value: 1 } },
      ]),
      vertexShader: rt.meshlambert_vert,
      fragmentShader: rt.meshlambert_frag,
    },
    phong: {
      uniforms: rn([
        Fe.common,
        Fe.specularmap,
        Fe.envmap,
        Fe.aomap,
        Fe.lightmap,
        Fe.emissivemap,
        Fe.bumpmap,
        Fe.normalmap,
        Fe.displacementmap,
        Fe.fog,
        Fe.lights,
        {
          emissive: { value: new at(0) },
          specular: { value: new at(1118481) },
          shininess: { value: 30 },
          envMapIntensity: { value: 1 },
        },
      ]),
      vertexShader: rt.meshphong_vert,
      fragmentShader: rt.meshphong_frag,
    },
    standard: {
      uniforms: rn([
        Fe.common,
        Fe.envmap,
        Fe.aomap,
        Fe.lightmap,
        Fe.emissivemap,
        Fe.bumpmap,
        Fe.normalmap,
        Fe.displacementmap,
        Fe.roughnessmap,
        Fe.metalnessmap,
        Fe.fog,
        Fe.lights,
        {
          emissive: { value: new at(0) },
          roughness: { value: 1 },
          metalness: { value: 0 },
          envMapIntensity: { value: 1 },
        },
      ]),
      vertexShader: rt.meshphysical_vert,
      fragmentShader: rt.meshphysical_frag,
    },
    toon: {
      uniforms: rn([
        Fe.common,
        Fe.aomap,
        Fe.lightmap,
        Fe.emissivemap,
        Fe.bumpmap,
        Fe.normalmap,
        Fe.displacementmap,
        Fe.gradientmap,
        Fe.fog,
        Fe.lights,
        { emissive: { value: new at(0) } },
      ]),
      vertexShader: rt.meshtoon_vert,
      fragmentShader: rt.meshtoon_frag,
    },
    matcap: {
      uniforms: rn([Fe.common, Fe.bumpmap, Fe.normalmap, Fe.displacementmap, Fe.fog, { matcap: { value: null } }]),
      vertexShader: rt.meshmatcap_vert,
      fragmentShader: rt.meshmatcap_frag,
    },
    points: { uniforms: rn([Fe.points, Fe.fog]), vertexShader: rt.points_vert, fragmentShader: rt.points_frag },
    dashed: {
      uniforms: rn([Fe.common, Fe.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]),
      vertexShader: rt.linedashed_vert,
      fragmentShader: rt.linedashed_frag,
    },
    depth: {
      uniforms: rn([Fe.common, Fe.displacementmap]),
      vertexShader: rt.depth_vert,
      fragmentShader: rt.depth_frag,
    },
    normal: {
      uniforms: rn([Fe.common, Fe.bumpmap, Fe.normalmap, Fe.displacementmap, { opacity: { value: 1 } }]),
      vertexShader: rt.meshnormal_vert,
      fragmentShader: rt.meshnormal_frag,
    },
    sprite: { uniforms: rn([Fe.sprite, Fe.fog]), vertexShader: rt.sprite_vert, fragmentShader: rt.sprite_frag },
    background: {
      uniforms: { uvTransform: { value: new tt() }, t2D: { value: null }, backgroundIntensity: { value: 1 } },
      vertexShader: rt.background_vert,
      fragmentShader: rt.background_frag,
    },
    backgroundCube: {
      uniforms: {
        envMap: { value: null },
        backgroundBlurriness: { value: 0 },
        backgroundIntensity: { value: 1 },
        backgroundRotation: { value: new tt() },
      },
      vertexShader: rt.backgroundCube_vert,
      fragmentShader: rt.backgroundCube_frag,
    },
    cube: {
      uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } },
      vertexShader: rt.cube_vert,
      fragmentShader: rt.cube_frag,
    },
    equirect: {
      uniforms: { tEquirect: { value: null } },
      vertexShader: rt.equirect_vert,
      fragmentShader: rt.equirect_frag,
    },
    distance: {
      uniforms: rn([
        Fe.common,
        Fe.displacementmap,
        { referencePosition: { value: new q() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } },
      ]),
      vertexShader: rt.distance_vert,
      fragmentShader: rt.distance_frag,
    },
    shadow: {
      uniforms: rn([Fe.lights, Fe.fog, { color: { value: new at(0) }, opacity: { value: 1 } }]),
      vertexShader: rt.shadow_vert,
      fragmentShader: rt.shadow_frag,
    },
  };
Yn.physical = {
  uniforms: rn([
    Yn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: new tt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: new tt() },
      clearcoatNormalScale: { value: new Ke(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: new tt() },
      diffuseRoughness: { value: 0 },
      diffuseRoughnessMap: { value: null },
      diffuseRoughnessMapTransform: { value: new tt() },
      dispersion: { value: 0 },
      retroreflectivity: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: new tt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: new tt() },
      sheen: { value: 0 },
      sheenColor: { value: new at(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: new tt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: new tt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: new tt() },
      transmissionSamplerSize: { value: new Ke() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: new tt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: new at(0) },
      specularColor: { value: new at(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: new tt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: new tt() },
      anisotropyVector: { value: new Ke() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: new tt() },
    },
  ]),
  vertexShader: rt.meshphysical_vert,
  fragmentShader: rt.meshphysical_frag,
};
const ua = { r: 0, b: 0, g: 0 },
  Ux = new Rt(),
  Md = new tt();
Md.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Fx(n, e, t, i, s, r) {
  const a = new at(0);
  let o = s === !0 ? 0 : 1,
    l,
    c,
    u = null,
    f = 0,
    h = null;
  function d(E) {
    let w = E.isScene === !0 ? E.background : null;
    if (w && w.isTexture) {
      const y = E.backgroundBlurriness > 0;
      w = e.get(w, y);
    }
    return w;
  }
  function _(E) {
    let w = !1;
    const y = d(E);
    y === null ? g(a, o) : y && y.isColor && (g(y, 1), (w = !0));
    const C = n.xr.getEnvironmentBlendMode();
    (C === "additive"
      ? t.buffers.color.setClear(0, 0, 0, 1, r)
      : C === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, r),
      (n.autoClear || w) &&
        (t.buffers.depth.setTest(!0),
        t.buffers.depth.setMask(!0),
        t.buffers.color.setMask(!0),
        n.clear(n.autoClearColor, n.autoClearDepth, n.autoClearStencil)));
  }
  function x(E, w) {
    const y = d(w);
    y && y.isCubeTexture
      ? (c === void 0 &&
          ((c = new oi(
            new Nr(1, 1, 1),
            new fs({
              name: "BackgroundCubeMaterial",
              uniforms: ks(Yn.backgroundCube.uniforms),
              vertexShader: Yn.backgroundCube.vertexShader,
              fragmentShader: Yn.backgroundCube.fragmentShader,
              side: hn,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          c.geometry.deleteAttribute("normal"),
          c.geometry.deleteAttribute("uv"),
          (c.onBeforeRender = function (C, b, p) {
            this.matrixWorld.copyPosition(p.matrixWorld);
          }),
          Object.defineProperty(c.material, "envMap", {
            get: function () {
              return this.uniforms.envMap.value;
            },
          }),
          i.update(c)),
        (c.material.uniforms.envMap.value = y),
        (c.material.uniforms.backgroundBlurriness.value = w.backgroundBlurriness),
        (c.material.uniforms.backgroundIntensity.value = w.backgroundIntensity),
        c.material.uniforms.backgroundRotation.value
          .setFromMatrix4(Ux.makeRotationFromEuler(w.backgroundRotation))
          .transpose(),
        y.isRenderTargetTexture === !1 && c.material.uniforms.backgroundRotation.value.premultiply(Md),
        (c.material.toneMapped = ft.getTransfer(y.colorSpace) !== Mt),
        (u !== y || f !== y.version || h !== n.toneMapping) &&
          ((c.material.needsUpdate = !0), (u = y), (f = y.version), (h = n.toneMapping)),
        c.layers.enableAll(),
        E.unshift(c, c.geometry, c.material, 0, 0, null))
      : y &&
        y.isTexture &&
        (l === void 0 &&
          ((l = new oi(
            new ja(2, 2),
            new fs({
              name: "BackgroundMaterial",
              uniforms: ks(Yn.background.uniforms),
              vertexShader: Yn.background.vertexShader,
              fragmentShader: Yn.background.fragmentShader,
              side: us,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          l.geometry.deleteAttribute("normal"),
          Object.defineProperty(l.material, "map", {
            get: function () {
              return this.uniforms.t2D.value;
            },
          }),
          i.update(l)),
        (l.material.uniforms.t2D.value = y),
        (l.material.uniforms.backgroundIntensity.value = w.backgroundIntensity),
        (l.material.toneMapped = ft.getTransfer(y.colorSpace) !== Mt),
        y.matrixAutoUpdate === !0 && y.updateMatrix(),
        l.material.uniforms.uvTransform.value.copy(y.matrix),
        (u !== y || f !== y.version || h !== n.toneMapping) &&
          ((l.material.needsUpdate = !0), (u = y), (f = y.version), (h = n.toneMapping)),
        l.layers.enableAll(),
        E.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function g(E, w) {
    (E.getRGB(ua, md(n)), t.buffers.color.setClear(ua.r, ua.g, ua.b, w, r));
  }
  function m() {
    (c !== void 0 && (c.geometry.dispose(), c.material.dispose(), (c = void 0)),
      l !== void 0 && (l.geometry.dispose(), l.material.dispose(), (l = void 0)));
  }
  return {
    getClearColor: function () {
      return a;
    },
    setClearColor: function (E, w = 1) {
      (a.set(E), (o = w), g(a, o));
    },
    getClearAlpha: function () {
      return o;
    },
    setClearAlpha: function (E) {
      ((o = E), g(a, o));
    },
    render: _,
    addToRenderList: x,
    dispose: m,
  };
}
function Ox(n, e) {
  const t = n.getParameter(n.MAX_VERTEX_ATTRIBS),
    i = {},
    s = h(null);
  let r = s,
    a = !1;
  function o(I, G, X, L, Y) {
    let Q = !1;
    const B = f(I, L, X, G);
    (r !== B && ((r = B), c(r.object)),
      (Q = d(I, L, X, Y)),
      Q && _(I, L, X, Y),
      Y !== null && e.update(Y, n.ELEMENT_ARRAY_BUFFER),
      (Q || a) && ((a = !1), y(I, G, X, L), Y !== null && n.bindBuffer(n.ELEMENT_ARRAY_BUFFER, e.get(Y).buffer)));
  }
  function l() {
    return n.createVertexArray();
  }
  function c(I) {
    return n.bindVertexArray(I);
  }
  function u(I) {
    return n.deleteVertexArray(I);
  }
  function f(I, G, X, L) {
    const Y = L.wireframe === !0;
    let Q = i[G.id];
    Q === void 0 && ((Q = {}), (i[G.id] = Q));
    const B = I.isInstancedMesh === !0 ? I.id : 0;
    let k = Q[B];
    k === void 0 && ((k = {}), (Q[B] = k));
    let U = k[X.id];
    U === void 0 && ((U = {}), (k[X.id] = U));
    let V = U[Y];
    return (V === void 0 && ((V = h(l())), (U[Y] = V)), V);
  }
  function h(I) {
    const G = [],
      X = [],
      L = [];
    for (let Y = 0; Y < t; Y++) ((G[Y] = 0), (X[Y] = 0), (L[Y] = 0));
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: G,
      enabledAttributes: X,
      attributeDivisors: L,
      object: I,
      attributes: {},
      index: null,
    };
  }
  function d(I, G, X, L) {
    const Y = r.attributes,
      Q = G.attributes;
    let B = 0;
    const k = X.getAttributes();
    for (const U in k)
      if (k[U].location >= 0) {
        const ue = Y[U];
        let xe = Q[U];
        if (
          (xe === void 0 &&
            (U === "instanceMatrix" && I.instanceMatrix && (xe = I.instanceMatrix),
            U === "instanceColor" && I.instanceColor && (xe = I.instanceColor)),
          ue === void 0 || ue.attribute !== xe || (xe && ue.data !== xe.data))
        )
          return !0;
        B++;
      }
    return r.attributesNum !== B || r.index !== L;
  }
  function _(I, G, X, L) {
    const Y = {},
      Q = G.attributes;
    let B = 0;
    const k = X.getAttributes();
    for (const U in k)
      if (k[U].location >= 0) {
        let ue = Q[U];
        ue === void 0 &&
          (U === "instanceMatrix" && I.instanceMatrix && (ue = I.instanceMatrix),
          U === "instanceColor" && I.instanceColor && (ue = I.instanceColor));
        const xe = {};
        ((xe.attribute = ue), ue && ue.data && (xe.data = ue.data), (Y[U] = xe), B++);
      }
    ((r.attributes = Y), (r.attributesNum = B), (r.index = L));
  }
  function x() {
    const I = r.newAttributes;
    for (let G = 0, X = I.length; G < X; G++) I[G] = 0;
  }
  function g(I) {
    m(I, 0);
  }
  function m(I, G) {
    const X = r.newAttributes,
      L = r.enabledAttributes,
      Y = r.attributeDivisors;
    ((X[I] = 1),
      L[I] === 0 && (n.enableVertexAttribArray(I), (L[I] = 1)),
      Y[I] !== G && (n.vertexAttribDivisor(I, G), (Y[I] = G)));
  }
  function E() {
    const I = r.newAttributes,
      G = r.enabledAttributes;
    for (let X = 0, L = G.length; X < L; X++) G[X] !== I[X] && (n.disableVertexAttribArray(X), (G[X] = 0));
  }
  function w(I, G, X, L, Y, Q, B) {
    B === !0 ? n.vertexAttribIPointer(I, G, X, Y, Q) : n.vertexAttribPointer(I, G, X, L, Y, Q);
  }
  function y(I, G, X, L) {
    x();
    const Y = L.attributes,
      Q = X.getAttributes(),
      B = G.defaultAttributeValues;
    for (const k in Q) {
      const U = Q[k];
      if (U.location >= 0) {
        let V = Y[k];
        if (
          (V === void 0 &&
            (k === "instanceMatrix" && I.instanceMatrix && (V = I.instanceMatrix),
            k === "instanceColor" && I.instanceColor && (V = I.instanceColor)),
          V !== void 0)
        ) {
          const ue = V.normalized,
            xe = V.itemSize,
            Be = e.get(V);
          if (Be === void 0) continue;
          const re = Be.buffer,
            Ae = Be.type,
            De = Be.bytesPerElement,
            We = Ae === n.INT || Ae === n.UNSIGNED_INT || V.gpuType === fc;
          if (V.isInterleavedBufferAttribute) {
            const Le = V.data,
              Ye = Le.isInterleavedBuffer === !0 ? Le.stride : Le.itemSize,
              yt = V.offset;
            if (Le.isInstancedInterleavedBuffer || Le.isInstancedBufferAttribute) {
              for (let T = 0; T < U.locationSize; T++) m(U.location + T, Le.meshPerAttribute);
              I.isInstancedMesh !== !0 &&
                L._maxInstanceCount === void 0 &&
                (L._maxInstanceCount = Le.meshPerAttribute * Le.count);
            } else for (let T = 0; T < U.locationSize; T++) g(U.location + T);
            n.bindBuffer(n.ARRAY_BUFFER, re);
            for (let T = 0; T < U.locationSize; T++)
              w(U.location + T, xe / U.locationSize, Ae, ue, Ye * De, (yt + (xe / U.locationSize) * T) * De, We);
          } else {
            if (V.isInstancedBufferAttribute) {
              for (let Le = 0; Le < U.locationSize; Le++) m(U.location + Le, V.meshPerAttribute);
              I.isInstancedMesh !== !0 &&
                L._maxInstanceCount === void 0 &&
                (L._maxInstanceCount = V.meshPerAttribute * V.count);
            } else for (let Le = 0; Le < U.locationSize; Le++) g(U.location + Le);
            n.bindBuffer(n.ARRAY_BUFFER, re);
            for (let Le = 0; Le < U.locationSize; Le++)
              w(U.location + Le, xe / U.locationSize, Ae, ue, xe * De, (xe / U.locationSize) * Le * De, We);
          }
        } else if (B !== void 0) {
          const ue = B[k];
          if (ue !== void 0)
            switch (ue.length) {
              case 2:
                n.vertexAttrib2fv(U.location, ue);
                break;
              case 3:
                n.vertexAttrib3fv(U.location, ue);
                break;
              case 4:
                n.vertexAttrib4fv(U.location, ue);
                break;
              default:
                n.vertexAttrib1fv(U.location, ue);
            }
        }
      }
    }
    E();
  }
  function C() {
    O();
    for (const I in i) {
      const G = i[I];
      for (const X in G) {
        const L = G[X];
        for (const Y in L) {
          const Q = L[Y];
          for (const B in Q) (u(Q[B].object), delete Q[B]);
          delete L[Y];
        }
      }
      delete i[I];
    }
  }
  function b(I) {
    if (i[I.id] === void 0) return;
    const G = i[I.id];
    for (const X in G) {
      const L = G[X];
      for (const Y in L) {
        const Q = L[Y];
        for (const B in Q) (u(Q[B].object), delete Q[B]);
        delete L[Y];
      }
    }
    delete i[I.id];
  }
  function p(I) {
    for (const G in i) {
      const X = i[G];
      for (const L in X) {
        const Y = X[L];
        if (Y[I.id] === void 0) continue;
        const Q = Y[I.id];
        for (const B in Q) (u(Q[B].object), delete Q[B]);
        delete Y[I.id];
      }
    }
  }
  function S(I) {
    for (const G in i) {
      const X = i[G],
        L = I.isInstancedMesh === !0 ? I.id : 0,
        Y = X[L];
      if (Y !== void 0) {
        for (const Q in Y) {
          const B = Y[Q];
          for (const k in B) (u(B[k].object), delete B[k]);
          delete Y[Q];
        }
        (delete X[L], Object.keys(X).length === 0 && delete i[G]);
      }
    }
  }
  function O() {
    (R(), (a = !0), r !== s && ((r = s), c(r.object)));
  }
  function R() {
    ((s.geometry = null), (s.program = null), (s.wireframe = !1));
  }
  return {
    setup: o,
    reset: O,
    resetDefaultState: R,
    dispose: C,
    releaseStatesOfGeometry: b,
    releaseStatesOfObject: S,
    releaseStatesOfProgram: p,
    initAttributes: x,
    enableAttribute: g,
    disableUnusedAttributes: E,
  };
}
function Bx(n, e, t) {
  let i;
  function s(l) {
    i = l;
  }
  function r(l, c) {
    (n.drawArrays(i, l, c), t.update(c, i, 1));
  }
  function a(l, c, u) {
    u !== 0 && (n.drawArraysInstanced(i, l, c, u), t.update(c, i, u));
  }
  function o(l, c, u) {
    if (u === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, l, 0, c, 0, u);
    let h = 0;
    for (let d = 0; d < u; d++) h += c[d];
    t.update(h, i, 1);
  }
  ((this.setMode = s), (this.render = r), (this.renderInstances = a), (this.renderMultiDraw = o));
}
function zx(n, e, t, i) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const p = e.get("EXT_texture_filter_anisotropic");
      s = n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function a(p) {
    return !(p !== Jn && i.convert(p) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(p) {
    const S = p === ai && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(p !== gn && p !== Zn && !S && i.convert(p) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE));
  }
  function l(p) {
    if (p === "highp") {
      if (
        n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.HIGH_FLOAT).precision > 0 &&
        n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.HIGH_FLOAT).precision > 0
      )
        return "highp";
      p = "mediump";
    }
    return p === "mediump" &&
      n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.MEDIUM_FLOAT).precision > 0 &&
      n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.MEDIUM_FLOAT).precision > 0
      ? "mediump"
      : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp";
  const u = l(c);
  u !== c && (Ze("WebGLRenderer:", c, "not supported, using", u, "instead."), (c = u));
  const f = t.reversedDepthBuffer === !0 && e.has("EXT_clip_control"),
    h = t.logarithmicDepthBuffer === !0 && f === !1;
  (t.reversedDepthBuffer === !0 &&
    f === !1 &&
    Ze(
      "WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.",
    ),
    t.logarithmicDepthBuffer === !0 &&
      f === !0 &&
      Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."));
  const d = n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),
    _ = n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    x = n.getParameter(n.MAX_TEXTURE_SIZE),
    g = n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),
    m = n.getParameter(n.MAX_VERTEX_ATTRIBS),
    E = n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),
    w = n.getParameter(n.MAX_VARYING_VECTORS),
    y = n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),
    C = n.getParameter(n.MAX_SAMPLES),
    b = n.getParameter(n.SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: r,
    getMaxPrecision: l,
    textureFormatReadable: a,
    textureTypeReadable: o,
    precision: c,
    logarithmicDepthBuffer: h,
    reversedDepthBuffer: f,
    maxTextures: d,
    maxVertexTextures: _,
    maxTextureSize: x,
    maxCubemapSize: g,
    maxAttributes: m,
    maxVertexUniforms: E,
    maxVaryings: w,
    maxFragmentUniforms: y,
    maxSamples: C,
    samples: b,
  };
}
function Hx(n) {
  const e = this;
  let t = null,
    i = 0,
    s = !1,
    r = !1;
  const a = new xi(),
    o = new tt(),
    l = { value: null, needsUpdate: !1 };
  ((this.uniform = l),
    (this.numPlanes = 0),
    (this.numIntersection = 0),
    (this.init = function (f, h) {
      const d = f.length !== 0 || h || i !== 0 || s;
      return ((s = h), (i = f.length), d);
    }),
    (this.beginShadows = function () {
      ((r = !0), u(null));
    }),
    (this.endShadows = function () {
      r = !1;
    }),
    (this.setGlobalState = function (f, h) {
      t = u(f, h, 0);
    }),
    (this.setState = function (f, h, d) {
      const _ = f.clippingPlanes,
        x = f.clipIntersection,
        g = f.clipShadows,
        m = n.get(f);
      if (!s || _ === null || _.length === 0 || (r && !g)) r ? u(null) : c();
      else {
        const E = r ? 0 : i,
          w = E * 4;
        let y = m.clippingState || null;
        ((l.value = y), (y = u(_, h, w, d)));
        for (let C = 0; C !== w; ++C) y[C] = t[C];
        ((m.clippingState = y), (this.numIntersection = x ? this.numPlanes : 0), (this.numPlanes += E));
      }
    }));
  function c() {
    (l.value !== t && ((l.value = t), (l.needsUpdate = i > 0)), (e.numPlanes = i), (e.numIntersection = 0));
  }
  function u(f, h, d, _) {
    const x = f !== null ? f.length : 0;
    let g = null;
    if (x !== 0) {
      if (((g = l.value), _ !== !0 || g === null)) {
        const m = d + x * 4,
          E = h.matrixWorldInverse;
        (o.getNormalMatrix(E), (g === null || g.length < m) && (g = new Float32Array(m)));
        for (let w = 0, y = d; w !== x; ++w, y += 4)
          (a.copy(f[w]).applyMatrix4(E, o), a.normal.toArray(g, y), (g[y + 3] = a.constant));
      }
      ((l.value = g), (l.needsUpdate = !0));
    }
    return ((e.numPlanes = x), (e.numIntersection = 0), g);
  }
}
class bc extends ei {
  constructor(e = 1, t = {}) {
    (super(e, e, t), (this.isWebGLCubeRenderTarget = !0));
    const i = { width: e, height: e, depth: 1 },
      s = [i, i, i, i, i, i];
    ((this.texture = new fd(s)), this._setTextureOptions(t), (this.texture.isRenderTargetTexture = !0));
  }
  fromEquirectangularTexture(e, t) {
    ((this.texture.type = t.type),
      (this.texture.colorSpace = t.colorSpace),
      (this.texture.generateMipmaps = t.generateMipmaps),
      (this.texture.minFilter = t.minFilter),
      (this.texture.magFilter = t.magFilter));
    const i = {
        uniforms: { tEquirect: { value: null } },
        vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
        fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
      },
      s = new Nr(5, 5, 5),
      r = new fs({
        name: "CubemapFromEquirect",
        uniforms: ks(i.uniforms),
        vertexShader: i.vertexShader,
        fragmentShader: i.fragmentShader,
        side: hn,
        blending: Us,
      });
    r.uniforms.tEquirect.value = t;
    const a = new oi(s, r),
      o = t.minFilter;
    return (
      t.minFilter === Oi && (t.minFilter = un),
      new Vl(1, 10, this).update(e, a),
      (t.minFilter = o),
      a.geometry.dispose(),
      a.material.dispose(),
      this
    );
  }
  clear(e, t = !0, i = !0, s = !0) {
    const r = e.getRenderTarget();
    for (let a = 0; a < 6; a++) (e.setRenderTarget(this, a), e.clear(t, i, s));
    e.setRenderTarget(r);
  }
}
const Ku = 256,
  Gx = 3,
  kx = 20,
  Sd = 256,
  yd = 16,
  Vx = 3,
  Wx = new q(),
  Xx = new at();
class za {
  constructor(e) {
    ((this._renderer = e),
      (this._cubeSize = 0),
      (this._sourceTarget = null),
      (this._cubeCamera = new Vl(1, 10, null)),
      (this._boxMesh = new oi(new Nr(5, 5, 5), null)),
      (this._cubemapMaterial = null),
      (this._equirectMaterial = null),
      (this._blurMaterial = null),
      (this._ggxMaterial = null),
      (this._integrationMaterial = null));
  }
  fromScene(e, t = 0, i = 0.1, s = 100, r = {}) {
    const { size: a = 256, position: o = Wx } = r,
      l = this._renderer;
    this._setSize(a);
    const c = this._allocateTarget(),
      u = this._getSourceTarget(!0);
    t > 0 && (u.texture.mipmapsAutoUpdate = !1);
    const f = l.autoClear,
      h = l.autoClearColor,
      d = l.autoClearDepth,
      _ = l.autoClearStencil,
      x = e.background;
    ((l.autoClear = !0),
      (l.autoClearColor = !0),
      (l.autoClearDepth = !0),
      (l.autoClearStencil = !0),
      x === null && (e.background = l.getClearColor(Xx)));
    const g = new Vl(i, s, u);
    return (
      g.position.copy(o),
      g.update(l, e),
      (l.autoClear = f),
      (l.autoClearColor = h),
      (l.autoClearDepth = d),
      (l.autoClearStencil = _),
      (e.background = x),
      t > 0 && ((u.texture.mipmapsAutoUpdate = !0), this._blur(c, t)),
      this._applyPMREM(c),
      c
    );
  }
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && ((this._cubemapMaterial = Qu()), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && ((this._equirectMaterial = Ju()), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    (this._sourceTarget !== null && this._sourceTarget.dispose(),
      this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
      this._equirectMaterial !== null && this._equirectMaterial.dispose(),
      this._blurMaterial !== null && this._blurMaterial.dispose(),
      this._ggxMaterial !== null && this._ggxMaterial.dispose(),
      this._integrationMaterial !== null && this._integrationMaterial.dispose(),
      this._boxMesh.geometry.dispose());
  }
  static lodToRoughness(e, t) {
    return t > 0 ? 1 - Math.sqrt(1 - e / t) : 0;
  }
  _setSize(e) {
    this._cubeSize = Math.max(Ku, nd(e));
  }
  _fromTexture(e, t) {
    e.mapping === zs || e.mapping === Ar
      ? this._setSize(e.image.length === 0 ? Ku : e.image[0].width || e.image[0].image.width)
      : this._setSize(e.image.width / 4);
    const i = t || this._allocateTarget();
    return (this._textureToCubemap(e), this._applyPMREM(i), i);
  }
  _allocateTarget() {
    const e = this._cubeSize,
      t = Zu(e, !1, !1),
      i = Math.log2(e) - Gx;
    for (let s = 0; s <= i; s++) t.texture.mipmaps.push({ width: e >> s, height: e >> s });
    return ((t.texture.name = "PMREM"), (t.texture.isPMREMTexture = !0), t);
  }
  _getSourceTarget(e = !1) {
    const t = this._cubeSize,
      i = this._sourceTarget;
    return (
      (i === null || i.width !== t || (e && i.depthBuffer === !1)) &&
        (i !== null && i.dispose(), (this._sourceTarget = Zu(t, !0, e))),
      this._sourceTarget
    );
  }
  _compileMaterial(e) {
    ((this._boxMesh.material = e), this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]));
  }
  _renderCube(e, t, i) {
    const s = this._boxMesh,
      r = this._cubeCamera;
    ((s.material = i), (r.renderTarget = e), (r.activeMipmapLevel = t));
    const a = e.width >> t;
    (e.viewport.set(0, 0, a, a), r.update(this._renderer, s), e.viewport.set(0, 0, e.width, e.height));
  }
  _textureToCubemap(e) {
    let t;
    (e.mapping === zs || e.mapping === Ar
      ? (this._cubemapMaterial === null && (this._cubemapMaterial = Qu()),
        (t = this._cubemapMaterial),
        (t.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1))
      : (this._equirectMaterial === null && (this._equirectMaterial = Ju()), (t = this._equirectMaterial)),
      (t.uniforms.envMap.value = e),
      this._renderCube(this._getSourceTarget(), 0, t));
  }
  _applyPMREM(e) {
    this._ggxMaterial === null && ((this._ggxMaterial = qx()), (this._integrationMaterial = Yx()));
    const t = this._cubeSize,
      i = e.texture.mipmaps.length - 1,
      s = this._ggxMaterial.uniforms;
    s.envMap.value = this._sourceTarget.texture;
    const r = this._integrationMaterial.uniforms;
    ((r.envMap.value = this._sourceTarget.texture), (r.sourceLod.value = Math.log2(t / yd)));
    for (let a = 0; a <= i; a++) {
      const o = za.lodToRoughness(a, i);
      if (a > i - Vx) ((r.roughness.value = o), this._renderCube(e, a, this._integrationMaterial));
      else {
        const l = o > 0 ? Math.log2(t) + 0.5 * Math.log2(6 / (Sd * Math.pow(o, 4))) + 0.5 : 0;
        ((s.roughness.value = o), (s.lodBias.value = l), this._renderCube(e, a, this._ggxMaterial));
      }
    }
  }
  _blur(e, t) {
    this._blurMaterial === null && (this._blurMaterial = $x());
    const i = this._blurMaterial,
      s = i.uniforms,
      r = this._sourceTarget;
    ((s.sigma.value = Math.min(t, Math.PI) / Math.SQRT2),
      (s.envMap.value = r.texture),
      this._renderCube(e, 0, i),
      (s.envMap.value = e.texture),
      this._renderCube(r, 0, i));
  }
}
function Zu(n, e, t) {
  return new bc(n, { minFilter: Oi, generateMipmaps: e, type: ai, colorSpace: Fa, depthBuffer: t });
}
function Ur(n, e, t) {
  return new fs({
    name: n,
    uniforms: e,
    vertexShader: rt.cube_vert,
    fragmentShader: t,
    side: hn,
    blending: Us,
    depthTest: !1,
    depthWrite: !1,
  });
}
function qx() {
  return Ur(
    "PMREMGGXConvolution",
    { envMap: { value: null }, roughness: { value: 0 }, lodBias: { value: 0 } },
    `

		#define GGX_SAMPLES ${Sd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`,
  );
}
function Yx() {
  return Ur(
    "PMREMGGXIntegration",
    { envMap: { value: null }, roughness: { value: 0 }, sourceLod: { value: 0 }, sourceSize: { value: yd } },
    `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`,
  );
}
function $x() {
  return Ur(
    "PMREMSphericalGaussianBlur",
    { envMap: { value: null }, sigma: { value: 0 } },
    `

		#define SAMPLES ${kx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`,
  );
}
function Ju() {
  return Ur(
    "PMREMEquirectangularToCubemap",
    { envMap: { value: null } },
    `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`,
  );
}
function Qu() {
  return Ur(
    "PMREMCubemapToCubemap",
    { envMap: { value: null }, flipEnvMap: { value: -1 } },
    `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`,
  );
}
function Kx(n) {
  let e = new WeakMap(),
    t = new WeakMap(),
    i = null;
  function s(h, d = !1) {
    return h == null ? null : d ? a(h) : r(h);
  }
  function r(h) {
    if (h && h.isTexture) {
      const d = h.mapping;
      if (d === mo || d === go)
        if (e.has(h)) {
          const _ = e.get(h).texture;
          return o(_, h.mapping);
        } else {
          const _ = h.image;
          if (_ && _.height > 0) {
            const x = new bc(_.height);
            return (
              x.fromEquirectangularTexture(n, h),
              e.set(h, x),
              h.addEventListener("dispose", c),
              o(x.texture, h.mapping)
            );
          } else return null;
        }
    }
    return h;
  }
  function a(h) {
    if (h && h.isTexture && h.isPMREMTexture !== !0) {
      const d = h.mapping,
        _ = d === mo || d === go,
        x = d === zs || d === Ar;
      if (_ || x) {
        let g = t.get(h);
        const m = g !== void 0 ? g.texture.pmremVersion : 0;
        if (h.isRenderTargetTexture && h.pmremVersion !== m)
          return (
            i === null && (i = new za(n)),
            (g = _ ? i.fromEquirectangular(h, g) : i.fromCubemap(h, g)),
            (g.texture.pmremVersion = h.pmremVersion),
            t.set(h, g),
            g.texture
          );
        if (g !== void 0) return g.texture;
        {
          const E = h.image;
          return (_ && E && E.height > 0) || (x && E && l(E))
            ? (i === null && (i = new za(n)),
              (g = _ ? i.fromEquirectangular(h) : i.fromCubemap(h)),
              (g.texture.pmremVersion = h.pmremVersion),
              t.set(h, g),
              h.addEventListener("dispose", u),
              g.texture)
            : null;
        }
      }
    }
    return h;
  }
  function o(h, d) {
    return (d === mo ? (h.mapping = zs) : d === go && (h.mapping = Ar), h);
  }
  function l(h) {
    let d = 0;
    const _ = 6;
    for (let x = 0; x < _; x++) h[x] !== void 0 && d++;
    return d === _;
  }
  function c(h) {
    const d = h.target;
    d.removeEventListener("dispose", c);
    const _ = e.get(d);
    _ !== void 0 && (e.delete(d), _.dispose());
  }
  function u(h) {
    const d = h.target;
    d.removeEventListener("dispose", u);
    const _ = t.get(d);
    _ !== void 0 && (t.delete(d), _.dispose());
  }
  function f() {
    ((e = new WeakMap()), (t = new WeakMap()), i !== null && (i.dispose(), (i = null)));
  }
  return { get: s, dispose: f };
}
function Zx(n) {
  const e = {};
  function t(i) {
    if (e[i] !== void 0) return e[i];
    const s = n.getExtension(i);
    return ((e[i] = s), s);
  }
  return {
    has: function (i) {
      return t(i) !== null;
    },
    init: function () {
      (t("EXT_color_buffer_float"),
        t("WEBGL_clip_cull_distance"),
        t("OES_texture_float_linear"),
        t("EXT_color_buffer_half_float"),
        t("WEBGL_multisampled_render_to_texture"),
        t("WEBGL_render_shared_exponent"));
    },
    get: function (i) {
      const s = t(i);
      return (s === null && Fs("WebGLRenderer: " + i + " extension not supported."), s);
    },
  };
}
function Jx(n, e, t, i) {
  const s = {},
    r = new WeakMap(),
    a = new FinalizationRegistry((_) => delete s[_]);
  function o(_) {
    l(_.target);
  }
  function l(_) {
    _.index !== null && e.remove(_.index);
    for (const g in _.attributes) e.remove(_.attributes[g]);
    (_.removeEventListener("dispose", o), delete s[_.id], a.unregister(_));
    const x = r.get(_);
    (x && (e.remove(x), r.delete(_)),
      i.releaseStatesOfGeometry(_),
      _.isInstancedBufferGeometry === !0 && delete _._maxInstanceCount,
      t.memory.geometries--);
  }
  function c(_, x) {
    return (
      s[x.id] !== void 0 ||
        (x.addEventListener("dispose", o), (s[x.id] = new WeakRef(x)), a.register(x, x.id, x), t.memory.geometries++),
      x
    );
  }
  function u(_) {
    const x = _.attributes;
    for (const g in x) e.update(x[g], n.ARRAY_BUFFER);
  }
  function f(_) {
    const x = _.index,
      g = _.attributes.position;
    let m = 0;
    if (g === void 0) return;
    const E = x !== null ? x.array.length : g.array.length / 3 - 1,
      w = g.count >= 65535 ? ud : cd,
      y = new w(Math.ceil(E / 3) * 6, 1),
      C = y.array;
    if (x !== null) {
      const p = x.array;
      m = x.version;
      for (let S = 0, O = 0; S < E; S += 3) {
        const R = p[S + 0],
          I = p[S + 1],
          G = p[S + 2];
        ((C[O++] = R), (C[O++] = I), (C[O++] = I), (C[O++] = G), (C[O++] = G), (C[O++] = R));
      }
    } else {
      m = g.version;
      for (let p = 0, S = 0; p < E; p += 3) {
        const O = p + 0,
          R = p + 1,
          I = p + 2;
        ((C[S++] = O), (C[S++] = R), (C[S++] = R), (C[S++] = I), (C[S++] = I), (C[S++] = O));
      }
    }
    y.version = m;
    const b = r.get(_);
    (b && e.remove(b), r.set(_, y));
  }
  function h(_) {
    const x = r.get(_);
    if (x) {
      const g = _.index;
      g !== null && x.version < g.version && f(_);
    } else f(_);
    return r.get(_);
  }
  function d() {
    for (const _ in s) {
      const x = s[_].deref();
      x !== void 0 && l(x);
    }
  }
  return { get: c, update: u, getWireframeAttribute: h, dispose: d };
}
function Qx(n, e, t) {
  let i;
  function s(f) {
    i = f;
  }
  let r, a;
  function o(f) {
    ((r = f.type), (a = f.bytesPerElement));
  }
  function l(f, h) {
    (n.drawElements(i, h, r, f * a), t.update(h, i, 1));
  }
  function c(f, h, d) {
    d !== 0 && (n.drawElementsInstanced(i, h, r, f * a, d), t.update(h, i, d));
  }
  function u(f, h, d) {
    if (d === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, h, 0, r, f, 0, d);
    let x = 0;
    for (let g = 0; g < d; g++) x += h[g];
    t.update(x, i, 1);
  }
  ((this.setMode = s), (this.setIndex = o), (this.render = l), (this.renderInstances = c), (this.renderMultiDraw = u));
}
function jx(n) {
  const e = { geometries: 0, textures: 0 },
    t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function i(r, a, o) {
    switch ((t.calls++, a)) {
      case n.TRIANGLES:
        t.triangles += o * (r / 3);
        break;
      case n.LINES:
        t.lines += o * (r / 2);
        break;
      case n.LINE_STRIP:
        t.lines += o * (r - 1);
        break;
      case n.LINE_LOOP:
        t.lines += o * r;
        break;
      case n.POINTS:
        t.points += o * r;
        break;
      default:
        gt("WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function s() {
    ((t.calls = 0), (t.triangles = 0), (t.points = 0), (t.lines = 0));
  }
  return { memory: e, render: t, programs: null, autoReset: !0, reset: s, update: i };
}
function eM(n, e, t) {
  const i = new WeakMap(),
    s = new Lt();
  function r(a, o, l) {
    const c = a.morphTargetInfluences,
      u = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color,
      f = u !== void 0 ? u.length : 0;
    let h = i.get(o);
    if (h === void 0 || h.count !== f) {
      let R = function () {
        (S.dispose(), i.delete(o), o.removeEventListener("dispose", R));
      };
      var d = R;
      h !== void 0 && h.texture.dispose();
      const _ = o.morphAttributes.position !== void 0,
        x = o.morphAttributes.normal !== void 0,
        g = o.morphAttributes.color !== void 0,
        m = o.morphAttributes.position || [],
        E = o.morphAttributes.normal || [],
        w = o.morphAttributes.color || [];
      let y = 0;
      (_ === !0 && (y = 1), x === !0 && (y = 2), g === !0 && (y = 3));
      let C = o.attributes.position.count * y,
        b = 1;
      C > e.maxTextureSize && ((b = Math.ceil(C / e.maxTextureSize)), (C = e.maxTextureSize));
      const p = new Float32Array(C * b * 4 * f),
        S = new ad(p, C, b, f);
      ((S.type = Zn), (S.needsUpdate = !0));
      const O = y * 4;
      for (let I = 0; I < f; I++) {
        const G = m[I],
          X = E[I],
          L = w[I],
          Y = C * b * 4 * I;
        for (let Q = 0; Q < G.count; Q++) {
          const B = Q * O;
          (_ === !0 &&
            (s.fromBufferAttribute(G, Q),
            (p[Y + B + 0] = s.x),
            (p[Y + B + 1] = s.y),
            (p[Y + B + 2] = s.z),
            (p[Y + B + 3] = 0)),
            x === !0 &&
              (s.fromBufferAttribute(X, Q),
              (p[Y + B + 4] = s.x),
              (p[Y + B + 5] = s.y),
              (p[Y + B + 6] = s.z),
              (p[Y + B + 7] = 0)),
            g === !0 &&
              (s.fromBufferAttribute(L, Q),
              (p[Y + B + 8] = s.x),
              (p[Y + B + 9] = s.y),
              (p[Y + B + 10] = s.z),
              (p[Y + B + 11] = L.itemSize === 4 ? s.w : 1)));
        }
      }
      ((h = { count: f, texture: S, size: new Ke(C, b) }), i.set(o, h), o.addEventListener("dispose", R));
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      l.getUniforms().setValue(n, "morphTexture", a.morphTexture, t);
    else {
      let _ = 0;
      for (let g = 0; g < c.length; g++) _ += c[g];
      const x = o.morphTargetsRelative ? 1 : 1 - _;
      (l.getUniforms().setValue(n, "morphTargetBaseInfluence", x),
        l.getUniforms().setValue(n, "morphTargetInfluences", c));
    }
    (l.getUniforms().setValue(n, "morphTargetsTexture", h.texture, t),
      l.getUniforms().setValue(n, "morphTargetsTextureSize", h.size));
  }
  return { update: r };
}
function tM(n, e, t, i, s) {
  let r = new WeakMap();
  function a(c) {
    const u = s.render.frame,
      f = c.geometry,
      h = e.get(c, f);
    if (
      (r.get(h) !== u && (e.update(h), r.set(h, u)),
      c.isInstancedMesh &&
        (c.hasEventListener("dispose", l) === !1 && c.addEventListener("dispose", l),
        r.get(c) !== u &&
          (t.update(c.instanceMatrix, n.ARRAY_BUFFER),
          c.instanceColor !== null && t.update(c.instanceColor, n.ARRAY_BUFFER),
          r.set(c, u))),
      c.isSkinnedMesh)
    ) {
      const d = c.skeleton;
      r.get(d) !== u && (d.update(), r.set(d, u));
    }
    return h;
  }
  function o() {
    r = new WeakMap();
  }
  function l(c) {
    const u = c.target;
    (u.removeEventListener("dispose", l),
      i.releaseStatesOfObject(u),
      t.remove(u.instanceMatrix),
      u.instanceColor !== null && t.remove(u.instanceColor));
  }
  return { update: a, dispose: o };
}
const nM = {
  [Bf]: "LINEAR_TONE_MAPPING",
  [zf]: "REINHARD_TONE_MAPPING",
  [Hf]: "CINEON_TONE_MAPPING",
  [hc]: "ACES_FILMIC_TONE_MAPPING",
  [kf]: "AGX_TONE_MAPPING",
  [Vf]: "NEUTRAL_TONE_MAPPING",
  [Gf]: "CUSTOM_TONE_MAPPING",
};
function iM(n, e, t, i, s, r) {
  const a = new ei(e, t, {
    type: n,
    depthBuffer: s,
    stencilBuffer: r,
    samples: i ? 4 : 0,
    storeMultisampledDepthBuffer: !1,
    storeMultisampledStencilBuffer: !1,
    resolveDepthBuffer: !1,
    resolveStencilBuffer: !1,
  });
  let o = null,
    l = null,
    c = null;
  const u = new Tn();
  (u.setAttribute("position", new Ot([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)),
    u.setAttribute("uv", new Ot([0, 2, 0, 0, 2, 0], 2)));
  const f = new V_({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,
      fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,
      depthTest: !1,
      depthWrite: !1,
    }),
    h = new oi(u, f),
    d = new vd(-1, 1, 1, -1, 0, 1);
  let _ = null,
    x = null,
    g = !1,
    m,
    E = null,
    w = [],
    y = !1;
  ((this.setSize = function (C, b) {
    (a.setSize(C, b), o !== null && o.setSize(C, b), l !== null && l.setSize(C, b));
    for (let p = 0; p < w.length; p++) {
      const S = w[p];
      S.setSize && S.setSize(C, b);
    }
  }),
    (this.setEffects = function (C) {
      ((w = C), (y = w.length > 0 && w[0].isRenderPass === !0));
      const b = a.width,
        p = a.height;
      w.length > 0 &&
        o === null &&
        ((o = new ei(b, p, { type: ai, depthBuffer: !1, stencilBuffer: !1 })),
        (l = new ei(b, p, { type: ai, depthBuffer: !1, stencilBuffer: !1 })));
      const S = s === !0 && w.some((O) => O.needsDepthTexture === !0);
      S !== (a.depthTexture !== null) &&
        (S === !0 && c === null && ((c = new Gs(b, p)), r === !0 && ((c.format = Bi), (c.type = Hs))),
        a.dispose(),
        (a.depthTexture = S ? c : null),
        (a.resolveDepthBuffer = S),
        (a.storeMultisampledDepthBuffer = S));
      for (let O = 0; O < w.length; O++) {
        const R = w[O];
        (R.setSize && R.setSize(b, p), S && R.needsDepthTexture === !0 && R.setDepthTexture && R.setDepthTexture(c));
      }
    }),
    (this.begin = function (C, b) {
      if (g || (C.toneMapping === Ei && w.length === 0)) return !1;
      if (((E = b), b !== null)) {
        const p = b.width,
          S = b.height;
        (a.width !== p || a.height !== S) && this.setSize(p, S);
      }
      return (y === !1 && C.setRenderTarget(a), (m = C.toneMapping), (C.toneMapping = Ei), !0);
    }),
    (this.hasRenderPass = function () {
      return y;
    }),
    (this.end = function (C, b) {
      ((C.toneMapping = m), (g = !0));
      let p = a,
        S = o;
      for (let O = 0; O < w.length; O++) {
        const R = w[O];
        R.enabled !== !1 && (R.render(C, S, p, b), R.needsSwap !== !1 && ((p = S), (S = S === o ? l : o)));
      }
      if (_ !== C.outputColorSpace || x !== C.toneMapping) {
        ((_ = C.outputColorSpace),
          (x = C.toneMapping),
          (f.defines = {}),
          ft.getTransfer(_) === Mt && (f.defines.SRGB_TRANSFER = ""));
        const O = nM[x];
        (O && (f.defines[O] = ""), (f.needsUpdate = !0));
      }
      ((f.uniforms.tDiffuse.value = p.texture), C.setRenderTarget(E), C.render(h, d), (E = null), (g = !1));
    }),
    (this.isCompositing = function () {
      return g;
    }),
    (this.dispose = function () {
      (a.dispose(), o !== null && o.dispose(), l !== null && l.dispose(), u.dispose(), f.dispose());
    }));
}
const Ed = new ln(),
  bd = new Gs(1, 1),
  Td = new dd(1),
  Ad = new ad(),
  wd = new v_(),
  Rd = new fd(),
  ju = [],
  eh = [],
  th = new Float32Array(16),
  nh = new Float32Array(9),
  ih = new Float32Array(4);
function qs(n, e, t) {
  const i = n[0];
  if (i <= 0 || i > 0) return n;
  const s = e * t;
  let r = ju[s];
  if ((r === void 0 && ((r = new Float32Array(s)), (ju[s] = r)), e !== 0)) {
    i.toArray(r, 0);
    for (let a = 1, o = 0; a !== e; ++a) ((o += t), n[a].toArray(r, o));
  }
  return r;
}
function zt(n, e) {
  if (n.length !== e.length) return !1;
  for (let t = 0, i = n.length; t < i; t++) if (n[t] !== e[t]) return !1;
  return !0;
}
function Ht(n, e) {
  for (let t = 0, i = e.length; t < i; t++) n[t] = e[t];
}
function eo(n, e) {
  let t = eh[e];
  t === void 0 && ((t = new Int32Array(e)), (eh[e] = t));
  for (let i = 0; i !== e; ++i) t[i] = n.allocateTextureUnit();
  return t;
}
function sM(n, e) {
  const t = this.cache;
  t[0] !== e && (n.uniform1f(this.addr, e), (t[0] = e));
}
function rM(n, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (n.uniform2f(this.addr, e.x, e.y), (t[0] = e.x), (t[1] = e.y));
  else {
    if (zt(t, e)) return;
    (n.uniform2fv(this.addr, e), Ht(t, e));
  }
}
function aM(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) &&
      (n.uniform3f(this.addr, e.x, e.y, e.z), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z));
  else if (e.r !== void 0)
    (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) &&
      (n.uniform3f(this.addr, e.r, e.g, e.b), (t[0] = e.r), (t[1] = e.g), (t[2] = e.b));
  else {
    if (zt(t, e)) return;
    (n.uniform3fv(this.addr, e), Ht(t, e));
  }
}
function oM(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) &&
      (n.uniform4f(this.addr, e.x, e.y, e.z, e.w), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z), (t[3] = e.w));
  else {
    if (zt(t, e)) return;
    (n.uniform4fv(this.addr, e), Ht(t, e));
  }
}
function lM(n, e) {
  const t = this.cache,
    i = e.elements;
  if (i === void 0) {
    if (zt(t, e)) return;
    (n.uniformMatrix2fv(this.addr, !1, e), Ht(t, e));
  } else {
    if (zt(t, i)) return;
    (ih.set(i), n.uniformMatrix2fv(this.addr, !1, ih), Ht(t, i));
  }
}
function cM(n, e) {
  const t = this.cache,
    i = e.elements;
  if (i === void 0) {
    if (zt(t, e)) return;
    (n.uniformMatrix3fv(this.addr, !1, e), Ht(t, e));
  } else {
    if (zt(t, i)) return;
    (nh.set(i), n.uniformMatrix3fv(this.addr, !1, nh), Ht(t, i));
  }
}
function uM(n, e) {
  const t = this.cache,
    i = e.elements;
  if (i === void 0) {
    if (zt(t, e)) return;
    (n.uniformMatrix4fv(this.addr, !1, e), Ht(t, e));
  } else {
    if (zt(t, i)) return;
    (th.set(i), n.uniformMatrix4fv(this.addr, !1, th), Ht(t, i));
  }
}
function hM(n, e) {
  const t = this.cache;
  t[0] !== e && (n.uniform1i(this.addr, e), (t[0] = e));
}
function fM(n, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (n.uniform2i(this.addr, e.x, e.y), (t[0] = e.x), (t[1] = e.y));
  else {
    if (zt(t, e)) return;
    (n.uniform2iv(this.addr, e), Ht(t, e));
  }
}
function dM(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) &&
      (n.uniform3i(this.addr, e.x, e.y, e.z), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z));
  else {
    if (zt(t, e)) return;
    (n.uniform3iv(this.addr, e), Ht(t, e));
  }
}
function pM(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) &&
      (n.uniform4i(this.addr, e.x, e.y, e.z, e.w), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z), (t[3] = e.w));
  else {
    if (zt(t, e)) return;
    (n.uniform4iv(this.addr, e), Ht(t, e));
  }
}
function mM(n, e) {
  const t = this.cache;
  t[0] !== e && (n.uniform1ui(this.addr, e), (t[0] = e));
}
function gM(n, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (n.uniform2ui(this.addr, e.x, e.y), (t[0] = e.x), (t[1] = e.y));
  else {
    if (zt(t, e)) return;
    (n.uniform2uiv(this.addr, e), Ht(t, e));
  }
}
function _M(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) &&
      (n.uniform3ui(this.addr, e.x, e.y, e.z), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z));
  else {
    if (zt(t, e)) return;
    (n.uniform3uiv(this.addr, e), Ht(t, e));
  }
}
function vM(n, e) {
  const t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) &&
      (n.uniform4ui(this.addr, e.x, e.y, e.z, e.w), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z), (t[3] = e.w));
  else {
    if (zt(t, e)) return;
    (n.uniform4uiv(this.addr, e), Ht(t, e));
  }
}
function to(n) {
  return (n.version === 0 && ((n.compareFunction = ed), (n.needsUpdate = !0)), n);
}
function xM(n, e, t) {
  const i = this.cache,
    s = t.allocateTextureUnit();
  i[0] !== s && (n.uniform1i(this.addr, s), (i[0] = s));
  let r;
  (this.type === n.SAMPLER_2D_SHADOW ? (r = to(bd)) : (r = Ed), t.setTexture2D(e || r, s));
}
function MM(n, e, t) {
  const i = this.cache,
    s = t.allocateTextureUnit();
  (i[0] !== s && (n.uniform1i(this.addr, s), (i[0] = s)), t.setTexture3D(e || wd, s));
}
function SM(n, e, t) {
  const i = this.cache,
    s = t.allocateTextureUnit();
  i[0] !== s && (n.uniform1i(this.addr, s), (i[0] = s));
  let r;
  (this.type === n.SAMPLER_CUBE_SHADOW ? (r = to(Td)) : (r = Rd), t.setTextureCube(e || r, s));
}
function yM(n, e, t) {
  const i = this.cache,
    s = t.allocateTextureUnit();
  (i[0] !== s && (n.uniform1i(this.addr, s), (i[0] = s)), t.setTexture2DArray(e || Ad, s));
}
function EM(n) {
  switch (n) {
    case 5126:
      return sM;
    case 35664:
      return rM;
    case 35665:
      return aM;
    case 35666:
      return oM;
    case 35674:
      return lM;
    case 35675:
      return cM;
    case 35676:
      return uM;
    case 5124:
    case 35670:
      return hM;
    case 35667:
    case 35671:
      return fM;
    case 35668:
    case 35672:
      return dM;
    case 35669:
    case 35673:
      return pM;
    case 5125:
      return mM;
    case 36294:
      return gM;
    case 36295:
      return _M;
    case 36296:
      return vM;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return xM;
    case 35679:
    case 36299:
    case 36307:
      return MM;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return SM;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return yM;
  }
}
function bM(n, e) {
  n.uniform1fv(this.addr, e);
}
function TM(n, e) {
  const t = qs(e, this.size, 2);
  n.uniform2fv(this.addr, t);
}
function AM(n, e) {
  const t = qs(e, this.size, 3);
  n.uniform3fv(this.addr, t);
}
function wM(n, e) {
  const t = qs(e, this.size, 4);
  n.uniform4fv(this.addr, t);
}
function RM(n, e) {
  const t = qs(e, this.size, 4);
  n.uniformMatrix2fv(this.addr, !1, t);
}
function CM(n, e) {
  const t = qs(e, this.size, 9);
  n.uniformMatrix3fv(this.addr, !1, t);
}
function PM(n, e) {
  const t = qs(e, this.size, 16);
  n.uniformMatrix4fv(this.addr, !1, t);
}
function LM(n, e) {
  n.uniform1iv(this.addr, e);
}
function DM(n, e) {
  n.uniform2iv(this.addr, e);
}
function IM(n, e) {
  n.uniform3iv(this.addr, e);
}
function NM(n, e) {
  n.uniform4iv(this.addr, e);
}
function UM(n, e) {
  n.uniform1uiv(this.addr, e);
}
function FM(n, e) {
  n.uniform2uiv(this.addr, e);
}
function OM(n, e) {
  n.uniform3uiv(this.addr, e);
}
function BM(n, e) {
  n.uniform4uiv(this.addr, e);
}
function zM(n, e, t) {
  const i = this.cache,
    s = e.length,
    r = eo(t, s);
  zt(i, r) || (n.uniform1iv(this.addr, r), Ht(i, r));
  let a;
  this.type === n.SAMPLER_2D_SHADOW ? (a = to(bd)) : (a = Ed);
  for (let o = 0; o !== s; ++o) t.setTexture2D(e[o] || a, r[o]);
}
function HM(n, e, t) {
  const i = this.cache,
    s = e.length,
    r = eo(t, s);
  zt(i, r) || (n.uniform1iv(this.addr, r), Ht(i, r));
  for (let a = 0; a !== s; ++a) t.setTexture3D(e[a] || wd, r[a]);
}
function GM(n, e, t) {
  const i = this.cache,
    s = e.length,
    r = eo(t, s);
  zt(i, r) || (n.uniform1iv(this.addr, r), Ht(i, r));
  let a;
  this.type === n.SAMPLER_CUBE_SHADOW ? (a = to(Td)) : (a = Rd);
  for (let o = 0; o !== s; ++o) t.setTextureCube(e[o] || a, r[o]);
}
function kM(n, e, t) {
  const i = this.cache,
    s = e.length,
    r = eo(t, s);
  zt(i, r) || (n.uniform1iv(this.addr, r), Ht(i, r));
  for (let a = 0; a !== s; ++a) t.setTexture2DArray(e[a] || Ad, r[a]);
}
function VM(n) {
  switch (n) {
    case 5126:
      return bM;
    case 35664:
      return TM;
    case 35665:
      return AM;
    case 35666:
      return wM;
    case 35674:
      return RM;
    case 35675:
      return CM;
    case 35676:
      return PM;
    case 5124:
    case 35670:
      return LM;
    case 35667:
    case 35671:
      return DM;
    case 35668:
    case 35672:
      return IM;
    case 35669:
    case 35673:
      return NM;
    case 5125:
      return UM;
    case 36294:
      return FM;
    case 36295:
      return OM;
    case 36296:
      return BM;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return zM;
    case 35679:
    case 36299:
    case 36307:
      return HM;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return GM;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return kM;
  }
}
class WM {
  constructor(e, t, i) {
    ((this.id = e), (this.addr = i), (this.cache = []), (this.type = t.type), (this.setValue = EM(t.type)));
  }
}
class XM {
  constructor(e, t, i) {
    ((this.id = e),
      (this.addr = i),
      (this.cache = []),
      (this.type = t.type),
      (this.size = t.size),
      (this.setValue = VM(t.type)));
  }
}
class qM {
  constructor(e) {
    ((this.id = e), (this.seq = []), (this.map = {}));
  }
  setValue(e, t, i) {
    const s = this.seq;
    for (let r = 0, a = s.length; r !== a; ++r) {
      const o = s[r];
      o.setValue(e, t[o.id], i);
    }
  }
}
const Vo = /(\w+)(\])?(\[|\.)?/g;
function sh(n, e) {
  (n.seq.push(e), (n.map[e.id] = e));
}
function YM(n, e, t) {
  const i = n.name,
    s = i.length;
  for (Vo.lastIndex = 0; ; ) {
    const r = Vo.exec(i),
      a = Vo.lastIndex;
    let o = r[1];
    const l = r[2] === "]",
      c = r[3];
    if ((l && (o = o | 0), c === void 0 || (c === "[" && a + 2 === s))) {
      sh(t, c === void 0 ? new WM(o, n, e) : new XM(o, n, e));
      break;
    } else {
      let f = t.map[o];
      (f === void 0 && ((f = new qM(o)), sh(t, f)), (t = f));
    }
  }
}
class ba {
  constructor(e, t) {
    ((this.seq = []), (this.map = {}));
    const i = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let a = 0; a < i; ++a) {
      const o = e.getActiveUniform(t, a),
        l = e.getUniformLocation(t, o.name);
      YM(o, l, this);
    }
    const s = [],
      r = [];
    for (const a of this.seq)
      a.type === e.SAMPLER_2D_SHADOW || a.type === e.SAMPLER_CUBE_SHADOW || a.type === e.SAMPLER_2D_ARRAY_SHADOW
        ? s.push(a)
        : r.push(a);
    s.length > 0 && (this.seq = s.concat(r));
  }
  setValue(e, t, i, s) {
    const r = this.map[t];
    r !== void 0 && r.setValue(e, i, s);
  }
  setOptional(e, t, i) {
    const s = t[i];
    s !== void 0 && this.setValue(e, i, s);
  }
  static upload(e, t, i, s) {
    for (let r = 0, a = t.length; r !== a; ++r) {
      const o = t[r],
        l = i[o.id];
      l.needsUpdate !== !1 && o.setValue(e, l.value, s);
    }
  }
  static seqWithValue(e, t) {
    const i = [];
    for (let s = 0, r = e.length; s !== r; ++s) {
      const a = e[s];
      a.id in t && i.push(a);
    }
    return i;
  }
}
function rh(n, e, t) {
  const i = n.createShader(e);
  return (n.shaderSource(i, t), n.compileShader(i), i);
}
const $M = 37297;
let KM = 0;
function ZM(n, e) {
  const t = n.split(`
`),
    i = [],
    s = Math.max(e - 6, 0),
    r = Math.min(e + 6, t.length);
  for (let a = s; a < r; a++) {
    const o = a + 1;
    i.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
  }
  return i.join(`
`);
}
const ah = new tt();
function JM(n) {
  ft._getMatrix(ah, ft.workingColorSpace, n);
  const e = `mat3( ${ah.elements.map((t) => t.toFixed(4))} )`;
  switch (ft.getTransfer(n)) {
    case Oa:
      return [e, "LinearTransferOETF"];
    case Mt:
      return [e, "sRGBTransferOETF"];
    default:
      return (Ze("WebGLProgram: Unsupported color space: ", n), [e, "LinearTransferOETF"]);
  }
}
function oh(n, e, t) {
  const i = n.getShaderParameter(e, n.COMPILE_STATUS),
    r = (n.getShaderInfoLog(e) || "").trim();
  if (i && r === "") return "";
  const a = /ERROR: 0:(\d+)/.exec(r);
  if (a) {
    const o = parseInt(a[1]);
    return (
      t.toUpperCase() +
      `

` +
      r +
      `

` +
      ZM(n.getShaderSource(e), o)
    );
  } else return r;
}
function QM(n, e) {
  const t = JM(e);
  return [`vec4 ${n}( vec4 value ) {`, `	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`, "}"].join(`
`);
}
const jM = {
  [Bf]: "Linear",
  [zf]: "Reinhard",
  [Hf]: "Cineon",
  [hc]: "ACESFilmic",
  [kf]: "AgX",
  [Vf]: "Neutral",
  [Gf]: "Custom",
};
function eS(n, e) {
  const t = jM[e];
  return t === void 0
    ? (Ze("WebGLProgram: Unsupported toneMapping:", e),
      "vec3 " + n + "( vec3 color ) { return LinearToneMapping( color ); }")
    : "vec3 " + n + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const ha = new q();
function tS() {
  ft.getLuminanceCoefficients(ha);
  const n = ha.x.toFixed(4),
    e = ha.y.toFixed(4),
    t = ha.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,
    "	return dot( weights, rgb );",
    "}",
  ].join(`
`);
}
function nS(n) {
  return [
    n.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    n.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
  ].filter(ar).join(`
`);
}
function iS(n) {
  const e = [];
  for (const t in n) {
    const i = n[t];
    i !== !1 && e.push("#define " + t + " " + i);
  }
  return e.join(`
`);
}
function sS(n, e) {
  const t = {},
    i = n.getProgramParameter(e, n.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < i; s++) {
    const r = n.getActiveAttrib(e, s),
      a = r.name;
    let o = 1;
    (r.type === n.FLOAT_MAT2 && (o = 2),
      r.type === n.FLOAT_MAT3 && (o = 3),
      r.type === n.FLOAT_MAT4 && (o = 4),
      (t[a] = { type: r.type, location: n.getAttribLocation(e, a), locationSize: o }));
  }
  return t;
}
function ar(n) {
  return n !== "";
}
function lh(n, e) {
  const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return n
    .replace(/NUM_SUN_LIGHTS/g, e.numSunLights)
    .replace(/NUM_DIR_LIGHTS/g, e.numDirLights)
    .replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights)
    .replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps)
    .replace(/NUM_SPOT_LIGHT_COORDS/g, t)
    .replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights)
    .replace(/NUM_POINT_LIGHTS/g, e.numPointLights)
    .replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights)
    .replace(/NUM_SUN_LIGHT_SHADOWS/g, e.numSunLightShadows)
    .replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows)
    .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps)
    .replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows)
    .replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows)
    .replace(/NUM_LIGHT_PROBE_GRIDS/g, e.numLightProbeGrids);
}
function ch(n, e) {
  return n
    .replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes)
    .replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const rS = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Wl(n) {
  return n.replace(rS, aS);
}
function aS(n, e) {
  const t = rt[e];
  if (t === void 0) throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
  return Wl(t);
}
const oS =
  /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function uh(n) {
  return n.replace(oS, lS);
}
function lS(n, e, t, i) {
  let s = "";
  for (let r = parseInt(e); r < parseInt(t); r++)
    s += i.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function hh(n) {
  let e = `precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;
  return (
    n.precision === "highp"
      ? (e += `
#define HIGH_PRECISION`)
      : n.precision === "mediump"
        ? (e += `
#define MEDIUM_PRECISION`)
        : n.precision === "lowp" &&
          (e += `
#define LOW_PRECISION`),
    e
  );
}
const cS = { [xa]: "SHADOWMAP_TYPE_PCF", [rr]: "SHADOWMAP_TYPE_VSM" };
function uS(n) {
  return cS[n.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
const hS = { [Ar]: "ENVMAP_MODE_REFRACTION" };
function fS(n) {
  return n.envMap === !1 ? "ENVMAP_MODE_REFLECTION" : hS[n.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
const dS = { [Of]: "ENVMAP_BLENDING_MULTIPLY", [Fg]: "ENVMAP_BLENDING_MIX", [Og]: "ENVMAP_BLENDING_ADD" };
function pS(n) {
  return n.envMap === !1 ? "ENVMAP_BLENDING_NONE" : dS[n.combine] || "ENVMAP_BLENDING_NONE";
}
function mS(n, e, t, i) {
  const s = n.getContext(),
    r = t.defines;
  let a = t.vertexShader,
    o = t.fragmentShader;
  const l = uS(t),
    c = t.envMapPMREM === !0 ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE",
    u = fS(t),
    f = pS(t),
    h = nS(t),
    d = iS(r),
    _ = s.createProgram();
  let x,
    g,
    m = t.glslVersion
      ? "#version " +
        t.glslVersion +
        `
`
      : "";
  (t.isRawShaderMaterial
    ? ((x = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, d].filter(ar).join(`
`)),
      x.length > 0 &&
        (x += `
`),
      (g = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, d].filter(ar).join(`
`)),
      g.length > 0 &&
        (g += `
`))
    : ((x = [
        hh(t),
        "#define SHADER_TYPE " + t.shaderType,
        "#define SHADER_NAME " + t.shaderName,
        d,
        t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
        t.batching ? "#define USE_BATCHING" : "",
        t.batchingColor ? "#define USE_BATCHING_COLOR" : "",
        t.instancing ? "#define USE_INSTANCING" : "",
        t.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
        t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
        t.useFog && t.fog ? "#define USE_FOG" : "",
        t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
        t.map ? "#define USE_MAP" : "",
        t.envMap ? "#define USE_ENVMAP" : "",
        t.envMap ? "#define " + u : "",
        t.lightMap ? "#define USE_LIGHTMAP" : "",
        t.aoMap ? "#define USE_AOMAP" : "",
        t.bumpMap ? "#define USE_BUMPMAP" : "",
        t.normalMap ? "#define USE_NORMALMAP" : "",
        t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
        t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        t.anisotropy ? "#define USE_ANISOTROPY" : "",
        t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "",
        t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        t.specularMap ? "#define USE_SPECULARMAP" : "",
        t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        t.metalnessMap ? "#define USE_METALNESSMAP" : "",
        t.alphaMap ? "#define USE_ALPHAMAP" : "",
        t.alphaHash ? "#define USE_ALPHAHASH" : "",
        t.transmission ? "#define USE_TRANSMISSION" : "",
        t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        t.mapUv ? "#define MAP_UV " + t.mapUv : "",
        t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
        t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "",
        t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "",
        t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
        t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "",
        t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "",
        t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "",
        t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "",
        t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
        t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "",
        t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
        t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "",
        t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "",
        t.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + t.diffuseRoughnessMapUv : "",
        t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "",
        t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "",
        t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "",
        t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "",
        t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "",
        t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "",
        t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "",
        t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "",
        t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "",
        t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
        t.vertexNormals ? "#define HAS_NORMAL" : "",
        t.vertexColors ? "#define USE_COLOR" : "",
        t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        t.vertexUv1s ? "#define USE_UV1" : "",
        t.vertexUv2s ? "#define USE_UV2" : "",
        t.vertexUv3s ? "#define USE_UV3" : "",
        t.pointsUvs ? "#define USE_POINTS_UV" : "",
        t.flatShading ? "#define FLAT_SHADED" : "",
        t.skinning ? "#define USE_SKINNING" : "",
        t.morphTargets ? "#define USE_MORPHTARGETS" : "",
        t.morphNormals && t.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
        t.morphColors ? "#define USE_MORPHCOLORS" : "",
        t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "",
        t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "",
        t.doubleSided ? "#define DOUBLE_SIDED" : "",
        t.flipSided ? "#define FLIP_SIDED" : "",
        t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        t.shadowMapEnabled ? "#define " + l : "",
        t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
        t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
        t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
        "uniform mat4 modelMatrix;",
        "uniform mat4 modelViewMatrix;",
        "uniform mat4 projectionMatrix;",
        "uniform mat4 viewMatrix;",
        "uniform mat3 normalMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        "#ifdef USE_INSTANCING",
        "	attribute mat4 instanceMatrix;",
        "#endif",
        "#ifdef USE_INSTANCING_COLOR",
        "	attribute vec3 instanceColor;",
        "#endif",
        "#ifdef USE_INSTANCING_MORPH",
        "	uniform sampler2D morphTexture;",
        "#endif",
        "attribute vec3 position;",
        "attribute vec3 normal;",
        "attribute vec2 uv;",
        "#ifdef USE_UV1",
        "	attribute vec2 uv1;",
        "#endif",
        "#ifdef USE_UV2",
        "	attribute vec2 uv2;",
        "#endif",
        "#ifdef USE_UV3",
        "	attribute vec2 uv3;",
        "#endif",
        "#ifdef USE_TANGENT",
        "	attribute vec4 tangent;",
        "#endif",
        "#if defined( USE_COLOR_ALPHA )",
        "	attribute vec4 color;",
        "#elif defined( USE_COLOR )",
        "	attribute vec3 color;",
        "#endif",
        "#ifdef USE_SKINNING",
        "	attribute vec4 skinIndex;",
        "	attribute vec4 skinWeight;",
        "#endif",
        `
`,
      ].filter(ar).join(`
`)),
      (g = [
        hh(t),
        "#define SHADER_TYPE " + t.shaderType,
        "#define SHADER_NAME " + t.shaderName,
        d,
        t.useFog && t.fog ? "#define USE_FOG" : "",
        t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
        t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
        t.map ? "#define USE_MAP" : "",
        t.matcap ? "#define USE_MATCAP" : "",
        t.envMap ? "#define USE_ENVMAP" : "",
        t.envMap ? "#define " + c : "",
        t.envMap ? "#define " + u : "",
        t.envMap ? "#define " + f : "",
        t.envMapPMREM ? "#define ENVMAP_MAX_LOD " + t.envMapMaxLod + ".0" : "",
        t.envMapPMREM ? "#define ENVMAP_SIZE " + t.envMapSize + ".0" : "",
        t.lightMap ? "#define USE_LIGHTMAP" : "",
        t.aoMap ? "#define USE_AOMAP" : "",
        t.bumpMap ? "#define USE_BUMPMAP" : "",
        t.normalMap ? "#define USE_NORMALMAP" : "",
        t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "",
        t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        t.anisotropy ? "#define USE_ANISOTROPY" : "",
        t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        t.clearcoat ? "#define USE_CLEARCOAT" : "",
        t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        t.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "",
        t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "",
        t.dispersion ? "#define USE_DISPERSION" : "",
        t.retroreflection ? "#define USE_RETROREFLECTION" : "",
        t.iridescence ? "#define USE_IRIDESCENCE" : "",
        t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        t.specularMap ? "#define USE_SPECULARMAP" : "",
        t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        t.metalnessMap ? "#define USE_METALNESSMAP" : "",
        t.alphaMap ? "#define USE_ALPHAMAP" : "",
        t.alphaTest ? "#define USE_ALPHATEST" : "",
        t.alphaHash ? "#define USE_ALPHAHASH" : "",
        t.sheen ? "#define USE_SHEEN" : "",
        t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        t.transmission ? "#define USE_TRANSMISSION" : "",
        t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
        t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "",
        t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "",
        t.vertexUv1s ? "#define USE_UV1" : "",
        t.vertexUv2s ? "#define USE_UV2" : "",
        t.vertexUv3s ? "#define USE_UV3" : "",
        t.pointsUvs ? "#define USE_POINTS_UV" : "",
        t.gradientMap ? "#define USE_GRADIENTMAP" : "",
        t.flatShading ? "#define FLAT_SHADED" : "",
        t.doubleSided ? "#define DOUBLE_SIDED" : "",
        t.flipSided ? "#define FLIP_SIDED" : "",
        t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        t.shadowMapEnabled ? "#define " + l : "",
        t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
        t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
        t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
        t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
        t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
        "uniform mat4 viewMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        t.toneMapping !== Ei ? "#define TONE_MAPPING" : "",
        t.toneMapping !== Ei ? rt.tonemapping_pars_fragment : "",
        t.toneMapping !== Ei ? eS("toneMapping", t.toneMapping) : "",
        t.dithering ? "#define DITHERING" : "",
        t.opaque ? "#define OPAQUE" : "",
        rt.colorspace_pars_fragment,
        QM("linearToOutputTexel", t.outputColorSpace),
        tS(),
        t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
        `
`,
      ].filter(ar).join(`
`))),
    (a = Wl(a)),
    (a = lh(a, t)),
    (a = ch(a, t)),
    (o = Wl(o)),
    (o = lh(o, t)),
    (o = ch(o, t)),
    (a = uh(a)),
    (o = uh(o)),
    t.isRawShaderMaterial !== !0 &&
      ((m = `#version 300 es
`),
      (x =
        [h, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) +
        `
` +
        x),
      (g =
        [
          "#define varying in",
          t.glslVersion === Mu ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
          t.glslVersion === Mu ? "" : "#define gl_FragColor pc_fragColor",
          "#define gl_FragDepthEXT gl_FragDepth",
          "#define texture2D texture",
          "#define textureCube texture",
          "#define texture2DProj textureProj",
          "#define texture2DLodEXT textureLod",
          "#define texture2DProjLodEXT textureProjLod",
          "#define textureCubeLodEXT textureLod",
          "#define texture2DGradEXT textureGrad",
          "#define texture2DProjGradEXT textureProjGrad",
          "#define textureCubeGradEXT textureGrad",
        ].join(`
`) +
        `
` +
        g)));
  const E = m + x + a,
    w = m + g + o,
    y = rh(s, s.VERTEX_SHADER, E),
    C = rh(s, s.FRAGMENT_SHADER, w);
  (s.attachShader(_, y),
    s.attachShader(_, C),
    t.index0AttributeName !== void 0
      ? s.bindAttribLocation(_, 0, t.index0AttributeName)
      : t.hasPositionAttribute === !0 && s.bindAttribLocation(_, 0, "position"),
    s.linkProgram(_));
  function b(R) {
    if (n.debug.checkShaderErrors) {
      const I = s.getProgramInfoLog(_) || "",
        G = s.getShaderInfoLog(y) || "",
        X = s.getShaderInfoLog(C) || "",
        L = I.trim(),
        Y = G.trim(),
        Q = X.trim();
      let B = !0,
        k = !0;
      if (s.getProgramParameter(_, s.LINK_STATUS) === !1)
        if (((B = !1), typeof n.debug.onShaderError == "function")) n.debug.onShaderError(s, _, y, C);
        else {
          const U = oh(s, y, "vertex"),
            V = oh(s, C, "fragment");
          gt(
            "WebGLProgram: Shader Error " +
              s.getError() +
              " - VALIDATE_STATUS " +
              s.getProgramParameter(_, s.VALIDATE_STATUS) +
              `

Material Name: ` +
              R.name +
              `
Material Type: ` +
              R.type +
              `

Program Info Log: ` +
              L +
              `
` +
              U +
              `
` +
              V,
          );
        }
      else L !== "" ? Ze("WebGLProgram: Program Info Log:", L) : (Y === "" || Q === "") && (k = !1);
      k &&
        (R.diagnostics = {
          runnable: B,
          programLog: L,
          vertexShader: { log: Y, prefix: x },
          fragmentShader: { log: Q, prefix: g },
        });
    }
    (s.deleteShader(y), s.deleteShader(C), (p = new ba(s, _)), (S = sS(s, _)));
  }
  let p;
  this.getUniforms = function () {
    return (p === void 0 && b(this), p);
  };
  let S;
  this.getAttributes = function () {
    return (S === void 0 && b(this), S);
  };
  let O = t.rendererExtensionParallelShaderCompile === !1;
  return (
    (this.isReady = function () {
      return (O === !1 && (O = s.getProgramParameter(_, $M)), O);
    }),
    (this.destroy = function () {
      (i.releaseStatesOfProgram(this), s.deleteProgram(_), (this.program = void 0));
    }),
    (this.type = t.shaderType),
    (this.name = t.shaderName),
    (this.id = KM++),
    (this.cacheKey = e),
    (this.usedTimes = 1),
    (this.program = _),
    (this.vertexShader = y),
    (this.fragmentShader = C),
    this
  );
}
let gS = 0;
class _S {
  constructor() {
    ((this.shaderCache = new Map()), (this.materialCache = new Map()));
  }
  update(e, t, i) {
    const s = this._getShaderCacheForMaterial(e);
    return (s.has(t) === !1 && (s.add(t), t.usedTimes++), s.has(i) === !1 && (s.add(i), i.usedTimes++), this);
  }
  remove(e) {
    const t = this.materialCache.get(e);
    for (const i of t) (i.usedTimes--, i.usedTimes === 0 && this.shaderCache.delete(i.code));
    return (this.materialCache.delete(e), this);
  }
  getVertexShaderStage(e) {
    return this._getShaderStage(e.vertexShader);
  }
  getFragmentShaderStage(e) {
    return this._getShaderStage(e.fragmentShader);
  }
  dispose() {
    (this.shaderCache.clear(), this.materialCache.clear());
  }
  _getShaderCacheForMaterial(e) {
    const t = this.materialCache;
    let i = t.get(e);
    return (i === void 0 && ((i = new Set()), t.set(e, i)), i);
  }
  _getShaderStage(e) {
    const t = this.shaderCache;
    let i = t.get(e);
    return (i === void 0 && ((i = new vS(e)), t.set(e, i)), i);
  }
}
class vS {
  constructor(e) {
    ((this.id = gS++), (this.code = e), (this.usedTimes = 0));
  }
}
function xS(n) {
  return n === hs || n === Na || n === Ua;
}
function MS(n, e, t, i, s, r) {
  const a = new od(),
    o = new _S(),
    l = new Set(),
    c = [],
    u = new Map(),
    f = i.logarithmicDepthBuffer,
    h = {
      MeshDepthMaterial: "depth",
      MeshDistanceMaterial: "distance",
      MeshNormalMaterial: "normal",
      MeshBasicMaterial: "basic",
      MeshLambertMaterial: "lambert",
      MeshPhongMaterial: "phong",
      MeshToonMaterial: "toon",
      MeshStandardMaterial: "physical",
      MeshPhysicalMaterial: "physical",
      MeshMatcapMaterial: "matcap",
      LineBasicMaterial: "basic",
      LineDashedMaterial: "dashed",
      PointsMaterial: "points",
      ShadowMaterial: "shadow",
      SpriteMaterial: "sprite",
    };
  function d(p) {
    return (l.add(p), p === 0 ? "uv" : `uv${p}`);
  }
  function _(p, S, O, R, I, G) {
    const X = R.fog,
      L = I.geometry,
      Y = p.isMeshStandardMaterial || p.isMeshLambertMaterial || p.isMeshPhongMaterial ? R.environment : null,
      Q = p.isMeshStandardMaterial || (p.isMeshLambertMaterial && !p.envMap) || (p.isMeshPhongMaterial && !p.envMap),
      B = e.get(p.envMap || Y, Q),
      k = h[p.type];
    let U = i.precision;
    p.precision !== null &&
      ((U = i.getMaxPrecision(p.precision)),
      U !== p.precision && Ze("WebGLProgram.getParameters:", p.precision, "not supported, using", U, "instead."));
    const V = L.morphAttributes.position || L.morphAttributes.normal || L.morphAttributes.color,
      ue = V !== void 0 ? V.length : 0;
    let xe = 0;
    (L.morphAttributes.position !== void 0 && (xe = 1),
      L.morphAttributes.normal !== void 0 && (xe = 2),
      L.morphAttributes.color !== void 0 && (xe = 3));
    let Be, re, Ae, De;
    if (k) {
      const ge = Yn[k];
      ((Be = ge.vertexShader), (re = ge.fragmentShader));
    } else {
      ((Be = p.vertexShader), (re = p.fragmentShader));
      const ge = o.getVertexShaderStage(p),
        Ue = o.getFragmentShaderStage(p);
      (o.update(p, ge, Ue), (Ae = ge.id), (De = Ue.id));
    }
    const We = n.getRenderTarget(),
      Le = n.state.buffers.depth.getReversed(),
      Ye = I.isInstancedMesh === !0,
      yt = I.isBatchedMesh === !0,
      T = !!p.map,
      N = !!p.matcap,
      K = !!B,
      ee = K && B.isPMREMTexture === !0,
      se = !!p.aoMap,
      ae = !!p.lightMap,
      ve = !!p.bumpMap && p.wireframe === !1,
      de = !!p.normalMap,
      _e = !!p.displacementMap,
      oe = !!p.emissiveMap,
      Ie = !!p.metalnessMap,
      ye = !!p.roughnessMap,
      Ne = p.anisotropy > 0,
      P = p.clearcoat > 0,
      Je = p.diffuseRoughness > 0,
      $e = p.dispersion > 0,
      ze = p.retroreflectivity > 0,
      pe = p.iridescence > 0,
      ot = p.sheen > 0,
      He = p.transmission > 0,
      qe = Ne && !!p.anisotropyMap,
      A = P && !!p.clearcoatMap,
      v = P && !!p.clearcoatNormalMap,
      W = P && !!p.clearcoatRoughnessMap,
      fe = Je && !!p.diffuseRoughnessMap,
      he = pe && !!p.iridescenceMap,
      Se = pe && !!p.iridescenceThicknessMap,
      we = ot && !!p.sheenColorMap,
      ne = ot && !!p.sheenRoughnessMap,
      le = !!p.specularMap,
      Ee = !!p.specularColorMap,
      F = !!p.specularIntensityMap,
      ce = He && !!p.transmissionMap,
      te = He && !!p.thicknessMap,
      be = !!p.gradientMap,
      Me = !!p.alphaMap,
      Te = p.alphaTest > 0,
      J = !!p.alphaHash,
      D = !!p.extensions;
    let ie = Ei;
    p.toneMapped && (We === null || We.isXRRenderTarget === !0) && (ie = n.toneMapping);
    const me = ee ? (B.isCompressedCubeTexture ? B.image[0].mipmaps : B.mipmaps) : null,
      Pe = {
        shaderID: k,
        shaderType: p.type,
        shaderName: p.name,
        vertexShader: Be,
        fragmentShader: re,
        defines: p.defines,
        customVertexShaderID: Ae,
        customFragmentShaderID: De,
        isRawShaderMaterial: p.isRawShaderMaterial === !0,
        glslVersion: p.glslVersion,
        precision: U,
        batching: yt,
        batchingColor: yt && I._colorsTexture !== null,
        instancing: Ye,
        instancingColor: Ye && I.instanceColor !== null,
        instancingMorph: Ye && I.morphTexture !== null,
        outputColorSpace:
          We === null ? n.outputColorSpace : We.isXRRenderTarget === !0 ? We.texture.colorSpace : ft.workingColorSpace,
        alphaToCoverage: !!p.alphaToCoverage,
        map: T,
        matcap: N,
        envMap: K,
        envMapMode: K && B.mapping,
        envMapPMREM: ee,
        envMapMaxLod: ee ? me.length - 1 : null,
        envMapSize: ee ? me[0].width : null,
        aoMap: se,
        lightMap: ae,
        bumpMap: ve,
        normalMap: de,
        displacementMap: _e,
        emissiveMap: oe,
        normalMapObjectSpace: de && p.normalMapType === Hg,
        normalMapTangentSpace: de && p.normalMapType === kl,
        packedNormalMap: de && p.normalMapType === kl && xS(p.normalMap.format),
        metalnessMap: Ie,
        roughnessMap: ye,
        anisotropy: Ne,
        anisotropyMap: qe,
        clearcoat: P,
        clearcoatMap: A,
        clearcoatNormalMap: v,
        clearcoatRoughnessMap: W,
        diffuseRoughness: Je,
        diffuseRoughnessMap: fe,
        dispersion: $e,
        retroreflection: ze,
        iridescence: pe,
        iridescenceMap: he,
        iridescenceThicknessMap: Se,
        sheen: ot,
        sheenColorMap: we,
        sheenRoughnessMap: ne,
        specularMap: le,
        specularColorMap: Ee,
        specularIntensityMap: F,
        transmission: He,
        transmissionMap: ce,
        thicknessMap: te,
        gradientMap: be,
        opaque: p.transparent === !1 && p.blending === mr && p.alphaToCoverage === !1,
        alphaMap: Me,
        alphaTest: Te,
        alphaHash: J,
        combine: p.combine,
        mapUv: T && d(p.map.channel),
        aoMapUv: se && d(p.aoMap.channel),
        lightMapUv: ae && d(p.lightMap.channel),
        bumpMapUv: ve && d(p.bumpMap.channel),
        normalMapUv: de && d(p.normalMap.channel),
        displacementMapUv: _e && d(p.displacementMap.channel),
        emissiveMapUv: oe && d(p.emissiveMap.channel),
        metalnessMapUv: Ie && d(p.metalnessMap.channel),
        roughnessMapUv: ye && d(p.roughnessMap.channel),
        anisotropyMapUv: qe && d(p.anisotropyMap.channel),
        clearcoatMapUv: A && d(p.clearcoatMap.channel),
        clearcoatNormalMapUv: v && d(p.clearcoatNormalMap.channel),
        clearcoatRoughnessMapUv: W && d(p.clearcoatRoughnessMap.channel),
        diffuseRoughnessMapUv: fe && d(p.diffuseRoughnessMap.channel),
        iridescenceMapUv: he && d(p.iridescenceMap.channel),
        iridescenceThicknessMapUv: Se && d(p.iridescenceThicknessMap.channel),
        sheenColorMapUv: we && d(p.sheenColorMap.channel),
        sheenRoughnessMapUv: ne && d(p.sheenRoughnessMap.channel),
        specularMapUv: le && d(p.specularMap.channel),
        specularColorMapUv: Ee && d(p.specularColorMap.channel),
        specularIntensityMapUv: F && d(p.specularIntensityMap.channel),
        transmissionMapUv: ce && d(p.transmissionMap.channel),
        thicknessMapUv: te && d(p.thicknessMap.channel),
        alphaMapUv: Me && d(p.alphaMap.channel),
        vertexTangents: !!L.attributes.tangent && (de || Ne),
        vertexNormals: !!L.attributes.normal,
        vertexColors: p.vertexColors,
        vertexAlphas: p.vertexColors === !0 && !!L.attributes.color && L.attributes.color.itemSize === 4,
        pointsUvs: I.isPoints === !0 && !!L.attributes.uv && (T || Me),
        fog: !!X,
        useFog: p.fog === !0,
        fogExp2: !!X && X.isFogExp2,
        flatShading:
          p.wireframe === !1 &&
          (p.flatShading === !0 ||
            (L.attributes.normal === void 0 &&
              de === !1 &&
              (p.isMeshLambertMaterial ||
                p.isMeshPhongMaterial ||
                p.isMeshStandardMaterial ||
                p.isMeshPhysicalMaterial))),
        sizeAttenuation: p.sizeAttenuation === !0,
        logarithmicDepthBuffer: f,
        reversedDepthBuffer: Le,
        skinning: I.isSkinnedMesh === !0,
        hasPositionAttribute: L.attributes.position !== void 0,
        morphTargets: L.morphAttributes.position !== void 0,
        morphNormals: L.morphAttributes.normal !== void 0,
        morphColors: L.morphAttributes.color !== void 0,
        morphTargetsCount: ue,
        morphTextureStride: xe,
        numSunLights: S.sun.length,
        numDirLights: S.directional.length,
        numPointLights: S.point.length,
        numSpotLights: S.spot.length,
        numSpotLightMaps: S.spotLightMap.length,
        numRectAreaLights: S.rectArea.length,
        numHemiLights: S.hemi.length,
        numSunLightShadows: S.sunShadowMap.length,
        numDirLightShadows: S.directionalShadowMap.length,
        numPointLightShadows: S.pointShadowMap.length,
        numSpotLightShadows: S.spotShadowMap.length,
        numSpotLightShadowsWithMaps: S.numSpotLightShadowsWithMaps,
        numLightProbes: S.numLightProbes,
        numLightProbeGrids: G.filter((ge) => ge.texture !== null).length,
        numClippingPlanes: r.numPlanes,
        numClipIntersection: r.numIntersection,
        dithering: p.dithering,
        shadowMapEnabled: n.shadowMap.enabled && O.length > 0,
        shadowMapType: n.shadowMap.type,
        toneMapping: ie,
        decodeVideoTexture: T && p.map.isVideoTexture === !0 && ft.getTransfer(p.map.colorSpace) === Mt,
        decodeVideoTextureEmissive:
          oe && p.emissiveMap.isVideoTexture === !0 && ft.getTransfer(p.emissiveMap.colorSpace) === Mt,
        premultipliedAlpha: p.premultipliedAlpha,
        doubleSided: p.side === Kn,
        flipSided: p.side === hn,
        useDepthPacking: p.depthPacking >= 0,
        depthPacking: p.depthPacking || 0,
        index0AttributeName: p.index0AttributeName,
        extensionClipCullDistance: D && p.extensions.clipCullDistance === !0 && t.has("WEBGL_clip_cull_distance"),
        extensionMultiDraw: ((D && p.extensions.multiDraw === !0) || yt) && t.has("WEBGL_multi_draw"),
        rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"),
        customProgramCacheKey: p.customProgramCacheKey(),
      };
    return ((Pe.vertexUv1s = l.has(1)), (Pe.vertexUv2s = l.has(2)), (Pe.vertexUv3s = l.has(3)), l.clear(), Pe);
  }
  function x(p) {
    const S = [];
    if (
      (p.shaderID ? S.push(p.shaderID) : (S.push(p.customVertexShaderID), S.push(p.customFragmentShaderID)),
      p.defines !== void 0)
    )
      for (const O in p.defines) (S.push(O), S.push(p.defines[O]));
    return (
      p.isRawShaderMaterial === !1 && (g(S, p), m(S, p), S.push(n.outputColorSpace)),
      S.push(p.customProgramCacheKey),
      S.join()
    );
  }
  function g(p, S) {
    (p.push(S.precision),
      p.push(S.outputColorSpace),
      p.push(S.envMapMode),
      p.push(S.envMapPMREM),
      p.push(S.envMapMaxLod),
      p.push(S.envMapSize),
      p.push(S.mapUv),
      p.push(S.alphaMapUv),
      p.push(S.lightMapUv),
      p.push(S.aoMapUv),
      p.push(S.bumpMapUv),
      p.push(S.normalMapUv),
      p.push(S.displacementMapUv),
      p.push(S.emissiveMapUv),
      p.push(S.metalnessMapUv),
      p.push(S.roughnessMapUv),
      p.push(S.anisotropyMapUv),
      p.push(S.clearcoatMapUv),
      p.push(S.clearcoatNormalMapUv),
      p.push(S.clearcoatRoughnessMapUv),
      p.push(S.diffuseRoughnessMapUv),
      p.push(S.iridescenceMapUv),
      p.push(S.iridescenceThicknessMapUv),
      p.push(S.sheenColorMapUv),
      p.push(S.sheenRoughnessMapUv),
      p.push(S.specularMapUv),
      p.push(S.specularColorMapUv),
      p.push(S.specularIntensityMapUv),
      p.push(S.transmissionMapUv),
      p.push(S.thicknessMapUv),
      p.push(S.combine),
      p.push(S.fogExp2),
      p.push(S.sizeAttenuation),
      p.push(S.morphTargetsCount),
      p.push(S.numSunLights),
      p.push(S.numDirLights),
      p.push(S.numPointLights),
      p.push(S.numSpotLights),
      p.push(S.numSpotLightMaps),
      p.push(S.numHemiLights),
      p.push(S.numRectAreaLights),
      p.push(S.numSunLightShadows),
      p.push(S.numDirLightShadows),
      p.push(S.numPointLightShadows),
      p.push(S.numSpotLightShadows),
      p.push(S.numSpotLightShadowsWithMaps),
      p.push(S.numLightProbes),
      p.push(S.numLightProbeGrids),
      p.push(S.shadowMapType),
      p.push(S.toneMapping),
      p.push(S.numClippingPlanes),
      p.push(S.numClipIntersection),
      p.push(S.depthPacking));
  }
  function m(p, S) {
    (a.disableAll(),
      S.instancing && a.enable(0),
      S.instancingColor && a.enable(1),
      S.instancingMorph && a.enable(2),
      S.matcap && a.enable(3),
      S.envMap && a.enable(4),
      S.normalMapObjectSpace && a.enable(5),
      S.normalMapTangentSpace && a.enable(6),
      S.clearcoat && a.enable(7),
      S.iridescence && a.enable(8),
      S.alphaTest && a.enable(9),
      S.vertexColors && a.enable(10),
      S.vertexAlphas && a.enable(11),
      S.vertexUv1s && a.enable(12),
      S.vertexUv2s && a.enable(13),
      S.vertexUv3s && a.enable(14),
      S.vertexTangents && a.enable(15),
      S.anisotropy && a.enable(16),
      S.alphaHash && a.enable(17),
      S.batching && a.enable(18),
      S.dispersion && a.enable(19),
      S.retroreflection && a.enable(24),
      S.diffuseRoughness && a.enable(25),
      S.batchingColor && a.enable(20),
      S.gradientMap && a.enable(21),
      S.packedNormalMap && a.enable(22),
      S.vertexNormals && a.enable(23),
      p.push(a.mask),
      a.disableAll(),
      S.fog && a.enable(0),
      S.useFog && a.enable(1),
      S.flatShading && a.enable(2),
      S.logarithmicDepthBuffer && a.enable(3),
      S.reversedDepthBuffer && a.enable(4),
      S.skinning && a.enable(5),
      S.morphTargets && a.enable(6),
      S.morphNormals && a.enable(7),
      S.morphColors && a.enable(8),
      S.premultipliedAlpha && a.enable(9),
      S.shadowMapEnabled && a.enable(10),
      S.doubleSided && a.enable(11),
      S.flipSided && a.enable(12),
      S.useDepthPacking && a.enable(13),
      S.dithering && a.enable(14),
      S.transmission && a.enable(15),
      S.sheen && a.enable(16),
      S.opaque && a.enable(17),
      S.pointsUvs && a.enable(18),
      S.decodeVideoTexture && a.enable(19),
      S.decodeVideoTextureEmissive && a.enable(20),
      S.alphaToCoverage && a.enable(21),
      S.numLightProbeGrids > 0 && a.enable(22),
      S.hasPositionAttribute && a.enable(23),
      p.push(a.mask));
  }
  function E(p) {
    const S = h[p.type];
    let O;
    if (S) {
      const R = Yn[S];
      O = H_.clone(R.uniforms);
    } else O = p.uniforms;
    return O;
  }
  function w(p, S) {
    let O = u.get(S);
    return (O !== void 0 ? ++O.usedTimes : ((O = new mS(n, S, p, s)), c.push(O), u.set(S, O)), O);
  }
  function y(p) {
    if (--p.usedTimes === 0) {
      const S = c.indexOf(p);
      ((c[S] = c[c.length - 1]), c.pop(), u.delete(p.cacheKey), p.destroy());
    }
  }
  function C(p) {
    o.remove(p);
  }
  function b() {
    o.dispose();
  }
  return {
    getParameters: _,
    getProgramCacheKey: x,
    getUniforms: E,
    acquireProgram: w,
    releaseProgram: y,
    releaseShaderCache: C,
    programs: c,
    dispose: b,
  };
}
function SS() {
  let n = new WeakMap();
  function e(a) {
    return n.has(a);
  }
  function t(a) {
    let o = n.get(a);
    return (o === void 0 && ((o = {}), n.set(a, o)), o);
  }
  function i(a) {
    n.delete(a);
  }
  function s(a, o, l) {
    n.get(a)[o] = l;
  }
  function r() {
    n = new WeakMap();
  }
  return { has: e, get: t, remove: i, update: s, dispose: r };
}
function yS(n, e) {
  return n.groupOrder !== e.groupOrder
    ? n.groupOrder - e.groupOrder
    : n.renderOrder !== e.renderOrder
      ? n.renderOrder - e.renderOrder
      : n.material.id !== e.material.id
        ? n.material.id - e.material.id
        : n.materialVariant !== e.materialVariant
          ? n.materialVariant - e.materialVariant
          : n.z !== e.z
            ? n.z - e.z
            : n.id - e.id;
}
function fh(n, e) {
  return n.groupOrder !== e.groupOrder
    ? n.groupOrder - e.groupOrder
    : n.renderOrder !== e.renderOrder
      ? n.renderOrder - e.renderOrder
      : n.z !== e.z
        ? e.z - n.z
        : n.id - e.id;
}
function dh() {
  const n = [];
  let e = 0;
  const t = [],
    i = [],
    s = [];
  function r() {
    ((e = 0), (t.length = 0), (i.length = 0), (s.length = 0));
  }
  function a(h) {
    let d = 0;
    return (h.isInstancedMesh && (d += 2), h.isSkinnedMesh && (d += 1), d);
  }
  function o(h, d, _, x, g, m) {
    let E = n[e];
    return (
      E === void 0
        ? ((E = {
            id: h.id,
            object: h,
            geometry: d,
            material: _,
            materialVariant: a(h),
            groupOrder: x,
            renderOrder: h.renderOrder,
            z: g,
            group: m,
          }),
          (n[e] = E))
        : ((E.id = h.id),
          (E.object = h),
          (E.geometry = d),
          (E.material = _),
          (E.materialVariant = a(h)),
          (E.groupOrder = x),
          (E.renderOrder = h.renderOrder),
          (E.z = g),
          (E.group = m)),
      e++,
      E
    );
  }
  function l(h, d, _, x, g, m, E) {
    E.reversedDepth === !0 && (g = -g);
    const w = o(h, d, _, x, g, m);
    _.transmission > 0 ? i.push(w) : _.transparent === !0 ? s.push(w) : t.push(w);
  }
  function c(h, d, _, x, g, m) {
    const E = o(h, d, _, x, g, m);
    _.transmission > 0 ? i.unshift(E) : _.transparent === !0 ? s.unshift(E) : t.unshift(E);
  }
  function u(h, d) {
    (t.length > 1 && t.sort(h || yS), i.length > 1 && i.sort(d || fh), s.length > 1 && s.sort(d || fh));
  }
  function f() {
    for (let h = e, d = n.length; h < d; h++) {
      const _ = n[h];
      if (_.id === null) break;
      ((_.id = null), (_.object = null), (_.geometry = null), (_.material = null), (_.group = null));
    }
  }
  return { opaque: t, transmissive: i, transparent: s, init: r, push: l, unshift: c, finish: f, sort: u };
}
function ES() {
  let n = new WeakMap();
  function e(i, s) {
    const r = n.get(i);
    let a;
    return (
      r === void 0 ? ((a = new dh()), n.set(i, [a])) : s >= r.length ? ((a = new dh()), r.push(a)) : (a = r[s]),
      a
    );
  }
  function t() {
    n = new WeakMap();
  }
  return { get: e, dispose: t };
}
function bS() {
  const n = {};
  return {
    get: function (e) {
      if (n[e.id] !== void 0) return n[e.id];
      let t;
      switch (e.type) {
        case "SunLight":
        case "DirectionalLight":
          t = { direction: new q(), color: new at() };
          break;
        case "SpotLight":
          t = {
            position: new q(),
            direction: new q(),
            color: new at(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0,
          };
          break;
        case "PointLight":
          t = { position: new q(), color: new at(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          t = { direction: new q(), skyColor: new at(), groundColor: new at() };
          break;
        case "RectAreaLight":
          t = { color: new at(), position: new q(), halfWidth: new q(), halfHeight: new q() };
          break;
      }
      return ((n[e.id] = t), t);
    },
  };
}
function TS() {
  const n = {};
  return {
    get: function (e) {
      if (n[e.id] !== void 0) return n[e.id];
      let t;
      switch (e.type) {
        case "SunLight":
        case "DirectionalLight":
          t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Ke() };
          break;
        case "SpotLight":
          t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Ke() };
          break;
        case "PointLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Ke(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3,
          };
          break;
      }
      return ((n[e.id] = t), t);
    },
  };
}
let AS = 0;
function wS(n, e) {
  return (e.castShadow ? 2 : 0) - (n.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (n.map ? 1 : 0);
}
function RS(n) {
  const e = new bS(),
    t = TS(),
    i = {
      version: 0,
      hash: {
        sunLength: -1,
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numSunShadows: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1,
      },
      ambient: [0, 0, 0],
      probe: [],
      sun: [],
      sunShadow: [],
      sunShadowMap: [],
      sunShadowMatrix: [],
      sunShadowCascade: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0,
    };
  for (let c = 0; c < 9; c++) i.probe.push(new q());
  const s = new q(),
    r = new Rt(),
    a = new Rt();
  function o(c) {
    let u = 0,
      f = 0,
      h = 0;
    for (let G = 0; G < 9; G++) i.probe[G].set(0, 0, 0);
    let d = 0,
      _ = 0,
      x = 0,
      g = 0,
      m = 0,
      E = 0,
      w = 0,
      y = 0,
      C = 0,
      b = 0,
      p = 0,
      S = 0,
      O = 0,
      R = 0;
    c.sort(wS);
    for (let G = 0, X = c.length; G < X; G++) {
      const L = c[G],
        Y = L.color,
        Q = L.intensity,
        B = L.distance;
      let k = null;
      if (
        (L.shadow &&
          L.shadow.map &&
          (L.shadow.map.texture.format === hs
            ? (k = L.shadow.map.texture)
            : (k = L.shadow.map.depthTexture || L.shadow.map.texture)),
        L.isAmbientLight)
      )
        ((u += Y.r * Q), (f += Y.g * Q), (h += Y.b * Q));
      else if (L.isLightProbe) {
        for (let U = 0; U < 9; U++) i.probe[U].addScaledVector(L.sh.coefficients[U], Q);
        R++;
      } else if (L.isSunLight) {
        const U = e.get(L);
        if ((U.color.copy(L.color).multiplyScalar(L.intensity), L.castShadow)) {
          const V = L.shadow,
            ue = t.get(L);
          ((ue.shadowIntensity = V.intensity),
            (ue.shadowBias = V.bias),
            (ue.shadowNormalBias = V.normalBias),
            (ue.shadowRadius = V.radius),
            ue.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),
            (i.sunShadow[_] = ue),
            (i.sunShadowMap[_] = k));
          const xe = V.getViewportCount();
          for (let Be = 0; Be < xe; Be++)
            ((i.sunShadowMatrix[x + Be] = V.getMatrix(Be)), (i.sunShadowCascade[x + Be] = V._cascadeData[Be]));
          ((x += xe), _++);
        }
        ((i.sun[d] = U), d++);
      } else if (L.isDirectionalLight) {
        const U = e.get(L);
        if ((U.color.copy(L.color).multiplyScalar(L.intensity), L.castShadow)) {
          const V = L.shadow,
            ue = t.get(L);
          ((ue.shadowIntensity = V.intensity),
            (ue.shadowBias = V.bias),
            (ue.shadowNormalBias = V.normalBias),
            (ue.shadowRadius = V.radius),
            (ue.shadowMapSize = V.mapSize),
            (i.directionalShadow[g] = ue),
            (i.directionalShadowMap[g] = k),
            (i.directionalShadowMatrix[g] = L.shadow.matrix),
            C++);
        }
        ((i.directional[g] = U), g++);
      } else if (L.isSpotLight) {
        const U = e.get(L);
        (U.position.setFromMatrixPosition(L.matrixWorld),
          U.color.copy(Y).multiplyScalar(Q),
          (U.distance = B),
          (U.coneCos = Math.cos(L.angle)),
          (U.penumbraCos = Math.cos(L.angle * (1 - L.penumbra))),
          (U.decay = L.decay),
          (i.spot[E] = U));
        const V = L.shadow;
        if (
          (L.map && ((i.spotLightMap[S] = L.map), S++, V.updateMatrices(L), L.castShadow && O++),
          (i.spotLightMatrix[E] = V.matrix),
          L.castShadow)
        ) {
          const ue = t.get(L);
          ((ue.shadowIntensity = V.intensity),
            (ue.shadowBias = V.bias),
            (ue.shadowNormalBias = V.normalBias),
            (ue.shadowRadius = V.radius),
            (ue.shadowMapSize = V.mapSize),
            (i.spotShadow[E] = ue),
            (i.spotShadowMap[E] = k),
            p++);
        }
        E++;
      } else if (L.isRectAreaLight) {
        const U = e.get(L);
        (U.color.copy(Y).multiplyScalar(Q),
          U.halfWidth.set(L.width * 0.5, 0, 0),
          U.halfHeight.set(0, L.height * 0.5, 0),
          (i.rectArea[w] = U),
          w++);
      } else if (L.isPointLight) {
        const U = e.get(L);
        if (
          (U.color.copy(L.color).multiplyScalar(L.intensity),
          (U.distance = L.distance),
          (U.decay = L.decay),
          L.castShadow)
        ) {
          const V = L.shadow,
            ue = t.get(L);
          ((ue.shadowIntensity = V.intensity),
            (ue.shadowBias = V.bias),
            (ue.shadowNormalBias = V.normalBias),
            (ue.shadowRadius = V.radius),
            (ue.shadowMapSize = V.mapSize),
            (ue.shadowCameraNear = V.camera.near),
            (ue.shadowCameraFar = V.camera.far),
            (i.pointShadow[m] = ue),
            (i.pointShadowMap[m] = k),
            (i.pointShadowMatrix[m] = L.shadow.matrix),
            b++);
        }
        ((i.point[m] = U), m++);
      } else if (L.isHemisphereLight) {
        const U = e.get(L);
        (U.skyColor.copy(L.color).multiplyScalar(Q),
          U.groundColor.copy(L.groundColor).multiplyScalar(Q),
          (i.hemi[y] = U),
          y++);
      }
    }
    (w > 0 &&
      (n.has("OES_texture_float_linear") === !0
        ? ((i.rectAreaLTC1 = Fe.LTC_FLOAT_1), (i.rectAreaLTC2 = Fe.LTC_FLOAT_2))
        : ((i.rectAreaLTC1 = Fe.LTC_HALF_1), (i.rectAreaLTC2 = Fe.LTC_HALF_2))),
      (i.ambient[0] = u),
      (i.ambient[1] = f),
      (i.ambient[2] = h));
    const I = i.hash;
    (I.sunLength !== d ||
      I.directionalLength !== g ||
      I.pointLength !== m ||
      I.spotLength !== E ||
      I.rectAreaLength !== w ||
      I.hemiLength !== y ||
      I.numSunShadows !== _ ||
      I.numDirectionalShadows !== C ||
      I.numPointShadows !== b ||
      I.numSpotShadows !== p ||
      I.numSpotMaps !== S ||
      I.numLightProbes !== R) &&
      ((i.sun.length = d),
      (i.directional.length = g),
      (i.spot.length = E),
      (i.rectArea.length = w),
      (i.point.length = m),
      (i.hemi.length = y),
      (i.sunShadow.length = _),
      (i.sunShadowMap.length = _),
      (i.sunShadowMatrix.length = x),
      (i.sunShadowCascade.length = x),
      (i.directionalShadow.length = C),
      (i.directionalShadowMap.length = C),
      (i.directionalShadowMatrix.length = C),
      (i.pointShadow.length = b),
      (i.pointShadowMap.length = b),
      (i.pointShadowMatrix.length = b),
      (i.spotShadow.length = p),
      (i.spotShadowMap.length = p),
      (i.spotLightMatrix.length = p + S - O),
      (i.spotLightMap.length = S),
      (i.numSpotLightShadowsWithMaps = O),
      (i.numLightProbes = R),
      (I.sunLength = d),
      (I.directionalLength = g),
      (I.pointLength = m),
      (I.spotLength = E),
      (I.rectAreaLength = w),
      (I.hemiLength = y),
      (I.numSunShadows = _),
      (I.numDirectionalShadows = C),
      (I.numPointShadows = b),
      (I.numSpotShadows = p),
      (I.numSpotMaps = S),
      (I.numLightProbes = R),
      (i.version = AS++));
  }
  function l(c, u) {
    let f = 0,
      h = 0,
      d = 0,
      _ = 0,
      x = 0,
      g = 0;
    const m = u.matrixWorldInverse;
    for (let E = 0, w = c.length; E < w; E++) {
      const y = c[E];
      if (y.isSunLight) {
        const C = i.sun[f];
        (C.direction.setFromMatrixPosition(y.matrixWorld), C.direction.transformDirection(m), f++);
      } else if (y.isDirectionalLight) {
        const C = i.directional[h];
        (C.direction.setFromMatrixPosition(y.matrixWorld),
          s.setFromMatrixPosition(y.target.matrixWorld),
          C.direction.sub(s),
          C.direction.transformDirection(m),
          h++);
      } else if (y.isSpotLight) {
        const C = i.spot[_];
        (C.position.setFromMatrixPosition(y.matrixWorld),
          C.position.applyMatrix4(m),
          C.direction.setFromMatrixPosition(y.matrixWorld),
          s.setFromMatrixPosition(y.target.matrixWorld),
          C.direction.sub(s),
          C.direction.transformDirection(m),
          _++);
      } else if (y.isRectAreaLight) {
        const C = i.rectArea[x];
        (C.position.setFromMatrixPosition(y.matrixWorld),
          C.position.applyMatrix4(m),
          a.identity(),
          r.copy(y.matrixWorld),
          r.premultiply(m),
          a.extractRotation(r),
          C.halfWidth.set(y.width * 0.5, 0, 0),
          C.halfHeight.set(0, y.height * 0.5, 0),
          C.halfWidth.applyMatrix4(a),
          C.halfHeight.applyMatrix4(a),
          x++);
      } else if (y.isPointLight) {
        const C = i.point[d];
        (C.position.setFromMatrixPosition(y.matrixWorld), C.position.applyMatrix4(m), d++);
      } else if (y.isHemisphereLight) {
        const C = i.hemi[g];
        (C.direction.setFromMatrixPosition(y.matrixWorld), C.direction.transformDirection(m), g++);
      }
    }
  }
  return { setup: o, setupView: l, state: i };
}
function ph(n) {
  const e = new RS(n),
    t = [],
    i = [],
    s = [];
  function r(f) {
    ((u.camera = f), (t.length = 0), (i.length = 0), (s.length = 0));
  }
  function a(f) {
    f.isLightProbeGrid ? s.push(f) : t.push(f);
  }
  function o(f) {
    i.push(f);
  }
  function l() {
    (e.setup(t), s.sort((f, h) => f.priority - h.priority || f.id - h.id));
  }
  function c(f) {
    e.setupView(t, f);
  }
  const u = {
    lightsArray: t,
    shadowsArray: i,
    lightProbeGridArray: s,
    camera: null,
    lights: e,
    transmissionRenderTarget: {},
    textureUnits: 0,
  };
  return { init: r, state: u, setupLights: l, setupLightsView: c, pushLight: a, pushShadow: o };
}
function CS(n) {
  let e = new WeakMap();
  function t(s, r = 0) {
    const a = e.get(s);
    let o;
    return (
      a === void 0 ? ((o = new ph(n)), e.set(s, [o])) : r >= a.length ? ((o = new ph(n)), a.push(o)) : (o = a[r]),
      o
    );
  }
  function i() {
    e = new WeakMap();
  }
  return { get: t, dispose: i };
}
const PS = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
  LS = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,
  DS = [new q(1, 0, 0), new q(-1, 0, 0), new q(0, 1, 0), new q(0, -1, 0), new q(0, 0, 1), new q(0, 0, -1)],
  IS = [new q(0, -1, 0), new q(0, -1, 0), new q(0, 0, 1), new q(0, 0, -1), new q(0, -1, 0), new q(0, -1, 0)],
  mh = new Rt(),
  nr = new q(),
  Wo = new q();
function NS(n, e, t) {
  let i = new Pr();
  const s = new Ke(),
    r = new Ke(),
    a = new Lt(),
    o = new q_(),
    l = new Y_(),
    c = {},
    u = t.maxTextureSize,
    f = { [us]: hn, [hn]: us, [Kn]: Kn },
    h = new fs({
      defines: { VSM_SAMPLES: 8 },
      uniforms: { shadow_pass: { value: null }, resolution: { value: new Ke() }, radius: { value: 4 } },
      vertexShader: PS,
      fragmentShader: LS,
    }),
    d = h.clone();
  d.defines.HORIZONTAL_PASS = 1;
  const _ = new Tn();
  _.setAttribute("position", new Gi(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  const x = new oi(_, h),
    g = this;
  ((this.enabled = !1), (this.autoUpdate = !0), (this.needsUpdate = !1), (this.type = xa));
  let m = this.type;
  this.render = function (b, p, S) {
    if (g.enabled === !1 || (g.autoUpdate === !1 && g.needsUpdate === !1) || b.length === 0) return;
    this.type === _g &&
      (Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), (this.type = xa));
    const O = n.getRenderTarget(),
      R = n.getActiveCubeFace(),
      I = n.getActiveMipmapLevel(),
      G = n.state;
    (G.setBlending(Us),
      G.buffers.depth.getReversed() === !0
        ? G.buffers.color.setClear(0, 0, 0, 0)
        : G.buffers.color.setClear(1, 1, 1, 1),
      G.buffers.depth.setTest(!0),
      G.setScissorTest(!1));
    const X = m !== this.type;
    X &&
      p.traverse(function (L) {
        L.material &&
          (Array.isArray(L.material) ? L.material.forEach((Y) => (Y.needsUpdate = !0)) : (L.material.needsUpdate = !0));
      });
    for (let L = 0, Y = b.length; L < Y; L++) {
      const Q = b[L],
        B = Q.shadow;
      if (B === void 0) {
        Ze("WebGLShadowMap:", Q, "has no shadow.");
        continue;
      }
      if (B.autoUpdate === !1 && B.needsUpdate === !1) continue;
      s.copy(B.mapSize);
      const k = B.getFrameExtents();
      (s.multiply(k),
        r.copy(B.mapSize),
        (s.x > u || s.y > u) &&
          (s.x > u && ((r.x = Math.floor(u / k.x)), (s.x = r.x * k.x), (B.mapSize.x = r.x)),
          s.y > u && ((r.y = Math.floor(u / k.y)), (s.y = r.y * k.y), (B.mapSize.y = r.y))));
      const U = n.state.buffers.depth.getReversed();
      if (((B.camera._reversedDepth = U), B.map === null || X === !0)) {
        if (
          (B.map !== null &&
            (B.map.depthTexture !== null && (B.map.depthTexture.dispose(), (B.map.depthTexture = null)),
            B.map.dispose()),
          this.type === rr)
        ) {
          if (Q.isPointLight) {
            Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          ((B.map = new ei(s.x, s.y, { format: hs, type: ai, minFilter: un, magFilter: un, generateMipmaps: !1 })),
            (B.map.texture.name = Q.name + ".shadowMap"),
            (B.map.depthTexture = new Gs(s.x, s.y, Zn)),
            (B.map.depthTexture.name = Q.name + ".shadowMapDepth"),
            (B.map.depthTexture.format = Vi),
            (B.map.depthTexture.compareFunction = null),
            (B.map.depthTexture.minFilter = Xt),
            (B.map.depthTexture.magFilter = Xt));
        } else
          (Q.isPointLight
            ? ((B.map = new bc(s.x)), (B.map.depthTexture = new dd(s.x, ri)))
            : ((B.map = new ei(s.x, s.y)), (B.map.depthTexture = new Gs(s.x, s.y, ri))),
            (B.map.depthTexture.name = Q.name + ".shadowMap"),
            (B.map.depthTexture.format = Vi),
            this.type === xa
              ? ((B.map.depthTexture.compareFunction = U ? jf : Qf),
                (B.map.depthTexture.minFilter = un),
                (B.map.depthTexture.magFilter = un))
              : ((B.map.depthTexture.compareFunction = null),
                (B.map.depthTexture.minFilter = Xt),
                (B.map.depthTexture.magFilter = Xt)));
        B.camera.updateProjectionMatrix();
      }
      B.map.isWebGLCubeRenderTarget !== !0 && (B.map.width !== s.x || B.map.height !== s.y) && B.map.setSize(s.x, s.y);
      const V = B.map.isWebGLCubeRenderTarget ? 6 : B.getViewportCount();
      Q.isPointLight !== !0 && B.updateMatrices(Q, S);
      const ue = (B.camera.layers.mask & 4294967294) !== 0 ? B.camera.layers : S.layers;
      for (let xe = 0; xe < V; xe++) {
        const Be = B.getCamera(xe);
        if (Q.isPointLight) {
          const re = B.camera,
            Ae = B.matrix,
            De = Q.distance || re.far;
          (De !== re.far && ((re.far = De), re.updateProjectionMatrix()),
            nr.setFromMatrixPosition(Q.matrixWorld),
            re.position.copy(nr),
            Wo.copy(re.position),
            Wo.add(DS[xe]),
            re.up.copy(IS[xe]),
            re.lookAt(Wo),
            re.updateMatrixWorld(),
            Ae.makeTranslation(-nr.x, -nr.y, -nr.z),
            mh.multiplyMatrices(re.projectionMatrix, re.matrixWorldInverse),
            B._frustum.setFromProjectionMatrix(mh, re.coordinateSystem, re.reversedDepth));
        }
        if (B.map.isWebGLCubeRenderTarget) (n.setRenderTarget(B.map, xe), n.clear());
        else {
          xe === 0 && (n.setRenderTarget(B.map), n.clear());
          const re = B.getViewport(xe);
          (a.set(r.x * re.x, r.y * re.y, r.x * re.z, r.y * re.w), G.viewport(a));
        }
        ((i = B.getFrustum(xe)), y(p, S, Be, Q, ue, this.type));
      }
      (B.isPointLightShadow !== !0 && this.type === rr && E(B, S), (B.needsUpdate = !1));
    }
    ((m = this.type), (g.needsUpdate = !1), n.setRenderTarget(O, R, I));
  };
  function E(b, p) {
    const S = e.update(x);
    (h.defines.VSM_SAMPLES !== b.blurSamples &&
      ((h.defines.VSM_SAMPLES = b.blurSamples),
      (d.defines.VSM_SAMPLES = b.blurSamples),
      (h.needsUpdate = !0),
      (d.needsUpdate = !0)),
      b.mapPass === null
        ? (b.mapPass = new ei(s.x, s.y, { format: hs, type: ai }))
        : (b.mapPass.width !== b.map.width || b.mapPass.height !== b.map.height) &&
          b.mapPass.setSize(b.map.width, b.map.height),
      (h.uniforms.shadow_pass.value = b.map.depthTexture),
      h.uniforms.resolution.value.set(b.map.width, b.map.height),
      (h.uniforms.radius.value = b.radius),
      n.setRenderTarget(b.mapPass),
      n.clear(),
      n.renderBufferDirect(p, null, S, h, x, null),
      (d.uniforms.shadow_pass.value = b.mapPass.texture),
      d.uniforms.resolution.value.set(b.map.width, b.map.height),
      (d.uniforms.radius.value = b.radius),
      n.setRenderTarget(b.map),
      n.clear(),
      n.renderBufferDirect(p, null, S, d, x, null));
  }
  function w(b, p, S, O) {
    let R = null;
    const I = S.isPointLight === !0 ? b.customDistanceMaterial : b.customDepthMaterial;
    if (I !== void 0) R = I;
    else if (
      ((R = S.isPointLight === !0 ? l : o),
      (n.localClippingEnabled &&
        p.clipShadows === !0 &&
        Array.isArray(p.clippingPlanes) &&
        p.clippingPlanes.length !== 0) ||
        (p.displacementMap && p.displacementScale !== 0) ||
        (p.alphaMap && p.alphaTest > 0) ||
        (p.map && p.alphaTest > 0) ||
        p.alphaToCoverage === !0)
    ) {
      const G = R.uuid,
        X = p.uuid;
      let L = c[G];
      L === void 0 && ((L = {}), (c[G] = L));
      let Y = L[X];
      (Y === void 0 && ((Y = R.clone()), (L[X] = Y), p.addEventListener("dispose", C)), (R = Y));
    }
    if (
      ((R.visible = p.visible),
      (R.wireframe = p.wireframe),
      O === rr
        ? (R.side = p.shadowSide !== null ? p.shadowSide : p.side)
        : (R.side = p.shadowSide !== null ? p.shadowSide : f[p.side]),
      (R.alphaMap = p.alphaMap),
      (R.alphaTest = p.alphaToCoverage === !0 ? 0.5 : p.alphaTest),
      (R.map = p.map),
      (R.clipShadows = p.clipShadows),
      (R.clippingPlanes = p.clippingPlanes),
      (R.clipIntersection = p.clipIntersection),
      (R.displacementMap = p.displacementMap),
      (R.displacementScale = p.displacementScale),
      (R.displacementBias = p.displacementBias),
      (R.wireframeLinewidth = p.wireframeLinewidth),
      (R.linewidth = p.linewidth),
      S.isPointLight === !0 && R.isMeshDistanceMaterial === !0)
    ) {
      const G = n.properties.get(R);
      G.light = S;
    }
    return R;
  }
  function y(b, p, S, O, R, I) {
    if (b.visible === !1) return;
    if (
      b.layers.test(R) &&
      (b.isMesh || b.isLine || b.isPoints) &&
      (b.castShadow || (b.receiveShadow && I === rr)) &&
      (!b.frustumCulled || b.intersectsFrustum(i))
    ) {
      b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse, b.matrixWorld);
      const L = e.update(b),
        Y = b.material;
      if (Array.isArray(Y)) {
        const Q = L.groups;
        for (let B = 0, k = Q.length; B < k; B++) {
          const U = Q[B],
            V = Y[U.materialIndex];
          if (V && V.visible) {
            const ue = w(b, V, O, I);
            (b.onBeforeShadow(n, b, p, S, L, ue, U),
              n.renderBufferDirect(S, null, L, ue, b, U),
              b.onAfterShadow(n, b, p, S, L, ue, U));
          }
        }
      } else if (Y.visible) {
        const Q = w(b, Y, O, I);
        (b.onBeforeShadow(n, b, p, S, L, Q, null),
          n.renderBufferDirect(S, null, L, Q, b, null),
          b.onAfterShadow(n, b, p, S, L, Q, null));
      }
    }
    const X = b.children;
    for (let L = 0, Y = X.length; L < Y; L++) y(X[L], p, S, O, R, I);
  }
  function C(b) {
    b.target.removeEventListener("dispose", C);
    for (const S in c) {
      const O = c[S],
        R = b.target.uuid;
      R in O && (O[R].dispose(), delete O[R]);
    }
  }
}
function US(n, e) {
  function t() {
    let F = !1;
    const ce = new Lt();
    let te = null;
    const be = new Lt(0, 0, 0, 0);
    return {
      setMask: function (Me) {
        te !== Me && !F && (n.colorMask(Me, Me, Me, Me), (te = Me));
      },
      setLocked: function (Me) {
        F = Me;
      },
      setClear: function (Me, Te, J, D, ie) {
        (ie === !0 && ((Me *= D), (Te *= D), (J *= D)),
          ce.set(Me, Te, J, D),
          be.equals(ce) === !1 && (n.clearColor(Me, Te, J, D), be.copy(ce)));
      },
      reset: function () {
        ((F = !1), (te = null), be.set(-1, 0, 0, 0));
      },
    };
  }
  function i() {
    let F = !1,
      ce = !1,
      te = null,
      be = null,
      Me = null;
    return {
      setReversed: function (Te) {
        if (ce !== Te) {
          const J = e.get("EXT_clip_control");
          (Te
            ? J.clipControlEXT(J.LOWER_LEFT_EXT, J.ZERO_TO_ONE_EXT)
            : J.clipControlEXT(J.LOWER_LEFT_EXT, J.NEGATIVE_ONE_TO_ONE_EXT),
            (ce = Te));
          const D = Me;
          ((Me = null), this.setClear(D));
        }
      },
      getReversed: function () {
        return ce;
      },
      setTest: function (Te) {
        Te ? Le(n.DEPTH_TEST) : Ye(n.DEPTH_TEST);
      },
      setMask: function (Te) {
        te !== Te && !F && (n.depthMask(Te), (te = Te));
      },
      setFunc: function (Te) {
        if ((ce && (Te = Jg[Te]), be !== Te)) {
          switch (Te) {
            case il:
              n.depthFunc(n.NEVER);
              break;
            case sl:
              n.depthFunc(n.ALWAYS);
              break;
            case rl:
              n.depthFunc(n.LESS);
              break;
            case Tr:
              n.depthFunc(n.LEQUAL);
              break;
            case al:
              n.depthFunc(n.EQUAL);
              break;
            case ol:
              n.depthFunc(n.GEQUAL);
              break;
            case ll:
              n.depthFunc(n.GREATER);
              break;
            case cl:
              n.depthFunc(n.NOTEQUAL);
              break;
            default:
              n.depthFunc(n.LEQUAL);
          }
          be = Te;
        }
      },
      setLocked: function (Te) {
        F = Te;
      },
      setClear: function (Te) {
        Me !== Te && ((Me = Te), ce && (Te = 1 - Te), n.clearDepth(Te));
      },
      reset: function () {
        ((F = !1), (te = null), (be = null), (Me = null), (ce = !1));
      },
    };
  }
  function s() {
    let F = !1,
      ce = null,
      te = null,
      be = null,
      Me = null,
      Te = null,
      J = null,
      D = null,
      ie = null;
    return {
      setTest: function (me) {
        F || (me ? Le(n.STENCIL_TEST) : Ye(n.STENCIL_TEST));
      },
      setMask: function (me) {
        ce !== me && !F && (n.stencilMask(me), (ce = me));
      },
      setFunc: function (me, Pe, ge) {
        (te !== me || be !== Pe || Me !== ge) && (n.stencilFunc(me, Pe, ge), (te = me), (be = Pe), (Me = ge));
      },
      setOp: function (me, Pe, ge) {
        (Te !== me || J !== Pe || D !== ge) && (n.stencilOp(me, Pe, ge), (Te = me), (J = Pe), (D = ge));
      },
      setLocked: function (me) {
        F = me;
      },
      setClear: function (me) {
        ie !== me && (n.clearStencil(me), (ie = me));
      },
      reset: function () {
        ((F = !1),
          (ce = null),
          (te = null),
          (be = null),
          (Me = null),
          (Te = null),
          (J = null),
          (D = null),
          (ie = null));
      },
    };
  }
  const r = new t(),
    a = new i(),
    o = new s();
  let l = {};
  const c = new WeakMap();
  let u = {},
    f = {},
    h = {},
    d = new WeakMap(),
    _ = [],
    x = null,
    g = !1,
    m = null,
    E = null,
    w = null,
    y = null,
    C = null,
    b = null,
    p = null,
    S = new at(0, 0, 0),
    O = 0,
    R = !1,
    I = null,
    G = null,
    X = null,
    L = null,
    Y = null;
  const Q = n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let B = !1,
    k = 0;
  const U = n.getParameter(n.VERSION);
  U.indexOf("WebGL") !== -1
    ? ((k = parseFloat(/^WebGL (\d)/.exec(U)[1])), (B = k >= 1))
    : U.indexOf("OpenGL ES") !== -1 && ((k = parseFloat(/^OpenGL ES (\d)/.exec(U)[1])), (B = k >= 2));
  let V = null,
    ue = {};
  const xe = n.getParameter(n.SCISSOR_BOX),
    Be = n.getParameter(n.VIEWPORT),
    re = new Lt().fromArray(xe),
    Ae = new Lt().fromArray(Be);
  function De(F, ce, te, be) {
    const Me = new Uint8Array(4),
      Te = n.createTexture();
    (n.bindTexture(F, Te),
      n.texParameteri(F, n.TEXTURE_MIN_FILTER, n.NEAREST),
      n.texParameteri(F, n.TEXTURE_MAG_FILTER, n.NEAREST));
    for (let J = 0; J < te; J++)
      F === n.TEXTURE_3D || F === n.TEXTURE_2D_ARRAY
        ? n.texImage3D(ce, 0, n.RGBA, 1, 1, be, 0, n.RGBA, n.UNSIGNED_BYTE, Me)
        : n.texImage2D(ce + J, 0, n.RGBA, 1, 1, 0, n.RGBA, n.UNSIGNED_BYTE, Me);
    return Te;
  }
  const We = {};
  ((We[n.TEXTURE_2D] = De(n.TEXTURE_2D, n.TEXTURE_2D, 1)),
    (We[n.TEXTURE_CUBE_MAP] = De(n.TEXTURE_CUBE_MAP, n.TEXTURE_CUBE_MAP_POSITIVE_X, 6)),
    (We[n.TEXTURE_2D_ARRAY] = De(n.TEXTURE_2D_ARRAY, n.TEXTURE_2D_ARRAY, 1, 1)),
    (We[n.TEXTURE_3D] = De(n.TEXTURE_3D, n.TEXTURE_3D, 1, 1)),
    r.setClear(0, 0, 0, 1),
    a.setClear(1),
    o.setClear(0),
    Le(n.DEPTH_TEST),
    a.setFunc(Tr),
    ve(!1),
    de(gu),
    Le(n.CULL_FACE),
    se(Us));
  function Le(F) {
    u[F] !== !0 && (n.enable(F), (u[F] = !0));
  }
  function Ye(F) {
    u[F] !== !1 && (n.disable(F), (u[F] = !1));
  }
  function yt(F, ce) {
    return h[F] !== ce
      ? (n.bindFramebuffer(F, ce),
        (h[F] = ce),
        F === n.DRAW_FRAMEBUFFER && (h[n.FRAMEBUFFER] = ce),
        F === n.FRAMEBUFFER && (h[n.DRAW_FRAMEBUFFER] = ce),
        !0)
      : !1;
  }
  function T(F, ce) {
    let te = _,
      be = !1;
    if (F) {
      ((te = d.get(ce)), te === void 0 && ((te = []), d.set(ce, te)));
      const Me = F.textures;
      if (te.length !== Me.length || te[0] !== n.COLOR_ATTACHMENT0) {
        for (let Te = 0, J = Me.length; Te < J; Te++) te[Te] = n.COLOR_ATTACHMENT0 + Te;
        ((te.length = Me.length), (be = !0));
      }
    } else te[0] !== n.BACK && ((te[0] = n.BACK), (be = !0));
    be && n.drawBuffers(te);
  }
  function N(F) {
    return x !== F ? (n.useProgram(F), (x = F), !0) : !1;
  }
  const K = { [Ps]: n.FUNC_ADD, [xg]: n.FUNC_SUBTRACT, [Mg]: n.FUNC_REVERSE_SUBTRACT };
  ((K[Sg] = n.MIN), (K[yg] = n.MAX));
  const ee = {
    [Eg]: n.ZERO,
    [bg]: n.ONE,
    [Tg]: n.SRC_COLOR,
    [Uf]: n.SRC_ALPHA,
    [Lg]: n.SRC_ALPHA_SATURATE,
    [Cg]: n.DST_COLOR,
    [wg]: n.DST_ALPHA,
    [Ag]: n.ONE_MINUS_SRC_COLOR,
    [Ff]: n.ONE_MINUS_SRC_ALPHA,
    [Pg]: n.ONE_MINUS_DST_COLOR,
    [Rg]: n.ONE_MINUS_DST_ALPHA,
    [Dg]: n.CONSTANT_COLOR,
    [Ig]: n.ONE_MINUS_CONSTANT_COLOR,
    [Ng]: n.CONSTANT_ALPHA,
    [Ug]: n.ONE_MINUS_CONSTANT_ALPHA,
  };
  function se(F, ce, te, be, Me, Te, J, D, ie, me) {
    if (F === Us) {
      g === !0 && (Ye(n.BLEND), (g = !1));
      return;
    }
    if ((g === !1 && (Le(n.BLEND), (g = !0)), F !== vg)) {
      if (F !== m || me !== R) {
        if (((E !== Ps || C !== Ps) && (n.blendEquation(n.FUNC_ADD), (E = Ps), (C = Ps)), me))
          switch (F) {
            case mr:
              n.blendFuncSeparate(n.ONE, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
              break;
            case _u:
              n.blendFunc(n.ONE, n.ONE);
              break;
            case vu:
              n.blendFuncSeparate(n.ZERO, n.ONE_MINUS_SRC_COLOR, n.ZERO, n.ONE);
              break;
            case xu:
              n.blendFuncSeparate(n.DST_COLOR, n.ONE_MINUS_SRC_ALPHA, n.ZERO, n.ONE);
              break;
            default:
              gt("WebGLState: Invalid blending: ", F);
              break;
          }
        else
          switch (F) {
            case mr:
              n.blendFuncSeparate(n.SRC_ALPHA, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
              break;
            case _u:
              n.blendFuncSeparate(n.SRC_ALPHA, n.ONE, n.ONE, n.ONE);
              break;
            case vu:
              gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
              break;
            case xu:
              gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
              break;
            default:
              gt("WebGLState: Invalid blending: ", F);
              break;
          }
        ((w = null), (y = null), (b = null), (p = null), S.set(0, 0, 0), (O = 0), (m = F), (R = me));
      }
      return;
    }
    ((Me = Me || ce),
      (Te = Te || te),
      (J = J || be),
      (ce !== E || Me !== C) && (n.blendEquationSeparate(K[ce], K[Me]), (E = ce), (C = Me)),
      (te !== w || be !== y || Te !== b || J !== p) &&
        (n.blendFuncSeparate(ee[te], ee[be], ee[Te], ee[J]), (w = te), (y = be), (b = Te), (p = J)),
      (D.equals(S) === !1 || ie !== O) && (n.blendColor(D.r, D.g, D.b, ie), S.copy(D), (O = ie)),
      (m = F),
      (R = !1));
  }
  function ae(F, ce) {
    F.side === Kn ? Ye(n.CULL_FACE) : Le(n.CULL_FACE);
    let te = F.side === hn;
    (ce && (te = !te),
      ve(te),
      F.blending === mr && F.transparent === !1
        ? se(Us)
        : se(
            F.blending,
            F.blendEquation,
            F.blendSrc,
            F.blendDst,
            F.blendEquationAlpha,
            F.blendSrcAlpha,
            F.blendDstAlpha,
            F.blendColor,
            F.blendAlpha,
            F.premultipliedAlpha,
          ),
      a.setFunc(F.depthFunc),
      a.setTest(F.depthTest),
      a.setMask(F.depthWrite),
      r.setMask(F.colorWrite));
    const be = F.stencilWrite;
    (o.setTest(be),
      be &&
        (o.setMask(F.stencilWriteMask),
        o.setFunc(F.stencilFunc, F.stencilRef, F.stencilFuncMask),
        o.setOp(F.stencilFail, F.stencilZFail, F.stencilZPass)),
      oe(F.polygonOffset, F.polygonOffsetFactor, F.polygonOffsetUnits),
      F.alphaToCoverage === !0 ? Le(n.SAMPLE_ALPHA_TO_COVERAGE) : Ye(n.SAMPLE_ALPHA_TO_COVERAGE));
  }
  function ve(F) {
    I !== F && (F ? n.frontFace(n.CW) : n.frontFace(n.CCW), (I = F));
  }
  function de(F) {
    (F !== mg
      ? (Le(n.CULL_FACE),
        F !== G && (F === gu ? n.cullFace(n.BACK) : F === gg ? n.cullFace(n.FRONT) : n.cullFace(n.FRONT_AND_BACK)))
      : Ye(n.CULL_FACE),
      (G = F));
  }
  function _e(F) {
    F !== X && (B && n.lineWidth(F), (X = F));
  }
  function oe(F, ce, te) {
    F
      ? (Le(n.POLYGON_OFFSET_FILL),
        (L !== ce || Y !== te) &&
          ((L = ce), (Y = te), a.getReversed() && ((ce = -ce), (te = -te)), n.polygonOffset(ce, te)))
      : Ye(n.POLYGON_OFFSET_FILL);
  }
  function Ie(F) {
    F ? Le(n.SCISSOR_TEST) : Ye(n.SCISSOR_TEST);
  }
  function ye(F) {
    (F === void 0 && (F = n.TEXTURE0 + Q - 1), V !== F && (n.activeTexture(F), (V = F)));
  }
  function Ne(F, ce, te) {
    te === void 0 && (V === null ? (te = n.TEXTURE0 + Q - 1) : (te = V));
    let be = ue[te];
    (be === void 0 && ((be = { type: void 0, texture: void 0 }), (ue[te] = be)),
      (be.type !== F || be.texture !== ce) &&
        (V !== te && (n.activeTexture(te), (V = te)), n.bindTexture(F, ce || We[F]), (be.type = F), (be.texture = ce)));
  }
  function P() {
    const F = ue[V];
    F !== void 0 && F.type !== void 0 && (n.bindTexture(F.type, null), (F.type = void 0), (F.texture = void 0));
  }
  function Je() {
    try {
      n.compressedTexImage2D(...arguments);
    } catch (F) {
      gt("WebGLState:", F);
    }
  }
  function $e() {
    try {
      n.compressedTexImage3D(...arguments);
    } catch (F) {
      gt("WebGLState:", F);
    }
  }
  function ze() {
    try {
      n.texSubImage2D(...arguments);
    } catch (F) {
      gt("WebGLState:", F);
    }
  }
  function pe() {
    try {
      n.texSubImage3D(...arguments);
    } catch (F) {
      gt("WebGLState:", F);
    }
  }
  function ot() {
    try {
      n.compressedTexSubImage2D(...arguments);
    } catch (F) {
      gt("WebGLState:", F);
    }
  }
  function He() {
    try {
      n.compressedTexSubImage3D(...arguments);
    } catch (F) {
      gt("WebGLState:", F);
    }
  }
  function qe() {
    try {
      n.texStorage2D(...arguments);
    } catch (F) {
      gt("WebGLState:", F);
    }
  }
  function A() {
    try {
      n.texStorage3D(...arguments);
    } catch (F) {
      gt("WebGLState:", F);
    }
  }
  function v() {
    try {
      n.texImage2D(...arguments);
    } catch (F) {
      gt("WebGLState:", F);
    }
  }
  function W() {
    try {
      n.texImage3D(...arguments);
    } catch (F) {
      gt("WebGLState:", F);
    }
  }
  function fe(F) {
    return f[F] !== void 0 ? f[F] : n.getParameter(F);
  }
  function he(F, ce) {
    f[F] !== ce && (n.pixelStorei(F, ce), (f[F] = ce));
  }
  function Se(F) {
    re.equals(F) === !1 && (n.scissor(F.x, F.y, F.z, F.w), re.copy(F));
  }
  function we(F) {
    Ae.equals(F) === !1 && (n.viewport(F.x, F.y, F.z, F.w), Ae.copy(F));
  }
  function ne(F, ce) {
    let te = c.get(ce);
    te === void 0 && ((te = new WeakMap()), c.set(ce, te));
    let be = te.get(F);
    be === void 0 && ((be = n.getUniformBlockIndex(ce, F.name)), n.uniformBlockBinding(ce, be, be), te.set(F, be));
  }
  function le(F, ce, te) {
    const Me = c.get(ce).get(F);
    l[Me] !== te && (n.bindBufferBase(n.UNIFORM_BUFFER, Me, te), (l[Me] = te));
  }
  function Ee() {
    (n.disable(n.BLEND),
      n.disable(n.CULL_FACE),
      n.disable(n.DEPTH_TEST),
      n.disable(n.POLYGON_OFFSET_FILL),
      n.disable(n.SCISSOR_TEST),
      n.disable(n.STENCIL_TEST),
      n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),
      n.blendEquation(n.FUNC_ADD),
      n.blendFunc(n.ONE, n.ZERO),
      n.blendFuncSeparate(n.ONE, n.ZERO, n.ONE, n.ZERO),
      n.blendColor(0, 0, 0, 0),
      n.colorMask(!0, !0, !0, !0),
      n.clearColor(0, 0, 0, 0),
      n.depthMask(!0),
      n.depthFunc(n.LESS),
      a.setReversed(!1),
      n.clearDepth(1),
      n.stencilMask(4294967295),
      n.stencilFunc(n.ALWAYS, 0, 4294967295),
      n.stencilOp(n.KEEP, n.KEEP, n.KEEP),
      n.clearStencil(0),
      n.cullFace(n.BACK),
      n.frontFace(n.CCW),
      n.polygonOffset(0, 0),
      n.activeTexture(n.TEXTURE0),
      n.bindFramebuffer(n.FRAMEBUFFER, null),
      n.bindFramebuffer(n.DRAW_FRAMEBUFFER, null),
      n.bindFramebuffer(n.READ_FRAMEBUFFER, null),
      n.useProgram(null),
      n.lineWidth(1),
      n.scissor(0, 0, n.canvas.width, n.canvas.height),
      n.viewport(0, 0, n.canvas.width, n.canvas.height),
      n.pixelStorei(n.PACK_ALIGNMENT, 4),
      n.pixelStorei(n.UNPACK_ALIGNMENT, 4),
      n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, !1),
      n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1),
      n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, n.BROWSER_DEFAULT_WEBGL),
      n.pixelStorei(n.PACK_ROW_LENGTH, 0),
      n.pixelStorei(n.PACK_SKIP_PIXELS, 0),
      n.pixelStorei(n.PACK_SKIP_ROWS, 0),
      n.pixelStorei(n.UNPACK_ROW_LENGTH, 0),
      n.pixelStorei(n.UNPACK_IMAGE_HEIGHT, 0),
      n.pixelStorei(n.UNPACK_SKIP_PIXELS, 0),
      n.pixelStorei(n.UNPACK_SKIP_ROWS, 0),
      n.pixelStorei(n.UNPACK_SKIP_IMAGES, 0),
      (u = {}),
      (f = {}),
      (V = null),
      (ue = {}),
      (h = {}),
      (l = {}),
      (d = new WeakMap()),
      (_ = []),
      (x = null),
      (g = !1),
      (m = null),
      (E = null),
      (w = null),
      (y = null),
      (C = null),
      (b = null),
      (p = null),
      (S = new at(0, 0, 0)),
      (O = 0),
      (R = !1),
      (I = null),
      (G = null),
      (X = null),
      (L = null),
      (Y = null),
      re.set(0, 0, n.canvas.width, n.canvas.height),
      Ae.set(0, 0, n.canvas.width, n.canvas.height),
      r.reset(),
      a.reset(),
      o.reset());
  }
  return {
    buffers: { color: r, depth: a, stencil: o },
    enable: Le,
    disable: Ye,
    bindFramebuffer: yt,
    drawBuffers: T,
    useProgram: N,
    setBlending: se,
    setMaterial: ae,
    setFlipSided: ve,
    setCullFace: de,
    setLineWidth: _e,
    setPolygonOffset: oe,
    setScissorTest: Ie,
    activeTexture: ye,
    bindTexture: Ne,
    unbindTexture: P,
    compressedTexImage2D: Je,
    compressedTexImage3D: $e,
    texImage2D: v,
    texImage3D: W,
    pixelStorei: he,
    getParameter: fe,
    updateUBOMapping: ne,
    uniformBlockBinding: le,
    texStorage2D: qe,
    texStorage3D: A,
    texSubImage2D: ze,
    texSubImage3D: pe,
    compressedTexSubImage2D: ot,
    compressedTexSubImage3D: He,
    scissor: Se,
    viewport: we,
    reset: Ee,
  };
}
function FS(n, e, t, i, s, r, a) {
  const o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null,
    l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
    c = new Ke(),
    u = new WeakMap(),
    f = new Set();
  let h;
  const d = new WeakMap(),
    _ = new Set(),
    x = new FinalizationRegistry((A) => _.delete(A));
  let g = !1;
  try {
    g = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {}
  function m(A, v) {
    return g ? new OffscreenCanvas(A, v) : Ba("canvas");
  }
  function E(A, v, W) {
    let fe = 1;
    const he = qe(A);
    if (((he.width > W || he.height > W) && (fe = W / Math.max(he.width, he.height)), fe < 1))
      if (
        (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && A instanceof ImageBitmap) ||
        (typeof VideoFrame < "u" && A instanceof VideoFrame)
      ) {
        const Se = Math.floor(fe * he.width),
          we = Math.floor(fe * he.height);
        h === void 0 && (h = m(Se, we));
        const ne = v ? m(Se, we) : h;
        return (
          (ne.width = Se),
          (ne.height = we),
          ne.getContext("2d").drawImage(A, 0, 0, Se, we),
          Ze(
            "WebGLRenderer: Texture has been resized from (" +
              he.width +
              "x" +
              he.height +
              ") to (" +
              Se +
              "x" +
              we +
              ").",
          ),
          ne
        );
      } else
        return (
          "data" in A && Ze("WebGLRenderer: Image in DataTexture is too big (" + he.width + "x" + he.height + ")."),
          A
        );
    return A;
  }
  function w(A) {
    return A.generateMipmaps;
  }
  function y(A) {
    n.generateMipmap(A);
  }
  function C(A) {
    return A.isWebGLCubeRenderTarget
      ? n.TEXTURE_CUBE_MAP
      : A.isWebGL3DRenderTarget
        ? n.TEXTURE_3D
        : A.isWebGLArrayRenderTarget || A.isCompressedArrayTexture
          ? n.TEXTURE_2D_ARRAY
          : n.TEXTURE_2D;
  }
  function b(A, v, W, fe, he, Se = !1) {
    if (A !== null) {
      if (n[A] !== void 0) return n[A];
      Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + A + "'");
    }
    let we;
    fe &&
      ((we = e.get("EXT_texture_norm16")),
      we || Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let ne = v;
    if (
      (v === n.RED &&
        (W === n.FLOAT && (ne = n.R32F),
        W === n.HALF_FLOAT && (ne = n.R16F),
        W === n.UNSIGNED_BYTE && (ne = n.R8),
        W === n.UNSIGNED_SHORT && we && (ne = we.R16_EXT),
        W === n.SHORT && we && (ne = we.R16_SNORM_EXT)),
      v === n.RED_INTEGER &&
        (W === n.UNSIGNED_BYTE && (ne = n.R8UI),
        W === n.UNSIGNED_SHORT && (ne = n.R16UI),
        W === n.UNSIGNED_INT && (ne = n.R32UI),
        W === n.BYTE && (ne = n.R8I),
        W === n.SHORT && (ne = n.R16I),
        W === n.INT && (ne = n.R32I)),
      v === n.RG &&
        (W === n.FLOAT && (ne = n.RG32F),
        W === n.HALF_FLOAT && (ne = n.RG16F),
        W === n.UNSIGNED_BYTE && (ne = n.RG8),
        W === n.UNSIGNED_SHORT && we && (ne = we.RG16_EXT),
        W === n.SHORT && we && (ne = we.RG16_SNORM_EXT)),
      v === n.RG_INTEGER &&
        (W === n.UNSIGNED_BYTE && (ne = n.RG8UI),
        W === n.UNSIGNED_SHORT && (ne = n.RG16UI),
        W === n.UNSIGNED_INT && (ne = n.RG32UI),
        W === n.BYTE && (ne = n.RG8I),
        W === n.SHORT && (ne = n.RG16I),
        W === n.INT && (ne = n.RG32I)),
      v === n.RGB_INTEGER &&
        (W === n.UNSIGNED_BYTE && (ne = n.RGB8UI),
        W === n.UNSIGNED_SHORT && (ne = n.RGB16UI),
        W === n.UNSIGNED_INT && (ne = n.RGB32UI),
        W === n.BYTE && (ne = n.RGB8I),
        W === n.SHORT && (ne = n.RGB16I),
        W === n.INT && (ne = n.RGB32I)),
      v === n.RGBA_INTEGER &&
        (W === n.UNSIGNED_BYTE && (ne = n.RGBA8UI),
        W === n.UNSIGNED_SHORT && (ne = n.RGBA16UI),
        W === n.UNSIGNED_INT && (ne = n.RGBA32UI),
        W === n.BYTE && (ne = n.RGBA8I),
        W === n.SHORT && (ne = n.RGBA16I),
        W === n.INT && (ne = n.RGBA32I)),
      v === n.RGB &&
        (W === n.UNSIGNED_SHORT && we && (ne = we.RGB16_EXT),
        W === n.SHORT && we && (ne = we.RGB16_SNORM_EXT),
        W === n.UNSIGNED_INT_5_9_9_9_REV && (ne = n.RGB9_E5),
        W === n.UNSIGNED_INT_10F_11F_11F_REV && (ne = n.R11F_G11F_B10F)),
      v === n.RGBA)
    ) {
      const le = Se ? Oa : ft.getTransfer(he);
      (W === n.FLOAT && (ne = n.RGBA32F),
        W === n.HALF_FLOAT && (ne = n.RGBA16F),
        W === n.UNSIGNED_BYTE && (ne = le === Mt ? n.SRGB8_ALPHA8 : n.RGBA8),
        W === n.UNSIGNED_SHORT && we && (ne = we.RGBA16_EXT),
        W === n.SHORT && we && (ne = we.RGBA16_SNORM_EXT),
        W === n.UNSIGNED_SHORT_4_4_4_4 && (ne = n.RGBA4),
        W === n.UNSIGNED_SHORT_5_5_5_1 && (ne = n.RGB5_A1));
    }
    return (
      (ne === n.R16F || ne === n.R32F || ne === n.RG16F || ne === n.RG32F || ne === n.RGBA16F || ne === n.RGBA32F) &&
        e.get("EXT_color_buffer_float"),
      ne
    );
  }
  function p(A, v) {
    let W;
    return (
      A
        ? v === null || v === ri || v === Hs
          ? (W = n.DEPTH24_STENCIL8)
          : v === Zn
            ? (W = n.DEPTH32F_STENCIL8)
            : v === wr &&
              ((W = n.DEPTH24_STENCIL8),
              Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment."))
        : v === null || v === ri || v === Hs
          ? (W = n.DEPTH_COMPONENT24)
          : v === Zn
            ? (W = n.DEPTH_COMPONENT32F)
            : v === wr && (W = n.DEPTH_COMPONENT16),
      W
    );
  }
  function S(A, v) {
    return w(A) === !0 || (A.isFramebufferTexture && A.minFilter !== Xt && A.minFilter !== un)
      ? Math.log2(Math.max(v.width, v.height)) + 1
      : A.mipmaps.length > 0
        ? A.mipmaps.length
        : A.isCompressedTexture && Array.isArray(A.image)
          ? v.mipmaps.length
          : 1;
  }
  function O(A) {
    const v = new WeakRef(A);
    ((i.get(A).__ref = v), _.add(v), x.register(A, v, v));
  }
  function R(A) {
    const v = i.get(A).__ref;
    v !== void 0 && (_.delete(v), x.unregister(v));
  }
  function I(A) {
    X(A.target);
  }
  function G(A) {
    L(A.target);
  }
  function X(A) {
    (A.removeEventListener("dispose", I), R(A), Q(A), A.isVideoTexture && u.delete(A), A.isHTMLTexture && f.delete(A));
  }
  function L(A) {
    (A.removeEventListener("dispose", G), R(A), k(A));
  }
  function Y() {
    for (const A of _) {
      const v = A.deref();
      v !== void 0 && (v.isRenderTarget === !0 ? L(v) : X(v));
    }
    (_.clear(), f.clear());
  }
  function Q(A) {
    const v = i.get(A);
    if (v.__webglInit === void 0) return;
    const W = A.source,
      fe = d.get(W);
    if (fe) {
      const he = fe[v.__cacheKey];
      (he.usedTimes--, he.usedTimes === 0 && B(A), Object.keys(fe).length === 0 && d.delete(W));
    }
    i.remove(A);
  }
  function B(A) {
    const v = i.get(A);
    n.deleteTexture(v.__webglTexture);
    const W = A.source,
      fe = d.get(W);
    (delete fe[v.__cacheKey], a.memory.textures--);
  }
  function k(A) {
    const v = i.get(A);
    v.__depthDisposeCallback && v.__depthDisposeCallback();
    const W = A.depthTexture;
    if ((W && W.renderTarget === A && X(W), A.isWebGLCubeRenderTarget))
      for (let he = 0; he < 6; he++) {
        if (Array.isArray(v.__webglFramebuffer[he]))
          for (let Se = 0; Se < v.__webglFramebuffer[he].length; Se++)
            n.deleteFramebuffer(v.__webglFramebuffer[he][Se]);
        else n.deleteFramebuffer(v.__webglFramebuffer[he]);
        v.__webglDepthbuffer && n.deleteRenderbuffer(v.__webglDepthbuffer[he]);
      }
    else {
      if (Array.isArray(v.__webglFramebuffer))
        for (let he = 0; he < v.__webglFramebuffer.length; he++) n.deleteFramebuffer(v.__webglFramebuffer[he]);
      else n.deleteFramebuffer(v.__webglFramebuffer);
      if (
        (v.__webglDepthbuffer && n.deleteRenderbuffer(v.__webglDepthbuffer),
        v.__webglMultisampledFramebuffer && n.deleteFramebuffer(v.__webglMultisampledFramebuffer),
        v.__webglColorRenderbuffer)
      )
        for (let he = 0; he < v.__webglColorRenderbuffer.length; he++)
          v.__webglColorRenderbuffer[he] && n.deleteRenderbuffer(v.__webglColorRenderbuffer[he]);
      v.__webglDepthRenderbuffer && n.deleteRenderbuffer(v.__webglDepthRenderbuffer);
    }
    const fe = A.textures;
    for (let he = 0, Se = fe.length; he < Se; he++) {
      const we = i.get(fe[he]);
      (we.__webglTexture && (n.deleteTexture(we.__webglTexture), a.memory.textures--), i.remove(fe[he]));
    }
    i.remove(A);
  }
  let U = 0;
  function V() {
    U = 0;
  }
  function ue() {
    return U;
  }
  function xe(A) {
    U = A;
  }
  function Be() {
    const A = U;
    return (
      A >= s.maxTextures &&
        Ze("WebGLTextures: Trying to use " + (A + 1) + " texture units while this GPU supports only " + s.maxTextures),
      (U += 1),
      A
    );
  }
  function re(A) {
    const v = [];
    return (
      v.push(A.wrapS),
      v.push(A.wrapT),
      v.push(A.wrapR || 0),
      v.push(A.magFilter),
      v.push(A.minFilter),
      v.push(A.anisotropy),
      v.push(A.internalFormat),
      v.push(A.format),
      v.push(A.type),
      v.push(A.generateMipmaps),
      v.push(A.mipmapsAutoUpdate),
      v.push(A.premultiplyAlpha),
      v.push(A.flipY),
      v.push(A.unpackAlignment),
      v.push(A.colorSpace),
      v.join()
    );
  }
  function Ae(A, v) {
    const W = i.get(A);
    if (
      (A.isVideoTexture && ot(A),
      A.isRenderTargetTexture === !1 && A.isExternalTexture !== !0 && A.version > 0 && W.__version !== A.version)
    ) {
      const fe = A.image;
      if (fe === null) Ze("WebGLRenderer: Texture marked for update but no image data found.");
      else if (fe.complete === !1) Ze("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        ae(W, A, v);
        return;
      }
    } else A.isExternalTexture && (W.__webglTexture = A.sourceTexture ? A.sourceTexture : null);
    t.bindTexture(n.TEXTURE_2D, W.__webglTexture, n.TEXTURE0 + v);
  }
  function De(A, v) {
    const W = i.get(A);
    if (A.isRenderTargetTexture === !1 && A.version > 0 && W.__version !== A.version) {
      ae(W, A, v);
      return;
    } else A.isExternalTexture && (W.__webglTexture = A.sourceTexture ? A.sourceTexture : null);
    t.bindTexture(n.TEXTURE_2D_ARRAY, W.__webglTexture, n.TEXTURE0 + v);
  }
  function We(A, v) {
    const W = i.get(A);
    if (A.isRenderTargetTexture === !1 && A.version > 0 && W.__version !== A.version) {
      ae(W, A, v);
      return;
    }
    t.bindTexture(n.TEXTURE_3D, W.__webglTexture, n.TEXTURE0 + v);
  }
  function Le(A, v) {
    const W = i.get(A);
    if (A.version > 0 && W.__version !== A.version) {
      ve(W, A, v);
      return;
    }
    t.bindTexture(n.TEXTURE_CUBE_MAP, W.__webglTexture, n.TEXTURE0 + v);
  }
  const Ye = { [ul]: n.REPEAT, [yi]: n.CLAMP_TO_EDGE, [hl]: n.MIRRORED_REPEAT },
    yt = {
      [Xt]: n.NEAREST,
      [Bg]: n.NEAREST_MIPMAP_NEAREST,
      [Wr]: n.NEAREST_MIPMAP_LINEAR,
      [un]: n.LINEAR,
      [_o]: n.LINEAR_MIPMAP_NEAREST,
      [Oi]: n.LINEAR_MIPMAP_LINEAR,
    },
    T = {
      [kg]: n.NEVER,
      [ed]: n.ALWAYS,
      [Vg]: n.LESS,
      [Qf]: n.LEQUAL,
      [Wg]: n.EQUAL,
      [jf]: n.GEQUAL,
      [Xg]: n.GREATER,
      [qg]: n.NOTEQUAL,
    };
  function N(A, v) {
    if (
      (v.type === Zn &&
        e.has("OES_texture_float_linear") === !1 &&
        (v.magFilter === un ||
          v.magFilter === _o ||
          v.magFilter === Wr ||
          v.magFilter === Oi ||
          v.minFilter === un ||
          v.minFilter === _o ||
          v.minFilter === Wr ||
          v.minFilter === Oi) &&
        Ze(
          "WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.",
        ),
      n.texParameteri(A, n.TEXTURE_WRAP_S, Ye[v.wrapS]),
      n.texParameteri(A, n.TEXTURE_WRAP_T, Ye[v.wrapT]),
      (A === n.TEXTURE_3D || A === n.TEXTURE_2D_ARRAY) && n.texParameteri(A, n.TEXTURE_WRAP_R, Ye[v.wrapR]),
      n.texParameteri(A, n.TEXTURE_MAG_FILTER, yt[v.magFilter]),
      n.texParameteri(A, n.TEXTURE_MIN_FILTER, yt[v.minFilter]),
      v.compareFunction &&
        (n.texParameteri(A, n.TEXTURE_COMPARE_MODE, n.COMPARE_REF_TO_TEXTURE),
        n.texParameteri(A, n.TEXTURE_COMPARE_FUNC, T[v.compareFunction])),
      e.has("EXT_texture_filter_anisotropic") === !0)
    ) {
      if (
        v.magFilter === Xt ||
        (v.minFilter !== Wr && v.minFilter !== Oi) ||
        (v.type === Zn && e.has("OES_texture_float_linear") === !1)
      )
        return;
      if (v.anisotropy > 1 || i.get(v).__currentAnisotropy) {
        const W = e.get("EXT_texture_filter_anisotropic");
        (n.texParameterf(A, W.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(v.anisotropy, s.getMaxAnisotropy())),
          (i.get(v).__currentAnisotropy = v.anisotropy));
      }
    }
  }
  function K(A, v) {
    let W = !1;
    A.__webglInit === void 0 && ((A.__webglInit = !0), v.addEventListener("dispose", I), O(v));
    const fe = v.source;
    let he = d.get(fe);
    he === void 0 && ((he = {}), d.set(fe, he));
    const Se = re(v);
    if (Se !== A.__cacheKey) {
      (he[Se] === void 0 && ((he[Se] = { texture: n.createTexture(), usedTimes: 0 }), a.memory.textures++, (W = !0)),
        he[Se].usedTimes++);
      const we = he[A.__cacheKey];
      (we !== void 0 && (he[A.__cacheKey].usedTimes--, we.usedTimes === 0 && B(v)),
        (A.__cacheKey = Se),
        (A.__webglTexture = he[Se].texture));
    }
    return W;
  }
  function ee(A, v, W) {
    return Math.floor(Math.floor(A / W) / v);
  }
  function se(A, v, W, fe) {
    const Se = A.updateRanges;
    if (Se.length === 0) t.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, v.width, v.height, W, fe, v.data);
    else {
      Se.sort((F, ce) => F.start - ce.start);
      let we = 0;
      for (let F = 1; F < Se.length; F++) {
        const ce = Se[we],
          te = Se[F],
          be = ce.start + ce.count,
          Me = ee(te.start, v.width, 4),
          Te = ee(ce.start, v.width, 4);
        te.start <= be + 1 && Me === Te && ee(te.start + te.count - 1, v.width, 4) === Me
          ? (ce.count = Math.max(ce.count, te.start + te.count - ce.start))
          : (++we, (Se[we] = te));
      }
      Se.length = we + 1;
      const ne = t.getParameter(n.UNPACK_ROW_LENGTH),
        le = t.getParameter(n.UNPACK_SKIP_PIXELS),
        Ee = t.getParameter(n.UNPACK_SKIP_ROWS);
      t.pixelStorei(n.UNPACK_ROW_LENGTH, v.width);
      for (let F = 0, ce = Se.length; F < ce; F++) {
        const te = Se[F],
          be = Math.floor(te.start / 4),
          Me = Math.ceil(te.count / 4),
          Te = be % v.width,
          J = Math.floor(be / v.width),
          D = Me,
          ie = 1;
        (t.pixelStorei(n.UNPACK_SKIP_PIXELS, Te),
          t.pixelStorei(n.UNPACK_SKIP_ROWS, J),
          t.texSubImage2D(n.TEXTURE_2D, 0, Te, J, D, ie, W, fe, v.data));
      }
      (A.clearUpdateRanges(),
        t.pixelStorei(n.UNPACK_ROW_LENGTH, ne),
        t.pixelStorei(n.UNPACK_SKIP_PIXELS, le),
        t.pixelStorei(n.UNPACK_SKIP_ROWS, Ee));
    }
  }
  function ae(A, v, W) {
    let fe = n.TEXTURE_2D;
    ((v.isDataArrayTexture || v.isCompressedArrayTexture) && (fe = n.TEXTURE_2D_ARRAY),
      v.isData3DTexture && (fe = n.TEXTURE_3D));
    const he = K(A, v),
      Se = v.source;
    t.bindTexture(fe, A.__webglTexture, n.TEXTURE0 + W);
    const we = i.get(Se);
    if (Se.version !== we.__version || he === !0) {
      if ((t.activeTexture(n.TEXTURE0 + W), (typeof ImageBitmap < "u" && v.image instanceof ImageBitmap) === !1)) {
        const ie = ft.getPrimaries(ft.workingColorSpace),
          me = v.colorSpace === Ui ? null : ft.getPrimaries(v.colorSpace),
          Pe = v.colorSpace === Ui || ie === me ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
        (t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, v.flipY),
          t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha),
          t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, Pe));
      }
      t.pixelStorei(n.UNPACK_ALIGNMENT, v.unpackAlignment);
      let le = E(v.image, !1, s.maxTextureSize);
      le = He(v, le);
      const Ee = r.convert(v.format, v.colorSpace),
        F = r.convert(v.type);
      let ce = b(v.internalFormat, Ee, F, v.normalized, v.colorSpace, v.isVideoTexture);
      N(fe, v);
      let te;
      const be = v.mipmaps,
        Me = v.isVideoTexture !== !0,
        Te = we.__version === void 0 || he === !0,
        J = Se.dataReady,
        D = S(v, le);
      if (v.isDepthTexture)
        ((ce = p(v.format === Bi, v.type)),
          Te &&
            (Me
              ? t.texStorage2D(n.TEXTURE_2D, 1, ce, le.width, le.height)
              : t.texImage2D(n.TEXTURE_2D, 0, ce, le.width, le.height, 0, Ee, F, null)));
      else if (v.isDataTexture)
        if (be.length > 0) {
          Me && Te && t.texStorage2D(n.TEXTURE_2D, D, ce, be[0].width, be[0].height);
          for (let ie = 0, me = be.length; ie < me; ie++)
            ((te = be[ie]),
              Me
                ? J && t.texSubImage2D(n.TEXTURE_2D, ie, 0, 0, te.width, te.height, Ee, F, te.data)
                : t.texImage2D(n.TEXTURE_2D, ie, ce, te.width, te.height, 0, Ee, F, te.data));
          v.generateMipmaps = !1;
        } else
          Me
            ? (Te && t.texStorage2D(n.TEXTURE_2D, D, ce, le.width, le.height), J && se(v, le, Ee, F))
            : t.texImage2D(n.TEXTURE_2D, 0, ce, le.width, le.height, 0, Ee, F, le.data);
      else if (v.isCompressedTexture)
        if (v.isCompressedArrayTexture) {
          Me && Te && t.texStorage3D(n.TEXTURE_2D_ARRAY, D, ce, be[0].width, be[0].height, le.depth);
          for (let ie = 0, me = be.length; ie < me; ie++)
            if (((te = be[ie]), v.format !== Jn))
              if (Ee !== null)
                if (Me) {
                  if (J)
                    if (v.layerUpdates.size > 0) {
                      const Pe = $u(te.width, te.height, v.format, v.type);
                      for (const ge of v.layerUpdates) {
                        const Ue = te.data.subarray(
                          (ge * Pe) / te.data.BYTES_PER_ELEMENT,
                          ((ge + 1) * Pe) / te.data.BYTES_PER_ELEMENT,
                        );
                        t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, ie, 0, 0, ge, te.width, te.height, 1, Ee, Ue);
                      }
                    } else
                      t.compressedTexSubImage3D(
                        n.TEXTURE_2D_ARRAY,
                        ie,
                        0,
                        0,
                        0,
                        te.width,
                        te.height,
                        le.depth,
                        Ee,
                        te.data,
                      );
                } else
                  t.compressedTexImage3D(n.TEXTURE_2D_ARRAY, ie, ce, te.width, te.height, le.depth, 0, te.data, 0, 0);
              else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              Me
                ? J && t.texSubImage3D(n.TEXTURE_2D_ARRAY, ie, 0, 0, 0, te.width, te.height, le.depth, Ee, F, te.data)
                : t.texImage3D(n.TEXTURE_2D_ARRAY, ie, ce, te.width, te.height, le.depth, 0, Ee, F, te.data);
          v.layerUpdates.size > 0 && v.clearLayerUpdates();
        } else {
          Me && Te && t.texStorage2D(n.TEXTURE_2D, D, ce, be[0].width, be[0].height);
          for (let ie = 0, me = be.length; ie < me; ie++)
            ((te = be[ie]),
              v.format !== Jn
                ? Ee !== null
                  ? Me
                    ? J && t.compressedTexSubImage2D(n.TEXTURE_2D, ie, 0, 0, te.width, te.height, Ee, te.data)
                    : t.compressedTexImage2D(n.TEXTURE_2D, ie, ce, te.width, te.height, 0, te.data)
                  : Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()")
                : Me
                  ? J && t.texSubImage2D(n.TEXTURE_2D, ie, 0, 0, te.width, te.height, Ee, F, te.data)
                  : t.texImage2D(n.TEXTURE_2D, ie, ce, te.width, te.height, 0, Ee, F, te.data));
        }
      else if (v.isDataArrayTexture)
        if (Me) {
          if ((Te && t.texStorage3D(n.TEXTURE_2D_ARRAY, D, ce, le.width, le.height, le.depth), J))
            if (v.layerUpdates.size > 0) {
              const ie = $u(le.width, le.height, v.format, v.type);
              for (const me of v.layerUpdates) {
                const Pe = le.data.subarray(
                  (me * ie) / le.data.BYTES_PER_ELEMENT,
                  ((me + 1) * ie) / le.data.BYTES_PER_ELEMENT,
                );
                t.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, me, le.width, le.height, 1, Ee, F, Pe);
              }
              v.clearLayerUpdates();
            } else t.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, 0, le.width, le.height, le.depth, Ee, F, le.data);
        } else t.texImage3D(n.TEXTURE_2D_ARRAY, 0, ce, le.width, le.height, le.depth, 0, Ee, F, le.data);
      else if (v.isData3DTexture)
        Me
          ? (Te && t.texStorage3D(n.TEXTURE_3D, D, ce, le.width, le.height, le.depth),
            J && t.texSubImage3D(n.TEXTURE_3D, 0, 0, 0, 0, le.width, le.height, le.depth, Ee, F, le.data))
          : t.texImage3D(n.TEXTURE_3D, 0, ce, le.width, le.height, le.depth, 0, Ee, F, le.data);
      else if (v.isFramebufferTexture) {
        if (Te)
          if (Me) t.texStorage2D(n.TEXTURE_2D, D, ce, le.width, le.height);
          else {
            let ie = le.width,
              me = le.height;
            for (let Pe = 0; Pe < D; Pe++)
              (t.texImage2D(n.TEXTURE_2D, Pe, ce, ie, me, 0, Ee, F, null), (ie >>= 1), (me >>= 1));
          }
      } else if (v.isHTMLTexture) {
        if ("texElementImage2D" in n) {
          const ie = n.canvas;
          if ((ie.hasAttribute("layoutsubtree") || ie.setAttribute("layoutsubtree", "true"), le.parentNode !== ie)) {
            (ie.appendChild(le),
              f.add(v),
              (ie.onpaint = (me) => {
                const Pe = me.changedElements;
                for (const ge of f) Pe.includes(ge.image) && (ge.needsUpdate = !0);
              }),
              ie.requestPaint());
            return;
          }
          if (n.texElementImage2D.length === 3) n.texElementImage2D(n.TEXTURE_2D, n.RGBA8, le);
          else {
            const Pe = n.RGBA,
              ge = n.RGBA,
              Ue = n.UNSIGNED_BYTE;
            n.texElementImage2D(n.TEXTURE_2D, 0, Pe, ge, Ue, le);
          }
          (n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.LINEAR),
            n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE),
            n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE));
        }
      } else if (be.length > 0) {
        if (Me && Te) {
          const ie = qe(be[0]);
          t.texStorage2D(n.TEXTURE_2D, D, ce, ie.width, ie.height);
        }
        for (let ie = 0, me = be.length; ie < me; ie++)
          ((te = be[ie]),
            Me
              ? J && t.texSubImage2D(n.TEXTURE_2D, ie, 0, 0, Ee, F, te)
              : t.texImage2D(n.TEXTURE_2D, ie, ce, Ee, F, te));
        v.generateMipmaps = !1;
      } else if (Me) {
        if (Te) {
          const ie = qe(le);
          t.texStorage2D(n.TEXTURE_2D, D, ce, ie.width, ie.height);
        }
        J && t.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, Ee, F, le);
      } else t.texImage2D(n.TEXTURE_2D, 0, ce, Ee, F, le);
      (w(v) && v.mipmapsAutoUpdate === !0 && y(fe), (we.__version = Se.version), v.onUpdate && v.onUpdate(v));
    }
    A.__version = v.version;
  }
  function ve(A, v, W) {
    if (v.image.length !== 6) return;
    const fe = K(A, v),
      he = v.source;
    t.bindTexture(n.TEXTURE_CUBE_MAP, A.__webglTexture, n.TEXTURE0 + W);
    const Se = i.get(he);
    if (he.version !== Se.__version || fe === !0) {
      t.activeTexture(n.TEXTURE0 + W);
      const we = ft.getPrimaries(ft.workingColorSpace),
        ne = v.colorSpace === Ui ? null : ft.getPrimaries(v.colorSpace),
        le = v.colorSpace === Ui || we === ne ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
      (t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, v.flipY),
        t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha),
        t.pixelStorei(n.UNPACK_ALIGNMENT, v.unpackAlignment),
        t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, le));
      const Ee = v.isCompressedTexture || v.image[0].isCompressedTexture,
        F = v.image[0] && v.image[0].isDataTexture,
        ce = [];
      for (let ge = 0; ge < 6; ge++)
        (!Ee && !F ? (ce[ge] = E(v.image[ge], !0, s.maxCubemapSize)) : (ce[ge] = F ? v.image[ge].image : v.image[ge]),
          (ce[ge] = He(v, ce[ge])));
      const te = ce[0],
        be = r.convert(v.format, v.colorSpace),
        Me = r.convert(v.type);
      let Te = b(v.internalFormat, be, Me, v.normalized, v.colorSpace);
      const J = v.isVideoTexture !== !0,
        D = Se.__version === void 0 || fe === !0,
        ie = he.dataReady;
      let me = S(v, te);
      N(n.TEXTURE_CUBE_MAP, v);
      let Pe;
      if (v.isDepthTexture) {
        if (((Te = p(v.format === Bi, v.type)), D))
          if (J) t.texStorage2D(n.TEXTURE_CUBE_MAP, 1, Te, te.width, te.height);
          else
            for (let ge = 0; ge < 6; ge++)
              t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, 0, Te, te.width, te.height, 0, be, Me, null);
      } else if (Ee) {
        J && D && t.texStorage2D(n.TEXTURE_CUBE_MAP, me, Te, te.width, te.height);
        for (let ge = 0; ge < 6; ge++) {
          Pe = ce[ge].mipmaps;
          for (let Ue = 0; Ue < Pe.length; Ue++) {
            const xt = Pe[Ue];
            v.format !== Jn
              ? be !== null
                ? J
                  ? ie &&
                    t.compressedTexSubImage2D(
                      n.TEXTURE_CUBE_MAP_POSITIVE_X + ge,
                      Ue,
                      0,
                      0,
                      xt.width,
                      xt.height,
                      be,
                      xt.data,
                    )
                  : t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, Ue, Te, xt.width, xt.height, 0, xt.data)
                : Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()")
              : J
                ? ie &&
                  t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, Ue, 0, 0, xt.width, xt.height, be, Me, xt.data)
                : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, Ue, Te, xt.width, xt.height, 0, be, Me, xt.data);
          }
        }
      } else {
        if (((Pe = v.mipmaps), J && D)) {
          Pe.length > 0 && me++;
          const ge = qe(ce[0]);
          t.texStorage2D(n.TEXTURE_CUBE_MAP, me, Te, ge.width, ge.height);
        }
        for (let ge = 0; ge < 6; ge++)
          if (F) {
            J
              ? ie &&
                t.texSubImage2D(
                  n.TEXTURE_CUBE_MAP_POSITIVE_X + ge,
                  0,
                  0,
                  0,
                  ce[ge].width,
                  ce[ge].height,
                  be,
                  Me,
                  ce[ge].data,
                )
              : t.texImage2D(
                  n.TEXTURE_CUBE_MAP_POSITIVE_X + ge,
                  0,
                  Te,
                  ce[ge].width,
                  ce[ge].height,
                  0,
                  be,
                  Me,
                  ce[ge].data,
                );
            for (let Ue = 0; Ue < Pe.length; Ue++) {
              const jt = Pe[Ue].image[ge].image;
              J
                ? ie &&
                  t.texSubImage2D(
                    n.TEXTURE_CUBE_MAP_POSITIVE_X + ge,
                    Ue + 1,
                    0,
                    0,
                    jt.width,
                    jt.height,
                    be,
                    Me,
                    jt.data,
                  )
                : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, Ue + 1, Te, jt.width, jt.height, 0, be, Me, jt.data);
            }
          } else {
            J
              ? ie && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, 0, 0, 0, be, Me, ce[ge])
              : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, 0, Te, be, Me, ce[ge]);
            for (let Ue = 0; Ue < Pe.length; Ue++) {
              const xt = Pe[Ue];
              J
                ? ie && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, Ue + 1, 0, 0, be, Me, xt.image[ge])
                : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + ge, Ue + 1, Te, be, Me, xt.image[ge]);
            }
          }
      }
      (w(v) && v.mipmapsAutoUpdate === !0 && y(n.TEXTURE_CUBE_MAP),
        (Se.__version = he.version),
        v.onUpdate && v.onUpdate(v));
    }
    A.__version = v.version;
  }
  function de(A, v, W, fe, he, Se) {
    const we = r.convert(W.format, W.colorSpace),
      ne = r.convert(W.type),
      le = b(W.internalFormat, we, ne, W.normalized, W.colorSpace),
      Ee = i.get(v),
      F = i.get(W);
    if (((F.__renderTarget = v), !Ee.__hasExternalTextures)) {
      const ce = Math.max(1, v.width >> Se),
        te = Math.max(1, v.height >> Se);
      he === n.TEXTURE_3D || he === n.TEXTURE_2D_ARRAY
        ? t.texImage3D(he, Se, le, ce, te, v.depth, 0, we, ne, null)
        : t.texImage2D(he, Se, le, ce, te, 0, we, ne, null);
    }
    (t.bindFramebuffer(n.FRAMEBUFFER, A),
      pe(v)
        ? o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, fe, he, F.__webglTexture, 0, ze(v))
        : (he === n.TEXTURE_2D || (he >= n.TEXTURE_CUBE_MAP_POSITIVE_X && he <= n.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
          n.framebufferTexture2D(n.FRAMEBUFFER, fe, he, F.__webglTexture, Se),
      t.bindFramebuffer(n.FRAMEBUFFER, null));
  }
  function _e(A, v, W) {
    if ((n.bindRenderbuffer(n.RENDERBUFFER, A), v.depthBuffer)) {
      const fe = v.depthTexture,
        he = fe && fe.isDepthTexture ? fe.type : null,
        Se = p(v.stencilBuffer, he),
        we = v.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
      (pe(v)
        ? o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, ze(v), Se, v.width, v.height)
        : W
          ? n.renderbufferStorageMultisample(n.RENDERBUFFER, ze(v), Se, v.width, v.height)
          : n.renderbufferStorage(n.RENDERBUFFER, Se, v.width, v.height),
        n.framebufferRenderbuffer(n.FRAMEBUFFER, we, n.RENDERBUFFER, A));
    } else {
      const fe = v.textures;
      for (let he = 0; he < fe.length; he++) {
        const Se = fe[he],
          we = r.convert(Se.format, Se.colorSpace),
          ne = r.convert(Se.type),
          le = b(Se.internalFormat, we, ne, Se.normalized, Se.colorSpace);
        pe(v)
          ? o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, ze(v), le, v.width, v.height)
          : W
            ? n.renderbufferStorageMultisample(n.RENDERBUFFER, ze(v), le, v.width, v.height)
            : n.renderbufferStorage(n.RENDERBUFFER, le, v.width, v.height);
      }
    }
    n.bindRenderbuffer(n.RENDERBUFFER, null);
  }
  function oe(A, v, W) {
    const fe = v.isWebGLCubeRenderTarget === !0;
    if ((t.bindFramebuffer(n.FRAMEBUFFER, A), !(v.depthTexture && v.depthTexture.isDepthTexture)))
      throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    const he = i.get(v.depthTexture);
    he.__renderTarget = v;
    const Se = fe ? v.depthTexture.image[0] : v.depthTexture.image;
    ((!he.__webglTexture || Se.width !== v.width || Se.height !== v.height) &&
      ((Se.width = v.width), (Se.height = v.height), (v.depthTexture.needsUpdate = !0)),
      fe ? Le(v.depthTexture, 0) : Ae(v.depthTexture, 0));
    const we = he.__webglTexture,
      ne = ze(v),
      le = fe ? n.TEXTURE_CUBE_MAP_POSITIVE_X + W : n.TEXTURE_2D,
      Ee = v.depthTexture.format === Bi ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
    if (v.depthTexture.format === Vi)
      pe(v)
        ? o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, Ee, le, we, 0, ne)
        : n.framebufferTexture2D(n.FRAMEBUFFER, Ee, le, we, 0);
    else if (v.depthTexture.format === Bi)
      pe(v)
        ? o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, Ee, le, we, 0, ne)
        : n.framebufferTexture2D(n.FRAMEBUFFER, Ee, le, we, 0);
    else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function Ie(A) {
    const v = i.get(A),
      W = A.isWebGLCubeRenderTarget === !0;
    if (v.__boundDepthTexture !== A.depthTexture) {
      const fe = A.depthTexture;
      if ((v.__depthDisposeCallback && v.__depthDisposeCallback(), fe)) {
        const he = () => {
          (delete v.__boundDepthTexture, delete v.__depthDisposeCallback, fe.removeEventListener("dispose", he));
        };
        (fe.addEventListener("dispose", he), (v.__depthDisposeCallback = he));
      }
      v.__boundDepthTexture = fe;
    }
    if (A.depthTexture && !v.__autoAllocateDepthBuffer)
      if (W) for (let fe = 0; fe < 6; fe++) oe(v.__webglFramebuffer[fe], A, fe);
      else A.texture.mipmaps.length > 0 ? oe(v.__webglFramebuffer[0], A, 0) : oe(v.__webglFramebuffer, A, 0);
    else if (W) {
      v.__webglDepthbuffer = [];
      for (let fe = 0; fe < 6; fe++)
        if ((t.bindFramebuffer(n.FRAMEBUFFER, v.__webglFramebuffer[fe]), v.__webglDepthbuffer[fe] === void 0))
          ((v.__webglDepthbuffer[fe] = n.createRenderbuffer()), _e(v.__webglDepthbuffer[fe], A, !1));
        else {
          const he = A.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT,
            Se = v.__webglDepthbuffer[fe];
          (n.bindRenderbuffer(n.RENDERBUFFER, Se), n.framebufferRenderbuffer(n.FRAMEBUFFER, he, n.RENDERBUFFER, Se));
        }
    } else if (
      (A.texture.mipmaps.length > 0
        ? t.bindFramebuffer(n.FRAMEBUFFER, v.__webglFramebuffer[0])
        : t.bindFramebuffer(n.FRAMEBUFFER, v.__webglFramebuffer),
      v.__webglDepthbuffer === void 0)
    )
      ((v.__webglDepthbuffer = n.createRenderbuffer()), _e(v.__webglDepthbuffer, A, !1));
    else {
      const he = A.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT,
        Se = v.__webglDepthbuffer;
      (n.bindRenderbuffer(n.RENDERBUFFER, Se), n.framebufferRenderbuffer(n.FRAMEBUFFER, he, n.RENDERBUFFER, Se));
    }
    t.bindFramebuffer(n.FRAMEBUFFER, null);
  }
  function ye(A, v, W) {
    const fe = i.get(A);
    (v !== void 0 && de(fe.__webglFramebuffer, A, A.texture, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, 0),
      W !== void 0 && Ie(A));
  }
  function Ne(A) {
    const v = A.texture,
      W = i.get(A),
      fe = i.get(v);
    (A.addEventListener("dispose", G), O(A));
    const he = A.textures,
      Se = A.isWebGLCubeRenderTarget === !0,
      we = he.length > 1;
    if (
      (we ||
        (fe.__webglTexture === void 0 && (fe.__webglTexture = n.createTexture()),
        (fe.__version = v.version),
        a.memory.textures++),
      Se)
    ) {
      W.__webglFramebuffer = [];
      for (let ne = 0; ne < 6; ne++)
        if (v.mipmaps.length > 0) {
          W.__webglFramebuffer[ne] = [];
          for (let le = 0; le < v.mipmaps.length; le++) W.__webglFramebuffer[ne][le] = n.createFramebuffer();
        } else W.__webglFramebuffer[ne] = n.createFramebuffer();
    } else {
      if (v.mipmaps.length > 0) {
        W.__webglFramebuffer = [];
        for (let ne = 0; ne < v.mipmaps.length; ne++) W.__webglFramebuffer[ne] = n.createFramebuffer();
      } else W.__webglFramebuffer = n.createFramebuffer();
      if (we)
        for (let ne = 0, le = he.length; ne < le; ne++) {
          const Ee = i.get(he[ne]);
          Ee.__webglTexture === void 0 && ((Ee.__webglTexture = n.createTexture()), a.memory.textures++);
        }
      if (A.samples > 0 && pe(A) === !1) {
        ((W.__webglMultisampledFramebuffer = n.createFramebuffer()),
          (W.__webglColorRenderbuffer = []),
          t.bindFramebuffer(n.FRAMEBUFFER, W.__webglMultisampledFramebuffer));
        for (let ne = 0; ne < he.length; ne++) {
          const le = he[ne];
          ((W.__webglColorRenderbuffer[ne] = n.createRenderbuffer()),
            n.bindRenderbuffer(n.RENDERBUFFER, W.__webglColorRenderbuffer[ne]));
          const Ee = r.convert(le.format, le.colorSpace),
            F = r.convert(le.type),
            ce = b(le.internalFormat, Ee, F, le.normalized, le.colorSpace, A.isXRRenderTarget === !0),
            te = ze(A);
          (n.renderbufferStorageMultisample(n.RENDERBUFFER, te, ce, A.width, A.height),
            n.framebufferRenderbuffer(
              n.FRAMEBUFFER,
              n.COLOR_ATTACHMENT0 + ne,
              n.RENDERBUFFER,
              W.__webglColorRenderbuffer[ne],
            ));
        }
        (n.bindRenderbuffer(n.RENDERBUFFER, null),
          A.depthBuffer &&
            ((W.__webglDepthRenderbuffer = n.createRenderbuffer()), _e(W.__webglDepthRenderbuffer, A, !0)),
          t.bindFramebuffer(n.FRAMEBUFFER, null));
      }
    }
    if (Se) {
      (t.bindTexture(n.TEXTURE_CUBE_MAP, fe.__webglTexture), N(n.TEXTURE_CUBE_MAP, v));
      for (let ne = 0; ne < 6; ne++)
        if (v.mipmaps.length > 0)
          for (let le = 0; le < v.mipmaps.length; le++)
            de(W.__webglFramebuffer[ne][le], A, v, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + ne, le);
        else de(W.__webglFramebuffer[ne], A, v, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + ne, 0);
      (w(v)
        ? y(n.TEXTURE_CUBE_MAP)
        : v.mipmaps.length > 0 && n.texParameteri(n.TEXTURE_CUBE_MAP, n.TEXTURE_MAX_LEVEL, v.mipmaps.length - 1),
        t.unbindTexture());
    } else if (we) {
      for (let ne = 0, le = he.length; ne < le; ne++) {
        const Ee = he[ne],
          F = i.get(Ee);
        let ce = n.TEXTURE_2D;
        ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) &&
          (ce = A.isWebGL3DRenderTarget ? n.TEXTURE_3D : n.TEXTURE_2D_ARRAY),
          t.bindTexture(ce, F.__webglTexture),
          N(ce, Ee),
          de(W.__webglFramebuffer, A, Ee, n.COLOR_ATTACHMENT0 + ne, ce, 0),
          w(Ee) && y(ce));
      }
      t.unbindTexture();
    } else {
      let ne = n.TEXTURE_2D;
      if (
        ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) &&
          (ne = A.isWebGL3DRenderTarget ? n.TEXTURE_3D : n.TEXTURE_2D_ARRAY),
        t.bindTexture(ne, fe.__webglTexture),
        N(ne, v),
        v.mipmaps.length > 0)
      )
        for (let le = 0; le < v.mipmaps.length; le++) de(W.__webglFramebuffer[le], A, v, n.COLOR_ATTACHMENT0, ne, le);
      else de(W.__webglFramebuffer, A, v, n.COLOR_ATTACHMENT0, ne, 0);
      (w(v) ? y(ne) : v.mipmaps.length > 0 && n.texParameteri(ne, n.TEXTURE_MAX_LEVEL, v.mipmaps.length - 1),
        t.unbindTexture());
    }
    A.depthBuffer && Ie(A);
  }
  function P(A) {
    const v = A.textures;
    for (let W = 0, fe = v.length; W < fe; W++) {
      const he = v[W];
      if (w(he) && he.mipmapsAutoUpdate === !0) {
        const Se = C(A),
          we = i.get(he).__webglTexture;
        (t.bindTexture(Se, we), y(Se), t.unbindTexture());
      }
    }
  }
  const Je = [];
  function $e(A) {
    if (A.samples > 0) {
      if (pe(A) === !1) {
        const v = A.textures,
          W = A.width,
          fe = A.height;
        let he = n.COLOR_BUFFER_BIT;
        const Se = A.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT,
          we = i.get(A),
          ne = v.length > 1;
        if (ne)
          for (let Ee = 0; Ee < v.length; Ee++)
            (t.bindFramebuffer(n.FRAMEBUFFER, we.__webglMultisampledFramebuffer),
              n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + Ee, n.RENDERBUFFER, null),
              t.bindFramebuffer(n.FRAMEBUFFER, we.__webglFramebuffer),
              n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + Ee, n.TEXTURE_2D, null, 0));
        (t.bindFramebuffer(n.READ_FRAMEBUFFER, we.__webglMultisampledFramebuffer),
          A.texture.mipmaps.length > 0
            ? t.bindFramebuffer(n.DRAW_FRAMEBUFFER, we.__webglFramebuffer[0])
            : t.bindFramebuffer(n.DRAW_FRAMEBUFFER, we.__webglFramebuffer));
        for (let Ee = 0; Ee < v.length; Ee++) {
          if (
            (A.resolveDepthBuffer &&
              (A.depthBuffer && (he |= n.DEPTH_BUFFER_BIT),
              A.stencilBuffer && A.resolveStencilBuffer && (he |= n.STENCIL_BUFFER_BIT)),
            ne)
          ) {
            n.framebufferRenderbuffer(
              n.READ_FRAMEBUFFER,
              n.COLOR_ATTACHMENT0,
              n.RENDERBUFFER,
              we.__webglColorRenderbuffer[Ee],
            );
            const F = i.get(v[Ee]).__webglTexture;
            n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, F, 0);
          }
          (n.blitFramebuffer(0, 0, W, fe, 0, 0, W, fe, he, n.NEAREST),
            l === !0 &&
              ((Je.length = 0),
              Je.push(n.COLOR_ATTACHMENT0 + Ee),
              A.depthBuffer && A.storeMultisampledDepthBuffer === !1 && Je.push(Se),
              n.invalidateFramebuffer(n.READ_FRAMEBUFFER, Je)));
        }
        if ((t.bindFramebuffer(n.READ_FRAMEBUFFER, null), t.bindFramebuffer(n.DRAW_FRAMEBUFFER, null), ne))
          for (let Ee = 0; Ee < v.length; Ee++) {
            (t.bindFramebuffer(n.FRAMEBUFFER, we.__webglMultisampledFramebuffer),
              n.framebufferRenderbuffer(
                n.FRAMEBUFFER,
                n.COLOR_ATTACHMENT0 + Ee,
                n.RENDERBUFFER,
                we.__webglColorRenderbuffer[Ee],
              ));
            const F = i.get(v[Ee]).__webglTexture;
            (t.bindFramebuffer(n.FRAMEBUFFER, we.__webglFramebuffer),
              n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + Ee, n.TEXTURE_2D, F, 0));
          }
        t.bindFramebuffer(n.DRAW_FRAMEBUFFER, we.__webglMultisampledFramebuffer);
      } else if (A.depthBuffer && A.storeMultisampledDepthBuffer === !1 && l) {
        const v = A.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
        n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER, [v]);
      }
    }
  }
  function ze(A) {
    return Math.min(s.maxSamples, A.samples);
  }
  function pe(A) {
    const v = i.get(A);
    return A.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && v.__useRenderToTexture !== !1;
  }
  function ot(A) {
    const v = a.render.frame;
    u.get(A) !== v && (u.set(A, v), A.update());
  }
  function He(A, v) {
    const W = A.colorSpace,
      fe = A.format,
      he = A.type;
    return (
      A.isCompressedTexture === !0 ||
        A.isVideoTexture === !0 ||
        (W !== Fa &&
          W !== Ui &&
          (ft.getTransfer(W) === Mt
            ? (fe !== Jn || he !== gn) &&
              Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")
            : gt("WebGLTextures: Unsupported texture color space:", W))),
      v
    );
  }
  function qe(A) {
    return (
      typeof HTMLImageElement < "u" && A instanceof HTMLImageElement
        ? ((c.width = A.naturalWidth || A.width), (c.height = A.naturalHeight || A.height))
        : typeof VideoFrame < "u" && A instanceof VideoFrame
          ? ((c.width = A.displayWidth), (c.height = A.displayHeight))
          : ((c.width = A.width), (c.height = A.height)),
      c
    );
  }
  ((this.allocateTextureUnit = Be),
    (this.resetTextureUnits = V),
    (this.getTextureUnits = ue),
    (this.setTextureUnits = xe),
    (this.setTexture2D = Ae),
    (this.setTexture2DArray = De),
    (this.setTexture3D = We),
    (this.setTextureCube = Le),
    (this.rebindTextures = ye),
    (this.setupRenderTarget = Ne),
    (this.updateRenderTargetMipmap = P),
    (this.updateMultisampleRenderTarget = $e),
    (this.setupDepthRenderbuffer = Ie),
    (this.setupFrameBufferTexture = de),
    (this.useMultisampledRTT = pe),
    (this.dispose = Y));
}
function OS(n, e) {
  function t(i, s = Ui) {
    let r;
    const a = ft.getTransfer(s);
    if (i === gn) return n.UNSIGNED_BYTE;
    if (i === dc) return n.UNSIGNED_SHORT_4_4_4_4;
    if (i === pc) return n.UNSIGNED_SHORT_5_5_5_1;
    if (i === Yf) return n.UNSIGNED_INT_5_9_9_9_REV;
    if (i === $f) return n.UNSIGNED_INT_10F_11F_11F_REV;
    if (i === Xf) return n.BYTE;
    if (i === qf) return n.SHORT;
    if (i === wr) return n.UNSIGNED_SHORT;
    if (i === fc) return n.INT;
    if (i === ri) return n.UNSIGNED_INT;
    if (i === Zn) return n.FLOAT;
    if (i === ai) return n.HALF_FLOAT;
    if (i === Kf) return n.ALPHA;
    if (i === Zf) return n.RGB;
    if (i === Jn) return n.RGBA;
    if (i === Vi) return n.DEPTH_COMPONENT;
    if (i === Bi) return n.DEPTH_STENCIL;
    if (i === Jf) return n.RED;
    if (i === mc) return n.RED_INTEGER;
    if (i === hs) return n.RG;
    if (i === gc) return n.RG_INTEGER;
    if (i === _c) return n.RGBA_INTEGER;
    if (i === Ma || i === Sa || i === ya || i === Ea)
      if (a === Mt)
        if (((r = e.get("WEBGL_compressed_texture_s3tc_srgb")), r !== null)) {
          if (i === Ma) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (i === Sa) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (i === ya) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (i === Ea) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      else if (((r = e.get("WEBGL_compressed_texture_s3tc")), r !== null)) {
        if (i === Ma) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (i === Sa) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (i === ya) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (i === Ea) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    if (i === fl || i === dl || i === pl || i === ml)
      if (((r = e.get("WEBGL_compressed_texture_pvrtc")), r !== null)) {
        if (i === fl) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (i === dl) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (i === pl) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (i === ml) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    if (i === gl || i === _l || i === vl || i === xl || i === Ml || i === Na || i === Sl)
      if (((r = e.get("WEBGL_compressed_texture_etc")), r !== null)) {
        if (i === gl || i === _l) return a === Mt ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (i === vl) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
        if (i === xl) return r.COMPRESSED_R11_EAC;
        if (i === Ml) return r.COMPRESSED_SIGNED_R11_EAC;
        if (i === Na) return r.COMPRESSED_RG11_EAC;
        if (i === Sl) return r.COMPRESSED_SIGNED_RG11_EAC;
      } else return null;
    if (
      i === yl ||
      i === El ||
      i === bl ||
      i === Tl ||
      i === Al ||
      i === wl ||
      i === Rl ||
      i === Cl ||
      i === Pl ||
      i === Ll ||
      i === Dl ||
      i === Il ||
      i === Nl ||
      i === Ul
    )
      if (((r = e.get("WEBGL_compressed_texture_astc")), r !== null)) {
        if (i === yl) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (i === El) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (i === bl) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (i === Tl) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (i === Al) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (i === wl) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (i === Rl) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (i === Cl) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (i === Pl) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (i === Ll) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (i === Dl) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (i === Il) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (i === Nl) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (i === Ul) return a === Mt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    if (i === Fl || i === Ol || i === Bl)
      if (((r = e.get("EXT_texture_compression_bptc")), r !== null)) {
        if (i === Fl) return a === Mt ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (i === Ol) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (i === Bl) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    if (i === zl || i === Hl || i === Ua || i === Gl)
      if (((r = e.get("EXT_texture_compression_rgtc")), r !== null)) {
        if (i === zl) return r.COMPRESSED_RED_RGTC1_EXT;
        if (i === Hl) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (i === Ua) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (i === Gl) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    return i === Hs ? n.UNSIGNED_INT_24_8 : n[i] !== void 0 ? n[i] : null;
  }
  return { convert: t };
}
const BS = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
  zS = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class HS {
  constructor() {
    ((this.texture = null), (this.mesh = null), (this.depthNear = 0), (this.depthFar = 0));
  }
  init(e, t) {
    if (this.texture === null) {
      const i = new pd(e.texture);
      ((e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) &&
        ((this.depthNear = e.depthNear), (this.depthFar = e.depthFar)),
        (this.texture = i));
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport,
        i = new fs({
          vertexShader: BS,
          fragmentShader: zS,
          uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } },
        });
      this.mesh = new oi(new ja(20, 20), i);
    }
    return this.mesh;
  }
  reset() {
    ((this.texture = null), (this.mesh = null));
  }
  getDepthTexture() {
    return this.texture;
  }
}
class GS extends Yi {
  constructor(e, t) {
    super();
    const i = this;
    let s = null,
      r = 1,
      a = null,
      o = "local-floor",
      l = 1,
      c = null,
      u = null,
      f = null,
      h = null,
      d = null,
      _ = null;
    const x = typeof XRWebGLBinding < "u",
      g = new HS(),
      m = {},
      E = t.getContextAttributes();
    let w = null,
      y = null;
    const C = [],
      b = [],
      p = new Ke();
    let S = null,
      O = null;
    const R = new Nn();
    R.viewport = new Lt();
    const I = new Nn();
    I.viewport = new Lt();
    const G = [R, I],
      X = new J_();
    let L = null,
      Y = null;
    ((this.cameraAutoUpdate = !0),
      (this.enabled = !1),
      (this.isPresenting = !1),
      (this.getController = function (re) {
        let Ae = C[re];
        return (Ae === void 0 && ((Ae = new bo()), (C[re] = Ae)), Ae.getTargetRaySpace());
      }),
      (this.getControllerGrip = function (re) {
        let Ae = C[re];
        return (Ae === void 0 && ((Ae = new bo()), (C[re] = Ae)), Ae.getGripSpace());
      }),
      (this.getHand = function (re) {
        let Ae = C[re];
        return (Ae === void 0 && ((Ae = new bo()), (C[re] = Ae)), Ae.getHandSpace());
      }));
    function Q(re) {
      const Ae = b.indexOf(re.inputSource);
      if (Ae === -1) return;
      const De = C[Ae];
      De !== void 0 &&
        (De.update(re.inputSource, re.frame, c || a), De.dispatchEvent({ type: re.type, data: re.inputSource }));
    }
    function B() {
      (s.removeEventListener("select", Q),
        s.removeEventListener("selectstart", Q),
        s.removeEventListener("selectend", Q),
        s.removeEventListener("squeeze", Q),
        s.removeEventListener("squeezestart", Q),
        s.removeEventListener("squeezeend", Q),
        s.removeEventListener("end", B),
        s.removeEventListener("inputsourceschange", k));
      for (let re = 0; re < C.length; re++) {
        const Ae = b[re];
        Ae !== null && ((b[re] = null), C[re].disconnect(Ae));
      }
      ((L = null), (Y = null), g.reset());
      for (const re in m) delete m[re];
      if (
        (e.setRenderTarget(w),
        (d = null),
        (h = null),
        (f = null),
        (s = null),
        (y = null),
        Be.stop(),
        (i.isPresenting = !1),
        e.setPixelRatio(S),
        e.setSize(p.width, p.height, !1),
        O !== null)
      ) {
        const re = O.camera;
        ((re.fov = O.fov), (re.zoom = O.zoom), re.updateProjectionMatrix(), (O = null));
      }
      i.dispatchEvent({ type: "sessionend" });
    }
    ((this.setFramebufferScaleFactor = function (re) {
      ((r = re), i.isPresenting === !0 && Ze("WebXRManager: Cannot change framebuffer scale while presenting."));
    }),
      (this.setReferenceSpaceType = function (re) {
        ((o = re), i.isPresenting === !0 && Ze("WebXRManager: Cannot change reference space type while presenting."));
      }),
      (this.getReferenceSpace = function () {
        return c || a;
      }),
      (this.setReferenceSpace = function (re) {
        c = re;
      }),
      (this.getBaseLayer = function () {
        return h !== null ? h : d;
      }),
      (this.getBinding = function () {
        return (f === null && x && (f = new XRWebGLBinding(s, t)), f);
      }),
      (this.getFrame = function () {
        return _;
      }),
      (this.getSession = function () {
        return s;
      }),
      (this.setSession = async function (re) {
        if (((s = re), s !== null)) {
          if (
            ((w = e.getRenderTarget()),
            s.addEventListener("select", Q),
            s.addEventListener("selectstart", Q),
            s.addEventListener("selectend", Q),
            s.addEventListener("squeeze", Q),
            s.addEventListener("squeezestart", Q),
            s.addEventListener("squeezeend", Q),
            s.addEventListener("end", B),
            s.addEventListener("inputsourceschange", k),
            E.xrCompatible !== !0 && (await t.makeXRCompatible()),
            (S = e.getPixelRatio()),
            e.getSize(p),
            x && "createProjectionLayer" in XRWebGLBinding.prototype)
          ) {
            let De = null,
              We = null,
              Le = null;
            E.depth &&
              ((Le = E.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24),
              (De = E.stencil ? Bi : Vi),
              (We = E.stencil ? Hs : ri));
            const Ye = { colorFormat: t.RGBA8, depthFormat: Le, scaleFactor: r };
            ((f = this.getBinding()),
              (h = f.createProjectionLayer(Ye)),
              s.updateRenderState({ layers: [h] }),
              e.setPixelRatio(1),
              e.setSize(h.textureWidth, h.textureHeight, !1),
              (y = new ei(h.textureWidth, h.textureHeight, {
                format: Jn,
                type: gn,
                depthTexture: new Gs(
                  h.textureWidth,
                  h.textureHeight,
                  We,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  De,
                ),
                stencilBuffer: E.stencil,
                colorSpace: e.outputColorSpace,
                samples: E.antialias ? 4 : 0,
                resolveDepthBuffer: h.ignoreDepthValues === !1,
                resolveStencilBuffer: h.ignoreDepthValues === !1,
                storeMultisampledDepthBuffer: h.ignoreDepthValues === !1,
                storeMultisampledStencilBuffer: h.ignoreDepthValues === !1,
              })));
          } else {
            const De = {
              antialias: E.antialias,
              alpha: !0,
              depth: E.depth,
              stencil: E.stencil,
              framebufferScaleFactor: r,
            };
            ((d = new XRWebGLLayer(s, t, De)),
              s.updateRenderState({ baseLayer: d }),
              e.setPixelRatio(1),
              e.setSize(d.framebufferWidth, d.framebufferHeight, !1),
              (y = new ei(d.framebufferWidth, d.framebufferHeight, {
                format: Jn,
                type: gn,
                colorSpace: e.outputColorSpace,
                stencilBuffer: E.stencil,
                resolveDepthBuffer: d.ignoreDepthValues === !1,
                resolveStencilBuffer: d.ignoreDepthValues === !1,
                storeMultisampledDepthBuffer: d.ignoreDepthValues === !1,
                storeMultisampledStencilBuffer: d.ignoreDepthValues === !1,
              })));
          }
          ((y.isXRRenderTarget = !0),
            this.setFoveation(l),
            (c = null),
            (a = await s.requestReferenceSpace(o)),
            Be.setContext(s),
            Be.start(),
            (i.isPresenting = !0),
            i.dispatchEvent({ type: "sessionstart" }));
        }
      }),
      (this.getEnvironmentBlendMode = function () {
        if (s !== null) return s.environmentBlendMode;
      }),
      (this.getDepthTexture = function () {
        return g.getDepthTexture();
      }));
    function k(re) {
      for (let Ae = 0; Ae < re.removed.length; Ae++) {
        const De = re.removed[Ae],
          We = b.indexOf(De);
        We >= 0 && ((b[We] = null), C[We].disconnect(De));
      }
      for (let Ae = 0; Ae < re.added.length; Ae++) {
        const De = re.added[Ae];
        let We = b.indexOf(De);
        if (We === -1) {
          for (let Ye = 0; Ye < C.length; Ye++)
            if (Ye >= b.length) {
              (b.push(De), (We = Ye));
              break;
            } else if (b[Ye] === null) {
              ((b[Ye] = De), (We = Ye));
              break;
            }
          if (We === -1) break;
        }
        const Le = C[We];
        Le && Le.connect(De);
      }
    }
    function U(re, Ae) {
      (Ae === null ? re.matrixWorld.copy(re.matrix) : re.matrixWorld.multiplyMatrices(Ae.matrixWorld, re.matrix),
        re.matrixWorldInverse.copy(re.matrixWorld).invert());
    }
    this.updateCamera = function (re) {
      if (s === null) return;
      let Ae = re.near,
        De = re.far;
      (g.texture !== null && (g.depthNear > 0 && (Ae = g.depthNear), g.depthFar > 0 && (De = g.depthFar)),
        (X.near = I.near = R.near = Ae),
        (X.far = I.far = R.far = De),
        (L !== X.near || Y !== X.far) &&
          (s.updateRenderState({ depthNear: X.near, depthFar: X.far }), (L = X.near), (Y = X.far)),
        (X.layers.mask = re.layers.mask | 6),
        (R.layers.mask = X.layers.mask & -5),
        (I.layers.mask = X.layers.mask & -3));
      const We = re.parent,
        Le = X.cameras;
      U(X, We);
      for (let Ye = 0; Ye < Le.length; Ye++) U(Le[Ye], We);
      (X.projectionMatrix.copy(R.projectionMatrix),
        X.projectionMatrixInverse.copy(R.projectionMatrixInverse),
        O === null && re.isPerspectiveCamera && (O = { camera: re, fov: re.fov, zoom: re.zoom }),
        V(re, X, We));
    };
    function V(re, Ae, De) {
      (De === null
        ? re.matrix.copy(Ae.matrixWorld)
        : (re.matrix.copy(De.matrixWorld), re.matrix.invert(), re.matrix.multiply(Ae.matrixWorld)),
        re.matrix.decompose(re.position, re.quaternion, re.scale),
        re.updateMatrixWorld(!0),
        re.projectionMatrix.copy(Ae.projectionMatrix),
        re.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),
        re.isPerspectiveCamera && ((re.fov = Cr * 2 * Math.atan(1 / re.projectionMatrix.elements[5])), (re.zoom = 1)));
    }
    ((this.getCamera = function () {
      return X;
    }),
      (this.getFoveation = function () {
        if (!(h === null && d === null)) return l;
      }),
      (this.setFoveation = function (re) {
        ((l = re),
          h !== null && (h.fixedFoveation = re),
          d !== null && d.fixedFoveation !== void 0 && (d.fixedFoveation = re));
      }),
      (this.hasDepthSensing = function () {
        return g.texture !== null;
      }),
      (this.getDepthSensingMesh = function () {
        return g.getMesh(X);
      }),
      (this.getCameraTexture = function (re) {
        return m[re];
      }));
    let ue = null;
    function xe(re, Ae) {
      if (((u = Ae.getViewerPose(c || a)), (_ = Ae), u !== null)) {
        const De = u.views;
        d !== null && (e.setRenderTargetFramebuffer(y, d.framebuffer), e.setRenderTarget(y));
        let We = !1;
        De.length !== X.cameras.length && ((X.cameras.length = 0), (We = !0));
        for (let T = 0; T < De.length; T++) {
          const N = De[T];
          let K = null;
          if (d !== null) K = d.getViewport(N);
          else {
            const se = f.getViewSubImage(h, N);
            ((K = se.viewport),
              T === 0 && (e.setRenderTargetTextures(y, se.colorTexture, se.depthStencilTexture), e.setRenderTarget(y)));
          }
          let ee = G[T];
          (ee === void 0 && ((ee = new Nn()), ee.layers.enable(T), (ee.viewport = new Lt()), (G[T] = ee)),
            ee.matrix.fromArray(N.transform.matrix),
            ee.matrix.decompose(ee.position, ee.quaternion, ee.scale),
            ee.projectionMatrix.fromArray(N.projectionMatrix),
            ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),
            ee.viewport.set(K.x, K.y, K.width, K.height),
            T === 0 && (X.matrix.copy(ee.matrix), X.matrix.decompose(X.position, X.quaternion, X.scale)),
            We === !0 && X.cameras.push(ee));
        }
        const Le = s.enabledFeatures;
        if (Le && Le.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && x) {
          f = i.getBinding();
          const T = f.getDepthInformation(De[0]);
          T && T.isValid && T.texture && g.init(T, s.renderState);
        }
        if (Le && Le.includes("camera-access") && x) {
          (e.state.unbindTexture(), (f = i.getBinding()));
          for (let T = 0; T < De.length; T++) {
            const N = De[T].camera;
            if (N) {
              let K = m[N];
              K || ((K = new pd()), (m[N] = K));
              const ee = f.getCameraImage(N);
              K.sourceTexture = ee;
            }
          }
        }
      }
      for (let De = 0; De < C.length; De++) {
        const We = b[De],
          Le = C[De];
        We !== null && Le !== void 0 && Le.update(We, Ae, c || a);
      }
      (ue && ue(re, Ae), Ae.detectedPlanes && i.dispatchEvent({ type: "planesdetected", data: Ae }), (_ = null));
    }
    const Be = new xd();
    (Be.setAnimationLoop(xe),
      (this.setAnimationLoop = function (re) {
        ue = re;
      }),
      (this.dispose = function () {}));
  }
}
const kS = new Rt(),
  Cd = new tt();
Cd.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function VS(n, e) {
  function t(g, m) {
    (g.matrixAutoUpdate === !0 && g.updateMatrix(), m.value.copy(g.matrix));
  }
  function i(g, m) {
    (m.color.getRGB(g.fogColor.value, md(n)),
      m.isFog
        ? ((g.fogNear.value = m.near), (g.fogFar.value = m.far))
        : m.isFogExp2 && (g.fogDensity.value = m.density));
  }
  function s(g, m, E, w, y) {
    m.isNodeMaterial
      ? (m.uniformsNeedUpdate = !1)
      : m.isMeshBasicMaterial
        ? r(g, m)
        : m.isMeshLambertMaterial
          ? (r(g, m), m.envMap && (g.envMapIntensity.value = m.envMapIntensity))
          : m.isMeshToonMaterial
            ? (r(g, m), f(g, m))
            : m.isMeshPhongMaterial
              ? (r(g, m), u(g, m), m.envMap && (g.envMapIntensity.value = m.envMapIntensity))
              : m.isMeshStandardMaterial
                ? (r(g, m), h(g, m), m.isMeshPhysicalMaterial && d(g, m, y))
                : m.isMeshMatcapMaterial
                  ? (r(g, m), _(g, m))
                  : m.isMeshDepthMaterial
                    ? r(g, m)
                    : m.isMeshDistanceMaterial
                      ? (r(g, m), x(g, m))
                      : m.isMeshNormalMaterial
                        ? r(g, m)
                        : m.isLineBasicMaterial
                          ? (a(g, m), m.isLineDashedMaterial && o(g, m))
                          : m.isPointsMaterial
                            ? l(g, m, E, w)
                            : m.isSpriteMaterial
                              ? c(g, m)
                              : m.isShadowMaterial
                                ? (g.color.value.copy(m.color), (g.opacity.value = m.opacity))
                                : m.isShaderMaterial && (m.uniformsNeedUpdate = !1);
  }
  function r(g, m) {
    ((g.opacity.value = m.opacity),
      m.color && g.diffuse.value.copy(m.color),
      m.emissive && g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),
      m.map && ((g.map.value = m.map), t(m.map, g.mapTransform)),
      m.alphaMap && ((g.alphaMap.value = m.alphaMap), t(m.alphaMap, g.alphaMapTransform)),
      m.bumpMap &&
        ((g.bumpMap.value = m.bumpMap),
        t(m.bumpMap, g.bumpMapTransform),
        (g.bumpScale.value = m.bumpScale),
        m.side === hn && (g.bumpScale.value *= -1)),
      m.normalMap &&
        ((g.normalMap.value = m.normalMap),
        t(m.normalMap, g.normalMapTransform),
        g.normalScale.value.copy(m.normalScale),
        m.side === hn && g.normalScale.value.negate()),
      m.displacementMap &&
        ((g.displacementMap.value = m.displacementMap),
        t(m.displacementMap, g.displacementMapTransform),
        (g.displacementScale.value = m.displacementScale),
        (g.displacementBias.value = m.displacementBias)),
      m.emissiveMap && ((g.emissiveMap.value = m.emissiveMap), t(m.emissiveMap, g.emissiveMapTransform)),
      m.specularMap && ((g.specularMap.value = m.specularMap), t(m.specularMap, g.specularMapTransform)),
      m.alphaTest > 0 && (g.alphaTest.value = m.alphaTest));
    const E = e.get(m),
      w = E.envMap,
      y = E.envMapRotation;
    (w &&
      ((g.envMap.value = w),
      g.envMapRotation.value.setFromMatrix4(kS.makeRotationFromEuler(y)).transpose(),
      w.isCubeTexture && w.isRenderTargetTexture === !1 && g.envMapRotation.value.premultiply(Cd),
      (g.reflectivity.value = m.reflectivity),
      (g.ior.value = m.ior),
      (g.refractionRatio.value = m.refractionRatio)),
      m.lightMap &&
        ((g.lightMap.value = m.lightMap),
        (g.lightMapIntensity.value = m.lightMapIntensity),
        t(m.lightMap, g.lightMapTransform)),
      m.aoMap &&
        ((g.aoMap.value = m.aoMap), (g.aoMapIntensity.value = m.aoMapIntensity), t(m.aoMap, g.aoMapTransform)));
  }
  function a(g, m) {
    (g.diffuse.value.copy(m.color),
      (g.opacity.value = m.opacity),
      m.map && ((g.map.value = m.map), t(m.map, g.mapTransform)));
  }
  function o(g, m) {
    ((g.dashSize.value = m.dashSize), (g.totalSize.value = m.dashSize + m.gapSize), (g.scale.value = m.scale));
  }
  function l(g, m, E, w) {
    (g.diffuse.value.copy(m.color),
      (g.opacity.value = m.opacity),
      (g.size.value = m.size * E),
      (g.scale.value = w * 0.5),
      m.map && ((g.map.value = m.map), t(m.map, g.uvTransform)),
      m.alphaMap && ((g.alphaMap.value = m.alphaMap), t(m.alphaMap, g.alphaMapTransform)),
      m.alphaTest > 0 && (g.alphaTest.value = m.alphaTest));
  }
  function c(g, m) {
    (g.diffuse.value.copy(m.color),
      (g.opacity.value = m.opacity),
      (g.rotation.value = m.rotation),
      m.map && ((g.map.value = m.map), t(m.map, g.mapTransform)),
      m.alphaMap && ((g.alphaMap.value = m.alphaMap), t(m.alphaMap, g.alphaMapTransform)),
      m.alphaTest > 0 && (g.alphaTest.value = m.alphaTest));
  }
  function u(g, m) {
    (g.specular.value.copy(m.specular), (g.shininess.value = Math.max(m.shininess, 1e-4)));
  }
  function f(g, m) {
    m.gradientMap && (g.gradientMap.value = m.gradientMap);
  }
  function h(g, m) {
    ((g.metalness.value = m.metalness),
      m.metalnessMap && ((g.metalnessMap.value = m.metalnessMap), t(m.metalnessMap, g.metalnessMapTransform)),
      (g.roughness.value = m.roughness),
      m.roughnessMap && ((g.roughnessMap.value = m.roughnessMap), t(m.roughnessMap, g.roughnessMapTransform)),
      m.envMap && (g.envMapIntensity.value = m.envMapIntensity));
  }
  function d(g, m, E) {
    ((g.ior.value = m.ior),
      m.diffuseRoughness > 0 &&
        ((g.diffuseRoughness.value = m.diffuseRoughness),
        m.diffuseRoughnessMap &&
          ((g.diffuseRoughnessMap.value = m.diffuseRoughnessMap),
          t(m.diffuseRoughnessMap, g.diffuseRoughnessMapTransform))),
      m.sheen > 0 &&
        (g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),
        (g.sheenRoughness.value = m.sheenRoughness),
        m.sheenColorMap && ((g.sheenColorMap.value = m.sheenColorMap), t(m.sheenColorMap, g.sheenColorMapTransform)),
        m.sheenRoughnessMap &&
          ((g.sheenRoughnessMap.value = m.sheenRoughnessMap), t(m.sheenRoughnessMap, g.sheenRoughnessMapTransform))),
      m.clearcoat > 0 &&
        ((g.clearcoat.value = m.clearcoat),
        (g.clearcoatRoughness.value = m.clearcoatRoughness),
        m.clearcoatMap && ((g.clearcoatMap.value = m.clearcoatMap), t(m.clearcoatMap, g.clearcoatMapTransform)),
        m.clearcoatRoughnessMap &&
          ((g.clearcoatRoughnessMap.value = m.clearcoatRoughnessMap),
          t(m.clearcoatRoughnessMap, g.clearcoatRoughnessMapTransform)),
        m.clearcoatNormalMap &&
          ((g.clearcoatNormalMap.value = m.clearcoatNormalMap),
          t(m.clearcoatNormalMap, g.clearcoatNormalMapTransform),
          g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),
          m.side === hn && g.clearcoatNormalScale.value.negate())),
      m.dispersion > 0 && (g.dispersion.value = m.dispersion),
      m.retroreflectivity > 0 && (g.retroreflectivity.value = m.retroreflectivity),
      m.iridescence > 0 &&
        ((g.iridescence.value = m.iridescence),
        (g.iridescenceIOR.value = m.iridescenceIOR),
        (g.iridescenceThicknessMinimum.value = m.iridescenceThicknessMinimum),
        (g.iridescenceThicknessMaximum.value = m.iridescenceThicknessMaximum),
        m.iridescenceMap &&
          ((g.iridescenceMap.value = m.iridescenceMap), t(m.iridescenceMap, g.iridescenceMapTransform)),
        m.iridescenceThicknessMap &&
          ((g.iridescenceThicknessMap.value = m.iridescenceThicknessMap),
          t(m.iridescenceThicknessMap, g.iridescenceThicknessMapTransform))),
      m.transmission > 0 &&
        ((g.transmission.value = m.transmission),
        (g.transmissionSamplerMap.value = E.texture),
        g.transmissionSamplerSize.value.set(E.width, E.height),
        m.transmissionMap &&
          ((g.transmissionMap.value = m.transmissionMap), t(m.transmissionMap, g.transmissionMapTransform)),
        (g.thickness.value = m.thickness),
        m.thicknessMap && ((g.thicknessMap.value = m.thicknessMap), t(m.thicknessMap, g.thicknessMapTransform)),
        (g.attenuationDistance.value = m.attenuationDistance),
        g.attenuationColor.value.copy(m.attenuationColor)),
      m.anisotropy > 0 &&
        (g.anisotropyVector.value.set(
          m.anisotropy * Math.cos(m.anisotropyRotation),
          m.anisotropy * Math.sin(m.anisotropyRotation),
        ),
        m.anisotropyMap && ((g.anisotropyMap.value = m.anisotropyMap), t(m.anisotropyMap, g.anisotropyMapTransform))),
      (g.specularIntensity.value = m.specularIntensity),
      g.specularColor.value.copy(m.specularColor),
      m.specularColorMap &&
        ((g.specularColorMap.value = m.specularColorMap), t(m.specularColorMap, g.specularColorMapTransform)),
      m.specularIntensityMap &&
        ((g.specularIntensityMap.value = m.specularIntensityMap),
        t(m.specularIntensityMap, g.specularIntensityMapTransform)));
  }
  function _(g, m) {
    m.matcap && (g.matcap.value = m.matcap);
  }
  function x(g, m) {
    const E = e.get(m).light;
    (g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),
      (g.nearDistance.value = E.shadow.camera.near),
      (g.farDistance.value = E.shadow.camera.far));
  }
  return { refreshFogUniforms: i, refreshMaterialUniforms: s };
}
function WS(n, e, t, i) {
  let s = {},
    r = {};
  function a(E, w) {
    const y = w.program;
    i.uniformBlockBinding(E, y, s[E.id]);
  }
  function o(E, w) {
    let y = s[E.id];
    y === void 0 && (_(E), (y = l(E)), (s[E.id] = y), E.addEventListener("dispose", g));
    const C = w.program;
    i.updateUBOMapping(E, C);
    const b = e.render.frame;
    r[E.id] !== b && (c(E), (r[E.id] = b));
  }
  function l(E) {
    const w = n.createBuffer(),
      y = E.__size,
      C = E.usage;
    return (
      n.bindBuffer(n.UNIFORM_BUFFER, w),
      n.bufferData(n.UNIFORM_BUFFER, y, C),
      n.bindBuffer(n.UNIFORM_BUFFER, null),
      w
    );
  }
  function c(E) {
    const w = s[E.id],
      y = E.uniforms,
      C = E.__cache;
    n.bindBuffer(n.UNIFORM_BUFFER, w);
    for (let b = 0, p = y.length; b < p; b++) {
      const S = y[b];
      if (Array.isArray(S)) for (let O = 0, R = S.length; O < R; O++) u(S[O], b, O, C);
      else u(S, b, 0, C);
    }
    n.bindBuffer(n.UNIFORM_BUFFER, null);
  }
  function u(E, w, y, C) {
    if (h(E, w, y, C) === !0) {
      const b = E.__offset,
        p = E.value;
      if (Array.isArray(p)) {
        let S = 0;
        for (let O = 0; O < p.length; O++) {
          const R = p[O],
            I = x(R, !0);
          (f(R, E.__data, S), (S += I.storage / Float32Array.BYTES_PER_ELEMENT));
        }
      } else f(p, E.__data, 0);
      n.bufferSubData(n.UNIFORM_BUFFER, b, E.__data);
    }
  }
  function f(E, w, y) {
    typeof E == "number" || typeof E == "boolean"
      ? (w[y] = E)
      : E.isMatrix3
        ? ((w[y] = E.elements[0]),
          (w[y + 1] = E.elements[1]),
          (w[y + 2] = E.elements[2]),
          (w[y + 3] = 0),
          (w[y + 4] = E.elements[3]),
          (w[y + 5] = E.elements[4]),
          (w[y + 6] = E.elements[5]),
          (w[y + 7] = 0),
          (w[y + 8] = E.elements[6]),
          (w[y + 9] = E.elements[7]),
          (w[y + 10] = E.elements[8]),
          (w[y + 11] = 0))
        : ArrayBuffer.isView(E)
          ? w.set(E.subarray(0, w.length - y), y)
          : E.toArray(w, y);
  }
  function h(E, w, y, C) {
    const b = E.value,
      p = w + "_" + y;
    if (Array.isArray(b)) {
      C[p] === void 0 && (C[p] = []);
      const S = C[p];
      let O = !1;
      for (let R = 0; R < b.length; R++) d(b[R], S, R) === !0 && (O = !0);
      return O;
    }
    return d(b, C, p);
  }
  function d(E, w, y) {
    if (w[y] === void 0)
      return (
        typeof E == "number" || typeof E == "boolean"
          ? (w[y] = E)
          : ArrayBuffer.isView(E)
            ? (w[y] = E.slice())
            : (w[y] = E.clone()),
        !0
      );
    {
      const C = w[y];
      if (typeof E == "number" || typeof E == "boolean") {
        if (C !== E) return ((w[y] = E), !0);
      } else {
        if (ArrayBuffer.isView(E)) return !0;
        if (C.equals(E) === !1) return (C.copy(E), !0);
      }
    }
    return !1;
  }
  function _(E) {
    const w = E.uniforms;
    let y = 0;
    const C = 16;
    for (let p = 0, S = w.length; p < S; p++) {
      const O = Array.isArray(w[p]) ? w[p] : [w[p]];
      for (let R = 0, I = O.length; R < I; R++) {
        const G = O[R],
          X = Array.isArray(G.value) ? G.value : [G.value],
          L = Array.isArray(w[p]) || Array.isArray(G.value);
        let Y = y;
        for (let B = 0, k = X.length; B < k; B++) {
          const U = X[B],
            V = x(U, L),
            ue = y % C,
            xe = ue % V.boundary,
            Be = ue + xe;
          ((y += xe), Be !== 0 && C - Be < V.storage && (y += C - Be), B === 0 && (Y = y), (y += V.storage));
        }
        const Q = G.type === "int" ? Int32Array : G.type === "uint" ? Uint32Array : Float32Array;
        ((G.__data = new Q((y - Y) / Float32Array.BYTES_PER_ELEMENT)), (G.__offset = Y));
      }
    }
    const b = y % C;
    return (b > 0 && (y += C - b), (E.__size = y), (E.__cache = {}), this);
  }
  function x(E, w) {
    const y = { boundary: 0, storage: 0 };
    return (
      typeof E == "number" || typeof E == "boolean"
        ? ((y.boundary = 4), (y.storage = 4))
        : E.isVector2
          ? ((y.boundary = 8), (y.storage = 8))
          : E.isVector3 || E.isColor
            ? ((y.boundary = 16), (y.storage = 12))
            : E.isVector4
              ? ((y.boundary = 16), (y.storage = 16))
              : E.isMatrix3
                ? ((y.boundary = 16), (y.storage = 48))
                : E.isMatrix4
                  ? ((y.boundary = 16), (y.storage = 64))
                  : E.isTexture
                    ? Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group.")
                    : ArrayBuffer.isView(E)
                      ? ((y.boundary = 16), (y.storage = E.byteLength))
                      : Ze("WebGLRenderer: Unsupported uniform value type.", E),
      w === !0 && ((y.boundary = 16), (y.storage = Math.ceil(y.storage / 16) * 16)),
      y
    );
  }
  function g(E) {
    const w = E.target;
    (w.removeEventListener("dispose", g), n.deleteBuffer(s[w.id]), delete s[w.id], delete r[w.id]);
  }
  function m() {
    for (const E in s) n.deleteBuffer(s[E]);
    ((s = {}), (r = {}));
  }
  return { bind: a, update: o, dispose: m };
}
const XS = new Uint16Array([
  12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931,
  12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564,
  13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937,
  11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025,
  14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893,
  11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440,
  14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825,
  10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723,
  14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727,
  9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010,
  15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603,
  8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274,
  15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461,
  8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389,
  15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198,
  15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274,
  14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631,
  15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009,
  14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613,
  15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656,
  14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824,
  15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311,
  13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042,
  15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563,
  15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932,
  14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285,
  15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466,
  14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479,
  15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398,
  13702, 1183,
]);
let Vn = null;
function qS() {
  return (
    Vn === null &&
      ((Vn = new U_(XS, 16, 16, hs, ai)),
      (Vn.name = "DFG_LUT"),
      (Vn.minFilter = un),
      (Vn.magFilter = un),
      (Vn.wrapS = yi),
      (Vn.wrapT = yi),
      (Vn.generateMipmaps = !1),
      (Vn.needsUpdate = !0)),
    Vn
  );
}
class YS {
  constructor(e = {}) {
    const {
      canvas: t = Kg(),
      context: i = null,
      depth: s = !0,
      stencil: r = !1,
      alpha: a = !1,
      antialias: o = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: u = "default",
      failIfMajorPerformanceCaveat: f = !1,
      reversedDepthBuffer: h = !1,
      outputBufferType: d = gn,
    } = e;
    this.isWebGLRenderer = !0;
    let _;
    if (i !== null) {
      if (typeof WebGLRenderingContext < "u" && i instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      _ = i.getContextAttributes().alpha;
    } else _ = a;
    const x = d,
      g = new Set([_c, gc, mc]),
      m = new Set([gn, ri, wr, Hs, dc, pc]),
      E = new Uint32Array(4),
      w = new Int32Array(4),
      y = { textures: [], min: [], max: [], resolution: [] };
    let C = null,
      b = null;
    const p = [],
      S = [];
    let O = null;
    ((this.domElement = t),
      (this.debug = { checkShaderErrors: !0, diagnostics: { keywords: !1 }, onShaderError: null }),
      (this.autoClear = !0),
      (this.autoClearColor = !0),
      (this.autoClearDepth = !0),
      (this.autoClearStencil = !0),
      (this.sortObjects = !0),
      (this.clippingPlanes = []),
      (this.localClippingEnabled = !1),
      (this.toneMapping = Ei),
      (this.toneMappingExposure = 1),
      (this.transmissionResolutionScale = 1));
    const R = this;
    let I = !1,
      G = null,
      X = null,
      L = null,
      Y = null;
    this._outputColorSpace = mn;
    let Q = 0,
      B = 0,
      k = null,
      U = -1,
      V = null;
    const ue = new Lt(),
      xe = new Lt();
    let Be = null;
    const re = new at(0);
    let Ae = 0,
      De = t.width,
      We = t.height,
      Le = 1,
      Ye = null,
      yt = null;
    const T = new Lt(0, 0, De, We),
      N = new Lt(0, 0, De, We);
    let K = !1;
    const ee = new Pr(),
      se = new Sc();
    let ae = !1,
      ve = !1;
    const de = new Rt(),
      _e = new q(),
      oe = new Lt(),
      Ie = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let ye = !1;
    function Ne() {
      return k === null ? Le : 1;
    }
    let P = i;
    function Je(M, z) {
      return t.getContext(M, z);
    }
    let $e, ze, pe, ot, He, qe, A, v, W, fe, he, Se, we, ne, le, Ee, F, ce, te, be, Me, Te, J;
    try {
      const M = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: o,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: u,
        failIfMajorPerformanceCaveat: f,
      };
      if (
        ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${uc}`),
        t.addEventListener("webglcontextlost", me, !1),
        t.addEventListener("webglcontextrestored", Pe, !1),
        t.addEventListener("webglcontextcreationerror", ge, !1),
        P === null)
      ) {
        const z = "webgl2";
        if (((P = Je(z, M)), P === null))
          throw Je(z)
            ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.")
            : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
      D();
    } catch (M) {
      throw (
        t.removeEventListener("webglcontextlost", me, !1),
        t.removeEventListener("webglcontextrestored", Pe, !1),
        t.removeEventListener("webglcontextcreationerror", ge, !1),
        gt("WebGLRenderer: " + M.message),
        M
      );
    }
    function D() {
      (($e = new Zx(P)),
        $e.init(),
        (Me = new OS(P, $e)),
        (ze = new zx(P, $e, e, Me)),
        (pe = new US(P, $e)),
        ze.reversedDepthBuffer && h && pe.buffers.depth.setReversed(!0),
        (X = P.createFramebuffer()),
        (L = P.createFramebuffer()),
        (Y = P.createFramebuffer()),
        (ot = new jx(P)),
        (He = new SS()),
        (qe = new FS(P, $e, pe, He, ze, Me, ot)),
        (A = new Kx(R)),
        (v = new t0(P)),
        (Te = new Ox(P, v)),
        (W = new Jx(P, v, ot, Te)),
        (fe = new tM(P, W, v, Te, ot)),
        (ce = new eM(P, ze, qe)),
        (le = new Hx(He)),
        (he = new MS(R, A, $e, ze, Te, le)),
        (Se = new VS(R, He)),
        (we = new ES()),
        (ne = new CS($e)),
        (F = new Fx(R, A, pe, fe, _, l)),
        (Ee = new NS(R, fe, ze)),
        (J = new WS(P, ot, ze, pe)),
        (te = new Bx(P, $e, ot)),
        (be = new Qx(P, $e, ot)),
        (ot.programs = he.programs),
        (R.capabilities = ze),
        (R.extensions = $e),
        (R.properties = He),
        (R.renderLists = we),
        (R.shadowMap = Ee),
        (R.state = pe),
        (R.info = ot));
    }
    x !== gn && (O = new iM(x, t.width, t.height, o, s, r));
    const ie = new GS(R, P);
    ((this.xr = ie),
      (this.getContext = function () {
        return P;
      }),
      (this.getContextAttributes = function () {
        return P.getContextAttributes();
      }),
      (this.forceContextLoss = function () {
        const M = $e.get("WEBGL_lose_context");
        M && M.loseContext();
      }),
      (this.forceContextRestore = function () {
        const M = $e.get("WEBGL_lose_context");
        M && M.restoreContext();
      }),
      (this.getPixelRatio = function () {
        return Le;
      }),
      (this.setPixelRatio = function (M) {
        M !== void 0 && ((Le = M), this.setSize(De, We, !1));
      }),
      (this.getSize = function (M) {
        return M.set(De, We);
      }),
      (this.setSize = function (M, z, j = !0) {
        if (ie.isPresenting) {
          Ze("WebGLRenderer: Can't change size while VR device is presenting.");
          return;
        }
        ((De = M),
          (We = z),
          (t.width = Math.floor(M * Le)),
          (t.height = Math.floor(z * Le)),
          j === !0 && ((t.style.width = M + "px"), (t.style.height = z + "px")),
          O !== null && O.setSize(t.width, t.height),
          this.setViewport(0, 0, M, z));
      }),
      (this.getDrawingBufferSize = function (M) {
        return M.set(De * Le, We * Le).floor();
      }),
      (this.setDrawingBufferSize = function (M, z, j) {
        ((De = M),
          (We = z),
          (Le = j),
          (t.width = Math.floor(M * j)),
          (t.height = Math.floor(z * j)),
          this.setViewport(0, 0, M, z));
      }),
      (this.setEffects = function (M) {
        if (x === gn) {
          gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
          return;
        }
        if (M) {
          for (let z = 0; z < M.length; z++)
            if (M[z].isOutputPass === !0) {
              Ze(
                "WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.",
              );
              break;
            }
        }
        O.setEffects(M || []);
      }),
      (this.getCurrentViewport = function (M) {
        return M.copy(ue);
      }),
      (this.getViewport = function (M) {
        return M.copy(T);
      }),
      (this.setViewport = function (M, z, j, $) {
        (M.isVector4 ? T.set(M.x, M.y, M.z, M.w) : T.set(M, z, j, $),
          pe.viewport(ue.copy(T).multiplyScalar(Ne()).round()));
      }),
      (this.getScissor = function (M) {
        return M.copy(N);
      }),
      (this.setScissor = function (M, z, j, $) {
        (M.isVector4 ? N.set(M.x, M.y, M.z, M.w) : N.set(M, z, j, $),
          pe.scissor(xe.copy(N).multiplyScalar(Ne()).round()));
      }),
      (this.getScissorTest = function () {
        return K;
      }),
      (this.setScissorTest = function (M) {
        pe.setScissorTest((K = M));
      }),
      (this.setOpaqueSort = function (M) {
        Ye = M;
      }),
      (this.setTransparentSort = function (M) {
        yt = M;
      }),
      (this.getClearColor = function (M) {
        return M.copy(F.getClearColor());
      }),
      (this.setClearColor = function () {
        F.setClearColor(...arguments);
      }),
      (this.getClearAlpha = function () {
        return F.getClearAlpha();
      }),
      (this.setClearAlpha = function () {
        F.setClearAlpha(...arguments);
      }),
      (this.clear = function (M = !0, z = !0, j = !0) {
        let $ = 0;
        if (M) {
          let Z = !1;
          if (k !== null) {
            const Ce = k.texture.format;
            Z = g.has(Ce);
          }
          if (Z) {
            const Ce = k.texture.type,
              Ge = m.has(Ce),
              Re = F.getClearColor(),
              Oe = F.getClearAlpha(),
              Xe = Re.r,
              nt = Re.g,
              lt = Re.b;
            Ge
              ? ((E[0] = Xe), (E[1] = nt), (E[2] = lt), (E[3] = Oe), P.clearBufferuiv(P.COLOR, 0, E))
              : ((w[0] = Xe), (w[1] = nt), (w[2] = lt), (w[3] = Oe), P.clearBufferiv(P.COLOR, 0, w));
          } else $ |= P.COLOR_BUFFER_BIT;
        }
        (z && (($ |= P.DEPTH_BUFFER_BIT), this.state.buffers.depth.setMask(!0)),
          j && (($ |= P.STENCIL_BUFFER_BIT), this.state.buffers.stencil.setMask(4294967295)),
          $ !== 0 && P.clear($));
      }),
      (this.clearColor = function () {
        this.clear(!0, !1, !1);
      }),
      (this.clearDepth = function () {
        this.clear(!1, !0, !1);
      }),
      (this.clearStencil = function () {
        this.clear(!1, !1, !0);
      }),
      (this.setNodesHandler = function (M) {
        (M.setRenderer(this), (G = M));
      }),
      (this.dispose = function () {
        (t.removeEventListener("webglcontextlost", me, !1),
          t.removeEventListener("webglcontextrestored", Pe, !1),
          t.removeEventListener("webglcontextcreationerror", ge, !1),
          F.dispose(),
          we.dispose(),
          ne.dispose(),
          qe.dispose(),
          He.dispose(),
          A.dispose(),
          fe.dispose(),
          W.dispose(),
          Te.dispose(),
          J.dispose(),
          he.dispose(),
          ie.dispose(),
          ie.removeEventListener("sessionstart", $s),
          ie.removeEventListener("sessionend", Ks),
          An.stop());
      }));
    function me(M) {
      (M.preventDefault(), yu("WebGLRenderer: Context Lost."), (I = !0));
    }
    function Pe() {
      (yu("WebGLRenderer: Context Restored."), (I = !1));
      const M = ot.autoReset,
        z = Ee.enabled,
        j = Ee.autoUpdate,
        $ = Ee.needsUpdate,
        Z = Ee.type;
      (D(), (ot.autoReset = M), (Ee.enabled = z), (Ee.autoUpdate = j), (Ee.needsUpdate = $), (Ee.type = Z));
    }
    function ge(M) {
      gt("WebGLRenderer: A WebGL context could not be created. Reason: ", M.statusMessage);
    }
    function Ue(M) {
      const z = M.target;
      (z.removeEventListener("dispose", Ue), xt(z));
    }
    function xt(M) {
      (jt(M), He.remove(M));
    }
    function jt(M) {
      const z = He.get(M).programs;
      z !== void 0 &&
        (z.forEach(function (j) {
          he.releaseProgram(j);
        }),
        M.isShaderMaterial && he.releaseShaderCache(M));
    }
    this.renderBufferDirect = function (M, z, j, $, Z, Ce) {
      z === null && (z = Ie);
      const Ge = Z.isMesh && Z.matrixWorld.determinantAffine() < 0,
        Re = Dd(M, z, j, $, Z);
      pe.setMaterial($, Ge);
      let Oe = j.index,
        Xe = 1;
      if ($.wireframe === !0) {
        if (((Oe = W.getWireframeAttribute(j)), Oe === void 0)) return;
        Xe = 2;
      }
      const nt = j.drawRange,
        lt = j.attributes.position;
      let ke = nt.start * Xe,
        ct = (nt.start + nt.count) * Xe;
      (Ce !== null && ((ke = Math.max(ke, Ce.start * Xe)), (ct = Math.min(ct, (Ce.start + Ce.count) * Xe))),
        Oe !== null
          ? ((ke = Math.max(ke, 0)), (ct = Math.min(ct, Oe.count)))
          : lt != null && ((ke = Math.max(ke, 0)), (ct = Math.min(ct, lt.count))));
      const Nt = ct - ke;
      if (Nt < 0 || Nt === 1 / 0) return;
      Te.setup(Z, $, Re, j, Oe);
      let At,
        bt = te;
      if ((Oe !== null && ((At = v.get(Oe)), (bt = be), bt.setIndex(At)), Z.isMesh))
        $.wireframe === !0
          ? (pe.setLineWidth($.wireframeLinewidth * Ne()), bt.setMode(P.LINES))
          : bt.setMode(P.TRIANGLES);
      else if (Z.isLine) {
        let Yt = $.linewidth;
        (Yt === void 0 && (Yt = 1),
          pe.setLineWidth(Yt * Ne()),
          Z.isLineSegments ? bt.setMode(P.LINES) : Z.isLineLoop ? bt.setMode(P.LINE_LOOP) : bt.setMode(P.LINE_STRIP));
      } else Z.isPoints ? bt.setMode(P.POINTS) : Z.isSprite && bt.setMode(P.TRIANGLES);
      if (Z.isBatchedMesh)
        if ($e.get("WEBGL_multi_draw")) bt.renderMultiDraw(Z._multiDrawStarts, Z._multiDrawCounts, Z._multiDrawCount);
        else {
          const Yt = Z._multiDrawStarts,
            Ve = Z._multiDrawCounts,
            en = Z._multiDrawCount,
            mt = Oe ? v.get(Oe).bytesPerElement : 1,
            Zi = He.get($).currentProgram.getUniforms();
          for (let $t = 0; $t < en; $t++) (Zi.setValue(P, "_gl_DrawID", $t), bt.render(Yt[$t] / mt, Ve[$t]));
        }
      else if (Z.isInstancedMesh) bt.renderInstances(ke, Nt, Z.count);
      else if (j.isInstancedBufferGeometry) {
        const Yt = j._maxInstanceCount !== void 0 ? j._maxInstanceCount : 1 / 0,
          Ve = Math.min(j.instanceCount, Yt);
        bt.renderInstances(ke, Nt, Ve);
      } else bt.render(ke, Nt);
    };
    function Ys(M, z, j, $) {
      (G !== null && M.isNodeMaterial && G.setObject($, M),
        ae === !0 && le.setState(M, j, !1),
        M.transparent === !0 && M.side === Kn && M.forceSinglePass === !1
          ? ((M.side = hn),
            (M.needsUpdate = !0),
            Ai(M, z, $),
            (M.side = us),
            (M.needsUpdate = !0),
            Ai(M, z, $),
            (M.side = Kn))
          : Ai(M, z, $));
    }
    ((this.compile = function (M, z, j = null) {
      (j === null && (j = M),
        G !== null && G.renderStart(M, z, j),
        (b = ne.get(j)),
        b.init(z),
        S.push(b),
        j.traverseVisible(function (Z) {
          Z.isLight && Z.layers.test(z.layers) && (b.pushLight(Z), Z.castShadow && b.pushShadow(Z));
        }),
        M !== j &&
          M.traverseVisible(function (Z) {
            Z.isLight && Z.layers.test(z.layers) && (b.pushLight(Z), Z.castShadow && b.pushShadow(Z));
          }),
        b.setupLights(),
        G !== null && G.updateLights(b.state.lightsArray),
        (ve = this.localClippingEnabled),
        (ae = le.init(this.clippingPlanes, ve)),
        ae === !0 && le.setGlobalState(this.clippingPlanes, z),
        G !== null && Ee.render(b.state.shadowsArray, j, z));
      const $ = new Set();
      return (
        M.traverse(function (Z) {
          if (!(Z.isMesh || Z.isPoints || Z.isLine || Z.isSprite)) return;
          const Ce = Z.material;
          if (Ce)
            if (Array.isArray(Ce))
              for (let Ge = 0; Ge < Ce.length; Ge++) {
                const Re = Ce[Ge];
                (Ys(Re, j, z, Z), $.add(Re));
              }
            else (Ys(Ce, j, z, Z), $.add(Ce));
        }),
        (b = S.pop()),
        G !== null && G.renderEnd(),
        $
      );
    }),
      (this.compileAsync = function (M, z, j = null) {
        const $ = this.compile(M, z, j);
        return new Promise((Z) => {
          function Ce() {
            if (
              ($.forEach(function (Ge) {
                const Oe = He.get(Ge).currentProgram;
                (Oe === void 0 || Oe.isReady()) && $.delete(Ge);
              }),
              $.size === 0)
            ) {
              Z(M);
              return;
            }
            setTimeout(Ce, 10);
          }
          $e.get("KHR_parallel_shader_compile") !== null ? Ce() : setTimeout(Ce, 10);
        });
      }));
    let ds = null;
    function Fr(M) {
      ds && ds(M);
    }
    function $s() {
      An.stop();
    }
    function Ks() {
      An.start();
    }
    const An = new xd();
    (An.setAnimationLoop(Fr),
      typeof self < "u" && An.setContext(self),
      (this.setAnimationLoop = function (M) {
        ((ds = M), ie.setAnimationLoop(M), M === null ? An.stop() : An.start());
      }),
      ie.addEventListener("sessionstart", $s),
      ie.addEventListener("sessionend", Ks),
      (this.render = function (M, z) {
        if (z !== void 0 && z.isCamera !== !0) {
          gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
          return;
        }
        if (I === !0) return;
        G !== null && G.renderStart(M, z);
        const j = ie.enabled === !0 && ie.isPresenting === !0,
          $ = O !== null && (k === null || j) && O.begin(R, k);
        if (
          (M.matrixWorldAutoUpdate === !0 && M.updateMatrixWorld(),
          z.parent === null && z.matrixWorldAutoUpdate === !0 && z.updateMatrixWorld(),
          ie.enabled === !0 &&
            ie.isPresenting === !0 &&
            (O === null || O.isCompositing() === !1) &&
            (ie.cameraAutoUpdate === !0 && ie.updateCamera(z), (z = ie.getCamera())),
          M.isScene === !0 && M.onBeforeRender(R, M, z, k),
          (b = ne.get(M, S.length)),
          b.init(z),
          (b.state.textureUnits = qe.getTextureUnits()),
          S.push(b),
          de.multiplyMatrices(z.projectionMatrix, z.matrixWorldInverse),
          z.isArrayCamera ? se.setFromArrayCamera(z) : ee.setFromProjectionMatrix(de, Fn, z.reversedDepth),
          (ve = this.localClippingEnabled),
          (ae = le.init(this.clippingPlanes, ve)),
          (C = we.get(M, p.length)),
          C.init(),
          p.push(C),
          this.info.render.frame++,
          ie.enabled === !0 && ie.isPresenting === !0)
        ) {
          const Ge = R.xr.getDepthSensingMesh();
          Ge !== null && $i(Ge, z, -1 / 0, R.sortObjects);
        }
        ($i(M, z, 0, R.sortObjects),
          C.finish(),
          G !== null && G.updateLights(b.state.lightsArray),
          R.sortObjects === !0 && C.sort(Ye, yt),
          (ye = ie.enabled === !1 || ie.isPresenting === !1 || ie.hasDepthSensing() === !1),
          ye && F.addToRenderList(C, M),
          this.info.autoReset === !0 && this.info.reset(),
          ae === !0 && le.beginShadows());
        const Z = b.state.shadowsArray;
        if ((Ee.render(Z, M, z), ae === !0 && le.endShadows(), ($ && O.hasRenderPass()) === !1)) {
          const Ge = C.opaque,
            Re = C.transmissive;
          if ((b.setupLights(), z.isArrayCamera)) {
            const Oe = z.cameras;
            if (Re.length > 0)
              for (let Xe = 0, nt = Oe.length; Xe < nt; Xe++) {
                const lt = Oe[Xe];
                Ki(Ge, Re, M, lt);
              }
            ye && F.render(M);
            for (let Xe = 0, nt = Oe.length; Xe < nt; Xe++) {
              const lt = Oe[Xe];
              li(C, M, lt, lt.viewport);
            }
          } else (Re.length > 0 && Ki(Ge, Re, M, z), ye && F.render(M), li(C, M, z));
        }
        (k !== null && B === 0 && (qe.updateMultisampleRenderTarget(k), qe.updateRenderTargetMipmap(k)),
          $ && O.end(R),
          M.isScene === !0 && M.onAfterRender(R, M, z),
          Te.resetDefaultState(),
          (U = -1),
          (V = null),
          S.pop(),
          S.length > 0
            ? ((b = S[S.length - 1]),
              qe.setTextureUnits(b.state.textureUnits),
              ae === !0 && le.setGlobalState(R.clippingPlanes, b.state.camera))
            : (b = null),
          p.pop(),
          p.length > 0 ? (C = p[p.length - 1]) : (C = null),
          G !== null && G.renderEnd());
      }));
    function $i(M, z, j, $) {
      if (M.visible === !1) return;
      if (M.layers.test(z.layers)) {
        if (M.isGroup) j = M.renderOrder;
        else if (M.isLOD) M.autoUpdate === !0 && M.update(z);
        else if (M.isLight) (b.pushLight(M), M.castShadow && b.pushShadow(M));
        else if (M.isSprite) {
          const Ge = z.isArrayCamera ? se : ee;
          if (!M.frustumCulled || M.intersectsFrustum(Ge)) {
            $ && oe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(de);
            const Re = fe.update(M),
              Oe = M.material;
            Oe.visible && C.push(M, Re, Oe, j, oe.z, null, z);
          }
        } else if (M.isMesh || M.isLine || M.isPoints) {
          const Ge = z.isArrayCamera ? se : ee;
          if (!M.frustumCulled || M.intersectsFrustum(Ge)) {
            const Re = fe.update(M),
              Oe = M.material;
            if (
              ($ &&
                (M.boundingSphere !== void 0
                  ? (M.boundingSphere === null && M.computeBoundingSphere(), oe.copy(M.boundingSphere.center))
                  : (Re.boundingSphere === null && Re.computeBoundingSphere(), oe.copy(Re.boundingSphere.center)),
                oe.applyMatrix4(M.matrixWorld).applyMatrix4(de)),
              Array.isArray(Oe))
            ) {
              const Xe = Re.groups;
              for (let nt = 0, lt = Xe.length; nt < lt; nt++) {
                const ke = Xe[nt],
                  ct = Oe[ke.materialIndex];
                ct && ct.visible && C.push(M, Re, ct, j, oe.z, ke, z);
              }
            } else Oe.visible && C.push(M, Re, Oe, j, oe.z, null, z);
          }
        }
      }
      const Ce = M.children;
      for (let Ge = 0, Re = Ce.length; Ge < Re; Ge++) $i(Ce[Ge], z, j, $);
    }
    function li(M, z, j, $) {
      const { opaque: Z, transmissive: Ce, transparent: Ge } = M;
      (b.setupLightsView(j),
        ae === !0 && le.setGlobalState(R.clippingPlanes, j),
        $ && pe.viewport(ue.copy($)),
        Z.length > 0 && wn(Z, z, j),
        Ce.length > 0 && wn(Ce, z, j),
        Ge.length > 0 && wn(Ge, z, j),
        pe.buffers.depth.setTest(!0),
        pe.buffers.depth.setMask(!0),
        pe.buffers.color.setMask(!0),
        pe.setPolygonOffset(!1));
    }
    function Ki(M, z, j, $) {
      if ((j.isScene === !0 ? j.overrideMaterial : null) !== null) return;
      if (b.state.transmissionRenderTarget[$.id] === void 0) {
        const ke = $e.has("EXT_color_buffer_half_float") || $e.has("EXT_color_buffer_float");
        b.state.transmissionRenderTarget[$.id] = new ei(1, 1, {
          generateMipmaps: !0,
          type: ke ? ai : gn,
          minFilter: Oi,
          samples: Math.max(4, ze.samples),
          stencilBuffer: r,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          storeMultisampledDepthBuffer: !1,
          storeMultisampledStencilBuffer: !1,
          colorSpace: ft.workingColorSpace,
        });
      }
      const Ce = b.state.transmissionRenderTarget[$.id],
        Ge = $.viewport || ue;
      Ce.setSize(Ge.z * R.transmissionResolutionScale, Ge.w * R.transmissionResolutionScale);
      const Re = R.getRenderTarget(),
        Oe = R.getActiveCubeFace(),
        Xe = R.getActiveMipmapLevel();
      (R.setRenderTarget(Ce),
        R.getClearColor(re),
        (Ae = R.getClearAlpha()),
        Ae < 1 && R.setClearColor(16777215, 0.5),
        R.clear(),
        ye && F.render(j));
      const nt = R.toneMapping;
      R.toneMapping = Ei;
      const lt = $.viewport;
      if (
        ($.viewport !== void 0 && ($.viewport = void 0),
        b.setupLightsView($),
        ae === !0 && le.setGlobalState(R.clippingPlanes, $),
        wn(M, j, $),
        qe.updateMultisampleRenderTarget(Ce),
        qe.updateRenderTargetMipmap(Ce),
        $e.has("WEBGL_multisampled_render_to_texture") === !1)
      ) {
        let ke = !1;
        for (let ct = 0, Nt = z.length; ct < Nt; ct++) {
          const At = z[ct],
            { object: bt, geometry: Yt, material: Ve, group: en } = At;
          if (Ve.side === Kn && bt.layers.test($.layers)) {
            const mt = Ve.side;
            ((Ve.side = hn),
              (Ve.needsUpdate = !0),
              ci(bt, j, $, Yt, Ve, en),
              (Ve.side = mt),
              (Ve.needsUpdate = !0),
              (ke = !0));
          }
        }
        ke === !0 && (qe.updateMultisampleRenderTarget(Ce), qe.updateRenderTargetMipmap(Ce));
      }
      (R.setRenderTarget(Re, Oe, Xe),
        R.setClearColor(re, Ae),
        lt !== void 0 && ($.viewport = lt),
        (R.toneMapping = nt));
    }
    function wn(M, z, j) {
      const $ = z.isScene === !0 ? z.overrideMaterial : null;
      for (let Z = 0, Ce = M.length; Z < Ce; Z++) {
        const Ge = M[Z],
          { object: Re, geometry: Oe, group: Xe } = Ge;
        let nt = Ge.material;
        (nt.allowOverride === !0 && $ !== null && (nt = $), Re.layers.test(j.layers) && ci(Re, z, j, Oe, nt, Xe));
      }
    }
    function ci(M, z, j, $, Z, Ce) {
      (G !== null && Z.isNodeMaterial && G.setObject(M, Z),
        M.onBeforeRender(R, z, j, $, Z, Ce),
        M.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse, M.matrixWorld),
        M.normalMatrix.getNormalMatrix(M.modelViewMatrix),
        Z.onBeforeRender(R, z, j, $, M, Ce),
        Z.transparent === !0 && Z.side === Kn && Z.forceSinglePass === !1
          ? ((Z.side = hn),
            (Z.needsUpdate = !0),
            R.renderBufferDirect(j, z, $, Z, M, Ce),
            (Z.side = us),
            (Z.needsUpdate = !0),
            R.renderBufferDirect(j, z, $, Z, M, Ce),
            (Z.side = Kn))
          : R.renderBufferDirect(j, z, $, Z, M, Ce),
        M.onAfterRender(R, z, j, $, Z, Ce));
    }
    function ps(M) {
      let z = 0;
      for (const j of M) j.texture !== null && z++;
      return z;
    }
    function Ai(M, z, j) {
      z.isScene !== !0 && (z = Ie);
      const $ = He.get(M),
        Z = b.state.lights,
        Ce = b.state.shadowsArray,
        Ge = Z.state.version,
        Re = he.getParameters(M, Z.state, Ce, z, j, b.state.lightProbeGridArray),
        Oe = he.getProgramCacheKey(Re);
      let Xe = $.programs;
      (($.environment =
        M.isMeshStandardMaterial || M.isMeshLambertMaterial || M.isMeshPhongMaterial ? z.environment : null),
        ($.fog = z.fog));
      const nt =
        M.isMeshStandardMaterial || (M.isMeshLambertMaterial && !M.envMap) || (M.isMeshPhongMaterial && !M.envMap);
      (($.envMap = A.get(M.envMap || $.environment, nt)),
        ($.envMapRotation = $.environment !== null && M.envMap === null ? z.environmentRotation : M.envMapRotation),
        Xe === void 0 &&
          (M.addEventListener("dispose", Ue), (Xe = new Map()), ($.programs = Xe), ($.programVariants = new Map())));
      let lt = Xe.get(Oe);
      if (lt !== void 0) {
        if ($.currentProgram === lt && $.lightsStateVersion === Ge) return (Lc(M, Re), lt);
      } else
        ((Re.uniforms = he.getUniforms(M)),
          G !== null && M.isNodeMaterial && G.build(M, j, Re),
          M.onBeforeCompile(Re, R),
          (lt = he.acquireProgram(Re, Oe)),
          Xe.set(Oe, lt),
          ($.uniforms = Re.uniforms));
      const ke = $.uniforms;
      return (
        ((!M.isShaderMaterial && !M.isRawShaderMaterial) || M.clipping === !0) && (ke.clippingPlanes = le.uniform),
        Lc(M, Re),
        ($.needsLights = Nd(M)),
        ($.lightsStateVersion = Ge),
        $.needsLights &&
          ((ke.ambientLightColor.value = Z.state.ambient),
          (ke.lightProbe.value = Z.state.probe),
          (ke.sunLights.value = Z.state.sun),
          (ke.sunLightShadows.value = Z.state.sunShadow),
          (ke.directionalLights.value = Z.state.directional),
          (ke.directionalLightShadows.value = Z.state.directionalShadow),
          (ke.spotLights.value = Z.state.spot),
          (ke.spotLightShadows.value = Z.state.spotShadow),
          (ke.rectAreaLights.value = Z.state.rectArea),
          (ke.ltc_1.value = Z.state.rectAreaLTC1),
          (ke.ltc_2.value = Z.state.rectAreaLTC2),
          (ke.pointLights.value = Z.state.point),
          (ke.pointLightShadows.value = Z.state.pointShadow),
          (ke.hemisphereLights.value = Z.state.hemi),
          (ke.sunShadowMatrix.value = Z.state.sunShadowMatrix),
          (ke.sunShadowCascade.value = Z.state.sunShadowCascade),
          (ke.directionalShadowMatrix.value = Z.state.directionalShadowMatrix),
          (ke.spotLightMatrix.value = Z.state.spotLightMatrix),
          (ke.spotLightMap.value = Z.state.spotLightMap),
          (ke.pointShadowMatrix.value = Z.state.pointShadowMatrix)),
        ($.numLightProbeGrids = ps(b.state.lightProbeGridArray)),
        ($.currentProgram = lt),
        ($.uniformsList = null),
        lt
      );
    }
    function Ld(M, z, j, $, Z) {
      const Ce = He.get(M),
        Ge = Ce.currentProgram.id + "," + $ + "," + Z;
      let Re = Ce.programVariants.get(Ge);
      return (
        Re === void 0
          ? ((Re = Ai(M, z, j)), Ce.programVariants.set(Ge, Re))
          : ((Ce.currentProgram = Re), (Ce.uniformsList = null), (Ce.outputColorSpace = $), (Ce.toneMapping = Z)),
        Re
      );
    }
    function Pc(M) {
      if (M.uniformsList === null) {
        const z = M.currentProgram.getUniforms();
        M.uniformsList = ba.seqWithValue(z.seq, M.uniforms);
      }
      return M.uniformsList;
    }
    function Lc(M, z) {
      const j = He.get(M);
      ((j.outputColorSpace = z.outputColorSpace),
        (j.batching = z.batching),
        (j.batchingColor = z.batchingColor),
        (j.instancing = z.instancing),
        (j.instancingColor = z.instancingColor),
        (j.instancingMorph = z.instancingMorph),
        (j.skinning = z.skinning),
        (j.morphTargets = z.morphTargets),
        (j.morphNormals = z.morphNormals),
        (j.morphColors = z.morphColors),
        (j.morphTargetsCount = z.morphTargetsCount),
        (j.numClippingPlanes = z.numClippingPlanes),
        (j.numIntersection = z.numClipIntersection),
        (j.vertexAlphas = z.vertexAlphas),
        (j.vertexTangents = z.vertexTangents),
        (j.toneMapping = z.toneMapping));
    }
    function Dd(M, z, j, $, Z) {
      (z.isScene !== !0 && (z = Ie), qe.resetTextureUnits());
      const Ce = z.fog,
        Ge = $.isMeshStandardMaterial || $.isMeshLambertMaterial || $.isMeshPhongMaterial ? z.environment : null,
        Re = k === null ? R.outputColorSpace : k.isXRRenderTarget === !0 ? k.texture.colorSpace : ft.workingColorSpace,
        Oe = $.isMeshStandardMaterial || ($.isMeshLambertMaterial && !$.envMap) || ($.isMeshPhongMaterial && !$.envMap),
        Xe = A.get($.envMap || Ge, Oe),
        nt = $.vertexColors === !0 && !!j.attributes.color && j.attributes.color.itemSize === 4,
        lt = !!j.attributes.tangent && (!!$.normalMap || $.anisotropy > 0),
        ke = !!j.morphAttributes.position,
        ct = !!j.morphAttributes.normal,
        Nt = !!j.morphAttributes.color;
      let At = Ei;
      $.toneMapped && (k === null || k.isXRRenderTarget === !0) && (At = R.toneMapping);
      const bt = j.morphAttributes.position || j.morphAttributes.normal || j.morphAttributes.color,
        Yt = bt !== void 0 ? bt.length : 0,
        Ve = He.get($),
        en = b.state.lights;
      if (ae === !0 && (ve === !0 || M !== V)) {
        const Ct = M === V && $.id === U;
        le.setState($, M, Ct);
      }
      let mt = !1,
        Zi = !1;
      $.version === Ve.__version
        ? (Ve.needsLights && Ve.lightsStateVersion !== en.state.version) ||
          (Z.isBatchedMesh && Ve.batching === !1) ||
          (!Z.isBatchedMesh && Ve.batching === !0) ||
          (Z.isBatchedMesh && Ve.batchingColor === !0 && Z._colorsTexture === null) ||
          (Z.isBatchedMesh && Ve.batchingColor === !1 && Z._colorsTexture !== null) ||
          (Z.isInstancedMesh && Ve.instancing === !1) ||
          (!Z.isInstancedMesh && Ve.instancing === !0) ||
          (Z.isSkinnedMesh && Ve.skinning === !1) ||
          (!Z.isSkinnedMesh && Ve.skinning === !0) ||
          (Z.isInstancedMesh && Ve.instancingColor === !0 && Z.instanceColor === null) ||
          (Z.isInstancedMesh && Ve.instancingColor === !1 && Z.instanceColor !== null) ||
          (Z.isInstancedMesh && Ve.instancingMorph === !0 && Z.morphTexture === null) ||
          (Z.isInstancedMesh && Ve.instancingMorph === !1 && Z.morphTexture !== null) ||
          Ve.envMap !== Xe ||
          ($.fog === !0 && Ve.fog !== Ce) ||
          (Ve.numClippingPlanes !== void 0 &&
            (Ve.numClippingPlanes !== le.numPlanes || Ve.numIntersection !== le.numIntersection)) ||
          Ve.vertexAlphas !== nt ||
          Ve.vertexTangents !== lt ||
          Ve.morphTargets !== ke ||
          Ve.morphNormals !== ct ||
          Ve.morphColors !== Nt ||
          Ve.morphTargetsCount !== Yt ||
          Ve.numLightProbeGrids !== ps(b.state.lightProbeGridArray)
          ? (mt = !0)
          : (Ve.outputColorSpace !== Re || Ve.toneMapping !== At) && (Zi = !0)
        : ((mt = !0), (Ve.__version = $.version));
      let $t = Ve.currentProgram;
      (mt === !0 || Zi === !0) &&
        (($t = Zi === !0 ? Ld($, z, Z, Re, At) : Ai($, z, Z)), G && $.isNodeMaterial && G.onUpdateProgram($, $t, Ve));
      let Or = !1,
        wi = !1,
        Ji = !1;
      const dt = $t.getUniforms(),
        Vt = Ve.uniforms;
      if (
        (pe.useProgram($t.program) && ((Or = !0), (wi = !0), (Ji = !0)),
        $.id !== U && ((U = $.id), (wi = !0)),
        Or || V !== M)
      ) {
        (pe.buffers.depth.getReversed() &&
          M.reversedDepth !== !0 &&
          ((M._reversedDepth = !0), M.updateProjectionMatrix()),
          dt.setValue(P, "projectionMatrix", M.projectionMatrix),
          dt.setValue(P, "viewMatrix", M.matrixWorldInverse));
        const Gt = dt.map.cameraPosition;
        (Gt !== void 0 && Gt.setValue(P, _e.setFromMatrixPosition(M.matrixWorld)),
          ze.logarithmicDepthBuffer && dt.setValue(P, "logDepthBufFC", 2 / (Math.log(M.far + 1) / Math.LN2)),
          ($.isMeshPhongMaterial ||
            $.isMeshToonMaterial ||
            $.isMeshLambertMaterial ||
            $.isMeshBasicMaterial ||
            $.isMeshStandardMaterial ||
            $.isShaderMaterial) &&
            dt.setValue(P, "isOrthographic", M.isOrthographicCamera === !0),
          V !== M && ((V = M), (wi = !0), (Ji = !0)));
      }
      if (
        (Ve.needsLights &&
          (en.state.sunShadowMap.length > 0 && dt.setValue(P, "sunShadowMap", en.state.sunShadowMap, qe),
          en.state.directionalShadowMap.length > 0 &&
            dt.setValue(P, "directionalShadowMap", en.state.directionalShadowMap, qe),
          en.state.spotShadowMap.length > 0 && dt.setValue(P, "spotShadowMap", en.state.spotShadowMap, qe),
          en.state.pointShadowMap.length > 0 && dt.setValue(P, "pointShadowMap", en.state.pointShadowMap, qe)),
        Z.isSkinnedMesh)
      ) {
        (dt.setOptional(P, Z, "bindMatrix"), dt.setOptional(P, Z, "bindMatrixInverse"));
        const Ct = Z.skeleton;
        Ct && (Ct.boneTexture === null && Ct.computeBoneTexture(), dt.setValue(P, "boneTexture", Ct.boneTexture, qe));
      }
      Z.isBatchedMesh &&
        (dt.setOptional(P, Z, "batchingTexture"),
        dt.setValue(P, "batchingTexture", Z._matricesTexture, qe),
        dt.setOptional(P, Z, "batchingIdTexture"),
        dt.setValue(P, "batchingIdTexture", Z._indirectTexture, qe),
        dt.setOptional(P, Z, "batchingColorTexture"),
        Z._colorsTexture !== null && dt.setValue(P, "batchingColorTexture", Z._colorsTexture, qe));
      const Rn = j.morphAttributes;
      if (
        ((Rn.position !== void 0 || Rn.normal !== void 0 || Rn.color !== void 0) && ce.update(Z, j, $t),
        (wi || Ve.receiveShadow !== Z.receiveShadow) &&
          ((Ve.receiveShadow = Z.receiveShadow), dt.setValue(P, "receiveShadow", Z.receiveShadow)),
        ($.isMeshStandardMaterial || $.isMeshLambertMaterial || $.isMeshPhongMaterial) &&
          $.envMap === null &&
          z.environment !== null &&
          (Vt.envMapIntensity.value = z.environmentIntensity),
        Vt.dfgLUT !== void 0 && (Vt.dfgLUT.value = qS()),
        wi)
      ) {
        if (
          (dt.setValue(P, "toneMappingExposure", R.toneMappingExposure),
          Ve.needsLights && Id(Vt, Ji),
          Ce && $.fog === !0 && Se.refreshFogUniforms(Vt, Ce),
          Se.refreshMaterialUniforms(Vt, $, Le, We, b.state.transmissionRenderTarget[M.id]),
          Ve.needsLights && Ve.numLightProbeGrids > 0)
        ) {
          const Ct = y;
          let Gt = 0;
          for (const ui of b.state.lightProbeGridArray)
            ui.texture !== null &&
              ((Ct.textures[Gt] = ui.texture),
              (Ct.min[Gt] = ui.boundingBox.min),
              (Ct.max[Gt] = ui.boundingBox.max),
              (Ct.resolution[Gt] = ui.resolution),
              Gt++);
          for (const ui in Ct) Ct[ui].length = Gt;
          ((Vt.probesSH.value = Ct.textures),
            (Vt.probesMin.value = Ct.min),
            (Vt.probesMax.value = Ct.max),
            (Vt.probesResolution.value = Ct.resolution));
        }
        ba.upload(P, Pc(Ve), Vt, qe);
      }
      if (
        ($.isShaderMaterial &&
          $.uniformsNeedUpdate === !0 &&
          (ba.upload(P, Pc(Ve), Vt, qe), ($.uniformsNeedUpdate = !1)),
        $.isSpriteMaterial && dt.setValue(P, "center", Z.center),
        dt.setValue(P, "modelViewMatrix", Z.modelViewMatrix),
        dt.setValue(P, "normalMatrix", Z.normalMatrix),
        dt.setValue(P, "modelMatrix", Z.matrixWorld),
        $.uniformsGroups !== void 0)
      ) {
        const Ct = $.uniformsGroups;
        for (let Gt = 0, ui = Ct.length; Gt < ui; Gt++) {
          const Ic = Ct[Gt];
          (J.update(Ic, $t), J.bind(Ic, $t));
        }
      }
      return $t;
    }
    function Id(M, z) {
      ((M.ambientLightColor.needsUpdate = z),
        (M.lightProbe.needsUpdate = z),
        (M.sunLights.needsUpdate = z),
        (M.sunLightShadows.needsUpdate = z),
        (M.directionalLights.needsUpdate = z),
        (M.directionalLightShadows.needsUpdate = z),
        (M.pointLights.needsUpdate = z),
        (M.pointLightShadows.needsUpdate = z),
        (M.spotLights.needsUpdate = z),
        (M.spotLightShadows.needsUpdate = z),
        (M.rectAreaLights.needsUpdate = z),
        (M.hemisphereLights.needsUpdate = z));
    }
    function Nd(M) {
      return (
        M.isMeshLambertMaterial ||
        M.isMeshToonMaterial ||
        M.isMeshPhongMaterial ||
        M.isMeshStandardMaterial ||
        M.isShadowMaterial ||
        (M.isShaderMaterial && M.lights === !0)
      );
    }
    ((this.getActiveCubeFace = function () {
      return Q;
    }),
      (this.getActiveMipmapLevel = function () {
        return B;
      }),
      (this.getRenderTarget = function () {
        return k;
      }),
      (this.setRenderTargetTextures = function (M, z, j) {
        const $ = He.get(M);
        (($.__autoAllocateDepthBuffer = M.resolveDepthBuffer === !1),
          $.__autoAllocateDepthBuffer === !1 && ($.__useRenderToTexture = !1),
          (He.get(M.texture).__webglTexture = z),
          (He.get(M.depthTexture).__webglTexture = $.__autoAllocateDepthBuffer ? void 0 : j),
          ($.__hasExternalTextures = !0));
      }),
      (this.setRenderTargetFramebuffer = function (M, z) {
        const j = He.get(M);
        ((j.__webglFramebuffer = z), (j.__useDefaultFramebuffer = z === void 0));
      }),
      (this.setRenderTarget = function (M, z = 0, j = 0) {
        ((k = M), (Q = z), (B = j));
        let $ = null,
          Z = !1,
          Ce = !1;
        if (M) {
          const Re = He.get(M);
          if (Re.__useDefaultFramebuffer !== void 0) {
            (pe.bindFramebuffer(P.FRAMEBUFFER, Re.__webglFramebuffer),
              ue.copy(M.viewport),
              xe.copy(M.scissor),
              (Be = M.scissorTest),
              pe.viewport(ue),
              pe.scissor(xe),
              pe.setScissorTest(Be),
              (U = -1));
            return;
          } else if (Re.__webglFramebuffer === void 0) qe.setupRenderTarget(M);
          else if (Re.__hasExternalTextures)
            qe.rebindTextures(M, He.get(M.texture).__webglTexture, He.get(M.depthTexture).__webglTexture);
          else if (M.depthBuffer) {
            const nt = M.depthTexture;
            if (Re.__boundDepthTexture !== nt) {
              if (nt !== null && He.has(nt) && (M.width !== nt.image.width || M.height !== nt.image.height))
                throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
              qe.setupDepthRenderbuffer(M);
            }
          }
          const Oe = M.texture;
          (Oe.isData3DTexture || Oe.isDataArrayTexture || Oe.isCompressedArrayTexture) && (Ce = !0);
          const Xe = He.get(M).__webglFramebuffer;
          (M.isWebGLCubeRenderTarget
            ? (Array.isArray(Xe[z]) ? ($ = Xe[z][j]) : ($ = Xe[z]), (Z = !0))
            : M.samples > 0 && qe.useMultisampledRTT(M) === !1
              ? ($ = He.get(M).__webglMultisampledFramebuffer)
              : Array.isArray(Xe)
                ? ($ = Xe[j])
                : ($ = Xe),
            ue.copy(M.viewport),
            xe.copy(M.scissor),
            (Be = M.scissorTest));
        } else (ue.copy(T).multiplyScalar(Le).floor(), xe.copy(N).multiplyScalar(Le).floor(), (Be = K));
        if (
          (j !== 0 && ($ = X),
          pe.bindFramebuffer(P.FRAMEBUFFER, $) && pe.drawBuffers(M, $),
          pe.viewport(ue),
          pe.scissor(xe),
          pe.setScissorTest(Be),
          Z)
        ) {
          const Re = He.get(M.texture);
          P.framebufferTexture2D(
            P.FRAMEBUFFER,
            P.COLOR_ATTACHMENT0,
            P.TEXTURE_CUBE_MAP_POSITIVE_X + z,
            Re.__webglTexture,
            j,
          );
        } else if (Ce) {
          const Re = z;
          for (let Oe = 0; Oe < M.textures.length; Oe++) {
            const Xe = He.get(M.textures[Oe]);
            P.framebufferTextureLayer(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0 + Oe, Xe.__webglTexture, j, Re);
          }
        } else if (M !== null && j !== 0) {
          const Re = He.get(M.texture);
          P.framebufferTexture2D(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, Re.__webglTexture, j);
        }
        U = -1;
      }));
    function Dc(M) {
      const z = He.get(M);
      return (
        (z.__readFormat !== M.format || z.__readType !== M.type) &&
          ((z.__readFormat = M.format),
          (z.__readType = M.type),
          (z.__formatReadable = ze.textureFormatReadable(M.format)),
          (z.__typeReadable = ze.textureTypeReadable(M.type))),
        z
      );
    }
    ((this.readRenderTargetPixels = function (M, z, j, $, Z, Ce, Ge, Re = 0) {
      if (!(M && M.isWebGLRenderTarget)) {
        gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Oe = He.get(M).__webglFramebuffer;
      if ((M.isWebGLCubeRenderTarget && Ge !== void 0 && ((Oe = Oe[Ge]), Array.isArray(Oe) && (Oe = Oe[0])), Oe)) {
        pe.bindFramebuffer(P.FRAMEBUFFER, Oe);
        try {
          const Xe = M.textures[Re],
            nt = Xe.format,
            lt = Xe.type;
          M.textures.length > 1 && P.readBuffer(P.COLOR_ATTACHMENT0 + Re);
          const ke = Dc(Xe);
          if (ke.__formatReadable === !1) {
            gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (ke.__typeReadable === !1) {
            gt(
              "WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
            );
            return;
          }
          z >= 0 &&
            z <= M.width - $ &&
            j >= 0 &&
            j <= M.height - Z &&
            P.readPixels(z, j, $, Z, Me.convert(nt), Me.convert(lt), Ce);
        } finally {
          const Xe = k !== null ? He.get(k).__webglFramebuffer : null;
          pe.bindFramebuffer(P.FRAMEBUFFER, Xe);
        }
      }
    }),
      (this.readRenderTargetPixelsAsync = async function (M, z, j, $, Z, Ce, Ge, Re = 0) {
        if (!(M && M.isWebGLRenderTarget))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        let Oe = He.get(M).__webglFramebuffer;
        if ((M.isWebGLCubeRenderTarget && Ge !== void 0 && ((Oe = Oe[Ge]), Array.isArray(Oe) && (Oe = Oe[0])), Oe))
          if (z >= 0 && z <= M.width - $ && j >= 0 && j <= M.height - Z) {
            pe.bindFramebuffer(P.FRAMEBUFFER, Oe);
            const Xe = M.textures[Re],
              nt = Xe.format,
              lt = Xe.type;
            M.textures.length > 1 && P.readBuffer(P.COLOR_ATTACHMENT0 + Re);
            const ke = Dc(Xe);
            if (ke.__formatReadable === !1)
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
              );
            if (ke.__typeReadable === !1)
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
              );
            const ct = P.createBuffer();
            (P.bindBuffer(P.PIXEL_PACK_BUFFER, ct),
              P.bufferData(P.PIXEL_PACK_BUFFER, Ce.byteLength, P.STREAM_READ),
              P.readPixels(z, j, $, Z, Me.convert(nt), Me.convert(lt), 0),
              P.bindBuffer(P.PIXEL_PACK_BUFFER, null));
            const Nt = k !== null ? He.get(k).__webglFramebuffer : null;
            pe.bindFramebuffer(P.FRAMEBUFFER, Nt);
            const At = P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return (
              P.flush(),
              await Zg(P, At, 4),
              P.bindBuffer(P.PIXEL_PACK_BUFFER, ct),
              P.getBufferSubData(P.PIXEL_PACK_BUFFER, 0, Ce),
              P.bindBuffer(P.PIXEL_PACK_BUFFER, null),
              P.deleteBuffer(ct),
              P.deleteSync(At),
              Ce
            );
          } else
            throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }),
      (this.copyFramebufferToTexture = function (M, z = null, j = 0) {
        const $ = Math.pow(2, -j),
          Z = Math.floor(M.image.width * $),
          Ce = Math.floor(M.image.height * $),
          Ge = z !== null ? z.x : 0,
          Re = z !== null ? z.y : 0;
        (qe.setTexture2D(M, 0), P.copyTexSubImage2D(P.TEXTURE_2D, j, 0, 0, Ge, Re, Z, Ce), pe.unbindTexture());
      }),
      (this.copyTextureToTexture = function (M, z, j = null, $ = null, Z = 0, Ce = 0) {
        let Ge, Re, Oe, Xe, nt, lt, ke, ct, Nt;
        const At = M.isCompressedTexture ? M.mipmaps[Ce] : M.image;
        if (j !== null)
          ((Ge = j.max.x - j.min.x),
            (Re = j.max.y - j.min.y),
            (Oe = j.isBox3 ? j.max.z - j.min.z : 1),
            (Xe = j.min.x),
            (nt = j.min.y),
            (lt = j.isBox3 ? j.min.z : 0));
        else {
          const dt = Math.pow(2, -Z);
          ((Ge = Math.floor(At.width * dt)),
            (Re = Math.floor(At.height * dt)),
            M.isDataArrayTexture ? (Oe = At.depth) : M.isData3DTexture ? (Oe = Math.floor(At.depth * dt)) : (Oe = 1),
            (Xe = 0),
            (nt = 0),
            (lt = 0));
        }
        $ !== null ? ((ke = $.x), (ct = $.y), (Nt = $.z)) : ((ke = 0), (ct = 0), (Nt = 0));
        const bt = Me.convert(z.format),
          Yt = Me.convert(z.type);
        let Ve;
        (z.isData3DTexture
          ? (qe.setTexture3D(z, 0), (Ve = P.TEXTURE_3D))
          : z.isDataArrayTexture || z.isCompressedArrayTexture
            ? (qe.setTexture2DArray(z, 0), (Ve = P.TEXTURE_2D_ARRAY))
            : (qe.setTexture2D(z, 0), (Ve = P.TEXTURE_2D)),
          pe.activeTexture(P.TEXTURE0),
          pe.pixelStorei(P.UNPACK_FLIP_Y_WEBGL, z.flipY),
          pe.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL, z.premultiplyAlpha),
          pe.pixelStorei(P.UNPACK_ALIGNMENT, z.unpackAlignment));
        const en = pe.getParameter(P.UNPACK_ROW_LENGTH),
          mt = pe.getParameter(P.UNPACK_IMAGE_HEIGHT),
          Zi = pe.getParameter(P.UNPACK_SKIP_PIXELS),
          $t = pe.getParameter(P.UNPACK_SKIP_ROWS),
          Or = pe.getParameter(P.UNPACK_SKIP_IMAGES);
        (pe.pixelStorei(P.UNPACK_ROW_LENGTH, At.width),
          pe.pixelStorei(P.UNPACK_IMAGE_HEIGHT, At.height),
          pe.pixelStorei(P.UNPACK_SKIP_PIXELS, Xe),
          pe.pixelStorei(P.UNPACK_SKIP_ROWS, nt),
          pe.pixelStorei(P.UNPACK_SKIP_IMAGES, lt));
        const wi = M.isDataArrayTexture || M.isData3DTexture,
          Ji = z.isDataArrayTexture || z.isData3DTexture;
        if (M.isDepthTexture) {
          const dt = He.get(M),
            Vt = He.get(z),
            Rn = He.get(dt.__renderTarget),
            Ct = He.get(Vt.__renderTarget);
          (pe.bindFramebuffer(P.READ_FRAMEBUFFER, Rn.__webglFramebuffer),
            pe.bindFramebuffer(P.DRAW_FRAMEBUFFER, Ct.__webglFramebuffer));
          for (let Gt = 0; Gt < Oe; Gt++)
            (wi &&
              (P.framebufferTextureLayer(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, He.get(M).__webglTexture, Z, lt + Gt),
              P.framebufferTextureLayer(
                P.DRAW_FRAMEBUFFER,
                P.COLOR_ATTACHMENT0,
                He.get(z).__webglTexture,
                Ce,
                Nt + Gt,
              )),
              P.blitFramebuffer(Xe, nt, Xe + Ge, nt + Re, ke, ct, ke + Ge, ct + Re, P.DEPTH_BUFFER_BIT, P.NEAREST));
          (pe.bindFramebuffer(P.READ_FRAMEBUFFER, null), pe.bindFramebuffer(P.DRAW_FRAMEBUFFER, null));
        } else if (Z !== 0 || M.isRenderTargetTexture || He.has(M)) {
          const dt = He.get(M),
            Vt = He.get(z);
          (pe.bindFramebuffer(P.READ_FRAMEBUFFER, L), pe.bindFramebuffer(P.DRAW_FRAMEBUFFER, Y));
          for (let Rn = 0; Rn < Oe; Rn++)
            (wi
              ? P.framebufferTextureLayer(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, dt.__webglTexture, Z, lt + Rn)
              : P.framebufferTexture2D(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, dt.__webglTexture, Z),
              Ji
                ? P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, Vt.__webglTexture, Ce, Nt + Rn)
                : P.framebufferTexture2D(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, Vt.__webglTexture, Ce),
              Z !== 0
                ? P.blitFramebuffer(Xe, nt, Xe + Ge, nt + Re, ke, ct, ke + Ge, ct + Re, P.COLOR_BUFFER_BIT, P.NEAREST)
                : Ji
                  ? P.copyTexSubImage3D(Ve, Ce, ke, ct, Nt + Rn, Xe, nt, Ge, Re)
                  : P.copyTexSubImage2D(Ve, Ce, ke, ct, Xe, nt, Ge, Re));
          (pe.bindFramebuffer(P.READ_FRAMEBUFFER, null), pe.bindFramebuffer(P.DRAW_FRAMEBUFFER, null));
        } else
          Ji
            ? M.isDataTexture || M.isData3DTexture
              ? P.texSubImage3D(Ve, Ce, ke, ct, Nt, Ge, Re, Oe, bt, Yt, At.data)
              : z.isCompressedArrayTexture
                ? P.compressedTexSubImage3D(Ve, Ce, ke, ct, Nt, Ge, Re, Oe, bt, At.data)
                : P.texSubImage3D(Ve, Ce, ke, ct, Nt, Ge, Re, Oe, bt, Yt, At)
            : M.isDataTexture
              ? P.texSubImage2D(P.TEXTURE_2D, Ce, ke, ct, Ge, Re, bt, Yt, At.data)
              : M.isCompressedTexture
                ? P.compressedTexSubImage2D(P.TEXTURE_2D, Ce, ke, ct, At.width, At.height, bt, At.data)
                : P.texSubImage2D(P.TEXTURE_2D, Ce, ke, ct, Ge, Re, bt, Yt, At);
        (pe.pixelStorei(P.UNPACK_ROW_LENGTH, en),
          pe.pixelStorei(P.UNPACK_IMAGE_HEIGHT, mt),
          pe.pixelStorei(P.UNPACK_SKIP_PIXELS, Zi),
          pe.pixelStorei(P.UNPACK_SKIP_ROWS, $t),
          pe.pixelStorei(P.UNPACK_SKIP_IMAGES, Or),
          Ce === 0 && z.generateMipmaps === !0 && z.mipmapsAutoUpdate === !0 && P.generateMipmap(Ve),
          pe.unbindTexture());
      }),
      (this.initRenderTarget = function (M) {
        He.get(M).__webglFramebuffer === void 0 && qe.setupRenderTarget(M);
      }),
      (this.initTexture = function (M) {
        (M.isCubeTexture
          ? qe.setTextureCube(M, 0)
          : M.isData3DTexture
            ? qe.setTexture3D(M, 0)
            : M.isDataArrayTexture || M.isCompressedArrayTexture
              ? qe.setTexture2DArray(M, 0)
              : qe.setTexture2D(M, 0),
          pe.unbindTexture());
      }),
      (this.resetState = function () {
        ((Q = 0), (B = 0), (k = null), pe.reset(), Te.reset());
      }),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
  }
  get coordinateSystem() {
    return Fn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    ((t.drawingBufferColorSpace = ft._getDrawingBufferColorSpace(e)), (t.unpackColorSpace = ft._getUnpackColorSpace()));
  }
}
const gh = { type: "change" },
  Tc = { type: "start" },
  Pd = { type: "end" },
  fa = new hd(),
  _h = new xi(),
  $S = Math.cos(70 * rd.DEG2RAD),
  Ft = new q(),
  cn = 2 * Math.PI,
  _t = {
    NONE: -1,
    ROTATE: 0,
    DOLLY: 1,
    PAN: 2,
    TOUCH_ROTATE: 3,
    TOUCH_PAN: 4,
    TOUCH_DOLLY_PAN: 5,
    TOUCH_DOLLY_ROTATE: 6,
  },
  Xo = 1e-6;
class KS extends j_ {
  constructor(e, t = null) {
    (super(e, t),
      (this.state = _t.NONE),
      (this.target = new q()),
      (this.cursor = new q()),
      (this.minDistance = 0),
      (this.maxDistance = 1 / 0),
      (this.minZoom = 0),
      (this.maxZoom = 1 / 0),
      (this.minTargetRadius = 0),
      (this.maxTargetRadius = 1 / 0),
      (this.minPolarAngle = 0),
      (this.maxPolarAngle = Math.PI),
      (this.minAzimuthAngle = -1 / 0),
      (this.maxAzimuthAngle = 1 / 0),
      (this.enableDamping = !1),
      (this.dampingFactor = 0.05),
      (this.enableZoom = !0),
      (this.zoomSpeed = 1),
      (this.enableRotate = !0),
      (this.rotateSpeed = 1),
      (this.keyRotateSpeed = 1),
      (this.enablePan = !0),
      (this.panSpeed = 1),
      (this.screenSpacePanning = !0),
      (this.keyPanSpeed = 7),
      (this.zoomToCursor = !1),
      (this.autoRotate = !1),
      (this.autoRotateSpeed = 2),
      (this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }),
      (this.mouseButtons = { LEFT: Ns.ROTATE, MIDDLE: Ns.DOLLY, RIGHT: Ns.PAN }),
      (this.touches = { ONE: Ls.ROTATE, TWO: Ls.DOLLY_PAN }),
      (this.target0 = this.target.clone()),
      (this.position0 = this.object.position.clone()),
      (this.zoom0 = this.object.zoom),
      (this._cursorStyle = "auto"),
      (this._domElementKeyEvents = null),
      (this._lastPosition = new q()),
      (this._lastQuaternion = new Wi()),
      (this._lastTargetPosition = new q()),
      (this._quat = new Wi().setFromUnitVectors(e.up, new q(0, 1, 0))),
      (this._quatInverse = this._quat.clone().invert()),
      (this._spherical = new Yu()),
      (this._sphericalDelta = new Yu()),
      (this._scale = 1),
      (this._panOffset = new q()),
      (this._rotateStart = new Ke()),
      (this._rotateEnd = new Ke()),
      (this._rotateDelta = new Ke()),
      (this._panStart = new Ke()),
      (this._panEnd = new Ke()),
      (this._panDelta = new Ke()),
      (this._dollyStart = new Ke()),
      (this._dollyEnd = new Ke()),
      (this._dollyDelta = new Ke()),
      (this._dollyDirection = new q()),
      (this._mouse = new Ke()),
      (this._performCursorZoom = !1),
      (this._pointers = []),
      (this._pointerPositions = {}),
      (this._controlActive = !1),
      (this._onPointerMove = JS.bind(this)),
      (this._onPointerDown = ZS.bind(this)),
      (this._onPointerUp = QS.bind(this)),
      (this._onContextMenu = ry.bind(this)),
      (this._onMouseWheel = ty.bind(this)),
      (this._onKeyDown = ny.bind(this)),
      (this._onTouchStart = iy.bind(this)),
      (this._onTouchMove = sy.bind(this)),
      (this._onMouseDown = jS.bind(this)),
      (this._onMouseMove = ey.bind(this)),
      (this._interceptControlDown = ay.bind(this)),
      (this._interceptControlUp = oy.bind(this)),
      this.domElement !== null && this.connect(this.domElement),
      this.update());
  }
  set cursorStyle(e) {
    ((this._cursorStyle = e),
      e === "grab" ? (this.domElement.style.cursor = "grab") : (this.domElement.style.cursor = "auto"));
  }
  get cursorStyle() {
    return this._cursorStyle;
  }
  connect(e) {
    (super.connect(e),
      this.domElement.addEventListener("pointerdown", this._onPointerDown),
      this.domElement.addEventListener("pointercancel", this._onPointerUp),
      this.domElement.addEventListener("contextmenu", this._onContextMenu),
      this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: !1 }),
      this.domElement.ownerDocument.addEventListener("keydown", this._interceptControlDown, {
        passive: !0,
        capture: !0,
      }),
      (this.domElement.style.touchAction = "none"));
  }
  disconnect() {
    ((this.state = _t.NONE),
      this.domElement.removeEventListener("pointerdown", this._onPointerDown),
      this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove),
      this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp),
      this.domElement.removeEventListener("pointercancel", this._onPointerUp),
      this.domElement.removeEventListener("wheel", this._onMouseWheel),
      this.domElement.removeEventListener("contextmenu", this._onContextMenu),
      this.stopListenToKeyEvents(),
      this.domElement.ownerDocument.removeEventListener("keydown", this._interceptControlDown, { capture: !0 }),
      this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, { capture: !0 }),
      (this._controlActive = !1),
      (this._pointers.length = 0),
      (this._pointerPositions = {}),
      (this.domElement.style.touchAction = ""),
      (this.domElement.style.cursor = "auto"));
  }
  dispose() {
    this.disconnect();
  }
  getPolarAngle() {
    return this._spherical.phi;
  }
  getAzimuthalAngle() {
    return this._spherical.theta;
  }
  getDistance() {
    return this.object.position.distanceTo(this.target);
  }
  listenToKeyEvents(e) {
    (e.addEventListener("keydown", this._onKeyDown), (this._domElementKeyEvents = e));
  }
  stopListenToKeyEvents() {
    this._domElementKeyEvents !== null &&
      (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), (this._domElementKeyEvents = null));
  }
  saveState() {
    (this.target0.copy(this.target), this.position0.copy(this.object.position), (this.zoom0 = this.object.zoom));
  }
  reset() {
    (this.target.copy(this.target0),
      this.object.position.copy(this.position0),
      (this.object.zoom = this.zoom0),
      this.object.updateProjectionMatrix(),
      this.dispatchEvent(gh),
      this.update(),
      (this.state = _t.NONE));
  }
  pan(e, t) {
    (this._pan(e, t), this.update());
  }
  dollyIn(e) {
    (this._dollyIn(e), this.update());
  }
  dollyOut(e) {
    (this._dollyOut(e), this.update());
  }
  rotateLeft(e) {
    (this._rotateLeft(e), this.update());
  }
  rotateUp(e) {
    (this._rotateUp(e), this.update());
  }
  update(e = null) {
    const t = this.object.position;
    (Ft.copy(t).sub(this.target),
      Ft.applyQuaternion(this._quat),
      this._spherical.setFromVector3(Ft),
      this.autoRotate && this.state === _t.NONE && this._rotateLeft(this._getAutoRotationAngle(e)),
      this.enableDamping
        ? ((this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor),
          (this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor))
        : ((this._spherical.theta += this._sphericalDelta.theta), (this._spherical.phi += this._sphericalDelta.phi)));
    let i = this.minAzimuthAngle,
      s = this.maxAzimuthAngle;
    (isFinite(i) &&
      isFinite(s) &&
      (i < -Math.PI ? (i += cn) : i > Math.PI && (i -= cn),
      s < -Math.PI ? (s += cn) : s > Math.PI && (s -= cn),
      i <= s
        ? (this._spherical.theta = Math.max(i, Math.min(s, this._spherical.theta)))
        : (this._spherical.theta =
            this._spherical.theta > (i + s) / 2
              ? Math.max(i, this._spherical.theta)
              : Math.min(s, this._spherical.theta))),
      (this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi))),
      this._spherical.makeSafe(),
      this.enableDamping === !0
        ? this.target.addScaledVector(this._panOffset, this.dampingFactor)
        : this.target.add(this._panOffset),
      this.target.sub(this.cursor),
      this.target.clampLength(this.minTargetRadius, this.maxTargetRadius),
      this.target.add(this.cursor));
    let r = !1;
    if ((this.zoomToCursor && this._performCursorZoom) || this.object.isOrthographicCamera)
      this._spherical.radius = this._clampDistance(this._spherical.radius);
    else {
      const a = this._spherical.radius;
      ((this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale)),
        (r = a != this._spherical.radius));
    }
    if (
      (Ft.setFromSpherical(this._spherical),
      Ft.applyQuaternion(this._quatInverse),
      t.copy(this.target).add(Ft),
      this.object.lookAt(this.target),
      this.enableDamping === !0
        ? ((this._sphericalDelta.theta *= 1 - this.dampingFactor),
          (this._sphericalDelta.phi *= 1 - this.dampingFactor),
          this._panOffset.multiplyScalar(1 - this.dampingFactor))
        : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)),
      this.zoomToCursor && this._performCursorZoom)
    ) {
      let a = null;
      if (this.object.isPerspectiveCamera) {
        const o = Ft.length();
        a = this._clampDistance(o * this._scale);
        const l = o - a;
        (this.object.position.addScaledVector(this._dollyDirection, l), this.object.updateMatrixWorld(), (r = !!l));
      } else if (this.object.isOrthographicCamera) {
        const o = new q(this._mouse.x, this._mouse.y, 0);
        o.unproject(this.object);
        const l = this.object.zoom;
        ((this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale))),
          this.object.updateProjectionMatrix(),
          (r = l !== this.object.zoom));
        const c = new q(this._mouse.x, this._mouse.y, 0);
        (c.unproject(this.object),
          this.object.position.sub(c).add(o),
          this.object.updateMatrixWorld(),
          (a = Ft.length()));
      } else
        (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),
          (this.zoomToCursor = !1));
      a !== null &&
        (this.screenSpacePanning
          ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position)
          : (fa.origin.copy(this.object.position),
            fa.direction.set(0, 0, -1).transformDirection(this.object.matrix),
            Math.abs(this.object.up.dot(fa.direction)) < $S
              ? this.object.lookAt(this.target)
              : (_h.setFromNormalAndCoplanarPoint(this.object.up, this.target), fa.intersectPlane(_h, this.target))));
    } else if (this.object.isOrthographicCamera) {
      const a = this.object.zoom;
      ((this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale))),
        a !== this.object.zoom && (this.object.updateProjectionMatrix(), (r = !0)));
    }
    return (
      (this._scale = 1),
      (this._performCursorZoom = !1),
      r ||
      this._lastPosition.distanceToSquared(this.object.position) > Xo ||
      8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > Xo ||
      this._lastTargetPosition.distanceToSquared(this.target) > Xo
        ? (this.dispatchEvent(gh),
          this._lastPosition.copy(this.object.position),
          this._lastQuaternion.copy(this.object.quaternion),
          this._lastTargetPosition.copy(this.target),
          !0)
        : !1
    );
  }
  _getAutoRotationAngle(e) {
    return e !== null ? (cn / 60) * this.autoRotateSpeed * e : (cn / 60 / 60) * this.autoRotateSpeed;
  }
  _getZoomScale(e) {
    const t = Math.abs(e * 0.01);
    return Math.pow(0.95, this.zoomSpeed * t);
  }
  _rotateLeft(e) {
    this._sphericalDelta.theta -= e;
  }
  _rotateUp(e) {
    this._sphericalDelta.phi -= e;
  }
  _panLeft(e, t) {
    (Ft.setFromMatrixColumn(t, 0), Ft.multiplyScalar(-e), this._panOffset.add(Ft));
  }
  _panUp(e, t) {
    (this.screenSpacePanning === !0
      ? Ft.setFromMatrixColumn(t, 1)
      : (Ft.setFromMatrixColumn(t, 0), Ft.crossVectors(this.object.up, Ft)),
      Ft.multiplyScalar(e),
      this._panOffset.add(Ft));
  }
  _pan(e, t) {
    const i = this.domElement;
    if (this.object.isPerspectiveCamera) {
      const s = this.object.position;
      Ft.copy(s).sub(this.target);
      let r = Ft.length();
      ((r *= Math.tan(((this.object.fov / 2) * Math.PI) / 180)),
        this._panLeft((2 * e * r) / i.clientHeight, this.object.matrix),
        this._panUp((2 * t * r) / i.clientHeight, this.object.matrix));
    } else
      this.object.isOrthographicCamera
        ? (this._panLeft(
            (e * (this.object.right - this.object.left)) / this.object.zoom / i.clientWidth,
            this.object.matrix,
          ),
          this._panUp(
            (t * (this.object.top - this.object.bottom)) / this.object.zoom / i.clientHeight,
            this.object.matrix,
          ))
        : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),
          (this.enablePan = !1));
  }
  _dollyOut(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera
      ? (this._scale /= e)
      : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),
        (this.enableZoom = !1));
  }
  _dollyIn(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera
      ? (this._scale *= e)
      : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),
        (this.enableZoom = !1));
  }
  _updateZoomParameters(e, t) {
    if (!this.zoomToCursor) return;
    this._performCursorZoom = !0;
    const i = this.domElement.getBoundingClientRect(),
      s = e - i.left,
      r = t - i.top,
      a = i.width,
      o = i.height;
    ((this._mouse.x = (s / a) * 2 - 1),
      (this._mouse.y = -(r / o) * 2 + 1),
      this._dollyDirection
        .set(this._mouse.x, this._mouse.y, 1)
        .unproject(this.object)
        .sub(this.object.position)
        .normalize());
  }
  _clampDistance(e) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, e));
  }
  _handleMouseDownRotate(e) {
    this._rotateStart.set(e.clientX, e.clientY);
  }
  _handleMouseDownDolly(e) {
    (this._updateZoomParameters(e.clientX, e.clientY), this._dollyStart.set(e.clientX, e.clientY));
  }
  _handleMouseDownPan(e) {
    this._panStart.set(e.clientX, e.clientY);
  }
  _handleMouseMoveRotate(e) {
    (this._rotateEnd.set(e.clientX, e.clientY),
      this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed));
    const t = this.domElement;
    (this._rotateLeft((cn * this._rotateDelta.x) / t.clientHeight),
      this._rotateUp((cn * this._rotateDelta.y) / t.clientHeight),
      this._rotateStart.copy(this._rotateEnd),
      this.update());
  }
  _handleMouseMoveDolly(e) {
    (this._dollyEnd.set(e.clientX, e.clientY),
      this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart),
      this._dollyDelta.y > 0
        ? this._dollyOut(this._getZoomScale(this._dollyDelta.y))
        : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)),
      this._dollyStart.copy(this._dollyEnd),
      this.zoomToCursor &&
        ((this._performCursorZoom = !0),
        this._dollyDirection
          .set(this._mouse.x, this._mouse.y, 1)
          .unproject(this.object)
          .sub(this.object.position)
          .normalize()),
      this.update());
  }
  _handleMouseMovePan(e) {
    (this._panEnd.set(e.clientX, e.clientY),
      this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed),
      this._pan(this._panDelta.x, this._panDelta.y),
      this._panStart.copy(this._panEnd),
      this.update());
  }
  _handleMouseWheel(e) {
    (this._updateZoomParameters(e.clientX, e.clientY),
      e.deltaY < 0
        ? this._dollyIn(this._getZoomScale(e.deltaY))
        : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)),
      this.update());
  }
  _handleKeyDown(e) {
    let t = !1;
    switch (e.code) {
      case this.keys.UP:
        (e.ctrlKey || e.metaKey || e.shiftKey
          ? this.enableRotate && this._rotateUp((cn * this.keyRotateSpeed) / this.domElement.clientHeight)
          : this.enablePan && this._pan(0, this.keyPanSpeed),
          (t = !0));
        break;
      case this.keys.BOTTOM:
        (e.ctrlKey || e.metaKey || e.shiftKey
          ? this.enableRotate && this._rotateUp((-cn * this.keyRotateSpeed) / this.domElement.clientHeight)
          : this.enablePan && this._pan(0, -this.keyPanSpeed),
          (t = !0));
        break;
      case this.keys.LEFT:
        (e.ctrlKey || e.metaKey || e.shiftKey
          ? this.enableRotate && this._rotateLeft((cn * this.keyRotateSpeed) / this.domElement.clientHeight)
          : this.enablePan && this._pan(this.keyPanSpeed, 0),
          (t = !0));
        break;
      case this.keys.RIGHT:
        (e.ctrlKey || e.metaKey || e.shiftKey
          ? this.enableRotate && this._rotateLeft((-cn * this.keyRotateSpeed) / this.domElement.clientHeight)
          : this.enablePan && this._pan(-this.keyPanSpeed, 0),
          (t = !0));
        break;
    }
    t && (e.preventDefault(), this.update());
  }
  _handleTouchStartRotate(e) {
    if (this._pointers.length === 1) this._rotateStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e),
        i = 0.5 * (e.pageX + t.x),
        s = 0.5 * (e.pageY + t.y);
      this._rotateStart.set(i, s);
    }
  }
  _handleTouchStartPan(e) {
    if (this._pointers.length === 1) this._panStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e),
        i = 0.5 * (e.pageX + t.x),
        s = 0.5 * (e.pageY + t.y);
      this._panStart.set(i, s);
    }
  }
  _handleTouchStartDolly(e) {
    const t = this._getSecondPointerPosition(e),
      i = e.pageX - t.x,
      s = e.pageY - t.y,
      r = Math.sqrt(i * i + s * s);
    this._dollyStart.set(0, r);
  }
  _handleTouchStartDollyPan(e) {
    (this.enableZoom && this._handleTouchStartDolly(e), this.enablePan && this._handleTouchStartPan(e));
  }
  _handleTouchStartDollyRotate(e) {
    (this.enableZoom && this._handleTouchStartDolly(e), this.enableRotate && this._handleTouchStartRotate(e));
  }
  _handleTouchMoveRotate(e) {
    if (this._pointers.length == 1) this._rotateEnd.set(e.pageX, e.pageY);
    else {
      const i = this._getSecondPointerPosition(e),
        s = 0.5 * (e.pageX + i.x),
        r = 0.5 * (e.pageY + i.y);
      this._rotateEnd.set(s, r);
    }
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    (this._rotateLeft((cn * this._rotateDelta.x) / t.clientHeight),
      this._rotateUp((cn * this._rotateDelta.y) / t.clientHeight),
      this._rotateStart.copy(this._rotateEnd));
  }
  _handleTouchMovePan(e) {
    if (this._pointers.length === 1) this._panEnd.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e),
        i = 0.5 * (e.pageX + t.x),
        s = 0.5 * (e.pageY + t.y);
      this._panEnd.set(i, s);
    }
    (this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed),
      this._pan(this._panDelta.x, this._panDelta.y),
      this._panStart.copy(this._panEnd));
  }
  _handleTouchMoveDolly(e) {
    const t = this._getSecondPointerPosition(e),
      i = e.pageX - t.x,
      s = e.pageY - t.y,
      r = Math.sqrt(i * i + s * s);
    (this._dollyEnd.set(0, r),
      this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)),
      this._dollyOut(this._dollyDelta.y),
      this._dollyStart.copy(this._dollyEnd));
    const a = (e.pageX + t.x) * 0.5,
      o = (e.pageY + t.y) * 0.5;
    this._updateZoomParameters(a, o);
  }
  _handleTouchMoveDollyPan(e) {
    (this.enableZoom && this._handleTouchMoveDolly(e), this.enablePan && this._handleTouchMovePan(e));
  }
  _handleTouchMoveDollyRotate(e) {
    (this.enableZoom && this._handleTouchMoveDolly(e), this.enableRotate && this._handleTouchMoveRotate(e));
  }
  _addPointer(e) {
    this._pointers.push(e.pointerId);
  }
  _removePointer(e) {
    delete this._pointerPositions[e.pointerId];
    for (let t = 0; t < this._pointers.length; t++)
      if (this._pointers[t] == e.pointerId) {
        this._pointers.splice(t, 1);
        return;
      }
  }
  _isTrackingPointer(e) {
    for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) return !0;
    return !1;
  }
  _trackPointer(e) {
    let t = this._pointerPositions[e.pointerId];
    (t === void 0 && ((t = new Ke()), (this._pointerPositions[e.pointerId] = t)), t.set(e.pageX, e.pageY));
  }
  _getSecondPointerPosition(e) {
    const t = e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[t];
  }
  _customWheelEvent(e) {
    const t = e.deltaMode,
      i = { clientX: e.clientX, clientY: e.clientY, deltaY: e.deltaY };
    switch (t) {
      case 1:
        i.deltaY *= 16;
        break;
      case 2:
        i.deltaY *= 100;
        break;
    }
    return (e.ctrlKey && !this._controlActive && (i.deltaY *= 10), i);
  }
}
function ZS(n) {
  this.enabled !== !1 &&
    (this._pointers.length === 0 &&
      (this.domElement.setPointerCapture(n.pointerId),
      this.domElement.ownerDocument.addEventListener("pointermove", this._onPointerMove),
      this.domElement.ownerDocument.addEventListener("pointerup", this._onPointerUp)),
    !this._isTrackingPointer(n) &&
      (this._addPointer(n),
      n.pointerType === "touch" ? this._onTouchStart(n) : this._onMouseDown(n),
      this._cursorStyle === "grab" && (this.domElement.style.cursor = "grabbing")));
}
function JS(n) {
  this.enabled !== !1 && (n.pointerType === "touch" ? this._onTouchMove(n) : this._onMouseMove(n));
}
function QS(n) {
  switch ((this._removePointer(n), this._pointers.length)) {
    case 0:
      (this.domElement.releasePointerCapture(n.pointerId),
        this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove),
        this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp),
        this.dispatchEvent(Pd),
        (this.state = _t.NONE),
        this._cursorStyle === "grab" && (this.domElement.style.cursor = "grab"));
      break;
    case 1:
      const e = this._pointers[0],
        t = this._pointerPositions[e];
      this._onTouchStart({ pointerId: e, pageX: t.x, pageY: t.y });
      break;
  }
}
function jS(n) {
  let e;
  switch (n.button) {
    case 0:
      e = this.mouseButtons.LEFT;
      break;
    case 1:
      e = this.mouseButtons.MIDDLE;
      break;
    case 2:
      e = this.mouseButtons.RIGHT;
      break;
    default:
      e = -1;
  }
  switch (e) {
    case Ns.DOLLY:
      if (this.enableZoom === !1) return;
      (this._handleMouseDownDolly(n), (this.state = _t.DOLLY));
      break;
    case Ns.ROTATE:
      if (n.ctrlKey || n.metaKey || n.shiftKey) {
        if (this.enablePan === !1) return;
        (this._handleMouseDownPan(n), (this.state = _t.PAN));
      } else {
        if (this.enableRotate === !1) return;
        (this._handleMouseDownRotate(n), (this.state = _t.ROTATE));
      }
      break;
    case Ns.PAN:
      if (n.ctrlKey || n.metaKey || n.shiftKey) {
        if (this.enableRotate === !1) return;
        (this._handleMouseDownRotate(n), (this.state = _t.ROTATE));
      } else {
        if (this.enablePan === !1) return;
        (this._handleMouseDownPan(n), (this.state = _t.PAN));
      }
      break;
    default:
      this.state = _t.NONE;
  }
  this.state !== _t.NONE && this.dispatchEvent(Tc);
}
function ey(n) {
  switch (this.state) {
    case _t.ROTATE:
      if (this.enableRotate === !1) return;
      this._handleMouseMoveRotate(n);
      break;
    case _t.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseMoveDolly(n);
      break;
    case _t.PAN:
      if (this.enablePan === !1) return;
      this._handleMouseMovePan(n);
      break;
  }
}
function ty(n) {
  this.enabled === !1 ||
    this.enableZoom === !1 ||
    this.state !== _t.NONE ||
    (n.preventDefault(),
    this.dispatchEvent(Tc),
    this._handleMouseWheel(this._customWheelEvent(n)),
    this.dispatchEvent(Pd));
}
function ny(n) {
  this.enabled !== !1 && this._handleKeyDown(n);
}
function iy(n) {
  switch ((this._trackPointer(n), this._pointers.length)) {
    case 1:
      switch (this.touches.ONE) {
        case Ls.ROTATE:
          if (this.enableRotate === !1) {
            this.state = _t.NONE;
            break;
          }
          (this._handleTouchStartRotate(n), (this.state = _t.TOUCH_ROTATE));
          break;
        case Ls.PAN:
          if (this.enablePan === !1) {
            this.state = _t.NONE;
            break;
          }
          (this._handleTouchStartPan(n), (this.state = _t.TOUCH_PAN));
          break;
        default:
          this.state = _t.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case Ls.DOLLY_PAN:
          if (this.enableZoom === !1 && this.enablePan === !1) return;
          (this._handleTouchStartDollyPan(n), (this.state = _t.TOUCH_DOLLY_PAN));
          break;
        case Ls.DOLLY_ROTATE:
          if (this.enableZoom === !1 && this.enableRotate === !1) return;
          (this._handleTouchStartDollyRotate(n), (this.state = _t.TOUCH_DOLLY_ROTATE));
          break;
        default:
          this.state = _t.NONE;
      }
      break;
    default:
      this.state = _t.NONE;
  }
  this.state !== _t.NONE && this.dispatchEvent(Tc);
}
function sy(n) {
  switch ((this._trackPointer(n), this.state)) {
    case _t.TOUCH_ROTATE:
      if (this.enableRotate === !1) return;
      (this._handleTouchMoveRotate(n), this.update());
      break;
    case _t.TOUCH_PAN:
      if (this.enablePan === !1) return;
      (this._handleTouchMovePan(n), this.update());
      break;
    case _t.TOUCH_DOLLY_PAN:
      if (this.enableZoom === !1 && this.enablePan === !1) return;
      (this._handleTouchMoveDollyPan(n), this.update());
      break;
    case _t.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === !1 && this.enableRotate === !1) return;
      (this._handleTouchMoveDollyRotate(n), this.update());
      break;
    default:
      this.state = _t.NONE;
  }
}
function ry(n) {
  this.enabled !== !1 && n.preventDefault();
}
function ay(n) {
  n.key === "Control" &&
    ((this._controlActive = !0),
    this.domElement.ownerDocument.addEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
function oy(n) {
  n.key === "Control" &&
    ((this._controlActive = !1),
    this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
function ly(n, e = !1) {
  const t = n[0].index !== null,
    i = new Set(Object.keys(n[0].attributes)),
    s = new Set(Object.keys(n[0].morphAttributes)),
    r = {},
    a = {},
    o = n[0].morphTargetsRelative,
    l = new Tn();
  l.morphTargetsRelative = o;
  let c = 0;
  for (let u = 0; u < n.length; ++u) {
    const f = n[u];
    let h = 0,
      d = 0;
    if (t !== (f.index !== null))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            u +
            ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
        ),
        null
      );
    for (const _ in f.attributes) {
      if (!i.has(_))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              u +
              '. All geometries must have compatible attributes; make sure "' +
              _ +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        );
      (r[_] === void 0 && (r[_] = []), r[_].push(f.attributes[_]), h++);
    }
    if (h !== i.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            u +
            ". Make sure all geometries have the same number of attributes.",
        ),
        null
      );
    if (o !== f.morphTargetsRelative)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            u +
            ". .morphTargetsRelative must be consistent throughout all geometries.",
        ),
        null
      );
    for (const _ in f.morphAttributes) {
      if (!s.has(_))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              u +
              ".  .morphAttributes must be consistent throughout all geometries.",
          ),
          null
        );
      if (f.morphAttributes[_].length !== n[0].morphAttributes[_].length)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              u +
              '. All geometries must have the same number of morph targets for the "' +
              _ +
              '" morph attribute.',
          ),
          null
        );
      (a[_] === void 0 && (a[_] = []), a[_].push(f.morphAttributes[_]), d++);
    }
    if (d !== s.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            u +
            ". Make sure all geometries have the same number of morph attributes.",
        ),
        null
      );
    if (e) {
      let _;
      if (t) _ = f.index.count;
      else if (f.attributes.position !== void 0) _ = f.attributes.position.count;
      else
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              u +
              ". The geometry must have either an index or a position attribute",
          ),
          null
        );
      (l.addGroup(c, _, u), (c += _));
    }
  }
  if (t) {
    let u = 0;
    const f = [];
    for (let h = 0; h < n.length; ++h) {
      const d = n[h].index;
      for (let _ = 0; _ < d.count; ++_) f.push(d.getX(_) + u);
      u += n[h].attributes.position.count;
    }
    l.setIndex(f);
  }
  for (const u in r) {
    const f = vh(r[u]);
    if (!f)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + u + " attribute.",
        ),
        null
      );
    l.setAttribute(u, f);
  }
  for (const u in a) {
    const f = a[u][0].length;
    if (f !== 0) {
      ((l.morphAttributes = l.morphAttributes || {}), (l.morphAttributes[u] = []));
      for (let h = 0; h < f; ++h) {
        const d = [];
        for (let x = 0; x < a[u].length; ++x) d.push(a[u][x][h]);
        const _ = vh(d);
        if (!_)
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
                u +
                " morphAttribute.",
            ),
            null
          );
        l.morphAttributes[u].push(_);
      }
    }
  }
  return l;
}
function vh(n) {
  let e,
    t,
    i,
    s = -1,
    r = 0;
  for (let c = 0; c < n.length; ++c) {
    const u = n[c];
    if ((e === void 0 && (e = u.array.constructor), e !== u.array.constructor))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
        ),
        null
      );
    if ((t === void 0 && (t = u.itemSize), t !== u.itemSize))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
        ),
        null
      );
    if ((i === void 0 && (i = u.normalized), i !== u.normalized))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
        ),
        null
      );
    if ((s === -1 && (s = u.gpuType), s !== u.gpuType))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
        ),
        null
      );
    r += u.count * t;
  }
  const a = new e(r),
    o = new Gi(a, t, i);
  let l = 0;
  for (let c = 0; c < n.length; ++c) {
    const u = n[c];
    if (u.isInterleavedBufferAttribute) {
      const f = l / t;
      for (let h = 0, d = u.count; h < d; h++)
        for (let _ = 0; _ < t; _++) {
          const x = u.getComponent(h, _);
          o.setComponent(h + f, _, x);
        }
    } else a.set(u.array, l);
    l += u.count * t;
  }
  return (s !== void 0 && (o.gpuType = s), o);
}
const Dt = Math.PI * 2,
  Pt = (n = 0, e = 0, t = 0) => new q(n, e, t);
function cy(n, e, t, i) {
  const s = Ia(n),
    r = [{ a: Pt(0, -0.9), b: Pt(0, -0.76), parent: -1, load: 1 }];
  let a = Array.from({ length: 65 + Math.round(e * 110) }, () => {
    const o = s() * Dt,
      l = s(),
      c = Math.sqrt(s()) * (0.35 + 0.6 * Math.sin(l * Math.PI * 0.8));
    return Pt(Math.cos(o) * c, -0.6 + l * 1.65, Math.sin(o) * c * (t === 1 ? 0.16 : t === 2 ? 0.55 : 0.9));
  });
  for (let o = 0; o < 36 && a.length && r.length < 190; o++) {
    const l = new Map();
    if (
      ((a = a.filter((c) => {
        let u = -1,
          f = 0.5 + i * 0.4;
        for (let h = 0; h < r.length; h++) {
          const d = c.distanceTo(r[h].b);
          if (d < 0.12) return !1;
          d < f && ((u = h), (f = d));
        }
        if (u >= 0) {
          const h = c.clone().sub(r[u].b).normalize();
          (l.has(u) || l.set(u, Pt()), l.get(u).add(h));
        }
        return !0;
      })),
      !l.size)
    )
      break;
    for (const [c, u] of l) {
      if (r.length >= 190) break;
      const f = r[c].b.clone(),
        h = f.clone().addScaledVector(u.normalize(), 0.105);
      r.some((d) => d.b.distanceToSquared(h) < 0.003) || r.push({ a: f, b: h, parent: c, load: 1 });
    }
  }
  for (let o = r.length - 1; o > 0; o--) r[r[o].parent].load += r[o].load;
  return r;
}
function uy(n, e, t = 0.85, i = 0, s = 7) {
  const r = new B_(n),
    a = Math.max(8, Math.min(90, n.length * 6)),
    o = r.computeFrenetFrames(a, !1),
    l = [],
    c = [],
    u = [],
    f = [];
  for (let d = 0; d <= a; d++) {
    const _ = d / a,
      x = r.getPoint(_),
      g = e * (1 - t * _) * (1 + i * Math.sin(_ * Math.PI * 28));
    for (let m = 0; m <= s; m++) {
      const E = (m / s) * Dt,
        w = o.normals[d].clone().multiplyScalar(Math.cos(E)).addScaledVector(o.binormals[d], Math.sin(E));
      if (
        (l.push(x.x + w.x * g, x.y + w.y * g, x.z + w.z * g), c.push(w.x, w.y, w.z), u.push(_, m / s), d < a && m < s)
      ) {
        const y = d * (s + 1) + m;
        f.push(y, y + 1, y + s + 1, y + 1, y + s + 2, y + s + 1);
      }
    }
  }
  const h = new Tn();
  return (
    h.setAttribute("position", new Ot(l, 3)),
    h.setAttribute("normal", new Ot(c, 3)),
    h.setAttribute("uv", new Ot(u, 2)),
    h.setIndex(f),
    h
  );
}
function xh(n, e, t, i, s, r) {
  const l = [],
    c = [],
    u = [];
  for (let h = 0; h <= 24; h++)
    for (let d = 0; d <= 96; d++) {
      const _ = h / 24,
        x = (d / 96) * Dt,
        g = e * (0.12 + 0.88 * Math.sin(_ * r)) * (1 + 0.1 * _ * _ * Math.sin(x * i + s));
      if (
        (l.push(
          n.x + Math.cos(x) * g,
          n.y + t * Math.cos(_ * r) + 0.09 * _ ** 3 * Math.sin(x * i + s),
          n.z + Math.sin(x) * g,
        ),
        c.push(d / 96, _),
        h < 24 && d < 96)
      ) {
        const m = h * 97 + d;
        u.push(m, m + 1, m + 96 + 1, m + 1, m + 96 + 2, m + 96 + 1);
      }
    }
  const f = new Tn();
  return (
    f.setAttribute("position", new Ot(l, 3)),
    f.setAttribute("uv", new Ot(c, 2)),
    f.setIndex(u),
    f.computeVertexNormals(),
    f
  );
}
function hy(n) {
  const i = [],
    s = [],
    r = [];
  for (let o = 0; o <= 48; o++)
    for (let l = 0; l <= 20; l++) {
      const c = n(o / 48, l / 20);
      if ((i.push(c.x, c.y, c.z), s.push(o / 48, l / 20), o < 48 && l < 20)) {
        const u = o * 21 + l;
        r.push(u, u + 1, u + 20 + 1, u + 1, u + 20 + 2, u + 20 + 1);
      }
    }
  const a = new Tn();
  return (
    a.setAttribute("position", new Ot(i, 3)),
    a.setAttribute("uv", new Ot(s, 2)),
    a.setIndex(r),
    a.computeVertexNormals(),
    a
  );
}
const fy = `
uniform float uLifeTime;
uniform float uLifeRate;
uniform float uLifeAmplitude;
uniform float uLifeMode;
uniform float uLifePhase;
vec3 lifeDeform(vec3 p) {
  float phase = uLifeTime * uLifeRate + uLifePhase;
  float wave = sin(phase * 2.0 - p.y * 4.2);
  float envelope = smoothstep(-1.3, 1.2, p.y);
  if (uLifeMode < 0.5) {
    float pulse = 1.0 + uLifeAmplitude * sin(phase * 1.4 - p.y * 3.5);
    p.xz *= pulse;
    p.x += uLifeAmplitude * 0.5 * wave;
  } else if (uLifeMode < 1.5) {
    float distal = 1.0 - smoothstep(-1.5, 0.5, p.y);
    p.x += uLifeAmplitude * (0.25 + distal) * wave;
    p.z += uLifeAmplitude * distal * cos(phase * 1.7 - p.y * 4.2);
    p.xz *= 1.0 + uLifeAmplitude * 0.6 * sin(phase * 1.4 - p.y * 2.0);
  } else {
    p.x += uLifeAmplitude * envelope * sin(phase + p.y * 2.0);
    p.z += uLifeAmplitude * envelope * cos(phase * 0.7 + p.x * 2.0);
  }
  return p;
}
`;
function dy(n, e = {}) {
  const t = new as(),
    i = Lf(n, e.archetype),
    s = Ia(n.seed),
    r = { value: e.phase ?? 0 },
    a = Df(n.hue),
    o = Ia(e.materialSeed ?? n.materialSeed ?? n.seed),
    l = { Vitreous: 4, Bioluminescent: 9, Mineralized: 8, Engraved: 1, Membranous: 10 }[n.material],
    c = Math.abs(e.materialKey ?? l) % 11,
    u = [
      [0.2, 0.85],
      [0.48, 0.65],
      [0.24, 0.7],
      [0.42, 0.7],
      [0.2, 0.1],
      [0.32, 0.22],
      [0.5, 0.4],
      [0.16, 0.9],
      [0.65, 0.02],
      [0.4, 0.12],
      [0.24, 0.08],
    ],
    f = a.map((b, p) => {
      const S = new X_({
        color: new at().setHSL(
          (b / 360 + (o() - 0.5) * 0.025) % 1,
          p === 0 ? 0.32 : 0.48,
          p === 0 ? 0.54 : p === 2 ? 0.26 : 0.42,
        ),
        roughness: e.roughness ?? u[c][0],
        metalness: e.metalness ?? u[c][1],
        clearcoat: 0.48,
        side: Kn,
        iridescence: e.iridescence ?? (c === 4 || c === 10 ? 0.65 : 0.15),
        transmission: e.transmission ?? (n.material === "Membranous" && p === 0 ? 0.15 : c === 4 ? 0.1 : 0),
        thickness: 0.12,
        emissive: new at().setHSL(b / 360, 0.7, 0.24),
        emissiveIntensity: e.emission ?? (n.material === "Bioluminescent" ? (p === 2 ? 0.55 : 0.12) : 0.015),
      });
      return (
        (S.onBeforeCompile = (O) => {
          var R;
          (Object.assign(O.uniforms, {
            uLifeTime: r,
            uLifeRate: { value: n.motionRate ?? 0.65 + n.complexity },
            uLifeAmplitude: { value: n.motionAmplitude ?? 0.045 },
            uLifeMode: {
              value: n.family === "Mycelia" ? 2 : n.family === "Tentacularia" || n.family === "Amorphia" ? 1 : 0,
            },
            uLifePhase: { value: n.phase },
          }),
            (O.vertexShader = O.vertexShader
              .replace(
                "#include <common>",
                `#include <common>
${fy}
varying vec3 vLifeRest;`,
              )
              .replace(
                "#include <beginnormal_vertex>",
                `#include <beginnormal_vertex>
vec3 lifeTangent = normalize(abs(normal.y) < 0.9 ? cross(normal, vec3(0.,1.,0.)) : cross(normal, vec3(1.,0.,0.)));
vec3 lifeBitangent = cross(normal, lifeTangent);
vec3 lifeOrigin = lifeDeform(position);
objectNormal = normalize(cross(lifeDeform(position + lifeTangent * .002) - lifeOrigin, lifeDeform(position + lifeBitangent * .002) - lifeOrigin));`,
              )
              .replace(
                "#include <begin_vertex>",
                `#include <begin_vertex>
vLifeRest = position;
transformed = lifeDeform(position);`,
              )),
            (O.fragmentShader = O.fragmentShader
              .replace(
                "#include <common>",
                `#include <common>
varying vec3 vLifeRest;`,
              )
              .replace(
                "#include <color_fragment>",
                `#include <color_fragment>
${
  ((R = e.effects) == null ? void 0 : R.patterns) === !1
    ? ""
    : `float striae = pow(0.5 + 0.5 * sin(vLifeRest.y * 115.0 + sin(vLifeRest.x * 23.0) * 2.0 + vLifeRest.z * 28.0), 10.0);
float pores = pow(max(0.0, sin(vLifeRest.x * 83.0) * sin(vLifeRest.y * 79.0) * sin(vLifeRest.z * 87.0)), 6.0);
diffuseColor.rgb *= 1.0 - 0.16 * striae - 0.22 * pores;`
}`,
              )));
        }),
        S
      );
    }),
    h = [[], [], [], []],
    d = (b, p = 0) => h[p].push(b),
    _ = (b, p, S = 1, O = 0.8, R = 0) => d(uy(b, p, O, R), S),
    x = (b) => {
      const p = b * Dt * (i === 1 ? 0.8 : 0.25) + n.phase,
        S = n.spine;
      let O = Math.sin(b * Math.PI * (1 + i)) * n.asymmetry * 0.26,
        R = Math.cos(p) * n.asymmetry * 0.13;
      if (S != null && S.length) {
        const I = b * (S.length - 1),
          G = S[Math.floor(I)],
          X = S[Math.min(S.length - 1, Math.floor(I) + 1)],
          L = I % 1;
        ((O += (G[0] + (X[0] - G[0]) * L) * 0.85), (R += (G[1] + (X[1] - G[1]) * L) * 0.55));
      }
      return Pt(O, (b - 0.5) * 1.7 * n.elongation, R);
    },
    g = Array.from({ length: 25 }, (b, p) => x(p / 24)),
    m = (b, p, S, O = 0.018, R = 1) => {
      const I = Array.from({ length: 13 }, (G, X) => {
        const L = X / 12,
          Y = L * L * (2 + i * 2) + p;
        return b
          .clone()
          .add(
            Pt(
              Math.cos(p) * S * 0.3 * L + Math.sin(Y) * 0.15 * L,
              -S * L,
              Math.sin(p) * S * 0.3 * L + Math.cos(Y) * 0.15 * L,
            ),
          );
      });
      _(I, O, R, 0.95, 0.15);
    },
    E = (b, p, S, O, R = 0) => {
      const I = Array.from({ length: 25 }, (L, Y) => {
          const Q = Y / 24,
            B = (0.15 + 0.85 * Math.sin(Q * Math.PI)) * (1 + 0.05 * Math.sin(Q * Math.PI * 12));
          return new Ke(p * B, (Q - 0.5) * S);
        }),
        G = new Ec(I, 32);
      (G.rotateZ(O), G.translate(b.x, b.y, b.z), d(G, R));
      const X = Array.from({ length: 45 }, (L, Y) => {
        const Q = Y / 44,
          B = p * (0.15 + 0.85 * Math.sin(Q * Math.PI)),
          k = Q * Dt * 3;
        return Pt(Math.cos(k) * B, (Q - 0.5) * S, Math.sin(k) * B)
          .applyAxisAngle(Pt(0, 0, 1), O)
          .add(b);
      });
      _(X, 0.008, 3, 0);
    },
    w = Math.max(4, Math.min(24, Math.round(n.chambers))),
    y = Math.max(3, Math.min(28, Math.round(n.appendages))),
    C = n.branching ?? 0.25 + n.complexity * 0.6;
  if (n.family === "Mycelia") {
    const b = cy(n.seed, n.density, i, C),
      p = (R) => {
        const I = rd.clamp((R.y + 0.9) / 2, 0, 1),
          G = x(I);
        return Pt(R.x * n.width + G.x, R.y * n.elongation, R.z * n.width + G.z);
      };
    b.forEach((R) => {
      ((R.a = p(R.a)), (R.b = p(R.b)));
    });
    const S = new Set(b.map((R) => R.parent));
    for (const R of b) {
      const I = 0.009 + Math.sqrt(R.load) * 0.0045;
      _(
        [
          R.a,
          R.a
            .clone()
            .lerp(R.b, 0.5)
            .add(Pt(0, 0, 0.01)),
          R.b,
        ],
        I,
        1,
        0.12,
        0.12,
      );
    }
    b.filter((R, I) => !S.has(I)).forEach((R, I) => {
      if ((E(R.b, 0.025 + n.width * 0.022, 0.09 + n.complexity * 0.08, ((I % 3) - 1) * 0.5, 2), I < y))
        for (let G = 0; G < 3; G++) m(R.b, (G * Dt) / 3, 0.12 + n.density * 0.12, 0.005, 3);
    });
    for (let R = 0; R < w; R++)
      E(p(Pt(Math.sin(R * 2.399) * 0.05, -0.85 + (R / w) * 0.45, Math.cos(R * 2.399) * 0.05)), 0.035, 0.09, 0, 0);
    t.userData.branchCount = b.length;
  } else if (n.family === "Radiolaria") {
    const b = 10 + Math.round(n.density * 18),
      p = 0.36 + n.width * 0.24;
    for (let S = 0; S < b; S++) {
      const O = Array.from({ length: 33 }, (R, I) => {
        const G = I / 32,
          X = (S / b) * Dt + G * (i === 1 ? Dt : i === 2 ? -2 : 0.35),
          L = p * Math.sin(G * Math.PI) ** 0.7 * (1 + 0.1 * Math.sin(G * Dt * w));
        return x(G).add(Pt(Math.cos(X) * L, 0, Math.sin(X) * L));
      });
      _(O, 0.012 + n.density * 0.009, 1, 0, 0.16);
    }
    for (let S = 1; S <= w; S++) {
      const O = S / (w + 1),
        R = x(O),
        I = p * Math.sin(O * Math.PI) ** 0.7;
      (_(
        Array.from({ length: 49 }, (G, X) =>
          R.clone().add(
            Pt(Math.cos((X / 48) * Dt) * I, 0.018 * Math.sin((X / 48) * Dt * b), Math.sin((X / 48) * Dt) * I),
          ),
        ),
        0.01,
        0,
        0,
      ),
        E(R, 0.045 + 0.07 * Math.sin(O * Math.PI), 0.12, 0, 2));
    }
    _(g, 0.022, 3, 0.25);
    for (let S = 0; S < y; S++) m(x(0), (S / y) * Dt, 0.25 + s() * 0.35, 0.009, 3);
  } else if (n.family === "Amorphia") {
    _(g, 0.026, 3, 0.3);
    const b = i === 1 ? 3 : 2;
    for (let p = 0; p < b; p++) {
      const S = (O, R) => {
        const I = (p / b) * Dt + (i === 1 ? O * Dt * 0.8 : i === 2 ? Math.sin(O * Dt) * 0.8 : 0),
          G = (0.25 + n.width * 0.6) * Math.sin(Math.PI * O) ** 0.75 * R,
          X = 0.08 * R * R * Math.sin(O * Dt * (5 + n.complexity * 7) + R * 4 + n.phase);
        return x(O).add(Pt(Math.cos(I) * G, X * 0.7, Math.sin(I) * G + X));
      };
      d(hy(S), 0);
      for (let O = 1; O < w; O++) {
        const R = O / w;
        _(
          Array.from({ length: 13 }, (I, G) => S(R, G / 12)),
          0.006,
          1,
          0.5,
        );
      }
      _(
        Array.from({ length: 49 }, (O, R) => S(R / 48, 1)),
        0.008,
        1,
        0.15,
      );
    }
    for (let p = 0; p < w; p++) E(x((p + 0.5) / w), 0.045 + n.width * 0.045, ((1.7 * n.elongation) / w) * 0.9, 0, 2);
    for (let p = 0; p < y; p++) m(x(0.05 + (p / y) * 0.9), p * 2.399, 0.15 + n.density * 0.3, 0.005, 3);
  } else if (n.family === "Tentacularia") {
    const b = i === 2 ? Math.max(2, Math.min(5, Math.round(w / 4))) : 1;
    for (let p = 0; p < b; p++) {
      const S = b === 1 ? 0.65 : 0.3 + (p / b) * 0.65,
        O = x(S),
        R = (0.3 + n.width * 0.35) * (1 - (p / (b + 1)) * 0.5),
        I = n.family === "Amorphia" ? 0.18 + n.elongation * 0.1 : 0.28 + n.elongation * 0.15,
        G = i === 1 ? Math.PI * 0.94 : Math.PI * 0.62,
        X = 6 + Math.round(n.complexity * 12);
      d(xh(O, R, I, X, n.phase, G));
      for (let L = 0; L < X; L++) {
        const Y = (L / X) * Dt,
          Q = Array.from({ length: 25 }, (B, k) => {
            const U = k / 24,
              V = R * (0.12 + 0.88 * Math.sin(U * G)) * (1 + 0.1 * U * U * Math.sin(Y * X + n.phase));
            return O.clone().add(
              Pt(Math.cos(Y) * V, I * Math.cos(U * G) + 0.09 * U ** 3 * Math.sin(Y * X + n.phase), Math.sin(Y) * V),
            );
          });
        (_(Q, 0.0075, 1, 0.15), L % 2 === 0 && m(Q.at(-1), Y, 0.25 + 0.4 * n.density, 0.007, 3));
      }
      for (let L = 0; L < Math.ceil(y / b); L++) {
        const Y = (L / Math.ceil(y / b)) * Dt + p;
        m(
          O.clone().add(Pt(Math.cos(Y) * R * 0.32, 0, Math.sin(Y) * R * 0.32)),
          Y,
          0.6 + n.elongation * 0.45 + s() * 0.3,
          0.013 + n.density * 0.008,
        );
      }
    }
    _(g, 0.022, 3, 0.5);
    for (let p = 0; p < w; p++)
      E(x(0.1 + (p / w) * 0.8), 0.045 + 0.045 * n.width, 0.12, n.asymmetry * Math.sin(p * 2.399) * 0.5, 2);
    if (n.family === "Amorphia")
      for (let p = -1; p <= 1; p += 2) {
        const S = xh(Pt(p * 0.22, 0, 0), 0.38 + n.width * 0.2, 0.16, 10 + i * 3, n.phase, Math.PI * 0.9);
        (S.rotateZ(p * Math.PI * 0.38), d(S, 0));
      }
  } else {
    _(g, 0.035 + n.density * 0.015, 1, 0.35, 0.13);
    const b = n.family === "Anomalia" && i === 1;
    for (let p = 0; p < w; p++) {
      const S = (p + 0.5) / w,
        O = p * (i === 1 ? 2.399963 : i === 2 ? Math.PI : 0.45) + n.phase,
        R = i === 1 ? 0.16 + n.width * 0.16 : i === 2 ? 0.2 : 0.02,
        I = b
          ? Pt(Math.cos(O) * (0.25 + S * 0.45), Math.sin(O) * (0.25 + S * 0.45), Math.sin(S * Dt) * 0.16)
          : x(S).add(Pt(Math.cos(O) * R, 0, Math.sin(O) * R)),
        G = (0.07 + n.width * 0.085) * (0.55 + 0.45 * Math.sin(S * Math.PI)),
        X = Math.max(0.12, (1.9 * n.elongation) / w) * 1.05;
      if (
        (E(I, G, X, Math.sin(O) * n.asymmetry * 0.7, p % 3 === 0 ? 2 : 0),
        (R > 0.05 || b) && _([x(S), I], 0.012, 1, 0.2),
        n.family === "Anomalia" || p % 2 === 0)
      )
        for (const L of [-1, 1]) {
          const Y = I.clone().add(Pt(L * G * 0.7, 0, 0)),
            Q = Y.clone().add(Pt(L * (0.18 + n.density * 0.28), 0.12 * Math.cos(O), Math.sin(O) * 0.15));
          (_(
            [
              Y,
              Y.clone()
                .lerp(Q, 0.5)
                .add(Pt(0, 0.08, 0)),
              Q,
            ],
            0.013,
            1,
            0.85,
            0.18,
          ),
            m(Q, O, 0.15 + n.complexity * 0.2, 0.006, 3));
        }
    }
    for (let p = 0; p < y; p++) {
      const S = (p / y) * Dt;
      m(x(0), S, 0.35 + s() * 0.6, 0.01, 3);
    }
    if (n.family === "Anomalia" && i === 2) {
      const p = Array.from({ length: 80 }, (S, O) => {
        const R = O / 79,
          I = R * Dt * 3;
        return x(R).add(Pt(Math.cos(I) * 0.3, 0, Math.sin(I) * 0.3));
      });
      _(p, 0.025, 0, 0.2, 0.2);
    }
  }
  return (
    h.forEach((b, p) => {
      if (!b.length) {
        f[p].dispose();
        return;
      }
      const S = ly(b, !1);
      (b.forEach((R) => R.dispose()), S.computeBoundingSphere());
      const O = new oi(S, f[p]);
      ((S.boundingSphere.radius += 0.3), t.add(O));
    }),
    (t.userData.surfaceUniforms = r),
    (t.userData.archetype = Pf[n.family][i]),
    (t.userData.chambers = w),
    (t.userData.appendages = y),
    (t.userData.motionRate = n.motionRate ?? 0.65 + n.complexity),
    t
  );
}
const py = { Vitreous: 4, Mineralized: 8, Bioluminescent: 9, Membranous: 10, Engraved: 1 };
function my(n, e = {}) {
  return dy(n, { ...e, materialKey: e.materialKey ?? py[n.material] });
}
const gy = { class: "sensory-top" },
  _y = { class: "sensory-index" },
  vy = { class: "sensory-progress", "aria-hidden": "true" },
  xy = ["aria-pressed"],
  My = { key: 0, class: "encounter" },
  Sy = { class: "sensory-copy" },
  yy = { class: "forms", role: "group", "aria-label": "Choose an abstract form" },
  Ey = ["aria-label", "aria-pressed", "onClick"],
  by = { viewBox: "0 0 180 180", "aria-hidden": "true" },
  Ty = ["id"],
  Ay = ["stroke"],
  wy = { key: 0, class: "lattice" },
  Ry = ["transform"],
  Cy = { key: 1, class: "chambers" },
  Py = ["cx", "cy", "rx", "ry", "transform"],
  Ly = { key: 2, class: "bell" },
  Dy = ["d"],
  Iy = { key: 3, class: "network" },
  Ny = ["transform"],
  Uy = { key: 4, class: "colony" },
  Fy = ["transform"],
  Oy = ["rx", "ry"],
  By = { key: 5, class: "loops" },
  zy = ["rx", "ry", "transform", "stroke-width"],
  Hy = { class: "specimen-label" },
  Gy = { key: 1, class: "encounter" },
  ky = { class: "sensory-copy" },
  Vy = { class: "lights", role: "group", "aria-label": "Choose an atmosphere" },
  Wy = ["aria-label", "aria-pressed", "onClick"],
  Xy = { class: "specimen-label" },
  qy = { key: 2, class: "encounter tension-encounter" },
  Yy = { class: "sensory-copy" },
  $y = ["onKeydown"],
  Ky = { class: "tension-hint" },
  Zy = { key: 3, class: "encounter" },
  Jy = { class: "sensory-copy" },
  Qy = { class: "contacts", role: "group", "aria-label": "Choose a responsive surface" },
  jy = ["aria-label", "aria-pressed", "onClick"],
  eE = { class: "surface-response", "aria-hidden": "true" },
  tE = { class: "specimen-label" },
  nE = { class: "sensory-accepted", role: "status" },
  iE = { class: "sensory-actions" },
  sE = ef({
    __name: "SensoryInstinct",
    props: { choice: {} },
    emits: ["update", "back", "finish"],
    setup(n, { emit: e }) {
      const t = n,
        i = e,
        s = [
          "Radial lattice",
          "Joined chambers",
          "Bell and filaments",
          "Branching network",
          "Cellular colony",
          "Interlaced loops",
        ],
        r = [
          "The lattice closes around your attention.",
          "One chamber becomes another.",
          "The filaments reach into your wake.",
          "A network grows toward the disturbance.",
          "The colony gathers around your presence.",
          "The loops turn through one another.",
        ],
        a = ["Abyss", "Sporelight", "Ember", "Afterimage", "Pollen", "Bloom"],
        o = [
          "A cold light opens beneath you.",
          "Something luminous disperses in the dark.",
          "The ember brightens, then withdraws.",
          "A pale afterimage lingers.",
          "Small lights gather in suspension.",
          "Colour blooms at the edge of sight.",
        ],
        l = ["Glass", "Luminous tissue", "Mineral", "Rough fibres", "Membrane"],
        c = [
          "The glass bends the light around your contact.",
          "A pulse travels beyond the place you touched.",
          "The plates draw back from your contact.",
          "The fibres rise to meet the disturbance.",
          "The membrane yields, holding an impression.",
        ],
        u = ut(!1),
        f = ut(null);
      function h(B) {
        const k = B.currentTarget,
          U = k.getBoundingClientRect(),
          V = Math.max(0, Math.min(1, (B.clientX - U.left) / U.width)),
          ue = Math.max(0, Math.min(1, (B.clientY - U.top) / U.height));
        (k.style.setProperty("--px", `${V * 100}%`),
          k.style.setProperty("--py", `${ue * 100}%`),
          k.style.setProperty("--dx", `${(V - 0.5) * 20}px`),
          k.style.setProperty("--dy", `${(ue - 0.5) * 20}px`));
      }
      function d(B) {
        const k = B.currentTarget;
        for (const U of ["--px", "--py", "--dx", "--dy"]) k.style.removeProperty(U);
      }
      const _ = ut(0),
        x = ut(!1),
        g = ut(0.42),
        m = ut("");
      ls(_, async () => {
        var B;
        (await Ni(), (B = f.value) == null || B.focus());
      });
      const E = Is(() => Math.min(5, Math.floor((t.choice[1] ?? 0) * 6))),
        w = Is(() => Math.min(5, Math.floor((t.choice[4] ?? 0) * 6))),
        y = Is(() => Math.min(4, Math.floor((t.choice[2] ?? 0) * 5)));
      let C = 0,
        b = 0,
        p;
      const S = (B, k) => {
        const U = [...t.choice];
        ((U[B] = k), i("update", U));
      };
      function O(B, k, U) {
        (S(B, k), (m.value = U));
      }
      function R() {
        (X(), (m.value = ""), _.value < 3 ? _.value++ : i("finish"));
      }
      function I() {
        (X(), (m.value = ""), _.value > 0 ? _.value-- : i("back"));
      }
      function G(B) {
        if (!B.isPrimary || B.button !== 0 || x.value) return;
        ((p = B.pointerId), B.currentTarget.setPointerCapture(B.pointerId), (x.value = !0), (b = performance.now()));
        const k = () => {
          const U = performance.now() - b;
          ((g.value = Math.min(1, 0.42 + U / 3200)), (C = requestAnimationFrame(k)));
        };
        k();
      }
      function X(B) {
        (B && B.pointerId !== p) ||
          (x.value &&
            ((p = void 0),
            (x.value = !1),
            cancelAnimationFrame(C),
            Y(),
            (m.value = "The form remembers your contact.")));
      }
      function L() {
        ((g.value = Math.min(1, g.value + 0.16)), Y(), (m.value = "The form remembers your contact."));
      }
      function Y() {
        const B = [...t.choice];
        ((B[0] = Math.min(1, 0.24 + g.value * 0.74)), (B[3] = Math.min(1, 0.18 + g.value * 0.82)), i("update", B));
      }
      function Q() {
        document.hidden && X();
      }
      return (
        rc(() => document.addEventListener("visibilitychange", Q)),
        ac(() => {
          (cancelAnimationFrame(C), document.removeEventListener("visibilitychange", Q));
        }),
        (B, k) => (
          Qe(),
          et(
            "div",
            { class: In(["sensory", { "motion-paused": u.value }]) },
            [
              H("div", gy, [
                H("span", _y, "ENCOUNTER 0" + ht(_.value + 1) + " / 04", 1),
                H("div", vy, [
                  (Qe(),
                  et(
                    St,
                    null,
                    nn(4, (U) => H("i", { key: U, class: In({ active: U - 1 <= _.value }) }, null, 2)),
                    64,
                  )),
                ]),
                H(
                  "button",
                  {
                    class: "motion-toggle",
                    "aria-pressed": u.value,
                    onClick: k[0] || (k[0] = (U) => (u.value = !u.value)),
                  },
                  ht(u.value ? "Resume motion" : "Pause motion"),
                  9,
                  xy,
                ),
              ]),
              _.value === 0
                ? (Qe(),
                  et("section", My, [
                    H("div", Sy, [
                      H(
                        "h1",
                        { ref_key: "encounterHeading", ref: f, tabindex: "-1" },
                        "Where does your attention go?",
                        512,
                      ),
                      k[3] || (k[3] = H("p", null, "Don't search for meaning. Follow the attraction.", -1)),
                    ]),
                    H("div", yy, [
                      (Qe(),
                      et(
                        St,
                        null,
                        nn(6, (U) =>
                          H(
                            "button",
                            {
                              key: U,
                              class: In(["form-fragment", ["shape-" + U, { selected: E.value === U - 1 }]]),
                              "aria-label": s[U - 1],
                              "aria-pressed": E.value === U - 1,
                              onPointermove: h,
                              onPointerdown: h,
                              onPointerleave: d,
                              onClick: (V) => O(1, (U - 1) / 6, r[U - 1]),
                            },
                            [
                              (Qe(),
                              et("svg", by, [
                                H("defs", null, [
                                  H(
                                    "linearGradient",
                                    { id: `f${U}`, x1: "0", y1: "0", x2: "1", y2: "1" },
                                    [
                                      ...(k[4] ||
                                        (k[4] = [
                                          H("stop", { "stop-color": "#d8f2e6" }, null, -1),
                                          H("stop", { offset: ".5", "stop-color": "#6badaf" }, null, -1),
                                          H("stop", { offset: "1", "stop-color": "#dcb16e" }, null, -1),
                                        ])),
                                    ],
                                    8,
                                    Ty,
                                  ),
                                ]),
                                H(
                                  "g",
                                  {
                                    class: "organism",
                                    stroke: `url(#f${U})`,
                                    fill: "none",
                                    "stroke-linecap": "round",
                                    "stroke-width": "1.2",
                                  },
                                  [
                                    U === 1
                                      ? (Qe(),
                                        et("g", wy, [
                                          (Qe(),
                                          et(
                                            St,
                                            null,
                                            nn(9, (V) =>
                                              H(
                                                "ellipse",
                                                {
                                                  key: V,
                                                  cx: "90",
                                                  cy: "87",
                                                  rx: "52",
                                                  ry: "23",
                                                  transform: `rotate(${V * 20} 90 87)`,
                                                },
                                                null,
                                                8,
                                                Ry,
                                              ),
                                            ),
                                            64,
                                          )),
                                          k[5] ||
                                            (k[5] = H(
                                              "circle",
                                              { cx: "90", cy: "87", r: "12", fill: "#c7e9d530" },
                                              null,
                                              -1,
                                            )),
                                          k[6] ||
                                            (k[6] = H(
                                              "circle",
                                              { cx: "90", cy: "87", r: "62", "stroke-dasharray": "1 12" },
                                              null,
                                              -1,
                                            )),
                                        ]))
                                      : U === 2
                                        ? (Qe(),
                                          et("g", Cy, [
                                            (Qe(),
                                            et(
                                              St,
                                              null,
                                              nn(7, (V) =>
                                                H(
                                                  "ellipse",
                                                  {
                                                    key: V,
                                                    class: "chamber",
                                                    style: Mn({ "--n": V }),
                                                    cx: 52 + V * 8,
                                                    cy: 143 - V * 13,
                                                    rx: 9 + V * 3,
                                                    ry: 7 + V * 2,
                                                    transform: `rotate(-25 ${52 + V * 8} ${143 - V * 13})`,
                                                    fill: "#a4ceb210",
                                                  },
                                                  null,
                                                  12,
                                                  Py,
                                                ),
                                              ),
                                              64,
                                            )),
                                            k[7] ||
                                              (k[7] = H(
                                                "path",
                                                { d: "M48 151 Q104 115 114 33", "stroke-dasharray": "2 5" },
                                                null,
                                                -1,
                                              )),
                                          ]))
                                        : U === 3
                                          ? (Qe(),
                                            et("g", Ly, [
                                              k[8] ||
                                                (k[8] = H(
                                                  "path",
                                                  {
                                                    d: "M42 75 Q44 12 90 25 Q135 23 140 75 Q91 106 42 75Z",
                                                    fill: "#77bdc01c",
                                                  },
                                                  null,
                                                  -1,
                                                )),
                                              k[9] ||
                                                (k[9] = H(
                                                  "path",
                                                  { d: "M48 72 Q90 49 134 74 M59 74 Q61 34 89 26 Q116 43 124 78" },
                                                  null,
                                                  -1,
                                                )),
                                              (Qe(),
                                              et(
                                                St,
                                                null,
                                                nn(8, (V) =>
                                                  H(
                                                    "path",
                                                    {
                                                      key: V,
                                                      class: "filament",
                                                      style: Mn({ "--n": V }),
                                                      d: `M${47 + V * 10} 80 Q${29 + V * 13} 113 ${44 + V * 10} 133 T${36 + V * 12} 164`,
                                                    },
                                                    null,
                                                    12,
                                                    Dy,
                                                  ),
                                                ),
                                                64,
                                              )),
                                            ]))
                                          : U === 4
                                            ? (Qe(),
                                              et("g", Iy, [
                                                (Qe(),
                                                et(
                                                  St,
                                                  null,
                                                  nn(7, (V) =>
                                                    H(
                                                      "g",
                                                      { key: V, transform: `rotate(${V * 51.43} 90 90)` },
                                                      [
                                                        ...(k[10] ||
                                                          (k[10] = [
                                                            H(
                                                              "path",
                                                              {
                                                                class: "branch",
                                                                d: "M90 94 Q73 70 91 43 L86 20 M88 60 L65 39 L51 35 M90 47 L110 32 L121 16 M75 49 L73 24 M100 39 L104 17",
                                                              },
                                                              null,
                                                              -1,
                                                            ),
                                                            H(
                                                              "circle",
                                                              { cx: "86", cy: "20", r: "2", fill: "#d8f2e6" },
                                                              null,
                                                              -1,
                                                            ),
                                                          ])),
                                                      ],
                                                      8,
                                                      Ny,
                                                    ),
                                                  ),
                                                  64,
                                                )),
                                                k[11] ||
                                                  (k[11] = H("circle", { cx: "90", cy: "90", r: "8" }, null, -1)),
                                              ]))
                                            : U === 5
                                              ? (Qe(),
                                                et("g", Uy, [
                                                  (Qe(),
                                                  et(
                                                    St,
                                                    null,
                                                    nn(13, (V) =>
                                                      H(
                                                        "g",
                                                        {
                                                          key: V,
                                                          class: "cell",
                                                          style: Mn({ "--n": V }),
                                                          transform: `translate(${90 + Math.cos(V * 2.4) * Math.sqrt(V) * 14} ${90 + Math.sin(V * 2.4) * Math.sqrt(V) * 14})`,
                                                        },
                                                        [
                                                          H(
                                                            "ellipse",
                                                            { rx: 10 + (V % 4), ry: 13 + (V % 5), fill: "#a8cbaa18" },
                                                            null,
                                                            8,
                                                            Oy,
                                                          ),
                                                          k[12] ||
                                                            (k[12] = H(
                                                              "circle",
                                                              { r: "3", fill: "#d5e8bd", stroke: "none" },
                                                              null,
                                                              -1,
                                                            )),
                                                        ],
                                                        12,
                                                        Fy,
                                                      ),
                                                    ),
                                                    64,
                                                  )),
                                                ]))
                                              : (Qe(),
                                                et("g", By, [
                                                  (Qe(),
                                                  et(
                                                    St,
                                                    null,
                                                    nn(5, (V) =>
                                                      H(
                                                        "ellipse",
                                                        {
                                                          key: V,
                                                          cx: "90",
                                                          cy: "90",
                                                          rx: 19 + V * 4,
                                                          ry: 62 - V * 3,
                                                          transform: `rotate(${V * 36} 90 90)`,
                                                          "stroke-width": V % 2 ? 2 : 1,
                                                        },
                                                        null,
                                                        8,
                                                        zy,
                                                      ),
                                                    ),
                                                    64,
                                                  )),
                                                  k[13] ||
                                                    (k[13] = H(
                                                      "circle",
                                                      { cx: "90", cy: "90", r: "5", fill: "#e4c6ab" },
                                                      null,
                                                      -1,
                                                    )),
                                                ])),
                                  ],
                                  8,
                                  Ay,
                                ),
                              ])),
                              H("span", Hy, [H("small", null, "0" + ht(U), 1), Sn(ht(s[U - 1]), 1)]),
                            ],
                            42,
                            Ey,
                          ),
                        ),
                        64,
                      )),
                    ]),
                  ]))
                : _.value === 1
                  ? (Qe(),
                    et("section", Gy, [
                      H("div", ky, [
                        H(
                          "h1",
                          { ref_key: "encounterHeading", ref: f, tabindex: "-1" },
                          "What draws you into the unknown?",
                          512,
                        ),
                        k[14] || (k[14] = H("p", null, "Let light lead you. Approach a glow. See what emerges.", -1)),
                      ]),
                      H("div", Vy, [
                        (Qe(),
                        et(
                          St,
                          null,
                          nn(6, (U) =>
                            H(
                              "button",
                              {
                                key: U,
                                class: In(["light-world", "light-" + U, { selected: w.value === U - 1 }]),
                                "aria-label": a[U - 1],
                                "aria-pressed": w.value === U - 1,
                                onPointermove: h,
                                onPointerdown: h,
                                onPointerleave: d,
                                onClick: (V) => O(4, (U - 1) / 6, o[U - 1]),
                              },
                              [
                                k[15] || (k[15] = H("span", { class: "light-body", "aria-hidden": "true" }, null, -1)),
                                k[16] || (k[16] = H("span", { class: "light-ring", "aria-hidden": "true" }, null, -1)),
                                (Qe(),
                                et(
                                  St,
                                  null,
                                  nn(9, (V) =>
                                    H(
                                      "span",
                                      { key: V, class: "mote", style: Mn({ "--n": V }), "aria-hidden": "true" },
                                      null,
                                      4,
                                    ),
                                  ),
                                  64,
                                )),
                                H("span", Xy, [H("small", null, "0" + ht(U), 1), Sn(ht(a[U - 1]), 1)]),
                              ],
                              42,
                              Wy,
                            ),
                          ),
                          64,
                        )),
                      ]),
                    ]))
                  : _.value === 2
                    ? (Qe(),
                      et("section", qy, [
                        H("div", Yy, [
                          H(
                            "h1",
                            { ref_key: "encounterHeading", ref: f, tabindex: "-1" },
                            "How much tension can a form hold?",
                            512,
                          ),
                          k[17] || (k[17] = H("p", null, "Press and hold. Release when the form feels complete.", -1)),
                        ]),
                        H(
                          "button",
                          {
                            class: In(["tension-field", { holding: x.value }]),
                            style: Mn({ "--tension": g.value }),
                            "aria-label":
                              "Hold to transform the form. Press Enter or Space repeatedly as a keyboard alternative.",
                            onPointerdown: Fi(G, ["prevent"]),
                            onPointermove: h,
                            onPointerup: X,
                            onPointercancel: X,
                            onLostpointercapture: X,
                            onContextmenu: k[1] || (k[1] = Fi(() => {}, ["prevent"])),
                            onKeydown: [du(Fi(L, ["prevent"]), ["enter"]), du(Fi(L, ["prevent"]), ["space"])],
                          },
                          [
                            k[18] || (k[18] = H("span", { class: "tension-core", "aria-hidden": "true" }, null, -1)),
                            (Qe(),
                            et(
                              St,
                              null,
                              nn(9, (U) =>
                                H("span", { key: U, class: "tension-fold", style: Mn({ "--i": U }) }, null, 4),
                              ),
                              64,
                            )),
                            H("span", Ky, ht(x.value ? "BECOMING" : "TOUCH AND HOLD"), 1),
                          ],
                          46,
                          $y,
                        ),
                        H(
                          "button",
                          {
                            class: "reset-tension",
                            onClick:
                              k[2] ||
                              (k[2] = (U) => {
                                ((g.value = 0.42),
                                  i(
                                    "update",
                                    t.choice.map((V, ue) => (ue === 0 || ue === 3 ? 0.5 : V)),
                                  ),
                                  (m.value = "The form begins again."));
                              }),
                          },
                          " Begin again ",
                        ),
                      ]))
                    : (Qe(),
                      et("section", Zy, [
                        H("div", Jy, [
                          H(
                            "h1",
                            { ref_key: "encounterHeading", ref: f, tabindex: "-1" },
                            "Some things resist contact.",
                            512,
                          ),
                          k[19] || (k[19] = H("p", null, "Touch a surface. Notice what it gives back.", -1)),
                        ]),
                        H("div", Qy, [
                          (Qe(),
                          et(
                            St,
                            null,
                            nn(5, (U) =>
                              H(
                                "button",
                                {
                                  key: U,
                                  class: In(["contact", "contact-" + U, { selected: y.value === U - 1 }]),
                                  "aria-label": l[U - 1],
                                  "aria-pressed": y.value === U - 1,
                                  onPointermove: h,
                                  onPointerdown: h,
                                  onPointerleave: d,
                                  onClick: (V) => O(2, (U - 1) / 5, c[U - 1]),
                                },
                                [
                                  k[20] ||
                                    (k[20] = H("span", { class: "surface-body", "aria-hidden": "true" }, null, -1)),
                                  H("span", eE, [
                                    (Qe(),
                                    et(
                                      St,
                                      null,
                                      nn(12, (V) => H("i", { key: V, style: Mn({ "--n": V }) }, null, 4)),
                                      64,
                                    )),
                                  ]),
                                  H("span", tE, [H("small", null, "0" + ht(U), 1), Sn(ht(l[U - 1]), 1)]),
                                ],
                                42,
                                jy,
                              ),
                            ),
                            64,
                          )),
                        ]),
                      ])),
              H("p", nE, ht(m.value), 1),
              H("div", iE, [
                H("button", { class: "text-button", onClick: I }, "← Back"),
                H("button", { class: "primary", onClick: R }, [
                  Sn(ht(_.value === 3 ? "Continue to morphogenesis" : "Continue") + " ", 1),
                  k[21] || (k[21] = H("span", { "aria-hidden": "true" }, "↗", -1)),
                ]),
              ]),
            ],
            2,
          )
        )
      );
    },
  }),
  rE = (n, e) => {
    const t = n.__vccOpts || n;
    for (const [i, s] of e) t[i] = s;
    return t;
  },
  aE = rE(sE, [["__scopeId", "data-v-cb8e3eb5"]]);
function oE() {
  var f;
  const n = window.AudioContext ?? window.webkitAudioContext;
  if (!n || !((f = navigator.mediaDevices) != null && f.getUserMedia)) throw new Error("unsupported");
  const e = new n();
  let t = !1,
    i,
    s,
    r;
  const a = () => {
    t ||
      ((t = !0),
      clearTimeout(s),
      r == null || r(),
      i == null || i.getTracks().forEach((h) => h.stop()),
      e.state !== "closed" && e.close().catch(() => {}));
  };
  let o, l;
  try {
    ((o = e.resume()), (l = navigator.mediaDevices.getUserMedia({ audio: !0 })));
  } catch (h) {
    throw (a(), h);
  }
  const c = l.then((h) => {
      if (t) throw (h.getTracks().forEach((d) => d.stop()), new Error("cancelled"));
      return ((i = h), h);
    }),
    u = Promise.race([
      Promise.all([o, c]).then(async ([, h]) => {
        if (t) throw new Error("cancelled");
        if ((e.state !== "running" && (await e.resume()), t)) throw new Error("cancelled");
        if (e.state !== "running") throw new Error("interrupted");
        const d = e.createAnalyser();
        return ((d.fftSize = 512), e.createMediaStreamSource(h).connect(d), { context: e, stream: h, analyser: d });
      }),
      new Promise((h, d) => {
        ((r = () => d(new Error("cancelled"))), (s = setTimeout(() => d(new Error("timeout")), 15e3)));
      }),
    ])
      .finally(() => clearTimeout(s))
      .catch((h) => {
        throw (a(), h);
      });
  return { context: e, ready: u, dispose: a };
}
function lE(n) {
  const e = n instanceof Error ? n.name : "",
    t = n instanceof Error ? n.message : "";
  return e === "NotAllowedError" || e === "SecurityError"
    ? "Microphone access was denied. Allow microphone access in your browser's site settings, then try again, or choose a resonance below."
    : e === "NotFoundError"
      ? "No microphone was found. Connect a microphone or choose a resonance below."
      : e === "NotReadableError"
        ? "The microphone is busy or unavailable. Close other apps using it and try again, or choose a resonance below."
        : t === "timeout"
          ? "Microphone setup did not finish. Check the permission prompt and tap Enable microphone to retry, or choose a resonance below."
          : t === "unsupported"
            ? "Microphone access is unavailable here. Open this HTTPS page in Safari or Chrome, or choose a resonance below."
            : "Microphone interrupted. Tap Enable microphone to try again, or choose a resonance below.";
}
const cE = { class: "shell" },
  uE = { class: "top" },
  hE = { key: 0, class: "arrival" },
  fE = { key: 1, class: "journey" },
  dE = { class: "journey-head" },
  pE = { class: "eyebrow" },
  mE = ["aria-label"],
  gE = { class: "capture", role: "status" },
  _E = { class: "actions" },
  vE = ["data-capture-state"],
  xE = { class: "wave", "aria-hidden": "true" },
  ME = { role: "status" },
  SE = { class: "level" },
  yE = ["value"],
  EE = { class: "actions" },
  bE = ["disabled"],
  TE = { class: "action-group" },
  AE = { class: "sound-alternatives" },
  wE = { class: "choice-row" },
  RE = { class: "thought-frame" },
  CE = { class: "actions" },
  PE = ["aria-busy"],
  LE = { class: "specimen-head" },
  DE = { class: "eyebrow" },
  IE = { tabindex: "-1" },
  NE = { class: "classify" },
  UE = { class: "specimen-grid" },
  FE = { class: "view-note" },
  OE = { key: 0, class: "genesis", role: "status" },
  BE = { key: 1, class: "view-tools" },
  zE = ["aria-pressed"],
  HE = { key: 0, class: "specimen-copy" },
  GE = { class: "eyebrow" },
  kE = { class: "species-name" },
  VE = { class: "classify" },
  WE = { class: "influence" },
  XE = ["aria-expanded"],
  qE = { key: 0, class: "error", role: "alert" },
  YE = { key: 1, id: "preservation", tabindex: "-1", class: "preservation" },
  $E = { class: "exports" },
  KE = ["disabled"],
  ZE = ["disabled"],
  JE = { key: 0, class: "export-status", role: "status" },
  QE = { key: 1, class: "export-preview", tabindex: "-1", "aria-label": "Prepared artwork and save options" },
  jE = ["src"],
  eb = { class: "actions" },
  tb = ["href", "download"],
  nb = ef({
    __name: "Experience",
    setup(n) {
      const e = ut({
          gesture: [0.55, 0.5, 0.48],
          resonance: [0.45, 0.5, 0.35],
          thought: "",
          instinct: [0.5, 0.4, 0.5, 0.5, 0],
        }),
        t = ut(-1),
        i = ut(!1),
        s = ut([]),
        r = ut(""),
        a = ut([0.5, 0.4, 0.5, 0.5, 0]),
        o = ut("Microphone inactive · or choose an alternative."),
        l = ut(0),
        c = ut(!1),
        u = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        f = ut("inactive"),
        h = ut(0),
        d = ut(Array(64).fill(0)),
        _ = ut(!1),
        x = ut("Traces collected."),
        g = ut(!1),
        m = ut(0),
        E = ut(null),
        w = ut(null),
        y = ut(null),
        C = ut(!1),
        b = ut(""),
        p = ut(!1),
        S = ut(!1),
        O = ut(!1),
        R = ut(null),
        I = ut(null),
        G = ut(!1),
        X = ut(""),
        L = ut(!1),
        Y = ut(!1),
        Q = ["Gesture", "Resonance", "Thought", "Instinct"],
        B = Is(() => (y.value ? ae(y.value).name : "")),
        k = Is(() => (y.value ? ae(y.value).description : ""));
      let U,
        V,
        ue,
        xe,
        Be,
        re = 0,
        Ae,
        De,
        We = new Q_(),
        Le,
        Ye = 0,
        yt = 0,
        T,
        N,
        K = 0,
        ee = 0;
      const se = (J) => {
          let D = 2166136261;
          for (const ie of J) D = Math.imul(D ^ ie.charCodeAt(0), 16777619);
          return D >>> 0;
        },
        ae = (J) => mu(J, c.value || u);
      async function ve() {
        ((O.value = !0), await Ni());
        const J = document.getElementById("preservation");
        (J == null || J.scrollIntoView({ behavior: u ? "instant" : "smooth", block: "start" }), J == null || J.focus());
      }
      function de() {
        ((S.value = !0),
          Ni(() => {
            var J;
            return (J = R.value) == null ? void 0 : J.showModal();
          }));
      }
      function _e() {
        var J;
        ((J = R.value) == null || J.close(), (S.value = !1));
      }
      function oe(J) {
        ((a.value = J), (e.value.instinct = [...J]));
      }
      function Ie() {
        const J = w.value;
        if (!J) return;
        const D = J.getContext("2d");
        if (!D) return;
        const ie = Math.min(devicePixelRatio || 1, 2),
          me = J.getBoundingClientRect();
        ((J.width !== Math.round(me.width * ie) || J.height !== Math.round(me.height * ie)) &&
          ((J.width = Math.round(me.width * ie)), (J.height = Math.round(me.height * ie))),
          D.setTransform(ie, 0, 0, ie, 0, 0),
          D.clearRect(0, 0, me.width, me.height),
          (D.fillStyle = "#0b100f"),
          D.fillRect(0, 0, me.width, me.height),
          (D.strokeStyle = "rgba(187,205,185,.14)"),
          (D.lineWidth = 1));
        for (let Pe = 0; Pe < 6; Pe++)
          (D.beginPath(),
            D.ellipse(me.width / 2, me.height / 2, 60 + Pe * 32, 30 + Pe * 18, 0, 0, Math.PI * 2),
            D.stroke());
        for (let Pe = 1; Pe < s.value.length; Pe++) {
          const ge = s.value[Pe],
            Ue = s.value[Pe - 1],
            xt = Math.hypot(ge.x - Ue.x, ge.y - Ue.y);
          (D.beginPath(),
            D.moveTo(Ue.x * me.width, Ue.y * me.height),
            D.lineTo(ge.x * me.width, ge.y * me.height),
            (D.strokeStyle = `hsla(${155 + (Pe / s.value.length) * 90},62%,${58 + (Pe % 15)}%,${0.38 + (Pe / s.value.length) * 0.6})`),
            (D.lineWidth = 2 + Math.min(18, xt * 120)),
            (D.lineCap = "round"),
            (D.shadowBlur = 14),
            (D.shadowColor = "#58d8c4"),
            D.stroke());
        }
        ((D.shadowBlur = 0),
          s.value.forEach((Pe, ge) => {
            ge % 5 ||
              ((D.fillStyle = `rgba(208,178,116,${0.2 + (ge / s.value.length) * 0.65})`),
              D.beginPath(),
              D.arc(Pe.x * me.width, Pe.y * me.height, 1.5 + (ge % 4), 0, Math.PI * 2),
              D.fill());
          }));
      }
      function ye(J) {
        !J.isPrimary ||
          J.button !== 0 ||
          N !== void 0 ||
          ((N = J.pointerId), (i.value = !0), J.currentTarget.setPointerCapture(J.pointerId), P(J));
      }
      function Ne(J) {
        (J && J.pointerId !== N) || ((N = void 0), (i.value = !1));
      }
      function P(J) {
        if (!i.value || J.pointerId !== N || !w.value) return;
        const D = w.value.getBoundingClientRect();
        !D.width ||
          !D.height ||
          (s.value.length >= 2048 && (s.value = s.value.filter((ie, me) => me % 2 === 0 || me === 2047)),
          s.value.push({
            x: Math.max(0, Math.min(1, (J.clientX - D.left) / D.width)),
            y: Math.max(0, Math.min(1, (J.clientY - D.top) / D.height)),
            t: J.timeStamp,
          }),
          K ||
            (K = requestAnimationFrame(() => {
              ((K = 0), Ie());
            })));
      }
      function Je() {
        (Ne(), Object.assign(e.value, dg(s.value)), (t.value = 1));
      }
      async function $e() {
        if (f.value === "requesting") return;
        ze();
        const J = ++Ye;
        ((h.value = 0), (f.value = "requesting"), (o.value = "Requesting microphone permission…"));
        try {
          const D = oE();
          T = D;
          const ie = await D.ready;
          if (J !== Ye || t.value !== 1) return;
          De = ie.analyser;
          const me = () => {
            J === Ye &&
              (ze(),
              (f.value = "unavailable"),
              (o.value = "Microphone interrupted. Tap Enable microphone to reconnect, or choose a resonance below."));
          };
          ((ie.context.onstatechange = () => {
            ie.context.state !== "running" && me();
          }),
            ie.stream.getAudioTracks().forEach((Pe) => {
              ((Pe.onended = me), (Pe.onmute = me));
            }),
            (C.value = !0),
            (f.value = "listening"),
            (o.value = "Listening · make a sound to shape the specimen."));
        } catch (D) {
          if (J !== Ye) return;
          (ze(), (f.value = "unavailable"), (o.value = lE(D)));
        }
      }
      function ze() {
        (Ye++,
          T && (T.context.onstatechange = null),
          T == null || T.dispose(),
          (T = void 0),
          (De = void 0),
          (C.value = !1),
          (l.value = 0),
          (d.value = Array(64).fill(0)),
          f.value !== "unavailable" &&
            ((f.value = h.value > 12 ? "captured" : "inactive"),
            (o.value =
              h.value > 12
                ? "Sound captured · microphone stopped."
                : "Microphone inactive · choose an alternative or continue.")));
      }
      function pe(J) {
        ((e.value.resonance = J), (t.value = 2), ze());
      }
      function ot() {
        ((s.value = []), (e.value.gesture = [0.35, 0.4, 0.25]), (e.value.path = void 0), (t.value = 1));
      }
      function He() {
        ((e.value.resonance = [0.42, 0.5, 0.3]), (t.value = 2), ze());
      }
      function qe() {
        ((e.value.thought = r.value), (m.value = se(r.value)), (t.value = 3));
      }
      async function A() {
        if (_.value) return;
        const J = ++yt;
        ((b.value = ""), (O.value = !1));
        const D = pg(e.value, crypto.getRandomValues(new Uint32Array(1))[0]);
        if (
          ((y.value = D),
          (_.value = !0),
          (t.value = 5),
          (g.value = !1),
          (x.value = "A trace begins to take form."),
          await Ni(),
          J !== yt)
        )
          return;
        if (!U) {
          ((_.value = !1), (b.value = b.value || "The specimen viewer could not start. Try generating again."));
          return;
        }
        if ((W(), !p.value)) {
          _.value = !1;
          return;
        }
        if ((U.render(V, ue), await new Promise((me) => requestAnimationFrame(() => me())), J !== yt)) return;
        const ie = ["The trace gathers into light.", "A membrane learns its edge.", "An unfamiliar presence holds."];
        if (!u)
          for (let me = 0; me < ie.length; me++) {
            if ((await new Promise((Pe) => setTimeout(Pe, 520)), J !== yt)) return;
            x.value = ie[me];
          }
        ((_.value = !1), (g.value = !0), (t.value = 4));
      }
      let v = 0;
      function W() {
        if (!(!V || !y.value)) {
          ((p.value = !1), (b.value = ""));
          try {
            ((Le = y.value),
              Be &&
                (V.remove(Be),
                Be.traverse((ie) => {
                  if (ie instanceof oi) {
                    ie.geometry.dispose();
                    const me = ie.material;
                    Array.isArray(me) ? me.forEach((Pe) => Pe.dispose()) : me.dispose();
                  }
                })),
              (Be = new as()),
              V.add(Be),
              (v = 0));
            const J = Le;
            (Be.add(my(J, { materialSeed: J.materialSeed ?? J.seed ^ 2376512323 })),
              Be.traverse((ie) => {
                ie.userData.pulse && (ie.userData.baseScale = ie.scale.clone());
              }),
              (Be.userData.baseScale = new q(1, 1, 1)),
              Be.scale.copy(Be.userData.baseScale));
            const D = new Xs().setFromObject(Be).getBoundingSphere(new Qa());
            if (!Number.isFinite(D.radius) || D.radius <= 0)
              throw new Error("The generated specimen has no visible geometry.");
            (ue.position.set(
              D.center.x,
              D.center.y + 0.2,
              D.center.z +
                Math.max(2.8, D.radius * (J.family === "Tentacularia" ? 3.15 : J.family === "Mycelia" ? 3.25 : 2.95)),
            ),
              ue.lookAt(D.center),
              xe.target.copy(D.center),
              xe.update(),
              xe.saveState(),
              (Be.userData.specimen = y.value.seed),
              (p.value = !0));
          } catch (J) {
            ((b.value = `Specimen generation failed: ${J instanceof Error ? J.message : String(J)}`),
              console.error(b.value, J));
          }
        }
      }
      function fe() {
        if (((re = requestAnimationFrame(fe)), document.hidden)) return;
        const J = Math.min(We.getDelta(), 0.05);
        if (De) {
          const D = new Uint8Array(De.frequencyBinCount),
            ie = new Uint8Array(De.fftSize);
          (De.getByteFrequencyData(D), De.getByteTimeDomainData(ie));
          const me = Math.sqrt(ie.reduce((Pe, ge) => Pe + (ge - 128) ** 2, 0) / ie.length) / 128;
          ((l.value = me),
            (d.value = Array.from(D.slice(0, 64), (Pe) => Pe / 255)),
            me > 0.018
              ? (h.value++,
                (f.value = h.value > 12 ? "captured" : "listening"),
                (o.value =
                  h.value > 12
                    ? "Sound captured · your sound is shaping the specimen."
                    : "Sound detected · gathering its resonance…"),
                (e.value.resonance = [me, D[5] / 255, D[32] / 255]))
              : ((f.value = h.value > 12 ? "captured" : "listening"),
                (o.value = h.value > 12 ? "Sound captured · listening continues." : "Listening · waiting for sound.")));
        }
        U &&
          (Be &&
            !c.value &&
            !u &&
            ((v += J),
            Be.scale.copy(Be.userData.baseScale ?? new q(1, 1, 1)).multiplyScalar(1 + 0.009 * Math.sin(We.elapsedTime)),
            Be.traverse((D) => {
              (D.userData.surfaceUniforms && (D.userData.surfaceUniforms.value = v),
                D.userData.pulse &&
                  (D.userData.baseScale || (D.userData.baseScale = D.scale.clone()),
                  D.scale
                    .copy(D.userData.baseScale)
                    .multiplyScalar(1 + 0.035 * Math.sin(We.elapsedTime * 1.2 + D.userData.phase))));
            })),
          xe && (xe.autoRotate = !c.value && !u),
          xe == null || xe.update(),
          U.render(V, ue));
      }
      async function he() {
        ((t.value = 0), (s.value = []), await Ni(), Ie());
      }
      function Se() {
        (t.value === 1 ? (t.value = 0) : t.value > 1 && t.value < 4 ? t.value-- : t.value === 4 && (t.value = 3), ze());
      }
      function we() {
        (yt++,
          ne(),
          (L.value = !1),
          Ne(),
          (h.value = 0),
          (f.value = "inactive"),
          ze(),
          (s.value = []),
          (i.value = !1),
          (O.value = !1),
          (_.value = !1),
          (g.value = !1),
          (h.value = 0),
          (b.value = ""),
          Be &&
            (Be.traverse((J) => {
              if (J instanceof oi) {
                J.geometry.dispose();
                const D = J.material;
                Array.isArray(D) ? D.forEach((ie) => ie.dispose()) : D.dispose();
              }
            }),
            Be.clear()),
          (y.value = null),
          (t.value = -1),
          (e.value = {
            gesture: [0.55, 0.5, 0.48],
            resonance: [0.45, 0.5, 0.35],
            thought: "",
            instinct: [0.5, 0.4, 0.5, 0.5, 0],
          }),
          (r.value = ""),
          (a.value = [0.5, 0.4, 0.5, 0.5, 0]));
      }
      function ne() {
        (ee++, I.value && URL.revokeObjectURL(I.value.url), (I.value = null), (G.value = !1), (X.value = ""));
      }
      async function le() {
        const J = I.value;
        if (J != null && J.shareable)
          try {
            (await navigator.share({ files: [J.file], title: "Human Residue" }),
              (X.value = "Share sheet closed. You can also use Download PNG below."));
          } catch (D) {
            X.value =
              D instanceof Error && D.name === "AbortError"
                ? "Sharing cancelled. Your image is still ready to save."
                : "Sharing is unavailable. Use Download PNG or touch and hold the preview to save it.";
          }
      }
      async function Ee(J = !1) {
        var me, Pe;
        if (!U || !y.value || !g.value || G.value) return;
        ne();
        const D = ee,
          ie = `human-residue-${y.value.seed}${J ? "-archival-plate" : ""}.png`;
        ((G.value = !0), (X.value = "Preparing your image…"));
        try {
          U.render(V, ue);
          const ge = document.createElement("canvas");
          ((ge.width = 1200), (ge.height = J ? 1800 : 1200));
          const Ue = ge.getContext("2d");
          ((Ue.fillStyle = "#0b100f"), Ue.fillRect(0, 0, ge.width, ge.height));
          const xt = U.domElement,
            jt = J ? { x: 90, y: 100, w: 1020, h: 900 } : { x: 40, y: 40, w: 1120, h: 1120 },
            Ys = Math.min(jt.w / xt.width, jt.h / xt.height),
            ds = xt.width * Ys,
            Fr = xt.height * Ys;
          if ((Ue.drawImage(xt, jt.x + (jt.w - ds) / 2, jt.y + (jt.h - Fr) / 2, ds, Fr), J)) {
            const li = y.value,
              Ki = mu(li, !0);
            ((Ue.fillStyle = "#e5e2d8"),
              (Ue.font = "18px Arial"),
              Ue.fillText("HUMAN RESIDUE / ARCHIVAL PLATE", 76, 1060),
              (Ue.font = "italic 56px Georgia"),
              Ue.fillText(Ki.name, 76, 1140),
              (Ue.font = "20px Arial"),
              Ue.fillText(`${li.family} · ${li.material} · HR-${li.seed.toString(16).toUpperCase()}`, 76, 1190),
              (Ue.font = "25px Georgia"));
            let wn = 1260,
              ci = "";
            for (const ps of Ki.description.split(" ")) {
              const Ai = ci ? ci + " " + ps : ps;
              Ue.measureText(Ai).width > 1048 ? (Ue.fillText(ci, 76, wn), (wn += 38), (ci = ps)) : (ci = Ai);
            }
            (Ue.fillText(ci, 76, wn),
              (Ue.font = "19px Arial"),
              Ue.fillText("ORIGIN SEQUENCE  /  GESTURE → RESONANCE → THOUGHT → INSTINCT", 76, 1610),
              Ue.fillText("A biology of the intangible. / A specimen of speculative life.", 76, 1680));
          }
          const $s = await new Promise((li, Ki) =>
            ge.toBlob((wn) => (wn ? li(wn) : Ki(new Error("PNG creation failed"))), "image/png"),
          );
          if (D !== ee) return;
          const Ks = new File([$s], ie, { type: "image/png" });
          let An = !1;
          try {
            An = !!((me = navigator.canShare) != null && me.call(navigator, { files: [Ks] }));
          } catch {}
          if (
            ((I.value = { file: Ks, url: URL.createObjectURL($s), shareable: An }),
            (X.value =
              "Your image is ready. Use Download PNG, or touch and hold the preview to save it." +
              (An ? " Save or share opens your device's available save options." : "")),
            await Ni(),
            D !== ee)
          )
            return;
          const $i = document.querySelector(".export-download");
          ($i == null || $i.click(), (Pe = document.querySelector(".export-preview")) == null || Pe.focus());
        } catch {
          D === ee && (X.value = "The image could not be prepared. Please try again.");
        } finally {
          D === ee && (G.value = !1);
        }
      }
      async function F() {
        var D;
        if (document.fullscreenElement) {
          try {
            await document.exitFullscreen();
          } catch {
            b.value = "Fullscreen could not close. Use your browser's exit control.";
          }
          return;
        }
        if (L.value) {
          L.value = !1;
          return;
        }
        const J = (D = E.value) == null ? void 0 : D.closest(".viewer");
        if (J) {
          if (document.fullscreenEnabled && J.requestFullscreen)
            try {
              await J.requestFullscreen();
              return;
            } catch {}
          L.value = !0;
        }
      }
      function ce() {
        Y.value = !!document.fullscreenElement;
      }
      function te(J) {
        J.key === "Escape" && (L.value = !1);
      }
      function be() {
        document.hidden &&
          (Ne(),
          T &&
            (ze(),
            (o.value =
              "Microphone stopped while away. Tap Enable microphone to reconnect, or choose a resonance below.")));
      }
      function Me() {
        t.value === 0 && Ie();
      }
      function Te(J) {
        if (!U)
          try {
            ((V = new A_()),
              (V.background = new at("#0b100f")),
              (ue = new Nn(36, 1, 0.1, 100)),
              (U = new YS({
                canvas: J,
                preserveDrawingBuffer: !0,
                antialias: !0,
                alpha: !1,
                powerPreference: "low-power",
              })),
              U.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)),
              (U.outputColorSpace = mn),
              (U.toneMapping = hc),
              (U.toneMappingExposure = 0.9),
              V.add(new $_(14213592, 1515548, 1.15)));
            const D = new qu(16115145, 2.1);
            (D.position.set(-3, 4, 5), V.add(D));
            const ie = new qu(9087395, 1.15);
            (ie.position.set(3, -1, -4),
              V.add(ie),
              (xe = new KS(ue, J)),
              (xe.enableDamping = !0),
              (xe.autoRotate = !u),
              (xe.autoRotateSpeed = 0.22),
              (Be = new as()),
              V.add(Be),
              (Ae = new ResizeObserver((me) => {
                var ge;
                const Pe = (ge = me[0]) == null ? void 0 : ge.contentRect;
                !Pe ||
                  !U ||
                  (U.setSize(Pe.width, Pe.height, !1), (ue.aspect = Pe.width / Pe.height), ue.updateProjectionMatrix());
              })),
              Ae.observe(J),
              y.value && W());
          } catch (D) {
            ((b.value = `WebGL could not start: ${D instanceof Error ? D.message : String(D)}`),
              console.error(b.value, D));
          }
      }
      return (
        ls(
          E,
          (J) => {
            J
              ? Te(J)
              : (Ae == null || Ae.disconnect(), xe == null || xe.dispose(), U == null || U.dispose(), (U = void 0));
          },
          { flush: "post" },
        ),
        rc(() => {
          (fe(),
            document.addEventListener("visibilitychange", be),
            document.addEventListener("fullscreenchange", ce),
            window.addEventListener("keydown", te),
            window.addEventListener("resize", Me));
        }),
        ls(r, (J) => {
          m.value = se(J);
        }),
        ls(t, async (J) => {
          var D;
          (J !== 1 && ze(),
            Ne(),
            await Ni(),
            J === 0 && Ie(),
            (D = document.querySelector(".arrival h1,.prompt h1,.specimen-head h1")) == null || D.focus());
        }),
        ac(() => {
          (yt++,
            cancelAnimationFrame(re),
            cancelAnimationFrame(K),
            ne(),
            document.removeEventListener("visibilitychange", be),
            document.removeEventListener("fullscreenchange", ce),
            window.removeEventListener("keydown", te),
            window.removeEventListener("resize", Me),
            Ae == null || Ae.disconnect(),
            ze(),
            xe == null || xe.dispose(),
            U == null || U.dispose());
        }),
        (J, D) => {
          var ie, me, Pe, ge;
          return (
            Qe(),
            et("main", cE, [
              H("header", uE, [
                H("a", { class: "brand", href: "#", onClick: Fi(we, ["prevent"]) }, "HUMAN RESIDUE"),
                D[19] || (D[19] = H("span", { class: "edition" }, "A BIOLOGY OF THE INTANGIBLE", -1)),
                H("button", { class: "about-link", onClick: de }, "About"),
              ]),
              t.value === -1
                ? (Qe(),
                  et("section", hE, [
                    H("div", { class: "arrival-copy" }, [
                      D[21] ||
                        (D[21] = jc(
                          '<p class="eyebrow">00 — PROLOGUE</p><h1 tabindex="-1">HUMAN<br>RESIDUE</h1><p class="identity-subtitle">A biology of the intangible.</p><h2>Existence leaves evidence.</h2><p class="introduction"> Through gesture, resonance, language and instinct, fragments of human presence are translated into an unfamiliar form of life. </p><p class="quiet">An experiment in alternative embodiment.</p>',
                          6,
                        )),
                      H("button", { class: "primary", onClick: he }, [
                        ...(D[20] ||
                          (D[20] = [Sn("Leave a trace ", -1), H("span", { "aria-hidden": "true" }, "↗", -1)])),
                      ]),
                      D[22] ||
                        (D[22] = H(
                          "p",
                          { class: "privacy" },
                          "Inputs are processed on this device, without recording or transmission.",
                          -1,
                        )),
                    ]),
                    D[23] ||
                      (D[23] = H(
                        "div",
                        { class: "hero-art", "aria-hidden": "true" },
                        [
                          H("div", { class: "halo" }),
                          H("div", { class: "hero-orb" }, [H("span"), H("i"), H("b")]),
                          H("small", null, "FIG. 00 · ANATOMY BEFORE APPEARANCE"),
                        ],
                        -1,
                      )),
                  ]))
                : t.value < 4
                  ? (Qe(),
                    et("section", fE, [
                      H("div", dE, [
                        H("span", pE, "0" + ht(t.value + 1) + " — " + ht(Q[t.value]), 1),
                        H(
                          "div",
                          { class: "progress", "aria-label": `Chapter ${t.value + 1} of 4 human traces`, role: "img" },
                          [
                            (Qe(),
                            et(
                              St,
                              null,
                              nn(Q, (Ue, xt) => H("i", { key: xt, class: In({ on: xt <= t.value }) }, null, 2)),
                              64,
                            )),
                          ],
                          8,
                          mE,
                        ),
                        H(
                          "button",
                          { class: "quiet-button", onClick: D[0] || (D[0] = (Ue) => (t.value === 0 ? we() : Se())) },
                          "← Back",
                        ),
                      ]),
                      t.value === 0
                        ? (Qe(),
                          et(
                            St,
                            { key: 0 },
                            [
                              D[25] ||
                                (D[25] = H(
                                  "div",
                                  { class: "prompt" },
                                  [
                                    H("h1", { tabindex: "-1" }, "The anatomy of movement."),
                                    H("p", { class: "concept" }, "Every movement inscribes a trace."),
                                    H(
                                      "p",
                                      { class: "instruction", id: "gesture-instruction" },
                                      " Draw freely within the field. The rhythm, direction and curvature of your movements will influence the anatomy of the resulting specimen. ",
                                    ),
                                  ],
                                  -1,
                                )),
                              H(
                                "canvas",
                                {
                                  ref_key: "surface",
                                  ref: w,
                                  class: "gesture",
                                  onPointerdown: Fi(ye, ["prevent"]),
                                  onPointermove: P,
                                  onPointerup: Ne,
                                  onPointercancel: Ne,
                                  onLostpointercapture: Ne,
                                  onContextmenu: D[1] || (D[1] = Fi(() => {}, ["prevent"])),
                                  "aria-label":
                                    "Drawing field: use mouse or touch; skip gesture to continue without drawing",
                                  "aria-describedby": "gesture-instruction",
                                },
                                null,
                                544,
                              ),
                              H(
                                "p",
                                gE,
                                ht(
                                  s.value.length
                                    ? "Movement captured · " + s.value.length + " points"
                                    : "Drawing field ready",
                                ),
                                1,
                              ),
                              H("div", _E, [
                                H(
                                  "button",
                                  {
                                    class: "text-button",
                                    onClick:
                                      D[2] ||
                                      (D[2] = (Ue) => {
                                        ((s.value = []), Ie());
                                      }),
                                  },
                                  " Clear traces ",
                                ),
                                H("div", { class: "action-group" }, [
                                  H("button", { class: "text-button", onClick: ot }, "Skip gesture"),
                                  H("button", { class: "primary", onClick: Je }, [
                                    ...(D[24] ||
                                      (D[24] = [Sn("Continue ", -1), H("span", { "aria-hidden": "true" }, "→", -1)])),
                                  ]),
                                ]),
                              ]),
                            ],
                            64,
                          ))
                        : t.value === 1
                          ? (Qe(),
                            et(
                              St,
                              { key: 1 },
                              [
                                D[29] ||
                                  (D[29] = H(
                                    "div",
                                    { class: "prompt" },
                                    [
                                      H("h1", { tabindex: "-1" }, "The invisible frequency."),
                                      H("p", { class: "concept" }, "Presence extends beyond the visible."),
                                      H(
                                        "p",
                                        { class: "instruction" },
                                        "Speak, hum, whisper or let the sounds around you become part of the work.",
                                      ),
                                    ],
                                    -1,
                                  )),
                                H(
                                  "div",
                                  { class: "resonance", "data-capture-state": f.value },
                                  [
                                    H("div", xE, [
                                      (Qe(),
                                      et(
                                        St,
                                        null,
                                        nn(42, (Ue) =>
                                          H(
                                            "i",
                                            {
                                              key: Ue,
                                              style: Mn({ height: `${C.value ? 4 + (d.value[Ue] || 0) * 88 : 4}%` }),
                                            },
                                            null,
                                            4,
                                          ),
                                        ),
                                        64,
                                      )),
                                    ]),
                                    H("p", ME, ht(o.value), 1),
                                    H("div", SE, [
                                      D[26] || (D[26] = H("label", { for: "audio-level" }, "Live input", -1)),
                                      H(
                                        "meter",
                                        { id: "audio-level", min: "0", max: "1", value: Math.min(1, l.value) },
                                        null,
                                        8,
                                        yE,
                                      ),
                                      H("span", null, ht(C.value ? Math.round(l.value * 100) + "%" : "—"), 1),
                                    ]),
                                  ],
                                  8,
                                  vE,
                                ),
                                H("div", EE, [
                                  H(
                                    "button",
                                    {
                                      class: "text-button",
                                      disabled: f.value === "requesting",
                                      onClick: D[3] || (D[3] = (Ue) => (C.value ? ze() : $e())),
                                    },
                                    ht(
                                      C.value
                                        ? "Stop microphone"
                                        : f.value === "requesting"
                                          ? "Requesting permission…"
                                          : "Enable microphone",
                                    ),
                                    9,
                                    bE,
                                  ),
                                  H("div", TE, [
                                    H("button", { class: "text-button", onClick: He }, "Skip sound"),
                                    H(
                                      "button",
                                      {
                                        class: "primary",
                                        onClick:
                                          D[4] ||
                                          (D[4] = (Ue) => {
                                            ((t.value = 2), ze());
                                          }),
                                      },
                                      [
                                        ...(D[27] ||
                                          (D[27] = [
                                            Sn(" Continue ", -1),
                                            H("span", { "aria-hidden": "true" }, "→", -1),
                                          ])),
                                      ],
                                    ),
                                  ]),
                                ]),
                                H("fieldset", AE, [
                                  D[28] ||
                                    (D[28] = H("legend", null, "Or choose a resonance without a microphone", -1)),
                                  H("div", wE, [
                                    H("button", { onClick: D[5] || (D[5] = (Ue) => pe([0.25, 0.2, 0.15])) }, "Soft"),
                                    H(
                                      "button",
                                      { onClick: D[6] || (D[6] = (Ue) => pe([0.55, 0.55, 0.35])) },
                                      "Pulsing",
                                    ),
                                    H("button", { onClick: D[7] || (D[7] = (Ue) => pe([0.85, 0.8, 0.7])) }, "Dense"),
                                  ]),
                                ]),
                                D[30] ||
                                  (D[30] = H(
                                    "p",
                                    { class: "privacy" },
                                    " Microphone optional. Live signals are analysed locally; no audio is recorded or transmitted. ",
                                    -1,
                                  )),
                              ],
                              64,
                            ))
                          : t.value === 2
                            ? (Qe(),
                              et(
                                St,
                                { key: 2 },
                                [
                                  D[32] ||
                                    (D[32] = H(
                                      "div",
                                      { class: "prompt" },
                                      [
                                        H("h1", { tabindex: "-1" }, "The architecture of language."),
                                        H("p", { class: "concept" }, "Give form to something immaterial."),
                                        H(
                                          "p",
                                          { class: "instruction" },
                                          " Leave a word, a thought or a fragment of memory. Its structural patterns will become part of the specimen. ",
                                        ),
                                      ],
                                      -1,
                                    )),
                                  H("div", RE, [
                                    Ap(
                                      H(
                                        "textarea",
                                        {
                                          "onUpdate:modelValue": D[8] || (D[8] = (Ue) => (r.value = Ue)),
                                          maxlength: "500",
                                          placeholder: "A word, a thought, a fragment…",
                                          "aria-label": "Optional word, thought or memory",
                                          "aria-describedby": "thought-privacy",
                                        },
                                        null,
                                        512,
                                      ),
                                      [[eg, r.value]],
                                    ),
                                    H("span", null, ht(r.value.length) + " / 500", 1),
                                    H(
                                      "div",
                                      {
                                        "aria-hidden": "true",
                                        class: "thought-orbit",
                                        style: Mn({
                                          transform: `rotate(${m.value % 360}deg) scale(${1 + Math.min(r.value.length, 100) / 400})`,
                                          borderRadius: `${25 + (m.value % 35)}% ${65 - (m.value % 35)}% 50% 50%`,
                                        }),
                                      },
                                      null,
                                      4,
                                    ),
                                  ]),
                                  H("div", CE, [
                                    H(
                                      "button",
                                      {
                                        class: "text-button",
                                        onClick:
                                          D[9] ||
                                          (D[9] = (Ue) => {
                                            ((r.value = ""), qe());
                                          }),
                                      },
                                      " Skip thought",
                                    ),
                                    H("button", { class: "primary", onClick: qe }, [
                                      ...(D[31] ||
                                        (D[31] = [Sn("Continue ", -1), H("span", { "aria-hidden": "true" }, "→", -1)])),
                                    ]),
                                  ]),
                                  D[33] ||
                                    (D[33] = H(
                                      "p",
                                      { class: "privacy", id: "thought-privacy" },
                                      " Text structure informs the anatomy. Your words are not included in the exported artwork. ",
                                      -1,
                                    )),
                                ],
                                64,
                              ))
                            : t.value === 3
                              ? (Qe(),
                                Ef(aE, { key: 3, choice: a.value, onUpdate: oe, onBack: Se, onFinish: A }, null, 8, [
                                  "choice",
                                ]))
                              : vn("", !0),
                    ]))
                  : (Qe(),
                    et(
                      "section",
                      { key: 2, class: "specimen", "aria-busy": _.value },
                      [
                        H("div", LE, [
                          H("div", null, [
                            H("p", DE, ht(t.value === 5 ? "05 — MORPHOGENESIS" : "06 — MANIFESTATION"), 1),
                            H("h1", IE, ht(t.value === 5 ? "Becoming." : "An alternative embodiment."), 1),
                            H(
                              "p",
                              NE,
                              ht(
                                t.value === 5
                                  ? "The familiar dissolves. Another form emerges."
                                  : "A specimen of speculative life.",
                              ),
                              1,
                            ),
                          ]),
                          _.value
                            ? vn("", !0)
                            : (Qe(), et("button", { key: 0, class: "quiet-button", onClick: we }, "Start again ↗")),
                        ]),
                        H("div", UE, [
                          H(
                            "div",
                            { class: In(["viewer", { "viewer-expanded": L.value }]) },
                            [
                              H(
                                "canvas",
                                {
                                  ref_key: "canvas",
                                  ref: E,
                                  "aria-label": "Three dimensional specimen; drag to rotate or use the view buttons",
                                },
                                null,
                                512,
                              ),
                              H(
                                "span",
                                FE,
                                ht(g.value ? "DRAG TO ROTATE · PINCH OR SCROLL TO ZOOM" : "RESOLVING ANATOMY"),
                                1,
                              ),
                              g.value
                                ? vn("", !0)
                                : (Qe(),
                                  et("div", OE, [
                                    D[34] ||
                                      (D[34] = H(
                                        "div",
                                        { class: "genesis-prism", "aria-hidden": "true" },
                                        [H("i"), H("i"), H("i"), H("i")],
                                        -1,
                                      )),
                                    H("p", null, ht(b.value ? "Generation interrupted." : x.value), 1),
                                  ])),
                              g.value
                                ? (Qe(),
                                  et("div", BE, [
                                    H(
                                      "button",
                                      { onClick: D[10] || (D[10] = (Ue) => (c.value = !c.value)) },
                                      ht(c.value ? "Resume" : "Pause"),
                                      1,
                                    ),
                                    H(
                                      "button",
                                      { onClick: D[11] || (D[11] = (Ue) => (pa(Be).rotation.y += 0.3)) },
                                      "Rotate left",
                                    ),
                                    H(
                                      "button",
                                      { onClick: D[12] || (D[12] = (Ue) => (pa(Be).rotation.y -= 0.3)) },
                                      "Rotate right",
                                    ),
                                    H("button", { onClick: D[13] || (D[13] = (Ue) => pa(xe).reset()) }, "Reset view"),
                                    H(
                                      "button",
                                      { "aria-pressed": L.value || Y.value, onClick: D[14] || (D[14] = (Ue) => F()) },
                                      ht(L.value || Y.value ? "Exit fullscreen" : "Fullscreen"),
                                      9,
                                      zE,
                                    ),
                                  ]))
                                : vn("", !0),
                            ],
                            2,
                          ),
                          g.value
                            ? (Qe(),
                              et("aside", HE, [
                                H(
                                  "p",
                                  GE,
                                  "SPECIMEN HR—" +
                                    ht((ie = y.value) == null ? void 0 : ie.seed.toString(16).toUpperCase()),
                                  1,
                                ),
                                H("h2", kE, ht(B.value), 1),
                                H(
                                  "p",
                                  VE,
                                  ht((me = y.value) == null ? void 0 : me.family) +
                                    " · " +
                                    ht((Pe = y.value) == null ? void 0 : Pe.material),
                                  1,
                                ),
                                D[40] || (D[40] = H("h3", { class: "eyebrow" }, "ANATOMICAL CHARACTERISTICS", -1)),
                                H("p", null, ht(k.value), 1),
                                H("blockquote", null, ht(y.value ? ae(y.value).note : ""), 1),
                                H("div", WE, [
                                  D[35] || (D[35] = H("h3", { class: "eyebrow" }, "ORIGIN SEQUENCE", -1)),
                                  D[36] || (D[36] = H("p", null, "Gesture → resonance → thought → instinct", -1)),
                                  D[37] ||
                                    (D[37] = H(
                                      "p",
                                      null,
                                      " Gesture bends the growth path and shapes proportions and filament count. Sound levels and frequency bands shape contraction rhythms and fine branching. Word and sentence structure organize chambers and body plan. Attraction guides the lineage and light. Held tension changes proportions and density. Contact influences the surface. ",
                                      -1,
                                    )),
                                  H(
                                    "p",
                                    null,
                                    "Morphological lineage · " + ht((ge = y.value) == null ? void 0 : ge.family),
                                    1,
                                  ),
                                  D[38] ||
                                    (D[38] = H(
                                      "p",
                                      null,
                                      "Specimen notes · a procedural interpretation of human traces.",
                                      -1,
                                    )),
                                ]),
                                H(
                                  "button",
                                  { class: "primary", "aria-expanded": O.value, onClick: ve },
                                  [
                                    ...(D[39] ||
                                      (D[39] = [
                                        Sn(" Preserve this specimen ", -1),
                                        H("span", { "aria-hidden": "true" }, "↓", -1),
                                      ])),
                                  ],
                                  8,
                                  XE,
                                ),
                              ]))
                            : vn("", !0),
                        ]),
                        b.value
                          ? (Qe(),
                            et("div", qE, [
                              H("p", null, ht(b.value), 1),
                              !g.value && !_.value
                                ? (Qe(),
                                  et(
                                    "button",
                                    { key: 0, class: "text-button", onClick: D[15] || (D[15] = (Ue) => (t.value = 3)) },
                                    "Return to the encounters",
                                  ))
                                : vn("", !0),
                            ]))
                          : vn("", !0),
                        O.value && g.value
                          ? (Qe(),
                            et("section", YE, [
                              D[43] || (D[43] = H("p", { class: "eyebrow" }, "07 — PRESERVATION", -1)),
                              D[44] || (D[44] = H("h2", null, "Evidence of existence.", -1)),
                              D[45] ||
                                (D[45] = H(
                                  "p",
                                  { class: "concept" },
                                  "Preserve a fragment of the transformation.",
                                  -1,
                                )),
                              H("div", $E, [
                                H(
                                  "button",
                                  { disabled: G.value, onClick: D[16] || (D[16] = (Ue) => Ee()) },
                                  [
                                    ...(D[41] ||
                                      (D[41] = [Sn("Download creature artwork ", -1), H("span", null, "PNG", -1)])),
                                  ],
                                  8,
                                  KE,
                                ),
                                H(
                                  "button",
                                  { disabled: G.value, onClick: D[17] || (D[17] = (Ue) => Ee(!0)) },
                                  [
                                    ...(D[42] ||
                                      (D[42] = [Sn("Download archival plate ", -1), H("span", null, "PNG", -1)])),
                                  ],
                                  8,
                                  ZE,
                                ),
                              ]),
                              X.value ? (Qe(), et("p", JE, ht(X.value), 1)) : vn("", !0),
                              I.value
                                ? (Qe(),
                                  et("div", QE, [
                                    H(
                                      "img",
                                      {
                                        src: I.value.url,
                                        alt: "Your prepared Human Residue PNG. Touch and hold to save the image.",
                                      },
                                      null,
                                      8,
                                      jE,
                                    ),
                                    H("div", eb, [
                                      H(
                                        "a",
                                        {
                                          class: "export-download primary",
                                          href: I.value.url,
                                          download: I.value.file.name,
                                        },
                                        "Download PNG",
                                        8,
                                        tb,
                                      ),
                                      I.value.shareable
                                        ? (Qe(),
                                          et("button", { key: 0, class: "primary", onClick: le }, "Save or share"))
                                        : vn("", !0),
                                      H("button", { class: "text-button", onClick: ne }, "Close preview"),
                                    ]),
                                  ]))
                                : vn("", !0),
                              D[46] ||
                                (D[46] = H(
                                  "p",
                                  { class: "privacy" },
                                  "Animated export is not available in this edition.",
                                  -1,
                                )),
                            ]))
                          : vn("", !0),
                      ],
                      8,
                      PE,
                    )),
              S.value
                ? (Qe(),
                  et(
                    "dialog",
                    {
                      key: 3,
                      ref_key: "aboutDialog",
                      ref: R,
                      class: "modal",
                      "aria-labelledby": "about-title",
                      onCancel: Fi(_e, ["prevent"]),
                      onClick: D[18] || (D[18] = (Ue) => Ue.target === R.value && _e()),
                    },
                    [
                      H("article", null, [
                        H("button", { class: "close", "aria-label": "Close About", onClick: _e }, "×"),
                        D[47] ||
                          (D[47] = jc(
                            '<p class="eyebrow">CURATORIAL STATEMENT</p><h2 id="about-title">A biology of the intangible.</h2><div class="curatorial"><p> Human presence extends beyond the boundaries of the physical body. It manifests in movement, vibration, language and the instinctive decisions that precede conscious thought. </p><p> Human Residue is a participatory computational artwork that explores the possibility of giving these intangible traces a biological form. </p><p> Through four acts of interaction, fragments of human expression are translated into a synthetic genome. Procedural systems interpret this genome as anatomy, generating unfamiliar organisms that inhabit the ambiguous territory between the organic and the artificial. </p><p> Each specimen is neither a portrait nor a reconstruction of its participant. It is an alternative embodiment — an imagined form of life derived from the act of being. </p><p> The work asks whether identity can be abstracted from appearance, whether presence can exist independently of its original vessel, and what new forms might emerge when human expression becomes the material of an artificial biology. </p></div><p class="curatorial-closing"> Nothing is photographed.<br>Nothing is recorded.<br>Everything is transformed. </p><div class="privacy-note"><h3>Privacy / local processing</h3><p> Microphone access is optional. Live audio signals, movement, text and visual selections are processed locally in your browser without recording or transmission. Inputs remain in page memory until you start again or close the page. Only an artwork or archival plate you choose to download is saved to your device. The work does not access a camera. </p></div>',
                            5,
                          )),
                        H("button", { class: "text-button", onClick: _e }, "Close About"),
                      ]),
                    ],
                    544,
                  ))
                : vn("", !0),
              D[48] ||
                (D[48] = H(
                  "footer",
                  { class: "footer" },
                  [H("span", null, "HUMAN RESIDUE"), H("span", null, "PARTICIPATORY COMPUTATIONAL ARTWORK")],
                  -1,
                )),
            ])
          );
        }
      );
    },
  });
ag(nb).mount("#app");
