//#region \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, a) => (a = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule ? t(a, "default", {
	value: n,
	enumerable: !0
}) : a, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator;
	function m(e) {
		return typeof e != "object" || !e ? null : (e = p && e[p] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function E(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function D(e, t) {
		return E(e.type, t, e.props);
	}
	function O(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function ee(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var k = /\/+/g;
	function A(e, t) {
		return typeof e == "object" && e && e.key != null ? ee("" + e.key) : t.toString(36);
	}
	function j(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function M(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, M(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + A(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(k, "$&/") + "/"), M(o, r, i, "", function(e) {
			return e;
		})) : o != null && (O(o) && (o = D(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(k, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + A(a, u), c += M(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + A(a, u++), c += M(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return M(j(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function N(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return M(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function P(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var F = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, I = {
		map: N,
		forEach: function(e, t, n) {
			N(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return N(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return N(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!O(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = I, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return E(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return E(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = O, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: P
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = w.T, n = {};
		w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, F);
		} catch (e) {
			F(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.2.7";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) if (n(c) !== null) m = !0, S || (S = !0, O());
		else {
			var t = n(l);
			t !== null && A(x, t.startTime - e);
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && A(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var ee = new MessageChannel(), k = ee.port2;
		ee.port1.onmessage = D, O = function() {
			k.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function A(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, A(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), f = /* @__PURE__ */ o(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ o(((e) => {
	var t = u();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal");
	function o(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var s = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function c(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return o(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = s.T, n = i.p;
		try {
			if (s.T = null, i.p = 2, e) return e();
		} finally {
			s.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") if (typeof t == "object" && t) {
			if (t.as == null || t.as === "script") {
				var n = c(t.as, t.crossOrigin);
				i.d.M(e, {
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0
				});
			}
		} else t ?? i.d.M(e);
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") if (t) {
			var n = c(t.as, t.crossOrigin);
			i.d.m(e, {
				as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0
			});
		} else i.d.m(e);
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return s.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return s.H.useHostTransitionStatus();
	}, e.version = "19.2.7";
})), m = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = f(), n = u(), r = m();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function d(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = p(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var h = Object.assign, g = Symbol.for("react.element"), _ = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), C = Symbol.for("react.context"), w = Symbol.for("react.forward_ref"), T = Symbol.for("react.suspense"), E = Symbol.for("react.suspense_list"), D = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), ee = Symbol.for("react.activity"), k = Symbol.for("react.memo_cache_sentinel"), A = Symbol.iterator;
	function j(e) {
		return typeof e != "object" || !e ? null : (e = A && e[A] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var M = Symbol.for("react.client.reference");
	function N(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === M ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case y: return "Fragment";
			case x: return "Profiler";
			case b: return "StrictMode";
			case T: return "Suspense";
			case E: return "SuspenseList";
			case ee: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case v: return "Portal";
			case C: return e.displayName || "Context";
			case S: return (e._context.displayName || "Context") + ".Consumer";
			case w:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case D: return t = e.displayName || null, t === null ? N(e.type) || "Memo" : t;
			case O:
				t = e._payload, e = e._init;
				try {
					return N(e(t));
				} catch {}
		}
		return null;
	}
	var P = Array.isArray, F = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, L = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, R = [], z = -1;
	function B(e) {
		return { current: e };
	}
	function V(e) {
		0 > z || (e.current = R[z], R[z] = null, z--);
	}
	function H(e, t) {
		z++, R[z] = e.current, e.current = t;
	}
	var te = B(null), ne = B(null), re = B(null), ie = B(null);
	function ae(e, t) {
		switch (H(re, t), H(ne, e), H(te, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Vd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Vd(t), e = Hd(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		V(te), H(te, e);
	}
	function oe() {
		V(te), V(ne), V(re);
	}
	function se(e) {
		e.memoizedState !== null && H(ie, e);
		var t = te.current, n = Hd(t, e.type);
		t !== n && (H(ne, e), H(te, n));
	}
	function ce(e) {
		ne.current === e && (V(te), V(ne)), ie.current === e && (V(ie), Qf._currentValue = L);
	}
	var le, ue;
	function de(e) {
		if (le === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			le = t && t[1] || "", ue = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + le + e + ue;
	}
	var fe = !1;
	function pe(e, t) {
		if (!e || fe) return "";
		fe = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			fe = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? de(n) : "";
	}
	function me(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return de(e.type);
			case 16: return de("Lazy");
			case 13: return e.child !== t && t !== null ? de("Suspense Fallback") : de("Suspense");
			case 19: return de("SuspenseList");
			case 0:
			case 15: return pe(e.type, !1);
			case 11: return pe(e.type.render, !1);
			case 1: return pe(e.type, !0);
			case 31: return de("Activity");
			default: return "";
		}
	}
	function he(e) {
		try {
			var t = "", n = null;
			do
				t += me(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var ge = Object.prototype.hasOwnProperty, _e = t.unstable_scheduleCallback, ve = t.unstable_cancelCallback, ye = t.unstable_shouldYield, be = t.unstable_requestPaint, xe = t.unstable_now, Se = t.unstable_getCurrentPriorityLevel, Ce = t.unstable_ImmediatePriority, we = t.unstable_UserBlockingPriority, Te = t.unstable_NormalPriority, U = t.unstable_LowPriority, Ee = t.unstable_IdlePriority, De = t.log, Oe = t.unstable_setDisableYieldValue, ke = null, Ae = null;
	function je(e) {
		if (typeof De == "function" && Oe(e), Ae && typeof Ae.setStrictMode == "function") try {
			Ae.setStrictMode(ke, e);
		} catch {}
	}
	var W = Math.clz32 ? Math.clz32 : Pe, Me = Math.log, Ne = Math.LN2;
	function Pe(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Me(e) / Ne | 0) | 0;
	}
	var Fe = 256, Ie = 262144, Le = 4194304;
	function Re(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function ze(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Re(n))) : i = Re(o) : i = Re(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Re(n))) : i = Re(o)) : i = Re(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function Be(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function Ve(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function He() {
		var e = Le;
		return Le <<= 1, !(Le & 62914560) && (Le = 4194304), e;
	}
	function Ue(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function We(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Ge(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - W(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Ke(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Ke(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - W(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function qe(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - W(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Je(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : Ye(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function Ye(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function Xe(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function Ze() {
		var e = I.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
	}
	function Qe(e, t) {
		var n = I.p;
		try {
			return I.p = e, t();
		} finally {
			I.p = n;
		}
	}
	var $e = Math.random().toString(36).slice(2), et = "__reactFiber$" + $e, tt = "__reactProps$" + $e, nt = "__reactContainer$" + $e, rt = "__reactEvents$" + $e, it = "__reactListeners$" + $e, at = "__reactHandles$" + $e, ot = "__reactResources$" + $e, st = "__reactMarker$" + $e;
	function G(e) {
		delete e[et], delete e[tt], delete e[rt], delete e[it], delete e[at];
	}
	function K(e) {
		var t = e[et];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[nt] || n[et]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = df(e); e !== null;) {
					if (n = e[et]) return n;
					e = df(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function ct(e) {
		if (e = e[et] || e[nt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function lt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function ut(e) {
		var t = e[ot];
		return t ||= e[ot] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function dt(e) {
		e[st] = !0;
	}
	var ft = /* @__PURE__ */ new Set(), pt = {};
	function mt(e, t) {
		ht(e, t), ht(e + "Capture", t);
	}
	function ht(e, t) {
		for (pt[e] = t, e = 0; e < t.length; e++) ft.add(t[e]);
	}
	var gt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), _t = {}, vt = {};
	function yt(e) {
		return ge.call(vt, e) ? !0 : ge.call(_t, e) ? !1 : gt.test(e) ? vt[e] = !0 : (_t[e] = !0, !1);
	}
	function bt(e, t, n) {
		if (yt(t)) if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
					e.removeAttribute(t);
					return;
				case "boolean":
					var r = t.toLowerCase().slice(0, 5);
					if (r !== "data-" && r !== "aria-") {
						e.removeAttribute(t);
						return;
					}
			}
			e.setAttribute(t, "" + n);
		}
	}
	function xt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function St(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function Ct(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function wt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Tt(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function Et(e) {
		if (!e._valueTracker) {
			var t = wt(e) ? "checked" : "value";
			e._valueTracker = Tt(e, t, "" + e[t]);
		}
	}
	function Dt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = wt(e) ? e.checked ? "true" : "false" : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
	}
	function Ot(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var kt = /[\n"\\]/g;
	function At(e) {
		return e.replace(kt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function jt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ct(t)) : e.value !== "" + Ct(t) && (e.value = "" + Ct(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Nt(e, o, Ct(n)) : Nt(e, o, Ct(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Ct(s) : e.removeAttribute("name");
	}
	function Mt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Et(e);
				return;
			}
			n = n == null ? "" : "" + Ct(n), t = t == null ? n : "" + Ct(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Et(e);
	}
	function Nt(e, t, n) {
		t === "number" && Ot(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Pt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Ct(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Ft(e, t, n) {
		if (t != null && (t = "" + Ct(t), t !== e.value && (e.value = t), n == null)) {
			e.defaultValue !== t && (e.defaultValue = t);
			return;
		}
		e.defaultValue = n == null ? "" : "" + Ct(n);
	}
	function It(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (P(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Ct(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Et(e);
	}
	function Lt(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Rt = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function zt(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Rt.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Bt(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && zt(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && zt(e, o, t[o]);
	}
	function Vt(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var Ht = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), Ut = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function Wt(e) {
		return Ut.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function Gt() {}
	var Kt = null;
	function qt(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Jt = null, Yt = null;
	function Xt(e) {
		var t = ct(e);
		if (t && (e = t.stateNode)) {
			var n = e[tt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (jt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + At("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[tt] || null;
								if (!a) throw Error(i(90));
								jt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Dt(r);
					}
					break a;
				case "textarea":
					Ft(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Pt(e, !!n.multiple, t, !1);
			}
		}
	}
	var Zt = !1;
	function Qt(e, t, n) {
		if (Zt) return e(t, n);
		Zt = !0;
		try {
			return e(t);
		} finally {
			if (Zt = !1, (Jt !== null || Yt !== null) && (vu(), Jt && (t = Jt, e = Yt, Yt = Jt = null, Xt(t), e))) for (t = 0; t < e.length; t++) Xt(e[t]);
		}
	}
	function $t(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[tt] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var en = !(typeof window > "u" || window.document === void 0 || window.document.createElement === void 0), tn = !1;
	if (en) try {
		var nn = {};
		Object.defineProperty(nn, "passive", { get: function() {
			tn = !0;
		} }), window.addEventListener("test", nn, nn), window.removeEventListener("test", nn, nn);
	} catch {
		tn = !1;
	}
	var rn = null, an = null, on = null;
	function sn() {
		if (on) return on;
		var e, t = an, n = t.length, r, i = "value" in rn ? rn.value : rn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return on = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function cn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function ln() {
		return !0;
	}
	function un() {
		return !1;
	}
	function dn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? ln : un, this.isPropagationStopped = un, this;
		}
		return h(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = ln);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = ln);
			},
			persist: function() {},
			isPersistent: ln
		}), t;
	}
	var fn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, pn = dn(fn), mn = h({}, fn, {
		view: 0,
		detail: 0
	}), hn = dn(mn), gn, _n, vn, yn = h({}, mn, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: An,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== vn && (vn && e.type === "mousemove" ? (gn = e.screenX - vn.screenX, _n = e.screenY - vn.screenY) : _n = gn = 0, vn = e), gn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : _n;
		}
	}), bn = dn(yn), xn = dn(h({}, yn, { dataTransfer: 0 })), Sn = dn(h({}, mn, { relatedTarget: 0 })), Cn = dn(h({}, fn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), wn = dn(h({}, fn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Tn = dn(h({}, fn, { data: 0 })), En = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, Dn = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, On = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function kn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = On[e]) ? !!t[e] : !1;
	}
	function An() {
		return kn;
	}
	var jn = dn(h({}, mn, {
		key: function(e) {
			if (e.key) {
				var t = En[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = cn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Dn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: An,
		charCode: function(e) {
			return e.type === "keypress" ? cn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? cn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Mn = dn(h({}, yn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), Nn = dn(h({}, mn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: An
	})), Pn = dn(h({}, fn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Fn = dn(h({}, yn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), In = dn(h({}, fn, {
		newState: 0,
		oldState: 0
	})), Ln = [
		9,
		13,
		27,
		32
	], Rn = en && "CompositionEvent" in window, zn = null;
	en && "documentMode" in document && (zn = document.documentMode);
	var Bn = en && "TextEvent" in window && !zn, Vn = en && (!Rn || zn && 8 < zn && 11 >= zn), Hn = " ", Un = !1;
	function Wn(e, t) {
		switch (e) {
			case "keyup": return Ln.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function Gn(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Kn = !1;
	function qn(e, t) {
		switch (e) {
			case "compositionend": return Gn(t);
			case "keypress": return t.which === 32 ? (Un = !0, Hn) : null;
			case "textInput": return e = t.data, e === Hn && Un ? null : e;
			default: return null;
		}
	}
	function Jn(e, t) {
		if (Kn) return e === "compositionend" || !Rn && Wn(e, t) ? (e = sn(), on = an = rn = null, Kn = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Vn && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Yn = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function Xn(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Yn[e.type] : t === "textarea";
	}
	function Zn(e, t, n, r) {
		Jt ? Yt ? Yt.push(r) : Yt = [r] : Jt = r, t = Td(t, "onChange"), 0 < t.length && (n = new pn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Qn = null, $n = null;
	function er(e) {
		vd(e, 0);
	}
	function tr(e) {
		if (Dt(lt(e))) return e;
	}
	function nr(e, t) {
		if (e === "change") return t;
	}
	var rr = !1;
	if (en) {
		var ir;
		if (en) {
			var ar = "oninput" in document;
			if (!ar) {
				var or = document.createElement("div");
				or.setAttribute("oninput", "return;"), ar = typeof or.oninput == "function";
			}
			ir = ar;
		} else ir = !1;
		rr = ir && (!document.documentMode || 9 < document.documentMode);
	}
	function sr() {
		Qn && (Qn.detachEvent("onpropertychange", cr), $n = Qn = null);
	}
	function cr(e) {
		if (e.propertyName === "value" && tr($n)) {
			var t = [];
			Zn(t, $n, e, qt(e)), Qt(er, t);
		}
	}
	function lr(e, t, n) {
		e === "focusin" ? (sr(), Qn = t, $n = n, Qn.attachEvent("onpropertychange", cr)) : e === "focusout" && sr();
	}
	function ur(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return tr($n);
	}
	function dr(e, t) {
		if (e === "click") return tr(t);
	}
	function fr(e, t) {
		if (e === "input" || e === "change") return tr(t);
	}
	function pr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var mr = typeof Object.is == "function" ? Object.is : pr;
	function hr(e, t) {
		if (mr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!ge.call(t, i) || !mr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function gr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function _r(e, t) {
		var n = gr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = gr(n);
		}
	}
	function vr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? vr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function yr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Ot(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Ot(e.document);
		}
		return t;
	}
	function br(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var xr = en && "documentMode" in document && 11 >= document.documentMode, Sr = null, Cr = null, wr = null, Tr = !1;
	function Er(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Tr || Sr == null || Sr !== Ot(r) || (r = Sr, "selectionStart" in r && br(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), wr && hr(wr, r) || (wr = r, r = Td(Cr, "onSelect"), 0 < r.length && (t = new pn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Sr)));
	}
	function Dr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Or = {
		animationend: Dr("Animation", "AnimationEnd"),
		animationiteration: Dr("Animation", "AnimationIteration"),
		animationstart: Dr("Animation", "AnimationStart"),
		transitionrun: Dr("Transition", "TransitionRun"),
		transitionstart: Dr("Transition", "TransitionStart"),
		transitioncancel: Dr("Transition", "TransitionCancel"),
		transitionend: Dr("Transition", "TransitionEnd")
	}, kr = {}, Ar = {};
	en && (Ar = document.createElement("div").style, "AnimationEvent" in window || (delete Or.animationend.animation, delete Or.animationiteration.animation, delete Or.animationstart.animation), "TransitionEvent" in window || delete Or.transitionend.transition);
	function jr(e) {
		if (kr[e]) return kr[e];
		if (!Or[e]) return e;
		var t = Or[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Ar) return kr[e] = t[n];
		return e;
	}
	var Mr = jr("animationend"), Nr = jr("animationiteration"), Pr = jr("animationstart"), Fr = jr("transitionrun"), q = jr("transitionstart"), Ir = jr("transitioncancel"), Lr = jr("transitionend"), Rr = /* @__PURE__ */ new Map(), zr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	zr.push("scrollEnd");
	function Br(e, t) {
		Rr.set(e, t), mt(t, [e]);
	}
	var Vr = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, J = [], Hr = 0, Ur = 0;
	function Wr() {
		for (var e = Hr, t = Ur = Hr = 0; t < e;) {
			var n = J[t];
			J[t++] = null;
			var r = J[t];
			J[t++] = null;
			var i = J[t];
			J[t++] = null;
			var a = J[t];
			if (J[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Jr(n, i, a);
		}
	}
	function Gr(e, t, n, r) {
		J[Hr++] = e, J[Hr++] = t, J[Hr++] = n, J[Hr++] = r, Ur |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Kr(e, t, n, r) {
		return Gr(e, t, n, r), Yr(e);
	}
	function qr(e, t) {
		return Gr(e, null, null, t), Yr(e);
	}
	function Jr(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - W(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Yr(e) {
		if (50 < lu) throw lu = 0, uu = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Xr = {};
	function Zr(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Qr(e, t, n, r) {
		return new Zr(e, t, n, r);
	}
	function $r(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function ei(e, t) {
		var n = e.alternate;
		return n === null ? (n = Qr(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function ti(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function ni(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") $r(e) && (s = 1);
		else if (typeof e == "string") s = Uf(e, n, te.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case ee: return e = Qr(31, n, t, a), e.elementType = ee, e.lanes = o, e;
			case y: return ri(n.children, a, o, t);
			case b:
				s = 8, a |= 24;
				break;
			case x: return e = Qr(12, n, t, a | 2), e.elementType = x, e.lanes = o, e;
			case T: return e = Qr(13, n, t, a), e.elementType = T, e.lanes = o, e;
			case E: return e = Qr(19, n, t, a), e.elementType = E, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case C:
						s = 10;
						break a;
					case S:
						s = 9;
						break a;
					case w:
						s = 11;
						break a;
					case D:
						s = 14;
						break a;
					case O:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Qr(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function ri(e, t, n, r) {
		return e = Qr(7, e, r, t), e.lanes = n, e;
	}
	function ii(e, t, n) {
		return e = Qr(6, e, null, t), e.lanes = n, e;
	}
	function ai(e) {
		var t = Qr(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function oi(e, t, n) {
		return t = Qr(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var si = /* @__PURE__ */ new WeakMap();
	function ci(e, t) {
		if (typeof e == "object" && e) {
			var n = si.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: he(t)
			}, si.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: he(t)
		};
	}
	var li = [], ui = 0, di = null, fi = 0, pi = [], mi = 0, hi = null, gi = 1, _i = "";
	function vi(e, t) {
		li[ui++] = fi, li[ui++] = di, di = e, fi = t;
	}
	function yi(e, t, n) {
		pi[mi++] = gi, pi[mi++] = _i, pi[mi++] = hi, hi = e;
		var r = gi;
		e = _i;
		var i = 32 - W(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - W(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, gi = 1 << 32 - W(t) + i | n << i | r, _i = a + e;
		} else gi = 1 << a | n << i | r, _i = e;
	}
	function bi(e) {
		e.return !== null && (vi(e, 1), yi(e, 1, 0));
	}
	function xi(e) {
		for (; e === di;) di = li[--ui], li[ui] = null, fi = li[--ui], li[ui] = null;
		for (; e === hi;) hi = pi[--mi], pi[mi] = null, _i = pi[--mi], pi[mi] = null, gi = pi[--mi], pi[mi] = null;
	}
	function Si(e, t) {
		pi[mi++] = gi, pi[mi++] = _i, pi[mi++] = hi, gi = t.id, _i = t.overflow, hi = e;
	}
	var Ci = null, wi = null, Y = !1, Ti = null, Ei = !1, Di = Error(i(519));
	function Oi(e) {
		throw Pi(ci(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Di;
	}
	function ki(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[et] = e, t[tt] = r, n) {
			case "dialog":
				$("cancel", t), $("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				$("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < gd.length; n++) $(gd[n], t);
				break;
			case "source":
				$("error", t);
				break;
			case "img":
			case "image":
			case "link":
				$("error", t), $("load", t);
				break;
			case "details":
				$("toggle", t);
				break;
			case "input":
				$("invalid", t), Mt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				$("invalid", t);
				break;
			case "textarea": $("invalid", t), It(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || jd(t.textContent, n) ? (r.popover != null && ($("beforetoggle", t), $("toggle", t)), r.onScroll != null && $("scroll", t), r.onScrollEnd != null && $("scrollend", t), r.onClick != null && (t.onclick = Gt), t = !0) : t = !1, t || Oi(e, !0);
	}
	function Ai(e) {
		for (Ci = e.return; Ci;) switch (Ci.tag) {
			case 5:
			case 31:
			case 13:
				Ei = !1;
				return;
			case 27:
			case 3:
				Ei = !0;
				return;
			default: Ci = Ci.return;
		}
	}
	function ji(e) {
		if (e !== Ci) return !1;
		if (!Y) return Ai(e), Y = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Ud(e.type, e.memoizedProps)), n = !n), n && wi && Oi(e), Ai(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			wi = uf(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			wi = uf(e);
		} else t === 27 ? (t = wi, Zd(e.type) ? (e = lf, lf = null, wi = e) : wi = t) : wi = Ci ? cf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Mi() {
		wi = Ci = null, Y = !1;
	}
	function Ni() {
		var e = Ti;
		return e !== null && (Yl === null ? Yl = e : Yl.push.apply(Yl, e), Ti = null), e;
	}
	function Pi(e) {
		Ti === null ? Ti = [e] : Ti.push(e);
	}
	var Fi = B(null), Ii = null, Li = null;
	function Ri(e, t, n) {
		H(Fi, t._currentValue), t._currentValue = n;
	}
	function zi(e) {
		e._currentValue = Fi.current, V(Fi);
	}
	function Bi(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Vi(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Bi(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Bi(s, n, e), s = null;
			} else s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function Hi(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					mr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === ie.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf));
			}
			a = a.return;
		}
		e !== null && Vi(t, e, n, r), t.flags |= 262144;
	}
	function Ui(e) {
		for (e = e.firstContext; e !== null;) {
			if (!mr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Wi(e) {
		Ii = e, Li = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Gi(e) {
		return qi(Ii, e);
	}
	function Ki(e, t) {
		return Ii === null && Wi(e), qi(e, t);
	}
	function qi(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Li === null) {
			if (e === null) throw Error(i(308));
			Li = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Li = Li.next = t;
		return n;
	}
	var Ji = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Yi = t.unstable_scheduleCallback, Xi = t.unstable_NormalPriority, Zi = {
		$$typeof: C,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Qi() {
		return {
			controller: new Ji(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function $i(e) {
		e.refCount--, e.refCount === 0 && Yi(Xi, function() {
			e.controller.abort();
		});
	}
	var ea = null, ta = 0, na = 0, ra = null;
	function ia(e, t) {
		if (ea === null) {
			var n = ea = [];
			ta = 0, na = ud(), ra = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return ta++, t.then(aa, aa), t;
	}
	function aa() {
		if (--ta === 0 && ea !== null) {
			ra !== null && (ra.status = "fulfilled");
			var e = ea;
			ea = null, na = 0, ra = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function oa(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var sa = F.S;
	F.S = function(e, t) {
		Ql = xe(), typeof t == "object" && t && typeof t.then == "function" && ia(e, t), sa !== null && sa(e, t);
	};
	var ca = B(null);
	function la() {
		var e = ca.current;
		return e === null ? Fl.pooledCache : e;
	}
	function ua(e, t) {
		t === null ? H(ca, ca.current) : H(ca, t.pool);
	}
	function da() {
		var e = la();
		return e === null ? null : {
			parent: Zi._currentValue,
			pool: e
		};
	}
	var fa = Error(i(460)), pa = Error(i(474)), ma = Error(i(542)), ha = { then: function() {} };
	function ga(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function _a(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Gt, Gt), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, xa(e), e;
			default:
				if (typeof t.status == "string") t.then(Gt, Gt);
				else {
					if (e = Fl, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, xa(e), e;
				}
				throw ya = t, fa;
		}
	}
	function va(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (ya = e, fa) : e;
		}
	}
	var ya = null;
	function ba() {
		if (ya === null) throw Error(i(459));
		var e = ya;
		return ya = null, e;
	}
	function xa(e) {
		if (e === fa || e === ma) throw Error(i(483));
	}
	var Sa = null, Ca = 0;
	function wa(e) {
		var t = Ca;
		return Ca += 1, Sa === null && (Sa = []), _a(Sa, e, t);
	}
	function Ta(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Ea(e, t) {
		throw t.$$typeof === g ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Da(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = ei(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = ii(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === O && va(i) === t.type) ? (t = a(t, n.props), Ta(t, n), t.return = e, t) : (t = ni(n.type, n.key, n.props, null, e.mode, r), Ta(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = oi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = ri(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = ii("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case _: return n = ni(t.type, t.key, t.props, null, e.mode, n), Ta(n, t), n.return = e, n;
					case v: return t = oi(t, e.mode, n), t.return = e, t;
					case O: return t = va(t), f(e, t, n);
				}
				if (P(t) || j(t)) return t = ri(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, wa(t), n);
				if (t.$$typeof === C) return f(e, Ki(e, t), n);
				Ea(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case _: return n.key === i ? l(e, t, n, r) : null;
					case v: return n.key === i ? u(e, t, n, r) : null;
					case O: return n = va(n), p(e, t, n, r);
				}
				if (P(n) || j(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, wa(n), r);
				if (n.$$typeof === C) return p(e, t, Ki(e, n), r);
				Ea(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case _: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case v: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case O: return r = va(r), m(e, t, n, r, i);
				}
				if (P(r) || j(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, wa(r), i);
				if (r.$$typeof === C) return m(e, t, n, Ki(t, r), i);
				Ea(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), Y && vi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return Y && vi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), Y && vi(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), Y && vi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return Y && vi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), Y && vi(a, g), u;
		}
		function b(e, r, o, c) {
			if (typeof o == "object" && o && o.type === y && o.key === null && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case _:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === y) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === O && va(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Ta(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								} else t(e, r);
								r = r.sibling;
							}
							o.type === y ? (c = ri(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = ni(o.type, o.key, o.props, null, e.mode, c), Ta(c, o), c.return = e, e = c);
						}
						return s(e);
					case v:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
									n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
									break a;
								} else {
									n(e, r);
									break;
								}
								else t(e, r);
								r = r.sibling;
							}
							c = oi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case O: return o = va(o), b(e, r, o, c);
				}
				if (P(o)) return h(e, r, o, c);
				if (j(o)) {
					if (l = j(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return b(e, r, wa(o), c);
				if (o.$$typeof === C) return b(e, r, Ki(e, o), c);
				Ea(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = ii(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Ca = 0;
				var i = b(e, t, n, r);
				return Sa = null, i;
			} catch (t) {
				if (t === fa || t === ma) throw t;
				var a = Qr(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Oa = Da(!0), ka = Da(!1), Aa = !1;
	function ja(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function Ma(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Na(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Pa(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, Pl & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Yr(e), Jr(e, null, n), t;
		}
		return Gr(e, r, t, n), Yr(e);
	}
	function Fa(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, qe(e, n);
		}
	}
	function Ia(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
			return;
		}
		e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var La = !1;
	function Ra() {
		if (La) {
			var e = ra;
			if (e !== null) throw e;
		}
	}
	function za(e, t, n, r) {
		La = !1;
		var i = e.updateQueue;
		Aa = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Q & f) === f : (r & f) === f) {
					f !== 0 && f === na && (La = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var m = e, g = s;
						f = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (m = g.payload, typeof m == "function") {
									d = m.call(_, d, f);
									break a;
								}
								d = m;
								break a;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = g.payload, f = typeof m == "function" ? m.call(_, d, f) : m, f == null) break a;
								d = h({}, d, f);
								break a;
							case 2: Aa = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Ul |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Ba(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Va(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Ba(n[e], t);
	}
	var Ha = B(null), Ua = B(0);
	function Wa(e, t) {
		e = Vl, H(Ua, e), H(Ha, t), Vl = e | t.baseLanes;
	}
	function Ga() {
		H(Ua, Vl), H(Ha, Ha.current);
	}
	function Ka() {
		Vl = Ua.current, V(Ha), V(Ua);
	}
	var qa = B(null), Ja = null;
	function Ya(e) {
		var t = e.alternate;
		H(eo, eo.current & 1), H(qa, e), Ja === null && (t === null || Ha.current !== null || t.memoizedState !== null) && (Ja = e);
	}
	function Xa(e) {
		H(eo, eo.current), H(qa, e), Ja === null && (Ja = e);
	}
	function Za(e) {
		e.tag === 22 ? (H(eo, eo.current), H(qa, e), Ja === null && (Ja = e)) : Qa(e);
	}
	function Qa() {
		H(eo, eo.current), H(qa, qa.current);
	}
	function $a(e) {
		V(qa), Ja === e && (Ja = null), V(eo);
	}
	var eo = B(0);
	function to(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || af(n) || of(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var no = 0, X = null, ro = null, io = null, ao = !1, oo = !1, so = !1, co = 0, lo = 0, uo = null, fo = 0;
	function po() {
		throw Error(i(321));
	}
	function mo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!mr(e[n], t[n])) return !1;
		return !0;
	}
	function ho(e, t, n, r, i, a) {
		return no = a, X = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, F.H = e === null || e.memoizedState === null ? Ms : Ns, so = !1, a = n(r, i), so = !1, oo && (a = _o(t, n, r, i)), go(e), a;
	}
	function go(e) {
		F.H = js;
		var t = ro !== null && ro.next !== null;
		if (no = 0, io = ro = X = null, ao = !1, lo = 0, uo = null, t) throw Error(i(300));
		e === null || Xs || (e = e.dependencies, e !== null && Ui(e) && (Xs = !0));
	}
	function _o(e, t, n, r) {
		X = e;
		var a = 0;
		do {
			if (oo && (uo = null), lo = 0, oo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, io = ro = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			F.H = Ps, o = t(n, r);
		} while (oo);
		return o;
	}
	function vo() {
		var e = F.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? To(t) : t, e = e.useState()[0], (ro === null ? null : ro.memoizedState) !== e && (X.flags |= 1024), t;
	}
	function yo() {
		var e = co !== 0;
		return co = 0, e;
	}
	function bo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function xo(e) {
		if (ao) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			ao = !1;
		}
		no = 0, io = ro = X = null, oo = !1, lo = co = 0, uo = null;
	}
	function So() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return io === null ? X.memoizedState = io = e : io = io.next = e, io;
	}
	function Co() {
		if (ro === null) {
			var e = X.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = ro.next;
		var t = io === null ? X.memoizedState : io.next;
		if (t !== null) io = t, ro = e;
		else {
			if (e === null) throw X.alternate === null ? Error(i(467)) : Error(i(310));
			ro = e, e = {
				memoizedState: ro.memoizedState,
				baseState: ro.baseState,
				baseQueue: ro.baseQueue,
				queue: ro.queue,
				next: null
			}, io === null ? X.memoizedState = io = e : io = io.next = e;
		}
		return io;
	}
	function wo() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function To(e) {
		var t = lo;
		return lo += 1, uo === null && (uo = []), e = _a(uo, e, t), t = X, (io === null ? t.memoizedState : io.next) === null && (t = t.alternate, F.H = t === null || t.memoizedState === null ? Ms : Ns), e;
	}
	function Eo(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return To(e);
			if (e.$$typeof === C) return Gi(e);
		}
		throw Error(i(438, String(e)));
	}
	function Do(e) {
		var t = null, n = X.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = X.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = wo(), X.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = k;
		return t.index++, n;
	}
	function Oo(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function ko(e) {
		return Ao(Co(), ro, e);
	}
	function Ao(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (no & f) === f : (Q & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === na && (d = !0);
					else if ((no & p) === p) {
						u = u.next, p === na && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, X.lanes |= p, Ul |= p;
					f = u.action, so && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, X.lanes |= f, Ul |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !mr(o, e.memoizedState) && (Xs = !0, d && (n = ra, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function jo(e) {
		var t = Co(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			mr(o, t.memoizedState) || (Xs = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Mo(e, t, n) {
		var r = X, a = Co(), o = Y;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !mr((ro || a).memoizedState, n);
		if (s && (a.memoizedState = n, Xs = !0), a = a.queue, rs(Fo.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || io !== null && io.memoizedState.tag & 1) {
			if (r.flags |= 2048, Qo(9, { destroy: void 0 }, Po.bind(null, r, a, n, t), null), Fl === null) throw Error(i(349));
			o || no & 127 || No(r, t, n);
		}
		return n;
	}
	function No(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = X.updateQueue, t === null ? (t = wo(), X.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Po(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Io(t) && Lo(e);
	}
	function Fo(e, t, n) {
		return n(function() {
			Io(t) && Lo(e);
		});
	}
	function Io(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !mr(e, n);
		} catch {
			return !0;
		}
	}
	function Lo(e) {
		var t = qr(e, 2);
		t !== null && pu(t, e, 2);
	}
	function Ro(e) {
		var t = So();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), so) {
				je(!0);
				try {
					n();
				} finally {
					je(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Oo,
			lastRenderedState: e
		}, t;
	}
	function zo(e, t, n, r) {
		return e.baseState = n, Ao(e, ro, typeof r == "function" ? r : Oo);
	}
	function Bo(e, t, n, r, a) {
		if (Os(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			F.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Vo(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Vo(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = F.T, o = {};
			F.T = o;
			try {
				var s = n(i, r), c = F.S;
				c !== null && c(o, s), Ho(e, t, s);
			} catch (n) {
				Wo(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), F.T = a;
			}
		} else try {
			a = n(i, r), Ho(e, t, a);
		} catch (n) {
			Wo(e, t, n);
		}
	}
	function Ho(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Uo(e, t, n);
		}, function(n) {
			return Wo(e, t, n);
		}) : Uo(e, t, n);
	}
	function Uo(e, t, n) {
		t.status = "fulfilled", t.value = n, Go(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Vo(e, n)));
	}
	function Wo(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Go(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Go(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Ko(e, t) {
		return t;
	}
	function qo(e, t) {
		if (Y) {
			var n = Fl.formState;
			if (n !== null) {
				a: {
					var r = X;
					if (Y) {
						if (wi) {
							b: {
								for (var i = wi, a = Ei; i.nodeType !== 8;) {
									if (!a) {
										i = null;
										break b;
									}
									if (i = cf(i.nextSibling), i === null) {
										i = null;
										break b;
									}
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								wi = cf(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Oi(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = So(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Ko,
			lastRenderedState: t
		}, n.queue = r, n = Ts.bind(null, X, r), r.dispatch = n, r = Ro(!1), a = Ds.bind(null, X, !1, r.queue), r = So(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Bo.bind(null, X, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Jo(e) {
		return Yo(Co(), ro, e);
	}
	function Yo(e, t, n) {
		if (t = Ao(e, t, Ko)[0], e = ko(Oo)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = To(t);
		} catch (e) {
			throw e === fa ? ma : e;
		}
		else r = t;
		t = Co();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (X.flags |= 2048, Qo(9, { destroy: void 0 }, Xo.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Xo(e, t) {
		e.action = t;
	}
	function Zo(e) {
		var t = Co(), n = ro;
		if (n !== null) return Yo(t, n, e);
		Co(), t = t.memoizedState, n = Co();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Qo(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = X.updateQueue, t === null && (t = wo(), X.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function $o() {
		return Co().memoizedState;
	}
	function es(e, t, n, r) {
		var i = So();
		X.flags |= e, i.memoizedState = Qo(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function ts(e, t, n, r) {
		var i = Co();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		ro !== null && r !== null && mo(r, ro.memoizedState.deps) ? i.memoizedState = Qo(t, a, n, r) : (X.flags |= e, i.memoizedState = Qo(1 | t, a, n, r));
	}
	function ns(e, t) {
		es(8390656, 8, e, t);
	}
	function rs(e, t) {
		ts(2048, 8, e, t);
	}
	function is(e) {
		X.flags |= 4;
		var t = X.updateQueue;
		if (t === null) t = wo(), X.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function as(e) {
		var t = Co().memoizedState;
		return is({
			ref: t,
			nextImpl: e
		}), function() {
			if (Pl & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function os(e, t) {
		return ts(4, 2, e, t);
	}
	function ss(e, t) {
		return ts(4, 4, e, t);
	}
	function cs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function ls(e, t, n) {
		n = n == null ? null : n.concat([e]), ts(4, 4, cs.bind(null, t, e), n);
	}
	function us() {}
	function ds(e, t) {
		var n = Co();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && mo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function fs(e, t) {
		var n = Co();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && mo(t, r[1])) return r[0];
		if (r = e(), so) {
			je(!0);
			try {
				e();
			} finally {
				je(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function ps(e, t, n) {
		return n === void 0 || no & 1073741824 && !(Q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = fu(), X.lanes |= e, Ul |= e, n);
	}
	function ms(e, t, n, r) {
		return mr(n, t) ? n : Ha.current === null ? !(no & 42) || no & 1073741824 && !(Q & 261930) ? (Xs = !0, e.memoizedState = n) : (e = fu(), X.lanes |= e, Ul |= e, t) : (e = ps(e, n, r), mr(e, t) || (Xs = !0), e);
	}
	function hs(e, t, n, r, i) {
		var a = I.p;
		I.p = a !== 0 && 8 > a ? a : 8;
		var o = F.T, s = {};
		F.T = s, Ds(e, !1, t, n);
		try {
			var c = i(), l = F.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Es(e, t, oa(c, r), du(e)) : Es(e, t, r, du(e));
		} catch (n) {
			Es(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, du());
		} finally {
			I.p = a, o !== null && s.types !== null && (o.types = s.types), F.T = o;
		}
	}
	function gs() {}
	function _s(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = vs(e).queue;
		hs(e, a, t, L, n === null ? gs : function() {
			return ys(e), n(r);
		});
	}
	function vs(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: L,
			baseState: L,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Oo,
				lastRenderedState: L
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Oo,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function ys(e) {
		var t = vs(e);
		t.next === null && (t = e.alternate.memoizedState), Es(e, t.next.queue, {}, du());
	}
	function bs() {
		return Gi(Qf);
	}
	function xs() {
		return Co().memoizedState;
	}
	function Ss() {
		return Co().memoizedState;
	}
	function Cs(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = du();
					e = Na(n);
					var r = Pa(t, e, n);
					r !== null && (pu(r, t, n), Fa(r, t, n)), t = { cache: Qi() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function ws(e, t, n) {
		var r = du();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Os(e) ? ks(t, n) : (n = Kr(e, t, n, r), n !== null && (pu(n, e, r), As(n, t, r)));
	}
	function Ts(e, t, n) {
		Es(e, t, n, du());
	}
	function Es(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Os(e)) ks(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, mr(s, o)) return Gr(e, t, i, 0), Fl === null && Wr(), !1;
			} catch {}
			if (n = Kr(e, t, i, r), n !== null) return pu(n, e, r), As(n, t, r), !0;
		}
		return !1;
	}
	function Ds(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: ud(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Os(e)) {
			if (t) throw Error(i(479));
		} else t = Kr(e, n, r, 2), t !== null && pu(t, e, 2);
	}
	function Os(e) {
		var t = e.alternate;
		return e === X || t !== null && t === X;
	}
	function ks(e, t) {
		oo = ao = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function As(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, qe(e, n);
		}
	}
	var js = {
		readContext: Gi,
		use: Eo,
		useCallback: po,
		useContext: po,
		useEffect: po,
		useImperativeHandle: po,
		useLayoutEffect: po,
		useInsertionEffect: po,
		useMemo: po,
		useReducer: po,
		useRef: po,
		useState: po,
		useDebugValue: po,
		useDeferredValue: po,
		useTransition: po,
		useSyncExternalStore: po,
		useId: po,
		useHostTransitionStatus: po,
		useFormState: po,
		useActionState: po,
		useOptimistic: po,
		useMemoCache: po,
		useCacheRefresh: po
	};
	js.useEffectEvent = po;
	var Ms = {
		readContext: Gi,
		use: Eo,
		useCallback: function(e, t) {
			return So().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Gi,
		useEffect: ns,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), es(4194308, 4, cs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return es(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			es(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = So();
			t = t === void 0 ? null : t;
			var r = e();
			if (so) {
				je(!0);
				try {
					e();
				} finally {
					je(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = So();
			if (n !== void 0) {
				var i = n(t);
				if (so) {
					je(!0);
					try {
						n(t);
					} finally {
						je(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ws.bind(null, X, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = So();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Ro(e);
			var t = e.queue, n = Ts.bind(null, X, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: us,
		useDeferredValue: function(e, t) {
			return ps(So(), e, t);
		},
		useTransition: function() {
			var e = Ro(!1);
			return e = hs.bind(null, X, e.queue, !0, !1), So().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = X, a = So();
			if (Y) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Fl === null) throw Error(i(349));
				Q & 127 || No(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, ns(Fo.bind(null, r, o, e), [e]), r.flags |= 2048, Qo(9, { destroy: void 0 }, Po.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = So(), t = Fl.identifierPrefix;
			if (Y) {
				var n = _i, r = gi;
				n = (r & ~(1 << 32 - W(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = co++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = fo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: bs,
		useFormState: qo,
		useActionState: qo,
		useOptimistic: function(e) {
			var t = So();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Ds.bind(null, X, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Do,
		useCacheRefresh: function() {
			return So().memoizedState = Cs.bind(null, X);
		},
		useEffectEvent: function(e) {
			var t = So(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (Pl & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Ns = {
		readContext: Gi,
		use: Eo,
		useCallback: ds,
		useContext: Gi,
		useEffect: rs,
		useImperativeHandle: ls,
		useInsertionEffect: os,
		useLayoutEffect: ss,
		useMemo: fs,
		useReducer: ko,
		useRef: $o,
		useState: function() {
			return ko(Oo);
		},
		useDebugValue: us,
		useDeferredValue: function(e, t) {
			return ms(Co(), ro.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ko(Oo)[0], t = Co().memoizedState;
			return [typeof e == "boolean" ? e : To(e), t];
		},
		useSyncExternalStore: Mo,
		useId: xs,
		useHostTransitionStatus: bs,
		useFormState: Jo,
		useActionState: Jo,
		useOptimistic: function(e, t) {
			return zo(Co(), ro, e, t);
		},
		useMemoCache: Do,
		useCacheRefresh: Ss
	};
	Ns.useEffectEvent = as;
	var Ps = {
		readContext: Gi,
		use: Eo,
		useCallback: ds,
		useContext: Gi,
		useEffect: rs,
		useImperativeHandle: ls,
		useInsertionEffect: os,
		useLayoutEffect: ss,
		useMemo: fs,
		useReducer: jo,
		useRef: $o,
		useState: function() {
			return jo(Oo);
		},
		useDebugValue: us,
		useDeferredValue: function(e, t) {
			var n = Co();
			return ro === null ? ps(n, e, t) : ms(n, ro.memoizedState, e, t);
		},
		useTransition: function() {
			var e = jo(Oo)[0], t = Co().memoizedState;
			return [typeof e == "boolean" ? e : To(e), t];
		},
		useSyncExternalStore: Mo,
		useId: xs,
		useHostTransitionStatus: bs,
		useFormState: Zo,
		useActionState: Zo,
		useOptimistic: function(e, t) {
			var n = Co();
			return ro === null ? (n.baseState = e, [e, n.queue.dispatch]) : zo(n, ro, e, t);
		},
		useMemoCache: Do,
		useCacheRefresh: Ss
	};
	Ps.useEffectEvent = as;
	function Fs(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : h({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Is = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = du(), i = Na(r);
			i.payload = t, n != null && (i.callback = n), t = Pa(e, i, r), t !== null && (pu(t, e, r), Fa(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = du(), i = Na(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Pa(e, i, r), t !== null && (pu(t, e, r), Fa(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = du(), r = Na(n);
			r.tag = 2, t != null && (r.callback = t), t = Pa(e, r, n), t !== null && (pu(t, e, n), Fa(t, e, n));
		}
	};
	function Ls(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !hr(n, r) || !hr(i, a) : !0;
	}
	function Rs(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Is.enqueueReplaceState(t, t.state, null);
	}
	function zs(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = h({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Bs(e) {
		Vr(e);
	}
	function Vs(e) {
		console.error(e);
	}
	function Hs(e) {
		Vr(e);
	}
	function Us(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Ws(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Gs(e, t, n) {
		return n = Na(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Us(e, t);
		}, n;
	}
	function Ks(e) {
		return e = Na(e), e.tag = 3, e;
	}
	function qs(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Ws(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Ws(t, n, r), typeof i != "function" && (tu === null ? tu = /* @__PURE__ */ new Set([this]) : tu.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Js(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && Hi(t, n, a, !0), n = qa.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return Ja === null ? Tu() : n.alternate === null && Hl === 0 && (Hl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === ha ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Wu(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === ha ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Wu(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return Wu(e, r, a), Tu(), !1;
		}
		if (Y) return t = qa.current, t === null ? (r !== Di && (t = Error(i(423), { cause: r }), Pi(ci(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = ci(r, n), a = Gs(e.stateNode, r, a), Ia(e, a), Hl !== 4 && (Hl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Di && (e = Error(i(422), { cause: r }), Pi(ci(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = ci(o, n), Jl === null ? Jl = [o] : Jl.push(o), Hl !== 4 && (Hl = 2), t === null) return !0;
		r = ci(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Gs(n.stateNode, r, e), Ia(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (tu === null || !tu.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Ks(a), qs(a, e, n, r), Ia(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Ys = Error(i(461)), Xs = !1;
	function Zs(e, t, n, r) {
		t.child = e === null ? ka(t, null, n, r) : Oa(t, e.child, n, r);
	}
	function Qs(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Wi(t), r = ho(e, t, n, o, a, i), s = yo(), e !== null && !Xs ? (bo(e, t, i), Sc(e, t, i)) : (Y && s && bi(t), t.flags |= 1, Zs(e, t, r, i), t.child);
	}
	function $s(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !$r(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, ec(e, t, a, r, i)) : (e = ni(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !Cc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? hr : n, n(o, r) && e.ref === t.ref) return Sc(e, t, i);
		}
		return t.flags |= 1, e = ei(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function ec(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (hr(a, r) && e.ref === t.ref) if (Xs = !1, t.pendingProps = r = a, Cc(e, i)) e.flags & 131072 && (Xs = !0);
			else return t.lanes = e.lanes, Sc(e, t, i);
		}
		return cc(e, t, n, r, i);
	}
	function tc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return rc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ua(t, a === null ? null : a.cachePool), a === null ? Ga() : Wa(t, a), Za(t);
			else return r = t.lanes = 536870912, rc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ua(t, null), Ga(), Qa(t)) : (ua(t, a.cachePool), Wa(t, a), Qa(t), t.memoizedState = null);
		return Zs(e, t, i, n), t.child;
	}
	function nc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function rc(e, t, n, r, i) {
		var a = la();
		return a = a === null ? null : {
			parent: Zi._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ua(t, null), Ga(), Za(t), e !== null && Hi(e, t, r, !0), t.childLanes = i, null;
	}
	function ic(e, t) {
		return t = _c({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function ac(e, t, n) {
		return Oa(t, e.child, null, n), e = ic(t, t.pendingProps), e.flags |= 2, $a(t), t.memoizedState = null, e;
	}
	function oc(e, t, n) {
		var r = t.pendingProps, a = (t.flags & 128) != 0;
		if (t.flags &= -129, e === null) {
			if (Y) {
				if (r.mode === "hidden") return e = ic(t, r), t.lanes = 536870912, nc(null, e);
				if (Xa(t), (e = wi) ? (e = rf(e, Ei), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: hi === null ? null : {
						id: gi,
						overflow: _i
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ai(e), n.return = t, t.child = n, Ci = t, wi = null)) : e = null, e === null) throw Oi(t);
				return t.lanes = 536870912, null;
			}
			return ic(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Xa(t), a) if (t.flags & 256) t.flags &= -257, t = ac(e, t, n);
			else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
			else throw Error(i(558));
			else if (Xs || Hi(e, t, n, !1), a = (n & e.childLanes) !== 0, Xs || a) {
				if (r = Fl, r !== null && (s = Je(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, qr(e, s), pu(r, e, s), Ys;
				Tu(), t = ac(e, t, n);
			} else e = o.treeContext, wi = cf(s.nextSibling), Ci = t, Y = !0, Ti = null, Ei = !1, e !== null && Si(t, e), t = ic(t, r), t.flags |= 4096;
			return t;
		}
		return e = ei(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function sc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function cc(e, t, n, r, i) {
		return Wi(t), n = ho(e, t, n, r, void 0, i), r = yo(), e !== null && !Xs ? (bo(e, t, i), Sc(e, t, i)) : (Y && r && bi(t), t.flags |= 1, Zs(e, t, n, i), t.child);
	}
	function lc(e, t, n, r, i, a) {
		return Wi(t), t.updateQueue = null, n = _o(t, r, n, i), go(e), r = yo(), e !== null && !Xs ? (bo(e, t, a), Sc(e, t, a)) : (Y && r && bi(t), t.flags |= 1, Zs(e, t, n, a), t.child);
	}
	function uc(e, t, n, r, i) {
		if (Wi(t), t.stateNode === null) {
			var a = Xr, o = n.contextType;
			typeof o == "object" && o && (a = Gi(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Is, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, ja(t), o = n.contextType, a.context = typeof o == "object" && o ? Gi(o) : Xr, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Fs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Is.enqueueReplaceState(a, a.state, null), za(t, r, a, i), Ra(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = zs(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Xr, typeof u == "object" && u && (o = Gi(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Rs(t, a, r, o), Aa = !1;
			var f = t.memoizedState;
			a.state = f, za(t, r, a, i), Ra(), l = t.memoizedState, s || f !== l || Aa ? (typeof d == "function" && (Fs(t, n, d, r), l = t.memoizedState), (c = Aa || Ls(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Ma(e, t), o = t.memoizedProps, u = zs(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Xr, typeof l == "object" && l && (c = Gi(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Rs(t, a, r, c), Aa = !1, f = t.memoizedState, a.state = f, za(t, r, a, i), Ra();
			var p = t.memoizedState;
			o !== d || f !== p || Aa || e !== null && e.dependencies !== null && Ui(e.dependencies) ? (typeof s == "function" && (Fs(t, n, s, r), p = t.memoizedState), (u = Aa || Ls(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Ui(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, sc(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Oa(t, e.child, null, i), t.child = Oa(t, null, n, i)) : Zs(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Sc(e, t, i), e;
	}
	function dc(e, t, n, r) {
		return Mi(), t.flags |= 256, Zs(e, t, n, r), t.child;
	}
	var fc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function pc(e) {
		return {
			baseLanes: e,
			cachePool: da()
		};
	}
	function mc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Kl), e;
	}
	function hc(e, t, n) {
		var r = t.pendingProps, a = !1, o = (t.flags & 128) != 0, s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (eo.current & 2) != 0), s && (a = !0, t.flags &= -129), s = (t.flags & 32) != 0, t.flags &= -33, e === null) {
			if (Y) {
				if (a ? Ya(t) : Qa(t), (e = wi) ? (e = rf(e, Ei), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: hi === null ? null : {
						id: gi,
						overflow: _i
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ai(e), n.return = t, t.child = n, Ci = t, wi = null)) : e = null, e === null) throw Oi(t);
				return of(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (Qa(t), a = t.mode, c = _c({
				mode: "hidden",
				children: c
			}, a), r = ri(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = pc(n), r.childLanes = mc(e, s, n), t.memoizedState = fc, nc(null, r)) : (Ya(t), gc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (Ya(t), t.flags &= -257, t = vc(e, t, n)) : t.memoizedState === null ? (Qa(t), c = r.fallback, a = t.mode, r = _c({
				mode: "visible",
				children: r.children
			}, a), c = ri(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Oa(t, e.child, null, n), r = t.child, r.memoizedState = pc(n), r.childLanes = mc(e, s, n), t.memoizedState = fc, t = nc(null, r)) : (Qa(t), t.child = e.child, t.flags |= 128, t = null);
			else if (Ya(t), of(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, Pi({
					value: r,
					source: null,
					stack: null
				}), t = vc(e, t, n);
			} else if (Xs || Hi(e, t, n, !1), s = (n & e.childLanes) !== 0, Xs || s) {
				if (s = Fl, s !== null && (r = Je(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, qr(e, r), pu(s, e, r), Ys;
				af(c) || Tu(), t = vc(e, t, n);
			} else af(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, wi = cf(c.nextSibling), Ci = t, Y = !0, Ti = null, Ei = !1, e !== null && Si(t, e), t = gc(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (Qa(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = ei(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = ri(c, a, n, null), c.flags |= 2) : c = ei(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, nc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = pc(n) : (a = c.cachePool, a === null ? a = da() : (l = Zi._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = mc(e, s, n), t.memoizedState = fc, nc(e.child, r)) : (Ya(t), n = e.child, e = n.sibling, n = ei(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function gc(e, t) {
		return t = _c({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function _c(e, t) {
		return e = Qr(22, e, null, t), e.lanes = 0, e;
	}
	function vc(e, t, n) {
		return Oa(t, e.child, null, n), e = gc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function yc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Bi(e.return, t, n);
	}
	function bc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function xc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = eo.current, s = (o & 2) != 0;
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, H(eo, o), Zs(e, t, r, n), r = Y ? fi : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && yc(e, n, t);
			else if (e.tag === 19) yc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && to(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), bc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && to(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				bc(t, !0, n, null, a, r);
				break;
			case "together":
				bc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Sc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Ul |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
			if (Hi(e, t, n, !1), (n & t.childLanes) === 0) return null;
		} else return null;
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = ei(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ei(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function Cc(e, t) {
		return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && Ui(e))) : !0;
	}
	function wc(e, t, n) {
		switch (t.tag) {
			case 3:
				ae(t, t.stateNode.containerInfo), Ri(t, Zi, e.memoizedState.cache), Mi();
				break;
			case 27:
			case 5:
				se(t);
				break;
			case 4:
				ae(t, t.stateNode.containerInfo);
				break;
			case 10:
				Ri(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Xa(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (Ya(t), e = Sc(e, t, n), e === null ? null : e.sibling) : hc(e, t, n) : (Ya(t), t.flags |= 128, null);
				Ya(t);
				break;
			case 19:
				var i = (e.flags & 128) != 0;
				if (r = (n & t.childLanes) !== 0, r ||= (Hi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return xc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), H(eo, eo.current), r) break;
				return null;
			case 22: return t.lanes = 0, tc(e, t, n, t.pendingProps);
			case 24: Ri(t, Zi, e.memoizedState.cache);
		}
		return Sc(e, t, n);
	}
	function Tc(e, t, n) {
		if (e !== null) if (e.memoizedProps !== t.pendingProps) Xs = !0;
		else {
			if (!Cc(e, n) && !(t.flags & 128)) return Xs = !1, wc(e, t, n);
			Xs = !!(e.flags & 131072);
		}
		else Xs = !1, Y && t.flags & 1048576 && yi(t, fi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = va(t.elementType), t.type = e, typeof e == "function") $r(e) ? (r = zs(e, r), t.tag = 1, t = uc(null, t, e, r, n)) : (t.tag = 0, t = cc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === w) {
								t.tag = 11, t = Qs(null, t, e, r, n);
								break a;
							} else if (a === D) {
								t.tag = 14, t = $s(null, t, e, r, n);
								break a;
							}
						}
						throw t = N(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return cc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = zs(r, t.pendingProps), uc(e, t, r, a, n);
			case 3:
				a: {
					if (ae(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, Ma(e, t), za(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, Ri(t, Zi, r), r !== o.cache && Vi(t, [Zi], n, !0), Ra(), r = s.element, o.isDehydrated) if (o = {
						element: r,
						isDehydrated: !1,
						cache: s.cache
					}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
						t = dc(e, t, r, n);
						break a;
					} else if (r !== a) {
						a = ci(Error(i(424)), t), Pi(a), t = dc(e, t, r, n);
						break a;
					} else {
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (wi = cf(e.firstChild), Ci = t, Y = !0, Ti = null, Ei = !0, n = ka(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					}
					else {
						if (Mi(), r === a) {
							t = Sc(e, t, n);
							break a;
						}
						Zs(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return sc(e, t), e === null ? (n = kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : Y || (n = t.type, e = t.pendingProps, r = Bd(re.current).createElement(n), r[et] = t, r[tt] = e, Pd(r, n, e), dt(r), t.stateNode = r) : t.memoizedState = kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return se(t), e === null && Y && (r = t.stateNode = ff(t.type, t.pendingProps, re.current), Ci = t, Ei = !0, a = wi, Zd(t.type) ? (lf = a, wi = cf(r.firstChild)) : wi = a), Zs(e, t, t.pendingProps.children, n), sc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && Y && ((a = r = wi) && (r = tf(r, t.type, t.pendingProps, Ei), r === null ? a = !1 : (t.stateNode = r, Ci = t, wi = cf(r.firstChild), Ei = !1, a = !0)), a || Oi(t)), se(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Ud(a, o) ? r = null : s !== null && Ud(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = ho(e, t, vo, null, null, n), Qf._currentValue = a), sc(e, t), Zs(e, t, r, n), t.child;
			case 6: return e === null && Y && ((e = n = wi) && (n = nf(n, t.pendingProps, Ei), n === null ? e = !1 : (t.stateNode = n, Ci = t, wi = null, e = !0)), e || Oi(t)), null;
			case 13: return hc(e, t, n);
			case 4: return ae(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Oa(t, null, r, n) : Zs(e, t, r, n), t.child;
			case 11: return Qs(e, t, t.type, t.pendingProps, n);
			case 7: return Zs(e, t, t.pendingProps, n), t.child;
			case 8: return Zs(e, t, t.pendingProps.children, n), t.child;
			case 12: return Zs(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, Ri(t, t.type, r.value), Zs(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, Wi(t), a = Gi(a), r = r(a), t.flags |= 1, Zs(e, t, r, n), t.child;
			case 14: return $s(e, t, t.type, t.pendingProps, n);
			case 15: return ec(e, t, t.type, t.pendingProps, n);
			case 19: return xc(e, t, n);
			case 31: return oc(e, t, n);
			case 22: return tc(e, t, n, t.pendingProps);
			case 24: return Wi(t), r = Gi(Zi), e === null ? (a = la(), a === null && (a = Fl, o = Qi(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, ja(t), Ri(t, Zi, a)) : ((e.lanes & n) !== 0 && (Ma(e, t), za(t, null, null, n), Ra()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, Ri(t, Zi, r), r !== a.cache && Vi(t, [Zi], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Ri(t, Zi, r))), Zs(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function Ec(e) {
		e.flags |= 4;
	}
	function Dc(e, t, n, r, i) {
		if ((t = (e.mode & 32) != 0) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
			else if (Su()) e.flags |= 8192;
			else throw ya = ha, pa;
		} else e.flags &= -16777217;
	}
	function Oc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Wf(t)) if (Su()) e.flags |= 8192;
		else throw ya = ha, pa;
	}
	function kc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : He(), e.lanes |= t, ql |= t);
	}
	function Ac(e, t) {
		if (!Y) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function jc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Mc(e, t, n) {
		var r = t.pendingProps;
		switch (xi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return jc(t), null;
			case 1: return jc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), zi(Zi), oe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ji(t) ? Ec(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ni())), jc(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (Ec(t), o === null ? (jc(t), Dc(t, a, null, r, n)) : (jc(t), Oc(t, o))) : o ? o === e.memoizedState ? (jc(t), t.flags &= -16777217) : (Ec(t), jc(t), Oc(t, o)) : (e = e.memoizedProps, e !== r && Ec(t), jc(t), Dc(t, a, e, r, n)), null;
			case 27:
				if (ce(t), n = re.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ec(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return jc(t), null;
					}
					e = te.current, ji(t) ? ki(t, e) : (e = ff(a, r, n), t.stateNode = e, Ec(t));
				}
				return jc(t), null;
			case 5:
				if (ce(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ec(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return jc(t), null;
					}
					if (o = te.current, ji(t)) ki(t, o);
					else {
						var s = Bd(re.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[et] = t, o[tt] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (Pd(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && Ec(t);
					}
				}
				return jc(t), Dc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Ec(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = re.current, ji(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Ci, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[et] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || jd(e.nodeValue, n)), e || Oi(t, !0);
					} else e = Bd(e).createTextNode(r), e[et] = t, t.stateNode = e;
				}
				return jc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ji(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[et] = t;
						} else Mi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						jc(t), e = !1;
					} else n = Ni(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? ($a(t), t) : ($a(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return jc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = ji(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[et] = t;
						} else Mi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						jc(t), a = !1;
					} else a = Ni(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? ($a(t), t) : ($a(t), null);
				}
				return $a(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), kc(t, t.updateQueue), jc(t), null);
			case 4: return oe(), e === null && xd(t.stateNode.containerInfo), jc(t), null;
			case 10: return zi(t.type), jc(t), null;
			case 19:
				if (V(eo), r = t.memoizedState, r === null) return jc(t), null;
				if (a = (t.flags & 128) != 0, o = r.rendering, o === null) if (a) Ac(r, !1);
				else {
					if (Hl !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
						if (o = to(e), o !== null) {
							for (t.flags |= 128, Ac(r, !1), e = o.updateQueue, t.updateQueue = e, kc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) ti(n, e), n = n.sibling;
							return H(eo, eo.current & 1 | 2), Y && vi(t, r.treeForkCount), t.child;
						}
						e = e.sibling;
					}
					r.tail !== null && xe() > $l && (t.flags |= 128, a = !0, Ac(r, !1), t.lanes = 4194304);
				}
				else {
					if (!a) if (e = to(o), e !== null) {
						if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, kc(t, e), Ac(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !Y) return jc(t), null;
					} else 2 * xe() - r.renderingStartTime > $l && n !== 536870912 && (t.flags |= 128, a = !0, Ac(r, !1), t.lanes = 4194304);
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (jc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = xe(), e.sibling = null, n = eo.current, H(eo, a ? n & 1 | 2 : n & 1), Y && vi(t, r.treeForkCount), e);
			case 22:
			case 23: return $a(t), Ka(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (jc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : jc(t), n = t.updateQueue, n !== null && kc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && V(ca), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), zi(Zi), jc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function Nc(e, t) {
		switch (xi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return zi(Zi), oe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return ce(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if ($a(t), t.alternate === null) throw Error(i(340));
					Mi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if ($a(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Mi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return V(eo), null;
			case 4: return oe(), null;
			case 10: return zi(t.type), null;
			case 22:
			case 23: return $a(t), Ka(), e !== null && V(ca), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return zi(Zi), null;
			case 25: return null;
			default: return null;
		}
	}
	function Pc(e, t) {
		switch (xi(t), t.tag) {
			case 3:
				zi(Zi), oe();
				break;
			case 26:
			case 27:
			case 5:
				ce(t);
				break;
			case 4:
				oe();
				break;
			case 31:
				t.memoizedState !== null && $a(t);
				break;
			case 13:
				$a(t);
				break;
			case 19:
				V(eo);
				break;
			case 10:
				zi(t.type);
				break;
			case 22:
			case 23:
				$a(t), Ka(), e !== null && V(ca);
				break;
			case 24: zi(Zi);
		}
	}
	function Fc(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Uu(t, t.return, e);
		}
	}
	function Ic(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Uu(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Uu(t, t.return, e);
		}
	}
	function Lc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Va(t, n);
			} catch (t) {
				Uu(e, e.return, t);
			}
		}
	}
	function Rc(e, t, n) {
		n.props = zs(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Uu(e, t, n);
		}
	}
	function zc(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Uu(e, t, n);
		}
	}
	function Bc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) if (typeof r == "function") try {
			r();
		} catch (n) {
			Uu(e, t, n);
		} finally {
			e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
		}
		else if (typeof n == "function") try {
			n(null);
		} catch (n) {
			Uu(e, t, n);
		}
		else n.current = null;
	}
	function Vc(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Uu(e, e.return, t);
		}
	}
	function Hc(e, t, n) {
		try {
			var r = e.stateNode;
			Fd(r, e.type, n, t), r[tt] = t;
		} catch (t) {
			Uu(e, e.return, t);
		}
	}
	function Uc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Zd(e.type) || e.tag === 4;
	}
	function Wc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Uc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Zd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Gc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Gt));
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Gc(e, t, n), e = e.sibling; e !== null;) Gc(e, t, n), e = e.sibling;
	}
	function Kc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (Kc(e, t, n), e = e.sibling; e !== null;) Kc(e, t, n), e = e.sibling;
	}
	function qc(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Pd(t, r, n), t[et] = e, t[tt] = n;
		} catch (t) {
			Uu(e, e.return, t);
		}
	}
	var Jc = !1, Yc = !1, Xc = !1, Zc = typeof WeakSet == "function" ? WeakSet : Set, Qc = null;
	function $c(e, t) {
		if (e = e.containerInfo, Rd = sp, e = yr(e), br(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var a = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === a && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (zd = {
			focusedElem: e,
			selectionRange: n
		}, sp = !1, Qc = t; Qc !== null;) if (t = Qc, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, Qc = e;
		else for (; Qc !== null;) {
			switch (t = Qc, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = zs(n.type, a);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							Uu(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) ef(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								ef(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(i(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, Qc = e;
				break;
			}
			Qc = t.return;
		}
	}
	function el(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				hl(e, n), r & 4 && Fc(5, n);
				break;
			case 1:
				if (hl(e, n), r & 4) if (e = n.stateNode, t === null) try {
					e.componentDidMount();
				} catch (e) {
					Uu(n, n.return, e);
				}
				else {
					var i = zs(n.type, t.memoizedProps);
					t = t.memoizedState;
					try {
						e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
					} catch (e) {
						Uu(n, n.return, e);
					}
				}
				r & 64 && Lc(n), r & 512 && zc(n, n.return);
				break;
			case 3:
				if (hl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						Va(e, t);
					} catch (e) {
						Uu(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && qc(n);
			case 26:
			case 5:
				hl(e, n), t === null && r & 4 && Vc(n), r & 512 && zc(n, n.return);
				break;
			case 12:
				hl(e, n);
				break;
			case 31:
				hl(e, n), r & 4 && ol(e, n);
				break;
			case 13:
				hl(e, n), r & 4 && sl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = qu.bind(null, n), sf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Jc, !r) {
					t = t !== null && t.memoizedState !== null || Yc, i = Jc;
					var a = Yc;
					Jc = r, (Yc = t) && !a ? _l(e, n, (n.subtreeFlags & 8772) != 0) : hl(e, n), Jc = i, Yc = a;
				}
				break;
			case 30: break;
			default: hl(e, n);
		}
	}
	function tl(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, tl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && G(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var nl = null, rl = !1;
	function il(e, t, n) {
		for (n = n.child; n !== null;) al(e, t, n), n = n.sibling;
	}
	function al(e, t, n) {
		if (Ae && typeof Ae.onCommitFiberUnmount == "function") try {
			Ae.onCommitFiberUnmount(ke, n);
		} catch {}
		switch (n.tag) {
			case 26:
				Yc || Bc(n, t), il(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				Yc || Bc(n, t);
				var r = nl, i = rl;
				Zd(n.type) && (nl = n.stateNode, rl = !1), il(e, t, n), pf(n.stateNode), nl = r, rl = i;
				break;
			case 5: Yc || Bc(n, t);
			case 6:
				if (r = nl, i = rl, nl = null, il(e, t, n), nl = r, rl = i, nl !== null) if (rl) try {
					(nl.nodeType === 9 ? nl.body : nl.nodeName === "HTML" ? nl.ownerDocument.body : nl).removeChild(n.stateNode);
				} catch (e) {
					Uu(n, t, e);
				}
				else try {
					nl.removeChild(n.stateNode);
				} catch (e) {
					Uu(n, t, e);
				}
				break;
			case 18:
				nl !== null && (rl ? (e = nl, Qd(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Np(e)) : Qd(nl, n.stateNode));
				break;
			case 4:
				r = nl, i = rl, nl = n.stateNode.containerInfo, rl = !0, il(e, t, n), nl = r, rl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Ic(2, n, t), Yc || Ic(4, n, t), il(e, t, n);
				break;
			case 1:
				Yc || (Bc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Rc(n, t, r)), il(e, t, n);
				break;
			case 21:
				il(e, t, n);
				break;
			case 22:
				Yc = (r = Yc) || n.memoizedState !== null, il(e, t, n), Yc = r;
				break;
			default: il(e, t, n);
		}
	}
	function ol(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Np(e);
			} catch (e) {
				Uu(t, t.return, e);
			}
		}
	}
	function sl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Np(e);
		} catch (e) {
			Uu(t, t.return, e);
		}
	}
	function cl(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new Zc()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Zc()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function ll(e, t) {
		var n = cl(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = Ju.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function ul(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (Zd(c.type)) {
							nl = c.stateNode, rl = !1;
							break a;
						}
						break;
					case 5:
						nl = c.stateNode, rl = !1;
						break a;
					case 3:
					case 4:
						nl = c.stateNode.containerInfo, rl = !0;
						break a;
				}
				c = c.return;
			}
			if (nl === null) throw Error(i(160));
			al(o, s, a), nl = null, rl = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) fl(t, e), t = t.sibling;
	}
	var dl = null;
	function fl(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				ul(t, e), pl(e), r & 4 && (Ic(3, e, e.return), Fc(3, e), Ic(5, e, e.return));
				break;
			case 1:
				ul(t, e), pl(e), r & 512 && (Yc || n === null || Bc(n, n.return)), r & 64 && Jc && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var a = dl;
				if (ul(t, e), pl(e), r & 512 && (Yc || n === null || Bc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) if (r === null) if (e.stateNode === null) {
						a: {
							r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
							b: switch (r) {
								case "title":
									o = a.getElementsByTagName("title")[0], (!o || o[st] || o[et] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), Pd(o, r, n), o[et] = e, dt(o), r = o;
									break a;
								case "link":
									var s = Vf("link", "href", a).get(r + (n.href || ""));
									if (s) {
										for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = a.createElement(r), Pd(o, r, n), a.head.appendChild(o);
									break;
								case "meta":
									if (s = Vf("meta", "content", a).get(r + (n.content || ""))) {
										for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = a.createElement(r), Pd(o, r, n), a.head.appendChild(o);
									break;
								default: throw Error(i(468, r));
							}
							o[et] = e, dt(o), r = o;
						}
						e.stateNode = r;
					} else Hf(a, e.type, e.stateNode);
					else e.stateNode = If(a, r, e.memoizedProps);
					else o === r ? r === null && e.stateNode !== null && Hc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Hf(a, e.type, e.stateNode) : If(a, r, e.memoizedProps));
				}
				break;
			case 27:
				ul(t, e), pl(e), r & 512 && (Yc || n === null || Bc(n, n.return)), n !== null && r & 4 && Hc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (ul(t, e), pl(e), r & 512 && (Yc || n === null || Bc(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						Lt(a, "");
					} catch (t) {
						Uu(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, Hc(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (Xc = !0);
				break;
			case 6:
				if (ul(t, e), pl(e), r & 4) {
					if (e.stateNode === null) throw Error(i(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						Uu(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Bf = null, a = dl, dl = gf(t.containerInfo), ul(t, e), dl = a, pl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Np(t.containerInfo);
				} catch (t) {
					Uu(e, e.return, t);
				}
				Xc && (Xc = !1, ml(e));
				break;
			case 4:
				r = dl, dl = gf(e.stateNode.containerInfo), ul(t, e), pl(e), dl = r;
				break;
			case 12:
				ul(t, e), pl(e);
				break;
			case 31:
				ul(t, e), pl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ll(e, r)));
				break;
			case 13:
				ul(t, e), pl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Zl = xe()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ll(e, r)));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = Jc, d = Yc;
				if (Jc = u || a, Yc = d || l, ul(t, e), Yc = d, Jc = u, pl(e), r & 8192) a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || Jc || Yc || gl(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, a) s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								Uu(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = a ? "" : l.memoizedProps;
							} catch (e) {
								Uu(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								a ? $d(m, !0) : $d(l.stateNode, !1);
							} catch (e) {
								Uu(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break a;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break a;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, ll(e, n))));
				break;
			case 19:
				ul(t, e), pl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ll(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: ul(t, e), pl(e);
		}
	}
	function pl(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Uc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						Kc(e, Wc(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (Lt(o, ""), n.flags &= -33), Kc(e, Wc(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						Gc(e, Wc(e), s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Uu(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function ml(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			ml(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function hl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) el(e, t.alternate, t), t = t.sibling;
	}
	function gl(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Ic(4, t, t.return), gl(t);
					break;
				case 1:
					Bc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Rc(t, t.return, n), gl(t);
					break;
				case 27: pf(t.stateNode);
				case 26:
				case 5:
					Bc(t, t.return), gl(t);
					break;
				case 22:
					t.memoizedState === null && gl(t);
					break;
				case 30:
					gl(t);
					break;
				default: gl(t);
			}
			e = e.sibling;
		}
	}
	function _l(e, t, n) {
		for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					_l(i, a, n), Fc(4, a);
					break;
				case 1:
					if (_l(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Uu(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Ba(c[i], s);
						} catch (e) {
							Uu(r, r.return, e);
						}
					}
					n && o & 64 && Lc(a), zc(a, a.return);
					break;
				case 27: qc(a);
				case 26:
				case 5:
					_l(i, a, n), n && r === null && o & 4 && Vc(a), zc(a, a.return);
					break;
				case 12:
					_l(i, a, n);
					break;
				case 31:
					_l(i, a, n), n && o & 4 && ol(i, a);
					break;
				case 13:
					_l(i, a, n), n && o & 4 && sl(i, a);
					break;
				case 22:
					a.memoizedState === null && _l(i, a, n), zc(a, a.return);
					break;
				case 30: break;
				default: _l(i, a, n);
			}
			t = t.sibling;
		}
	}
	function vl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && $i(n));
	}
	function yl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && $i(e));
	}
	function bl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) xl(e, t, n, r), t = t.sibling;
	}
	function xl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				bl(e, t, n, r), i & 2048 && Fc(9, t);
				break;
			case 1:
				bl(e, t, n, r);
				break;
			case 3:
				bl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && $i(e)));
				break;
			case 12:
				if (i & 2048) {
					bl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Uu(t, t.return, e);
					}
				} else bl(e, t, n, r);
				break;
			case 31:
				bl(e, t, n, r);
				break;
			case 13:
				bl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? bl(e, t, n, r) : (a._visibility |= 2, Sl(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? bl(e, t, n, r) : Cl(e, t), i & 2048 && vl(o, t);
				break;
			case 24:
				bl(e, t, n, r), i & 2048 && yl(t.alternate, t);
				break;
			default: bl(e, t, n, r);
		}
	}
	function Sl(e, t, n, r, i) {
		for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Sl(a, o, s, c, i), Fc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Sl(a, o, s, c, i)) : u._visibility & 2 ? Sl(a, o, s, c, i) : Cl(a, o), i && l & 2048 && vl(o.alternate, o);
					break;
				case 24:
					Sl(a, o, s, c, i), i && l & 2048 && yl(o.alternate, o);
					break;
				default: Sl(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Cl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Cl(n, r), i & 2048 && vl(r.alternate, r);
					break;
				case 24:
					Cl(n, r), i & 2048 && yl(r.alternate, r);
					break;
				default: Cl(n, r);
			}
			t = t.sibling;
		}
	}
	var wl = 8192;
	function Tl(e, t, n) {
		if (e.subtreeFlags & wl) for (e = e.child; e !== null;) El(e, t, n), e = e.sibling;
	}
	function El(e, t, n) {
		switch (e.tag) {
			case 26:
				Tl(e, t, n), e.flags & wl && e.memoizedState !== null && Gf(n, dl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				Tl(e, t, n);
				break;
			case 3:
			case 4:
				var r = dl;
				dl = gf(e.stateNode.containerInfo), Tl(e, t, n), dl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = wl, wl = 16777216, Tl(e, t, n), wl = r) : Tl(e, t, n));
				break;
			default: Tl(e, t, n);
		}
	}
	function Dl(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Ol(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				Qc = r, jl(r, e);
			}
			Dl(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) kl(e), e = e.sibling;
	}
	function kl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Ol(e), e.flags & 2048 && Ic(9, e, e.return);
				break;
			case 3:
				Ol(e);
				break;
			case 12:
				Ol(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Al(e)) : Ol(e);
				break;
			default: Ol(e);
		}
	}
	function Al(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				Qc = r, jl(r, e);
			}
			Dl(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Ic(8, t, t.return), Al(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Al(t));
					break;
				default: Al(t);
			}
			e = e.sibling;
		}
	}
	function jl(e, t) {
		for (; Qc !== null;) {
			var n = Qc;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Ic(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: $i(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, Qc = r;
			else a: for (n = e; Qc !== null;) {
				r = Qc;
				var i = r.sibling, a = r.return;
				if (tl(r), r === n) {
					Qc = null;
					break a;
				}
				if (i !== null) {
					i.return = a, Qc = i;
					break a;
				}
				Qc = a;
			}
		}
	}
	var Ml = {
		getCacheForType: function(e) {
			var t = Gi(Zi), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Gi(Zi).controller.signal;
		}
	}, Nl = typeof WeakMap == "function" ? WeakMap : Map, Pl = 0, Fl = null, Z = null, Q = 0, Il = 0, Ll = null, Rl = !1, zl = !1, Bl = !1, Vl = 0, Hl = 0, Ul = 0, Wl = 0, Gl = 0, Kl = 0, ql = 0, Jl = null, Yl = null, Xl = !1, Zl = 0, Ql = 0, $l = Infinity, eu = null, tu = null, nu = 0, ru = null, iu = null, au = 0, ou = 0, su = null, cu = null, lu = 0, uu = null;
	function du() {
		return Pl & 2 && Q !== 0 ? Q & -Q : F.T === null ? Ze() : ud();
	}
	function fu() {
		if (Kl === 0) if (!(Q & 536870912) || Y) {
			var e = Ie;
			Ie <<= 1, !(Ie & 3932160) && (Ie = 262144), Kl = e;
		} else Kl = 536870912;
		return e = qa.current, e !== null && (e.flags |= 32), Kl;
	}
	function pu(e, t, n) {
		(e === Fl && (Il === 2 || Il === 9) || e.cancelPendingCommit !== null) && (bu(e, 0), _u(e, Q, Kl, !1)), We(e, n), (!(Pl & 2) || e !== Fl) && (e === Fl && (!(Pl & 2) && (Wl |= n), Hl === 4 && _u(e, Q, Kl, !1)), nd(e));
	}
	function mu(e, t, n) {
		if (Pl & 6) throw Error(i(327));
		var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || Be(e, t), a = r ? Ou(e, t) : Eu(e, t, !0), o = r;
		do {
			if (a === 0) {
				zl && !r && _u(e, t, 0, !1);
				break;
			} else {
				if (n = e.current.alternate, o && !gu(n)) {
					a = Eu(e, t, !1), o = !1;
					continue;
				}
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = Jl;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (bu(c, s).flags |= 256), s = Eu(c, s, !1), s !== 2) {
								if (Bl && !l) {
									c.errorRecoveryDisabledLanes |= o, Wl |= o, a = 4;
									break a;
								}
								o = Yl, Yl = a, o !== null && (Yl === null ? Yl = o : Yl.push.apply(Yl, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					bu(e, 0), _u(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							_u(r, t, Kl, !Rl);
							break a;
						case 2:
							Yl = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = Zl + 300 - xe(), 10 < a)) {
						if (_u(r, t, Kl, !Rl), ze(r, 0, !0) !== 0) break a;
						au = t, r.timeoutHandle = Kd(hu.bind(null, r, n, Yl, eu, Xl, t, Kl, Wl, ql, Rl, o, "Throttled", -0, 0), a);
						break a;
					}
					hu(r, n, Yl, eu, Xl, t, Kl, Wl, ql, Rl, o, null, -0, 0);
				}
			}
			break;
		} while (1);
		nd(e);
	}
	function hu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: Gt
			}, El(t, a, d);
			var m = (a & 62914560) === a ? Zl - xe() : (a & 4194048) === a ? Ql - xe() : 0;
			if (m = qf(d, m), m !== null) {
				au = a, e.cancelPendingCommit = m(Fu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), _u(e, a, o, !l);
				return;
			}
		}
		Fu(e, t, a, n, r, i, o, s, c);
	}
	function gu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!mr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function _u(e, t, n, r) {
		t &= ~Gl, t &= ~Wl, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - W(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Ke(e, n, t);
	}
	function vu() {
		return Pl & 6 ? !0 : (rd(0, !1), !1);
	}
	function yu() {
		if (Z !== null) {
			if (Il === 0) var e = Z.return;
			else e = Z, Li = Ii = null, xo(e), Sa = null, Ca = 0, e = Z;
			for (; e !== null;) Pc(e.alternate, e), e = e.return;
			Z = null;
		}
	}
	function bu(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, qd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), au = 0, yu(), Fl = e, Z = n = ei(e.current, null), Q = t, Il = 0, Ll = null, Rl = !1, zl = Be(e, t), Bl = !1, ql = Kl = Gl = Wl = Ul = Hl = 0, Yl = Jl = null, Xl = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - W(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Vl = t, Wr(), n;
	}
	function xu(e, t) {
		X = null, F.H = js, t === fa || t === ma ? (t = ba(), Il = 3) : t === pa ? (t = ba(), Il = 4) : Il = t === Ys ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Ll = t, Z === null && (Hl = 1, Us(e, ci(t, e.current)));
	}
	function Su() {
		var e = qa.current;
		return e === null ? !0 : (Q & 4194048) === Q ? Ja === null : (Q & 62914560) === Q || Q & 536870912 ? e === Ja : !1;
	}
	function Cu() {
		var e = F.H;
		return F.H = js, e === null ? js : e;
	}
	function wu() {
		var e = F.A;
		return F.A = Ml, e;
	}
	function Tu() {
		Hl = 4, Rl || (Q & 4194048) !== Q && qa.current !== null || (zl = !0), !(Ul & 134217727) && !(Wl & 134217727) || Fl === null || _u(Fl, Q, Kl, !1);
	}
	function Eu(e, t, n) {
		var r = Pl;
		Pl |= 2;
		var i = Cu(), a = wu();
		(Fl !== e || Q !== t) && (eu = null, bu(e, t)), t = !1;
		var o = Hl;
		a: do
			try {
				if (Il !== 0 && Z !== null) {
					var s = Z, c = Ll;
					switch (Il) {
						case 8:
							yu(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							qa.current === null && (t = !0);
							var l = Il;
							if (Il = 0, Ll = null, Mu(e, s, c, l), n && zl) {
								o = 0;
								break a;
							}
							break;
						default: l = Il, Il = 0, Ll = null, Mu(e, s, c, l);
					}
				}
				Du(), o = Hl;
				break;
			} catch (t) {
				xu(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Li = Ii = null, Pl = r, F.H = i, F.A = a, Z === null && (Fl = null, Q = 0, Wr()), o;
	}
	function Du() {
		for (; Z !== null;) Au(Z);
	}
	function Ou(e, t) {
		var n = Pl;
		Pl |= 2;
		var r = Cu(), a = wu();
		Fl !== e || Q !== t ? (eu = null, $l = xe() + 500, bu(e, t)) : zl = Be(e, t);
		a: do
			try {
				if (Il !== 0 && Z !== null) {
					t = Z;
					var o = Ll;
					b: switch (Il) {
						case 1:
							Il = 0, Ll = null, Mu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (ga(o)) {
								Il = 0, Ll = null, ju(t);
								break;
							}
							t = function() {
								Il !== 2 && Il !== 9 || Fl !== e || (Il = 7), nd(e);
							}, o.then(t, t);
							break a;
						case 3:
							Il = 7;
							break a;
						case 4:
							Il = 5;
							break a;
						case 7:
							ga(o) ? (Il = 0, Ll = null, ju(t)) : (Il = 0, Ll = null, Mu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Z.tag) {
								case 26: s = Z.memoizedState;
								case 5:
								case 27:
									var c = Z;
									if (s ? Wf(s) : c.stateNode.complete) {
										Il = 0, Ll = null;
										var l = c.sibling;
										if (l !== null) Z = l;
										else {
											var u = c.return;
											u === null ? Z = null : (Z = u, Nu(u));
										}
										break b;
									}
							}
							Il = 0, Ll = null, Mu(e, t, o, 5);
							break;
						case 6:
							Il = 0, Ll = null, Mu(e, t, o, 6);
							break;
						case 8:
							yu(), Hl = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				ku();
				break;
			} catch (t) {
				xu(e, t);
			}
		while (1);
		return Li = Ii = null, F.H = r, F.A = a, Pl = n, Z === null ? (Fl = null, Q = 0, Wr(), Hl) : 0;
	}
	function ku() {
		for (; Z !== null && !ye();) Au(Z);
	}
	function Au(e) {
		var t = Tc(e.alternate, e, Vl);
		e.memoizedProps = e.pendingProps, t === null ? Nu(e) : Z = t;
	}
	function ju(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = lc(n, t, t.pendingProps, t.type, void 0, Q);
				break;
			case 11:
				t = lc(n, t, t.pendingProps, t.type.render, t.ref, Q);
				break;
			case 5: xo(t);
			default: Pc(n, t), t = Z = ti(t, Vl), t = Tc(n, t, Vl);
		}
		e.memoizedProps = e.pendingProps, t === null ? Nu(e) : Z = t;
	}
	function Mu(e, t, n, r) {
		Li = Ii = null, xo(t), Sa = null, Ca = 0;
		var i = t.return;
		try {
			if (Js(e, i, t, n, Q)) {
				Hl = 1, Us(e, ci(n, e.current)), Z = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Z = i, t;
			Hl = 1, Us(e, ci(n, e.current)), Z = null;
			return;
		}
		t.flags & 32768 ? (Y || r === 1 ? e = !0 : zl || Q & 536870912 ? e = !1 : (Rl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = qa.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Pu(t, e)) : Nu(t);
	}
	function Nu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Pu(t, Rl);
				return;
			}
			e = t.return;
			var n = Mc(t.alternate, t, Vl);
			if (n !== null) {
				Z = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Z = t;
				return;
			}
			Z = t = e;
		} while (t !== null);
		Hl === 0 && (Hl = 5);
	}
	function Pu(e, t) {
		do {
			var n = Nc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Z = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Z = e;
				return;
			}
			Z = e = n;
		} while (e !== null);
		Hl = 6, Z = null;
	}
	function Fu(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Bu();
		while (nu !== 0);
		if (Pl & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= Ur, Ge(e, n, o, s, c, l), e === Fl && (Z = Fl = null, Q = 0), iu = t, ru = e, au = n, ou = o, su = a, cu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Yu(Te, function() {
				return Vu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
				r = F.T, F.T = null, a = I.p, I.p = 2, s = Pl, Pl |= 4;
				try {
					$c(e, t, n);
				} finally {
					Pl = s, I.p = a, F.T = r;
				}
			}
			nu = 1, Iu(), Lu(), Ru();
		}
	}
	function Iu() {
		if (nu === 1) {
			nu = 0;
			var e = ru, t = iu, n = (t.flags & 13878) != 0;
			if (t.subtreeFlags & 13878 || n) {
				n = F.T, F.T = null;
				var r = I.p;
				I.p = 2;
				var i = Pl;
				Pl |= 4;
				try {
					fl(t, e);
					var a = zd, o = yr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && vr(s.ownerDocument.documentElement, s)) {
						if (c !== null && br(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = _r(s, h), v = _r(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					sp = !!Rd, zd = Rd = null;
				} finally {
					Pl = i, I.p = r, F.T = n;
				}
			}
			e.current = t, nu = 2;
		}
	}
	function Lu() {
		if (nu === 2) {
			nu = 0;
			var e = ru, t = iu, n = (t.flags & 8772) != 0;
			if (t.subtreeFlags & 8772 || n) {
				n = F.T, F.T = null;
				var r = I.p;
				I.p = 2;
				var i = Pl;
				Pl |= 4;
				try {
					el(e, t.alternate, t);
				} finally {
					Pl = i, I.p = r, F.T = n;
				}
			}
			nu = 3;
		}
	}
	function Ru() {
		if (nu === 4 || nu === 3) {
			nu = 0, be();
			var e = ru, t = iu, n = au, r = cu;
			t.subtreeFlags & 10256 || t.flags & 10256 ? nu = 5 : (nu = 0, iu = ru = null, zu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (tu = null), Xe(n), t = t.stateNode, Ae && typeof Ae.onCommitFiberRoot == "function") try {
				Ae.onCommitFiberRoot(ke, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = F.T, i = I.p, I.p = 2, F.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					F.T = t, I.p = i;
				}
			}
			au & 3 && Bu(), nd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === uu ? lu++ : (lu = 0, uu = e) : lu = 0, rd(0, !1);
		}
	}
	function zu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, $i(t)));
	}
	function Bu() {
		return Iu(), Lu(), Ru(), Vu();
	}
	function Vu() {
		if (nu !== 5) return !1;
		var e = ru, t = ou;
		ou = 0;
		var n = Xe(au), r = F.T, a = I.p;
		try {
			I.p = 32 > n ? 32 : n, F.T = null, n = su, su = null;
			var o = ru, s = au;
			if (nu = 0, iu = ru = null, au = 0, Pl & 6) throw Error(i(331));
			var c = Pl;
			if (Pl |= 4, kl(o.current), xl(o, o.current, s, n), Pl = c, rd(0, !1), Ae && typeof Ae.onPostCommitFiberRoot == "function") try {
				Ae.onPostCommitFiberRoot(ke, o);
			} catch {}
			return !0;
		} finally {
			I.p = a, F.T = r, zu(e, t);
		}
	}
	function Hu(e, t, n) {
		t = ci(n, t), t = Gs(e.stateNode, t, 2), e = Pa(e, t, 2), e !== null && (We(e, 2), nd(e));
	}
	function Uu(e, t, n) {
		if (e.tag === 3) Hu(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Hu(t, e, n);
				break;
			} else if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (tu === null || !tu.has(r))) {
					e = ci(n, e), n = Ks(2), r = Pa(t, n, 2), r !== null && (qs(n, r, t, e), We(r, 2), nd(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Wu(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Nl();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Bl = !0, i.add(n), e = Gu.bind(null, e, t, n), t.then(e, e));
	}
	function Gu(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Fl === e && (Q & n) === n && (Hl === 4 || Hl === 3 && (Q & 62914560) === Q && 300 > xe() - Zl ? !(Pl & 2) && bu(e, 0) : Gl |= n, ql === Q && (ql = 0)), nd(e);
	}
	function Ku(e, t) {
		t === 0 && (t = He()), e = qr(e, t), e !== null && (We(e, t), nd(e));
	}
	function qu(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), Ku(e, n);
	}
	function Ju(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), Ku(e, n);
	}
	function Yu(e, t) {
		return _e(e, t);
	}
	var Xu = null, Zu = null, Qu = !1, $u = !1, ed = !1, td = 0;
	function nd(e) {
		e !== Zu && e.next === null && (Zu === null ? Xu = Zu = e : Zu = Zu.next = e), $u = !0, Qu || (Qu = !0, ld());
	}
	function rd(e, t) {
		if (!ed && $u) {
			ed = !0;
			do
				for (var n = !1, r = Xu; r !== null;) {
					if (!t) if (e !== 0) {
						var i = r.pendingLanes;
						if (i === 0) var a = 0;
						else {
							var o = r.suspendedLanes, s = r.pingedLanes;
							a = (1 << 31 - W(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
						}
						a !== 0 && (n = !0, cd(r, a));
					} else a = Q, a = ze(r, r === Fl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || Be(r, a) || (n = !0, cd(r, a));
					r = r.next;
				}
			while (n);
			ed = !1;
		}
	}
	function id() {
		ad();
	}
	function ad() {
		$u = Qu = !1;
		var e = 0;
		td !== 0 && Gd() && (e = td);
		for (var t = xe(), n = null, r = Xu; r !== null;) {
			var i = r.next, a = od(r, t);
			a === 0 ? (r.next = null, n === null ? Xu = i : n.next = i, i === null && (Zu = n)) : (n = r, (e !== 0 || a & 3) && ($u = !0)), r = i;
		}
		nu !== 0 && nu !== 5 || rd(e, !1), td !== 0 && (td = 0);
	}
	function od(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - W(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Ve(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Fl, n = Q, n = ze(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Il === 2 || Il === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && ve(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || Be(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && ve(r), Xe(n)) {
				case 2:
				case 8:
					n = we;
					break;
				case 32:
					n = Te;
					break;
				case 268435456:
					n = Ee;
					break;
				default: n = Te;
			}
			return r = sd.bind(null, e), n = _e(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && ve(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function sd(e, t) {
		if (nu !== 0 && nu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Bu() && e.callbackNode !== n) return null;
		var r = Q;
		return r = ze(e, e === Fl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (mu(e, r, t), od(e, xe()), e.callbackNode != null && e.callbackNode === n ? sd.bind(null, e) : null);
	}
	function cd(e, t) {
		if (Bu()) return null;
		mu(e, t, !0);
	}
	function ld() {
		Yd(function() {
			Pl & 6 ? _e(Ce, id) : ad();
		});
	}
	function ud() {
		if (td === 0) {
			var e = na;
			e === 0 && (e = Fe, Fe <<= 1, !(Fe & 261888) && (Fe = 256)), td = e;
		}
		return td;
	}
	function dd(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Wt("" + e);
	}
	function fd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function pd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = dd((i[tt] || null).action), o = r.submitter;
			o && (t = (t = o[tt] || null) ? dd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new pn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (td !== 0) {
								var e = o ? fd(i, o) : new FormData(i);
								_s(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? fd(i, o) : new FormData(i), _s(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var md = 0; md < zr.length; md++) {
		var hd = zr[md];
		Br(hd.toLowerCase(), "on" + (hd[0].toUpperCase() + hd.slice(1)));
	}
	Br(Mr, "onAnimationEnd"), Br(Nr, "onAnimationIteration"), Br(Pr, "onAnimationStart"), Br("dblclick", "onDoubleClick"), Br("focusin", "onFocus"), Br("focusout", "onBlur"), Br(Fr, "onTransitionRun"), Br(q, "onTransitionStart"), Br(Ir, "onTransitionCancel"), Br(Lr, "onTransitionEnd"), ht("onMouseEnter", ["mouseout", "mouseover"]), ht("onMouseLeave", ["mouseout", "mouseover"]), ht("onPointerEnter", ["pointerout", "pointerover"]), ht("onPointerLeave", ["pointerout", "pointerover"]), mt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), mt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), mt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), mt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), mt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), mt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var gd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), _d = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(gd));
	function vd(e, t) {
		t = (t & 4) != 0;
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Vr(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Vr(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function $(e, t) {
		var n = t[rt];
		n === void 0 && (n = t[rt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Sd(t, e, 2, !1), n.add(r));
	}
	function yd(e, t, n) {
		var r = 0;
		t && (r |= 4), Sd(n, e, r, t);
	}
	var bd = "_reactListening" + Math.random().toString(36).slice(2);
	function xd(e) {
		if (!e[bd]) {
			e[bd] = !0, ft.forEach(function(t) {
				t !== "selectionchange" && (_d.has(t) || yd(t, !1, e), yd(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[bd] || (t[bd] = !0, yd("selectionchange", !1, t));
		}
	}
	function Sd(e, t, n, r) {
		switch (mp(t)) {
			case 2:
				var i = cp;
				break;
			case 8:
				i = lp;
				break;
			default: i = up;
		}
		n = i.bind(null, t, n, e), i = void 0, !tn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Cd(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = K(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		Qt(function() {
			var r = a, i = qt(n), s = [];
			a: {
				var c = Rr.get(e);
				if (c !== void 0) {
					var l = pn, u = e;
					switch (e) {
						case "keypress": if (cn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = jn;
							break;
						case "focusin":
							u = "focus", l = Sn;
							break;
						case "focusout":
							u = "blur", l = Sn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Sn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = bn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = xn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Nn;
							break;
						case Mr:
						case Nr:
						case Pr:
							l = Cn;
							break;
						case Lr:
							l = Pn;
							break;
						case "scroll":
						case "scrollend":
							l = hn;
							break;
						case "wheel":
							l = Fn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = wn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Mn;
							break;
						case "toggle":
						case "beforetoggle": l = In;
					}
					var d = (t & 4) != 0, f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = $t(m, p), g != null && d.push(wd(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== Kt && (u = n.relatedTarget || n.fromElement) && (K(u) || u[nt])) break a;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? K(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = bn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Mn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : lt(l), h = u == null ? c : lt(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, K(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
							for (d = Ed, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break b;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						l !== null && Dd(s, c, l, d, !1), u !== null && f !== null && Dd(s, f, u, d, !0);
					}
				}
				a: {
					if (c = r ? lt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = nr;
					else if (Xn(c)) if (rr) v = fr;
					else {
						v = ur;
						var y = lr;
					}
					else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && Vt(r.elementType) && (v = nr) : v = dr;
					if (v &&= v(e, r)) {
						Zn(s, v, n, i);
						break a;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && Nt(c, "number", c.value);
				}
				switch (y = r ? lt(r) : window, e) {
					case "focusin":
						(Xn(y) || y.contentEditable === "true") && (Sr = y, Cr = r, wr = null);
						break;
					case "focusout":
						wr = Cr = Sr = null;
						break;
					case "mousedown":
						Tr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Tr = !1, Er(s, n, i);
						break;
					case "selectionchange": if (xr) break;
					case "keydown":
					case "keyup": Er(s, n, i);
				}
				var b;
				if (Rn) b: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break b;
						case "compositionend":
							x = "onCompositionEnd";
							break b;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break b;
					}
					x = void 0;
				}
				else Kn ? Wn(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (Vn && n.locale !== "ko" && (Kn || x !== "onCompositionStart" ? x === "onCompositionEnd" && Kn && (b = sn()) : (rn = i, an = "value" in rn ? rn.value : rn.textContent, Kn = !0)), y = Td(r, x), 0 < y.length && (x = new Tn(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = Gn(n), b !== null && (x.data = b)))), (b = Bn ? qn(e, n) : Jn(e, n)) && (x = Td(r, "onBeforeInput"), 0 < x.length && (y = new Tn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: x
				}), y.data = b)), pd(s, e, r, n, i);
			}
			vd(s, t);
		});
	}
	function wd(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Td(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = $t(e, n), i != null && r.unshift(wd(e, i, a)), i = $t(e, t), i != null && r.push(wd(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Ed(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Dd(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = $t(n, a), l != null && o.unshift(wd(n, l, c))) : i || (l = $t(n, a), l != null && o.push(wd(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Od = /\r\n?/g, kd = /\u0000|\uFFFD/g;
	function Ad(e) {
		return (typeof e == "string" ? e : "" + e).replace(Od, "\n").replace(kd, "");
	}
	function jd(e, t) {
		return t = Ad(t), Ad(e) === t;
	}
	function Md(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || Lt(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && Lt(e, "" + r);
				break;
			case "className":
				xt(e, "class", r);
				break;
			case "tabIndex":
				xt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				xt(e, n, r);
				break;
			case "style":
				Bt(e, r, o);
				break;
			case "data": if (t !== "object") {
				xt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href")) {
					e.removeAttribute(n);
					break;
				}
				if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Wt("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				} else typeof o == "function" && (n === "formAction" ? (t !== "input" && Md(e, t, "name", a.name, a, null), Md(e, t, "formEncType", a.formEncType, a, null), Md(e, t, "formMethod", a.formMethod, a, null), Md(e, t, "formTarget", a.formTarget, a, null)) : (Md(e, t, "encType", a.encType, a, null), Md(e, t, "method", a.method, a, null), Md(e, t, "target", a.target, a, null)));
				if (r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Wt("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = Gt);
				break;
			case "onScroll":
				r != null && $("scroll", e);
				break;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = Wt("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				$("beforetoggle", e), $("toggle", e), bt(e, "popover", r);
				break;
			case "xlinkActuate":
				St(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				St(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				St(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				St(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				St(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				St(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				St(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				St(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				St(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				bt(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Ht.get(n) || n, bt(e, n, r));
		}
	}
	function Nd(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				Bt(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? Lt(e, r) : (typeof r == "number" || typeof r == "bigint") && Lt(e, "" + r);
				break;
			case "onScroll":
				r != null && $("scroll", e);
				break;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = Gt);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!pt.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[tt] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : bt(e, n, r);
			}
		}
	}
	function Pd(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				$("error", e), $("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: Md(e, t, o, s, n, null);
					}
				}
				a && Md(e, t, "srcSet", n.srcSet, n, null), r && Md(e, t, "src", n.src, n, null);
				return;
			case "input":
				$("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: Md(e, t, r, d, n, null);
					}
				}
				Mt(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in $("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: Md(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Pt(e, !!r, n, !0) : Pt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in $("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: Md(e, t, s, c, n, null);
				}
				It(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: Md(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				$("beforetoggle", e), $("toggle", e), $("cancel", e), $("close", e);
				break;
			case "iframe":
			case "object":
				$("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < gd.length; r++) $(gd[r], e);
				break;
			case "image":
				$("error", e), $("load", e);
				break;
			case "details":
				$("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": $("error", e), $("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: Md(e, t, u, r, n, null);
				}
				return;
			default: if (Vt(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Nd(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && Md(e, t, c, r, n, null));
	}
	function Fd(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || Md(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
							break;
						case "name":
							a = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && Md(e, t, p, m, r, f);
					}
				}
				jt(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || Md(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && Md(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Pt(e, !!n, n ? [] : "", !1) : Pt(e, !!n, t, !0)) : Pt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: Md(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						p = a;
						break;
					case "defaultValue":
						m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && Md(e, t, s, a, r, o);
				}
				Ft(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: Md(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: Md(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Md(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: Md(e, t, u, p, r, m);
				}
				return;
			default: if (Vt(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Nd(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Nd(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Md(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || Md(e, t, f, p, r, m);
	}
	function Id(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function Ld() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && Id(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && Id(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var Rd = null, zd = null;
	function Bd(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Vd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Hd(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Ud(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var Wd = null;
	function Gd() {
		var e = window.event;
		return e && e.type === "popstate" ? e === Wd ? !1 : (Wd = e, !0) : (Wd = null, !1);
	}
	var Kd = typeof setTimeout == "function" ? setTimeout : void 0, qd = typeof clearTimeout == "function" ? clearTimeout : void 0, Jd = typeof Promise == "function" ? Promise : void 0, Yd = typeof queueMicrotask == "function" ? queueMicrotask : Jd === void 0 ? Kd : function(e) {
		return Jd.resolve(null).then(e).catch(Xd);
	};
	function Xd(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Zd(e) {
		return e === "head";
	}
	function Qd(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$" || n === "/&") {
				if (r === 0) {
					e.removeChild(i), Np(t);
					return;
				}
				r--;
			} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
			else if (n === "html") pf(e.ownerDocument.documentElement);
			else if (n === "head") {
				n = e.ownerDocument.head, pf(n);
				for (var a = n.firstChild; a;) {
					var o = a.nextSibling, s = a.nodeName;
					a[st] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
				}
			} else n === "body" && pf(e.ownerDocument.body);
			n = i;
		} while (n);
		Np(t);
	}
	function $d(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) if (n = r.data, n === "/$") {
				if (e === 0) break;
				e--;
			} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			n = r;
		} while (n);
	}
	function ef(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					ef(n), G(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function tf(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) if (t === "input" && e.type === "hidden") {
				var a = i.name == null ? null : "" + i.name;
				if (i.type === "hidden" && e.getAttribute("name") === a) return e;
			} else return e;
			else if (!e[st]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = cf(e.nextSibling), e === null) break;
		}
		return null;
	}
	function nf(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = cf(e.nextSibling), e === null)) return null;
		return e;
	}
	function rf(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = cf(e.nextSibling), e === null)) return null;
		return e;
	}
	function af(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function of(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function sf(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function cf(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var lf = null;
	function uf(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return cf(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function df(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function ff(e, t, n) {
		switch (t = Bd(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function pf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		G(e);
	}
	var mf = /* @__PURE__ */ new Map(), hf = /* @__PURE__ */ new Set();
	function gf(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var _f = I.d;
	I.d = {
		f: vf,
		r: yf,
		D: Sf,
		C: Cf,
		L: wf,
		m: Tf,
		X: Df,
		S: Ef,
		M: Of
	};
	function vf() {
		var e = _f.f(), t = vu();
		return e || t;
	}
	function yf(e) {
		var t = ct(e);
		t !== null && t.tag === 5 && t.type === "form" ? ys(t) : _f.r(e);
	}
	var bf = typeof document > "u" ? null : document;
	function xf(e, t, n) {
		var r = bf;
		if (r && typeof t == "string" && t) {
			var i = At(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), hf.has(i) || (hf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Pd(t, "link", e), dt(t), r.head.appendChild(t)));
		}
	}
	function Sf(e) {
		_f.D(e), xf("dns-prefetch", e, null);
	}
	function Cf(e, t) {
		_f.C(e, t), xf("preconnect", e, t);
	}
	function wf(e, t, n) {
		_f.L(e, t, n);
		var r = bf;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + At(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + At(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + At(n.imageSizes) + "\"]")) : i += "[href=\"" + At(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Af(e);
					break;
				case "script": a = Pf(e);
			}
			mf.has(a) || (e = h({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), mf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(jf(a)) || t === "script" && r.querySelector(Ff(a)) || (t = r.createElement("link"), Pd(t, "link", e), dt(t), r.head.appendChild(t)));
		}
	}
	function Tf(e, t) {
		_f.m(e, t);
		var n = bf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + At(r) + "\"][href=\"" + At(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Pf(e);
			}
			if (!mf.has(a) && (e = h({
				rel: "modulepreload",
				href: e
			}, t), mf.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Ff(a))) return;
				}
				r = n.createElement("link"), Pd(r, "link", e), dt(r), n.head.appendChild(r);
			}
		}
	}
	function Ef(e, t, n) {
		_f.S(e, t, n);
		var r = bf;
		if (r && e) {
			var i = ut(r).hoistableStyles, a = Af(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(jf(a))) s.loading = 5;
				else {
					e = h({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = mf.get(a)) && Rf(e, n);
					var c = o = r.createElement("link");
					dt(c), Pd(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Lf(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Df(e, t) {
		_f.X(e, t);
		var n = bf;
		if (n && e) {
			var r = ut(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = h({
				src: e,
				async: !0
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), dt(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Of(e, t) {
		_f.M(e, t);
		var n = bf;
		if (n && e) {
			var r = ut(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = h({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), dt(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function kf(e, t, n, r) {
		var a = (a = re.current) ? gf(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Af(n.href), n = ut(a).hoistableStyles, r = n.get(t), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Af(n.href);
					var o = ut(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(jf(e))) && !o._p && (s.instance = o, s.state.loading = 5), mf.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, mf.set(e, n), o || Nf(a, e, n, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Pf(n), n = ut(a).hoistableScripts, r = n.get(t), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Af(e) {
		return "href=\"" + At(e) + "\"";
	}
	function jf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Mf(e) {
		return h({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Nf(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Pd(t, "link", n), dt(t), e.head.appendChild(t));
	}
	function Pf(e) {
		return "[src=\"" + At(e) + "\"]";
	}
	function Ff(e) {
		return "script[async]" + e;
	}
	function If(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + At(n.href) + "\"]");
				if (r) return t.instance = r, dt(r), r;
				var a = h({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), dt(r), Pd(r, "style", a), Lf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Af(n.href);
				var o = e.querySelector(jf(a));
				if (o) return t.state.loading |= 4, t.instance = o, dt(o), o;
				r = Mf(n), (a = mf.get(a)) && Rf(r, a), o = (e.ownerDocument || e).createElement("link"), dt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Pd(o, "link", r), t.state.loading |= 4, Lf(o, n.precedence, e), t.instance = o;
			case "script": return o = Pf(n.src), (a = e.querySelector(Ff(o))) ? (t.instance = a, dt(a), a) : (r = n, (a = mf.get(o)) && (r = h({}, n), zf(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), dt(a), Pd(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Lf(r, n.precedence, e));
		return t.instance;
	}
	function Lf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Rf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function zf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Bf = null;
	function Vf(e, t, n) {
		if (Bf === null) {
			var r = /* @__PURE__ */ new Map(), i = Bf = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Bf, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[st] || a[et] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Hf(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Uf(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Wf(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Gf(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Af(r.href), a = t.querySelector(jf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, dt(a);
					return;
				}
				a = t.ownerDocument || t, r = Mf(r), (i = mf.get(i)) && Rf(r, i), a = a.createElement("link"), dt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Pd(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Jf.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var Kf = 0;
	function qf(e, t) {
		return e.stylesheets && e.count === 0 && Xf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Ld());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > Kf ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function Jf() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) Xf(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var Yf = null;
	function Xf(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, Yf = /* @__PURE__ */ new Map(), t.forEach(Zf, e), Yf = null, Jf.call(e));
	}
	function Zf(e, t) {
		if (!(t.state.loading & 4)) {
			var n = Yf.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), Yf.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Jf.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var Qf = {
		$$typeof: C,
		Provider: null,
		Consumer: null,
		_currentValue: L,
		_currentValue2: L,
		_threadCount: 0
	};
	function $f(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ue(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ue(0), this.hiddenUpdates = Ue(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Qr(3, null, null, t), e.current = a, a.stateNode = e, t = Qi(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, ja(a), e;
	}
	function tp(e) {
		return e ? (e = Xr, e) : Xr;
	}
	function np(e, t, n, r, i, a) {
		i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Na(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Pa(e, r, t), n !== null && (pu(n, e, t), Fa(n, e, t));
	}
	function rp(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ip(e, t) {
		rp(e, t), (e = e.alternate) && rp(e, t);
	}
	function ap(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = qr(e, 67108864);
			t !== null && pu(t, e, 67108864), ip(e, 67108864);
		}
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = du();
			t = Ye(t);
			var n = qr(e, t);
			n !== null && pu(n, e, t), ip(e, t);
		}
	}
	var sp = !0;
	function cp(e, t, n, r) {
		var i = F.T;
		F.T = null;
		var a = I.p;
		try {
			I.p = 2, up(e, t, n, r);
		} finally {
			I.p = a, F.T = i;
		}
	}
	function lp(e, t, n, r) {
		var i = F.T;
		F.T = null;
		var a = I.p;
		try {
			I.p = 8, up(e, t, n, r);
		} finally {
			I.p = a, F.T = i;
		}
	}
	function up(e, t, n, r) {
		if (sp) {
			var i = dp(r);
			if (i === null) Cd(e, t, r, fp, n), Cp(e, r);
			else if (Tp(i, e, t, n, r)) r.stopPropagation();
			else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
				for (; i !== null;) {
					var a = ct(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = Re(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - W(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									nd(a), !(Pl & 6) && ($l = xe() + 500, rd(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = qr(a, 2), s !== null && pu(s, a, 2), vu(), ip(a, 2);
					}
					if (a = dp(r), a === null && Cd(e, t, r, fp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Cd(e, t, r, null, n);
		}
	}
	function dp(e) {
		return e = qt(e), pp(e);
	}
	var fp = null;
	function pp(e) {
		if (fp = null, e = K(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return fp = e, null;
	}
	function mp(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "resize":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Se()) {
				case Ce: return 2;
				case we: return 8;
				case Te:
				case U: return 32;
				case Ee: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var hp = !1, gp = null, _p = null, vp = null, yp = /* @__PURE__ */ new Map(), bp = /* @__PURE__ */ new Map(), xp = [], Sp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Cp(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				gp = null;
				break;
			case "dragenter":
			case "dragleave":
				_p = null;
				break;
			case "mouseover":
			case "mouseout":
				vp = null;
				break;
			case "pointerover":
			case "pointerout":
				yp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": bp.delete(t.pointerId);
		}
	}
	function wp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = ct(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Tp(e, t, n, r, i) {
		switch (t) {
			case "focusin": return gp = wp(gp, e, t, n, r, i), !0;
			case "dragenter": return _p = wp(_p, e, t, n, r, i), !0;
			case "mouseover": return vp = wp(vp, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Ep(e) {
		var t = K(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, Qe(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, Qe(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Dp(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = dp(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Kt = r, n.target.dispatchEvent(r), Kt = null;
			} else return t = ct(n), t !== null && ap(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Op(e, t, n) {
		Dp(e) && n.delete(t);
	}
	function kp() {
		hp = !1, gp !== null && Dp(gp) && (gp = null), _p !== null && Dp(_p) && (_p = null), vp !== null && Dp(vp) && (vp = null), yp.forEach(Op), bp.forEach(Op);
	}
	function Ap(e, n) {
		e.blockedOn === n && (e.blockedOn = null, hp || (hp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, kp)));
	}
	var jp = null;
	function Mp(e) {
		jp !== e && (jp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			jp === e && (jp = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (pp(r || n) === null) continue;
					break;
				}
				var a = ct(n);
				a !== null && (e.splice(t, 3), t -= 3, _s(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Np(e) {
		function t(t) {
			return Ap(t, e);
		}
		gp !== null && Ap(gp, e), _p !== null && Ap(_p, e), vp !== null && Ap(vp, e), yp.forEach(t), bp.forEach(t);
		for (var n = 0; n < xp.length; n++) {
			var r = xp[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < xp.length && (n = xp[0], n.blockedOn === null);) Ep(n), n.blockedOn === null && xp.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[tt] || null;
			if (typeof a == "function") o || Mp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[tt] || null) s = o.formAction;
					else if (pp(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Mp(n);
			}
		}
	}
	function Pp() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Fp(e) {
		this._internalRoot = e;
	}
	Ip.prototype.render = Fp.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		np(n, du(), e, t, null, null);
	}, Ip.prototype.unmount = Fp.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			np(e.current, 2, null, e, null, null), vu(), t[nt] = null;
		}
	};
	function Ip(e) {
		this._internalRoot = e;
	}
	Ip.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = Ze();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
			xp.splice(n, 0, e), n === 0 && Ep(e);
		}
	};
	var Lp = n.version;
	if (Lp !== "19.2.7") throw Error(i(527, Lp, "19.2.7"));
	I.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = d(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
	};
	var Rp = {
		bundleType: 0,
		version: "19.2.7",
		rendererPackageName: "react-dom",
		currentDispatcherRef: F,
		reconcilerVersion: "19.2.7"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!zp.isDisabled && zp.supportsFiber) try {
			ke = zp.inject(Rp), Ae = zp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Bs, s = Vs, c = Hs;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, o, s, c, Pp), e[nt] = t.current, xd(e), new Fp(t);
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), v = /* @__PURE__ */ o(((e, t) => {
	t.exports = _();
})), y = g(), b = /* @__PURE__ */ c(u(), 1), x = v(), S = [
	{
		id: "connections",
		label: "חיבורים"
	},
	{
		id: "agents",
		label: "סוכני AI"
	},
	{
		id: "contractsAgent",
		label: "סוכן חוזים"
	},
	{
		id: "scheduleAgent",
		label: "סוכן שיוך ללו״ז"
	},
	{
		id: "retrieval",
		label: "שליפה ו-RAG"
	},
	{
		id: "content",
		label: "APP DATA"
	},
	{
		id: "tools",
		label: "כלים n8n"
	},
	{
		id: "memory",
		label: "זיכרון"
	},
	{
		id: "performance",
		label: "ביצועים ו-Cache"
	},
	{
		id: "presets",
		label: "פריסטים"
	},
	{
		id: "general",
		label: "כללי"
	}
], C = [
	{
		key: "classifier",
		label: "Classifier",
		desc: "ניתוב וסיווג השאלה",
		promptRows: 9
	},
	{
		key: "knowledgePlanner",
		label: "Knowledge Planner",
		desc: "תכנון חיפוש ידע מקומי",
		promptRows: 9
	},
	{
		key: "main",
		label: "Main",
		desc: "תשובת הצ׳אט הראשית",
		promptRows: 12,
		wide: !0
	},
	{
		key: "lite",
		label: "Lite",
		desc: "משימות קצרות ועזר",
		promptRows: 7
	},
	{
		key: "reranker",
		label: "Reranker",
		desc: "דירוג מקורות לפני תשובה",
		promptRows: 9
	},
	{
		key: "qa",
		label: "QA Report",
		desc: "ניתוח איכות ריצה",
		promptRows: 9
	}
], w = {
	temperature: "קובע כמה התשובה תהיה יצירתית או צפויה. ערך נמוך נותן תשובות יציבות ומדויקות יותר; ערך גבוה נותן ניסוח מגוון יותר.",
	maxTokens: "מגביל את אורך התשובה שהמודל יכול לייצר. ערך גבוה מאפשר תשובה מפורטת יותר, אבל יכול לעלות יותר ולקחת יותר זמן.",
	timeoutMs: "כמה זמן המערכת תחכה לתשובת המודל לפני שהיא מחשיבה את הקריאה כתקועה. נמדד במילישניות.",
	embeddingModel: "המודל שיוצר את הווקטורים (embeddings) של הטקסט לצורך חיפוש סמנטי. חייב להתאים למודל שבו נוצר האינדקס ב-Supabase.",
	hybridRpcName: "שם פונקציית ה-RPC ב-Supabase שמריצה את החיפוש ההיברידי (וקטורי + מילולי). חייב להתאים לפונקציה שקיימת במסד.",
	hybridCandidates: "כמה שורות כל חיפוש היברידי ראשי יבקש מ-Supabase. ערך גבוה מגדיל כיסוי, אך מוסיף זמן, עומס ועלות דירוג.",
	plannerCandidates: "כמה שורות תוחזרנה מכל שאילתת חיפוש נוספת שה-Knowledge Planner יוצר. הכמות הכוללת יכולה להיות מספר השאילתות כפול ערך זה.",
	alertCandidates: "כמה התראות סוכן Alerts יבקש מפונקציית החיפוש לפני סינון תאריכים וסיכום התוצאה.",
	rerankTopK: "כמה מהשורות שנמצאו יישארו לאחר דירוג הרלוונטיות. רק התוצאות המדורגות ביותר ממשיכות לשלבים הבאים.",
	vectorWeight: "משקל החיפוש הסמנטי (וקטורי) בציון ההיברידי. ביחד עם משקל המילים הוא קובע איזה סוג התאמה חשוב יותר. בדרך כלל מסתכם ל-1 עם משקל המילים.",
	keywordWeight: "משקל החיפוש המילולי (מילות מפתח) בציון ההיברידי. ערך גבוה מחזק התאמות טקסטואליות מדויקות על פני התאמה משמעותית.",
	ragContextRecordsLimit: "כמה מקורות אחרי החיפוש והדירוג ייכנסו בפועל לסוכן הראשי. יותר מקורות נותנים כיסוי רחב יותר אבל עלולים להעמיס.",
	ragChunkTextLimit: "כמה תווים מכל מקור ייכנסו לפרומפט. ערך גבוה נותן יותר הקשר מכל מקור, אבל מגדיל עלות וזמן.",
	ragPlannerExtraQueriesLimit: "כמה שאילתות נוספות Knowledge Planner רשאי להריץ מעבר לשאלה המקורית.",
	graphLimit: "כמה קשרים מהגרף ייכנסו בפועל לתשובת הצ׳אט. ערך 0 מכבה את שילוב הגרף.",
	graphDaysBack: "כמה ימים אחורה לחפש קשרים בגרף הפרויקט סביב תוצאות ה-RAG.",
	timelineLimit: "מספר השורות המקסימלי שיימשכו עבור ציר הזמן. ערך גבוה מציג היסטוריה מלאה יותר אבל כבד יותר לטעינה.",
	timelineDaysBack: "כמה ימים אחורה לכלול באירועי ציר הזמן. מגביל את חלון הזמן הנשלף מהמסד.",
	graphSearchLimit: "כמה קשרים/צמתים לחפש בגרף סביב תוצאות ה-RAG.",
	graphContextLimit: "כמה קשרים מהגרף ייכנסו בפועל לתשובת הצ׳אט.",
	graphEnabled: "כאשר פעיל, הצ׳אט משתמש בגרף הפרויקט כדי לזהות קשרים בין אירועים, ספקים, נושאים וסיכונים.",
	graphExpandedForListQuestions: "בשאלות כמו 'מי', 'מה עוד', או 'רשימה', מאפשר להכניס יותר קשרי גרף כדי לא לפספס מועמדים.",
	knowledgeAgentLimit: "כמה סוכני Knowledge Base מקומיים אפשר לבחור לשאלה אחת.",
	knowledgeTopK: "כמה קטעי ידע מקומי יוחזרו מכל סוכן ידע שנבחר.",
	knowledgeChunkSize: "האורך המקסימלי של כל קטע ידע מקומי שנכנס לתכנון החיפוש.",
	toolsParallelLimit: "כמה כלי N8N אפשר להריץ במקביל באותה שאלה.",
	toolsEnabled: "כאשר כבוי, הצ׳אט לא יקרא לכלי N8N חיצוניים, אבל RAG ו-Graph עדיין יכולים לעבוד.",
	toolsAlertAgentEnabled: "כאשר פעיל, סוכן ההתראות יכול למשוך ולסכם נתונים מטבלת alerts.",
	toolsSafetyPrecheckEnabled: "כאשר פעיל, שאלות דחופות או בטיחותיות מפעילות בדיקה מוקדמת לפני שאר הכלים.",
	alertTemperature: "קובע כמה התשובה של סוכן ההתראות תהיה יציבה. ערך נמוך נותן ניתוח עקבי יותר.",
	alertMaxTokens: "מגביל את אורך התשובה של סוכן ההתראות.",
	alertTimeoutMs: "כמה זמן לחכות לתשובת סוכן ההתראות לפני שמחשיבים את הקריאה כתקועה. נמדד במילישניות.",
	cacheEnabled: "כאשר פעיל, תשובות ותוצאות חיפוש נשמרות זמנית כדי להאיץ שאלות חוזרות ולהפחית עלות.",
	cacheProvider: "היכן לשמור את ה-cache: Memory לפיתוח (נמחק בכל הפעלה), Redis ל-Production, או ללא cache.",
	cacheRedisUrl: "כתובת חיבור ל-Redis כאשר נבחר provider מסוג Redis. נשמר כסוד — השאר ריק כדי לשמור את הערך הקיים.",
	cacheMemoryMaxEntries: "מספר הרשומות המקסימלי שיישמרו ב-cache מסוג Memory לפני שהישנות נמחקות."
}, T = /* @__PURE__ */ "UTC-12.UTC-11.UTC-10.UTC-9.UTC-8.UTC-7.UTC-6.UTC-5.UTC-4.UTC-3.UTC-2.UTC-1.UTC+0 (Greenwich).UTC+1.UTC+2.Asia/Jerusalem.UTC+3.UTC+4.UTC+5.UTC+5:30 (הודו).UTC+6.UTC+7.UTC+8.UTC+9.UTC+10.UTC+11.UTC+12".split(".");
async function E(e, t = {}) {
	let n = await fetch(e, {
		headers: { "Content-Type": "application/json" },
		...t,
		body: t.body ? JSON.stringify(t.body) : void 0
	});
	if (!n.ok) throw Error(`HTTP ${n.status}`);
	return n.json();
}
function D(e, t, n) {
	let r = t.split("."), i = { ...e }, a = i;
	for (let e = 0; e < r.length - 1; e++) a[r[e]] = { ...a[r[e]] }, a = a[r[e]];
	return a[r[r.length - 1]] = n, i;
}
function O(e) {
	return e ? {
		models: { ...e.models },
		prompts: { ...e.prompts },
		ai: e.ai ? JSON.parse(JSON.stringify(e.ai)) : {},
		retrieval: { ...e.retrieval },
		rag: { ...e.rag },
		graph: { ...e.graph },
		cache: {
			...e.cache,
			redisUrl: ""
		},
		memory: e.memory ? JSON.parse(JSON.stringify(e.memory)) : {},
		knowledge: {
			...e.knowledge,
			triggerKeywords: (e.knowledge?.triggerKeywords || []).join("\n")
		},
		toolsRuntime: { ...e.toolsRuntime },
		secrets: {
			openRouterApiKey: "",
			supabaseUrl: e.secrets?.supabaseUrl || "",
			supabaseServiceRoleKey: ""
		},
		contentSource: {
			...e.contentSource,
			useAppSupabase: e.contentSource?.usesAppSupabase === !0,
			supabaseServiceRoleKey: ""
		},
		n8nBaseUrl: e.n8nBaseUrl || "",
		tools: e.tools ? Object.fromEntries(Object.entries(e.tools).map(([e, t]) => [e, t?.url || ""])) : {},
		timezone: e.timezone || "Asia/Jerusalem",
		presets: e.presets || [],
		scheduleAssignmentAgent: e.scheduleAssignmentAgent ? JSON.parse(JSON.stringify(e.scheduleAssignmentAgent)) : {},
		contractsAgent: e.contractsAgent ? JSON.parse(JSON.stringify(e.contractsAgent)) : {}
	} : {};
}
function ee(e) {
	return {
		models: e.models,
		prompts: e.prompts,
		ai: e.ai,
		retrieval: e.retrieval,
		rag: e.rag,
		graph: e.graph,
		cache: e.cache,
		memory: e.memory,
		knowledge: {
			...e.knowledge,
			triggerKeywords: (e.knowledge?.triggerKeywords || "").split("\n").map((e) => e.trim()).filter(Boolean)
		},
		toolsRuntime: e.toolsRuntime,
		secrets: e.secrets,
		contentSource: e.contentSource,
		n8nBaseUrl: e.n8nBaseUrl,
		tools: Object.fromEntries(Object.entries(e.tools || {}).map(([e, t]) => [e, { url: t }])),
		timezone: e.timezone,
		scheduleAssignmentAgent: e.scheduleAssignmentAgent,
		contractsAgent: e.contractsAgent
	};
}
var k = ({ path: e, size: t = 16, ...n }) => /* @__PURE__ */ (0, x.jsx)("svg", {
	width: t,
	height: t,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "1.8",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	...n,
	children: /* @__PURE__ */ (0, x.jsx)("path", { d: e })
}), A = {
	info: "M12 22C6.5 22 2 17.5 2 12S6.5 2 12 2s10 4.5 10 10-4.5 10-10 10zm0-11v5m0-8h.01",
	connections: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
	agents: "M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2zM3.5 22a8.5 8.5 0 0 1 17 0",
	contractsAgent: "M6 2h9l4 4v16H6zM14 2v5h5M9 12h7M9 16h7M9 8h2",
	scheduleAgent: "M4 5h16M7 3v4m10-4v4M5 9h14v11H5zM9 13l2 2 4-4",
	retrieval: "M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z",
	content: "M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7zm0 5h16M8 3v4M16 3v4",
	tools: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3-3a1 1 0 0 0 0-1.4L19 3.3a1 1 0 0 0-1.4 0zM5 17l-1 4 4-1L20 8l-3-3zM16 5l3 3",
	presets: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8",
	performance: "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm1.5-1.5L18 8M5 19a9 9 0 1 1 14 0",
	memory: "M9 3a3 3 0 0 0-3 3v1a3 3 0 0 0-2 5.2A3 3 0 0 0 6 17v1a3 3 0 0 0 5 2.2V3H9zm6 0a3 3 0 0 1 3 3v1a3 3 0 0 1 2 5.2A3 3 0 0 1 18 17v1a3 3 0 0 1-5 2.2V3h2z",
	general: "M12 22C6.5 22 2 17.5 2 12S6.5 2 12 2s10 4.5 10 10-4.5 10-10 10zm0-14v4l3 3",
	save: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8",
	reload: "M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0 1 14.8-3.5L23 10M1 14l4.7 4.5A9 9 0 0 0 20.5 15",
	upload: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12",
	download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
	eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
	eyeOff: "M17.9 17.4A10 10 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9 9 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2M1 1l22 22",
	check: "M20 6L9 17l-5-5",
	warning: "M10.3 3.3L1.5 18A2 2 0 0 0 3.2 21h17.6a2 2 0 0 0 1.7-3L13.7 3.3a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01",
	chevronDown: "M6 9l6 6 6-6",
	plus: "M12 5v14M5 12h14"
}, j = {
	label: {
		display: "flex",
		flexDirection: "column",
		gap: 5,
		fontSize: 13,
		fontWeight: 500,
		color: "var(--text-primary)"
	},
	input: {
		padding: "7px 10px",
		borderRadius: "var(--r)",
		border: "1px solid var(--line-strong)",
		background: "var(--surface-2)",
		color: "var(--text-primary)",
		fontSize: 13,
		fontFamily: "var(--font-display)",
		width: "100%",
		boxSizing: "border-box",
		transition: "border-color .15s",
		outline: "none"
	},
	hint: {
		fontSize: 12,
		color: "var(--text-muted)",
		lineHeight: 1.5,
		margin: 0
	},
	card: {
		background: "var(--surface)",
		border: "1px solid var(--line)",
		borderRadius: "var(--r-xl)",
		padding: "18px 20px",
		boxShadow: "0 1px 4px rgba(0,0,0,.04)"
	},
	section: {
		display: "flex",
		flexDirection: "column",
		gap: 20
	},
	grid2: {
		display: "grid",
		gridTemplateColumns: "1fr 1fr",
		gap: 14
	},
	grid3: {
		display: "grid",
		gridTemplateColumns: "1fr 1fr 1fr",
		gap: 10
	},
	sectionTitle: {
		fontSize: 13,
		fontWeight: 700,
		color: "var(--text-muted)",
		letterSpacing: .6,
		textTransform: "uppercase",
		margin: "4px 0 10px"
	}
};
function M({ label: e, hint: t, info: n, children: r, wide: i }) {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: {
			...i ? { gridColumn: "1 / -1" } : {},
			...j.label
		},
		children: [
			e && /* @__PURE__ */ (0, x.jsxs)("span", {
				style: {
					display: "inline-flex",
					alignItems: "center",
					gap: 6,
					minWidth: 0
				},
				children: [/* @__PURE__ */ (0, x.jsx)("span", {
					style: {
						overflow: "hidden",
						textOverflow: "ellipsis"
					},
					children: e
				}), n && /* @__PURE__ */ (0, x.jsx)(N, {
					text: n,
					label: e
				})]
			}),
			r,
			t && /* @__PURE__ */ (0, x.jsx)("p", {
				style: j.hint,
				children: t
			})
		]
	});
}
function N({ text: e, label: t }) {
	let [n, r] = (0, b.useState)(!1), [i, a] = (0, b.useState)(!1), o = (0, b.useRef)(null), s = n || i;
	return (0, b.useEffect)(() => {
		if (!n) return;
		let e = (e) => {
			o.current && !o.current.contains(e.target) && r(!1);
		}, t = (e) => {
			e.key === "Escape" && r(!1);
		};
		return document.addEventListener("mousedown", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("mousedown", e), document.removeEventListener("keydown", t);
		};
	}, [n]), /* @__PURE__ */ (0, x.jsxs)("span", {
		ref: o,
		style: {
			position: "relative",
			display: "inline-flex"
		},
		children: [/* @__PURE__ */ (0, x.jsx)("button", {
			type: "button",
			onClick: (e) => {
				e.preventDefault(), r((e) => !e);
			},
			onMouseEnter: () => a(!0),
			onMouseLeave: () => a(!1),
			"aria-label": `מידע על ${typeof t == "string" ? t : "השדה"}`,
			"aria-expanded": n,
			style: {
				width: 16,
				height: 16,
				minHeight: 16,
				minWidth: 16,
				flex: "0 0 auto",
				display: "inline-grid",
				placeItems: "center",
				padding: 0,
				margin: 0,
				lineHeight: 0,
				borderRadius: "999px",
				border: "none",
				background: "none",
				color: s ? "var(--brand-500)" : "var(--text-muted)",
				cursor: "pointer",
				transition: "color .15s, transform .15s",
				transform: s ? "scale(1.08)" : "scale(1)"
			},
			children: /* @__PURE__ */ (0, x.jsx)(k, {
				path: A.info,
				size: 15,
				strokeWidth: 1.9
			})
		}), n && /* @__PURE__ */ (0, x.jsxs)("span", {
			role: "tooltip",
			style: {
				position: "absolute",
				top: "calc(100% + 9px)",
				insetInlineEnd: -4,
				zIndex: 50,
				width: 264,
				maxWidth: 300,
				background: "var(--surface)",
				color: "var(--text-secondary)",
				border: "1px solid var(--line-strong)",
				borderRadius: "var(--r-lg, 12px)",
				boxShadow: "0 10px 30px rgba(15, 23, 42, .18)",
				padding: "11px 13px",
				fontSize: 12.5,
				fontWeight: 500,
				lineHeight: 1.6,
				textAlign: "right",
				fontStyle: "normal",
				whiteSpace: "normal",
				cursor: "default",
				animation: "bidocFade .12s ease-out"
			},
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, x.jsx)("span", { style: {
				position: "absolute",
				top: -6,
				insetInlineEnd: 8,
				width: 11,
				height: 11,
				background: "var(--surface)",
				borderTop: "1px solid var(--line-strong)",
				borderInlineStart: "1px solid var(--line-strong)",
				transform: "rotate(45deg)"
			} }), e]
		})]
	});
}
function P({ children: e }) {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: {
			display: "flex",
			alignItems: "flex-start",
			gap: 7,
			color: "var(--text-muted)",
			fontSize: 12.5,
			lineHeight: 1.55,
			background: "var(--surface-2)",
			border: "1px solid var(--line)",
			borderRadius: "var(--r)",
			padding: "8px 12px",
			marginTop: 2
		},
		children: [/* @__PURE__ */ (0, x.jsx)(k, {
			path: A.info,
			size: 14,
			style: {
				flexShrink: 0,
				marginTop: 1,
				color: "var(--brand-500)"
			}
		}), /* @__PURE__ */ (0, x.jsx)("span", { children: e })]
	});
}
var F = "0 0 0 3px rgba(63, 141, 104, .16)";
function I({ value: e, onChange: t, type: n = "text", placeholder: r, min: i, max: a, step: o, style: s, name: c, autoComplete: l, spellCheck: u, autoCapitalize: d, ...f }) {
	let [p, m] = (0, b.useState)(!1);
	return /* @__PURE__ */ (0, x.jsx)("input", {
		type: n,
		value: e ?? "",
		placeholder: r,
		min: i,
		max: a,
		step: o,
		name: c,
		autoComplete: l,
		spellCheck: u,
		autoCapitalize: d,
		...f,
		onChange: (e) => t(n === "number" ? Number(e.target.value) : e.target.value),
		onFocus: () => m(!0),
		onBlur: () => m(!1),
		style: {
			...j.input,
			borderColor: p ? "var(--brand-500)" : void 0,
			boxShadow: p ? F : "none",
			...s
		}
	});
}
function L({ value: e, onChange: t, children: n, style: r }) {
	let [i, a] = (0, b.useState)(!1);
	return /* @__PURE__ */ (0, x.jsx)("select", {
		value: e ?? "",
		onChange: (e) => t(e.target.value),
		onFocus: () => a(!0),
		onBlur: () => a(!1),
		style: {
			...j.input,
			cursor: "pointer",
			borderColor: i ? "var(--brand-500)" : void 0,
			boxShadow: i ? F : "none",
			...r
		},
		children: n
	});
}
function R({ label: e, checked: t, onChange: n, info: r }) {
	return /* @__PURE__ */ (0, x.jsxs)("label", {
		style: {
			display: "flex",
			alignItems: "center",
			gap: 10,
			cursor: "pointer",
			fontSize: 13,
			fontWeight: 500,
			color: "var(--text-primary)"
		},
		children: [/* @__PURE__ */ (0, x.jsx)("button", {
			type: "button",
			role: "switch",
			"aria-checked": !!t,
			onClick: () => n(!t),
			style: {
				position: "relative",
				width: 36,
				height: 20,
				minHeight: 20,
				minWidth: 36,
				flexShrink: 0,
				borderRadius: 999,
				border: "none",
				cursor: "pointer",
				padding: 0,
				margin: 0,
				background: t ? "var(--brand-500)" : "var(--line-strong)",
				transition: "background .18s"
			},
			children: /* @__PURE__ */ (0, x.jsx)("span", { style: {
				position: "absolute",
				top: 2,
				left: t ? 18 : 2,
				width: 16,
				height: 16,
				borderRadius: "50%",
				background: "#fff",
				transition: "left .18s cubic-bezier(.4,0,.2,1)",
				boxShadow: "0 1px 2px rgba(0,0,0,.28)"
			} })
		}), /* @__PURE__ */ (0, x.jsxs)("span", {
			style: {
				display: "inline-flex",
				alignItems: "center",
				gap: 6
			},
			children: [e, r && /* @__PURE__ */ (0, x.jsx)(N, {
				text: r,
				label: e
			})]
		})]
	});
}
function z({ value: e, onChange: t, rows: n = 6, placeholder: r, dir: i, style: a, ...o }) {
	let [s, c] = (0, b.useState)(!1);
	return /* @__PURE__ */ (0, x.jsx)("textarea", {
		value: e ?? "",
		rows: n,
		placeholder: r,
		dir: i,
		onChange: (e) => t(e.target.value),
		onFocus: () => c(!0),
		onBlur: () => c(!1),
		spellCheck: !1,
		...o,
		style: {
			...j.input,
			resize: "vertical",
			lineHeight: 1.5,
			borderColor: s ? "var(--brand-500)" : void 0,
			boxShadow: s ? F : "none",
			...a
		}
	});
}
function B({ label: e, value: t, onChange: n, placeholder: r, hint: i, info: a, disabled: o = !1 }) {
	let [s, c] = (0, b.useState)(!1);
	return /* @__PURE__ */ (0, x.jsx)(M, {
		label: e,
		hint: i,
		info: a,
		children: /* @__PURE__ */ (0, x.jsxs)("div", {
			style: { position: "relative" },
			children: [/* @__PURE__ */ (0, x.jsx)(I, {
				type: "text",
				value: t,
				onChange: n,
				name: `bidoc-secret-${String(e).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
				autoComplete: "off",
				spellCheck: !1,
				autoCapitalize: "none",
				"data-1p-ignore": "true",
				"data-lpignore": "true",
				"data-bwignore": "true",
				"aria-autocomplete": "none",
				disabled: o,
				placeholder: r,
				style: {
					paddingLeft: 36,
					WebkitTextSecurity: s ? "none" : "disc"
				}
			}), /* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				onClick: () => c((e) => !e),
				style: {
					position: "absolute",
					left: 8,
					top: "50%",
					transform: "translateY(-50%)",
					background: "none",
					border: "none",
					cursor: "pointer",
					color: "var(--text-muted)",
					padding: 2
				},
				title: s ? "הסתר" : "הצג",
				children: /* @__PURE__ */ (0, x.jsx)(k, {
					path: s ? A.eyeOff : A.eye,
					size: 15
				})
			})]
		})
	});
}
function V({ title: e, children: t, defaultOpen: n = !1 }) {
	let [r, i] = (0, b.useState)(n);
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: {
			borderTop: "1px solid var(--line)",
			marginTop: 4
		},
		children: [/* @__PURE__ */ (0, x.jsxs)("button", {
			onClick: () => i((e) => !e),
			style: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				width: "100%",
				padding: "8px 0",
				background: "none",
				border: "none",
				cursor: "pointer",
				color: "var(--text-secondary)",
				fontSize: 12.5,
				fontWeight: 500,
				fontFamily: "var(--font-display)"
			},
			children: [e, /* @__PURE__ */ (0, x.jsx)(k, {
				path: A.chevronDown,
				size: 14,
				style: {
					transform: r ? "rotate(180deg)" : "none",
					transition: "transform .2s"
				}
			})]
		}), r && /* @__PURE__ */ (0, x.jsx)("div", {
			style: { paddingBottom: 12 },
			children: t
		})]
	});
}
function H({ ok: e }) {
	return /* @__PURE__ */ (0, x.jsx)("span", {
		style: {
			display: "inline-block",
			width: 8,
			height: 8,
			borderRadius: "50%",
			flexShrink: 0,
			background: e ? "var(--brand-500)" : "var(--text-muted)",
			boxShadow: e ? "0 0 0 3px rgba(63,141,104,.15)" : "none"
		},
		title: e ? "מוגדר" : "לא מוגדר"
	});
}
function te({ value: e, onChange: t, models: n, includeEmbedding: r = !1 }) {
	let i = !e || n.some((t) => t.id === e);
	return /* @__PURE__ */ (0, x.jsxs)(L, {
		value: e,
		onChange: t,
		children: [
			/* @__PURE__ */ (0, x.jsx)("option", {
				value: "",
				children: "— ברירת מחדל —"
			}),
			i ? null : /* @__PURE__ */ (0, x.jsxs)("option", {
				value: e,
				children: [e, " · מוגדר כעת"]
			}),
			n.map((e) => /* @__PURE__ */ (0, x.jsxs)("option", {
				value: e.id,
				children: [e.name || e.id, e.contextLength ? ` · ${Number(e.contextLength).toLocaleString()}` : ""]
			}, e.id))
		]
	});
}
function ne({ form: e, update: t, configStatus: n }) {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: j.section,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "OpenRouter"
			}), /* @__PURE__ */ (0, x.jsxs)("div", {
				style: j.card,
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					style: {
						display: "flex",
						alignItems: "center",
						gap: 8,
						marginBottom: 14
					},
					children: [/* @__PURE__ */ (0, x.jsx)(H, { ok: n?.openRouter }), /* @__PURE__ */ (0, x.jsx)("span", {
						style: {
							fontSize: 12.5,
							color: "var(--text-secondary)"
						},
						children: n?.openRouter ? "OpenRouter מוגדר" : "OpenRouter לא מוגדר"
					})]
				}), /* @__PURE__ */ (0, x.jsx)(B, {
					label: "OpenRouter API Key",
					value: e.secrets?.openRouterApiKey,
					onChange: (e) => t("secrets.openRouterApiKey", e),
					placeholder: "sk-or-...",
					hint: "השאר ריק כדי לשמור את הערך הקיים"
				})]
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "App Supabase"
			}), /* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					...j.card,
					display: "flex",
					flexDirection: "column",
					gap: 12
				},
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: 8
						},
						children: [/* @__PURE__ */ (0, x.jsx)(H, { ok: n?.supabase }), /* @__PURE__ */ (0, x.jsx)("span", {
							style: {
								fontSize: 12.5,
								color: "var(--text-secondary)"
							},
							children: n?.supabase ? "App Supabase מוגדר" : "App Supabase לא מוגדר"
						})]
					}),
					/* @__PURE__ */ (0, x.jsx)(M, {
						label: "Supabase URL",
						children: /* @__PURE__ */ (0, x.jsx)(I, {
							value: e.secrets?.supabaseUrl,
							onChange: (e) => t("secrets.supabaseUrl", e),
							placeholder: "https://xxxx.supabase.co"
						})
					}),
					/* @__PURE__ */ (0, x.jsx)(B, {
						label: "Service Role Key",
						value: e.secrets?.supabaseServiceRoleKey,
						onChange: (e) => t("secrets.supabaseServiceRoleKey", e),
						placeholder: "eyJ...",
						hint: "השאר ריק כדי לשמור את הערך הקיים"
					})
				]
			})] }),
			/* @__PURE__ */ (0, x.jsxs)(P, { children: [
				"המפתחות נשמרים בטבלת ",
				/* @__PURE__ */ (0, x.jsx)("code", {
					style: {
						background: "var(--surface-2)",
						padding: "1px 5px",
						borderRadius: 4,
						fontSize: 11.5,
						border: "1px solid var(--line)"
					},
					children: "agent_settings"
				}),
				" ב-Supabase. השאר שדות ריקים כדי לשמור את הערכים הקיימים."
			] })
		]
	});
}
function re({ agent: e, models: t, form: n, update: r }) {
	let i = n.models?.[e.key] || "", a = n.prompts?.[e.key] || "", o = n.ai?.[e.key] || {};
	return /* @__PURE__ */ (0, x.jsxs)("article", {
		id: `agent-settings-${e.key}`,
		tabIndex: -1,
		style: {
			...j.card,
			display: "flex",
			flexDirection: "column",
			gap: 10,
			...e.wide ? { gridColumn: "1 / -1" } : {}
		},
		children: [
			/* @__PURE__ */ (0, x.jsx)("header", {
				style: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "flex-start"
				},
				children: /* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("strong", {
					style: {
						fontSize: 14,
						color: "var(--text-primary)"
					},
					children: e.label
				}), /* @__PURE__ */ (0, x.jsx)("p", {
					style: {
						...j.hint,
						marginTop: 2
					},
					children: e.desc
				})] })
			}),
			/* @__PURE__ */ (0, x.jsx)(M, {
				label: "מודל",
				children: /* @__PURE__ */ (0, x.jsx)(te, {
					value: i,
					onChange: (t) => r(`models.${e.key}`, t),
					models: t
				})
			}),
			/* @__PURE__ */ (0, x.jsx)(V, {
				title: "פרומפט",
				children: /* @__PURE__ */ (0, x.jsx)(z, {
					value: a,
					rows: e.promptRows,
					onChange: (t) => r(`prompts.${e.key}`, t),
					placeholder: "פרומפט ברירת מחדל — השאר ריק כדי להשתמש בקבוע מ-prompts.js"
				})
			}),
			/* @__PURE__ */ (0, x.jsx)(V, {
				title: "הגדרות מודל",
				defaultOpen: !0,
				children: /* @__PURE__ */ (0, x.jsxs)("div", {
					style: {
						...j.grid3,
						marginTop: 8
					},
					children: [
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Temperature",
							info: w.temperature,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								value: o.temperature ?? 0,
								min: 0,
								max: 2,
								step: .05,
								onChange: (t) => r(`ai.${e.key}.temperature`, t)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Max Tokens",
							info: w.maxTokens,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								value: o.maxTokens ?? 4096,
								min: 16,
								max: 32e3,
								step: 50,
								onChange: (t) => r(`ai.${e.key}.maxTokens`, t)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Timeout (ms)",
							info: w.timeoutMs,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								value: o.timeoutMs ?? 9e4,
								min: 5e3,
								max: 18e4,
								step: 1e3,
								onChange: (t) => r(`ai.${e.key}.timeoutMs`, t)
							})
						})
					]
				})
			})
		]
	});
}
function ie({ models: e, form: t, update: n, onRefreshModels: r, modelStatus: i }) {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: j.section,
		children: [/* @__PURE__ */ (0, x.jsxs)("div", {
			style: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: 12,
				flexWrap: "wrap"
			},
			children: [/* @__PURE__ */ (0, x.jsx)(P, { children: "כל מה שמשפיע על תשובות הצ׳אט: מודלים, פרומפטים, הגדרות temperature ו-maxTokens לכל סוכן. השאר שדה ריק כדי להשתמש בפרומפט ברירת המחדל מ-prompts.js." }), /* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: 10,
					flexShrink: 0
				},
				children: [i && /* @__PURE__ */ (0, x.jsx)("span", {
					style: {
						fontSize: 12,
						color: "var(--text-muted)"
					},
					children: i
				}), /* @__PURE__ */ (0, x.jsxs)(we, {
					onClick: r,
					title: "רענן רשימת מודלים מ-OpenRouter",
					children: [/* @__PURE__ */ (0, x.jsx)(k, {
						path: A.reload,
						size: 14
					}), " רענן מודלים"]
				})]
			})]
		}), /* @__PURE__ */ (0, x.jsx)("div", {
			style: {
				display: "grid",
				gridTemplateColumns: "1fr 1fr",
				gap: 14
			},
			children: C.map((r) => /* @__PURE__ */ (0, x.jsx)(re, {
				agent: r,
				models: e,
				form: t,
				update: n
			}, r.key))
		})]
	});
}
var ae = [
	{
		key: "extraction",
		index: "01",
		title: "חילוץ חוזה",
		desc: "קורא את ה־PDF ומחלץ עובדות זמן, אבני דרך, תנאים והשלכות לעיון אנושי.",
		models: [["primaryModel", "מודל ראשי"], ["retryModel", "מודל חלופי"]],
		numbers: [
			[
				"temperature",
				"Temperature",
				0,
				1,
				.05,
				0
			],
			[
				"maxTokens",
				"Max tokens",
				512,
				16e3,
				256,
				4096
			],
			[
				"timeoutMs",
				"Timeout לקריאה (ms)",
				5e3,
				18e4,
				5e3,
				12e4
			],
			[
				"totalBudgetMs",
				"תקציב כולל (ms)",
				3e4,
				6e5,
				1e4,
				27e4
			],
			[
				"concurrency",
				"מקביליות chunks",
				1,
				6,
				1,
				3
			],
			[
				"maxChunkCharacters",
				"מקסימום תווים ל־chunk",
				1200,
				1e4,
				100,
				1e4
			],
			[
				"maxChunkPages",
				"מקסימום עמודים ל־chunk",
				1,
				10,
				1,
				5
			],
			[
				"repairTimeoutMs",
				"Timeout לתיקון (ms)",
				5e3,
				18e4,
				5e3,
				6e4
			]
		],
		prompts: [["systemPrompt", "פרומפט חילוץ ראשי"], ["repairPrompt", "פרומפט תיקון JSON"]]
	},
	{
		key: "enrichment",
		index: "02",
		title: "העשרת סעיפים",
		desc: "מסכם סעיפים מאומתים ומוסיף תגיות מבוקרות לצורך אחזור וחיפוש.",
		models: [["model", "מודל העשרה"]],
		numbers: [
			[
				"temperature",
				"Temperature",
				0,
				1,
				.05,
				0
			],
			[
				"maxTokensPerCall",
				"Tokens לקריאה",
				256,
				1600,
				100,
				1600
			],
			[
				"maxTotalModelTokens",
				"תקציב tokens כולל",
				1600,
				96e3,
				1e3,
				48e3
			],
			[
				"timeoutMs",
				"Timeout לקריאה (ms)",
				5e3,
				18e4,
				5e3,
				75e3
			],
			[
				"totalBudgetMs",
				"תקציב זמן כולל (ms)",
				3e4,
				6e5,
				1e4,
				18e4
			],
			[
				"concurrency",
				"מקביליות",
				1,
				4,
				1,
				2
			],
			[
				"maxRepairBatches",
				"מקסימום תיקוני batch",
				0,
				10,
				1,
				5
			],
			[
				"maxProviderRetries",
				"ניסיונות ספק נוספים",
				0,
				3,
				1,
				1
			]
		],
		prompts: [["systemPrompt", "פרומפט העשרת סעיפים"]]
	},
	{
		key: "relationships",
		index: "03",
		title: "קשרים סמנטיים",
		desc: "מסווג קשרים בין סעיפים ומעביר כל הצעה דרך בודק ספקני נפרד.",
		models: [["model", "מודל מסווג"], ["verifierModel", "מודל בודק"]],
		numbers: [
			[
				"temperature",
				"Temperature",
				0,
				1,
				.05,
				0
			],
			[
				"maxCandidates",
				"מקסימום זוגות",
				1,
				96,
				1,
				48
			],
			[
				"maxTokensPerCall",
				"Tokens למסווג",
				512,
				600,
				10,
				600
			],
			[
				"verifierMaxTokensPerCall",
				"Tokens לבודק",
				350,
				700,
				10,
				700
			],
			[
				"maxTotalModelTokens",
				"תקציב tokens כולל",
				1e3,
				6e4,
				1e3,
				2e4
			],
			[
				"timeoutMs",
				"Timeout לקריאה (ms)",
				5e3,
				18e4,
				5e3,
				75e3
			],
			[
				"totalBudgetMs",
				"תקציב זמן כולל (ms)",
				3e4,
				6e5,
				1e4,
				18e4
			],
			[
				"concurrency",
				"מקביליות",
				1,
				4,
				1,
				2
			],
			[
				"confidenceThreshold",
				"סף ביטחון",
				.5,
				.95,
				.01,
				.9
			],
			[
				"conflictConfidenceThreshold",
				"סף ביטחון לסתירה",
				.5,
				.98,
				.01,
				.9
			],
			[
				"maxProviderRetries",
				"ניסיונות ספק נוספים",
				0,
				3,
				1,
				1
			],
			[
				"maxRepairBatches",
				"תיקוני סיווג",
				0,
				5,
				1,
				1
			],
			[
				"maxVerificationRepairBatches",
				"תיקוני בדיקה",
				0,
				5,
				1,
				1
			]
		],
		prompts: [["systemPrompt", "פרומפט סיווג קשרים"], ["verifierPrompt", "פרומפט בודק קשרים"]]
	},
	{
		key: "decisions",
		index: "04",
		title: "נרמול החלטות",
		desc: "הופך קבוצות מועמדים שנבדקו להצעות החלטה חוזיות עקביות בעברית.",
		models: [["model", "מודל החלטות"]],
		numbers: [
			[
				"temperature",
				"Temperature",
				0,
				1,
				.05,
				0
			],
			[
				"maxTokensPerCall",
				"Tokens לקריאה",
				700,
				2200,
				100,
				1600
			],
			[
				"maxTotalModelTokens",
				"תקציב tokens כולל",
				2200,
				2e5,
				1e3,
				18e4
			],
			[
				"timeoutMs",
				"Timeout לקריאה (ms)",
				5e3,
				18e4,
				5e3,
				75e3
			],
			[
				"totalBudgetMs",
				"תקציב זמן כולל (ms)",
				3e4,
				6e5,
				1e4,
				3e5
			],
			[
				"concurrency",
				"מקביליות",
				1,
				3,
				1,
				3
			],
			[
				"maxProviderRetries",
				"ניסיונות ספק נוספים",
				0,
				1,
				1,
				1
			],
			[
				"maxRepairBatches",
				"מקסימום תיקוני batch",
				0,
				5,
				1,
				3
			],
			[
				"maxSplitFallbackCalls",
				"פיצולי fallback",
				0,
				20,
				1,
				8
			]
		],
		prompts: [["systemPrompt", "פרומפט נרמול החלטות"]]
	},
	{
		key: "autoReview",
		index: "05",
		title: "בדיקה אוטומטית",
		desc: "בודק עצמאי שמאשר רק החלטות העומדות גם במדיניות הדטרמיניסטית.",
		models: [["model", "מודל בודק החלטות"]],
		numbers: [
			[
				"temperature",
				"Temperature",
				0,
				1,
				.05,
				0
			],
			[
				"maxTokens",
				"Max tokens",
				512,
				8e3,
				100,
				3200
			],
			[
				"timeoutMs",
				"Timeout לקריאה (ms)",
				5e3,
				18e4,
				5e3,
				75e3
			],
			[
				"totalBudgetMs",
				"תקציב זמן כולל (ms)",
				3e4,
				6e5,
				1e4,
				3e5
			],
			[
				"batchSize",
				"החלטות בכל batch",
				1,
				12,
				1,
				4
			],
			[
				"concurrency",
				"מקביליות",
				1,
				4,
				1,
				2
			],
			[
				"maxRetries",
				"ניסיונות חוזרים",
				0,
				3,
				1,
				1
			]
		],
		prompts: [["systemPrompt", "פרומפט בודק החלטות"]]
	}
];
function oe({ stage: e, value: t, update: n, models: r }) {
	let i = `contractsAgent.${e.key}`;
	return /* @__PURE__ */ (0, x.jsxs)("article", {
		style: {
			...j.card,
			display: "flex",
			flexDirection: "column",
			gap: 14,
			borderTop: "3px solid var(--brand-500)",
			background: "linear-gradient(180deg, color-mix(in srgb, var(--brand-50) 45%, var(--surface)) 0, var(--surface) 92px)"
		},
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					display: "flex",
					alignItems: "flex-start",
					justifyContent: "space-between",
					gap: 12
				},
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					style: {
						display: "flex",
						gap: 11,
						alignItems: "flex-start"
					},
					children: [/* @__PURE__ */ (0, x.jsx)("span", {
						"aria-hidden": "true",
						style: {
							fontSize: 11,
							fontWeight: 800,
							letterSpacing: 1.2,
							color: "var(--brand-600, var(--brand-500))",
							border: "1px solid var(--brand-200, var(--line-strong))",
							borderRadius: 999,
							padding: "3px 7px"
						},
						children: e.index
					}), /* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h3", {
						style: {
							margin: 0,
							fontSize: 16,
							fontWeight: 780
						},
						children: e.title
					}), /* @__PURE__ */ (0, x.jsx)("p", {
						style: {
							...j.hint,
							marginTop: 5
						},
						children: e.desc
					})] })]
				}), /* @__PURE__ */ (0, x.jsx)(R, {
					label: "פעיל",
					checked: t.enabled !== !1,
					onChange: (e) => n(`${i}.enabled`, e)
				})]
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				style: e.models.length > 1 ? j.grid2 : void 0,
				children: e.models.map(([e, a]) => /* @__PURE__ */ (0, x.jsx)(M, {
					label: a,
					children: /* @__PURE__ */ (0, x.jsx)(te, {
						value: t[e] || "",
						onChange: (t) => n(`${i}.${e}`, t),
						models: r
					})
				}, e))
			}),
			/* @__PURE__ */ (0, x.jsx)(V, {
				title: "הגדרות מודל ותקציבים",
				defaultOpen: e.key === "extraction",
				children: /* @__PURE__ */ (0, x.jsx)("div", {
					style: {
						display: "grid",
						gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
						gap: 10
					},
					children: e.numbers.map(([e, r, a, o, s, c]) => /* @__PURE__ */ (0, x.jsx)(M, {
						label: r,
						children: /* @__PURE__ */ (0, x.jsx)(I, {
							type: "number",
							min: a,
							max: o,
							step: s,
							value: t[e] ?? c,
							onChange: (t) => n(`${i}.${e}`, t)
						})
					}, e))
				})
			}),
			e.prompts.map(([e, r]) => /* @__PURE__ */ (0, x.jsxs)(V, {
				title: r,
				children: [/* @__PURE__ */ (0, x.jsx)(z, {
					rows: 12,
					value: t[e] || "",
					onChange: (t) => n(`${i}.${e}`, t),
					placeholder: "ריק = פרומפט ברירת המחדל המאובטח שבקוד"
				}), /* @__PURE__ */ (0, x.jsx)("p", {
					style: {
						...j.hint,
						marginTop: 6
					},
					children: "הפרומפט נשמר בשרת. השאר ריק כדי לקבל עדכוני ברירת מחדל עתידיים."
				})]
			}, e))
		]
	});
}
function se({ models: e, form: t, update: n, configStatus: r }) {
	let i = t.contractsAgent || {};
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: j.section,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					...j.card,
					padding: "22px 24px",
					display: "grid",
					gridTemplateColumns: "minmax(0, 1fr) auto",
					gap: 20,
					alignItems: "center",
					borderInlineStart: "5px solid var(--brand-500)",
					background: "linear-gradient(115deg, color-mix(in srgb, var(--brand-50) 70%, var(--surface)) 0%, var(--surface) 58%)"
				},
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
					/* @__PURE__ */ (0, x.jsx)("p", {
						style: {
							margin: 0,
							fontSize: 11,
							fontWeight: 800,
							letterSpacing: 1.3,
							color: "var(--brand-600, var(--brand-500))"
						},
						children: "CONTRACTS PIPELINE"
					}),
					/* @__PURE__ */ (0, x.jsx)("h2", {
						style: {
							margin: "5px 0 7px",
							fontSize: 21,
							lineHeight: 1.25
						},
						children: "הגדרות סוכן החוזים"
					}),
					/* @__PURE__ */ (0, x.jsx)("p", {
						style: {
							...j.hint,
							maxWidth: 720
						},
						children: "שליטה מרכזית במודלים, פרומפטים, זמני המתנה ותקציבי הריצה של כל שלבי ניתוח החוזה. מודל ריק יורש את מודל Main או Lite המתאים."
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: 8,
							marginTop: 12,
							fontSize: 12.5,
							color: "var(--text-secondary)"
						},
						children: [/* @__PURE__ */ (0, x.jsx)(H, { ok: r?.openRouter }), r?.openRouter ? "OpenRouter מוגדר" : "נדרש מפתח OpenRouter בכרטיסיית חיבורים"]
					})
				] }), /* @__PURE__ */ (0, x.jsx)(R, {
					label: "הפעל סוכן חוזים",
					checked: i.enabled !== !1,
					onChange: (e) => n("contractsAgent.enabled", e)
				})]
			}),
			/* @__PURE__ */ (0, x.jsx)(P, { children: "הגדרות אלה משפיעות רק על קריאות המודל. הרשאות כתיבה, שערי rollout, אימות ראיות והצורך בסקירה אנושית נשארים נעולים ומאומתים בצד השרת." }),
			/* @__PURE__ */ (0, x.jsx)("div", {
				style: {
					display: "grid",
					gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
					gap: 14
				},
				children: ae.map((t) => /* @__PURE__ */ (0, x.jsx)(oe, {
					stage: t,
					value: i[t.key] || {},
					update: n,
					models: e
				}, t.key))
			})
		]
	});
}
function ce({ models: e, form: t, update: n }) {
	return e.filter((e) => e.id?.includes("embed") || e.id?.includes("text-embed")), /* @__PURE__ */ (0, x.jsxs)("div", {
		style: j.section,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "Embedding & Hybrid Search"
			}), /* @__PURE__ */ (0, x.jsx)("div", {
				style: j.card,
				children: /* @__PURE__ */ (0, x.jsxs)("div", {
					style: {
						...j.grid2,
						gap: 12
					},
					children: [
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Embedding Model",
							wide: !0,
							info: w.embeddingModel,
							children: /* @__PURE__ */ (0, x.jsx)(te, {
								value: t.models?.embedding,
								onChange: (e) => n("models.embedding", e),
								models: e
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Hybrid RPC Name",
							wide: !0,
							info: w.hybridRpcName,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								value: t.retrieval?.rpcName,
								onChange: (e) => n("retrieval.rpcName", e),
								placeholder: "hybrid_match_data_index_..."
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Hybrid Candidates",
							info: w.hybridCandidates,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								value: t.retrieval?.candidates ?? 40,
								min: 1,
								max: 200,
								onChange: (e) => n("retrieval.candidates", e)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Planner Candidates",
							info: w.plannerCandidates,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								value: t.retrieval?.plannerCandidates ?? 20,
								min: 1,
								max: 100,
								onChange: (e) => n("retrieval.plannerCandidates", e)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Alert Candidates",
							info: w.alertCandidates,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								value: t.retrieval?.alertCandidates ?? 20,
								min: 1,
								max: 100,
								onChange: (e) => n("retrieval.alertCandidates", e)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Reranker Top-K",
							info: w.rerankTopK,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								value: t.retrieval?.rerankTopK ?? 10,
								min: 1,
								max: 100,
								onChange: (e) => n("retrieval.rerankTopK", e)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Vector Weight",
							info: w.vectorWeight,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								value: t.retrieval?.vectorWeight ?? .65,
								min: 0,
								max: 1,
								step: .05,
								onChange: (e) => n("retrieval.vectorWeight", e)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Keyword Weight",
							info: w.keywordWeight,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								value: t.retrieval?.keywordWeight ?? .35,
								min: 0,
								max: 1,
								step: .05,
								onChange: (e) => n("retrieval.keywordWeight", e)
							})
						})
					]
				})
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [
				/* @__PURE__ */ (0, x.jsx)("p", {
					style: j.sectionTitle,
					children: "RAG Context"
				}),
				/* @__PURE__ */ (0, x.jsx)(P, { children: "קובע כמה מקורות וכמה טקסט מכל מקור נכנסים בפועל לתשובת ה-AI. השורות מצטמצמות לאורך המשפך: אחזור ראשוני → דירוג מחדש → context שנכנס לסוכן הראשי." }),
				/* @__PURE__ */ (0, x.jsx)("div", {
					style: {
						...j.card,
						marginTop: 10
					},
					children: /* @__PURE__ */ (0, x.jsxs)("div", {
						style: j.grid3,
						children: [
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "Context Records",
								info: w.ragContextRecordsLimit,
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: t.rag?.contextRecordsLimit ?? 12,
									min: 1,
									max: 50,
									onChange: (e) => n("rag.contextRecordsLimit", e)
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "Chunk Text Limit",
								info: w.ragChunkTextLimit,
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: t.rag?.chunkTextLimit ?? 1800,
									min: 100,
									max: 1e4,
									onChange: (e) => n("rag.chunkTextLimit", e)
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "Planner Extra Queries",
								info: w.ragPlannerExtraQueriesLimit,
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: t.rag?.plannerExtraQueriesLimit ?? 0,
									min: 0,
									max: 10,
									onChange: (e) => n("rag.plannerExtraQueriesLimit", e)
								})
							})
						]
					})
				})
			] }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [
				/* @__PURE__ */ (0, x.jsx)("p", {
					style: j.sectionTitle,
					children: "Graph Context"
				}),
				/* @__PURE__ */ (0, x.jsx)(P, { children: "קובע האם וכמה קשרים מגרף הפרויקט ייכנסו לשאלות RAG — קישורי לוח זמנים, קשרי ישויות ואיתותים." }),
				/* @__PURE__ */ (0, x.jsxs)("div", {
					style: {
						...j.card,
						marginTop: 10,
						display: "flex",
						flexDirection: "column",
						gap: 14
					},
					children: [
						/* @__PURE__ */ (0, x.jsxs)("div", {
							style: j.grid2,
							children: [/* @__PURE__ */ (0, x.jsx)(M, {
								label: "Graph Search Limit",
								info: w.graphSearchLimit,
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: t.graph?.searchLimit ?? 30,
									min: 1,
									max: 100,
									onChange: (e) => n("graph.searchLimit", e)
								})
							}), /* @__PURE__ */ (0, x.jsx)(M, {
								label: "Graph Context Limit",
								info: w.graphContextLimit,
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: t.graph?.contextLimit ?? 12,
									min: 1,
									max: 50,
									onChange: (e) => n("graph.contextLimit", e)
								})
							})]
						}),
						/* @__PURE__ */ (0, x.jsx)(R, {
							label: "להשתמש בגרף בתשובות צ׳אט",
							checked: t.graph?.enabled !== !1,
							onChange: (e) => n("graph.enabled", e),
							info: w.graphEnabled
						}),
						/* @__PURE__ */ (0, x.jsx)(R, {
							label: "להרחיב גרף בשאלות רשימה/חקירה",
							checked: t.graph?.expandedForListQuestions !== !1,
							onChange: (e) => n("graph.expandedForListQuestions", e),
							info: w.graphExpandedForListQuestions
						})
					]
				})
			] }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "Timeline"
			}), /* @__PURE__ */ (0, x.jsx)("div", {
				style: j.card,
				children: /* @__PURE__ */ (0, x.jsxs)("div", {
					style: j.grid2,
					children: [/* @__PURE__ */ (0, x.jsx)(M, {
						label: "Timeline Limit (rows)",
						info: w.timelineLimit,
						children: /* @__PURE__ */ (0, x.jsx)(I, {
							type: "number",
							value: t.retrieval?.timelineLimit ?? 1e3,
							min: 10,
							max: 1e4,
							onChange: (e) => n("retrieval.timelineLimit", e)
						})
					}), /* @__PURE__ */ (0, x.jsx)(M, {
						label: "Days Back",
						info: w.timelineDaysBack,
						children: /* @__PURE__ */ (0, x.jsx)(I, {
							type: "number",
							value: t.retrieval?.timelineDaysBack ?? 1825,
							min: 1,
							max: 36500,
							onChange: (e) => n("retrieval.timelineDaysBack", e)
						})
					})]
				})
			})] })
		]
	});
}
function le({ form: e, update: t, configStatus: n }) {
	let r = e.contentSource?.useAppSupabase === !0;
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: j.section,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					display: "flex",
					alignItems: "center",
					gap: 8
				},
				children: [/* @__PURE__ */ (0, x.jsx)(H, { ok: n?.contentSupabase }), /* @__PURE__ */ (0, x.jsx)("span", {
					style: {
						fontSize: 12.5,
						color: "var(--text-secondary)"
					},
					children: n?.contentSupabase ? "APP DATA מוגדר" : "APP DATA לא מוגדר — המערכת תשתמש ב-App Supabase"
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					...j.card,
					display: "flex",
					flexDirection: "column",
					gap: 12
				},
				children: [
					/* @__PURE__ */ (0, x.jsx)(R, {
						label: "השתמש ב-App Supabase של MAIN",
						checked: r,
						onChange: (e) => t("contentSource.useAppSupabase", e)
					}),
					/* @__PURE__ */ (0, x.jsx)(M, {
						label: "APP DATA Supabase URL",
						children: /* @__PURE__ */ (0, x.jsx)(I, {
							value: e.contentSource?.supabaseUrl,
							onChange: (e) => t("contentSource.supabaseUrl", e),
							placeholder: "https://content-project.supabase.co",
							disabled: r
						})
					}),
					/* @__PURE__ */ (0, x.jsx)(B, {
						label: "Service Role Key",
						value: e.contentSource?.supabaseServiceRoleKey,
						onChange: (e) => t("contentSource.supabaseServiceRoleKey", e),
						placeholder: "sb_secret_...",
						disabled: r
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						style: j.grid2,
						children: [
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "Hybrid RPC Name",
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									value: e.contentSource?.hybridRpcName,
									onChange: (e) => t("contentSource.hybridRpcName", e),
									placeholder: "hybrid_match_data_index..."
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "Index Table",
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									value: e.contentSource?.indexTable,
									onChange: (e) => t("contentSource.indexTable", e),
									placeholder: "data_index_embeddings_gf"
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "Alerts Table",
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									value: e.contentSource?.alertsTable,
									onChange: (e) => t("contentSource.alertsTable", e),
									placeholder: "alerts_embeddings_gf"
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "Alerts RPC Name",
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									value: e.contentSource?.alertsRpcName,
									onChange: (e) => t("contentSource.alertsRpcName", e),
									placeholder: "match_alerts_embeddings_gf"
								})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsx)(P, { children: "APP DATA הוא פרויקט KAPAIM ב-Supabase ומשמש את כל סוכני המידע, RAG, timeline, alerts ו-Schedule. כשהמתג פעיל, הכתובת והמפתח נלקחים מחיבור App Supabase של MAIN." })
		]
	});
}
function ue({ form: e, update: t }) {
	let n = Object.keys(e.tools || {});
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: j.section,
		children: [
			/* @__PURE__ */ (0, x.jsx)(P, { children: "כתובת ה-n8n Base URL משמשת בסיס לכל ה-webhooks. כתובות ספציפיות לכלי עוקפות את ה-Base URL עבור אותו כלי בלבד. אם אין שימוש ב-n8n ניתן להשאיר ריק." }),
			/* @__PURE__ */ (0, x.jsx)("div", {
				style: j.card,
				children: /* @__PURE__ */ (0, x.jsx)(M, {
					label: "n8n Base URL",
					hint: "כתובת ה-n8n instance שממנה נקראים ה-webhooks",
					children: /* @__PURE__ */ (0, x.jsx)(I, {
						value: e.n8nBaseUrl,
						onChange: (e) => t("n8nBaseUrl", e),
						placeholder: "https://your-n8n.cloud/webhook"
					})
				})
			}),
			n.length > 0 && /* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "כתובות כלים"
			}), /* @__PURE__ */ (0, x.jsx)("div", {
				style: {
					...j.card,
					display: "flex",
					flexDirection: "column",
					gap: 10
				},
				children: n.map((n) => /* @__PURE__ */ (0, x.jsx)(M, {
					label: n,
					children: /* @__PURE__ */ (0, x.jsx)(I, {
						value: e.tools[n],
						onChange: (e) => t(`tools.${n}`, e),
						placeholder: `Override URL for ${n}`
					})
				}, n))
			})] })
		]
	});
}
function de({ form: e, update: t }) {
	let n = e.memory || {}, [r, i] = (0, b.useState)({
		memoryItems: 0,
		sessions: 0,
		lastUpdatedAt: null,
		mode: "session_only"
	}), [a, o] = (0, b.useState)(""), s = (0, b.useCallback)(() => {
		E("/api/memory/stats").then(i).catch(() => i((e) => ({
			...e,
			degraded: !0
		})));
	}, []);
	(0, b.useEffect)(() => {
		s();
	}, [s]);
	let c = async () => {
		let e = localStorage.getItem("sessionId");
		if (!e) return o("לא נמצאה שיחה נוכחית בדפדפן.");
		if (window.confirm("למחוק את סיכום הזיכרון של השיחה הנוכחית? היסטוריית ההודעות עצמה לא תימחק.")) try {
			await E(`/api/memory/session/${encodeURIComponent(e)}`, { method: "DELETE" }), o("זיכרון השיחה הנוכחית נמחק."), s();
		} catch {
			o("לא נמצא זיכרון שיחה למחיקה או שהמחיקה נכשלה.");
		}
	}, l = async () => {
		if (window.confirm("פעולה זו תמחק את כל הזיכרונות האישיים ואת כל סיכומי השיחות שלך. לא ניתן לבטל אותה. להמשיך?")) {
			if (window.prompt("לאישור סופי, הקלד DELETE_ALL_MEMORY") !== "DELETE_ALL_MEMORY") return o("המחיקה בוטלה — טקסט האישור לא תאם.");
			try {
				await E("/api/memory/me", {
					method: "DELETE",
					body: { confirm: "DELETE_ALL_MEMORY" }
				}), o("כל הזיכרון האישי נמחק."), s();
			} catch {
				o("מחיקת הזיכרון האישי נכשלה.");
			}
		}
	};
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: j.section,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					...j.card,
					borderInlineStart: "4px solid var(--brand-500)"
				},
				children: [/* @__PURE__ */ (0, x.jsx)("p", {
					style: {
						margin: 0,
						fontSize: 14,
						fontWeight: 700
					},
					children: "זיכרון שיחה אינו Cache"
				}), /* @__PURE__ */ (0, x.jsx)("p", {
					style: {
						...j.hint,
						marginTop: 7
					},
					children: "הזיכרון שומר הקשר, סיכומי שיחה והעדפות משתמש ב־Supabase. ה־Cache רק מאיץ פעולות חוזרות, מותר למחיקה בכל רגע ואינו מקור להקשר שיחה."
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [
				/* @__PURE__ */ (0, x.jsx)("p", {
					style: j.sectionTitle,
					children: "מצב וסטטיסטיקה"
				}),
				/* @__PURE__ */ (0, x.jsxs)("div", {
					style: { ...j.grid3 },
					children: [
						/* @__PURE__ */ (0, x.jsx)(fe, {
							label: "זיכרונות אישיים",
							value: r.memoryItems ?? 0
						}),
						/* @__PURE__ */ (0, x.jsx)(fe, {
							label: "שיחות עם סיכום",
							value: r.sessions ?? 0
						}),
						/* @__PURE__ */ (0, x.jsx)(fe, {
							label: "עדכון אחרון",
							value: r.lastUpdatedAt ? new Date(r.lastUpdatedAt).toLocaleString("he-IL") : "—"
						})
					]
				}),
				/* @__PURE__ */ (0, x.jsxs)("p", {
					style: {
						...j.hint,
						marginTop: 8
					},
					children: [
						"מצב נוכחי: ",
						r.mode === "user_and_session" ? "זיכרון משתמש + שיחה" : "זיכרון שיחה בלבד",
						r.degraded ? " · שירות הזיכרון לא זמין כרגע" : ""
					]
				})
			] }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "הגדרות כלליות"
			}), /* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					...j.card,
					display: "flex",
					flexDirection: "column",
					gap: 14
				},
				children: [
					/* @__PURE__ */ (0, x.jsx)(R, {
						label: "להפעיל זיכרון",
						checked: n.enabled !== !1,
						onChange: (e) => t("memory.enabled", e)
					}),
					/* @__PURE__ */ (0, x.jsx)(R, {
						label: "זיכרון בין שיחות",
						checked: n.crossSessionEnabled !== !1,
						onChange: (e) => t("memory.crossSessionEnabled", e)
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						style: j.grid3,
						children: [
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "מדיניות כתיבה",
								children: /* @__PURE__ */ (0, x.jsxs)(L, {
									value: n.writePolicy || "hybrid",
									onChange: (e) => t("memory.writePolicy", e),
									children: [
										/* @__PURE__ */ (0, x.jsx)("option", {
											value: "explicit",
											children: "רק בקשת ״זכור״"
										}),
										/* @__PURE__ */ (0, x.jsx)("option", {
											value: "automatic",
											children: "אוטומטית בלבד"
										}),
										/* @__PURE__ */ (0, x.jsx)("option", {
											value: "hybrid",
											children: "היברידית — מומלץ"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "סף למידה אוטומטית",
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: n.autoLearnMinConfidence ?? .85,
									min: 0,
									max: 1,
									step: .01,
									onChange: (e) => t("memory.autoLearnMinConfidence", e)
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "רענון סיכום בכל N תורות",
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: n.summaryRefreshEveryTurns ?? 4,
									min: 1,
									max: 50,
									onChange: (e) => t("memory.summaryRefreshEveryTurns", e)
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "שמירה (ימים)",
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: n.retentionDays ?? 365,
									min: 1,
									max: 3650,
									onChange: (e) => t("memory.retentionDays", e)
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "מקסימום פריטים למשתמש",
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: n.maxItemsPerUser ?? 1e3,
									min: 1,
									max: 1e4,
									onChange: (e) => t("memory.maxItemsPerUser", e)
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "תורות ל־Classifier",
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: n.routingRecentTurns ?? 4,
									min: 0,
									max: 20,
									onChange: (e) => t("memory.routingRecentTurns", e)
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "תקציב טוקנים לניתוב",
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: n.routingTokenBudget ?? 1200,
									min: 100,
									max: 8e3,
									step: 100,
									onChange: (e) => t("memory.routingTokenBudget", e)
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "מודל Embedding",
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									value: "openai/text-embedding-3-large",
									onChange: () => {},
									disabled: !0
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "ממדי Embedding",
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									value: "3072",
									onChange: () => {},
									disabled: !0
								})
							})
						]
					})
				]
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				style: j.grid2,
				children: [/* @__PURE__ */ (0, x.jsx)(pe, {
					agent: "main",
					title: "Main Agent",
					memory: n,
					update: t
				}), /* @__PURE__ */ (0, x.jsx)(pe, {
					agent: "lite",
					title: "Lite Agent",
					memory: n,
					update: t
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "מחיקת נתונים"
			}), /* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					...j.card,
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					flexWrap: "wrap",
					gap: 12
				},
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
						style: {
							margin: 0,
							fontWeight: 700,
							fontSize: 13
						},
						children: "שליטה בזיכרון האישי"
					}), /* @__PURE__ */ (0, x.jsx)("p", {
						style: {
							...j.hint,
							marginTop: 5
						},
						children: "מחיקת session אינה מוחקת הודעות. מחיקה מלאה מסירה זיכרונות אישיים וסיכומי שיחות."
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						style: {
							display: "flex",
							gap: 8,
							flexWrap: "wrap"
						},
						children: [/* @__PURE__ */ (0, x.jsx)(we, {
							onClick: c,
							children: "מחק זיכרון שיחה נוכחית"
						}), /* @__PURE__ */ (0, x.jsx)(we, {
							variant: "danger",
							onClick: l,
							children: "מחק את כל הזיכרון שלי"
						})]
					}),
					a && /* @__PURE__ */ (0, x.jsx)("p", {
						role: "status",
						style: {
							...j.hint,
							width: "100%"
						},
						children: a
					})
				]
			})] })
		]
	});
}
function fe({ label: e, value: t }) {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: {
			...j.card,
			padding: "14px 16px"
		},
		children: [/* @__PURE__ */ (0, x.jsx)("p", {
			style: {
				...j.hint,
				marginBottom: 5
			},
			children: e
		}), /* @__PURE__ */ (0, x.jsx)("strong", {
			style: {
				fontSize: 18,
				fontWeight: 750
			},
			children: t
		})]
	});
}
function pe({ agent: e, title: t, memory: n, update: r }) {
	let i = n.agents?.[e] || {}, a = `memory.agents.${e}`, o = Number(i.semanticWeight || 0) + Number(i.recencyWeight || 0) + Number(i.importanceWeight || 0);
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: {
			...j.card,
			display: "flex",
			flexDirection: "column",
			gap: 14
		},
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					gap: 10
				},
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
					style: {
						margin: 0,
						fontSize: 15,
						fontWeight: 750
					},
					children: t
				}), /* @__PURE__ */ (0, x.jsx)("p", {
					style: {
						...j.hint,
						marginTop: 3
					},
					children: "תקציב ושליפה עצמאיים"
				})] }), /* @__PURE__ */ (0, x.jsx)(R, {
					label: "פעיל",
					checked: i.enabled !== !1,
					onChange: (e) => r(`${a}.enabled`, e)
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				style: j.grid2,
				children: [
					/* @__PURE__ */ (0, x.jsx)(M, {
						label: "Recent Turns",
						children: /* @__PURE__ */ (0, x.jsx)(I, {
							type: "number",
							value: i.recentTurns ?? (e === "main" ? 6 : 8),
							min: 0,
							max: 30,
							onChange: (e) => r(`${a}.recentTurns`, e)
						})
					}),
					/* @__PURE__ */ (0, x.jsx)(M, {
						label: "Context Token Budget",
						children: /* @__PURE__ */ (0, x.jsx)(I, {
							type: "number",
							value: i.contextTokenBudget ?? (e === "main" ? 3e3 : 4e3),
							min: 200,
							max: 16e3,
							step: 100,
							onChange: (e) => r(`${a}.contextTokenBudget`, e)
						})
					}),
					/* @__PURE__ */ (0, x.jsx)(M, {
						label: "Semantic Top K",
						children: /* @__PURE__ */ (0, x.jsx)(I, {
							type: "number",
							value: i.semanticTopK ?? (e === "main" ? 6 : 4),
							min: 0,
							max: 30,
							onChange: (e) => r(`${a}.semanticTopK`, e)
						})
					}),
					/* @__PURE__ */ (0, x.jsx)(M, {
						label: "Similarity Threshold",
						children: /* @__PURE__ */ (0, x.jsx)(I, {
							type: "number",
							value: i.similarityThreshold ?? (e === "main" ? .72 : .7),
							min: 0,
							max: 1,
							step: .01,
							onChange: (e) => r(`${a}.similarityThreshold`, e)
						})
					}),
					/* @__PURE__ */ (0, x.jsx)(M, {
						label: "Semantic Weight",
						children: /* @__PURE__ */ (0, x.jsx)(I, {
							type: "number",
							value: i.semanticWeight ?? (e === "main" ? .7 : .65),
							min: 0,
							max: 1,
							step: .05,
							onChange: (e) => r(`${a}.semanticWeight`, e)
						})
					}),
					/* @__PURE__ */ (0, x.jsx)(M, {
						label: "Recency Weight",
						children: /* @__PURE__ */ (0, x.jsx)(I, {
							type: "number",
							value: i.recencyWeight ?? (e === "main" ? .15 : .2),
							min: 0,
							max: 1,
							step: .05,
							onChange: (e) => r(`${a}.recencyWeight`, e)
						})
					}),
					/* @__PURE__ */ (0, x.jsx)(M, {
						label: "Importance Weight",
						children: /* @__PURE__ */ (0, x.jsx)(I, {
							type: "number",
							value: i.importanceWeight ?? .15,
							min: 0,
							max: 1,
							step: .05,
							onChange: (e) => r(`${a}.importanceWeight`, e)
						})
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsx)(R, {
				label: "להשתמש בסיכום שיחה",
				checked: i.useSessionSummary !== !1,
				onChange: (e) => r(`${a}.useSessionSummary`, e)
			}),
			/* @__PURE__ */ (0, x.jsx)(R, {
				label: "להשתמש בזיכרון ארוך טווח",
				checked: i.useLongTermMemory !== !1,
				onChange: (e) => r(`${a}.useLongTermMemory`, e)
			}),
			/* @__PURE__ */ (0, x.jsxs)("p", {
				style: {
					...j.hint,
					color: Math.abs(o - 1) < .001 ? "var(--text-muted)" : "var(--danger)"
				},
				children: [
					"סכום משקלים: ",
					o.toFixed(2),
					Math.abs(o - 1) < .001 ? "" : " — מומלץ שסכום המשקלים יהיה 1.00"
				]
			})
		]
	});
}
function me({ form: e, update: t }) {
	let n = e.toolsRuntime || {}, r = e.ai?.alert || {}, i = e.cache || {}, a = i.provider || "memory";
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: j.section,
		children: [
			/* @__PURE__ */ (0, x.jsx)(P, { children: "שולט בהפעלת כלים חיצוניים, סוכן ההתראות וה-Cache — בלי לשנות את כתובות ה-webhooks." }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "כלי N8N — ריצה"
			}), /* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					...j.card,
					display: "flex",
					flexDirection: "column",
					gap: 14
				},
				children: [
					/* @__PURE__ */ (0, x.jsx)(R, {
						label: "להפעיל כלי N8N",
						checked: n.enabled !== !1,
						onChange: (e) => t("toolsRuntime.enabled", e),
						info: w.toolsEnabled
					}),
					/* @__PURE__ */ (0, x.jsx)(R, {
						label: "להפעיל Alert Agent",
						checked: n.alertAgentEnabled !== !1,
						onChange: (e) => t("toolsRuntime.alertAgentEnabled", e),
						info: w.toolsAlertAgentEnabled
					}),
					/* @__PURE__ */ (0, x.jsx)(R, {
						label: "להפעיל בדיקת בטיחות מוקדמת",
						checked: n.safetyPrecheckEnabled !== !1,
						onChange: (e) => t("toolsRuntime.safetyPrecheckEnabled", e),
						info: w.toolsSafetyPrecheckEnabled
					}),
					/* @__PURE__ */ (0, x.jsx)(M, {
						label: "Parallel Tool Calls Limit",
						info: w.toolsParallelLimit,
						children: /* @__PURE__ */ (0, x.jsx)(I, {
							type: "number",
							value: n.parallelLimit ?? 6,
							min: 1,
							max: 20,
							onChange: (e) => t("toolsRuntime.parallelLimit", e)
						})
					})
				]
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "סוכן Alert — הגדרות מודל"
			}), /* @__PURE__ */ (0, x.jsx)("div", {
				style: { ...j.card },
				children: /* @__PURE__ */ (0, x.jsxs)("div", {
					style: j.grid3,
					children: [
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Temperature",
							info: w.alertTemperature,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								value: r.temperature ?? 0,
								min: 0,
								max: 2,
								step: .05,
								onChange: (e) => t("ai.alert.temperature", e)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Max Tokens",
							info: w.alertMaxTokens,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								value: r.maxTokens ?? 4096,
								min: 16,
								max: 32e3,
								step: 50,
								onChange: (e) => t("ai.alert.maxTokens", e)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Timeout (ms)",
							info: w.alertTimeoutMs,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								value: r.timeoutMs ?? 9e4,
								min: 5e3,
								max: 18e4,
								step: 1e3,
								onChange: (e) => t("ai.alert.timeoutMs", e)
							})
						})
					]
				})
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "Cache"
			}), /* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					...j.card,
					display: "flex",
					flexDirection: "column",
					gap: 14
				},
				children: [
					/* @__PURE__ */ (0, x.jsx)(R, {
						label: "להפעיל Cache",
						checked: i.enabled !== !1,
						onChange: (e) => t("cache.enabled", e),
						info: w.cacheEnabled
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						style: j.grid2,
						children: [/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Cache Provider",
							info: w.cacheProvider,
							children: /* @__PURE__ */ (0, x.jsxs)(L, {
								value: a,
								onChange: (e) => t("cache.provider", e),
								children: [
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "memory",
										children: "Memory — פיתוח"
									}),
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "redis",
										children: "Redis — Production"
									}),
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "none",
										children: "ללא Cache"
									})
								]
							})
						}), /* @__PURE__ */ (0, x.jsx)(M, {
							label: "Memory Max Entries",
							info: w.cacheMemoryMaxEntries,
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								value: i.memoryMaxEntries ?? 1e4,
								min: 100,
								max: 1e6,
								step: 100,
								onChange: (e) => t("cache.memoryMaxEntries", e)
							})
						})]
					}),
					/* @__PURE__ */ (0, x.jsx)(B, {
						label: "Redis URL",
						value: i.redisUrl,
						onChange: (e) => t("cache.redisUrl", e),
						placeholder: "redis://default:password@host:6379",
						hint: "השאר ריק כדי לשמור את הערך הקיים",
						info: w.cacheRedisUrl
					})
				]
			})] })
		]
	});
}
function he({ form: e, onApplyPreset: t, onSavePreset: n }) {
	let [r, i] = (0, b.useState)(""), [a, o] = (0, b.useState)(""), s = e.presets || [], c = s.find((e) => e.name === r);
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: j.section,
		children: [
			/* @__PURE__ */ (0, x.jsx)(P, { children: "בחירה מהירה של תצורות מוכנות. טעינת פריסט מעדכנת את הטופס בלבד — לחץ \"שמור\" כדי לכתוב ל-Supabase." }),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				style: j.card,
				children: [/* @__PURE__ */ (0, x.jsx)("p", {
					style: j.sectionTitle,
					children: "בחר פריסט"
				}), /* @__PURE__ */ (0, x.jsxs)("div", {
					style: {
						display: "flex",
						flexDirection: "column",
						gap: 10
					},
					children: [
						/* @__PURE__ */ (0, x.jsxs)(L, {
							value: r,
							onChange: i,
							children: [/* @__PURE__ */ (0, x.jsx)("option", {
								value: "",
								children: "— בחר פריסט —"
							}), s.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
								value: e.name,
								children: e.name
							}, e.name))]
						}),
						c && /* @__PURE__ */ (0, x.jsx)("p", {
							style: {
								...j.hint,
								background: "var(--surface-3)",
								padding: "8px 12px",
								borderRadius: "var(--r)",
								border: "1px solid var(--line)"
							},
							children: c.description || "אין תיאור לפריסט זה."
						}),
						/* @__PURE__ */ (0, x.jsx)(we, {
							onClick: () => r && t(r),
							disabled: !r,
							children: "טען פריסט"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				style: j.card,
				children: [/* @__PURE__ */ (0, x.jsx)("p", {
					style: j.sectionTitle,
					children: "שמור פריסט חדש"
				}), /* @__PURE__ */ (0, x.jsxs)("div", {
					style: {
						display: "flex",
						gap: 8
					},
					children: [/* @__PURE__ */ (0, x.jsx)(I, {
						value: a,
						onChange: o,
						placeholder: "שם לפריסט חדש..."
					}), /* @__PURE__ */ (0, x.jsx)(we, {
						variant: "primary",
						disabled: !a.trim(),
						style: { whiteSpace: "nowrap" },
						onClick: () => {
							a.trim() && (n(a.trim()), o(""));
						},
						children: "שמור"
					})]
				})]
			})
		]
	});
}
function ge({ form: e, update: t }) {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: j.section,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "אזור זמן"
			}), /* @__PURE__ */ (0, x.jsx)("div", {
				style: j.card,
				children: /* @__PURE__ */ (0, x.jsx)(M, {
					label: "אזור זמן",
					hint: "אזור הזמן משפיע על כל שאלות הזמן שנשאלות בסוכן",
					children: /* @__PURE__ */ (0, x.jsx)(L, {
						value: e.timezone,
						onChange: (e) => t("timezone", e),
						children: T.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
							value: e,
							children: e
						}, e))
					})
				})
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "Knowledge Base Vocabulary"
			}), /* @__PURE__ */ (0, x.jsx)("div", {
				style: j.card,
				children: /* @__PURE__ */ (0, x.jsx)(M, {
					label: "מילות מפתח שמפעילות את Knowledge Base Agent",
					hint: "כאשר אחת מהמילים מופיעה בשאלת המשתמש, המערכת תפעיל את Professional Knowledge Agent",
					children: /* @__PURE__ */ (0, x.jsx)(z, {
						value: e.knowledge?.triggerKeywords,
						rows: 6,
						onChange: (e) => t("knowledge.triggerKeywords", e),
						placeholder: "חסמים\nסיכונים\nתלויות"
					})
				})
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [
				/* @__PURE__ */ (0, x.jsx)("p", {
					style: j.sectionTitle,
					children: "Knowledge Base — הגדרות מתקדמות"
				}),
				/* @__PURE__ */ (0, x.jsx)(P, { children: "שולט בכמה ידע מקומי נכנס לתכנון החיפוש המקצועי." }),
				/* @__PURE__ */ (0, x.jsx)("div", {
					style: {
						...j.card,
						marginTop: 10
					},
					children: /* @__PURE__ */ (0, x.jsxs)("div", {
						style: j.grid3,
						children: [
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "Knowledge Agent Limit",
								info: w.knowledgeAgentLimit,
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: e.knowledge?.agentLimit ?? 2,
									min: 1,
									max: 5,
									onChange: (e) => t("knowledge.agentLimit", e)
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "Knowledge Top K",
								info: w.knowledgeTopK,
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: e.knowledge?.topK ?? 4,
									min: 1,
									max: 20,
									onChange: (e) => t("knowledge.topK", e)
								})
							}),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "Knowledge Chunk Size",
								info: w.knowledgeChunkSize,
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									value: e.knowledge?.chunkSize ?? 1800,
									min: 300,
									max: 6e3,
									step: 100,
									onChange: (e) => t("knowledge.chunkSize", e)
								})
							})
						]
					})
				})
			] })
		]
	});
}
var _e = [
	{
		key: "timeFilter",
		label: "מסנן קשר לזמן",
		desc: "שכבה מקדימה לבדיקה קבוצתית בלבד; דילוג בטוח על התראות שאינן קשורות לזמן או ללו״ז."
	},
	{
		key: "extractor",
		label: "חילוץ אירוע",
		desc: "ממיר את ההתראה למבנה עובדתי קשיח."
	},
	{
		key: "matcher",
		label: "התאמה מקצועית",
		desc: "בודק התאמה לתחום, מיקום וסוג העבודה."
	},
	{
		key: "validator",
		label: "בקרת לוח זמנים",
		desc: "בודק תאריכים, היררכיה וסתירות בלו״ז."
	},
	{
		key: "judge",
		label: "שופט",
		desc: "מופעל רק בעמימות, מחלוקת או קרבה לסף."
	},
	{
		key: "embedding",
		label: "Embeddings",
		desc: "מוסיף דירוג סמנטי למועמדים הראשונים."
	}
], ve = [
	["lexical", "חיפוש מילולי"],
	["semantic", "חיפוש סמנטי"],
	["temporal", "התאמה בזמן"],
	["hierarchy", "היררכיית Gantt"],
	["historical", "שיוכים מאושרים קודמים"],
	["projectRag", "RAG פרויקטלי (ניסיוני)"]
], ye = [
	["semantic", "סמנטיקה"],
	["lexical", "מילים"],
	["temporal", "זמן"],
	["hierarchy", "היררכיה"],
	["historical", "היסטוריה"],
	["modelConsensus", "הסכמת מודלים"]
];
function be(e) {
	if (!e) return "טרם פורסם";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? String(e) : new Intl.DateTimeFormat("he-IL", {
		dateStyle: "medium",
		timeStyle: "short"
	}).format(t);
}
function xe(e) {
	let t = String(e || "");
	if (!t) return "לא זמין";
	let n = t.includes(":") ? t.slice(t.lastIndexOf(":") + 1) : t;
	return n.length > 18 ? `${n.slice(0, 10)}…${n.slice(-6)}` : n;
}
function Se({ form: e, update: t, models: n, scheduleAgentMeta: r }) {
	let i = e.scheduleAssignmentAgent || {}, [a, o] = (0, b.useState)(null), [s, c] = (0, b.useState)({
		projectId: "",
		sourceId: "",
		busy: !1,
		result: null,
		error: ""
	}), l = Object.values(i.weights || {}).reduce((e, t) => e + (Number(t) || 0), 0), u = r?.persisted ? "פורסם ב-Supabase" : "ברירת מחדל מהקוד", d = async () => {
		try {
			o(await E("/api/settings/schedule-assignment-agent/validate", {
				method: "POST",
				body: { settings: i }
			}));
		} catch {
			o({
				ok: !1,
				errors: ["בדיקת ההגדרה נכשלה בשרת."],
				warnings: []
			});
		}
	}, f = async () => {
		c((e) => ({
			...e,
			busy: !0,
			result: null,
			error: ""
		}));
		try {
			let e = await E("/api/settings/schedule-assignment-agent/dry-run", {
				method: "POST",
				body: {
					projectId: s.projectId.trim(),
					sourceId: s.sourceId.trim()
				}
			});
			c((t) => ({
				...t,
				busy: !1,
				result: e
			}));
		} catch {
			c((e) => ({
				...e,
				busy: !1,
				error: "ה־dry-run נכשל. שמור קודם את ההגדרות ובדוק שהפרויקט וההתראה קיימים."
			}));
		}
	};
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: j.section,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				"data-schedule-agent-publication": !0,
				style: {
					...j.card,
					display: "grid",
					gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
					gap: 14,
					borderColor: r?.persisted ? "var(--success-border)" : "var(--warning-border, var(--line))",
					background: r?.persisted ? "var(--success-bg)" : "var(--surface-2)"
				},
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("small", {
						style: j.hint,
						children: "סטטוס פעיל"
					}), /* @__PURE__ */ (0, x.jsx)("strong", {
						style: {
							display: "block",
							marginTop: 4
						},
						children: u
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("small", {
						style: j.hint,
						children: "גרסת פרומפטים"
					}), /* @__PURE__ */ (0, x.jsx)("strong", {
						dir: "ltr",
						style: {
							display: "block",
							marginTop: 4,
							textAlign: "right",
							overflowWrap: "anywhere"
						},
						children: i.version || "לא הוגדרה"
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("small", {
						style: j.hint,
						children: "פורסם לאחרונה"
					}), /* @__PURE__ */ (0, x.jsx)("strong", {
						style: {
							display: "block",
							marginTop: 4
						},
						children: be(i.publishedAt)
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						title: r?.snapshotId || "",
						children: [/* @__PURE__ */ (0, x.jsx)("small", {
							style: j.hint,
							children: "Configuration snapshot"
						}), /* @__PURE__ */ (0, x.jsx)("strong", {
							dir: "ltr",
							style: {
								display: "block",
								marginTop: 4,
								textAlign: "right"
							},
							children: xe(r?.snapshotId)
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsx)(P, { children: "זהו מנגנון מבוקר לכל שורה. בריצה קבוצתית ניתן להפעיל מסנן זמן מקדים; לחיצה ידנית על שורה תמיד מריצה את התהליך המלא. המודלים מציעים ומנמקים בלבד ורכיב המדיניות בשרת הוא היחיד שרשאי לכתוב קשר." }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "הפעלה והכרעה"
			}), /* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					...j.card,
					display: "flex",
					flexDirection: "column",
					gap: 16
				},
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					style: {
						display: "flex",
						flexWrap: "wrap",
						gap: 22
					},
					children: [/* @__PURE__ */ (0, x.jsx)(R, {
						label: "הפעל סוכן שיוך",
						checked: i.enabled !== !1,
						onChange: (e) => t("scheduleAssignmentAgent.enabled", e)
					}), /* @__PURE__ */ (0, x.jsx)(R, {
						label: "אפשר שיוך אוטומטי לאחר לחיצה",
						checked: i.autoAssignmentEnabled === !0,
						onChange: (e) => t("scheduleAssignmentAgent.autoAssignmentEnabled", e)
					})]
				}), /* @__PURE__ */ (0, x.jsxs)("div", {
					style: j.grid3,
					children: [
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "סף הסתברות מכוילת לשיוך (%)",
							hint: Number(i.autoAssignmentThreshold) < 85 ? "אזהרה: סף נמוך מ־85% מגדיל סיכון לשיוך שגוי. הסף אינו פעיל ללא ארטיפקט כיול תקף." : "ברירת המחדל: 90%. הסף אינו פעיל ללא ארטיפקט כיול תקף.",
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								min: 50,
								max: 100,
								value: i.autoAssignmentThreshold ?? 90,
								onChange: (e) => t("scheduleAssignmentAgent.autoAssignmentThreshold", e)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "פער מהמועמד השני",
							hint: "ברירת המחדל: 12 נקודות.",
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								min: 0,
								max: 100,
								value: i.minimumRunnerUpMargin ?? 12,
								onChange: (e) => t("scheduleAssignmentAgent.minimumRunnerUpMargin", e)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "סף להצגת הצעה",
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								min: 0,
								max: 100,
								value: i.suggestionThreshold ?? 45,
								onChange: (e) => t("scheduleAssignmentAgent.suggestionThreshold", e)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "סף ביטחון לדילוג במסנן זמן (%)",
							hint: "רק תשובת „לא קשור לזמן” מעל סף זה תדלג על ההתראה. כשל או ספק ממשיכים לבדיקה המלאה.",
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								min: 50,
								max: 100,
								value: i.timeFilterConfidenceThreshold ?? 80,
								onChange: (e) => t("scheduleAssignmentAgent.timeFilterConfidenceThreshold", e)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "טווח קרוב לסף להפעלת שופט",
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								min: 0,
								max: 30,
								value: i.judgeNearThresholdRange ?? 8,
								onChange: (e) => t("scheduleAssignmentAgent.judgeNearThresholdRange", e)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "מקסימום מועמדים",
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								min: 2,
								max: 50,
								value: i.maxCandidates ?? 20,
								onChange: (e) => t("scheduleAssignmentAgent.maxCandidates", e)
							})
						}),
						/* @__PURE__ */ (0, x.jsx)(M, {
							label: "מקסימום קריאות Chat",
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								type: "number",
								min: 0,
								max: 8,
								value: i.maxModelCalls ?? 4,
								onChange: (e) => t("scheduleAssignmentAgent.maxModelCalls", e)
							})
						})
					]
				})]
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "מודלים ופרומפטים"
			}), /* @__PURE__ */ (0, x.jsx)("div", {
				style: {
					display: "grid",
					gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
					gap: 12
				},
				children: _e.map((e) => {
					let r = i.roles?.[e.key] || {}, a = e.key === "embedding";
					return /* @__PURE__ */ (0, x.jsxs)("div", {
						style: {
							...j.card,
							display: "flex",
							flexDirection: "column",
							gap: 12
						},
						children: [
							/* @__PURE__ */ (0, x.jsxs)("div", { children: [
								/* @__PURE__ */ (0, x.jsx)(R, {
									label: e.label,
									checked: r.enabled !== !1,
									onChange: (n) => t(`scheduleAssignmentAgent.roles.${e.key}.enabled`, n)
								}),
								/* @__PURE__ */ (0, x.jsx)("p", {
									style: {
										...j.hint,
										marginTop: 6
									},
									children: e.desc
								}),
								a ? null : /* @__PURE__ */ (0, x.jsxs)("div", {
									dir: "ltr",
									style: {
										display: "flex",
										flexWrap: "wrap",
										gap: 6,
										marginTop: 8,
										justifyContent: "flex-end"
									},
									children: [/* @__PURE__ */ (0, x.jsxs)("code", {
										style: {
											fontSize: 10.5,
											padding: "3px 7px",
											borderRadius: 999,
											background: "var(--surface-2)",
											border: "1px solid var(--line)"
										},
										children: ["role: ", r.instructionRole || "system"]
									}), /* @__PURE__ */ (0, x.jsxs)("code", {
										style: {
											fontSize: 10.5,
											padding: "3px 7px",
											borderRadius: 999,
											background: "var(--surface-2)",
											border: "1px solid var(--line)"
										},
										children: [
											r.schemaName || "schema unavailable",
											" · v",
											r.schemaVersion || "?"
										]
									})]
								})
							] }),
							/* @__PURE__ */ (0, x.jsx)(M, {
								label: "מודל",
								children: /* @__PURE__ */ (0, x.jsx)(te, {
									value: r.model || "",
									onChange: (n) => t(`scheduleAssignmentAgent.roles.${e.key}.model`, n),
									models: n,
									includeEmbedding: a
								})
							}),
							a ? /* @__PURE__ */ (0, x.jsx)(M, {
								label: "מספר מועמדים לחישוב embedding",
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									min: 1,
									max: 20,
									value: r.candidateLimit ?? 8,
									onChange: (n) => t(`scheduleAssignmentAgent.roles.${e.key}.candidateLimit`, n)
								})
							}) : /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsxs)("div", {
								style: j.grid2,
								children: [/* @__PURE__ */ (0, x.jsx)(M, {
									label: "Temperature",
									children: /* @__PURE__ */ (0, x.jsx)(I, {
										type: "number",
										min: 0,
										max: 1,
										step: .1,
										value: r.temperature ?? 0,
										onChange: (n) => t(`scheduleAssignmentAgent.roles.${e.key}.temperature`, n)
									})
								}), /* @__PURE__ */ (0, x.jsx)(M, {
									label: "Max tokens",
									children: /* @__PURE__ */ (0, x.jsx)(I, {
										type: "number",
										min: 100,
										max: 8e3,
										step: 100,
										value: r.maxTokens ?? 1200,
										onChange: (n) => t(`scheduleAssignmentAgent.roles.${e.key}.maxTokens`, n)
									})
								})]
							}), /* @__PURE__ */ (0, x.jsx)(V, {
								title: "עריכת פרומפט",
								children: /* @__PURE__ */ (0, x.jsx)(z, {
									dir: "ltr",
									style: {
										textAlign: "left",
										fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace"
									},
									rows: 18,
									value: r.prompt || "",
									onChange: (n) => t(`scheduleAssignmentAgent.roles.${e.key}.prompt`, n)
								})
							})] })
						]
					}, e.key);
				})
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "כלי חיפוש ומשקלי ציון"
			}), /* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					...j.card,
					display: "flex",
					flexDirection: "column",
					gap: 18
				},
				children: [
					/* @__PURE__ */ (0, x.jsx)("div", {
						style: {
							display: "grid",
							gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
							gap: 12
						},
						children: ve.map(([e, n]) => /* @__PURE__ */ (0, x.jsx)(R, {
							label: n,
							checked: i.tools?.[e] === !0,
							onChange: (n) => t(`scheduleAssignmentAgent.tools.${e}`, n)
						}, e))
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						style: {
							borderTop: "1px solid var(--line)",
							paddingTop: 16
						},
						children: [/* @__PURE__ */ (0, x.jsxs)("div", {
							style: {
								display: "flex",
								justifyContent: "space-between",
								gap: 12,
								marginBottom: 10
							},
							children: [/* @__PURE__ */ (0, x.jsx)("strong", {
								style: { fontSize: 13 },
								children: "משקלים"
							}), /* @__PURE__ */ (0, x.jsxs)("span", {
								style: {
									fontSize: 12,
									color: l === 100 ? "var(--success-text)" : "var(--error-text)"
								},
								children: [
									"סה״כ ",
									l,
									"% ",
									l === 100 ? "✓" : "— נדרש 100%"
								]
							})]
						}), /* @__PURE__ */ (0, x.jsx)("div", {
							style: j.grid3,
							children: ye.map(([e, n]) => /* @__PURE__ */ (0, x.jsx)(M, {
								label: `${n} (%)`,
								children: /* @__PURE__ */ (0, x.jsx)(I, {
									type: "number",
									min: 0,
									max: 100,
									value: i.weights?.[e] ?? 0,
									onChange: (n) => t(`scheduleAssignmentAgent.weights.${e}`, n)
								})
							}, e))
						})]
					}),
					/* @__PURE__ */ (0, x.jsx)(we, {
						onClick: d,
						children: "בדוק הגדרה"
					}),
					a ? /* @__PURE__ */ (0, x.jsxs)("div", {
						role: "status",
						style: {
							fontSize: 12.5,
							lineHeight: 1.7,
							color: a.ok ? "var(--success-text)" : "var(--error-text)"
						},
						children: [a.ok ? "ההגדרה תקינה." : (a.errors || []).join(" "), (a.warnings || []).map((e) => /* @__PURE__ */ (0, x.jsxs)("div", {
							style: { color: "var(--warning-text, #9a6700)" },
							children: ["⚠ ", e]
						}, e))]
					}) : null
				]
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("p", {
				style: j.sectionTitle,
				children: "מעבדת Dry-run"
			}), /* @__PURE__ */ (0, x.jsxs)("div", {
				style: {
					...j.card,
					display: "flex",
					flexDirection: "column",
					gap: 12
				},
				children: [
					/* @__PURE__ */ (0, x.jsx)(P, { children: "המעבדה משתמשת רק בהגדרה השמורה בשרת ולעולם אינה כותבת שיוך. שמור את הטיוטה לפני הבדיקה." }),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						style: j.grid2,
						children: [/* @__PURE__ */ (0, x.jsx)(M, {
							label: "Project ID",
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								value: s.projectId,
								onChange: (e) => c((t) => ({
									...t,
									projectId: e
								}))
							})
						}), /* @__PURE__ */ (0, x.jsx)(M, {
							label: "Alert source ID",
							children: /* @__PURE__ */ (0, x.jsx)(I, {
								value: s.sourceId,
								onChange: (e) => c((t) => ({
									...t,
									sourceId: e
								}))
							})
						})]
					}),
					/* @__PURE__ */ (0, x.jsx)(we, {
						variant: "primary",
						disabled: s.busy || !s.projectId.trim() || !s.sourceId.trim(),
						onClick: f,
						children: s.busy ? "מריץ…" : "הרץ ללא כתיבה"
					}),
					s.error ? /* @__PURE__ */ (0, x.jsx)("div", {
						style: {
							color: "var(--error-text)",
							fontSize: 12.5
						},
						children: s.error
					}) : null,
					s.result ? /* @__PURE__ */ (0, x.jsxs)("div", {
						role: "status",
						style: {
							background: "var(--surface-2)",
							border: "1px solid var(--line)",
							borderRadius: "var(--r)",
							padding: 12,
							fontSize: 12.5,
							lineHeight: 1.7
						},
						children: [
							/* @__PURE__ */ (0, x.jsx)("strong", { children: s.result.decision?.selectedActivityName || "לא נמצאה פעילות חד־משמעית" }),
							/* @__PURE__ */ (0, x.jsxs)("div", { children: [
								"ציון התאמה: ",
								s.result.decision?.rankingScore ?? s.result.decision?.confidence ?? 0,
								` · פער: ${s.result.decision?.rankingGap ?? s.result.decision?.margin ?? 0}`,
								Number.isFinite(s.result.decision?.calibratedProbability) ? ` · הסתברות מכוילת: ${Math.round(s.result.decision.calibratedProbability * 100)}%` : "",
								` · החלטה: ${s.result.decision?.type}`
							] }),
							/* @__PURE__ */ (0, x.jsx)("div", { children: s.result.decision?.reason })
						]
					}) : null
				]
			})] })
		]
	});
}
function Ce(e = "secondary", t = !1) {
	let n = {
		display: "inline-flex",
		alignItems: "center",
		gap: 6,
		padding: "7px 14px",
		borderRadius: "var(--r)",
		border: "none",
		cursor: t ? "default" : "pointer",
		fontFamily: "var(--font-display)",
		fontSize: 13,
		fontWeight: 500,
		transition: "all .15s",
		opacity: t ? .5 : 1
	};
	return e === "primary" ? {
		...n,
		background: "var(--brand-500)",
		color: "#fff",
		boxShadow: "0 1px 2px rgba(63,141,104,.25)"
	} : e === "danger" ? {
		...n,
		background: "var(--danger)",
		color: "#fff"
	} : {
		...n,
		background: "var(--surface-3)",
		color: "var(--text-primary)",
		border: "1px solid var(--line-strong)"
	};
}
function we({ variant: e = "secondary", disabled: t = !1, onClick: n, children: r, title: i, style: a }) {
	let [o, s] = (0, b.useState)(!1), c = Ce(e, t), l = !t && o ? e === "primary" ? {
		background: "var(--brand-600, #2f7355)",
		boxShadow: "0 3px 10px rgba(63,141,104,.34)",
		transform: "translateY(-1px)"
	} : e === "danger" ? {
		filter: "brightness(.92)",
		transform: "translateY(-1px)"
	} : {
		background: "var(--surface-2)",
		borderColor: "var(--brand-500)",
		color: "var(--brand-600, var(--brand-500))"
	} : {};
	return /* @__PURE__ */ (0, x.jsx)("button", {
		type: "button",
		onClick: n,
		disabled: t,
		title: i,
		onMouseEnter: () => s(!0),
		onMouseLeave: () => s(!1),
		style: {
			...c,
			...l,
			...a
		},
		children: r
	});
}
function Te({ sec: e, isActive: t, onSelect: n }) {
	let [r, i] = (0, b.useState)(!1);
	return /* @__PURE__ */ (0, x.jsxs)("button", {
		onClick: () => n(e.id),
		onMouseEnter: () => i(!0),
		onMouseLeave: () => i(!1),
		style: {
			position: "relative",
			display: "flex",
			alignItems: "center",
			gap: 10,
			padding: "9px 12px",
			borderRadius: "var(--r)",
			border: "none",
			background: t ? "var(--brand-50)" : r ? "var(--surface-2)" : "transparent",
			color: t ? "var(--brand-600, var(--brand-500))" : "var(--text-secondary)",
			fontWeight: t ? 700 : 500,
			fontSize: 13.5,
			cursor: "pointer",
			textAlign: "right",
			fontFamily: "var(--font-display)",
			transition: "all .15s",
			width: "100%"
		},
		children: [
			t && /* @__PURE__ */ (0, x.jsx)("span", { style: {
				position: "absolute",
				insetInlineEnd: 0,
				top: "50%",
				transform: "translateY(-50%)",
				width: 3,
				height: 18,
				borderRadius: 3,
				background: "var(--brand-500)"
			} }),
			/* @__PURE__ */ (0, x.jsx)(k, {
				path: A[e.id] || A.general,
				size: 16,
				style: {
					color: t ? "var(--brand-500)" : "var(--text-muted)",
					flexShrink: 0
				}
			}),
			e.label
		]
	});
}
function U({ active: e, onSelect: t }) {
	return /* @__PURE__ */ (0, x.jsx)("nav", {
		style: {
			width: 188,
			flexShrink: 0,
			display: "flex",
			flexDirection: "column",
			gap: 3,
			position: "sticky",
			top: 0,
			alignSelf: "flex-start",
			background: "var(--surface)",
			border: "1px solid var(--line)",
			borderRadius: "var(--r-xl)",
			padding: 8,
			boxShadow: "0 1px 4px rgba(0,0,0,.04)"
		},
		children: S.map((n) => /* @__PURE__ */ (0, x.jsx)(Te, {
			sec: n,
			isActive: n.id === e,
			onSelect: t
		}, n.id))
	});
}
function Ee({ saveState: e, onSave: t, onReload: n, onExport: r, onImport: i, fileRef: a }) {
	let o = e === "saving", s = e === "saved", c = e === "error";
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: {
			display: "flex",
			alignItems: "center",
			justifyContent: "space-between",
			paddingBottom: 16,
			borderBottom: "1px solid var(--line)",
			marginBottom: 20,
			gap: 12,
			flexWrap: "wrap"
		},
		children: [/* @__PURE__ */ (0, x.jsxs)("div", {
			style: {
				display: "flex",
				alignItems: "center",
				gap: 10
			},
			children: [
				/* @__PURE__ */ (0, x.jsx)("h2", {
					style: {
						margin: 0,
						fontSize: 18,
						fontWeight: 700,
						color: "var(--text-primary)"
					},
					children: "הגדרות"
				}),
				s && /* @__PURE__ */ (0, x.jsxs)("span", {
					style: {
						display: "inline-flex",
						alignItems: "center",
						gap: 4,
						fontSize: 12,
						color: "var(--success-text)",
						background: "var(--success-bg)",
						padding: "3px 9px",
						borderRadius: 20,
						border: "1px solid var(--success-border)"
					},
					children: [/* @__PURE__ */ (0, x.jsx)(k, {
						path: A.check,
						size: 11
					}), " נשמר"]
				}),
				c && /* @__PURE__ */ (0, x.jsxs)("span", {
					style: {
						display: "inline-flex",
						alignItems: "center",
						gap: 4,
						fontSize: 12,
						color: "var(--error-text)",
						background: "var(--error-bg)",
						padding: "3px 9px",
						borderRadius: 20,
						border: "1px solid var(--error-border)"
					},
					children: [/* @__PURE__ */ (0, x.jsx)(k, {
						path: A.warning,
						size: 11
					}), " שגיאה בשמירה"]
				})
			]
		}), /* @__PURE__ */ (0, x.jsxs)("div", {
			style: {
				display: "flex",
				gap: 8,
				alignItems: "center"
			},
			children: [
				/* @__PURE__ */ (0, x.jsxs)(we, {
					onClick: n,
					title: "רענן מ-Supabase",
					children: [/* @__PURE__ */ (0, x.jsx)(k, {
						path: A.reload,
						size: 14
					}), " רענן"]
				}),
				/* @__PURE__ */ (0, x.jsxs)(we, {
					onClick: r,
					title: "הורד קובץ הגדרות",
					children: [/* @__PURE__ */ (0, x.jsx)(k, {
						path: A.download,
						size: 14
					}), " ייצוא"]
				}),
				/* @__PURE__ */ (0, x.jsxs)("label", {
					style: {
						...Ce("secondary"),
						cursor: "pointer"
					},
					title: "טען קובץ הגדרות",
					children: [
						/* @__PURE__ */ (0, x.jsx)(k, {
							path: A.upload,
							size: 14
						}),
						" ייבוא",
						/* @__PURE__ */ (0, x.jsx)("input", {
							ref: a,
							type: "file",
							accept: ".json",
							hidden: !0,
							onChange: i
						})
					]
				}),
				/* @__PURE__ */ (0, x.jsxs)(we, {
					variant: "primary",
					onClick: t,
					disabled: o,
					children: [/* @__PURE__ */ (0, x.jsx)(k, {
						path: A.save,
						size: 14
					}), o ? "שומר..." : "שמור"]
				})
			]
		})]
	});
}
function De({ label: e, ok: t, detail: n }) {
	return /* @__PURE__ */ (0, x.jsxs)("span", {
		style: {
			display: "inline-flex",
			alignItems: "center",
			gap: 5
		},
		children: [
			/* @__PURE__ */ (0, x.jsx)("span", { style: {
				width: 7,
				height: 7,
				borderRadius: "50%",
				background: t === !0 ? "#22c55e" : t === !1 ? "#ef4444" : "#94a3b8",
				flexShrink: 0
			} }),
			/* @__PURE__ */ (0, x.jsxs)("span", {
				style: {
					fontWeight: 600,
					color: "var(--text-primary)"
				},
				children: [e, ":"]
			}),
			/* @__PURE__ */ (0, x.jsx)("span", {
				style: { color: t === !1 ? "#ef4444" : "var(--text-secondary, var(--text-muted))" },
				children: t === !0 ? "מוגדר" : t === !1 ? "לא מוגדר" : n
			}),
			n && t !== void 0 && /* @__PURE__ */ (0, x.jsxs)("span", {
				style: {
					color: "var(--text-muted)",
					fontSize: 11
				},
				children: [
					"(",
					n,
					")"
				]
			})
		]
	});
}
function Oe({ configStatus: e, form: t, saveState: n }) {
	let r = t.contentSource || {}, i = r.supabaseUrl ? r.supabaseUrl.replace(/^https?:\/\//, "").split(".")[0] : null, a = n === "saved", o = n === "error", s = n === "saving";
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		style: {
			display: "flex",
			flexWrap: "wrap",
			alignItems: "center",
			gap: "6px 0",
			padding: "9px 14px",
			background: "var(--surface-2)",
			border: "1px solid var(--line)",
			borderRadius: "var(--r)",
			marginBottom: 18,
			fontSize: 12,
			fontFamily: "var(--font-display)",
			lineHeight: 1.4
		},
		children: [
			/* @__PURE__ */ (0, x.jsx)(De, {
				label: "OpenRouter",
				ok: e.openRouter
			}),
			/* @__PURE__ */ (0, x.jsx)(ke, {}),
			/* @__PURE__ */ (0, x.jsx)(De, {
				label: "App DB",
				ok: e.supabase
			}),
			/* @__PURE__ */ (0, x.jsx)(ke, {}),
			/* @__PURE__ */ (0, x.jsx)(De, {
				label: "APP DATA",
				ok: e.contentSupabase,
				detail: i
			}),
			r.hybridRpcName && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)(ke, {}), /* @__PURE__ */ (0, x.jsx)(De, {
				label: "Content RPC",
				detail: r.hybridRpcName
			})] }),
			(r.indexTable || r.alertsTable) && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)(ke, {}), /* @__PURE__ */ (0, x.jsx)(De, {
				label: "Tables",
				detail: [r.indexTable, r.alertsTable].filter(Boolean).join(", ")
			})] }),
			/* @__PURE__ */ (0, x.jsx)("span", { style: {
				marginRight: "auto",
				paddingRight: 4
			} }),
			s && /* @__PURE__ */ (0, x.jsx)("span", {
				style: {
					color: "var(--text-muted)",
					fontSize: 11
				},
				children: "שומר..."
			}),
			a && /* @__PURE__ */ (0, x.jsx)("span", {
				style: {
					color: "#22c55e",
					fontSize: 11,
					fontWeight: 600
				},
				children: "✓ נשמר בהצלחה"
			}),
			o && /* @__PURE__ */ (0, x.jsx)("span", {
				style: {
					color: "#ef4444",
					fontSize: 11,
					fontWeight: 600
				},
				children: "✗ שגיאה בשמירה"
			}),
			!s && !a && !o && /* @__PURE__ */ (0, x.jsx)("span", {
				style: {
					color: "var(--text-muted)",
					fontSize: 11
				},
				children: "ההגדרות נטענו מ-Supabase"
			})
		]
	});
}
function ke() {
	return /* @__PURE__ */ (0, x.jsx)("span", {
		style: {
			color: "var(--line-strong, #cbd5e1)",
			margin: "0 8px"
		},
		children: "|"
	});
}
function Ae() {
	let [e, t] = (0, b.useState)({}), [n, r] = (0, b.useState)([]), [i, a] = (0, b.useState)(!0), [o, s] = (0, b.useState)("connections"), [c, l] = (0, b.useState)(null), [u, d] = (0, b.useState)("idle"), [f, p] = (0, b.useState)({}), [m, h] = (0, b.useState)(""), [g, _] = (0, b.useState)({
		persisted: !1,
		snapshotId: ""
	}), v = (0, b.useRef)(null);
	(0, b.useEffect)(() => {
		let e = ({ detail: e }) => {
			s("agents"), l(e.agentId);
		};
		return window.addEventListener("bidoc:agent-settings", e), () => window.removeEventListener("bidoc:agent-settings", e);
	}, []), (0, b.useEffect)(() => {
		if (!c || i || o !== "agents") return;
		let e = document.getElementById(`agent-settings-${c}`);
		e?.scrollIntoView({ block: "start" }), e?.focus({ preventScroll: !0 }), l(null);
	}, [
		o,
		c,
		i
	]), (0, b.useEffect)(() => {
		Promise.all([
			E("/api/settings").catch(() => null),
			E("/api/openrouter/models").catch(() => ({ models: [] })),
			E("/api/settings/schedule-assignment-agent").catch(() => null)
		]).then(([e, n, i]) => {
			let o = e?.settings ?? e, s = o ? {
				...o,
				...i?.settings ? { scheduleAssignmentAgent: i.settings } : {}
			} : null;
			s && (t(O(s)), _({
				persisted: i?.persisted === !0,
				snapshotId: i?.snapshotId || o?.scheduleAssignmentAgent?.snapshotId || ""
			}), p({
				openRouter: s.openRouterConfigured,
				supabase: s.supabaseConfigured,
				contentSupabase: s.contentSupabaseConfigured
			})), r(n?.models || []), a(!1);
		});
	}, []);
	let y = (0, b.useCallback)((e, n) => {
		t((t) => D(t, e, n)), d("idle");
	}, []), S = async () => {
		d("saving");
		try {
			let n = await E("/api/settings", {
				method: "PUT",
				body: ee(e)
			});
			if (n?.settings) {
				p({
					openRouter: n.settings.openRouterConfigured,
					supabase: n.settings.supabaseConfigured,
					contentSupabase: n.settings.contentSupabaseConfigured
				});
				let e = await E("/api/settings/schedule-assignment-agent").catch(() => null);
				e?.settings && (t(O({
					...n.settings,
					scheduleAssignmentAgent: e.settings
				})), _({
					persisted: e.persisted === !0,
					snapshotId: e.snapshotId || ""
				}));
			}
			d("saved"), setTimeout(() => d("idle"), 3e3);
		} catch {
			d("error");
		}
	}, C = async () => {
		try {
			let e = await E("/api/settings/reload", {
				method: "POST",
				body: {}
			});
			if (e?.settings) {
				let n = await E("/api/settings/schedule-assignment-agent").catch(() => null);
				t(O({
					...e.settings,
					...n?.settings ? { scheduleAssignmentAgent: n.settings } : {}
				})), _({
					persisted: n?.persisted === !0,
					snapshotId: n?.snapshotId || e.settings.scheduleAssignmentAgent?.snapshotId || ""
				}), p({
					openRouter: e.settings.openRouterConfigured,
					supabase: e.settings.supabaseConfigured,
					contentSupabase: e.settings.contentSupabaseConfigured
				}), d("saved"), setTimeout(() => d("idle"), 2e3);
			}
		} catch {}
	}, w = async () => {
		try {
			let e = await E("/api/settings/export"), t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), n = document.createElement("a");
			n.href = URL.createObjectURL(t), n.download = "bidoc-settings.json", n.click();
		} catch {}
	}, T = async (e) => {
		let n = e.target.files?.[0];
		if (!n) return;
		let r = await n.text();
		try {
			let e = await E("/api/settings/import", {
				method: "POST",
				body: JSON.parse(r)
			});
			e?.settings && t(O(e.settings));
		} catch {}
		v.current && (v.current.value = "");
	}, k = async (e) => {
		try {
			let n = await E("/api/settings/preset/apply", {
				method: "POST",
				body: { name: e }
			});
			n?.settings && t(O(n.settings));
		} catch {}
	}, A = async (t) => {
		try {
			await E("/api/settings/preset", {
				method: "POST",
				body: {
					name: t,
					settings: ee(e)
				}
			});
		} catch {}
	}, j = async () => {
		h("טוען רשימת מודלים מ-OpenRouter...");
		try {
			let e = await E("/api/openrouter/models");
			r(e?.models || []), h(`נטענו ${e?.models?.length || 0} מודלים`), setTimeout(() => h(""), 3e3);
		} catch {
			h("שגיאה בטעינת מודלים");
		}
	};
	if (i) return /* @__PURE__ */ (0, x.jsx)("div", {
		style: {
			padding: 40,
			textAlign: "center",
			color: "var(--text-muted)",
			fontFamily: "var(--font-display)"
		},
		children: "טוען הגדרות..."
	});
	let M = {
		form: e,
		update: y,
		models: n,
		configStatus: f,
		scheduleAgentMeta: g
	};
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		dir: "rtl",
		style: {
			fontFamily: "var(--font-display)",
			color: "var(--text-primary)"
		},
		children: [
			/* @__PURE__ */ (0, x.jsx)("style", { children: "\n        @keyframes bidocFade { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }\n        @media (prefers-reduced-motion: reduce) {\n          [data-react-island=\"settings\"] * { animation-duration: .001ms !important; transition-duration: .001ms !important; }\n        }\n        @media (max-width: 720px) {\n          [data-bidoc-settings-layout] { flex-direction: column !important; }\n          [data-bidoc-settings-layout] > nav { width: 100% !important; flex-direction: row !important; overflow-x: auto; }\n        }\n      " }),
			/* @__PURE__ */ (0, x.jsx)(Ee, {
				saveState: u,
				onSave: S,
				onReload: C,
				onExport: w,
				onImport: T,
				fileRef: v
			}),
			/* @__PURE__ */ (0, x.jsx)(Oe, {
				configStatus: f,
				form: e,
				saveState: u
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				"data-bidoc-settings-layout": !0,
				style: {
					display: "flex",
					gap: 28,
					alignItems: "flex-start"
				},
				children: [/* @__PURE__ */ (0, x.jsx)(U, {
					active: o,
					onSelect: s
				}), /* @__PURE__ */ (0, x.jsxs)("div", {
					style: {
						flex: 1,
						minWidth: 0,
						animation: "bidocFade .18s ease-out"
					},
					children: [
						o === "connections" && /* @__PURE__ */ (0, x.jsx)(ne, { ...M }),
						o === "agents" && /* @__PURE__ */ (0, x.jsx)(ie, {
							...M,
							onRefreshModels: j,
							modelStatus: m
						}),
						o === "contractsAgent" && /* @__PURE__ */ (0, x.jsx)(se, { ...M }),
						o === "scheduleAgent" && /* @__PURE__ */ (0, x.jsx)(Se, { ...M }),
						o === "retrieval" && /* @__PURE__ */ (0, x.jsx)(ce, { ...M }),
						o === "content" && /* @__PURE__ */ (0, x.jsx)(le, { ...M }),
						o === "tools" && /* @__PURE__ */ (0, x.jsx)(ue, { ...M }),
						o === "memory" && /* @__PURE__ */ (0, x.jsx)(de, { ...M }),
						o === "performance" && /* @__PURE__ */ (0, x.jsx)(me, { ...M }),
						o === "presets" && /* @__PURE__ */ (0, x.jsx)(he, {
							...M,
							onApplyPreset: k,
							onSavePreset: A
						}),
						o === "general" && /* @__PURE__ */ (0, x.jsx)(ge, { ...M })
					]
				}, o)]
			})
		]
	});
}
//#endregion
//#region src/react/WorkflowPage.jsx
var je = ({ path: e, size: t = 16, strokeWidth: n = 2, ...r }) => /* @__PURE__ */ (0, x.jsx)("svg", {
	width: t,
	height: t,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: n,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	...r,
	children: Array.isArray(e) ? e.map((e, t) => /* @__PURE__ */ (0, x.jsx)("path", { d: e }, t)) : /* @__PURE__ */ (0, x.jsx)("path", { d: e })
}), W = {
	report: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
	log: "M4 6h16M4 12h16M4 18h10",
	copy: "M9 9h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2zM5 15H4a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1",
	clear: "M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
}, Me = [
	{
		id: "tokens",
		valueId: "wfMetric_totalTokens",
		subId: "wfMetricSub_totalTokens",
		title: "Total Tokens",
		value: "0",
		icon: ["M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"]
	},
	{
		id: "cost",
		valueId: "wfMetric_totalCost",
		subId: "wfMetricSub_totalCost",
		title: "Total Cost",
		value: "$0.0000",
		icon: ["M12 1v22", "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"]
	},
	{
		id: "latency",
		valueId: "wfMetric_latency",
		subId: "wfMetricSub_latency",
		title: "Latency (P95)",
		value: "0.00s",
		icon: ["M12 22A10 10 0 1 0 12 2a10 10 0 0 0 0 20z", "M12 6v6l4 2"]
	},
	{
		id: "cacheHitRate",
		valueId: "wfMetric_cacheHitRate",
		subId: "wfMetricSub_cacheHitRate",
		title: "Cache Hit Rate",
		value: "0%",
		icon: ["M23 4v6h-6", "M20.49 15a9 9 0 1 1-2.12-9.36L23 10"]
	},
	{
		id: "cache",
		valueId: "wfMetric_cache",
		subId: "wfMetricSub_cache",
		title: "Cache",
		value: "HIT / MISS",
		icon: [
			"M12 8c5 0 9-1.34 9-3s-4-3-9-3-9 1.34-9 3 4 3 9 3z",
			"M21 12c0 1.66-4 3-9 3s-9-1.34-9-3",
			"M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"
		]
	},
	{
		id: "successRate",
		valueId: "wfMetric_successRate",
		subId: "wfMetricSub_successRate",
		title: "Success Rate",
		value: "100%",
		icon: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"]
	}
], Ne = [
	{
		id: "overview",
		label: "סקירה"
	},
	{
		id: "filters",
		label: "פילטר"
	},
	{
		id: "events",
		label: "אירועים"
	},
	{
		id: "logs",
		label: "לוגים"
	},
	{
		id: "metrics",
		label: "מדדים"
	}
];
function Pe({ m: e }) {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "metricCard",
		id: `metricCard_${e.id}`,
		children: [/* @__PURE__ */ (0, x.jsx)("span", {
			className: "metricIcon",
			children: /* @__PURE__ */ (0, x.jsx)(je, {
				path: e.icon,
				size: 18
			})
		}), /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "metricContent",
			children: [
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "metricTitle",
					children: e.title
				}),
				/* @__PURE__ */ (0, x.jsx)("strong", {
					className: "metricValue",
					id: e.valueId,
					children: e.value
				}),
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "metricSub",
					id: e.subId,
					children: "—"
				})
			]
		})]
	});
}
function Fe() {
	return (0, b.useEffect)(() => {
		window.__bidocWorkflowMounted = !0;
		let e = 0, t = null, n = () => {
			if (typeof window.__bidocInitWorkflow == "function") {
				window.__bidocInitWorkflow();
				return;
			}
			e++ < 60 && (t = setTimeout(n, 50));
		};
		return n(), () => {
			t && clearTimeout(t);
		};
	}, []), /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "wfShell",
		dir: "rtl",
		children: [/* @__PURE__ */ (0, x.jsxs)("header", {
			className: "wfHeader",
			children: [/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "wfHeaderTitle",
				children: [/* @__PURE__ */ (0, x.jsx)("h2", { children: "זרימת עבודה" }), /* @__PURE__ */ (0, x.jsx)("p", {
					className: "wfHeaderSub",
					children: "תצוגת הרכיבים, הקווים והלוגים של ההרצה האחרונה — בזמן אמת."
				})]
			}), /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "wfHeaderActions",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("button", {
						id: "runAiReport",
						type: "button",
						className: "wfBtn wfBtnPrimary",
						children: [/* @__PURE__ */ (0, x.jsx)(je, {
							path: W.report,
							size: 15
						}), " דוח AI"]
					}),
					/* @__PURE__ */ (0, x.jsxs)("button", {
						id: "toggleFullLog",
						type: "button",
						className: "wfBtn",
						children: [/* @__PURE__ */ (0, x.jsx)(je, {
							path: W.log,
							size: 15
						}), " לוג מלא"]
					}),
					/* @__PURE__ */ (0, x.jsxs)("button", {
						id: "copyLog",
						type: "button",
						className: "wfBtn",
						children: [/* @__PURE__ */ (0, x.jsx)(je, {
							path: W.copy,
							size: 15
						}), " העתק"]
					}),
					/* @__PURE__ */ (0, x.jsxs)("button", {
						id: "clearWorkflow",
						type: "button",
						className: "wfBtn wfBtnDanger",
						children: [/* @__PURE__ */ (0, x.jsx)(je, {
							path: W.clear,
							size: 15
						}), " נקה"]
					})
				]
			})]
		}), /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "workflowLayout",
			children: [/* @__PURE__ */ (0, x.jsxs)("aside", {
				className: "runHistoryStrip",
				id: "runHistoryStrip",
				children: [/* @__PURE__ */ (0, x.jsx)("div", {
					className: "runHistoryStripHeader",
					children: "היסטוריית ריצות"
				}), /* @__PURE__ */ (0, x.jsx)("div", {
					className: "runHistoryList",
					id: "runHistoryList",
					children: /* @__PURE__ */ (0, x.jsx)("div", {
						className: "runHistoryEmpty",
						children: "אין ריצות שמורות"
					})
				})]
			}), /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "workflowMain",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("section", {
						className: "liveRun collapsed",
						id: "liveRun",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("header", {
								id: "liveRunHeader",
								style: {
									cursor: "pointer",
									userSelect: "none"
								},
								children: [/* @__PURE__ */ (0, x.jsxs)("div", {
									style: {
										display: "flex",
										alignItems: "center",
										gap: 8
									},
									children: [/* @__PURE__ */ (0, x.jsx)("svg", {
										id: "liveRunChevron",
										width: "14",
										height: "14",
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "2.5",
										strokeLinecap: "round",
										strokeLinejoin: "round",
										style: {
											transition: "transform 0.2s",
											flexShrink: 0
										},
										children: /* @__PURE__ */ (0, x.jsx)("polyline", { points: "9 18 15 12 9 6" })
									}), /* @__PURE__ */ (0, x.jsx)("strong", { children: "לוג ריצה חי" })]
								}), /* @__PURE__ */ (0, x.jsx)("span", {
									id: "liveRunStatus",
									children: "ממתין לבקשה"
								})]
							}),
							/* @__PURE__ */ (0, x.jsx)("div", {
								className: "liveRunList",
								id: "liveRunList"
							}),
							/* @__PURE__ */ (0, x.jsx)("pre", {
								className: "fullLogView",
								id: "fullLogView",
								hidden: !0
							})
						]
					}),
					/* @__PURE__ */ (0, x.jsx)("section", {
						className: "workflowMetricCards",
						id: "workflowMetricCards",
						hidden: !0,
						children: Me.map((e) => /* @__PURE__ */ (0, x.jsx)(Pe, { m: e }, e.id))
					}),
					/* @__PURE__ */ (0, x.jsxs)("section", {
						className: "openRouterMetrics",
						id: "openRouterMetrics",
						hidden: !0,
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ (0, x.jsx)("span", {
								id: "openRouterCalls",
								children: "0"
							}),
							/* @__PURE__ */ (0, x.jsx)("span", {
								id: "openRouterInputTokens",
								children: "0"
							}),
							/* @__PURE__ */ (0, x.jsx)("span", {
								id: "openRouterOutputTokens",
								children: "0"
							}),
							/* @__PURE__ */ (0, x.jsx)("span", {
								id: "openRouterCost",
								children: "$0.0000"
							}),
							/* @__PURE__ */ (0, x.jsx)("span", {
								id: "openRouterSpeed",
								children: "—"
							})
						]
					}),
					/* @__PURE__ */ (0, x.jsx)("div", {
						className: "workflowHint",
						id: "workflowHint",
						children: "שלח הודעה בצ׳אט כדי לראות את רכיבי המערכת, הקווים ביניהם והלוגים של ההרצה האחרונה."
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "workflowToolbar",
						id: "workflowToolbar",
						hidden: !0,
						children: [
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "workflowSearchGroup",
								children: [/* @__PURE__ */ (0, x.jsx)("input", {
									id: "workflowSearch",
									type: "search",
									placeholder: "Search node, input, output",
									autoComplete: "off"
								}), /* @__PURE__ */ (0, x.jsxs)("select", {
									id: "workflowStatusFilter",
									"aria-label": "Filter workflow status",
									children: [
										/* @__PURE__ */ (0, x.jsx)("option", {
											value: "",
											children: "All statuses"
										}),
										/* @__PURE__ */ (0, x.jsx)("option", {
											value: "done",
											children: "Done"
										}),
										/* @__PURE__ */ (0, x.jsx)("option", {
											value: "error",
											children: "Error"
										}),
										/* @__PURE__ */ (0, x.jsx)("option", {
											value: "skipped",
											children: "Skipped"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "workflowToolGroup",
								children: [
									/* @__PURE__ */ (0, x.jsx)("button", {
										id: "workflowErrorsOnly",
										type: "button",
										title: "Show errors only",
										children: "Errors"
									}),
									/* @__PURE__ */ (0, x.jsx)("button", {
										id: "workflowSlowNodes",
										type: "button",
										title: "Highlight slow nodes",
										children: "Slow"
									}),
									/* @__PURE__ */ (0, x.jsx)("button", {
										id: "workflowExpensiveNodes",
										type: "button",
										title: "Highlight expensive nodes",
										children: "Cost"
									}),
									/* @__PURE__ */ (0, x.jsx)("button", {
										id: "workflowFallbackNodes",
										type: "button",
										title: "Highlight fallback route",
										children: "Fallback"
									}),
									/* @__PURE__ */ (0, x.jsx)("button", {
										id: "workflowRegressionNodes",
										type: "button",
										title: "Highlight regressions",
										children: "Regressions"
									}),
									/* @__PURE__ */ (0, x.jsx)("button", {
										id: "clearWorkflowCompare",
										type: "button",
										title: "Clear run comparison",
										hidden: !0,
										children: "Clear Compare"
									}),
									/* @__PURE__ */ (0, x.jsx)("button", {
										id: "fitWorkflow",
										type: "button",
										title: "Fit to screen",
										children: "Fit"
									}),
									/* @__PURE__ */ (0, x.jsx)("button", {
										id: "toggleWorkflowCards",
										type: "button",
										title: "Expand or collapse node cards",
										children: "Collapse"
									}),
									/* @__PURE__ */ (0, x.jsx)("button", {
										id: "resetWorkflowFilters",
										type: "button",
										title: "Reset workflow filters",
										children: "Reset"
									})
								]
							}),
							/* @__PURE__ */ (0, x.jsx)("div", {
								className: "workflowIssueSummary",
								id: "workflowIssueSummary",
								children: "0 matches"
							})
						]
					}),
					/* @__PURE__ */ (0, x.jsx)("div", {
						className: "workflowCompareSummary",
						id: "workflowCompareSummary",
						hidden: !0
					}),
					/* @__PURE__ */ (0, x.jsx)("div", {
						className: "workflowBoard",
						id: "workflowBoard",
						children: /* @__PURE__ */ (0, x.jsx)("div", { id: "workflowCy" })
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "workflowBottomPanel",
						id: "workflowBottomPanel",
						hidden: !0,
						children: [/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "workflowBottomTabBar",
							children: [/* @__PURE__ */ (0, x.jsx)("div", {
								className: "workflowBottomTabs",
								children: Ne.map((e, t) => /* @__PURE__ */ (0, x.jsx)("button", {
									className: `bottomTab${t === 0 ? " active" : ""}`,
									"data-bottom-tab": e.id,
									children: e.label
								}, e.id))
							}), /* @__PURE__ */ (0, x.jsxs)("button", {
								id: "wfExportBtn",
								className: "wfExportBtn",
								type: "button",
								children: [/* @__PURE__ */ (0, x.jsx)(je, {
									path: [
										"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
										"M7 10l5 5 5-5",
										"M12 15V3"
									],
									size: 14,
									strokeWidth: 2.2
								}), "יצוא ריצה"]
							})]
						}), /* @__PURE__ */ (0, x.jsxs)("div", {
							className: "workflowBottomTabContent",
							children: [
								/* @__PURE__ */ (0, x.jsx)("div", {
									className: "bottomTabPane active",
									id: "wfPane_overview",
									children: /* @__PURE__ */ (0, x.jsxs)("table", {
										className: "wfOverviewTable",
										children: [/* @__PURE__ */ (0, x.jsx)("thead", { children: /* @__PURE__ */ (0, x.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, x.jsx)("th", { children: "Run ID" }),
											/* @__PURE__ */ (0, x.jsx)("th", { children: "Started At" }),
											/* @__PURE__ */ (0, x.jsx)("th", { children: "Duration" }),
											/* @__PURE__ */ (0, x.jsx)("th", { children: "Status" }),
											/* @__PURE__ */ (0, x.jsx)("th", { children: "Model" }),
											/* @__PURE__ */ (0, x.jsx)("th", { children: "Environment" }),
											/* @__PURE__ */ (0, x.jsx)("th", { children: "Workflow Version" })
										] }) }), /* @__PURE__ */ (0, x.jsx)("tbody", { children: /* @__PURE__ */ (0, x.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, x.jsx)("td", {
												id: "wfOverview_runId",
												children: "—"
											}),
											/* @__PURE__ */ (0, x.jsx)("td", {
												id: "wfOverview_startedAt",
												children: "—"
											}),
											/* @__PURE__ */ (0, x.jsx)("td", {
												id: "wfOverview_duration",
												children: "—"
											}),
											/* @__PURE__ */ (0, x.jsx)("td", {
												id: "wfOverview_status",
												children: "—"
											}),
											/* @__PURE__ */ (0, x.jsx)("td", {
												id: "wfOverview_model",
												children: "—"
											}),
											/* @__PURE__ */ (0, x.jsx)("td", {
												id: "wfOverview_environment",
												children: "—"
											}),
											/* @__PURE__ */ (0, x.jsx)("td", {
												id: "wfOverview_version",
												children: "—"
											})
										] }) })]
									})
								}),
								/* @__PURE__ */ (0, x.jsx)("div", {
									className: "bottomTabPane",
									id: "wfPane_filters",
									hidden: !0,
									children: /* @__PURE__ */ (0, x.jsx)("div", {
										className: "panePlaceholder",
										children: "תוכן פילטרים זמין דרך סרגל הכלים העליון."
									})
								}),
								/* @__PURE__ */ (0, x.jsx)("div", {
									className: "bottomTabPane",
									id: "wfPane_events",
									hidden: !0,
									children: /* @__PURE__ */ (0, x.jsx)("div", {
										className: "panePlaceholder",
										children: "בחר רכיב בגרף כדי לראות אירועים רלוונטיים."
									})
								}),
								/* @__PURE__ */ (0, x.jsx)("div", {
									className: "bottomTabPane",
									id: "wfPane_logs",
									hidden: !0,
									children: /* @__PURE__ */ (0, x.jsx)("div", {
										className: "panePlaceholder",
										children: "לוג ריצה מלא זמין דרך כפתור \"לוג מלא\" למעלה."
									})
								}),
								/* @__PURE__ */ (0, x.jsx)("div", {
									className: "bottomTabPane",
									id: "wfPane_metrics",
									hidden: !0,
									children: /* @__PURE__ */ (0, x.jsx)("div", {
										className: "panePlaceholder",
										children: "מדדי ביצוע מפורטים זמינים בפאנל הפירוט של הרכיבים."
									})
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, x.jsx)("aside", {
						className: "workflowInspector",
						id: "workflowInspector",
						children: /* @__PURE__ */ (0, x.jsx)("div", {
							className: "workflowInspectorEmpty",
							children: "בחר רכיב בגרף כדי לראות Input / Output."
						})
					}),
					/* @__PURE__ */ (0, x.jsxs)("section", {
						className: "workflowAiReport",
						id: "workflowAiReport",
						hidden: !0,
						children: [/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: "דוח AI" }), /* @__PURE__ */ (0, x.jsx)("span", {
							id: "workflowAiReportStatus",
							children: "ממתין להרצה"
						})] }), /* @__PURE__ */ (0, x.jsx)("div", { id: "workflowAiReportBody" })]
					})
				]
			})]
		})]
	});
}
//#endregion
//#region src/react/InsightsPage.jsx
var Ie = "2024-02-01", Le = "2026-01-01", Re = 350, ze = ({ path: e, size: t = 16, strokeWidth: n = 2, ...r }) => /* @__PURE__ */ (0, x.jsx)("svg", {
	width: t,
	height: t,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: n,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	...r,
	children: Array.isArray(e) ? e.map((e, t) => /* @__PURE__ */ (0, x.jsx)("path", { d: e }, t)) : /* @__PURE__ */ (0, x.jsx)("path", { d: e })
}), Be = {
	spark: ["M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3z", "M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"],
	refresh: [
		"M23 4v6h-6",
		"M1 20v-6h6",
		"M3.5 9a9 9 0 0 1 14.8-3.5L23 10",
		"M1 14l4.7 4.5A9 9 0 0 0 20.5 15"
	],
	play: "M5 3l14 9-14 9V3z",
	plus: "M12 5v14M5 12h14",
	history: [
		"M12 8v5l3 2",
		"M3 12a9 9 0 1 0 3-6.7",
		"M3 3v6h6"
	],
	chart: [
		"M3 3v18h18",
		"M8 17V9",
		"M13 17V6",
		"M18 17v-4"
	],
	check: "M20 6L9 17l-5-5",
	alert: "M10.3 3.3L1.5 18A2 2 0 0 0 3.2 21h17.6a2 2 0 0 0 1.7-3L13.7 3.3a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01",
	workflow: [
		"M18 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
		"M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
		"M13 6h3a2 2 0 0 1 2 2v4",
		"M6 9v7a2 2 0 0 0 2 2h7"
	],
	chevron: "M9 18l6-6-6-6"
};
async function Ve(e, t = {}) {
	let { timeoutMs: n = 3e4, ...r } = t, i = new AbortController(), a = setTimeout(() => i.abort(), n);
	try {
		let t = await fetch(e, {
			headers: {
				"Content-Type": "application/json",
				...r.headers || {}
			},
			...r,
			body: r.body && typeof r.body != "string" ? JSON.stringify(r.body) : r.body,
			signal: i.signal
		}), n = await t.text(), a = n ? JSON.parse(n) : {};
		if (!t.ok) throw Error(a?.error || a?.message || `HTTP ${t.status}`);
		return a;
	} finally {
		clearTimeout(a);
	}
}
function He(e) {
	return [...new Set((e || []).filter(Boolean))];
}
function Ue(e = {}, t = !1) {
	let n = Array.isArray(e.findings) ? e.findings : Array.isArray(e.metadata?.findings) ? e.metadata.findings : [];
	return n.length ? n : t ? (Array.isArray(e.insights) ? e.insights : []).map((e, t) => ({
		id: e.id || `legacy_${t + 1}`,
		title: e.title || "ממצא",
		category: e.category,
		severity: e.severity,
		confidence: e.confidence,
		finding: e.finding || e.insight || e.summary || "",
		why_it_matters: e.why_it_matters,
		recommended_action: e.recommended_action,
		evidence: e.evidence || e.sources || []
	})) : [];
}
function We(e = {}) {
	let t = Array.isArray(e.insights) ? e.insights : [];
	return t.length ? Array.isArray(e.findings) || Array.isArray(e.metadata?.findings) ? t : t.filter((e) => Array.isArray(e?.supporting_finding_ids) && e.supporting_finding_ids.length) : [];
}
function Ge(e, t) {
	if (!e || e.ok === !1) return t;
	let n = Ue(e, !0), r = Ue(t), i = We(e), a = We(t);
	return {
		...t,
		summary: {
			...t.summary || {},
			totalRecords: Number(e.summary?.totalRecords || 0) + Number(t.summary?.totalRecords || 0),
			expandedRuns: Number(e.summary?.expandedRuns || 1) + 1
		},
		findings: Ke([...n, ...r]),
		insights: Ke([...i, ...a]),
		workflowLog: t.workflowLog || e.workflowLog
	};
}
function Ke(e = []) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		let e = String(r.id || r.title || r.finding || r.insight || JSON.stringify(r)).slice(0, 180);
		t.has(e) || (t.add(e), n.push(r));
	}
	return n;
}
function qe(e = {}) {
	let t = e.metadata || {}, n = {
		...e,
		metadata: t
	};
	return {
		ok: e.status !== "error",
		error: e.error || "",
		runId: e.run_id || e.runId || "",
		summary: {
			...t.summary || {},
			focusQuery: e.focus_query || t.summary?.focusQuery || "",
			dateFrom: e.date_from || t.summary?.dateFrom || "",
			dateTo: e.date_to || t.summary?.dateTo || "",
			totalRecords: e.scanned_count || t.summary?.totalRecords || 0
		},
		insights: We(n),
		findings: Ue(n, !0),
		workflowLog: e.workflow_log || t.workflowLog || null,
		scannedSourceKeys: e.scanned_source_keys || t.scannedSourceKeys || [],
		healthScore: t.healthScore || e.healthScore,
		trends: t.trends || e.trends,
		rootCauseHypotheses: t.rootCauseHypotheses || e.rootCauseHypotheses
	};
}
function Je(e) {
	return {
		blocker: "חסם",
		decision: "החלטה",
		missing_info: "מידע חסר",
		repeated_topic: "נושא חוזר",
		commercial: "מסחרי",
		quality_safety: "איכות/בטיחות",
		entity: "ישות"
	}[e] || e || "כללי";
}
function Ye(e) {
	return {
		high: "גבוה",
		medium: "בינוני",
		low: "נמוך"
	}[e] || e || "בינוני";
}
function Xe(e) {
	if (!e) return "";
	let t = Date.now() - new Date(e).getTime();
	if (!Number.isFinite(t)) return "";
	let n = Math.max(1, Math.round(t / 6e4));
	if (n < 60) return `לפני ${n} דק׳`;
	let r = Math.round(n / 60);
	return r < 24 ? `לפני ${r} שעות` : `לפני ${Math.round(r / 24)} ימים`;
}
function Ze(e = {}) {
	let t = e.evidence || e.sources || e.records || e.evidence_records || [];
	return Array.isArray(t) ? t.slice(0, 5) : [];
}
function Qe() {
	let [e, t] = (0, b.useState)(""), [n, r] = (0, b.useState)(Ie), [i, a] = (0, b.useState)(Le), [o, s] = (0, b.useState)(Re), [c, l] = (0, b.useState)({
		crossWindowTrend: !1,
		rootCauseHypotheses: !1,
		healthScore: !1,
		graphClustering: !1
	}), [u, d] = (0, b.useState)("alerts"), [f, p] = (0, b.useState)(!1), [m, h] = (0, b.useState)([]), [g, _] = (0, b.useState)([]), [v, y] = (0, b.useState)([]), [S, C] = (0, b.useState)(!1), [w, T] = (0, b.useState)(""), [E, D] = (0, b.useState)(null), [O, ee] = (0, b.useState)(!1), [k, A] = (0, b.useState)({
		state: "idle",
		text: "מוכן להרצת סוכן התובנות"
	}), [j, M] = (0, b.useState)([]), [N, P] = (0, b.useState)([]), [F, I] = (0, b.useState)(0), L = (0, b.useRef)(null), R = (0, b.useRef)(null), z = (0, b.useMemo)(() => {
		let e = m.slice(0, 30);
		return f ? [...e].sort((e, t) => String(e.tag).localeCompare(String(t.tag), "he")) : e;
	}, [m, f]), B = (0, b.useMemo)(() => Math.max(...z.map((e) => Number(e.count || 0)), 1), [z]), V = (0, b.useMemo)(() => We(E || {}), [E]), H = (0, b.useMemo)(() => Ue(E || {}, !0), [E]), te = !!(E && E.ok !== !1 && (N.length || E.scannedSourceKeys?.length)), ne = (0, b.useCallback)(async (e = {}) => {
		let t = e.source || u, r = new URLSearchParams();
		n && r.set("date_from", n), i && r.set("date_to", i), r.set("source", t);
		let a = await Ve(`/api/insights/hashtags?${r}`, { timeoutMs: 15e3 });
		h(Array.isArray(a.hashtags) ? a.hashtags : []), d(t);
	}, [
		u,
		n,
		i
	]), re = (0, b.useCallback)(async () => {
		let e = await Ve("/api/insights/runs?limit=30", { timeoutMs: 2e4 });
		y(Array.isArray(e.runs) ? e.runs : []);
	}, []);
	(0, b.useEffect)(() => {
		ne().catch((e) => A({
			state: "error",
			text: `לא ניתן לטעון האשטגים: ${e.message}`
		}));
	}, [ne]), (0, b.useEffect)(() => {
		re().catch(() => {});
	}, [re]), (0, b.useEffect)(() => () => {
		L.current && L.current.close();
	}, []);
	function ie(e) {
		l((t) => ({
			...t,
			[e]: !t[e]
		}));
	}
	function ae(e) {
		_((t) => t.includes(e) ? t.filter((t) => t !== e) : [...t, e]);
	}
	function oe(e) {
		L.current && L.current.close(), M([]);
		try {
			let t = new EventSource(`/api/runs/${encodeURIComponent(e)}/events`);
			t.addEventListener("log", (e) => {
				try {
					let t = JSON.parse(e.data);
					if (t.step === "complete" || t.step === "error") return;
					let n = dt(t);
					M((e) => e[e.length - 1] === n ? e : [...e, n]);
				} catch {}
			}), t.onerror = () => {}, L.current = t;
		} catch {
			L.current = null;
		}
	}
	async function se({ expansion: t = !1 } = {}) {
		if (O) return;
		ee(!0);
		let r = t ? N : [], a = `project_insights_${Date.now()}_${Math.random().toString(16).slice(2)}`;
		A({
			state: "running",
			text: t ? `מרחיב תשובה ומדלג על ${r.length.toLocaleString()} מקורות שכבר נותחו...` : "מריץ ניתוח על נתוני האינדקס..."
		}), t || (D(null), P([]), I(0), T("")), oe(a);
		try {
			let s = await Ve("/api/insights/analyze", {
				method: "POST",
				timeoutMs: 9e5,
				body: {
					runId: a,
					focusQuery: e,
					dateFrom: n || null,
					dateTo: i || null,
					limit: Number(o || Re),
					selectedHashtags: g,
					hashtagMode: "boost",
					insights: Object.fromEntries(Object.entries(c).filter(([, e]) => e)),
					excludeSourceKeys: r,
					expansion: t,
					parentRunId: t && (E?.runId || w) || null
				}
			}), l = t ? Ge(E, s) : s;
			D(l), P((e) => He([...e, ...s.scannedSourceKeys || []])), I((e) => e + 1), T(l?.runId || s.runId || ""), A({
				state: "done",
				text: "ניתוח התובנות הסתיים"
			}), window.__bidocSetWorkflowFromReact?.(s), await re().catch(() => {}), setTimeout(() => R.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			}), 120);
		} catch (e) {
			D(t && E ? {
				...E,
				expansionError: e.message
			} : {
				ok: !1,
				error: e.message
			}), A({
				state: "error",
				text: `ניתוח התובנות נכשל: ${e.message}`
			});
		} finally {
			L.current && L.current.close(), L.current = null, ee(!1);
		}
	}
	function ce(e) {
		let n = qe(e);
		D(n), T(n.runId), P(Array.isArray(e.scanned_source_keys) ? e.scanned_source_keys : n.scannedSourceKeys || []), I(Number(n.summary?.expandedRuns || e.metadata?.runCount || (e.is_expansion ? 2 : 1) || 1)), t(e.focus_query || n.summary?.focusQuery || ""), (e.date_from || n.summary?.dateFrom) && r(e.date_from || n.summary.dateFrom), (e.date_to || n.summary?.dateTo) && a(e.date_to || n.summary.dateTo), e.source_limit && s(Number(e.source_limit)), A({
			state: "done",
			text: "דוח תובנות נטען מההיסטוריה"
		}), window.__bidocSetWorkflowFromReact?.(n);
	}
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "reactInsights",
		dir: "rtl",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("header", {
				className: "riHero",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "riHeroMain",
					children: [
						/* @__PURE__ */ (0, x.jsxs)("span", {
							className: "riEyebrow",
							children: [/* @__PURE__ */ (0, x.jsx)(ze, {
								path: Be.spark,
								size: 14
							}), " Project Intelligence"]
						}),
						/* @__PURE__ */ (0, x.jsx)("h2", { children: "סוכן תובנות" }),
						/* @__PURE__ */ (0, x.jsx)("p", { children: "מסך עבודה לריצות עומק על אינדקס הפרויקט: איתור חסמים, החלטות פתוחות, ישויות משפיעות, מגמות וסיכונים עם ראיות." })
					]
				}), /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "riHeroStats",
					children: [
						/* @__PURE__ */ (0, x.jsx)($e, {
							label: "ריצות שמורות",
							value: v.length || "0"
						}),
						/* @__PURE__ */ (0, x.jsx)($e, {
							label: "האשטגים פעילים",
							value: g.length || "0"
						}),
						/* @__PURE__ */ (0, x.jsx)($e, {
							label: "מקורות בסריקה",
							value: Number(o || 0).toLocaleString()
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("section", {
				className: "riCommand",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "riCommandGrid",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("label", {
								className: "riField riFieldWide",
								children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "מיקוד אופציונלי" }), /* @__PURE__ */ (0, x.jsx)("input", {
									value: e,
									onChange: (e) => t(e.target.value),
									onKeyDown: (e) => {
										e.key === "Enter" && (e.ctrlKey || e.metaKey) && (e.preventDefault(), se({ expansion: e.shiftKey }));
									},
									placeholder: "לדוגמה: חסמים בפרויקט, אישורים פתוחים, עלויות חריגות"
								})]
							}),
							/* @__PURE__ */ (0, x.jsxs)("label", {
								className: "riField",
								children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "מתאריך" }), /* @__PURE__ */ (0, x.jsx)("input", {
									type: "date",
									value: n,
									onChange: (e) => r(e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, x.jsxs)("label", {
								className: "riField",
								children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "עד תאריך" }), /* @__PURE__ */ (0, x.jsx)("input", {
									type: "date",
									value: i,
									onChange: (e) => a(e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, x.jsxs)("label", {
								className: "riField",
								children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "כמות מקורות" }), /* @__PURE__ */ (0, x.jsxs)("select", {
									value: o,
									onChange: (e) => s(Number(e.target.value)),
									children: [
										/* @__PURE__ */ (0, x.jsx)("option", {
											value: "200",
											children: "200"
										}),
										/* @__PURE__ */ (0, x.jsx)("option", {
											value: "350",
											children: "350"
										}),
										/* @__PURE__ */ (0, x.jsx)("option", {
											value: "700",
											children: "700"
										})
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "riEngineRow",
						children: [
							/* @__PURE__ */ (0, x.jsx)("span", { children: "מנועי עומק" }),
							/* @__PURE__ */ (0, x.jsx)(et, {
								checked: c.crossWindowTrend,
								onClick: () => ie("crossWindowTrend"),
								label: "מגמות"
							}),
							/* @__PURE__ */ (0, x.jsx)(et, {
								checked: c.rootCauseHypotheses,
								onClick: () => ie("rootCauseHypotheses"),
								label: "סיבת שורש"
							}),
							/* @__PURE__ */ (0, x.jsx)(et, {
								checked: c.healthScore,
								onClick: () => ie("healthScore"),
								label: "ציון בריאות"
							}),
							/* @__PURE__ */ (0, x.jsx)(et, {
								checked: c.graphClustering,
								onClick: () => ie("graphClustering"),
								label: "גרף"
							})
						]
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "riActionRow",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("button", {
								className: "riBtn riBtnPrimary",
								disabled: O,
								onClick: () => se(),
								children: [
									/* @__PURE__ */ (0, x.jsx)(ze, {
										path: Be.play,
										size: 15
									}),
									" ",
									O ? "מנתח..." : "נתח את הפרויקט"
								]
							}),
							/* @__PURE__ */ (0, x.jsxs)("button", {
								className: "riBtn",
								disabled: O || !te,
								onClick: () => se({ expansion: !0 }),
								children: [/* @__PURE__ */ (0, x.jsx)(ze, {
									path: Be.plus,
									size: 15
								}), " הרחב תשובה"]
							}),
							/* @__PURE__ */ (0, x.jsxs)("button", {
								className: "riBtn",
								onClick: () => ne().catch((e) => A({
									state: "error",
									text: e.message
								})),
								children: [/* @__PURE__ */ (0, x.jsx)(ze, {
									path: Be.refresh,
									size: 15
								}), " רענן האשטגים"]
							}),
							/* @__PURE__ */ (0, x.jsx)("span", {
								className: "riShortcut",
								children: "Ctrl+Enter להרצה · Ctrl+Shift+Enter להרחבה"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("section", {
				className: "riSplit",
				children: [/* @__PURE__ */ (0, x.jsx)(tt, {
					hashtags: z,
					max: B,
					selected: g,
					source: u,
					sortAlpha: f,
					onToggleTag: ae,
					onSource: (e) => ne({ source: e }).catch((e) => A({
						state: "error",
						text: e.message
					})),
					onSort: p,
					onClear: () => _([])
				}), /* @__PURE__ */ (0, x.jsx)(nt, {
					history: v,
					open: S,
					selectedRunId: w,
					onToggle: () => C((e) => !e),
					onRefresh: () => re().catch((e) => A({
						state: "error",
						text: e.message
					})),
					onSelect: ce
				})]
			}),
			/* @__PURE__ */ (0, x.jsx)(rt, {
				status: k,
				liveSteps: j,
				result: E,
				runCount: F,
				scannedKeys: N,
				insights: V,
				findings: H
			}),
			/* @__PURE__ */ (0, x.jsx)("section", {
				className: "riResults",
				ref: R,
				children: O && !E ? /* @__PURE__ */ (0, x.jsx)(ut, {}) : /* @__PURE__ */ (0, x.jsx)(it, {
					result: E,
					insights: V,
					findings: H
				})
			})
		]
	});
}
function $e({ label: e, value: t }) {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "riMetric",
		children: [/* @__PURE__ */ (0, x.jsx)("span", { children: e }), /* @__PURE__ */ (0, x.jsx)("strong", { children: t })]
	});
}
function et({ checked: e, onClick: t, label: n }) {
	return /* @__PURE__ */ (0, x.jsxs)("button", {
		type: "button",
		className: "riToggle",
		"aria-pressed": e,
		onClick: t,
		children: [/* @__PURE__ */ (0, x.jsx)("span", { "aria-hidden": "true" }), n]
	});
}
function tt({ hashtags: e, max: t, selected: n, source: r, sortAlpha: i, onToggleTag: a, onSource: o, onSort: s, onClear: c }) {
	return /* @__PURE__ */ (0, x.jsxs)("section", {
		className: "riPanel riHashtags",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsxs)("span", {
				className: "riEyebrow",
				children: [/* @__PURE__ */ (0, x.jsx)(ze, {
					path: Be.chart,
					size: 13
				}), " Hashtag Analytics"]
			}), /* @__PURE__ */ (0, x.jsx)("h3", { children: "אותות חוזרים באינדקס" })] }), /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "riSegment",
				children: [/* @__PURE__ */ (0, x.jsx)("button", {
					"aria-pressed": r === "alerts",
					onClick: () => o("alerts"),
					children: "Alerts"
				}), /* @__PURE__ */ (0, x.jsx)("button", {
					"aria-pressed": r === "index",
					onClick: () => o("index"),
					children: "אינדקס"
				})]
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "riChartControls",
				children: [
					/* @__PURE__ */ (0, x.jsx)("button", {
						className: "riMiniBtn",
						"aria-pressed": i,
						onClick: () => s(!0),
						children: "א-ב"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						className: "riMiniBtn",
						"aria-pressed": !i,
						onClick: () => s(!1),
						children: "כמות"
					}),
					n.length ? /* @__PURE__ */ (0, x.jsx)("button", {
						className: "riMiniBtn",
						onClick: c,
						children: "נקה בחירה"
					}) : /* @__PURE__ */ (0, x.jsx)("span", { children: "לחץ על תגית כדי לחזק אותה בניתוח הבא" })
				]
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "riSelectedTags",
				children: n.length ? n.map((e) => /* @__PURE__ */ (0, x.jsxs)("button", {
					onClick: () => a(e),
					children: [
						"#",
						e,
						" ×"
					]
				}, e)) : /* @__PURE__ */ (0, x.jsx)("span", { children: "אין תגיות נבחרות" })
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "riBars",
				children: e.length ? e.map((e) => /* @__PURE__ */ (0, x.jsxs)("button", {
					className: "riBar",
					"data-selected": n.includes(e.tag) ? "true" : "false",
					onClick: () => a(e.tag),
					children: [
						/* @__PURE__ */ (0, x.jsxs)("span", { children: ["#", e.tag] }),
						/* @__PURE__ */ (0, x.jsx)("i", { style: { "--bar": `${Math.max(5, Number(e.count || 0) / t * 100)}%` } }),
						/* @__PURE__ */ (0, x.jsx)("b", { children: Number(e.count || 0).toLocaleString() })
					]
				}, e.tag)) : /* @__PURE__ */ (0, x.jsx)("div", {
					className: "riEmpty",
					children: "אין נתוני האשטגים לטווח הנבחר."
				})
			})
		]
	});
}
function nt({ history: e, open: t, selectedRunId: n, onToggle: r, onRefresh: i, onSelect: a }) {
	return /* @__PURE__ */ (0, x.jsxs)("section", {
		className: "riPanel riHistory",
		"data-open": t ? "true" : "false",
		children: [/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsxs)("span", {
			className: "riEyebrow",
			children: [/* @__PURE__ */ (0, x.jsx)(ze, {
				path: Be.history,
				size: 13
			}), " Run History"]
		}), /* @__PURE__ */ (0, x.jsx)("h3", { children: "היסטוריית תובנות" })] }), /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "riHistoryActions",
			children: [/* @__PURE__ */ (0, x.jsx)("button", {
				className: "riMiniBtn",
				onClick: r,
				"aria-expanded": t,
				children: t ? "הסתר" : `הצג (${e.length})`
			}), /* @__PURE__ */ (0, x.jsx)("button", {
				className: "riMiniBtn",
				onClick: i,
				children: "רענן"
			})]
		})] }), t && /* @__PURE__ */ (0, x.jsx)("div", {
			className: "riHistoryList",
			children: e.length ? e.map((e) => {
				let t = qe(e);
				return /* @__PURE__ */ (0, x.jsxs)("button", {
					className: "riHistoryItem",
					"aria-pressed": n && n === t.runId,
					onClick: () => a(e),
					children: [
						/* @__PURE__ */ (0, x.jsx)("strong", { children: e.focus_query || t.summary?.focusQuery || "סריקה כללית" }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [
							t.insights.length,
							" תובנות · ",
							t.findings.length,
							" ממצאים · ",
							Number(e.scanned_count || t.summary?.totalRecords || 0).toLocaleString(),
							" מקורות"
						] }),
						/* @__PURE__ */ (0, x.jsxs)("small", { children: [
							e.status === "error" ? "שגיאה" : e.is_expansion ? "הרחבה" : "ריצה",
							" · ",
							Xe(e.created_at)
						] })
					]
				}, t.runId || e.created_at);
			}) : /* @__PURE__ */ (0, x.jsx)("div", {
				className: "riEmpty",
				children: "אין עדיין ריצות שמורות."
			})
		})]
	});
}
function rt({ status: e, liveSteps: t, result: n, runCount: r, scannedKeys: i, insights: a, findings: o }) {
	let s = n?.summary || {}, c = i.length || n?.scannedSourceKeys?.length || Number(s.totalRecords || 0);
	return /* @__PURE__ */ (0, x.jsxs)("section", {
		className: "riStatus",
		"data-state": e.state,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: e.text }), n && n.ok !== !1 && /* @__PURE__ */ (0, x.jsxs)("span", { children: [
				Number(s.totalRecords || 0).toLocaleString(),
				" מקורות · ",
				a.length,
				" תובנות · ",
				o.length,
				" ממצאים · ",
				r || s.expandedRuns || 1,
				" ריצות"
			] })] }),
			n?.workflowLog && /* @__PURE__ */ (0, x.jsxs)("button", {
				className: "riMiniBtn",
				onClick: () => window.__bidocActivateTab?.("workflow"),
				children: [/* @__PURE__ */ (0, x.jsx)(ze, {
					path: Be.workflow,
					size: 13
				}), " פתח Workflow"]
			}),
			!n && c > 0 && /* @__PURE__ */ (0, x.jsxs)("span", { children: [c.toLocaleString(), " מקורות נסרקו"] }),
			t.length > 0 && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "riLiveSteps",
				children: t.slice(-7).map((e, n) => /* @__PURE__ */ (0, x.jsxs)("span", {
					className: n === t.slice(-7).length - 1 ? "active" : "done",
					children: [n === t.slice(-7).length - 1 ? /* @__PURE__ */ (0, x.jsx)("i", { className: "progressSpinner" }) : /* @__PURE__ */ (0, x.jsx)(ze, {
						path: Be.check,
						size: 11
					}), e]
				}, `${e}_${n}`))
			})
		]
	});
}
function it({ result: e, insights: t, findings: n }) {
	if (!e) return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "riWelcome",
		children: [
			/* @__PURE__ */ (0, x.jsx)("span", { children: /* @__PURE__ */ (0, x.jsx)(ze, {
				path: Be.spark,
				size: 22
			}) }),
			/* @__PURE__ */ (0, x.jsx)("h3", { children: "הרץ ניתוח AI על נתוני הפרויקט" }),
			/* @__PURE__ */ (0, x.jsx)("p", { children: "הסוכן יסרוק את האינדקס, יחבר ממצאים לדפוסים, ויציג תובנות עם פעולה מומלצת וראיות." })
		]
	});
	if (e.ok === !1) return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "riError",
		children: [
			/* @__PURE__ */ (0, x.jsx)(ze, {
				path: Be.alert,
				size: 18
			}),
			" ",
			e.error || "ניתוח התובנות נכשל."
		]
	});
	let r = /* @__PURE__ */ (0, x.jsx)(at, { result: e });
	if (!t.length && !n.length && !e.healthScore && !e.trends && !e.rootCauseHypotheses) return /* @__PURE__ */ (0, x.jsx)("div", {
		className: "riEmpty",
		children: "לא נמצאו אותות מספיק חזקים בסריקה הזו. אפשר להרחיב תשובה כדי לסרוק מקורות נוספים."
	});
	let i = new Set(t.flatMap((e) => e.supporting_finding_ids || []).map(String)), a = n.filter((e) => !i.has(String(e.id || "")));
	return /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
		r,
		/* @__PURE__ */ (0, x.jsxs)("section", {
			className: "riResultSection",
			children: [/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("h3", { children: "תובנות AI" }), /* @__PURE__ */ (0, x.jsxs)("span", { children: [t.length, " תובנות מסונתזות"] })] }), t.length ? /* @__PURE__ */ (0, x.jsx)("div", {
				className: "riInsightGrid",
				children: t.map((e, t) => /* @__PURE__ */ (0, x.jsx)(K, {
					insight: e,
					findings: n
				}, e.id || e.title || t))
			}) : /* @__PURE__ */ (0, x.jsx)("div", {
				className: "riEmpty",
				children: "נמצאו ממצאים, אבל אין עדיין חיבור מספיק חזק ביניהם כדי לקרוא לזה תובנה."
			})]
		}),
		a.length > 0 && /* @__PURE__ */ (0, x.jsxs)("section", {
			className: "riResultSection",
			children: [/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("h3", { children: "ממצאים שלא הפכו לתובנה" }), /* @__PURE__ */ (0, x.jsxs)("span", { children: [a.length, " ממצאים"] })] }), /* @__PURE__ */ (0, x.jsx)("div", {
				className: "riFindingsList",
				children: a.map((e, t) => /* @__PURE__ */ (0, x.jsx)(ct, { finding: e }, e.id || t))
			})]
		})
	] });
}
function at({ result: e }) {
	let t = [];
	return e.healthScore && t.push(/* @__PURE__ */ (0, x.jsx)(ot, { health: e.healthScore }, "health")), Array.isArray(e.trends?.metrics) && e.trends.metrics.length && t.push(/* @__PURE__ */ (0, x.jsx)(st, { trends: e.trends }, "trends")), Array.isArray(e.rootCauseHypotheses) && e.rootCauseHypotheses.length && t.push(/* @__PURE__ */ (0, x.jsx)(G, { hypotheses: e.rootCauseHypotheses }, "hypotheses")), t.length ? /* @__PURE__ */ (0, x.jsx)("section", {
		className: "riEnginePanels",
		children: t
	}) : null;
}
function ot({ health: e = {} }) {
	let t = e.dimensions || e.subscores || {};
	return /* @__PURE__ */ (0, x.jsxs)("article", {
		className: "riEnginePanel",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "Executive Health" }), /* @__PURE__ */ (0, x.jsx)("h4", { children: e.score ?? "N/A" })] }),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "riHealthRows",
				children: Object.entries(t).map(([e, t]) => {
					let n = typeof t == "object" ? t.score : t;
					return /* @__PURE__ */ (0, x.jsxs)("div", {
						className: "riHealthRow",
						children: [
							/* @__PURE__ */ (0, x.jsx)("span", { children: e }),
							/* @__PURE__ */ (0, x.jsx)("i", { style: { "--bar": `${Number(n || 0)}%` } }),
							/* @__PURE__ */ (0, x.jsx)("b", { children: n ?? "—" })
						]
					}, e);
				})
			}),
			Array.isArray(e.critical_flags) && e.critical_flags.length > 0 && /* @__PURE__ */ (0, x.jsx)("p", { children: e.critical_flags.join(" · ") })
		]
	});
}
function st({ trends: e = {} }) {
	return /* @__PURE__ */ (0, x.jsxs)("article", {
		className: "riEnginePanel",
		children: [/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "Previous Window" }), /* @__PURE__ */ (0, x.jsx)("h4", { children: "מגמות" })] }), /* @__PURE__ */ (0, x.jsx)("div", {
			className: "riTrendRows",
			children: e.metrics.slice(0, 6).map((e) => /* @__PURE__ */ (0, x.jsxs)("div", {
				"data-tone": e.assessment === "worse" ? "bad" : e.assessment === "better" ? "good" : "neutral",
				children: [
					/* @__PURE__ */ (0, x.jsx)("span", { children: e.label || e.metric }),
					/* @__PURE__ */ (0, x.jsxs)("small", { children: [
						e.current ?? "—",
						" ← ",
						e.baseline ?? "—"
					] }),
					/* @__PURE__ */ (0, x.jsx)("b", { children: e.direction || e.assessment || "stable" })
				]
			}, e.metric || e.name))
		})]
	});
}
function G({ hypotheses: e = [] }) {
	return /* @__PURE__ */ (0, x.jsxs)("article", {
		className: "riEnginePanel",
		children: [/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "Requires Validation" }), /* @__PURE__ */ (0, x.jsx)("h4", { children: "השערות סיבת שורש" })] }), /* @__PURE__ */ (0, x.jsx)("div", {
			className: "riHypotheses",
			children: e.slice(0, 4).map((e, t) => /* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("b", { children: e.title || e.hypothesis || "השערה לבדיקה" }), /* @__PURE__ */ (0, x.jsx)("p", { children: e.hypothesis || e.rationale || e.summary })] }, e.id || t))
		})]
	});
}
function K({ insight: e, findings: t }) {
	let [n, r] = (0, b.useState)(!1), i = (e.supporting_finding_ids || []).map((e) => t.find((t) => String(t.id || "") === String(e))).filter(Boolean);
	return /* @__PURE__ */ (0, x.jsxs)("article", {
		className: "riInsightCard",
		"data-severity": e.severity || "medium",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: Je(e.category) }), /* @__PURE__ */ (0, x.jsx)("b", { children: Ye(e.severity) })] }),
			/* @__PURE__ */ (0, x.jsx)("h4", { children: e.title || "תובנה" }),
			/* @__PURE__ */ (0, x.jsx)("p", { children: e.insight || e.finding || e.summary }),
			e.why_it_matters && /* @__PURE__ */ (0, x.jsx)(lt, {
				title: "למה זה חשוב",
				text: e.why_it_matters
			}),
			e.recommended_action && /* @__PURE__ */ (0, x.jsx)(lt, {
				title: "פעולה מומלצת",
				text: e.recommended_action
			}),
			e.uncertainty && /* @__PURE__ */ (0, x.jsx)(lt, {
				title: "אי ודאות",
				text: e.uncertainty
			}),
			i.length > 0 && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "riSupporting",
				children: [/* @__PURE__ */ (0, x.jsxs)("button", {
					onClick: () => r((e) => !e),
					children: [
						/* @__PURE__ */ (0, x.jsx)(ze, {
							path: Be.chevron,
							size: 13
						}),
						" ",
						n ? "הסתר ממצאים" : `${i.length} ממצאים תומכים`
					]
				}), n && i.map((e, t) => /* @__PURE__ */ (0, x.jsx)(ct, {
					finding: e,
					compact: !0
				}, e.id || t))]
			})
		]
	});
}
function ct({ finding: e, compact: t = !1 }) {
	let n = Ze(e);
	return /* @__PURE__ */ (0, x.jsxs)("article", {
		className: "riFindingCard",
		"data-compact": t ? "true" : "false",
		"data-severity": e.severity || "medium",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: Je(e.category) }), /* @__PURE__ */ (0, x.jsx)("b", { children: Ye(e.severity) })] }),
			/* @__PURE__ */ (0, x.jsx)("h4", { children: e.title || "ממצא" }),
			/* @__PURE__ */ (0, x.jsx)("p", { children: e.finding || e.insight || e.summary }),
			!t && e.recommended_action && /* @__PURE__ */ (0, x.jsx)(lt, {
				title: "פעולה מומלצת",
				text: e.recommended_action
			}),
			n.length > 0 && /* @__PURE__ */ (0, x.jsxs)("details", {
				className: "riEvidence",
				children: [/* @__PURE__ */ (0, x.jsxs)("summary", { children: [n.length, " ראיות"] }), n.map((e, t) => /* @__PURE__ */ (0, x.jsx)("p", { children: typeof e == "string" ? e : e.summary || e.text || e.title || JSON.stringify(e) }, t))]
			})
		]
	});
}
function lt({ title: e, text: t }) {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "riInfoLine",
		children: [/* @__PURE__ */ (0, x.jsx)("b", { children: e }), /* @__PURE__ */ (0, x.jsx)("span", { children: t })]
	});
}
function ut() {
	return /* @__PURE__ */ (0, x.jsxs)("section", {
		className: "riResultSection",
		children: [/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("h3", { children: "תובנות AI" }), /* @__PURE__ */ (0, x.jsx)("span", { children: "מנתח..." })] }), /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "riInsightGrid",
			children: [
				/* @__PURE__ */ (0, x.jsx)("div", { className: "insightSkeleton" }),
				/* @__PURE__ */ (0, x.jsx)("div", { className: "insightSkeleton" }),
				/* @__PURE__ */ (0, x.jsx)("div", { className: "insightSkeleton" })
			]
		})]
	});
}
function dt(e = {}) {
	return {
		index_scan: "סורק אינדקס",
		alert_direction: "מנתח התראות",
		hashtag_analysis: "מנתח האשטגים",
		focus_retrieval: "מרחיב אחזור",
		graph_enrichment: "מעשיר גרף",
		graph_search: "מחפש קשרים",
		evidence_pipeline: "מזקק ראיות",
		closure_followup: "בודק סגירות",
		ai_synthesis: "מסנתז תובנות",
		insight_critic: "מבקר תובנות",
		insight_ranking: "מדרג תובנות",
		health_score: "מחשב בריאות"
	}[e.step] || e.label || e.message || e.step || "מעבד";
}
//#endregion
//#region src/react/scheduleTimeline.js
var ft = 1440 * 60 * 1e3, pt = Object.freeze({
	view: "axes",
	onlyLate: !1,
	showLateLines: !1,
	showAsOfMarker: !1,
	alertsOpen: !1,
	conditionsOpen: !1
});
function mt(e) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(String(e ?? ""))) return null;
	let t = Date.parse(`${e}T00:00:00Z`);
	return Number.isNaN(t) ? null : t;
}
function ht(e) {
	let t = String(e ?? "").trim().match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/u);
	if (!t) return null;
	let n = Number(t[1]), r = Number(t[2]), i = Number(t[3]), a = new Date(Date.UTC(i, r - 1, n));
	return a.getUTCFullYear() !== i || a.getUTCMonth() !== r - 1 || a.getUTCDate() !== n ? null : `${String(i).padStart(4, "0")}-${String(r).padStart(2, "0")}-${String(n).padStart(2, "0")}`;
}
function gt(e) {
	let t = String(e ?? "").match(/^(\d{4})-(\d{2})-(\d{2})$/u);
	return t ? `${t[3]}/${t[2]}/${t[1]}` : String(e ?? "");
}
function _t(e = [], t, n = e) {
	let r = Infinity, i = -Infinity, a = (e) => {
		let t = mt(e);
		t != null && (t < r && (r = t), t > i && (i = t));
	};
	a(t);
	for (let t of e) {
		let e = t?.timing ?? {};
		a(e.plannedStart), a(e.plannedFinish), a(e.contractFinish), a(e.observedStart), a(e.observedFinish);
	}
	for (let e of n ?? []) a(e?.timing?.contractFinish);
	if (!Number.isFinite(r) || !Number.isFinite(i)) return null;
	if (r === i) r -= ft, i += ft;
	else {
		let e = (i - r) * .03;
		r -= e, i += e;
	}
	let o = (e) => {
		let t = mt(e);
		return t == null ? null : Math.min(100, Math.max(0, (t - r) / (i - r) * 100));
	}, s = [], c = new Date(r);
	for (c.setUTCDate(1); c.getTime() <= i;) {
		let e = c.toISOString().slice(0, 10), t = o(e);
		t != null && s.push({
			iso: e,
			left: t,
			month: c.getUTCMonth(),
			year: c.getUTCFullYear()
		}), c.setUTCMonth(c.getUTCMonth() + 1);
	}
	return {
		pos: o,
		months: s
	};
}
function vt(e) {
	let t = e?.subject ?? {};
	return t.activityKey || (t.milestoneKey ? `milestone:${t.milestoneKey}` : null);
}
//#endregion
//#region src/react/activityAssignmentBatch.js
var yt = Object.freeze({
	IDLE: "idle",
	RUNNING: "running",
	STOPPING: "stopping",
	PAUSED: "paused",
	COMPLETED: "completed"
}), bt = Object.freeze([
	10,
	25,
	50
]), xt = bt[0], St = Object.freeze({
	manual: Object.freeze({
		key: "manual",
		label: "שויך ידנית"
	}),
	agent_approved: Object.freeze({
		key: "agent-approved",
		label: "הוצע על ידי הסוכן ואושר"
	}),
	agent_auto: Object.freeze({
		key: "agent-auto",
		label: "שויך אוטומטית"
	}),
	existing: Object.freeze({
		key: "existing",
		label: "שיוך קיים"
	})
}), Ct = Object.freeze({
	query: "",
	kind: "",
	dateFrom: "",
	dateTo: "",
	text: "",
	severity: "",
	status: "",
	assignmentState: "",
	activity: ""
});
function wt(e) {
	return String(e ?? "").trim().toLocaleLowerCase("he");
}
function Tt(e = {}) {
	return Object.keys(Ct).some((t) => wt(e[t]));
}
function Et(e = [], t = [], n = {}) {
	let r = {
		...Ct,
		...n
	}, i = new Map((Array.isArray(t) ? t : []).map((e) => [String(e?.key || ""), e?.name || ""])), a = wt(r.query), o = wt(r.text), s = wt(r.activity);
	return (Array.isArray(e) ? e : []).filter((e) => {
		let t = String(e?.activityKey || ""), n = i.get(t) || "", c = String(e?.date || ""), l = wt(`${e?.title || ""} ${e?.alertType || ""}`), u = wt([
			e?.kind === "update" ? "עדכון" : "התראה",
			c,
			e?.title,
			e?.alertType,
			e?.severity,
			e?.status,
			n
		].join(" "));
		return !(a && !u.includes(a) || r.kind && e?.kind !== r.kind || r.dateFrom && (!c || c < r.dateFrom) || r.dateTo && (!c || c > r.dateTo) || o && !l.includes(o) || r.severity !== "" && String(e?.severity ?? "") !== String(r.severity) || r.status !== "" && String(e?.status || "") !== String(r.status) || r.assignmentState === "assigned" && !t || r.assignmentState === "unassigned" && t || s && !wt(n).includes(s));
	});
}
function Dt(e = {}) {
	return {
		status: yt.IDLE,
		queue: [],
		nextIndex: 0,
		processed: 0,
		total: 0,
		assigned: 0,
		review: 0,
		skipped: 0,
		failed: 0,
		currentId: null,
		timeFilter: !1,
		...e
	};
}
function Ot(e) {
	let t = Number(e);
	return bt.includes(t) ? t : xt;
}
function kt(e = [], { limit: t = Infinity, excludedSourceIds: n = [] } = {}) {
	let r = Number.isFinite(Number(t)) ? Math.max(0, Math.floor(Number(t))) : Infinity;
	if (r === 0) return [];
	let i = new Set((Array.isArray(n) ? n : []).map((e) => String(e || "").trim()).filter(Boolean)), a = /* @__PURE__ */ new Set(), o = [];
	for (let t of Array.isArray(e) ? e : []) {
		let e = String(t?.id || "").trim();
		if (!(!e || !t?.date || t?.activityKey || a.has(e) || i.has(e)) && (a.add(e), o.push(t), o.length >= r)) break;
	}
	return o;
}
function At({ batchSize: e = 0, eligibleCount: t = 0 } = {}) {
	return [
		`המערכת תבדוק ${Number(e) || 0} מתוך ${Number(t) || 0} ההתראות הלא משויכות.`,
		"הריצה הקבוצתית היא במצב בדיקה בלבד ואינה כותבת שיוכים אוטומטיים.",
		"תוצאות לא ודאיות יישמרו להחלטה אנושית. להמשיך?"
	].join("\n\n");
}
function jt(e = {}) {
	return e?.activityKey ? St[e.assignmentMethod] || St.existing : null;
}
function Mt(e, t = 2) {
	if (!e || e.status === "filtered_out" || e.decision?.autoAssigned) return [];
	let n = Math.max(0, Math.min(2, Number(t) || 0));
	return (Array.isArray(e.candidates) ? e.candidates : []).filter((e) => e?.activityKey && e?.name).slice(0, n);
}
function Nt(e = {}, t = {}) {
	return {
		alertTitle: String(e?.title || t?.event?.title || "").trim() || "התראה ללא כותרת",
		recommendation: t?.decision?.autoAssigned ? "שויך אוטומטית" : String(t?.decision?.selectedActivityName || "").trim() || "לא נמצאה התאמה חד-משמעית"
	};
}
function Pt(e, t) {
	let n = {
		processed: Number(e?.processed) || 0,
		assigned: Number(e?.assigned) || 0,
		review: Number(e?.review) || 0,
		skipped: Number(e?.skipped) || 0,
		failed: Number(e?.failed) || 0
	};
	return n.processed += 1, t?.ok ? t.result?.status === "filtered_out" || t.result?.timeFilter?.skipped === !0 ? n.skipped += 1 : t.result?.assignment ? n.assigned += 1 : n.review += 1 : n.failed += 1, n;
}
function Ft(e) {
	let t = Number(e?.processed) || 0, n = Number(e?.total) || 0;
	switch (e?.status) {
		case yt.RUNNING: return `${e?.timeFilter ? "מסנן ובודק" : "בודק"} שורה ${Math.min(t + 1, n)} מתוך ${n}`;
		case yt.STOPPING: return "בקשת העצירה נקלטה - מסיים את השורה הפעילה";
		case yt.PAUSED: return `הריצה נעצרה אחרי ${t} מתוך ${n}`;
		case yt.COMPLETED: return `הריצה הסתיימה: ${t} נבדקו · ${e.assigned || 0} שויכו · ${e.review || 0} הועברו להחלטה · ${e.skipped || 0} דולגו · ${e.failed || 0} נכשלו`;
		default: return "";
	}
}
//#endregion
//#region src/scheduleActivityAssignmentLabels.js
var It = Object.freeze({
	CONFIRMED_MATCH: "confirmed_match",
	REJECTED_MATCH: "rejected_match",
	NO_MATCH: "no_match",
	STALE_ACTIVITY: "stale_activity",
	IRRELEVANT_ALERT: "irrelevant_alert",
	AMBIGUOUS: "ambiguous"
}), Lt = Object.freeze([
	It.REJECTED_MATCH,
	It.NO_MATCH,
	It.STALE_ACTIVITY,
	It.IRRELEVANT_ALERT,
	It.AMBIGUOUS
]);
Object.freeze([
	It.CONFIRMED_MATCH,
	It.REJECTED_MATCH,
	It.NO_MATCH,
	It.IRRELEVANT_ALERT,
	It.AMBIGUOUS
]);
var Rt = Object.freeze([
	{
		type: It.NO_MATCH,
		labelHe: "אף פעילות אינה מתאימה",
		reasonHe: "הבודק אישר שאין פעילות מתאימה בגרסת לוח הזמנים הפעילה."
	},
	{
		type: It.AMBIGUOUS,
		labelHe: "אין מספיק מידע להכריע",
		reasonHe: "הבודק אישר שכמה פעילויות נותרו סבירות ואין די מידע להכרעה."
	},
	{
		type: It.IRRELEVANT_ALERT,
		labelHe: "לא רלוונטי לשיוך בלוח",
		reasonHe: "הבודק אישר שההתראה אינה צריכה להיכנס לתהליך שיוך הפעילויות."
	},
	{
		type: It.REJECTED_MATCH,
		labelHe: "ההצעות שגויות. קיימת פעילות אחרת",
		reasonHe: "הבודק דחה את הפעילויות שהוצעו אך לא קבע שאין פעילות מתאימה אחרת."
	}
]);
new Set(Object.values(It)), new Set(Lt);
//#endregion
//#region src/react/scheduleActivityAssignmentReviewState.js
function zt(e) {
	return String(e ?? "").trim();
}
function Bt(e = {}) {
	let t = e.event && typeof e.event == "object" ? e.event : {}, n = zt(e.sourceId || t.id), r = zt(t.alertType) || "החלטת צוות";
	return {
		id: n,
		sourceEventId: `alert_${n}`,
		sourceTable: "alerts",
		sourceKind: "timeline_alert_review_snapshot",
		kind: /עדכון|update/iu.test(r) ? "update" : "alert",
		alertType: r,
		title: zt(t.title) || "התראה שנשמרה לבדיקת צוות",
		date: zt(t.date) || null,
		severity: t.severity == null ? null : Number(t.severity),
		status: zt(t.status) || null,
		href: null,
		activityKey: null,
		reviewSnapshot: !0
	};
}
function Vt(e = [], t = []) {
	let n = Array.isArray(e) ? e : [], r = new Map(n.map((e) => [zt(e?.id), e])), i = /* @__PURE__ */ new Map(), a = [];
	for (let e of Array.isArray(t) ? t : []) {
		let t = zt(e?.sourceId);
		if (!t || i.has(t)) continue;
		let n = r.get(t);
		if (n?.activityKey) continue;
		let o = !n;
		i.set(t, o ? {
			...e,
			detachedFromCurrentFeed: !0
		} : e), o && a.push(Bt(e));
	}
	let o = new Set(i.keys()), s = n.filter((e) => o.has(zt(e?.id))), c = n.filter((e) => !o.has(zt(e?.id)));
	return {
		items: [
			...a,
			...s,
			...c
		],
		agentResults: Object.fromEntries(i),
		detachedCount: a.length
	};
}
//#endregion
//#region src/react/scheduleActivityAssignmentPresentation.js
var Ht = Object.freeze({
	noHardConflict: "לא זוהתה סתירה מהותית",
	canonicalDate: "יש להתראה תאריך מקור תקין",
	activeScheduleActivity: "המועמד שייך לגרסת לוח הזמנים הפעילה",
	unassigned: "ההתראה עדיין אינה משויכת",
	freshRun: "הריצה עדיין עדכנית",
	autoAssignmentEnabled: "מדיניות השיוך האוטומטי פעילה",
	requiredRolesCompleted: "כל בדיקות המודל הנדרשות הושלמו",
	matcherValidatorAgreement: "בודקי המודל הסכימו על אותה פעילות",
	decisionMatch: "התקבלה החלטת התאמה חד-משמעית",
	calibratedThreshold: "ההסתברות המכוילת עברה את הסף",
	margin: "הפער מהמועמד הבא עבר את הסף"
}), Ut = Object.freeze({
	calibrator_unavailable: "לא הוגדר מכייל תואם לריצה",
	artifact_version_mismatch: "גרסת המכייל אינה תואמת לגרסת המנוע",
	feature_version_mismatch: "גרסת נתוני הכיול אינה תואמת לריצה",
	engineVersion_mismatch: "גרסת המכייל אינה תואמת לגרסת המנוע",
	scheduleVersionId_mismatch: "המכייל אינו תואם לגרסת לוח הזמנים",
	settingsVersion_mismatch: "המכייל אינו תואם לגרסת ההגדרות",
	configurationSnapshotId_mismatch: "המכייל אינו תואם לתמונת ההגדרות",
	minimum_evidence_not_met: "עדיין אין מספיק ראיות להפעלת המכייל",
	selected_method_is_control: "ריצת הבקרה לא מפיקה הסתברות מכוילת",
	calibrator_prediction_failed: "המכייל לא הצליח להפיק הסתברות תקפה"
});
function Wt(e) {
	if (e == null || e === "") return null;
	let t = Number(e);
	return Number.isFinite(t) ? t : null;
}
function Gt(e) {
	let t = Wt(e);
	return t == null ? "לא זמין" : Number(t.toFixed(2)).toLocaleString("he-IL", { maximumFractionDigits: 2 });
}
function Kt(e, t, n) {
	!n || e.some((e) => e.key === t || e.label === n) || e.push({
		key: t,
		label: n
	});
}
function qt({ decision: e, gates: t, policy: n, calibratedProbability: r, calibrationStatus: i }) {
	let a = [], o = String(e?.type || e?.decision || "");
	if (o === "no_match" && Kt(a, "decision_no_match", "אף מועמד לא עבר את סף ההצעה"), o === "ambiguous" && Kt(a, "decision_ambiguous", "המודל לא קיבל החלטת התאמה חד-משמעית"), o === "conflict" && Kt(a, "decision_conflict", "זוהתה סתירה מהותית בין הנתונים"), t.calibratedThreshold === !1) if (i === "calibrated" && r != null) {
		let e = Wt(n.calibratedProbabilityThreshold);
		Kt(a, "calibratedThreshold", e == null ? "ההסתברות המכוילת לא עברה את סף המדיניות" : `ההסתברות המכוילת ${Math.round(r * 100)}% נמוכה מהסף ${Gt(e)}%`);
	} else Kt(a, "calibrationUnavailable", Ut[String(e?.calibration?.reason || "")] || "לא הייתה הסתברות מכוילת תקפה לריצה זו");
	if (t.margin === !1) {
		let t = Wt(e?.rankingGap ?? e?.margin), r = Wt(n.minimumRankingGap);
		Kt(a, "margin", t == null || r == null ? "הפער מהמועמד הבא קטן מהפער הנדרש" : `פער הדירוג ${Gt(t)} קטן מהפער הנדרש ${Gt(r)} נקודות`);
	}
	return t.noHardConflict === !1 && Kt(a, "noHardConflict", "זוהתה סתירה מהותית בנתונים"), t.matcherValidatorAgreement === !1 && Kt(a, "matcherValidatorAgreement", "בודק ההתאמה ובודק לוח הזמנים לא הסכימו על אותה פעילות"), t.requiredRolesCompleted === !1 && Kt(a, "requiredRolesCompleted", "לא כל בדיקות המודל הנדרשות הושלמו"), t.canonicalDate === !1 && Kt(a, "canonicalDate", "להתראה אין תאריך מקור תקין"), t.activeScheduleActivity === !1 && Kt(a, "activeScheduleActivity", "המועמד אינו שייך לגרסת לוח הזמנים הפעילה"), t.freshRun === !1 && Kt(a, "freshRun", "הריצה אינה עדכנית עוד"), t.unassigned === !1 && Kt(a, "unassigned", "ההתראה כבר משויכת לפעילות"), t.autoAssignmentEnabled === !1 && Kt(a, "autoAssignmentEnabled", "מדיניות השיוך האוטומטי כבויה כרגע"), !a.length && e?.autoAssigned !== !0 && Kt(a, "humanReview", "המדיניות דרשה בדיקה אנושית לפני שיוך"), a;
}
function Jt(e = {}) {
	let t = e && typeof e == "object" ? e : {}, n = t.decision && typeof t.decision == "object" ? t.decision : {}, r = n.gates && typeof n.gates == "object" ? n.gates : {}, i = n.policy && typeof n.policy == "object" ? n.policy : {}, a = Wt(n.rankingScore ?? n.confidence) ?? 0, o = Wt(n.runnerUpRankingScore ?? n.runnerUpConfidence), s = Wt(n.rankingGap ?? n.margin) ?? 0, c = Wt(n.calibratedProbability), l = String(n.calibration?.status || "unavailable"), u = l === "calibrated" && c != null ? Math.max(0, Math.min(1, c)) : null, d = Array.isArray(t.candidates) && t.candidates.length > 1 || o != null && o > 0, f = Object.entries(Ht).filter(([e]) => typeof r[e] == "boolean").map(([e, t]) => ({
		key: e,
		label: t,
		passed: r[e] === !0
	})), p = [
		{
			key: "engineVersion",
			label: "גרסת מנוע",
			value: t.engineVersion || n.engineVersion || null
		},
		{
			key: "settingsVersion",
			label: "גרסת הגדרות",
			value: t.settingsVersion || n.settingsVersion || null
		},
		{
			key: "scheduleVersionId",
			label: "גרסת לוח זמנים",
			value: t.scheduleVersionId || n.scheduleVersionId || null
		},
		{
			key: "calibrator",
			label: "מכייל",
			value: n.calibration?.artifactId || null
		},
		{
			key: "calibrationStatus",
			label: "מצב כיול",
			value: l || null
		}
	].filter((e) => e.value);
	return {
		rankingScore: a,
		runnerUpRankingScore: o,
		rankingGap: s,
		hasRunnerUp: d,
		calibratedProbability: u,
		calibrationStatus: l,
		policy: i,
		reviewReasons: qt({
			decision: n,
			gates: r,
			policy: i,
			calibratedProbability: u,
			calibrationStatus: l
		}),
		gateRows: f,
		auditItems: p
	};
}
//#endregion
//#region src/react/SchedulePage.jsx
var Yt = {
	on_track: "בזמן",
	watch: "במעקב",
	at_risk: "בסיכון",
	delayed_vs_contractor: "באיחור מול לוח הקבלן",
	delayed_vs_contract: "באיחור מול החוזה",
	milestone_at_risk: "אבן דרך בסיכון",
	milestone_delayed: "אבן דרך באיחור",
	hidden_slippage: "דחיית לו\"ז שקטה",
	completed_late: "הושלמה באיחור",
	completed_on_time: "הושלמה בזמן",
	insufficient_data: "נתונים חסרים",
	source_conflict: "סתירה בין מקורות",
	not_started: "טרם החלה",
	blocked: "חסומה"
}, Xt = {
	on_track: "ok",
	completed_on_time: "ok",
	watch: "watch",
	at_risk: "warn",
	milestone_at_risk: "warn",
	hidden_slippage: "warn",
	completed_late: "warn",
	delayed_vs_contractor: "bad",
	delayed_vs_contract: "bad",
	milestone_delayed: "bad",
	blocked: "bad",
	source_conflict: "conflict",
	insufficient_data: "unknown",
	not_started: "idle"
}, Zt = {
	contract_finish: "החוזה",
	contractor_planned_finish: "לוח הקבלן",
	forecast_finish: "תחזית"
}, Qt = {
	contractAxis: "ציר חוזי",
	scheduleVersions: "גרסאות לוח",
	dependencies: "תלויות",
	observedEvents: "אירועי שטח",
	calendar: "לוח שנה"
}, $t = [
	"ינו",
	"פבר",
	"מרץ",
	"אפר",
	"מאי",
	"יוני",
	"יולי",
	"אוג",
	"ספט",
	"אוק",
	"נוב",
	"דצמ"
], en = 120;
async function tn(e, { method: t = "GET", body: n = null, timeoutMs: r = 12e4, cache: i = "default" } = {}) {
	let a = new AbortController(), o = setTimeout(() => a.abort(), r);
	try {
		let r = await fetch(e, {
			method: t,
			headers: n ? { "Content-Type": "application/json" } : void 0,
			body: n ? JSON.stringify(n) : void 0,
			cache: i,
			signal: a.signal
		}), o = await r.json().catch(() => ({}));
		if (!r.ok) throw Error(o.error || `HTTP ${r.status}`);
		return o;
	} finally {
		clearTimeout(o);
	}
}
function nn(e = []) {
	let t = e.map(({ label: e, error: t }) => `${e}: ${t?.message || "שגיאה לא ידועה"}`), n = /(?:522|connection terminated|connection timeout|failed to fetch|abort|timeout)/iu;
	return `${t.some((e) => n.test(e)) ? "APP DATA אינו זמין כרגע (522/timeout). נתוני לוח הזמנים המוצגים חלקיים או אינם זמינים." : "לא ניתן היה להשלים את טעינת נתוני לוח הזמנים. הנתונים המוצגים עשויים להיות חלקיים."} לא בוצע שינוי בנתונים. אפשר לנסות שוב לאחר שחיבור Supabase יתאושש.`;
}
function rn(e) {
	if (!e) return "—";
	if (e.daysLate != null) {
		let t = e.workingDaysLate == null ? "" : ` (${e.workingDaysLate} ימי עבודה)`;
		return `באיחור ${e.daysLate} ימים${t}`;
	}
	if (e.daysRemaining != null) {
		if (e.daysRemaining === 0) return "היום";
		let t = e.workingDaysRemaining == null ? "" : ` (${e.workingDaysRemaining} ימי עבודה)`;
		return `נותרו ${e.daysRemaining} ימים${t}`;
	}
	return "—";
}
function an(e) {
	return !e?.basis || !e?.basisDate ? "ללא בסיס" : `מול ${Zt[e.basis] ?? e.basis}: ${e.basisDate}`;
}
var on = ({ status: e }) => /* @__PURE__ */ (0, x.jsx)("span", {
	className: `schedBadge schedTone-${Xt[e] ?? "unknown"}`,
	children: Yt[e] ?? e
}), sn = ({ confidence: e }) => {
	if (!e) return null;
	let t = e.level ?? "low", n = t === "high" ? "ביטחון גבוה" : t === "medium" ? "ביטחון בינוני" : "ביטחון נמוך";
	return /* @__PURE__ */ (0, x.jsxs)("span", {
		className: `schedBadge schedConf-${t}`,
		title: `ציון: ${e.score}`,
		children: [t === "low" ? "⚠ " : "", n]
	});
}, cn = ({ gates: e, compact: t = !1 }) => e ? /* @__PURE__ */ (0, x.jsxs)("div", {
	className: `schedGates ${t ? "is-compact" : ""}`,
	children: [!t && /* @__PURE__ */ (0, x.jsx)("span", {
		className: "schedGatesTitle",
		children: "מה נבדק:"
	}), Object.entries(Qt).map(([t, n]) => {
		let r = e[t], i = r === "ok" || t === "scheduleVersions" && Number(r) > 1, a = t === "scheduleVersions" ? `${n}: ${r}` : n;
		return /* @__PURE__ */ (0, x.jsxs)("span", {
			className: `schedGate ${i ? "is-ok" : r === "stale" ? "is-stale" : "is-missing"}`,
			title: r === "missing" ? "לא זמין — לא נבדק, לא נלקח בחשבון" : r === "stale" ? "קיים אך לא מעודכן" : "נבדק",
			children: [
				i ? "✓" : r === "stale" ? "◐" : "✗",
				" ",
				a
			]
		}, t);
	})]
}) : null, ln = ({ showLateLines: e = !0 }) => /* @__PURE__ */ (0, x.jsxs)("div", {
	className: "axisLegend",
	children: [
		/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("i", { className: "axisSwatch swPlan" }), " תכנון הקבלן"] }),
		/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("i", { className: "axisSwatch swFill" }), " % ביצוע מדווח"] }),
		e ? /* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("i", { className: "axisSwatch swLate" }), " חריגה עד \"נכון ל-\""] }) : null,
		/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("i", {
			className: "axisSwatch swForecast",
			children: "◆"
		}), " תחזית סיום"] }),
		/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("i", {
			className: "axisSwatch swContract",
			children: "⚑"
		}), " אבן דרך חוזית"] }),
		/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("i", {
			className: "axisSwatch swTrigger",
			children: "▶"
		}), " תחילת ספירה חוזית"] }),
		/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("i", { className: "axisSwatch swObserved" }), " ביצוע נצפה (BIDoc)"] }),
		/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("i", {
			className: "axisSwatch swActivityEvent",
			children: "●"
		}), " עדכון / התראה משויכים"] }),
		/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("i", { className: "axisSwatch swToday" }), " קו \"נכון ל-\""] })
	]
});
function un({ indicator: e, scale: t, asOf: n, showLateLines: r = !0, selected: i, onSelect: a, eventCount: o = 0, expanded: s = !1, onToggleEvents: c }) {
	let l = e.timing ?? {}, u = e.lateness ?? {}, d = t.pos(l.plannedStart), f = t.pos(l.plannedFinish), p = t.pos(l.contractFinish), m = t.pos(l.forecastFinish), h = t.pos(l.observedStart), g = t.pos(l.observedFinish), _ = t.pos(u.basisDate), v = t.pos(n), y = l.percentComplete, b = u.isLate === !0;
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: `axisRow ${i ? "is-selected" : ""}`,
		onClick: () => a(e),
		children: [/* @__PURE__ */ (0, x.jsxs)("div", {
			className: "axisTrack",
			dir: "ltr",
			children: [
				/* @__PURE__ */ (0, x.jsx)("div", {
					className: "axisLane",
					children: p == null ? null : /* @__PURE__ */ (0, x.jsx)("span", {
						className: "axisContractFlag",
						style: { left: `${p}%` },
						title: `מועד חוזי: ${l.contractFinish}`,
						children: "⚑"
					})
				}),
				/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "axisLane",
					children: [d != null && f != null && /* @__PURE__ */ (0, x.jsx)("div", {
						className: `axisBarPlan ${e.subject.isMilestone ? "is-milestone" : ""}`,
						style: {
							left: `${d}%`,
							width: `${Math.max(f - d, .6)}%`
						},
						title: `תכנון: ${l.plannedStart} → ${l.plannedFinish}`,
						children: y != null && y > 0 ? /* @__PURE__ */ (0, x.jsx)("div", {
							className: "axisBarFill",
							style: { width: `${y}%` },
							title: `${y}% ביצוע מדווח`
						}) : null
					}), r && b && _ != null && v != null && v > _ && /* @__PURE__ */ (0, x.jsx)("div", {
						className: "axisBarLate",
						style: {
							left: `${_}%`,
							width: `${v - _}%`
						},
						title: `${rn(u)} — ${an(u)}`
					})]
				}),
				/* @__PURE__ */ (0, x.jsx)("div", {
					className: "axisLane",
					children: h != null || g != null ? /* @__PURE__ */ (0, x.jsx)("div", {
						className: "axisBarObserved",
						style: {
							left: `${h ?? g}%`,
							width: `${Math.max((g ?? h) - (h ?? g), .6)}%`
						},
						title: `ביצוע נצפה: ${l.observedStart ?? "?"} → ${l.observedFinish ?? "?"}`
					}) : m == null ? null : /* @__PURE__ */ (0, x.jsx)("span", {
						className: "axisForecast",
						style: { left: `${m}%` },
						title: `תחזית סיום: ${l.forecastFinish}`,
						children: "◆"
					})
				})
			]
		}), /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "axisName",
			children: [/* @__PURE__ */ (0, x.jsxs)("span", {
				className: "axisNameTitleLine",
				children: [o ? /* @__PURE__ */ (0, x.jsxs)("button", {
					type: "button",
					className: "axisExpandBtn",
					"aria-expanded": s,
					"aria-label": `${s ? "סגור" : "פתח"} ${o} עדכונים והתראות`,
					onClick: (e) => {
						e.stopPropagation(), c();
					},
					children: [s ? "▾" : "◂", /* @__PURE__ */ (0, x.jsx)("b", { children: o })]
				}) : null, /* @__PURE__ */ (0, x.jsxs)("span", {
					className: "axisNameText",
					title: e.subject.name,
					children: [e.subject.isMilestone ? "◆ " : "", e.subject.name]
				})]
			}), /* @__PURE__ */ (0, x.jsxs)("span", {
				className: "axisNameMeta",
				children: [/* @__PURE__ */ (0, x.jsx)(on, { status: e.status }), /* @__PURE__ */ (0, x.jsx)("span", {
					className: "axisLateText",
					children: rn(u)
				})]
			})]
		})]
	});
}
function dn({ item: e, scale: t }) {
	let n = t.pos(e.date);
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "axisEventRow",
		children: [/* @__PURE__ */ (0, x.jsx)("div", {
			className: "axisTrack",
			dir: "ltr",
			children: n == null ? null : /* @__PURE__ */ (0, x.jsx)("span", {
				className: `axisEventPoint is-${e.kind}`,
				style: { left: `${n}%` },
				title: `${e.alertType} · ${e.date} · ${e.title}`,
				children: "●"
			})
		}), /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "axisName axisEventName",
			children: [
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: `activityUpdateKind is-${e.kind}`,
					children: e.kind === "update" ? "עדכון" : "התראה"
				}),
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "axisNameText",
					title: e.title,
					children: e.title
				}),
				/* @__PURE__ */ (0, x.jsx)("time", { children: e.date || "ללא תאריך" })
			]
		})]
	});
}
function fn({ indicators: e, allIndicators: t, pendingConditions: n, timelineItems: r, asOf: i, showLateLines: a, showAsOfMarker: o, selected: s, onSelect: c }) {
	let [l, u] = (0, b.useState)(() => /* @__PURE__ */ new Set()), d = (0, b.useMemo)(() => (n ?? []).flatMap((e) => {
		let t = e?.metadata?.trigger_evidence?.provisionalDueDate;
		return t ? [{
			date: t,
			name: e.name || "אבן דרך חוזית",
			provisional: !0
		}] : [];
	}), [n]), f = (0, b.useMemo)(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t of n ?? []) {
			let n = t?.trigger_event_date;
			if (!n) continue;
			let r = e.get(n) || {
				date: n,
				names: []
			}, i = t.name || "נקודת זמן חוזית";
			r.names.includes(i) || r.names.push(i), e.set(n, r);
		}
		return [...e.values()].map((e) => ({
			date: e.date,
			name: e.names.join(" · "),
			count: e.names.length
		}));
	}, [n]), p = (0, b.useMemo)(() => [
		...t ?? e,
		...d.map((e) => ({ timing: { contractFinish: e.date } })),
		...f.map((e) => ({ timing: { contractFinish: e.date } })),
		...(r ?? []).filter((e) => e.activityKey && e.date).map((e) => ({ timing: { contractFinish: e.date } }))
	], [
		t,
		e,
		d,
		f,
		r
	]), m = o ? e : t ?? e, h = (0, b.useMemo)(() => _t(m, o ? i : null, p), [
		m,
		p,
		i,
		o
	]), g = (0, b.useMemo)(() => {
		let n = /* @__PURE__ */ new Map();
		for (let r of t ?? e) {
			let e = r.timing?.contractFinish;
			!e || n.has(e) || n.set(e, {
				date: e,
				name: r.subject?.milestoneKey ? r.subject.name : "אבן דרך חוזית"
			});
		}
		for (let e of d) n.has(e.date) || n.set(e.date, e);
		return [...n.values()];
	}, [
		e,
		t,
		d
	]), _ = (0, b.useMemo)(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t of r ?? []) {
			if (!t.activityKey || !t.date) continue;
			let n = e.get(t.activityKey) || [];
			n.push(t), e.set(t.activityKey, n);
		}
		for (let t of e.values()) t.sort((e, t) => String(e.date).localeCompare(String(t.date)));
		return e;
	}, [r]), v = (e) => u((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	});
	if (!h) return /* @__PURE__ */ (0, x.jsx)("div", {
		className: "schedEmpty",
		children: "אין תאריכים להצגה"
	});
	let y = e.slice(0, en), S = o ? h.pos(i) : null, C = a && o;
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "axesView",
		children: [
			/* @__PURE__ */ (0, x.jsx)(ln, { showLateLines: C }),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "axesBody",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "axesTimeArea",
					dir: "ltr",
					children: [/* @__PURE__ */ (0, x.jsx)("div", {
						className: "axesMonths",
						children: h.months.map((e) => /* @__PURE__ */ (0, x.jsxs)("span", {
							className: "axesMonthTick",
							style: { left: `${e.left}%` },
							children: [
								$t[e.month],
								" ",
								String(e.year).slice(2)
							]
						}, e.iso))
					}), /* @__PURE__ */ (0, x.jsxs)("div", {
						className: "axesRowsOverlay",
						children: [
							h.months.map((e) => /* @__PURE__ */ (0, x.jsx)("span", {
								className: "axesGridLine",
								style: { left: `${e.left}%` }
							}, e.iso)),
							f.map((e) => {
								let t = h.pos(e.date);
								if (t == null) return null;
								let n = `תחילת ספירה: ${e.name} · ${gt(e.date)}`;
								return /* @__PURE__ */ (0, x.jsx)("span", {
									className: "axesTriggerLine",
									style: { left: `${t}%` },
									title: n,
									children: /* @__PURE__ */ (0, x.jsxs)("label", { children: [
										"▶ ",
										n,
										e.count > 1 ? ` (${e.count})` : ""
									] })
								}, `trigger:${e.date}`);
							}),
							g.map((e) => {
								let t = h.pos(e.date);
								return t == null ? null : /* @__PURE__ */ (0, x.jsx)("span", {
									className: `axesContractLine ${e.provisional ? "is-provisional" : ""}`,
									style: { left: `${t}%` },
									title: e.provisional ? "מועד משוער בלבד — ממתין להשלמת לוח ימי העבודה והחגים" : void 0,
									children: /* @__PURE__ */ (0, x.jsxs)("label", { children: [
										"⚑ ",
										e.provisional ? "משוער: " : "",
										e.name,
										" · ",
										e.date
									] })
								}, `${e.date}:${e.name}`);
							}),
							S != null && /* @__PURE__ */ (0, x.jsx)("span", {
								className: "axesTodayLine",
								style: { left: `${S}%` },
								children: /* @__PURE__ */ (0, x.jsxs)("label", { children: ["נכון ל-", i] })
							})
						]
					})]
				}), /* @__PURE__ */ (0, x.jsx)("div", {
					className: "axesRows",
					children: y.map((e) => {
						let t = vt(e), n = _.get(t) || [], r = l.has(t);
						return /* @__PURE__ */ (0, x.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)(un, {
							indicator: e,
							scale: h,
							asOf: i,
							showLateLines: C,
							selected: vt(s) === t,
							onSelect: c,
							eventCount: n.length,
							expanded: r,
							onToggleEvents: () => v(t)
						}), r ? n.map((e) => /* @__PURE__ */ (0, x.jsx)(dn, {
							item: e,
							scale: h
						}, `${e.sourceTable}:${e.id}`)) : null] }, t);
					})
				})]
			}),
			e.length > en ? /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "axesCapNote",
				children: [
					"מוצגות ",
					en,
					" הפעילויות החמורות מתוך ",
					e.length,
					" — צמצם עם הפילטרים למעלה"
				]
			}) : null
		]
	});
}
function pn({ activities: e, value: t, disabled: n, busy: r, onChange: i }) {
	let a = (0, b.useRef)(null), [o, s] = (0, b.useState)(""), c = e.find((e) => e.key === t), l = e.filter((e) => `${e.name} ${e.dateLabel}`.toLocaleLowerCase("he").includes(o.trim().toLocaleLowerCase("he"))).slice(0, 80), u = (e) => {
		i(e), s(""), a.current && (a.current.open = !1);
	};
	return /* @__PURE__ */ (0, x.jsxs)("details", {
		ref: a,
		className: "activityPicker",
		children: [/* @__PURE__ */ (0, x.jsx)("summary", {
			className: t ? "" : "is-empty",
			"aria-disabled": n || r,
			onClick: (e) => {
				(n || r) && e.preventDefault();
			},
			children: r ? "שומר…" : c ? `${c.name} · ${c.dateLabel}` : "בחר פעילות"
		}), /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "activityPickerMenu",
			children: [
				/* @__PURE__ */ (0, x.jsx)("input", {
					type: "search",
					value: o,
					onChange: (e) => s(e.target.value),
					placeholder: "חיפוש פעילות…",
					autoFocus: !0
				}),
				t ? /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					className: "activityPickerClear",
					onClick: () => u(null),
					children: "נקה שיוך"
				}) : null,
				/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "activityPickerOptions",
					children: [l.map((e) => /* @__PURE__ */ (0, x.jsxs)("button", {
						type: "button",
						className: e.key === t ? "is-selected" : "",
						onClick: () => u(e.key),
						title: e.name,
						children: [/* @__PURE__ */ (0, x.jsx)("span", { children: e.name }), /* @__PURE__ */ (0, x.jsx)("small", { children: e.dateLabel })]
					}, e.key)), l.length ? null : /* @__PURE__ */ (0, x.jsx)("span", {
						className: "activityPickerEmpty",
						children: "לא נמצאה פעילות"
					})]
				})
			]
		})]
	});
}
function mn({ items: e, activities: t, busyId: n, onAssign: r, agentBusyId: i, agentResults: a, onRunAgent: o, onConfirmAgent: s, onRejectAgent: c, agentBatch: l, onStartAgentBatch: u, onStopAgentBatch: d, onResumeAgentBatch: f, onRestartAgentBatch: p, timeFilterEnabled: m, onTimeFilterChange: h, batchLimit: g, onBatchLimitChange: _, labelCoverage: v, shadowObservedSourceIds: y }) {
	let [S, C] = (0, b.useState)(() => ({ ...Ct })), [w, T] = (0, b.useState)(100), E = (0, b.useDeferredValue)(S.query), D = (0, b.useDeferredValue)(S.text), O = (0, b.useDeferredValue)(S.activity), ee = (0, b.useMemo)(() => ({
		...S,
		query: E,
		text: D,
		activity: O
	}), [
		S,
		E,
		D,
		O
	]), k = (0, b.useMemo)(() => Et(e, t, ee), [
		e,
		t,
		ee
	]), A = k.filter((e) => e.activityKey).length, j = Object.values(a || {}).filter((e) => e?.persistedReview && !e?.approved && !e?.rejected).length, M = Array.isArray(y), N = (0, b.useMemo)(() => M ? kt(k, { excludedSourceIds: y }).length : 0, [
		k,
		M,
		y
	]), P = Math.min(N, Ot(g)), F = (0, b.useMemo)(() => [...new Set(e.map((e) => e.severity).filter((e) => e != null))].sort((e, t) => Number(e) - Number(t)), [e]), I = (0, b.useMemo)(() => [...new Set(e.map((e) => String(e.status || "").trim()).filter(Boolean))].sort((e, t) => e.localeCompare(t, "he")), [e]), L = Tt(S), R = (0, b.useCallback)((e, t) => {
		C((n) => ({
			...n,
			[e]: t
		})), T(100);
	}, []), z = (0, b.useCallback)(() => {
		C({ ...Ct }), T(100);
	}, []), B = l.status === yt.RUNNING || l.status === yt.STOPPING, V = !!(i || n), H = Ft(l);
	return /* @__PURE__ */ (0, x.jsxs)("section", {
		className: "activityUpdatesPanel",
		"aria-labelledby": "activity-updates-title",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "activityUpdatesHead",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h3", {
					id: "activity-updates-title",
					children: "עדכונים והתראות על ציר הזמן"
				}), /* @__PURE__ */ (0, x.jsxs)("p", {
					"aria-live": "polite",
					children: [
						L ? `${k.length} מתוך ${e.length}` : e.length,
						" פריטים · ",
						A,
						" משויכים לפעילות",
						j ? ` · ${j} ממתינים להחלטת צוות` : "",
						v ? ` · ${v.caseCount || 0} תוויות כיול מפורשות` : ""
					]
				})] }), /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "activityUpdatesHeadTools",
					children: [
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "activityAgentBatchControls",
							"aria-label": "בדיקה קבוצתית של התראות לא משויכות",
							children: [
								/* @__PURE__ */ (0, x.jsxs)("label", {
									className: "activityAgentBatchLimit",
									children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "כמות לבדיקה" }), /* @__PURE__ */ (0, x.jsx)("select", {
										value: g,
										disabled: B,
										onChange: (e) => _(Ot(e.target.value)),
										children: bt.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
											value: e,
											children: e
										}, e))
									})]
								}),
								/* @__PURE__ */ (0, x.jsxs)("label", {
									className: "activityAgentTimeFilter",
									title: "בריצה קבוצתית בלבד: דלג על התראות שאינן קשורות לזמן, עיכוב, תאריך או לוח זמנים",
									children: [/* @__PURE__ */ (0, x.jsx)("input", {
										type: "checkbox",
										checked: m,
										disabled: B,
										onChange: (e) => h(e.target.checked)
									}), /* @__PURE__ */ (0, x.jsx)("span", { children: "סינון זמן" })]
								}),
								l.status === yt.PAUSED ? /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									className: "activityAgentBatchButton is-primary",
									disabled: V,
									onClick: f,
									children: "המשך מאותה נקודה"
								}), /* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									className: "activityAgentBatchButton",
									disabled: V || !N,
									onClick: () => p(k, g),
									children: "הרץ מחדש"
								})] }) : l.status === yt.COMPLETED ? /* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									className: "activityAgentBatchButton",
									disabled: !N,
									onClick: () => p(k, g),
									children: "הרץ מחדש"
								}) : /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									className: "activityAgentBatchButton is-primary",
									disabled: B || V || !N,
									onClick: () => u(k, g),
									children: M ? N ? `בדוק ${P} מתוך ${N} חדשות` : "אין התראות חדשות לבדיקה" : "היסטוריית הבדיקות אינה זמינה"
								}), B ? /* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									className: "activityAgentBatchButton is-stop",
									disabled: l.status === yt.STOPPING,
									onClick: d,
									children: l.status === yt.STOPPING ? "עוצר…" : "עצור"
								}) : null] })
							]
						}),
						M ? N ? /* @__PURE__ */ (0, x.jsxs)("p", {
							className: "activityAgentBatchExplanation",
							children: [N, " התראות חדשות ממתינות לבדיקה. מקרים שכבר נשמרו במצב הצל אינם נספרים שוב."]
						}) : null : /* @__PURE__ */ (0, x.jsx)("p", {
							className: "activityAgentBatchExplanation",
							children: "לא ניתן להתחיל בדיקה קבוצתית בלי היסטוריית המקרים שכבר נבדקו."
						}),
						H ? /* @__PURE__ */ (0, x.jsxs)("div", {
							className: `activityAgentBatchStatus is-${l.status}`,
							role: "status",
							"aria-live": "polite",
							children: [/* @__PURE__ */ (0, x.jsx)("progress", {
								max: Math.max(l.total, 1),
								value: l.processed,
								"aria-label": H
							}), /* @__PURE__ */ (0, x.jsx)("span", { children: H })]
						}) : null,
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "activityUpdatesGlobalFilter",
							children: [/* @__PURE__ */ (0, x.jsx)("input", {
								type: "search",
								value: S.query,
								onChange: (e) => R("query", e.target.value),
								placeholder: "חיפוש כללי בעדכונים והתראות…",
								"aria-label": "חיפוש כללי בעדכונים והתראות"
							}), /* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								onClick: z,
								disabled: !L,
								children: "נקה מסננים"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "activityUpdatesTableWrap",
				children: /* @__PURE__ */ (0, x.jsxs)("table", {
					className: "activityUpdatesTable",
					children: [/* @__PURE__ */ (0, x.jsxs)("thead", { children: [/* @__PURE__ */ (0, x.jsxs)("tr", {
						className: "activityUpdatesHeaderRow",
						children: [
							/* @__PURE__ */ (0, x.jsx)("th", { children: "סוג" }),
							/* @__PURE__ */ (0, x.jsx)("th", { children: "תאריך" }),
							/* @__PURE__ */ (0, x.jsx)("th", { children: "התראה / עדכון" }),
							/* @__PURE__ */ (0, x.jsx)("th", { children: "חומרה" }),
							/* @__PURE__ */ (0, x.jsx)("th", { children: "סטטוס" }),
							/* @__PURE__ */ (0, x.jsx)("th", { children: "שיוך לפעילות בלוח" })
						]
					}), /* @__PURE__ */ (0, x.jsxs)("tr", {
						className: "activityUpdatesFilterRow",
						children: [
							/* @__PURE__ */ (0, x.jsx)("th", { children: /* @__PURE__ */ (0, x.jsxs)("select", {
								value: S.kind,
								onChange: (e) => R("kind", e.target.value),
								"aria-label": "סינון לפי סוג",
								children: [
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "",
										children: "כל הסוגים"
									}),
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "alert",
										children: "התראות"
									}),
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "update",
										children: "עדכונים"
									})
								]
							}) }),
							/* @__PURE__ */ (0, x.jsx)("th", { children: /* @__PURE__ */ (0, x.jsxs)("div", {
								className: "activityUpdatesDateFilter",
								children: [/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "מ־" }), /* @__PURE__ */ (0, x.jsx)("input", {
									type: "date",
									value: S.dateFrom,
									max: S.dateTo || void 0,
									onChange: (e) => R("dateFrom", e.target.value),
									"aria-label": "סינון מתאריך"
								})] }), /* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "עד" }), /* @__PURE__ */ (0, x.jsx)("input", {
									type: "date",
									value: S.dateTo,
									min: S.dateFrom || void 0,
									onChange: (e) => R("dateTo", e.target.value),
									"aria-label": "סינון עד תאריך"
								})] })]
							}) }),
							/* @__PURE__ */ (0, x.jsx)("th", { children: /* @__PURE__ */ (0, x.jsx)("input", {
								type: "search",
								value: S.text,
								onChange: (e) => R("text", e.target.value),
								placeholder: "חיפוש בתוכן…",
								"aria-label": "סינון לפי תוכן ההתראה או העדכון"
							}) }),
							/* @__PURE__ */ (0, x.jsx)("th", { children: /* @__PURE__ */ (0, x.jsxs)("select", {
								value: S.severity,
								onChange: (e) => R("severity", e.target.value),
								"aria-label": "סינון לפי חומרה",
								children: [/* @__PURE__ */ (0, x.jsx)("option", {
									value: "",
									children: "הכול"
								}), F.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
									value: e,
									children: e
								}, e))]
							}) }),
							/* @__PURE__ */ (0, x.jsx)("th", { children: /* @__PURE__ */ (0, x.jsxs)("select", {
								value: S.status,
								onChange: (e) => R("status", e.target.value),
								"aria-label": "סינון לפי סטטוס",
								children: [/* @__PURE__ */ (0, x.jsx)("option", {
									value: "",
									children: "כל הסטטוסים"
								}), I.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
									value: e,
									children: e
								}, e))]
							}) }),
							/* @__PURE__ */ (0, x.jsx)("th", { children: /* @__PURE__ */ (0, x.jsxs)("div", {
								className: "activityUpdatesAssignmentFilter",
								children: [/* @__PURE__ */ (0, x.jsxs)("select", {
									value: S.assignmentState,
									onChange: (e) => R("assignmentState", e.target.value),
									"aria-label": "סינון לפי מצב שיוך",
									children: [
										/* @__PURE__ */ (0, x.jsx)("option", {
											value: "",
											children: "כל השיוכים"
										}),
										/* @__PURE__ */ (0, x.jsx)("option", {
											value: "assigned",
											children: "משויכים בלבד"
										}),
										/* @__PURE__ */ (0, x.jsx)("option", {
											value: "unassigned",
											children: "לא משויכים"
										})
									]
								}), /* @__PURE__ */ (0, x.jsx)("input", {
									type: "search",
									value: S.activity,
									onChange: (e) => R("activity", e.target.value),
									placeholder: "שם פעילות…",
									"aria-label": "סינון לפי שם הפעילות המשויכת"
								})]
							}) })
						]
					})] }), /* @__PURE__ */ (0, x.jsxs)("tbody", { children: [k.slice(0, w).map((e) => {
						let l = a?.[e.id], u = i === e.id, d = Mt(l), f = Nt(e, l), p = u || n === e.id || B, m = !!(l?.runId && l?.auditPersisted), h = !!(l?.persistedReview && l?.reviewId), g = jt(e), _ = Jt(l);
						return /* @__PURE__ */ (0, x.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, x.jsxs)("tr", {
							className: e.activityKey ? "is-assigned" : "",
							children: [
								/* @__PURE__ */ (0, x.jsx)("td", { children: /* @__PURE__ */ (0, x.jsx)("span", {
									className: `activityUpdateKind is-${e.kind}`,
									children: e.kind === "update" ? "עדכון" : "התראה"
								}) }),
								/* @__PURE__ */ (0, x.jsx)("td", {
									className: "activityUpdateDate",
									children: e.date || /* @__PURE__ */ (0, x.jsx)("span", {
										title: "נדרש data_date אמיתי",
										children: "ללא תאריך"
									})
								}),
								/* @__PURE__ */ (0, x.jsxs)("td", { children: [/* @__PURE__ */ (0, x.jsx)("div", {
									className: "activityUpdateTitle",
									title: e.title,
									children: e.href ? /* @__PURE__ */ (0, x.jsx)("a", {
										href: e.href,
										target: "_blank",
										rel: "noreferrer",
										children: e.title
									}) : e.title
								}), /* @__PURE__ */ (0, x.jsx)("small", { children: e.alertType })] }),
								/* @__PURE__ */ (0, x.jsx)("td", { children: e.severity ?? "—" }),
								/* @__PURE__ */ (0, x.jsx)("td", { children: e.status || "—" }),
								/* @__PURE__ */ (0, x.jsx)("td", { children: /* @__PURE__ */ (0, x.jsxs)("div", {
									className: "activityAssignmentActions",
									children: [/* @__PURE__ */ (0, x.jsx)(pn, {
										activities: t,
										value: e.activityKey,
										disabled: !e.date || B || l?.detachedFromCurrentFeed,
										busy: n === e.id,
										onChange: (t) => r(e, t)
									}), g ? /* @__PURE__ */ (0, x.jsx)("span", {
										className: `activityAssignmentMethod is-${g.key}`,
										children: g.label
									}) : /* @__PURE__ */ (0, x.jsx)("button", {
										type: "button",
										className: "activityAgentButton",
										disabled: !e.date || u || n === e.id || B || l?.detachedFromCurrentFeed,
										onClick: () => o(e),
										title: "בדוק התאמה והצג הצעות לפעילות עבור שורה זו",
										children: u ? "בודק התאמה…" : "בדיקת התאמה"
									})]
								}) })
							]
						}), l ? /* @__PURE__ */ (0, x.jsx)("tr", {
							className: "activityAgentResultRow",
							children: /* @__PURE__ */ (0, x.jsx)("td", {
								colSpan: 6,
								children: l.error ? /* @__PURE__ */ (0, x.jsx)("div", {
									className: "activityAgentResult is-error",
									children: l.error
								}) : l.status === "filtered_out" ? /* @__PURE__ */ (0, x.jsxs)("div", {
									className: "activityAgentResult is-filtered",
									children: [/* @__PURE__ */ (0, x.jsxs)("div", {
										className: "activityAgentResultHead",
										children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: "דולג על ידי סינון זמן" }), /* @__PURE__ */ (0, x.jsxs)("span", { children: [
											"ביטחון ",
											l.timeFilter?.confidence ?? 0,
											"%"
										] })]
									}), /* @__PURE__ */ (0, x.jsx)("p", { children: l.timeFilter?.reason || "ההתראה אינה קשורה לזמן, עיכוב, תאריך או לוח זמנים." })]
								}) : /* @__PURE__ */ (0, x.jsxs)("div", {
									className: `activityAgentResult ${l.decision?.autoAssigned ? "is-auto" : ""}`,
									children: [
										/* @__PURE__ */ (0, x.jsxs)("div", {
											className: "activityAgentResultHead",
											children: [/* @__PURE__ */ (0, x.jsxs)("div", {
												className: "activityAgentResultIdentity",
												children: [
													/* @__PURE__ */ (0, x.jsx)("small", { children: "ההתראה שנבדקת" }),
													/* @__PURE__ */ (0, x.jsx)("strong", {
														title: f.alertTitle,
														children: f.alertTitle
													}),
													/* @__PURE__ */ (0, x.jsxs)("span", { children: [
														/* @__PURE__ */ (0, x.jsx)("b", { children: "הצעת הסוכן המובילה:" }),
														" ",
														f.recommendation
													] })
												]
											}), /* @__PURE__ */ (0, x.jsxs)("div", {
												className: "activityAgentResultScores",
												"aria-label": "נתוני דירוג וכיול",
												children: [
													/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("b", { children: "ציון התאמה מוביל" }), Gt(_.rankingScore)] }),
													_.hasRunnerUp ? /* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("b", { children: "ציון האפשרות השנייה" }), Gt(_.runnerUpRankingScore)] }) : null,
													/* @__PURE__ */ (0, x.jsxs)("span", { children: [
														/* @__PURE__ */ (0, x.jsx)("b", { children: "פער בדירוג" }),
														Gt(_.rankingGap),
														" נקודות"
													] }),
													/* @__PURE__ */ (0, x.jsxs)("span", {
														className: _.calibratedProbability == null ? "is-unavailable" : "is-calibrated",
														children: [/* @__PURE__ */ (0, x.jsx)("b", { children: "הסתברות מכוילת" }), _.calibratedProbability == null ? "לא זמינה בריצה זו" : `${Math.round(_.calibratedProbability * 100)}%`]
													})
												]
											})]
										}),
										l.persistedReview ? /* @__PURE__ */ (0, x.jsx)("span", {
											className: `activityAgentSharedReviewBadge ${l.approved || l.rejected ? "is-resolved" : ""}`,
											children: l.approved ? "נבחרה פעילות · הרשומה סומנה כטופלה" : l.rejected ? "ההצעות נדחו · הרשומה סומנה כטופלה" : "כרטיס הבדיקה נשמר · ממתין להחלטת צוות"
										}) : null,
										l.detachedFromCurrentFeed ? /* @__PURE__ */ (0, x.jsx)("small", {
											className: "activityAgentWarning",
											children: "ההתראה המקורית אינה נמצאת עוד בפיד הפעיל. ההחלטה תישמר כתווית כיול בלבד ולא תשנה שיוך בלוח."
										}) : null,
										l.decision?.autoAssigned !== !0 && _.reviewReasons.length ? /* @__PURE__ */ (0, x.jsxs)("div", {
											className: "activityAgentReviewReasons",
											children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: "למה נדרשת בדיקה אנושית?" }), /* @__PURE__ */ (0, x.jsx)("ul", { children: _.reviewReasons.map((e) => /* @__PURE__ */ (0, x.jsx)("li", { children: e.label }, e.key)) })]
										}) : null,
										l.decision?.reason ? /* @__PURE__ */ (0, x.jsxs)("p", { children: [
											/* @__PURE__ */ (0, x.jsx)("b", { children: "סיכום הסוכן:" }),
											" ",
											l.decision.reason
										] }) : null,
										_.gateRows.length || _.auditItems.length ? /* @__PURE__ */ (0, x.jsxs)("details", {
											className: "activityAgentAuditDetails",
											children: [
												/* @__PURE__ */ (0, x.jsx)("summary", { children: "פרטי החלטה לביקורת" }),
												_.auditItems.length ? /* @__PURE__ */ (0, x.jsx)("dl", { children: _.auditItems.map((e) => /* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("dt", { children: e.label }), /* @__PURE__ */ (0, x.jsx)("dd", { children: e.value })] }, e.key)) }) : null,
												_.gateRows.length ? /* @__PURE__ */ (0, x.jsx)("div", {
													className: "activityAgentGateList",
													"aria-label": "בדיקות מדיניות",
													children: _.gateRows.map((e) => /* @__PURE__ */ (0, x.jsxs)("span", {
														className: e.passed ? "is-passed" : "is-failed",
														children: [
															e.passed ? "עבר" : "נכשל",
															" · ",
															e.label
														]
													}, e.key))
												}) : null
											]
										}) : null,
										d.length ? /* @__PURE__ */ (0, x.jsxs)("div", {
											className: "activityAgentReview",
											"aria-label": "בחירת פעילות מתוך הצעות הסוכן",
											children: [/* @__PURE__ */ (0, x.jsx)("strong", {
												className: "activityAgentReviewPrompt",
												children: "נדרשת החלטה שלך - בחר את הפעילות המתאימה:"
											}), /* @__PURE__ */ (0, x.jsxs)("div", {
												className: "activityAgentCandidates",
												role: "group",
												"aria-label": "פעילויות מוצעות",
												children: [d.map((t, n) => /* @__PURE__ */ (0, x.jsxs)("button", {
													type: "button",
													disabled: p,
													onClick: () => h || m ? s(e, l, t) : r(e, t.activityKey),
													children: [
														/* @__PURE__ */ (0, x.jsxs)("em", { children: [
															"אפשרות ",
															n + 1,
															n === 0 ? " · הצעת הסוכן המובילה" : ""
														] }),
														/* @__PURE__ */ (0, x.jsx)("span", { children: t.name }),
														/* @__PURE__ */ (0, x.jsxs)("small", { children: [
															"ציון התאמה ",
															t.finalScore,
															" · ",
															t.plannedStart || "?",
															"–",
															t.plannedFinish || "?"
														] })
													]
												}, t.activityKey)), h ? Rt.map((t) => /* @__PURE__ */ (0, x.jsx)("button", {
													type: "button",
													className: "is-reject",
													disabled: p,
													onClick: () => c(e, l, t),
													children: t.labelHe
												}, t.type)) : m ? /* @__PURE__ */ (0, x.jsx)("button", {
													type: "button",
													className: "is-reject",
													disabled: p,
													onClick: () => c(e, l, Rt[0]),
													children: "אף אפשרות אינה מתאימה"
												}) : null]
											})]
										}) : null,
										(l.warnings || []).map((e) => /* @__PURE__ */ (0, x.jsxs)("small", {
											className: "activityAgentWarning",
											children: ["⚠ ", e]
										}, e))
									]
								})
							})
						}) : null] }, `${e.sourceTable}:${e.id}`);
					}), k.length ? null : /* @__PURE__ */ (0, x.jsx)("tr", { children: /* @__PURE__ */ (0, x.jsx)("td", {
						colSpan: 6,
						className: "schedEmpty",
						children: "אין פריטים התואמים למסננים שנבחרו"
					}) })] })]
				})
			}),
			w < k.length ? /* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				className: "activityUpdatesMore",
				onClick: () => T((e) => e + 100),
				children: "טען עוד 100"
			}) : null
		]
	});
}
var hn = ({ indicator: e, onClose: t }) => {
	if (!e) return null;
	let n = e.timing ?? {}, r = e.variances ?? {};
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "schedDetail",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "schedDetailHead",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
					/* @__PURE__ */ (0, x.jsx)(on, { status: e.status }),
					/* @__PURE__ */ (0, x.jsx)(sn, { confidence: e.confidence }),
					e.severity != null && /* @__PURE__ */ (0, x.jsxs)("span", {
						className: "schedBadge schedSeverity",
						children: ["חומרה ", e.severity]
					})
				] }), /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					className: "schedClose",
					onClick: t,
					children: "✕"
				})]
			}),
			/* @__PURE__ */ (0, x.jsx)("h3", {
				className: "schedDetailTitle",
				children: e.subject?.name
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "schedDetailMeta",
				children: [
					rn(e.lateness),
					" · ",
					an(e.lateness)
				]
			}),
			/* @__PURE__ */ (0, x.jsx)("p", {
				className: "schedExplanation",
				children: e.explanation
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "schedTimingGrid",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "התחלה מתוכננת" }), /* @__PURE__ */ (0, x.jsx)("b", { children: n.plannedStart ?? "—" })] }),
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "סיום מתוכנן" }), /* @__PURE__ */ (0, x.jsx)("b", { children: n.plannedFinish ?? "—" })] }),
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "סיום חוזי" }), /* @__PURE__ */ (0, x.jsx)("b", { children: n.contractFinish ?? "—" })] }),
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "תחזית סיום" }), /* @__PURE__ */ (0, x.jsx)("b", { children: n.forecastFinish ?? "—" })] }),
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "סיום בפועל" }), /* @__PURE__ */ (0, x.jsx)("b", { children: n.observedFinish ?? "—" })] }),
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "% ביצוע" }), /* @__PURE__ */ (0, x.jsx)("b", { children: n.percentComplete ?? "—" })] }),
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "סטייה מגרסה קודמת" }), /* @__PURE__ */ (0, x.jsx)("b", { children: r.contractorVersionSlippageDays == null ? "—" : `${r.contractorVersionSlippageDays} ימים` })] }),
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "Float נותר" }), /* @__PURE__ */ (0, x.jsx)("b", { children: r.remainingFloatDays == null ? "— (אין נתוני תלויות)" : `${r.remainingFloatDays} ימים` })] })
				]
			}),
			/* @__PURE__ */ (0, x.jsx)(cn, { gates: e.gates }),
			e.evidence?.length ? /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "schedEvidence",
				children: [/* @__PURE__ */ (0, x.jsx)("div", {
					className: "schedGatesTitle",
					children: "ראיות:"
				}), e.evidence.map((e) => /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "schedEvidenceRow",
					children: [
						/* @__PURE__ */ (0, x.jsx)("span", {
							className: "schedEvidenceKind",
							children: e.kind
						}),
						/* @__PURE__ */ (0, x.jsx)("span", { children: e.excerpt }),
						e.eventDate ? /* @__PURE__ */ (0, x.jsx)("span", {
							className: "schedEvidenceDate",
							children: e.eventDate
						}) : null
					]
				}, e.evidenceId))]
			}) : null
		]
	});
}, gn = {
	execution: "ביצוע",
	payment: "תשלומים",
	notice: "הודעות",
	guarantee: "ערבויות",
	insurance: "ביטוחים",
	warranty: "בדק ואחריות",
	other: "אחר"
}, _n = {
	hours: "שעות",
	working_days: "ימי עבודה",
	calendar_days: "ימים",
	weeks: "שבועות",
	months: "חודשים"
}, vn = {
	event: "אירוע נכנס",
	schedule_task: "נקודה בלוח הקבלן",
	milestone: "אבן דרך אחרת",
	unspecified: "לא הוגדר"
};
function yn(e) {
	if (e.offset_value == null) return "ללא כימות";
	let t = _n[e.offset_unit] ?? e.offset_unit ?? "";
	return `${Number(e.offset_value)} ${t}`.trim();
}
function bn(e) {
	let t = e?.metadata?.contracts_workspace_id, n = e?.source_contract_decision_id;
	if (!t || !n) return null;
	let r = new URLSearchParams({ decisionId: n });
	return e.source_page && r.set("page", String(e.source_page)), `/api/contracts/workspaces/${encodeURIComponent(t)}/source-link?${r}`;
}
var xn = ({ data: e, expanded: t, onToggle: n, resolvingId: r, onResolve: i, onManualResolve: a, manualDates: o, onManualDateChange: s, rowResults: c }) => {
	let l = e?.conditions ?? [], u = Object.entries(l.reduce((e, t) => ((e[t.category] ||= []).push(t), e), {}));
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "condBox",
		children: [/* @__PURE__ */ (0, x.jsxs)("button", {
			type: "button",
			className: "condHead",
			onClick: n,
			"aria-expanded": t,
			"aria-controls": "schedule-conditions-body",
			children: [
				/* @__PURE__ */ (0, x.jsxs)("span", {
					className: "condHeadTitle",
					children: ["⏳ פנקס זמנים יחסיים מהחוזה", /* @__PURE__ */ (0, x.jsx)("span", {
						className: "condHeadCount",
						children: l.length
					})]
				}),
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "condHeadHint",
					children: "כל נקודת זמן שנמשכה מהחוזה, הפעולה שמפעילה אותה והתאריך שנקלט בפועל"
				}),
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "condChevron",
					children: t ? "▲" : "▼"
				})
			]
		}), t ? /* @__PURE__ */ (0, x.jsxs)("div", {
			id: "schedule-conditions-body",
			className: "condBody",
			children: [/* @__PURE__ */ (0, x.jsx)("div", {
				className: "condResolverBar",
				children: /* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: "אותו שדה — הזנה ידנית היום, השלמה אוטומטית בהמשך" }), /* @__PURE__ */ (0, x.jsx)("span", { children: "בחירת תאריך מפעילה את מנוע הלו״ז הדטרמיניסטי. איתור אוטומטי מחפש את אותו אירוע ב־Gantt, באירועים מזוהים ורק אז ב־RAG." })] })
			}), u.length ? u.map(([e, t]) => /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "condGroup",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "condGroupTitle",
					children: [gn[e] ?? e, /* @__PURE__ */ (0, x.jsx)("span", {
						className: "condGroupCount",
						children: t.length
					})]
				}), /* @__PURE__ */ (0, x.jsx)("div", {
					className: "condTableWrap",
					children: /* @__PURE__ */ (0, x.jsxs)("table", {
						className: "condTable",
						children: [/* @__PURE__ */ (0, x.jsx)("thead", { children: /* @__PURE__ */ (0, x.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, x.jsx)("th", { children: "ההתחייבות החוזית והזמן" }),
							/* @__PURE__ */ (0, x.jsx)("th", { children: "האירוע שמפעיל את הספירה" }),
							/* @__PURE__ */ (0, x.jsx)("th", { children: "תאריך האירוע בפועל" })
						] }) }), /* @__PURE__ */ (0, x.jsx)("tbody", { children: t.map((e) => {
							let t = c?.[e.id], n = r === e.id, l = bn(e), u = e.metadata?.pending_reason, d = o && Object.prototype.hasOwnProperty.call(o, e.id) ? o[e.id] : gt(e.trigger_event_date ?? ""), f = ht(d), p = !!d && !f, m = e.status === "resolved";
							return /* @__PURE__ */ (0, x.jsxs)("tr", {
								className: m ? "is-resolved" : "",
								title: e.source_excerpt,
								children: [
									/* @__PURE__ */ (0, x.jsxs)("td", {
										className: "condContractPoint",
										children: [
											/* @__PURE__ */ (0, x.jsxs)("div", {
												className: "condOffsetLine",
												children: [/* @__PURE__ */ (0, x.jsx)("b", { children: yn(e) }), /* @__PURE__ */ (0, x.jsx)("span", {
													className: `condState is-${e.status}`,
													children: m ? "הושלם" : "ממתין"
												})]
											}),
											/* @__PURE__ */ (0, x.jsx)("strong", {
												className: "condName",
												children: e.name
											}),
											e.metadata?.action_description_he ? /* @__PURE__ */ (0, x.jsxs)("span", {
												className: "condActionDescription",
												children: [
													/* @__PURE__ */ (0, x.jsx)("b", { children: "מה החוזה מחייב:" }),
													" ",
													e.metadata.action_description_he
												]
											}) : null,
											/* @__PURE__ */ (0, x.jsx)("span", {
												className: "condPage",
												children: l ? /* @__PURE__ */ (0, x.jsxs)("a", {
													href: l,
													target: "_blank",
													rel: "noreferrer",
													title: "פתיחת מסמך החוזה בקישור מאובטח קצר־חיים",
													children: [e.metadata?.source_filename || "מסמך החוזה", e.source_page ? ` · עמ׳ ${e.source_page}` : ""]
												}) : e.source_page ? `עמ׳ ${e.source_page}` : "מקור חוזי"
											})
										]
									}),
									/* @__PURE__ */ (0, x.jsxs)("td", {
										className: "condTriggerCell",
										children: [
											/* @__PURE__ */ (0, x.jsx)("strong", { children: e.anchor_description || "האירוע המפעיל טרם תואר" }),
											/* @__PURE__ */ (0, x.jsx)("span", {
												className: `condAnchor is-${e.anchor_kind}`,
												children: vn[e.anchor_kind] ?? e.anchor_kind
											}),
											u ? /* @__PURE__ */ (0, x.jsx)("span", {
												className: "condPendingReason",
												children: u
											}) : null,
											e.source_excerpt ? /* @__PURE__ */ (0, x.jsxs)("details", {
												className: "condSourceExcerpt",
												children: [/* @__PURE__ */ (0, x.jsx)("summary", { children: "הצג ציטוט מהחוזה" }), /* @__PURE__ */ (0, x.jsx)("p", { children: e.source_excerpt })]
											}) : null
										]
									}),
									/* @__PURE__ */ (0, x.jsxs)("td", {
										className: "condDateCell",
										children: [
											/* @__PURE__ */ (0, x.jsxs)("div", {
												className: "condDateEntry",
												children: [/* @__PURE__ */ (0, x.jsx)("input", {
													type: "text",
													inputMode: "numeric",
													dir: "ltr",
													lang: "he-IL",
													placeholder: "dd/mm/yyyy",
													pattern: "[0-9]{1,2}/[0-9]{1,2}/[0-9]{4}",
													value: d,
													disabled: m || !!r,
													"aria-label": `תאריך האירוע בפועל עבור ${e.name}`,
													"aria-invalid": p,
													"aria-describedby": `condition-date-hint-${e.id}`,
													onChange: (t) => s(e.id, t.target.value),
													onBlur: () => {
														f && s(e.id, gt(f));
													}
												}), m ? /* @__PURE__ */ (0, x.jsx)("span", {
													className: "condVerifiedDate",
													children: "תאריך מאומת"
												}) : /* @__PURE__ */ (0, x.jsx)("button", {
													type: "button",
													className: "condManualBtn",
													onClick: () => a(e, f),
													disabled: !f || !!r,
													children: n ? "שומר…" : "שמור וחשב מועד"
												})]
											}),
											/* @__PURE__ */ (0, x.jsx)("span", {
												id: `condition-date-hint-${e.id}`,
												className: `condDateHint ${p ? "is-error" : ""}`,
												children: p ? "יש להזין תאריך תקין בפורמט יום/חודש/שנה" : "פורמט: יום/חודש/שנה"
											}),
											m ? null : /* @__PURE__ */ (0, x.jsx)("button", {
												type: "button",
												className: "condResolveBtn",
												onClick: () => i(e),
												disabled: !!r,
												children: n ? "מנוע הלו״ז מחפש…" : "איתור אוטומטי במנוע הלו״ז"
											}),
											t ? /* @__PURE__ */ (0, x.jsxs)("span", {
												className: `condRowResult is-${t.status}`,
												title: t.reason || t.evidence?.reason || "",
												children: [t.status === "not_found" ? "לא נמצא תאריך" : t.status === "needs_review" ? t.provisionalDueDate ? `מועד משוער: ${gt(t.provisionalDueDate)}` : "נדרשת בדיקה" : t.status === "error" ? t.reason || "החיפוש נכשל" : gt(t.dueDate) || "הושלם", t.errorCode === "openrouter_auth" ? /* @__PURE__ */ (0, x.jsx)("a", {
													className: "condSettingsLink",
													href: "#settings",
													children: "עדכון מפתח בהגדרות"
												}) : null]
											}) : null
										]
									})
								]
							}, e.id);
						}) })]
					})
				})]
			}, e)) : /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "condEmptyState",
				children: [/* @__PURE__ */ (0, x.jsx)("span", {
					className: "condEmptyIcon",
					children: "⌛"
				}), /* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: "התנאים היחסיים טרם סונכרנו למאגר הלו״ז" }), /* @__PURE__ */ (0, x.jsx)("span", { children: "לאחר הפעלת חיבור Indicator הם יופיעו כאן אוטומטית, ללא חילוץ חוזר של החוזה." })] })]
			})]
		}) : null]
	});
}, Sn = ({ alerts: e, expanded: t, onToggle: n }) => {
	let r = e.reduce((e, t) => Math.max(e, Number(t.severity_level) || 0), 0);
	return /* @__PURE__ */ (0, x.jsxs)("section", {
		className: "schedAlertsBox",
		"aria-label": "חריגות והתראות פעילות",
		children: [/* @__PURE__ */ (0, x.jsxs)("button", {
			type: "button",
			className: "schedAlertsHead",
			onClick: n,
			"aria-expanded": t,
			"aria-controls": "schedule-alerts-body",
			children: [
				/* @__PURE__ */ (0, x.jsxs)("span", {
					className: "schedAlertsHeadTitle",
					children: ["חריגות והתראות פעילות", /* @__PURE__ */ (0, x.jsx)("span", {
						className: "schedAlertsCount",
						children: e.length
					})]
				}),
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "schedAlertsHeadHint",
					children: r ? `החומרה הגבוהה ביותר: ${r}` : "אין חומרה פעילה"
				}),
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "schedAlertsChevron",
					"aria-hidden": "true",
					children: t ? "▲" : "▼"
				})
			]
		}), t ? /* @__PURE__ */ (0, x.jsx)("div", {
			id: "schedule-alerts-body",
			className: "schedAlerts",
			children: e.map((e) => /* @__PURE__ */ (0, x.jsxs)("article", {
				className: "schedAlertRow",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("span", {
						className: "schedBadge schedSeverity",
						children: ["חומרה ", e.severity_level]
					}),
					/* @__PURE__ */ (0, x.jsx)("b", { children: e.title }),
					/* @__PURE__ */ (0, x.jsx)("span", {
						className: "schedAlertDesc",
						children: e.description
					})
				]
			}, e.id))
		}) : null]
	});
}, Cn = ({ health: e }) => {
	if (!e) return null;
	let t = e.schedule?.ageDays;
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "schedHealth",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "schedCard",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "schedCardValue",
					children: [
						e.late,
						" ",
						/* @__PURE__ */ (0, x.jsxs)("span", {
							className: "schedCardOf",
							children: ["מתוך ", e.computed]
						})
					]
				}), /* @__PURE__ */ (0, x.jsx)("div", {
					className: "schedCardLabel",
					children: "פעילויות באיחור"
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "schedCard",
				children: [/* @__PURE__ */ (0, x.jsx)("div", {
					className: "schedCardValue",
					children: e.totalDaysLate?.toLocaleString?.() ?? e.totalDaysLate
				}), /* @__PURE__ */ (0, x.jsx)("div", {
					className: "schedCardLabel",
					children: "סה\"כ ימי איחור"
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "schedCard",
				children: [/* @__PURE__ */ (0, x.jsx)("div", {
					className: "schedCardValue",
					children: e.worst ? `${e.worst.daysLate} ימים` : "—"
				}), /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "schedCardLabel",
					title: e.worst?.name,
					children: ["החריגה הגדולה: ", e.worst?.name ?? "—"]
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "schedCard",
				children: [/* @__PURE__ */ (0, x.jsx)("div", {
					className: "schedCardValue",
					children: e.milestonesDelayed
				}), /* @__PURE__ */ (0, x.jsx)("div", {
					className: "schedCardLabel",
					children: "אבני דרך באיחור"
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: `schedCard ${t != null && t > 90 ? "schedCardAlarm" : ""}`,
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "schedCardValue",
					children: [t ?? "—", " ימים"]
				}), /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "schedCardLabel",
					children: [
						"גיל הלוח (",
						e.schedule?.relevancyDate ?? "—",
						")",
						t != null && t > 90 ? " — לוח מיושן, הביטחון מופחת" : ""
					]
				})]
			})
		]
	});
};
function wn() {
	let [e, t] = (0, b.useState)([]), [n, r] = (0, b.useState)(""), [i, a] = (0, b.useState)(""), [o, s] = (0, b.useState)(""), [c, l] = (0, b.useState)(!1), [u, d] = (0, b.useState)(""), [f, p] = (0, b.useState)(null), [m, h] = (0, b.useState)(null), [g, _] = (0, b.useState)([]), [v, y] = (0, b.useState)({
		total: 0,
		items: []
	}), [S, C] = (0, b.useState)(null), [w, T] = (0, b.useState)(null), [E, D] = (0, b.useState)({}), [O, ee] = (0, b.useState)(null), [k, A] = (0, b.useState)(null), [j, M] = (0, b.useState)(() => Dt()), [N, P] = (0, b.useState)(!1), [F, I] = (0, b.useState)(xt), L = (0, b.useRef)({
		token: 0,
		stopRequested: !1,
		active: !1
	}), [R, z] = (0, b.useState)(null), [B, V] = (0, b.useState)(null), [H, te] = (0, b.useState)(pt.conditionsOpen), [ne, re] = (0, b.useState)(pt.alertsOpen), [ie, ae] = (0, b.useState)(null), [oe, se] = (0, b.useState)({}), [ce, le] = (0, b.useState)(""), [ue, de] = (0, b.useState)({}), [fe, pe] = (0, b.useState)(pt.view), [me, he] = (0, b.useState)(pt.onlyLate), [ge, _e] = (0, b.useState)(""), [ve, ye] = (0, b.useState)(pt.showLateLines), [be, xe] = (0, b.useState)(pt.showAsOfMarker), [Se, Ce] = (0, b.useState)(null), [we, Te] = (0, b.useState)(!1), [U, Ee] = (0, b.useState)(!1), [De, Oe] = (0, b.useState)(""), [ke, Ae] = (0, b.useState)([]), je = (0, b.useCallback)(async () => {
		let e = await tn("/api/schedule/projects", { timeoutMs: 45e3 });
		return t(e.projects ?? []), e.projects ?? [];
	}, []), W = (0, b.useCallback)(async (e, t, n = "") => {
		if (e) {
			L.current.token += 1, L.current.stopRequested = !1, L.current.active = !1, M(Dt()), Te(!0), Oe(""), D({}), ee(null), A(null);
			try {
				let r = t || n || "", i = r ? `&asOf=${encodeURIComponent(r)}` : "", a = async (e, t, n) => {
					try {
						return {
							value: await e,
							warning: "",
							error: null,
							label: n
						};
					} catch (e) {
						return {
							value: t,
							warning: `${n}: ${e.message}`,
							error: e,
							label: n
						};
					}
				}, [o, s, c, l, u, d, f] = await Promise.all([
					a(tn(`/api/schedule/health?projectId=${encodeURIComponent(e)}${i}`, { timeoutMs: 45e3 }), null, "טעינת מדדי מצב"),
					a(tn("/api/schedule/sweep", {
						method: "POST",
						body: {
							projectId: e,
							asOf: r || null,
							persist: !1,
							filters: { excludeCompleted: !1 }
						},
						timeoutMs: 45e3
					}), {
						indicators: [],
						warnings: []
					}, "חישוב לוח הזמנים"),
					a(tn(`/api/schedule/alerts?projectId=${encodeURIComponent(e)}&baselined=false&lifecycle=open,updated`, { timeoutMs: 45e3 }), { alerts: [] }, "טעינת התראות"),
					a(tn(`/api/schedule/alerts?projectId=${encodeURIComponent(e)}&baselined=true`, { timeoutMs: 45e3 }), { count: 0 }, "טעינת היסטוריית התראות"),
					a(tn(`/api/schedule/conditions?projectId=${encodeURIComponent(e)}&status=pending,resolved`, { timeoutMs: 45e3 }), { conditions: [] }, "טעינת אבני דרך חוזיות"),
					a(tn(`/api/schedule/activity-updates?projectId=${encodeURIComponent(e)}`, { timeoutMs: 45e3 }), {
						total: 0,
						items: []
					}, "טעינת עדכונים והתראות"),
					a(tn(`/api/schedule/activity-updates/assignment-agent/reviews?projectId=${encodeURIComponent(e)}&status=pending`, { cache: "no-store" }), { reviews: [] }, "טעינת החלטות צוות")
				]), m = o.value, g = s.value, v = c.value, b = l.value, x = u.value, S = d.value, C = f.value;
				ee(C.labelCoverage || null), A(Array.isArray(C.shadowValidation?.observedSourceIds) ? C.shadowValidation.observedSourceIds.map((e) => String(e)) : null);
				let w = [o, s].filter((e) => e.error);
				w.length && Oe(nn(w)), p(m), h(g), _(v.alerts ?? []), z(b.count ?? 0), V(x);
				let T = Vt(S.items, C.reviews);
				y({
					total: T.items.length,
					items: T.items
				}), D(T.agentResults), Ae([...new Set([
					...m?.warnings ?? [],
					...g.warnings ?? [],
					o.warning,
					s.warning,
					c.warning,
					l.warning,
					u.warning,
					d.warning,
					f.warning
				].filter(Boolean))]);
			} catch (e) {
				Oe(e.message);
			} finally {
				Te(!1);
			}
		}
	}, []), Me = (0, b.useCallback)(async () => {
		if (n) {
			l(!0), d(""), Oe("");
			try {
				let e = (await tn("/api/schedule/project-end-date", {
					method: "POST",
					body: {
						projectId: n,
						projectEndDate: o || null
					}
				})).projectEndDate || "";
				t((t) => t.map((t) => t.projectId === n ? {
					...t,
					projectEndDate: e || null
				} : t)), d(e ? `תאריך סיום הפרויקט נשמר: ${e}` : "תאריך סיום הפרויקט נוקה; הפרויקט מוגדר כפעיל."), await W(n, i, e);
			} catch (e) {
				Oe(e.message);
			} finally {
				l(!1);
			}
		}
	}, [
		n,
		o,
		i,
		W
	]), Ne = (0, b.useCallback)(async (e, t) => {
		if (!(!n || !e?.id)) {
			C(e.id), Oe("");
			try {
				let r = await tn("/api/schedule/activity-updates/assign", {
					method: "POST",
					body: {
						projectId: n,
						sourceId: e.id,
						activityKey: t
					}
				});
				y((t) => ({
					...t,
					items: t.items.map((t) => t.id === e.id ? r.item : t)
				})), r.reviewQueueWarning && Ae((e) => [.../* @__PURE__ */ new Set([...e, `סנכרון החלטת צוות: ${r.reviewQueueWarning}`])]), D((t) => {
					if (!t[e.id]) return t;
					let n = { ...t };
					return delete n[e.id], n;
				});
			} catch (e) {
				Oe(e.message);
			} finally {
				C(null);
			}
		}
	}, [n]), Pe = (0, b.useCallback)(async (e, { timeFilter: t = !1, reviewOnly: r = !0 } = {}) => {
		if (!n || !e?.id) return {
			ok: !1,
			error: "חסרים פרויקט או מזהה התראה"
		};
		T(e.id), Oe(""), D((t) => ({
			...t,
			[e.id]: null
		}));
		try {
			let i = await tn("/api/schedule/activity-updates/assignment-agent/run", {
				method: "POST",
				body: {
					projectId: n,
					sourceId: e.id,
					...t ? { timeFilter: !0 } : {},
					...r ? { reviewOnly: !0 } : {}
				},
				timeoutMs: 9e5
			});
			return D((t) => ({
				...t,
				[e.id]: i
			})), i.persistedReview && A((t) => Array.isArray(t) && !t.includes(String(e.id)) ? [...t, String(e.id)] : t), i.workflowLog && typeof window.__bidocSetWorkflowFromReact == "function" && window.__bidocSetWorkflowFromReact(i), i.assignment && y((t) => ({
				...t,
				items: t.items.map((t) => t.id === e.id ? i.assignment : t)
			})), {
				ok: !0,
				result: i
			};
		} catch (t) {
			return D((n) => ({
				...n,
				[e.id]: { error: t.message }
			})), {
				ok: !1,
				error: t.message
			};
		} finally {
			T(null);
		}
	}, [n]), Fe = (0, b.useCallback)(async ({ queue: e, startIndex: t = 0, initialStats: n = null, timeFilter: r = !1 }) => {
		if (L.current.active) return;
		if (!e.length || t >= e.length) {
			M(Dt({
				status: yt.COMPLETED,
				queue: e,
				total: e.length,
				nextIndex: e.length,
				processed: Number(n?.processed) || 0,
				assigned: Number(n?.assigned) || 0,
				review: Number(n?.review) || 0,
				skipped: Number(n?.skipped) || 0,
				failed: Number(n?.failed) || 0
			}));
			return;
		}
		let i = L.current.token + 1;
		L.current = {
			token: i,
			stopRequested: !1,
			active: !0
		};
		let a = {
			processed: Number(n?.processed) || 0,
			assigned: Number(n?.assigned) || 0,
			review: Number(n?.review) || 0,
			skipped: Number(n?.skipped) || 0,
			failed: Number(n?.failed) || 0
		}, o = {
			queue: e,
			total: e.length,
			timeFilter: r === !0
		};
		M(Dt({
			...o,
			...a,
			status: yt.RUNNING,
			nextIndex: t,
			currentId: e[t]?.id || null
		}));
		for (let n = t; n < e.length; n += 1) {
			if (L.current.token !== i) return;
			if (L.current.stopRequested) {
				L.current.active = !1, M(Dt({
					...o,
					...a,
					status: yt.PAUSED,
					nextIndex: n
				}));
				return;
			}
			M(Dt({
				...o,
				...a,
				status: yt.RUNNING,
				nextIndex: n,
				currentId: e[n].id
			}));
			let t = await Pe(e[n], {
				timeFilter: r,
				reviewOnly: !0
			});
			if (L.current.token !== i) return;
			a = Pt(a, t);
			let s = n + 1;
			if (L.current.stopRequested) {
				L.current.active = !1, M(Dt({
					...o,
					...a,
					status: s < e.length ? yt.PAUSED : yt.COMPLETED,
					nextIndex: s
				}));
				return;
			}
			s >= e.length && (L.current.active = !1), M(Dt({
				...o,
				...a,
				status: s >= e.length ? yt.COMPLETED : yt.RUNNING,
				nextIndex: s,
				currentId: s < e.length ? e[s].id : null
			}));
		}
	}, [Pe]), Ie = (0, b.useCallback)((e) => {
		let t = new Set(e.map((e) => String(e.id)));
		D((e) => Object.fromEntries(Object.entries(e).filter(([e]) => !t.has(String(e)))));
	}, []), Le = (0, b.useCallback)((e = v.items, t = F) => {
		if (!Array.isArray(k)) return;
		let n = { excludedSourceIds: k }, r = kt(e, n), i = kt(e, {
			...n,
			limit: Ot(t)
		});
		if (!i.length) return;
		let a = At({
			batchSize: i.length,
			eligibleCount: r.length
		});
		typeof window < "u" && !window.confirm(a) || (Ie(i), Fe({
			queue: i,
			timeFilter: N
		}));
	}, [
		v.items,
		F,
		N,
		k,
		Ie,
		Fe
	]), Re = (0, b.useCallback)(() => {
		j.status === yt.RUNNING && (L.current.stopRequested = !0, M((e) => ({
			...e,
			status: yt.STOPPING
		})));
	}, [j.status]), ze = (0, b.useCallback)(() => {
		j.status === yt.PAUSED && Fe({
			queue: j.queue,
			startIndex: j.nextIndex,
			initialStats: j,
			timeFilter: j.timeFilter
		});
	}, [j, Fe]), Be = (0, b.useCallback)((e = v.items, t = F) => {
		Le(e, t);
	}, [
		v.items,
		F,
		Le
	]), Ve = (0, b.useCallback)(async (e, t, r) => {
		if (!(!n || !t?.runId || !r?.activityKey)) {
			T(e.id), Oe("");
			try {
				let i = !!(t.persistedReview && t.detachedFromCurrentFeed), a = await tn(i ? "/api/schedule/activity-updates/assignment-agent/review-label" : "/api/schedule/activity-updates/assignment-agent/confirm", {
					method: "POST",
					body: {
						projectId: n,
						runId: t.runId,
						sourceId: e.id,
						activityKey: r.activityKey,
						labelType: "confirmed_match",
						reason: "הבודק אישר את הפעילות המוצעת כתווית כיול."
					}
				});
				i || y((t) => ({
					...t,
					items: t.items.map((t) => t.id === e.id ? a.item : t)
				})), a.reviewQueueWarning && Ae((e) => [.../* @__PURE__ */ new Set([...e, `סנכרון החלטת צוות: ${a.reviewQueueWarning}`])]), D((n) => ({
					...n,
					[e.id]: {
						...t,
						auditPersisted: !1,
						decision: {
							...t.decision,
							autoAssigned: !1,
							selectedActivityName: r.name,
							rankingScore: r.finalScore,
							calibratedProbability: null,
							calibration: {
								status: "not_applicable",
								probability: null,
								artifactId: null,
								reason: "manual_review"
							},
							confidence: r.finalScore,
							reason: "הצעת הסוכן אושרה ונשמרה."
						},
						approved: !0
					}
				}));
			} catch (n) {
				D((r) => ({
					...r,
					[e.id]: {
						...t,
						error: n.message
					}
				}));
			} finally {
				T(null);
			}
		}
	}, [n]), He = (0, b.useCallback)(async (e, t, r = Rt[0]) => {
		if (!(!n || !t?.runId)) {
			T(e.id), Oe("");
			try {
				let i = await tn(t.auditPersisted && !t.detachedFromCurrentFeed ? "/api/schedule/activity-updates/assignment-agent/reject" : "/api/schedule/activity-updates/assignment-agent/review-label", {
					method: "POST",
					body: {
						projectId: n,
						runId: t.runId,
						sourceId: e.id,
						labelType: r.type,
						reason: r.reasonHe
					}
				});
				i.reviewQueueWarning && Ae((e) => [.../* @__PURE__ */ new Set([...e, `סנכרון החלטת צוות: ${i.reviewQueueWarning}`])]), D((n) => ({
					...n,
					[e.id]: {
						...t,
						auditPersisted: !1,
						decision: {
							...t.decision,
							reason: r.reasonHe
						},
						evaluationLabelType: r.type,
						rejected: !0
					}
				}));
			} catch (n) {
				D((r) => ({
					...r,
					[e.id]: {
						...t,
						error: n.message
					}
				}));
			} finally {
				T(null);
			}
		}
	}, [n]), Ue = (0, b.useCallback)(async () => {
		if (n) {
			Ee(!0), Oe("");
			try {
				await tn("/api/schedule/alert-scan", {
					method: "POST",
					body: {
						projectId: n,
						asOf: i || o || null
					},
					timeoutMs: 24e4
				}), await W(n, i, o);
			} catch (e) {
				Oe(e.message);
			} finally {
				Ee(!1);
			}
		}
	}, [
		n,
		i,
		o,
		W
	]), We = (0, b.useCallback)(async (e, t = null) => {
		if (!(!n || !e?.id)) {
			ae(e.id), Oe(""), le("");
			try {
				let r = (await tn("/api/schedule/conditions/resolve", {
					method: "POST",
					body: {
						projectId: n,
						conditionId: e.id,
						commit: !0,
						minConfidence: .8,
						...t ? { manualTriggerDate: t } : {}
					},
					timeoutMs: 9e5
				})).results?.[0] ?? {
					status: "error",
					reason: "הסוכן לא החזיר תוצאה"
				};
				if (se((t) => ({
					...t,
					[e.id]: r
				})), r.status === "resolved") le(`הושלם: ${e.name} — האירוע ${r.evidence?.triggerDate || t || "אותר"}, והמועד החוזי ${r.dueDate} נשמר.`), await W(n, i, o);
				else if (r.triggerSaved) {
					let e = r.provisionalDueDate ? ` מועד משוער ${r.provisionalDueDate} סומן בדגלון כתום על הציר.` : "";
					le(`תאריך האירוע ${r.evidence?.triggerDate || t} נשמר.${e} המועד החוזי הסופי ממתין להשלמת לוח ימי העבודה והחגים.`), await W(n, i, o);
				}
			} catch (t) {
				se((n) => ({
					...n,
					[e.id]: {
						status: "error",
						reason: t.message
					}
				})), Oe(t.message);
			} finally {
				ae(null);
			}
		}
	}, [
		n,
		i,
		o,
		W
	]);
	(0, b.useEffect)(() => {
		let e = !1;
		return je().then((t) => {
			e || !t.length || (r((e) => e || t[0].projectId), s((e) => e || t[0].projectEndDate || ""));
		}).catch((e) => Oe(e.message)), () => {
			e = !0;
		};
	}, [je]), (0, b.useEffect)(() => () => {
		L.current.token += 1, L.current.stopRequested = !0, L.current.active = !1;
	}, []), (0, b.useEffect)(() => {
		if (!n) return;
		location.hash === "#schedule" && W(n, i, o);
		let e = () => W(n, i, o);
		return window.addEventListener("bidoc:schedule-activated", e), () => window.removeEventListener("bidoc:schedule-activated", e);
	}, [
		n,
		i,
		o,
		W
	]);
	let Ge = (0, b.useMemo)(() => [...(m?.indicators ?? []).filter((e) => !(me && e.lateness?.isLate !== !0 || ge && !(e.lateness?.daysLate >= Number(ge))))].sort((e, t) => Number(t.subject.kind === "milestone") - Number(e.subject.kind === "milestone")), [
		m,
		me,
		ge
	]), Ke = m?.scheduleMeta, qe = (0, b.useMemo)(() => {
		let e = (e) => {
			let t = String(e || "").match(/^(\d{4})-(\d{2})-(\d{2})$/u);
			return t ? `${t[3]}.${t[2]}.${t[1].slice(2)}` : "ללא תאריך";
		}, t = /* @__PURE__ */ new Map();
		for (let n of m?.indicators ?? []) {
			let r = n.subject?.activityKey;
			if (r && !t.has(r)) {
				let i = n.timing?.plannedStart, a = n.timing?.plannedFinish;
				t.set(r, {
					key: r,
					name: n.subject?.name || r,
					start: i || "",
					dateLabel: i || a ? `${e(i)}–${e(a)}` : "ללא תאריכי תכנון"
				});
			}
		}
		return [...t.values()].sort((e, t) => e.name.localeCompare(t.name, "he") || e.start.localeCompare(t.start));
	}, [m]), Je = (0, b.useMemo)(() => {
		let e = m?.indicators ?? [];
		if (!e.length) return null;
		let t = {
			ok: 2,
			stale: 1,
			missing: 0
		}, n = {};
		for (let r of Object.keys(Qt)) r === "scheduleVersions" ? n[r] = Math.max(...e.map((e) => Number(e.gates?.scheduleVersions) || 0)) : n[r] = e.reduce((e, n) => (t[n.gates?.[r]] ?? 0) > (t[e] ?? 0) ? n.gates[r] : e, "missing");
		return n;
	}, [m]);
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "schedulePage",
		dir: "rtl",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "schedToolbar",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h2", {
					className: "schedTitle",
					children: "לוח זמנים — שלושת הצירים"
				}), Ke ? /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "schedSubtitle",
					children: [
						"נכון ל-",
						/* @__PURE__ */ (0, x.jsx)("b", { children: m.asOf }),
						" · מקור: ",
						/* @__PURE__ */ (0, x.jsx)("b", { children: Ke.displayName ?? Ke.sourceVersionId }),
						" (Data Date: ",
						Ke.relevancyDate ?? "?",
						") · ",
						Ke.versionCount,
						" ",
						Ke.versionCount === 1 ? "גרסה" : "גרסאות"
					]
				}) : null] }), /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "schedControls",
					children: [
						/* @__PURE__ */ (0, x.jsxs)("select", {
							value: n,
							"aria-label": "בחירת פרויקט",
							onChange: (t) => {
								let n = t.target.value;
								r(n), s(e.find((e) => e.projectId === n)?.projectEndDate || ""), d("");
							},
							className: "schedSelect",
							children: [!e.length && /* @__PURE__ */ (0, x.jsx)("option", {
								value: "",
								children: "אין לוחות זמנים"
							}), e.map((e) => /* @__PURE__ */ (0, x.jsxs)("option", {
								value: e.projectId,
								children: [
									e.name || `${e.projectId.slice(0, 8)}…`,
									" (",
									e.files,
									" קבצים, עדכני ל-",
									e.latestRelevancyDate ?? "?",
									")"
								]
							}, e.projectId))]
						}),
						/* @__PURE__ */ (0, x.jsxs)("label", {
							className: "schedDateField",
							htmlFor: "schedule-as-of",
							children: ["נכון ל־", /* @__PURE__ */ (0, x.jsx)("input", {
								id: "schedule-as-of",
								type: "date",
								value: i,
								onChange: (e) => a(e.target.value),
								className: "schedDate",
								title: "ריק = תאריך סיום הפרויקט, או היום בפרויקט פעיל"
							})]
						}),
						/* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							className: "schedBtn",
							onClick: () => W(n, i, o),
							disabled: we || !n,
							children: we ? "טוען…" : "רענן"
						}),
						/* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							className: "schedBtn schedBtnPrimary",
							onClick: Ue,
							disabled: U || !n,
							title: "סריקה מלאה: חישוב אינדיקטורים, שמירת Snapshots ועדכון התראות",
							children: U ? "סורק…" : "סריקת התראות"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "schedProjectEndControl",
				children: [
					/* @__PURE__ */ (0, x.jsx)("label", {
						htmlFor: "schedule-project-end",
						children: "תאריך סיום הפרויקט"
					}),
					/* @__PURE__ */ (0, x.jsx)("input", {
						id: "schedule-project-end",
						type: "date",
						value: o,
						onChange: (e) => {
							s(e.target.value), d("");
						},
						disabled: !n || c
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						className: "schedBtn",
						onClick: Me,
						disabled: !n || c,
						children: c ? "שומר…" : "שמור תאריך סיום"
					}),
					/* @__PURE__ */ (0, x.jsx)("span", { children: "ריק = פרויקט פעיל. התאריך השמור עוצר את חישוב האיחור בפרויקטים שהסתיימו." }),
					u ? /* @__PURE__ */ (0, x.jsx)("strong", {
						role: "status",
						children: u
					}) : null
				]
			}),
			Je ? /* @__PURE__ */ (0, x.jsx)(cn, {
				gates: Je,
				compact: !0
			}) : null,
			De ? /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "schedError",
				role: "alert",
				children: [/* @__PURE__ */ (0, x.jsx)("span", { children: De }), /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					className: "schedBtn",
					onClick: () => W(n, i, o),
					disabled: we || !n,
					children: we ? "מנסה שוב…" : "נסה שוב"
				})]
			}) : null,
			ke.length ? /* @__PURE__ */ (0, x.jsx)("div", {
				className: "schedWarnings",
				children: ke.map((e) => /* @__PURE__ */ (0, x.jsxs)("div", { children: ["⚠ ", e] }, e))
			}) : null,
			/* @__PURE__ */ (0, x.jsx)(Cn, { health: f }),
			g.length ? /* @__PURE__ */ (0, x.jsx)(Sn, {
				alerts: g,
				expanded: ne,
				onToggle: () => re((e) => !e)
			}) : null,
			R ? /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "schedBaselinedNote",
				children: [R, " חריגות סומנו baselined באתחול ההיסטורי — גלויות בצירים למטה, ולא ייצרו התראה עד החמרה מהותית."]
			}) : null,
			ce ? /* @__PURE__ */ (0, x.jsx)("div", {
				className: "condResolverResult",
				role: "status",
				children: ce
			}) : null,
			/* @__PURE__ */ (0, x.jsx)(xn, {
				data: B,
				expanded: H,
				onToggle: () => te((e) => !e),
				resolvingId: ie,
				onResolve: We,
				onManualResolve: We,
				manualDates: ue,
				onManualDateChange: (e, t) => de((n) => ({
					...n,
					[e]: t
				})),
				rowResults: oe
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "schedFilters",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "schedViewToggle",
						children: [/* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							className: fe === "axes" ? "is-active" : "",
							onClick: () => pe("axes"),
							children: "צירים"
						}), /* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							className: fe === "table" ? "is-active" : "",
							onClick: () => pe("table"),
							children: "טבלה"
						})]
					}),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("input", {
						type: "checkbox",
						checked: me,
						onChange: (e) => he(e.target.checked)
					}), " רק באיחור"] }),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						className: `schedLateLinesToggle ${ve ? "is-active" : ""}`,
						"aria-pressed": ve,
						disabled: !be,
						onClick: () => ye((e) => !e),
						children: ve ? "הסתר קווי איחור אדומים" : "הצג קווי איחור אדומים"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						className: `schedAsOfToggle ${be ? "is-active" : ""}`,
						"aria-pressed": be,
						onClick: () => xe((e) => !e),
						title: "בהסתרה, הציר מצטמצם מהפעילות הראשונה עד הסמן האחרון בלוח הזמנים",
						children: be ? "הסתר נכון ל־ וצמצם ציר" : "הצג נכון ל־"
					}),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["מינימום ימי איחור: ", /* @__PURE__ */ (0, x.jsx)("input", {
						type: "number",
						min: "1",
						value: ge,
						onChange: (e) => _e(e.target.value),
						className: "schedNum"
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("span", {
						className: "schedCount",
						children: [Ge.length, " פעילויות"]
					})
				]
			}),
			fe === "axes" ? /* @__PURE__ */ (0, x.jsx)(fn, {
				indicators: Ge,
				allIndicators: m?.indicators,
				pendingConditions: B?.conditions,
				timelineItems: v.items,
				asOf: m?.asOf,
				showLateLines: ve,
				showAsOfMarker: be,
				selected: Se,
				onSelect: Ce
			}) : /* @__PURE__ */ (0, x.jsx)("div", {
				className: "schedTableWrap",
				children: /* @__PURE__ */ (0, x.jsxs)("table", {
					className: "schedTable",
					children: [/* @__PURE__ */ (0, x.jsx)("thead", { children: /* @__PURE__ */ (0, x.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, x.jsx)("th", { children: "פעילות" }),
						/* @__PURE__ */ (0, x.jsx)("th", { children: "סטטוס" }),
						/* @__PURE__ */ (0, x.jsx)("th", { children: "איחור / נותר" }),
						/* @__PURE__ */ (0, x.jsx)("th", { children: "בסיס" }),
						/* @__PURE__ */ (0, x.jsx)("th", { children: "% ביצוע" }),
						/* @__PURE__ */ (0, x.jsx)("th", { children: "ביטחון" }),
						/* @__PURE__ */ (0, x.jsx)("th", { children: "חומרה" })
					] }) }), /* @__PURE__ */ (0, x.jsxs)("tbody", { children: [Ge.map((e) => /* @__PURE__ */ (0, x.jsxs)("tr", {
						onClick: () => Ce(e),
						className: vt(Se) === vt(e) ? "is-selected" : "",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("td", {
								className: "schedName",
								children: [e.subject.name, e.subject.isMilestone ? " ◆" : ""]
							}),
							/* @__PURE__ */ (0, x.jsx)("td", { children: /* @__PURE__ */ (0, x.jsx)(on, { status: e.status }) }),
							/* @__PURE__ */ (0, x.jsx)("td", { children: rn(e.lateness) }),
							/* @__PURE__ */ (0, x.jsx)("td", {
								className: "schedBasis",
								children: an(e.lateness)
							}),
							/* @__PURE__ */ (0, x.jsx)("td", { children: e.timing?.percentComplete ?? "—" }),
							/* @__PURE__ */ (0, x.jsx)("td", { children: /* @__PURE__ */ (0, x.jsx)(sn, { confidence: e.confidence }) }),
							/* @__PURE__ */ (0, x.jsx)("td", { children: e.severity ?? "—" })
						]
					}, vt(e))), !Ge.length && !we ? /* @__PURE__ */ (0, x.jsx)("tr", { children: /* @__PURE__ */ (0, x.jsx)("td", {
						colSpan: 7,
						className: "schedEmpty",
						children: "אין פעילויות תואמות לפילטר"
					}) }) : null] })]
				})
			}),
			/* @__PURE__ */ (0, x.jsx)(hn, {
				indicator: Se,
				onClose: () => Ce(null)
			}),
			/* @__PURE__ */ (0, x.jsx)(mn, {
				items: v.items,
				activities: qe,
				busyId: S,
				onAssign: Ne,
				agentBusyId: w,
				agentResults: E,
				onRunAgent: Pe,
				onConfirmAgent: Ve,
				onRejectAgent: He,
				agentBatch: j,
				onStartAgentBatch: Le,
				onStopAgentBatch: Re,
				onResumeAgentBatch: ze,
				onRestartAgentBatch: Be,
				timeFilterEnabled: N,
				onTimeFilterChange: P,
				batchLimit: F,
				onBatchLimitChange: I,
				labelCoverage: O,
				shadowObservedSourceIds: k
			})
		]
	});
}
//#endregion
//#region src/contracts/automaticPipelinePolicy.js
var Tn = "contracts-automatic-pipeline.v1", En = Object.freeze([
	"explicit",
	"semantic",
	"relationship-review",
	"decisions",
	"decision-review",
	"decision-findings",
	"handoff",
	"indicator",
	"schedule"
]);
function Dn(e) {
	return e?.reviewStatus === "rejected" && String(e.reviewReason || "").startsWith("[contracts-automatic-pipeline.v1:unresolved]");
}
function On(e) {
	try {
		let t = JSON.parse(e.getItem("bidoc.contracts.automatic.v1") || "null");
		return t?.version === "contracts-automatic-pipeline.v1" && /^[0-9a-f-]{36}$/iu.test(t.workspaceId || "") && En.includes(t.nextStep) ? t : null;
	} catch {
		return null;
	}
}
async function kn({ workspaceId: e, nextStep: t = "explicit", request: n, saveCheckpoint: r, onProgress: i = () => {}, cancelled: a = () => !1, delay: o = (e) => new Promise((t) => setTimeout(t, e)) }) {
	let s = t, c = 0;
	for (; s && !a();) {
		if (!En.includes(s) || ++c > 160) throw Error("Automatic processing exceeded its bounded stage count.");
		r({
			version: Tn,
			workspaceId: e,
			nextStep: s
		}), i({
			step: s,
			status: "running"
		});
		let t;
		for (let r = 0;; r++) try {
			t = await n(`/api/contracts/automatic/workspaces/${e}/steps/${s}`, {
				method: "POST",
				body: {},
				timeoutMs: 3e5
			});
			break;
		} catch (e) {
			let t = e?.name === "AbortError" || e?.name === "TypeError" || e?.status === 429 || e?.status >= 500 || e?.status === 409 && /stale/u.test(e.code || "");
			if (r >= 2 || !t || a()) throw e;
			i({
				step: s,
				status: "retrying",
				attempt: r + 1
			}), await o(1e3 * 2 ** r);
		}
		let l = t.repeat === !0 ? s : En[En.indexOf(s) + 1] || null;
		if (t.version !== "contracts-automatic-pipeline.v1" || t.workspaceId !== e || t.step !== s || t.nextStep !== l) throw Error("Automatic processing returned an invalid stage checkpoint.");
		i({
			step: s,
			status: t.repeat ? "running" : "done",
			response: t
		}), s = t.nextStep, r(s ? {
			version: Tn,
			workspaceId: e,
			nextStep: s
		} : null);
	}
	return {
		completed: s === null,
		nextStep: s
	};
}
//#endregion
//#region src/contracts/reviewMode.js
var An = Object.freeze({
	promotion: "promotion",
	reviewOnly: "review_only",
	blocked: "blocked"
});
function jn(e) {
	if (!e || typeof e != "object") return An.blocked;
	let t = Array.isArray(e.globalBlockers) ? e.globalBlockers : [], n = Array.isArray(e.candidatePlans) ? e.candidatePlans : [];
	if (t.length || n.length === 0) return An.blocked;
	if (e.transactionReady === !0) {
		let e = n.some((e) => e?.status === "transaction_ready"), t = n.some((e) => !["transaction_ready", "rejected"].includes(e?.status));
		return e && !t ? An.promotion : An.blocked;
	}
	return n.every((e) => e?.status === "rejected") ? An.reviewOnly : An.blocked;
}
//#endregion
//#region src/contracts/clausePresentation.js
var Mn = "contracts-clause-presentation.r3.3.v1", Nn = "contracts-relationships-input-boundary.r3.3.v1", Pn = Object.freeze({
	document_context: "הקשר מסמך",
	clause: "סעיף ראשי",
	subclause: "תת־סעיף",
	appendix_item: "פריט נספח"
}), Fn = Object.freeze({
	heading: "כותרת מבנית",
	operative: "הוראה חוזית",
	definition: "הגדרה חוזית",
	context: "הקשר מסמך"
}), In = Object.freeze({
	appendix: "נספח",
	approval: "אישור",
	authorization: "הסמכה",
	bond: "ערבות",
	change: "שינוי",
	commercial: "מסחרי",
	communication: "תקשורת",
	compliance: "עמידה בדרישות",
	completion: "השלמה",
	confidentiality: "סודיות",
	coordination: "תיאום",
	definitions: "הגדרות",
	delay: "עיכוב",
	dispute: "מחלוקת",
	document_context: "הקשר מסמך",
	documents: "מסמכים",
	execution: "ביצוע",
	extension: "הארכת מועד",
	insurance: "ביטוח",
	liability: "אחריות משפטית",
	milestone: "אבן דרך",
	notice: "הודעה",
	other: "אחר",
	ownership: "בעלות",
	parties: "צדדים להסכם",
	payment: "תשלום",
	quality: "איכות",
	responsibility: "אחריות",
	safety: "בטיחות",
	schedule: "לוח זמנים",
	scope: "תחולת העבודה",
	storage: "אחסון",
	termination: "סיום ההסכם",
	warranty: "אחריות בדק"
}), Ln = Object.freeze({
	a: "א",
	b: "ב",
	c: "ג",
	d: "ד",
	e: "ה",
	f: "ו",
	g: "ז",
	h: "ח",
	i: "ט",
	j: "י",
	k: "כ",
	l: "ל",
	m: "מ",
	n: "נ",
	o: "ס",
	p: "ע",
	q: "פ",
	r: "צ",
	s: "ק",
	t: "ר",
	u: "ש",
	v: "ת"
});
function Rn(e) {
	return Pn[e] || "רשומת חוזה";
}
function zn(e) {
	return Fn[e] || "רשומת חוזה";
}
function Bn(e) {
	let t = String(e || "").trim();
	return In[t] ? In[t] : /[\u0590-\u05ff]/u.test(t) ? t : "תגית חוזית";
}
function Vn(e, t = null) {
	let n = String(e || "").trim(), r = n.match(/^appendix_([a-v])(?:\.(heading)|(?:\.(\d+(?:\.\d+)*))|(\d+(?:\.\d+)*))?$/u);
	if (r) {
		let e = Ln[r[1]] || r[1].toUpperCase(), t = r[3] || r[4] || "";
		return !t || r[2] === "heading" ? `כותרת נספח ${e}` : `נספח ${e}${t}`;
	}
	return /^\d+(?:\.\d+)*$/u.test(n) ? `סעיף ${n}` : n.includes(".context.") ? t || "הקשר המסמך" : t || "רשומת חוזה";
}
function Hn(e) {
	return Vn(e);
}
function Un(e = []) {
	let t = Array.isArray(e) ? e : [], n = /* @__PURE__ */ new Map();
	for (let e of t) {
		let t = String(e?.parentClauseKey || "").trim();
		t && n.set(t, (n.get(t) || 0) + 1);
	}
	return t.map((e) => {
		let t = Array.isArray(e?.hashtags) ? e.hashtags : [], r = n.get(String(e?.clauseKey || "")) || 0, i = Kn(e, {
			childCount: r,
			hashtags: t
		}), a = i === "heading" ? Jn(e) : null, o = t.map(Bn), s = (Array.isArray(e?.crossReferences) ? e.crossReferences : []).map((e) => ({
			...e,
			targetLabelHe: Hn(e?.targetClauseKey)
		})), c = {
			...e,
			childCount: r,
			structuralRole: i,
			structuralRoleLabelHe: zn(i),
			structuralLeadHe: a,
			relationshipEligible: i === "operative",
			clauseTypeLabelHe: Rn(e?.clauseType),
			displayLabelHe: Vn(e?.clauseKey, e?.clauseTitle),
			tagLabelsHe: o,
			crossReferences: s
		};
		return {
			...c,
			displayContentHe: Gn(c)
		};
	});
}
function Wn(e = {}) {
	let t = Un(e?.clauses), n = t.reduce((e, t) => (e[t.structuralRole] = (e[t.structuralRole] || 0) + 1, e), {
		heading: 0,
		operative: 0,
		definition: 0,
		context: 0
	}), r = Object.fromEntries([
		"heading",
		"definition",
		"context"
	].map((e) => [e, t.filter((t) => t.structuralRole === e).map((e) => e.clauseKey)]));
	return {
		...e,
		presentationVersion: Mn,
		generations: { ...e?.generations || {} },
		clauses: t,
		coverage: {
			...e?.coverage || {},
			operativeCount: n.operative,
			headingCount: n.heading,
			definitionCount: n.definition,
			contextCount: n.context
		},
		quality: {
			...e?.quality || {},
			roleCounts: n
		},
		relationshipsInputBoundary: {
			version: Nn,
			eligibleClauseKeys: t.filter((e) => e.relationshipEligible).map((e) => e.clauseKey),
			excludedClauseKeysByRole: r
		}
	};
}
function Gn(e = {}) {
	let t = e.pageStart === e.pageEnd ? `עמוד ${e.pageStart}` : `עמודים ${e.pageStart}–${e.pageEnd}`;
	return [
		"מקור: מסמכי החוזה",
		e.displayLabelHe || Vn(e.clauseKey, e.clauseTitle),
		`סוג רשומה: ${e.clauseTypeLabelHe || Rn(e.clauseType)}`,
		`תפקיד במסמך: ${e.structuralRoleLabelHe || zn(e.structuralRole)}`,
		t,
		e.clauseTitle ? `כותרת: ${e.clauseTitle}` : null,
		e.summaryHe ? `תקציר: ${e.summaryHe}` : null,
		e.tagLabelsHe?.length ? `תגיות: ${e.tagLabelsHe.join(" · ")}` : null,
		e.crossReferences?.length ? `הפניות מפורשות: ${e.crossReferences.map((e) => e.referenceText).join(" | ")}` : null,
		e.rawText ? `טקסט מקורי:\n${e.rawText}` : null
	].filter(Boolean).join("\n");
}
function Kn(e, { childCount: t, hashtags: n }) {
	let r = String(e?.clauseType || "");
	return String(e?.clauseKey || "").endsWith(".heading") ? "heading" : r === "document_context" ? "context" : qn(e, t) ? "heading" : n.includes("definitions") ? "definition" : "operative";
}
function qn(e, t) {
	return e?.clauseType === "clause" && t > 0 && !!String(e?.clauseTitle || "").trim();
}
function Jn(e) {
	let t = String(e?.rawText || "").split(/\r?\n/u).map((e) => e.trim()).filter(Boolean);
	return t.length > 1 ? t.slice(1).join(" ") : null;
}
//#endregion
//#region src/contracts/relationshipProposals.js
var Yn = "contracts-relationships-agent.r4.0.v1", Xn = "contracts-relationships-explicit-reference.r4.0.v1", Zn = Object.freeze({
	cross_reference: "הפניה מפורשת",
	supports_same_decision: "תומך באותה החלטה",
	depends_on: "תלוי ב־",
	condition_of: "תנאי של",
	exception_to: "חריג ל־",
	amends: "מתקן את",
	duplicates: "כפילות של",
	conflicts_with: "סותר את",
	split_into: "פוצלה אל",
	merged_into: "מוזגה אל"
}), Qn = Object.freeze({
	explicit_reference: "הפניה שכתובה בחוזה",
	deterministic: "כלל דטרמיניסטי",
	model: "הצעת מודל",
	human: "החלטת סוקר",
	system: "פעולת מערכת"
}), $n = Object.freeze({
	proposed: "מוצע לסקירה",
	approved: "אושר",
	corrected: "תוקן ואושר",
	rejected: "נדחה",
	superseded: "הוחלף",
	unresolved: "לא פתור"
});
function er(e) {
	return Zn[e] || "קשר חוזי";
}
function tr(e) {
	return Qn[e] || "מקור קשר לא ידוע";
}
function nr(e) {
	return $n[e] || "ממתין לסקירה";
}
function rr(e = {}) {
	let t = Un(e?.clauses), n = new Map(t.map((e) => [String(e.clauseKey || ""), e])), r = /* @__PURE__ */ new Map(), i = [], a = 0;
	for (let e of t) for (let t of Array.isArray(e.crossReferences) ? e.crossReferences : []) {
		a += 1;
		let o = String(t?.targetClauseKey || "").trim(), s = n.get(o);
		if (t?.resolution !== "resolved" || !s || o === e.clauseKey) {
			i.push({
				sourceClauseKey: e.clauseKey,
				sourceLabelHe: e.displayLabelHe || Vn(e.clauseKey, e.clauseTitle),
				targetClauseKey: o,
				targetLabelHe: t?.targetLabelHe || Hn(o),
				referenceText: String(t?.referenceText || "").trim(),
				referenceKind: t?.referenceKind || "clause",
				reason: o === e.clauseKey ? "self_reference" : "target_missing",
				reasonHe: o === e.clauseKey ? "ההפניה מצביעה לאותה רשומה ולכן לא נוצר קשר עצמי." : "יעד ההפניה לא נמצא בגרסת החוזה שנשמרה."
			});
			continue;
		}
		let c = `${e.clauseKey}\u001f${s.clauseKey}\u001fcross_reference`, l = r.get(c);
		if (l) {
			l.referenceTexts.includes(t.referenceText) || l.referenceTexts.push(t.referenceText), l.referenceKinds.includes(t.referenceKind) || l.referenceKinds.push(t.referenceKind);
			continue;
		}
		r.set(c, {
			proposalKey: c,
			relationshipType: "cross_reference",
			relationshipTypeLabelHe: er("cross_reference"),
			origin: "explicit_reference",
			originLabelHe: tr("explicit_reference"),
			confidence: null,
			reviewStatus: "proposed",
			reviewStatusLabelHe: nr("proposed"),
			sourceClauseKey: e.clauseKey,
			sourceLabelHe: e.displayLabelHe || Vn(e.clauseKey, e.clauseTitle),
			sourceSummaryHe: e.summaryHe,
			sourcePageStart: e.pageStart,
			sourcePageEnd: e.pageEnd,
			sourceRawText: e.rawText,
			sourceRawTextSha256: e.rawTextSha256,
			targetClauseKey: s.clauseKey,
			targetLabelHe: s.displayLabelHe || Vn(s.clauseKey, s.clauseTitle),
			targetSummaryHe: s.summaryHe,
			targetPageStart: s.pageStart,
			targetPageEnd: s.pageEnd,
			targetRawText: s.rawText,
			targetRawTextSha256: s.rawTextSha256,
			referenceTexts: [t.referenceText],
			referenceKinds: [t.referenceKind],
			rationaleHe: `ב${e.displayLabelHe || Vn(e.clauseKey, e.clauseTitle)} נמצאה הפניה מפורשת אל ${s.displayLabelHe || Vn(s.clauseKey, s.clauseTitle)}. הקשר מתעד את ההפניה בלבד ואינו מוכיח ששתי הרשומות שייכות לאותה החלטה.`
		});
	}
	let o = [...r.values()].map((e) => ({
		...e,
		referenceTexts: [...e.referenceTexts].sort((e, t) => e.localeCompare(t, "he")),
		referenceKinds: [...e.referenceKinds].sort()
	}));
	return {
		agentVersion: Yn,
		relationshipPolicyVersion: Xn,
		scope: "explicit_references_only",
		proposals: o,
		unresolvedReferences: i,
		metrics: {
			explicitReferenceCount: a,
			explicitRelationshipCount: o.length,
			unresolvedReferenceCount: i.length,
			modelRelationshipCount: 0,
			decisionCount: 0,
			scheduleWriteCount: 0
		},
		gates: {
			modelGroupingEnabled: !1,
			decisionCreationEnabled: !1,
			conflictResolutionEnabled: !1,
			scheduleWritesEnabled: !1
		}
	};
}
//#endregion
//#region src/contracts/studyCase.js
var ir = "652bf3e0-9a1e-47ca-b06f-cd8dc33907f7", ar = "81b1cbac-8fcf-43c1-acdc-6b5c809de0e5", or = Object.freeze({
	contractual_completion: "השלמת ומסירת העבודות",
	contractual_commencement: "תחילת העבודה החוזית",
	contractual_obligation: "התחייבות חוזית",
	fixed_completion: "מועד השלמה חוזי קבוע",
	daily_delay_charge: "חיוב יומי בגין איחור בהשלמה",
	exceptional_event_notice: "הודעה בכתב על אירוע חריג",
	weekly_waste_removal: "פינוי שבועי של פסולת בנייה",
	monthly_payment_chain: "בדיקת חשבון חודשי ותשלום",
	owner_requested_delay_relief: "דחיית מועד עקב עיכוב שביקש המזמין",
	approved_extension: "הארכת מועד מאושרת",
	completion_inspection: "בדיקת השלמת העבודות",
	manager_set_corrections: "תיקונים במועד שיקבע המפקח",
	performance_bond_delivery: "מסירת ערבות ביצוע",
	performance_bond_renewal: "הארכת ערבות ביצוע",
	notice_service: "מועד קבלת הודעה לפי אופן המסירה"
}), sr = Object.freeze({
	contractual_completion: "השלם ומסור את העבודות",
	contractual_commencement: "התחל את העבודות במועד החוזי",
	contractual_obligation: "בצע את ההתחייבות החוזית",
	fixed_completion: "השלם את העבודות במועד החוזי הקבוע",
	daily_delay_charge: "שלם חיוב יומי בגין איחור בהשלמה",
	exceptional_event_notice: "מסור הודעה בכתב על אירוע חריג",
	weekly_waste_removal: "פנה פסולת בנייה שהצטברה",
	monthly_payment_chain: "בדוק את החשבון החודשי ושלם את הסכום המאושר",
	owner_requested_delay_relief: "אפשר דחייה מתאימה בגין עיכוב מזכה שביקש המזמין",
	approved_extension: "החל את הארכת המועד המאושרת",
	completion_inspection: "השלם את בדיקת העבודות",
	manager_set_corrections: "השלם את התיקונים בתוך התקופה שיקבע המפקח",
	performance_bond_delivery: "מסור את ערבות הביצוע",
	performance_bond_renewal: "הארך את ערבות הביצוע לפני פקיעתה",
	notice_service: "קבע את מועד קבלת ההודעה לפי אופן המסירה"
}), cr = Object.freeze({
	authority_unverified: "סמכות המסמך טרם אומתה",
	human_review_required: "נדרשת סקירה אנושית",
	project_binding_unreviewed: "קישור הפרויקט טרם נבדק",
	commencement_event_missing: "חסר אירוע תחילת עבודה",
	trigger_event_missing: "חסר אירוע מפעיל",
	execution_date_unverified: "מועד החתימה טרם אומת",
	inspection_start_event_missing: "חסר אירוע תחילת בדיקה",
	inspection_start_due_missing: "מועד תחילת הבדיקה אינו ידוע",
	bond_expiry_event_missing: "חסר מועד פקיעת הערבות",
	working_calendar_missing: "חסר לוח ימי עבודה מאושר",
	calendar_semantics_unresolved: "משמעות הימים טרם הוכרעה",
	subday_deadline_not_storable_as_date: "לא ניתן לשמור מועד קצר מיום כתאריך",
	compliance_engine_not_approved: "מנוע בדיקת הציות טרם אושר",
	recurring_occurrence_history_not_supported: "היסטוריית מופעים חוזרים עדיין אינה נתמכת",
	compound_rule_not_supported: "כלל חוזי מורכב עדיין אינו נתמך",
	approval_guard_not_supported: "תנאי האישור עדיין אינו נתמך",
	extension_event_missing: "חסר אירוע הארכת מועד",
	quantified_days_missing: "חסר מספר ימים מפורש",
	entitlement_review_required: "נדרשת בדיקת זכאות",
	extension_approval_review_required: "נדרשת בדיקת אישור הארכה",
	existing_milestone_identity_required: "נדרש זיהוי של אבן דרך קיימת",
	offset_missing: "חסר מרווח זמן",
	future_manager_decision_required: "נדרשת החלטה עתידית של המפקח",
	negative_offset_not_supported: "מרווח זמן שלילי אינו נתמך",
	branching_rule_not_supported: "כלל מסועף עדיין אינו נתמך",
	channel_specific_clock_not_supported: "מנגנון זמנים לפי ערוץ מסירה עדיין אינו נתמך",
	material_value_conflict: "קיימת סתירה בערך מהותי",
	contract_conflict_unresolved: "סתירה חוזית טרם נפתרה",
	responsible_party_unverified: "זהות הגורם האחראי טרם אומתה",
	beneficiary_unverified: "זהות הגורם הזכאי טרם אומתה",
	unreadable_pdf_page: "עמוד בחוזה אינו קריא"
}), lr = Object.freeze({
	human_review_required: "נדרשת סקירה אנושית",
	project_mapping_inactive: "קישור הפרויקט אינו פעיל",
	schedule_version_conflict: "קיימת סתירה בגרסת לוח הזמנים",
	trigger_evidence_unreviewed: "ראיות האירוע המפעיל טרם נבדקו",
	no_mapping_candidate: "לא נמצאה פעילות מתאימה",
	ambiguous_candidates: "נמצאו כמה חלופות בעלות התאמה זהה",
	canonical_alias_conflict: "קיימת סתירה בזהות הפעילות הקבועה",
	invalid_canonical_key: "זהות הפעילות הקבועה אינה תקינה",
	previous_activity_not_found: "הפעילות מהגרסה הקודמת לא נמצאה",
	current_activity_not_found: "הפעילות בגרסה הנוכחית לא נמצאה",
	duplicate_previous_task_uid: "מזהה פעילות כפול בגרסה הקודמת",
	duplicate_current_task_uid: "מזהה פעילות כפול בגרסה הנוכחית",
	identity_continuity_requires_review: "רציפות זהות הפעילות דורשת סקירה",
	summary_activity_requires_review: "פעילות סיכום דורשת סקירה מפורשת",
	prior_mapping_confidence_below_continuity_gate: "רמת הביטחון הקודמת נמוכה מסף הרציפות"
}), ur = Object.freeze({
	schema_reuse_not_approved: "שימוש חוזר במבנה הנתונים טרם אושר",
	project_namespace_not_approved: "מרחב מזהי הפרויקט טרם אושר",
	review_audit_persistence_not_approved: "שמירת יומן הסקירה טרם אושרה",
	atomic_promotion_not_approved: "הקידום האטומי טרם אושר",
	permission_model_not_approved: "מודל ההרשאות טרם אושר",
	source_extraction_mode_invalid: "מצב החילוץ אינו מתאים לקידום",
	document_version_missing: "חסרה גרסת מסמך מזוהה",
	review_batch_missing: "חסרה קבוצת החלטות סקירה",
	review_batch_id_missing: "חסר מזהה לקבוצת הסקירה",
	reviewer_identity_invalid: "זהות הסוקר אינה תקינה",
	review_timestamp_invalid: "מועד הסקירה אינו תקין",
	review_reason_insufficient: "נימוק הסקירה קצר מדי",
	document_authority_not_approved: "סמכות המסמך טרם אושרה",
	project_mapping_missing: "חסר קישור בין הפרויקטים",
	project_mapping_not_approved: "קישור הפרויקטים טרם אושר",
	schedule_project_id_invalid: "מזהה פרויקט לוח הזמנים אינו תקין",
	source_project_id_missing: "חסר מזהה פרויקט המקור",
	source_project_id_invalid: "מזהה פרויקט המקור אינו תקין",
	source_project_binding_mismatch: "פרויקט המקור אינו תואם לקישור שנבדק",
	project_mapping_approver_missing: "חסרה זהות מאשר קישור הפרויקטים",
	project_mapping_timestamp_invalid: "מועד אישור קישור הפרויקטים אינו תקין",
	cross_database_mapping_reason_missing: "חסר נימוק לקישור בין מאגרי הנתונים",
	unsupported_review_action: "פעולת הסקירה אינה נתמכת",
	candidate_storage_target_not_operational: "יעד השמירה עדיין אינו תפעולי",
	review_confidence_invalid: "רמת הביטחון של הסקירה אינה תקינה",
	exact_evidence_missing: "חסרה ראיה מדויקת מן החוזה",
	conflict_review_missing: "חסרה החלטה מפורשת בסתירה",
	conflict_selection_not_exclusive: "יש לבחור חלופה יחידה מתוך הסתירה",
	fixed_milestone_date_invalid: "מועד אבן הדרך אינו תקין",
	condition_anchor_missing: "חסר אירוע עוגן לתנאי",
	condition_offset_invalid: "מרווח הזמן של התנאי אינו תקין",
	condition_direction_not_supported: "כיוון מרווח הזמן אינו נתמך",
	condition_offset_unit_not_approved: "יחידת הזמן של התנאי טרם אושרה",
	extension_days_invalid: "מספר ימי ההארכה אינו תקין",
	extension_unit_not_supported: "יחידת הארכת המועד אינה נתמכת",
	extension_approval_invalid: "אישור הארכת המועד אינו תקין",
	extension_milestone_identity_missing: "חסרה אבן הדרך שאליה שייכת ההארכה",
	review_decision_missing: "חסרה החלטת סוקר",
	transaction_batch_blocked: "קבוצת הקידום חסומה"
}), dr = Object.freeze({
	reviewed_indicator_impact: "החלטה חוזית שנבדקה וסומנה כרלוונטית ל־Indicator",
	no_indicator_impact: "החלטה חוזית שנבדקה ואינה דורשת טיפול של Indicator",
	indicator_suitability_unknown: "ההתאמה ל־Indicator טרם הוכרעה בסקירת ההחלטה",
	indicator_suitability_invalid: "ערך ההתאמה ל־Indicator אינו תקין",
	decision_embedding_missing: "וקטור ההחלטה עדיין חסר ולכן היא אינה מוכנה למסירה ל־Indicator",
	decision_not_reviewed: "ההחלטה עדיין אינה בגרסת אישור או תיקון סופית",
	decision_inactive: "החלטה שנדחתה, פוצלה, מוזגה או הוחלפה אינה נמסרת ל־Indicator",
	decision_conflict_unresolved: "ההחלטה מכילה סתירה שלא הוכרעה",
	decision_conflict_not_reviewed: "זוהתה סתירה שטרם סומנה כבדוקה"
}), fr = Object.freeze({
	contracts_model_provider_timeout: "ספק הבינה המלאכותית לא השלים את החילוץ בזמן. לא נשמרה תוצאה חלקית; בניסיון הבא המערכת תשתמש מחדש רק בחלקים שכבר אומתו.",
	contracts_model_time_budget_exceeded: "חילוץ החוזה חרג ממגבלת הזמן הכוללת. לא נשמרה תוצאה חלקית; אפשר לנסות שוב.",
	contracts_model_provider_failed: "ספק הבינה המלאכותית לא הצליח להשלים את חילוץ החוזה. לא נשמרה תוצאה חלקית; אפשר לנסות שוב.",
	contracts_ai_unavailable: "שירות הבינה המלאכותית לחילוץ חוזים אינו מוגדר כעת בצד השרת.",
	contracts_promotion_migration_missing: "תשתית שמירת הסקירה אינה זמינה כעת בצד השרת.",
	contracts_activity_mapping_history_migration_missing: "היסטוריית החלטות המיפוי עדיין אינה זמינה בצד השרת.",
	contracts_activity_mapping_review_migration_missing: "תשתית שמירת החלטות המיפוי עדיין אינה זמינה בצד השרת.",
	contracts_activity_mapping_review_apply_not_approved: "שמירת החלטות מיפוי מושבתת בצד השרת.",
	contracts_activity_mapping_review_selection_stale: "הפעילות שנבחרה כבר אינה מופיעה בחלופות העדכניות. יש לרענן ולבחור מחדש.",
	contracts_activity_mapping_review_conflict_unresolved: "יש לפתור את הסתירה במפורש לפני אישור או תיקון.",
	contracts_activity_mapping_review_blocked: "המיפוי עדיין חסום ואינו בטוח לשמירה.",
	contracts_activity_mapping_context_not_found: "לא נמצא קישור פעיל ומאושר בין פרויקט המקור לפרויקט לוח הזמנים.",
	contracts_activity_mapping_schedule_not_found: "לא נמצאה גרסת לוח זמנים מאושרת לפרויקט.",
	contracts_activity_mapping_database_missing: "חיבור השרת למאגר לוח הזמנים אינו מוגדר.",
	contracts_activity_mapping_database_override_rejected: "הבקשה נדחתה משום שניסתה לשנות את חיבור מסד הנתונים שבבעלות השרת.",
	contracts_workspace_persistence_not_enabled: "שמירת חוזים קבועה עדיין אינה מופעלת בצד השרת.",
	contracts_workspace_migration_missing: "תשתית החוזים השמורים עדיין אינה זמינה ב-APP DATA/KAPAIM.",
	contracts_workspace_database_missing: "חיבור השרת למאגר החוזים השמורים אינו מוגדר.",
	contracts_workspace_storage_bucket_missing: "דלי האחסון הפרטי לחוזים עדיין לא הוגדר.",
	contracts_workspace_storage_bucket_not_private: "דלי אחסון החוזים חייב להיות פרטי לפני שניתן לשמור מסמכים.",
	contracts_workspace_storage_upload_failed: "שמירת קובץ ה-PDF הפרטי נכשלה. תוצאת החילוץ לא נרשמה כחוזה שמור.",
	contracts_workspace_storage_failed: "בדיקת אחסון החוזים נכשלה בצד השרת.",
	contracts_workspace_conflict: "החוזה השמור השתנה או מתנגש עם גרסה קיימת. יש לרענן ולנסות שוב.",
	contracts_workspace_not_found: "החוזה השמור לא נמצא או שאינו זמין עוד.",
	contracts_workspace_timeout: "שמירת החוזה חרגה ממגבלת הזמן. אפשר לרענן את רשימת החוזים ולבדוק אם נשמר.",
	contracts_workspace_transport_failed: "השרת לא הצליח להגיע למאגר החוזים השמורים.",
	contracts_workspace_database_override_rejected: "הבקשה נדחתה משום שניסתה לשנות את חיבור מאגר החוזים שבבעלות השרת.",
	contracts_clause_persistence_not_enabled: "שמירת כל תוצאת סוכן החוזים עדיין אינה מופעלת בצד השרת.",
	contracts_clause_persistence_not_found: "חילוץ הסעיפים השמור לא נמצא או שאינו זמין עוד.",
	contracts_clause_persistence_timeout: "שמירת חילוץ הסעיפים חרגה ממגבלת הזמן. אפשר לרענן את רשימת החילוצים ולבדוק אם נשמר.",
	contracts_clause_persistence_response_invalid: "השמירה הושלמה אך תוצאת חילוץ הסעיפים שחזרה ממאגר הנתונים אינה תקינה. יש לבדוק את לוג השרת.",
	contracts_clause_persistence_storage_upload_failed: "שמירת קובץ ה־PDF הפרטי נכשלה, ולכן חילוץ הסעיפים לא נרשם.",
	contracts_clause_persistence_database_override_rejected: "הבקשה נדחתה משום שניסתה לשנות את חיבור מאגר חילוצי הסעיפים שבבעלות השרת.",
	contracts_relationships_not_enabled: "שמירת הצעות הקשר של סוכן הקשרים עדיין אינה מופעלת בצד השרת.",
	contracts_relationships_workspace_not_found: "חילוץ הסעיפים השמור שעליו מבוסס סוכן הקשרים לא נמצא.",
	contracts_relationships_request_invalid: "בקשת סוכן הקשרים אינה תקינה.",
	contracts_relationships_response_invalid: "תוצאת סוכן הקשרים שחזרה ממאגר הנתונים אינה תקינה. יש לבדוק את לוג השרת.",
	contracts_relationships_database_override_rejected: "הבקשה נדחתה משום שניסתה לשנות את חיבור מאגר הקשרים שבבעלות השרת.",
	contracts_relationship_review_not_enabled: "שמירת הצעות הקשר וסקירת R4.2A עדיין אינן מופעלות בצד השרת.",
	contracts_relationship_review_migration_missing: "מיגרציית R4.2A לשמירת הצעות קשר וסקירתן עדיין אינה זמינה ב־KAPAIM.",
	contracts_relationship_review_workspace_not_found: "חילוץ הסעיפים השמור שעליו מבוססת סקירת הקשרים לא נמצא.",
	contracts_relationship_review_request_invalid: "החלטת סקירת הקשר אינה תקינה. יש להשלים נימוק בעברית ולבדוק את פרטי התיקון.",
	contracts_relationship_review_analysis_incomplete: "הניתוח לא נשמר משום שסיווג או בדיקה ספקנית לא הושלמו לכל הזוגות. אפשר להריץ שוב.",
	contracts_relationship_review_stale: "הצעת הקשר השתנתה בחלון אחר. הרשימה העדכנית נטענה בלי לדרוס את ההחלטה החדשה יותר.",
	contracts_relationship_review_conflict: "התיקון מתנגש בקשר קיים או בגרסה חדשה יותר. יש לרענן ולבדוק את הרשימה.",
	contracts_relationship_review_rpc_failed: "מאגר KAPAIM דחה את שמירת סקירת הקשר. פרטי הדחייה נרשמו בטרמינל השרת.",
	contracts_relationship_review_response_invalid: "תוצאת סקירת הקשרים שחזרה מ־KAPAIM אינה תקינה. יש לבדוק את לוג השרת.",
	contracts_relationship_auto_review_not_enabled: "האישור האוטומטי דורש שמסלול סקירת הקשרים R4.2A יהיה פעיל בשרת.",
	contracts_relationship_auto_review_migration_missing: "מיגרציית R4.2A.1 לאישור אוטומטי בטוח עדיין אינה זמינה ב־KAPAIM.",
	contracts_relationship_auto_review_request_invalid: "בקשת האישור האוטומטי אינה תקינה. השרת אינו מקבל קשרים, ספים או החלטות מהדפדפן.",
	contracts_relationship_auto_review_stale: "אחד הקשרים השתנה בזמן האישור האוטומטי. הרשימה העדכנית נטענה בלי לדרוס החלטה חדשה יותר.",
	contracts_relationship_auto_review_rpc_failed: "KAPAIM דחה את האישור האוטומטי. לא בוצעו דחיות, תיקונים או כתיבות ללוח הזמנים.",
	contracts_relationship_auto_review_response_invalid: "תוצאת האישור האוטומטי שחזרה מ־KAPAIM אינה תקינה. יש לבדוק את לוג השרת.",
	contracts_decisions_database_override_rejected: "הבקשה נדחתה משום שניסתה לשנות את חיבור מאגר ההחלטות שבבעלות השרת.",
	contracts_decision_review_not_enabled: "יצירת הצעות החלטה וסקירת R4.2B עדיין אינן מופעלות בצד השרת.",
	contracts_decision_review_migration_missing: "מיגרציית R4.2B להצעות החלטה ולסקירתן עדיין אינה זמינה ב־KAPAIM.",
	contracts_decision_review_workspace_not_found: "חילוץ הסעיפים השמור שעליו מבוססות הצעות ההחלטה לא נמצא.",
	contracts_decision_review_request_invalid: "החלטת הסקירה אינה תקינה. יש להשלים נימוק בעברית ולבדוק את פרטי התיקון.",
	contracts_decision_review_stale: "הצעת ההחלטה השתנתה בחלון אחר. הרשימה העדכנית נטענה בלי לדרוס את ההחלטה החדשה יותר.",
	contracts_decision_review_conflict: "הסקירה מתנגשת בהחלטה קיימת או בגרסה חדשה יותר. יש לרענן ולבדוק את הרשימה.",
	contracts_decision_review_rpc_failed: "מאגר KAPAIM דחה את שמירת הצעת ההחלטה או הסקירה. פרטי הדחייה נרשמו בטרמינל השרת.",
	contracts_decision_review_response_invalid: "תוצאת סקירת ההחלטות שחזרה מ־KAPAIM אינה תקינה. יש לבדוק את לוג השרת.",
	contracts_decision_auto_review_not_enabled: "האישור האוטומטי דורש שמסלולי R4.2B ו־R6 יהיו פעילים בשרת.",
	contracts_decision_auto_review_migration_missing: "מיגרציית R4.2B.1 לאישור אוטומטי בטוח עדיין אינה זמינה ב־KAPAIM.",
	contracts_decision_auto_review_request_invalid: "בקשת האישור האוטומטי אינה תקינה. השרת אינו מקבל החלטות, ספים, ראיות או הגדרות מודל מהדפדפן.",
	contracts_decision_auto_review_unavailable: "מפתח המודל לבודק ההחלטות העצמאי אינו זמין בצד השרת.",
	contracts_decision_auto_review_stale: "אחת ההחלטות השתנתה בזמן האישור האוטומטי. הרשימה העדכנית נטענה בלי לדרוס החלטה חדשה יותר.",
	contracts_decision_auto_review_rpc_failed: "KAPAIM דחה את האישור האוטומטי. לא בוצעו דחיות, תיקונים, מסירות ל־Indicator או כתיבות ללוח הזמנים.",
	contracts_decision_auto_review_response_invalid: "תוצאת האישור האוטומטי שחזרה מ־KAPAIM אינה תקינה. יש לבדוק את לוג השרת.",
	contracts_decision_relationship_review_incomplete: "יש לסיים את הסקירה של כל קשרי R4.2A לפני יצירת הצעות החלטה.",
	contracts_decision_normalization_input_invalid: "הסעיפים או הקשרים השמורים אינם מתאימים ליצירת הצעות החלטה בטוחה.",
	contracts_decision_normalization_unavailable: "מפתח המודל של סוכן ההחלטות אינו זמין בצד השרת.",
	contracts_decision_normalization_token_budget_exceeded: "החוזה חרג מתקציב הניתוח הבטוח של R4.2B. לא נשמרה תוצאה חלקית.",
	contracts_decision_normalization_time_budget_exceeded: "יצירת הצעות ההחלטה חרגה ממגבלת הזמן. לא נשמרה תוצאה חלקית; אפשר לנסות שוב.",
	contracts_decision_normalization_provider_failed: "ספק הבינה המלאכותית לא השלים את יצירת הצעות ההחלטה. לא נשמרה תוצאה חלקית.",
	contracts_decision_normalization_output_invalid: "המודל החזיר הצעת החלטה שאינה עומדת בכללי R4.2B. לא נשמרה תוצאה חלקית.",
	contracts_decision_normalization_incomplete: "הניתוח לא נשמר משום שלא הושלמה הצעת החלטה תקינה לכל קבוצת סעיפים.",
	contracts_decision_normalization_ungrounded_party: "המודל ציין גורם שאינו מופיע בסעיפי המקור. ההצעה נדחתה ולא נשמרה.",
	contracts_decision_normalization_temporal_invalid: "המודל החזיר כלל זמנים שאינו מעוגן במלואו בסעיפי המקור. ההצעה נדחתה.",
	contracts_decision_normalization_ungrounded_numeric_fact: "המודל הוסיף פרט מספרי שאינו מופיע בסעיפי המקור. ההצעה נדחתה ולא נשמרה.",
	contracts_decision_lineage_not_enabled: "פעולות הפיצול והמיזוג של R4.2C עדיין אינן מופעלות בצד השרת.",
	contracts_decision_lineage_migration_missing: "מיגרציית R4.2C לפיצול, מיזוג ושמירת יוחסין עדיין אינה זמינה ב־KAPAIM.",
	contracts_decision_lineage_workspace_not_found: "חילוץ הסעיפים השמור שעליו מבוססת פעולת הפיצול או המיזוג לא נמצא.",
	contracts_decision_lineage_request_invalid: "בקשת הפיצול או המיזוג אינה תקינה. יש לבדוק את הראיות, השדות והנימוק בעברית.",
	contracts_decision_lineage_stale: "אחת ההחלטות השתנתה בחלון אחר. הרשימה העדכנית נטענה בלי לדרוס את הגרסה החדשה יותר.",
	contracts_decision_lineage_conflict: "לא ניתן לשמור את הפיצול או המיזוג משום שהראיות או היוחסין אינם תואמים עוד למצב השמור.",
	contracts_decision_lineage_rpc_failed: "מאגר KAPAIM דחה את פעולת הפיצול או המיזוג. פרטי הדחייה נרשמו בטרמינל השרת.",
	contracts_decision_lineage_response_invalid: "תוצאת R4.2C שחזרה מ־KAPAIM אינה שלמה או אינה תקינה. לא הוצגה תוצאה חלקית.",
	contracts_indicator_handoff_not_enabled: "ערכת המסירה ל־Indicator עדיין אינה מופעלת בצד השרת.",
	contracts_indicator_handoff_migration_missing: "מקור הקריאה החדש של R6 עדיין אינו זמין ב־KAPAIM.",
	contracts_indicator_handoff_workspace_not_found: "סביבת החוזה המבוקשת לא נמצאה ב־KAPAIM.",
	contracts_indicator_handoff_request_invalid: "בקשת ערכת המסירה ל־Indicator אינה תקינה.",
	contracts_indicator_handoff_source_invalid: "החלטות R4.2 השמורות אינן שלמות מספיק למסירה בטוחה ל־Indicator.",
	contracts_indicator_handoff_safety_violation: "ערכת המסירה נעצרה משום שגבול האפס־כתיבות או ספירת ההחלטות לא נשמר.",
	contracts_workspace_rpc_failed: "מאגר KAPAIM דחה את שמירת חילוץ הסעיפים. פרטי הדחייה נרשמו בטרמינל של השרת.",
	contracts_response_too_large: "חילוץ הסעיפים הושלם, אך התוצאה גדולה ממגבלת התצוגה של השרת.",
	contracts_clause_enrichment_unavailable: "מפתח המודל של סוכן החוזים אינו זמין בצד השרת. יש לבדוק את OPENROUTER_API_KEY ולהפעיל מחדש את השרת.",
	contracts_clause_enrichment_token_budget_exceeded: "החוזה חרג מתקציב הפלט המוגדר להעשרת הסעיפים. לא נשמרה תוצאה חלקית.",
	contracts_clause_enrichment_time_budget_exceeded: "העשרת כל סעיפי החוזה חרגה ממגבלת הזמן. לא נשמרה תוצאה חלקית; אפשר לנסות שוב.",
	contracts_clause_enrichment_provider_failed: "ספק הבינה המלאכותית לא השלים את העשרת סעיפי החוזה. לא נשמרה תוצאה חלקית; אפשר לנסות שוב.",
	contracts_clause_enrichment_ungrounded_numeric_fact: "המודל הוסיף לתקציר מספר שאינו מופיע בסעיף המקור. התוצאה נדחתה ולא נשמר מידע לא מבוסס.",
	contracts_semantic_relationships_not_enabled: "תצוגת קשרי R4.1 אינה מופעלת בשרת. יש לבדוק את האישור המקומי ולהפעיל מחדש את השרת.",
	contracts_semantic_relationships_unavailable: "מפתח המודל של סוכן הקשרים אינו זמין בצד השרת. יש לבדוק את ההגדרה ולהפעיל מחדש את השרת.",
	contracts_semantic_relationships_request_invalid: "בקשת תצוגת הקשרים אינה תקינה. יש לרענן את העמוד ולנסות שוב.",
	contracts_semantic_relationships_token_budget_exceeded: "החוזה חרג מתקציב הניתוח הבטוח של קשרי R4.1. לא נשמרה תוצאה חלקית.",
	contracts_semantic_relationships_time_budget_exceeded: "ניתוח הקשרים חרג ממגבלת הזמן הכוללת. לא נשמרה תוצאה חלקית; אפשר לנסות שוב.",
	contracts_semantic_relationships_provider_failed: "ספק הבינה המלאכותית לא השלים את סיווג זוגות הסעיפים. לא נשמרה תוצאה חלקית; אפשר לנסות שוב.",
	contracts_semantic_relationships_verifier_failed: "הבדיקה הספקנית של הצעות הקשר לא הושלמה. ההצעות שלא אומתו אינן מוצגות; אפשר להריץ שוב.",
	contracts_semantic_relationships_json_invalid: "ספק הבינה המלאכותית החזיר סיווג שאינו תקין גם לאחר ניסיון תיקון. לא נשמרה תוצאה חלקית; אפשר לנסות שוב.",
	contracts_semantic_relationships_schema_invalid: "ספק הבינה המלאכותית החזיר מבנה סיווג שאינו תקין גם לאחר ניסיון תיקון. לא נשמרה תוצאה חלקית; אפשר לנסות שוב.",
	contracts_semantic_relationships_verifier_json_invalid: "הבדיקה הספקנית החזירה תשובה לא תקינה. הזוגות שלא אומתו הושמטו בבטחה מהתצוגה.",
	contracts_semantic_relationships_verifier_schema_invalid: "הבדיקה הספקנית החזירה מבנה לא תקין. הזוגות שלא אומתו הושמטו בבטחה מהתצוגה.",
	contracts_semantic_relationships_response_invalid: "תוצאת סוכן הקשרים חרגה מגבולות הבטיחות של R4.1 ולכן נדחתה ולא נשמרה."
}), pr = Object.freeze({
	candidate_for_schedule_contract_milestones: "מועמד לאבן דרך חוזית",
	candidate_for_schedule_contract_extensions: "מועמד להארכת מועד חוזית",
	candidate_for_schedule_contract_conditions: "מועמד לתנאי חוזי ממתין",
	dry_run_only: "סקירה בלבד — ללא יעד תפעולי"
}), mr = Object.freeze({
	contract_source: "ציטוט מדויק מן החוזה",
	preferred_activity_key_exact: "התאמה מלאה למזהה פעילות מועדף",
	preferred_task_uid_exact: "התאמה מלאה למזהה משימה",
	normalized_name_exact: "התאמה מלאה בשם הפעילות",
	token_overlap: "חפיפה במונחי הפעילות",
	milestone_preference: "התאמה להעדפת אבן דרך",
	outline_level_preference: "התאמה לרמת ההיררכיה",
	summary_activity_penalty: "הפחתת ביטחון משום שזו פעילות סיכום",
	confirmed_alias_owner: "זהות פעילות שכבר אושרה",
	conflicting_alias_owners: "סתירה בין זהויות פעילות קיימות",
	invalid_canonical_owner: "זהות פעילות קיימת אינה תקינה"
}), hr = Object.freeze({
	day: "ימים",
	calendar_day: "ימים קלנדריים",
	calendar_days: "ימים קלנדריים",
	working_day: "ימי עבודה",
	working_days: "ימי עבודה",
	week: "שבועות",
	weeks: "שבועות",
	month: "חודשים",
	months: "חודשים",
	hour: "שעות",
	hours: "שעות"
}), gr = Object.freeze({
	after: "לאחר האירוע המפעיל",
	before: "לפני האירוע המפעיל"
});
function _r(e) {
	return or[e] || "עובדה חוזית הדורשת סקירה";
}
function vr(e) {
	return sr[typeof e == "string" ? e : e?.role] || "בדוק את העובדה החוזית מול הראיה המקורית";
}
function yr(e) {
	return cr[e] || "נדרש בירור נוסף לפני קידום";
}
function br(e) {
	return lr[e] || yr(e);
}
function xr(e) {
	let t = String(e || "");
	return t.startsWith("review_gate_unresolved:") ? `חסם סקירה טרם נפתר: ${yr(t.slice(23))}` : t.startsWith("unknown_review_candidate:") ? "התקבלה החלטה עבור מועמד שאינו קיים בחילוץ הנוכחי" : t.startsWith("duplicate_review_decision:") ? "נמצאו כמה החלטות עבור אותו מועמד" : ur[t] || "הקידום חסום ונדרשת בדיקה נוספת";
}
function Sr(e) {
	return dr[String(e || "")] || "נדרשת בדיקה נוספת לפני מסירה ל־Indicator";
}
function Cr(e) {
	return {
		suitable: "מתאימה למסירה ל־Indicator",
		not_suitable: "אינה מתאימה למסירה",
		requires_review: "דורשת סקירה חוזית"
	}[e] || "מצב מסירה לא ידוע";
}
function wr(e) {
	return pr[e] || "אין יעד תפעולי מאושר בשלב זה";
}
function Tr(e) {
	return {
		confirm: "אישור",
		reject: "דחייה",
		correct: "תיקון",
		unmapped: "ללא מיפוי"
	}[e] || "החלטת סקירה";
}
function Er(e) {
	return {
		suggested: "הוצעו חלופות לסקירה",
		blocked: "חסום עד לפתרון מפורש",
		unmapped: "לא נמצאה חלופה",
		not_required: "לא נדרש קישור לפעילות",
		pending_trigger: "ממתין לאימות האירוע המפעיל",
		manually_confirmed: "אושר ידנית",
		auto_confirmed: "המשכיות זהות אושרה אוטומטית",
		rejected: "נדחה"
	}[e] || "מצב דורש בדיקה";
}
function Dr(e) {
	return {
		transaction_ready: "מוכן לטרנזקציה",
		blocked: "חסום",
		rejected: "נדחה"
	}[e] || "מצב טרם נקבע";
}
function Or(e) {
	return mr[e] || "ראיית התאמה ללוח הזמנים";
}
function kr(e) {
	return hr[e] || "יחידות זמן";
}
function Ar(e) {
	return gr[e] || "ביחס לאירוע המפעיל";
}
function jr(e) {
	return {
		scope_and_execution: "היקף וביצוע",
		commencement_and_completion: "תחילה והשלמה",
		stage_acceptance_and_handover: "קבלת שלב ומסירה",
		payment_and_commercial: "תשלום ומסחר",
		notice_and_communication: "הודעות ותקשורת",
		change_and_approval: "שינוי ואישור",
		bond_and_security: "ערבויות ובטוחות",
		warranty_and_defects: "אחריות וליקויים",
		recurring_compliance: "ציות חוזר",
		delay_extension_and_consequence: "עיכוב, הארכה ותוצאה",
		termination_and_remedy: "סיום ותרופה",
		document_and_information_obligation: "מסמכים ומידע",
		other: "אחר"
	}[e] || "קטגוריה לא ידועה";
}
function Mr(e) {
	return {
		proposed: "ממתינה לסקירה",
		approved: "אושרה",
		corrected: "תוקנה ואושרה",
		rejected: "נדחתה",
		unresolved: "סומנה כלא פתורה",
		split: "פוצלה",
		merged: "מוזגה",
		superseded: "הוחלפה בגרסה חדשה"
	}[e] || "מצב סקירה לא ידוע";
}
function Nr(e) {
	return {
		yes: "עשויה להשפיע על לוח הזמנים",
		no: "ללא השפעה על לוח הזמנים",
		unknown: "השפעה על לוח הזמנים טרם הוכרעה"
	}[e] || "השפעה לא ידועה";
}
function Pr(e) {
	return {
		none: "ללא כלל זמן",
		fixed: "מועד קבוע",
		relative: "מועד יחסי",
		recurring: "כלל חוזר",
		extension: "הארכת מועד",
		consequence: "תוצאה של איחור"
	}[e] || "סוג זמן לא ידוע";
}
function Fr(e) {
	if (!e) return "מועד לא זמין";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "מועד לא זמין" : new Intl.DateTimeFormat("he-IL", {
		dateStyle: "medium",
		timeStyle: "short"
	}).format(t);
}
function q(e) {
	return e?.name === "AbortError" ? "הפעולה חרגה ממגבלת הזמן. אפשר לנסות שוב." : fr[e?.code] || "הפעולה נכשלה. אפשר לנסות שוב או לבדוק את הגדרות השרת.";
}
//#endregion
//#region src/react/ContractsPage.jsx
var Ir = ir, Lr = ar, Rr = [
	"scope_and_execution",
	"commencement_and_completion",
	"stage_acceptance_and_handover",
	"payment_and_commercial",
	"notice_and_communication",
	"change_and_approval",
	"bond_and_security",
	"warranty_and_defects",
	"recurring_compliance",
	"delay_extension_and_consequence",
	"termination_and_remedy",
	"document_and_information_obligation",
	"other"
], zr = Object.freeze([
	{
		id: "clauses",
		label: "תוכן החוזה",
		description: "סעיפים וחילוץ"
	},
	{
		id: "relationships",
		label: "קשרים בין סעיפים",
		description: "הפניות וקשרים סמנטיים"
	},
	{
		id: "decisions",
		label: "החלטות חוזיות",
		description: "נרמול וסקירה"
	},
	{
		id: "indicator",
		label: "מסירה ל־Indicator",
		description: "ערכת החלטות מאושרת"
	}
]);
function Br({ activeTab: e, onChange: t }) {
	function n(e, n) {
		let r = null;
		if (e.key === "ArrowLeft" && (r = (n + 1) % zr.length), e.key === "ArrowRight" && (r = (n - 1 + zr.length) % zr.length), e.key === "Home" && (r = 0), e.key === "End" && (r = zr.length - 1), r === null) return;
		e.preventDefault();
		let i = zr[r];
		t(i.id), requestAnimationFrame(() => document.getElementById(`contracts-workspace-tab-${i.id}`)?.focus());
	}
	return /* @__PURE__ */ (0, x.jsx)("nav", {
		className: "contractsWorkspaceTabs",
		role: "tablist",
		"aria-label": "שלבי העבודה בחוזה הפתוח",
		children: zr.map((r, i) => /* @__PURE__ */ (0, x.jsxs)("button", {
			id: `contracts-workspace-tab-${r.id}`,
			type: "button",
			role: "tab",
			"aria-selected": e === r.id,
			"aria-controls": `contracts-workspace-panel-${r.id}`,
			className: e === r.id ? "is-active" : "",
			tabIndex: e === r.id ? 0 : -1,
			onClick: () => t(r.id),
			onKeyDown: (e) => n(e, i),
			children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: r.label }), /* @__PURE__ */ (0, x.jsx)("small", { children: r.description })]
		}, r.id))
	});
}
function Vr({ id: e, activeTab: t, children: n }) {
	let r = t === e;
	return /* @__PURE__ */ (0, x.jsx)("div", {
		id: `contracts-workspace-panel-${e}`,
		className: "contractsWorkspaceTabPanel",
		role: "tabpanel",
		"aria-labelledby": `contracts-workspace-tab-${e}`,
		tabIndex: r ? 0 : -1,
		hidden: !r,
		children: n
	});
}
async function J(e, { method: t = "GET", body: n = null, timeoutMs: r = 12e4 } = {}) {
	let i = new AbortController(), a = setTimeout(() => i.abort(), r);
	try {
		let r = await fetch(e, {
			method: t,
			credentials: "same-origin",
			headers: n ? { "Content-Type": "application/json" } : void 0,
			body: n ? JSON.stringify(n) : void 0,
			signal: i.signal
		}), a = await r.json().catch(() => ({}));
		if (!r.ok) {
			let e = Error(a.message || a.error || `HTTP ${r.status}`);
			throw e.code = a.code || (/^[a-z0-9_]+$/u.test(String(a.error || "")) ? a.error : null), e.status = r.status, e;
		}
		return a;
	} finally {
		clearTimeout(a);
	}
}
async function Hr(e) {
	let t = new Uint8Array(await e.arrayBuffer()), n = "", r = 32768;
	for (let e = 0; e < t.length; e += r) n += String.fromCharCode(...t.subarray(e, e + r));
	return btoa(n);
}
function Ur(e) {
	return {
		action: "reject",
		reason: "",
		gatesReviewed: !1,
		milestoneKey: e.metadata?.milestoneKey || "",
		approvedBy: "",
		calendarSemantics: "",
		conflictReason: ""
	};
}
function Wr(e) {
	return e.fixedDate ? `מועד קבוע: ${e.fixedDate}` : e.offset ? `${e.offset.value} ${kr(e.offset.unit)} ${Ar(e.offset.direction)}` : e.metadata?.extensionAmount ? `הארכה: ${e.metadata.extensionAmount} ${kr(e.metadata.extensionUnit)}` : "ללא ערך זמן סופי";
}
function Gr(e) {
	return [e.pdfPage ? `עמוד ${e.pdfPage}` : null, e.clause ? `סעיף ${e.clause}` : null].filter(Boolean).join(" · ") || "מיקום מקור לא צוין";
}
function Kr(e) {
	return {
		mappingRequirement: "required",
		conditionStatus: e.type === "relative_condition" ? "pending" : "not_applicable",
		triggerEvidenceReviewed: e.type !== "relative_condition",
		preferMilestone: e.storageDisposition === "candidate_for_schedule_contract_milestones",
		activityTerms: [e.action, e.role].filter(Boolean).join("\n"),
		action: "confirm",
		selectedActivityKey: "",
		reason: "",
		conflictResolved: !1,
		supersedesEventId: "",
		reviewRequestId: crypto.randomUUID()
	};
}
function qr(e, t = null) {
	return {
		decisions: Object.fromEntries((e.candidates || []).map((e) => [e.candidateKey, {
			...Ur(e),
			...t?.decisions?.[e.candidateKey] || {}
		}])),
		reviewReason: t?.reviewReason || "",
		batchId: t?.batchId || `contracts-review-${crypto.randomUUID()}`,
		reviewedAt: t?.reviewedAt || (/* @__PURE__ */ new Date()).toISOString(),
		mappingDraft: t?.mappingDraft || null
	};
}
function Jr({ decisions: e, reviewReason: t, batchId: n, reviewedAt: r, mappingDraft: i }) {
	return {
		decisions: e,
		reviewReason: t,
		batchId: n,
		reviewedAt: r,
		mappingDraft: i
	};
}
function Yr(e) {
	return JSON.stringify(e);
}
function Xr(e) {
	let t = Number(e?.revision ?? 0);
	return Number.isSafeInteger(t) && t >= 0 ? t : 0;
}
function Zr(e, t, n) {
	return {
		documentVersionId: e.document.documentVersionId,
		candidateKey: t.candidateKey,
		milestoneKey: t.metadata?.milestoneKey || null,
		label: t.action || t.role,
		mappingRequirement: n.mappingRequirement,
		conditionStatus: n.conditionStatus,
		triggerEvidenceReviewed: n.triggerEvidenceReviewed,
		preferMilestone: n.preferMilestone,
		preferredTaskUid: null,
		preferredActivityKey: null,
		preferredOutlineLevel: null,
		activityTerms: n.activityTerms.split(/[\n,]/u).map((e) => e.trim()).filter(Boolean),
		sourceEvidence: (t.sourceEvidence || []).map((e, n) => ({
			evidenceId: `${t.candidateKey}:source:${n + 1}`,
			sourceText: e.sourceText,
			pdfPage: e.pdfPage ?? null,
			clause: e.clause ?? null
		}))
	};
}
function Qr({ extraction: e, sourceProjectId: t, status: n, statusError: r, savedState: i = null, savedStateKey: a = "", onDraftStateChange: o = null }) {
	let [s, c] = (0, b.useState)(""), [l, u] = (0, b.useState)(null), [d, f] = (0, b.useState)(null), [p, m] = (0, b.useState)([]), [h, g] = (0, b.useState)(""), [_, v] = (0, b.useState)(""), [y, S] = (0, b.useState)(""), [C, w] = (0, b.useState)(null), T = (0, b.useRef)(null), E = (e.candidates || []).find((e) => e.candidateKey === s) || null, D = p.filter((e) => e.selectedCanonicalKey);
	(0, b.useEffect)(() => {
		let t = (e.candidates || []).find((e) => e.candidateKey === i?.candidateKey) || null, n = t && i?.draft ? {
			...Kr(t),
			...i.draft
		} : null;
		c(t?.candidateKey || ""), u(n), f(null), m([]), g(""), S(""), w(null);
	}, [
		e.document?.documentVersionId,
		t,
		a
	]);
	function O(e) {
		u((t) => {
			let n = {
				...t,
				...e
			};
			return o?.({
				candidateKey: s,
				draft: n
			}), n;
		}), w(null);
	}
	function ee(e) {
		O(e), f(null);
	}
	function k() {
		setTimeout(() => T.current?.scrollIntoView({
			behavior: "smooth",
			block: "center"
		}), 0);
	}
	async function A(n) {
		g("");
		try {
			m((await J(`/api/contracts/activity-mapping/history?${new URLSearchParams({
				sourceProjectId: t,
				documentVersionId: e.document.documentVersionId,
				candidateKey: n.candidateKey,
				limit: "100"
			})}`)).events || []);
		} catch (e) {
			m([]), g(q(e));
		}
	}
	async function j(n) {
		let r = Kr(n);
		c(n.candidateKey), u(r), o?.({
			candidateKey: n.candidateKey,
			draft: r
		}), f(null), m([]), S(""), w(null), v("candidates"), A(n);
		try {
			let i = (await J("/api/contracts/activity-mapping/candidates", {
				method: "POST",
				body: {
					sourceProjectId: t,
					obligation: Zr(e, n, r)
				}
			})).candidateBundle, a = i?.candidates?.[0]?.activityKey || "";
			f(i), u((e) => ({
				...e,
				action: a ? "confirm" : "unmapped",
				selectedActivityKey: a
			})), o?.({
				candidateKey: n.candidateKey,
				draft: {
					...r,
					action: a ? "confirm" : "unmapped",
					selectedActivityKey: a
				}
			}), k();
		} catch (e) {
			S(q(e));
		} finally {
			v("");
		}
	}
	async function M() {
		if (!(!E || !l)) {
			v("candidates"), S(""), w(null);
			try {
				let n = (await J("/api/contracts/activity-mapping/candidates", {
					method: "POST",
					body: {
						sourceProjectId: t,
						obligation: Zr(e, E, l)
					}
				})).candidateBundle, r = n.candidates.some((e) => e.activityKey === l.selectedActivityKey) ? l.selectedActivityKey : n.candidates[0]?.activityKey || "";
				f(n), u((e) => ({
					...e,
					selectedActivityKey: r,
					action: r ? e.action : "unmapped"
				})), o?.({
					candidateKey: s,
					draft: {
						...l,
						selectedActivityKey: r,
						action: r ? l.action : "unmapped"
					}
				}), k();
			} catch (e) {
				S(q(e));
			} finally {
				v("");
			}
		}
	}
	let N = !!d?.blockers?.includes("trigger_evidence_unreviewed");
	function P(e) {
		O({
			action: e,
			selectedActivityKey: ["confirm", "correct"].includes(e) && (l.selectedActivityKey || d?.candidates?.[0]?.activityKey) || "",
			supersedesEventId: e === "correct" ? l.supersedesEventId : ""
		});
	}
	function F() {
		return !d || !l ? "יש לטעון חלופות עדכניות לפני שמירת החלטה." : l.reason.trim().length < 10 ? "נדרש נימוק החלטת מיפוי של לפחות 10 תווים." : ["confirm", "correct"].includes(l.action) && !l.selectedActivityKey ? "יש לבחור פעילות מדויקת." : l.action === "correct" && !l.supersedesEventId ? "יש לבחור אירוע קודם שהתיקון מחליף." : d.conflict && !l.conflictResolved && ["confirm", "correct"].includes(l.action) ? "יש לפתור את הסתירה במפורש." : l.action === "reject" && d.candidates.length === 0 ? "כאשר אין חלופות יש לבחור ללא מיפוי, ולא דחייה." : "";
	}
	async function I() {
		let n = F();
		if (n) return S(n);
		v("review"), S(""), w(null);
		try {
			w(await J("/api/contracts/activity-mapping/review", {
				method: "POST",
				body: {
					sourceProjectId: t,
					obligation: Zr(e, E, l),
					action: l.action,
					selectedActivityKey: ["confirm", "correct"].includes(l.action) ? l.selectedActivityKey : null,
					reason: l.reason.trim(),
					reviewRequestId: l.reviewRequestId,
					conflictResolved: l.conflictResolved,
					supersedesEventId: l.action === "correct" ? l.supersedesEventId : null
				}
			})), u((e) => {
				let t = {
					...e,
					reviewRequestId: crypto.randomUUID()
				};
				return o?.({
					candidateKey: s,
					draft: t
				}), t;
			}), await A(E);
		} catch (e) {
			S(q(e));
		} finally {
			v("");
		}
	}
	return /* @__PURE__ */ (0, x.jsxs)("section", {
		className: "contractsPanel contractsMappingPanel",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsSectionHeader",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h2", { children: "4. סקירת קישור לפעילות בלוח" }), /* @__PURE__ */ (0, x.jsx)("p", { children: "המערכת מציגה עד חמש חלופות עדכניות. רק סוקר אנושי יכול לאשר, לדחות, לתקן או להשאיר ללא מיפוי." })] }), /* @__PURE__ */ (0, x.jsx)("span", {
					className: n?.reviewApplyApproved ? "contractsPlanReady" : "contractsPlanBlocked",
					children: n?.reviewApplyApproved ? "כתיבת ביקורת מאושרת" : "כתיבה מושבתת"
				})]
			}),
			(r || !n?.reviewApplyApproved) && /* @__PURE__ */ (0, x.jsx)("p", {
				className: "contractsActivationNotice",
				children: r ? "לא ניתן לטעון את מצב שמירת החלטות המיפוי." : "שער שלב 3F סגור בצד השרת. אפשר לבדוק חלופות והיסטוריה, אך אי אפשר לשמור החלטה."
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsMappingCandidates",
				"aria-label": "עובדות חוזיות לקישור",
				children: (e.candidates || []).map((e) => /* @__PURE__ */ (0, x.jsxs)("button", {
					type: "button",
					className: s === e.candidateKey ? "is-selected" : "",
					onClick: () => j(e),
					disabled: !!_,
					children: [
						/* @__PURE__ */ (0, x.jsx)("span", { children: _r(e.role) }),
						/* @__PURE__ */ (0, x.jsx)("strong", { children: vr(e) }),
						/* @__PURE__ */ (0, x.jsx)("small", { children: s === e.candidateKey && _ === "candidates" ? "טוען חלופות…" : "בדוק התאמה ללוח" })
					]
				}, e.candidateKey))
			}),
			E && l && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsMappingWorkspace",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsFieldGrid",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("label", { children: ["האם נדרש קישור לפעילות", /* @__PURE__ */ (0, x.jsxs)("select", {
								value: l.mappingRequirement,
								onChange: (e) => ee({ mappingRequirement: e.target.value }),
								children: [/* @__PURE__ */ (0, x.jsx)("option", {
									value: "required",
									children: "נדרש"
								}), /* @__PURE__ */ (0, x.jsx)("option", {
									value: "not_required",
									children: "לא נדרש"
								})]
							})] }),
							/* @__PURE__ */ (0, x.jsxs)("label", { children: ["מצב תנאי חוזי", /* @__PURE__ */ (0, x.jsxs)("select", {
								value: l.conditionStatus,
								onChange: (e) => ee({ conditionStatus: e.target.value }),
								children: [
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "not_applicable",
										children: "לא חל"
									}),
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "pending",
										children: "אירוע מפעיל ממתין לאימות"
									}),
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "resolved",
										children: "נפתר ונבדק"
									})
								]
							})] }),
							/* @__PURE__ */ (0, x.jsxs)("label", {
								className: "contractsCheck",
								children: [
									/* @__PURE__ */ (0, x.jsx)("input", {
										type: "checkbox",
										checked: l.triggerEvidenceReviewed,
										onChange: (e) => ee({ triggerEvidenceReviewed: e.target.checked })
									}),
									"ראיות האירוע המפעיל נבדקו",
									!l.triggerEvidenceReviewed && l.conditionStatus === "pending" && /* @__PURE__ */ (0, x.jsx)("small", { children: "כל עוד תיבה זו אינה מסומנת, המערכת עוצרת לפני חיפוש חלופות ומציגה “טרם בוצע חיפוש”." })
								]
							}),
							/* @__PURE__ */ (0, x.jsxs)("label", {
								className: "contractsCheck",
								children: [/* @__PURE__ */ (0, x.jsx)("input", {
									type: "checkbox",
									checked: l.preferMilestone,
									onChange: (e) => ee({ preferMilestone: e.target.checked })
								}), "העדף אבן דרך"]
							})
						]
					}),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: [
						"מונחי מקור להתאמה ללוח, שורה לכל מונח",
						/* @__PURE__ */ (0, x.jsx)("textarea", {
							rows: "3",
							value: l.activityTerms,
							onChange: (e) => ee({ activityTerms: e.target.value })
						}),
						/* @__PURE__ */ (0, x.jsx)("small", {
							className: "contractsFieldHint",
							children: "המונחים נשמרים בשפת המקור כדי לא לפגוע בדיוק ההתאמה."
						})
					] }),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						className: "contractsPrimary",
						disabled: !!_,
						onClick: M,
						children: _ === "candidates" ? "טוען מהמקורות המאושרים…" : "רענן חלופות מהלוח הנוכחי"
					}),
					d && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
						/* @__PURE__ */ (0, x.jsx)("div", {
							ref: T,
							className: `contractsMappingOutcome ${N ? "is-blocked" : d.candidates.length ? "is-found" : "is-empty"}`,
							role: "status",
							tabIndex: "-1",
							children: N ? "החיפוש טרם בוצע: יש לסמן שראיות האירוע המפעיל נבדקו, ואז ללחוץ שוב על רענון החלופות." : d.candidates.length ? `החיפוש הושלם ונמצאו ${d.candidates.length} חלופות פעילות לבדיקה.` : "החיפוש הושלם, אך לא נמצאה פעילות מתאימה בלוח הנוכחי. ניתן לתעד החלטה ללא מיפוי."
						}),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "contractsMappingSummary",
							children: [
								/* @__PURE__ */ (0, x.jsxs)("span", { children: ["מצב ", /* @__PURE__ */ (0, x.jsx)("strong", { children: Er(d.decisionState) })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: ["גרסת לוח ", /* @__PURE__ */ (0, x.jsx)("strong", {
									dir: "ltr",
									children: d.scheduleVersion.fileId
								})] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: ["חלופות ", /* @__PURE__ */ (0, x.jsx)("strong", { children: N ? "טרם בוצע חיפוש" : d.candidates.length })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: ["סתירת גרסה ", /* @__PURE__ */ (0, x.jsx)("strong", { children: d.scheduleVersion.versionConflict ? "כן" : "לא" })] })
							]
						}),
						(d.blockers || []).length > 0 && /* @__PURE__ */ (0, x.jsx)("div", {
							className: "contractsGateList",
							"aria-label": "חסמי מיפוי",
							children: d.blockers.map((e) => /* @__PURE__ */ (0, x.jsx)("span", { children: br(e) }, e))
						}),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "contractsMappingEvidence",
							children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: "ראיה חוזית מדויקת — הציטוט נשמר בשפת המקור" }), (d.obligation.sourceEvidence || []).map((e) => /* @__PURE__ */ (0, x.jsxs)("blockquote", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: Gr(e) }), /* @__PURE__ */ (0, x.jsx)("p", { children: e.sourceText })] }, e.evidenceId))]
						}),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "contractsAlternativeList",
							"aria-label": "חלופות פעילות",
							children: [d.candidates.map((e) => /* @__PURE__ */ (0, x.jsxs)("label", {
								className: l.selectedActivityKey === e.activityKey ? "is-selected" : "",
								children: [
									/* @__PURE__ */ (0, x.jsx)("input", {
										type: "radio",
										name: "mapping-activity",
										value: e.activityKey,
										checked: l.selectedActivityKey === e.activityKey,
										onChange: () => O({ selectedActivityKey: e.activityKey })
									}),
									/* @__PURE__ */ (0, x.jsxs)("span", {
										className: "contractsAlternativeRank",
										children: ["#", e.rank]
									}),
									/* @__PURE__ */ (0, x.jsxs)("span", { children: [
										/* @__PURE__ */ (0, x.jsxs)("strong", { children: [
											/* @__PURE__ */ (0, x.jsx)("span", {
												className: "contractsSourceLabel",
												children: "שם הפעילות המקורי בלוח:"
											}),
											" ",
											e.taskName
										] }),
										/* @__PURE__ */ (0, x.jsxs)("small", { children: [
											e.plannedStart || "—",
											"–",
											e.plannedFinish || "—",
											" · מזהה משימה ",
											e.taskUid,
											" · רמה ",
											e.outlineLevel
										] }),
										/* @__PURE__ */ (0, x.jsx)("small", {
											dir: "ltr",
											children: e.activityKey
										})
									] }),
									/* @__PURE__ */ (0, x.jsxs)("b", { children: [Math.round(e.confidence * 100), "%"] }),
									/* @__PURE__ */ (0, x.jsxs)("details", { children: [
										/* @__PURE__ */ (0, x.jsx)("summary", { children: "ראיות וחסמים" }),
										(e.evidence || []).map((t, n) => /* @__PURE__ */ (0, x.jsxs)("p", { children: [
											/* @__PURE__ */ (0, x.jsxs)("strong", { children: [Or(t.kind), ":"] }),
											" ",
											/* @__PURE__ */ (0, x.jsx)("span", {
												dir: "auto",
												children: t.detail
											})
										] }, `${e.activityKey}-${n}`)),
										(e.blockers || []).map((e) => /* @__PURE__ */ (0, x.jsx)("p", {
											className: "is-blocker",
											children: br(e)
										}, e))
									] })
								]
							}, e.activityKey)), d.candidates.length === 0 && /* @__PURE__ */ (0, x.jsx)("p", {
								className: "contractsMappingEmpty",
								children: "לא נמצאו חלופות פעילות. ניתן לתעד החלטה \"ללא מיפוי\" בלבד."
							})]
						}),
						d.conflict && /* @__PURE__ */ (0, x.jsxs)("div", {
							className: "contractsConflictBox",
							children: [
								/* @__PURE__ */ (0, x.jsxs)("strong", { children: ["נמצאה סתירה: ", br(d.conflict.type)] }),
								/* @__PURE__ */ (0, x.jsx)("p", { children: "אישור אינו אומר שהסעיף תקין; הוא רק בוחר במפורש את הפעילות המתאימה מתוך החלופות הנוכחיות." }),
								/* @__PURE__ */ (0, x.jsxs)("label", {
									className: "contractsCheck",
									children: [/* @__PURE__ */ (0, x.jsx)("input", {
										type: "checkbox",
										checked: l.conflictResolved,
										onChange: (e) => O({ conflictResolved: e.target.checked })
									}), "בדקתי את האירוע המפעיל, הלוח, קישור הפרויקט והסתירה ובחרתי חלופה במפורש"]
								})
							]
						}),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "contractsDecisionRow contractsMappingActions",
							role: "group",
							"aria-label": "החלטת מיפוי",
							children: [
								d.candidates.length > 0 && /* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									className: l.action === "confirm" ? "is-selected" : "",
									onClick: () => P("confirm"),
									children: "אשר מיפוי"
								}),
								d.candidates.length > 0 && /* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									className: l.action === "reject" ? "is-selected danger" : "",
									onClick: () => P("reject"),
									children: "דחה חלופות"
								}),
								/* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									className: l.action === "unmapped" ? "is-selected danger" : "",
									onClick: () => P("unmapped"),
									children: "השאר ללא מיפוי"
								}),
								D.length > 0 && /* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									className: l.action === "correct" ? "is-selected" : "",
									onClick: () => P("correct"),
									children: "תקן החלטה קודמת"
								})
							]
						}),
						l.action === "correct" && /* @__PURE__ */ (0, x.jsxs)("label", { children: ["אירוע קודם שהתיקון מחליף", /* @__PURE__ */ (0, x.jsxs)("select", {
							value: l.supersedesEventId,
							onChange: (e) => O({ supersedesEventId: e.target.value }),
							children: [/* @__PURE__ */ (0, x.jsx)("option", {
								value: "",
								children: "בחר אירוע בלתי־ניתן לשינוי"
							}), D.map((e) => /* @__PURE__ */ (0, x.jsxs)("option", {
								value: e.eventId,
								children: [
									Tr(e.action),
									" · ",
									Fr(e.reviewedAt),
									" · ",
									e.selectedActivityKey || e.selectedCanonicalKey
								]
							}, e.eventId))]
						})] }),
						/* @__PURE__ */ (0, x.jsxs)("label", { children: ["נימוק החלטת מיפוי", /* @__PURE__ */ (0, x.jsx)("textarea", {
							rows: "3",
							value: l.reason,
							onChange: (e) => O({ reason: e.target.value })
						})] }),
						/* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							className: "contractsCommit",
							disabled: !!_ || !n?.reviewApplyApproved,
							onClick: I,
							children: _ === "review" ? "שומר אירוע ביקורת אטומי…" : `שמור ${Tr(l.action)}`
						})
					] }),
					y && /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsMessage is-error",
						role: "alert",
						children: y
					}),
					C && /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsMessage is-success",
						children: "החלטת המיפוי נרשמה כאירוע ביקורת בלתי־ניתן לשינוי."
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsHistory",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "contractsSectionHeader",
								children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h3", { children: "היסטוריית החלטות" }), /* @__PURE__ */ (0, x.jsx)("p", { children: "תיקון מוסיף אירוע חדש ומפנה לאירוע הקודם; הוא אינו מוחק היסטוריה." })] }), /* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									onClick: () => A(E),
									disabled: !!_,
									children: "רענן היסטוריה"
								})]
							}),
							h && /* @__PURE__ */ (0, x.jsx)("p", {
								className: "contractsActivationNotice",
								children: h
							}),
							!h && p.length === 0 && /* @__PURE__ */ (0, x.jsx)("p", {
								className: "contractsMappingEmpty",
								children: "אין עדיין החלטות שמורות לעובדה זו."
							}),
							p.map((e) => /* @__PURE__ */ (0, x.jsxs)("article", { children: [
								/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: Tr(e.action) }), /* @__PURE__ */ (0, x.jsx)("time", {
									dateTime: e.reviewedAt,
									children: Fr(e.reviewedAt)
								})] }),
								/* @__PURE__ */ (0, x.jsx)("p", { children: e.reason }),
								/* @__PURE__ */ (0, x.jsxs)("small", { children: ["סוקר: ", /* @__PURE__ */ (0, x.jsx)("span", {
									dir: "ltr",
									children: e.reviewerId
								})] }),
								e.selectedActivityKey && /* @__PURE__ */ (0, x.jsxs)("small", { children: ["פעילות: ", /* @__PURE__ */ (0, x.jsx)("span", {
									dir: "ltr",
									children: e.selectedActivityKey
								})] }),
								e.supersedesEventId && /* @__PURE__ */ (0, x.jsxs)("small", { children: ["מחליף אירוע: ", /* @__PURE__ */ (0, x.jsx)("span", {
									dir: "ltr",
									children: e.supersedesEventId
								})] })
							] }, e.eventId))
						]
					})
				]
			})
		]
	});
}
function $r({ extraction: e, decisions: t, reviewReason: n, batchId: r, reviewedAt: i, sourceProjectId: a, scheduleProjectId: o }) {
	return {
		extraction: e,
		reviewBatch: {
			batchId: r,
			reviewedAt: i,
			reason: n.trim(),
			documentAuthority: "authoritative",
			extractorVersion: e.extractorVersion || "contracts-agent.phase1.v1",
			decisions: e.candidates.map((e) => {
				let n = t[e.candidateKey] || Ur(e), r = n.action === "approve";
				return {
					candidateKey: e.candidateKey,
					action: n.action,
					confidence: +!!r,
					resolvedGates: r && n.gatesReviewed ? [...e.gates || []] : [],
					reason: n.reason.trim(),
					...n.milestoneKey.trim() ? { milestoneKey: n.milestoneKey.trim() } : {},
					...n.approvedBy.trim() ? { approvedBy: n.approvedBy.trim() } : {},
					...n.calendarSemantics ? { calendarSemantics: n.calendarSemantics } : {},
					...r && e.conflictGroupId ? { conflictResolution: {
						selectedCandidateKey: e.candidateKey,
						reason: n.conflictReason.trim()
					} } : {}
				};
			})
		},
		projectMapping: {
			sourceProjectId: a.trim(),
			scheduleProjectId: o.trim()
		}
	};
}
function ei({ candidate: e, decision: t, onChange: n }) {
	let r = t.action === "approve", i = wr(e.storageDisposition), a = e.storageDisposition === "candidate_for_schedule_contract_extensions", o = e.offset?.unit === "day";
	return /* @__PURE__ */ (0, x.jsxs)("article", {
		className: `contractsCandidate ${r ? "is-approved" : "is-rejected"}`,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "contractsCandidateRole",
					children: _r(e.role)
				}),
				/* @__PURE__ */ (0, x.jsx)("h3", { children: vr(e) }),
				/* @__PURE__ */ (0, x.jsx)("p", { children: Wr(e) })
			] }), /* @__PURE__ */ (0, x.jsx)("span", {
				className: "contractsTarget",
				children: i
			})] }),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsEvidenceList",
				children: (e.sourceEvidence || []).map((t, n) => /* @__PURE__ */ (0, x.jsxs)("blockquote", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: Gr(t) }), /* @__PURE__ */ (0, x.jsx)("p", { children: t.sourceText })] }, `${e.candidateKey}-evidence-${n}`))
			}),
			(e.gates || []).length > 0 && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsGateList",
				"aria-label": "חסמי קידום",
				children: (e.gates || []).map((e) => /* @__PURE__ */ (0, x.jsx)("span", { children: yr(e) }, e))
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsDecisionRow",
				role: "group",
				"aria-label": "החלטת סוקר",
				children: [/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					className: r ? "is-selected" : "",
					onClick: () => n({ action: "approve" }),
					children: "אשר לקידום"
				}), /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					className: r ? "" : "is-selected danger",
					onClick: () => n({ action: "reject" }),
					children: "דחה"
				})]
			}),
			r && /* @__PURE__ */ (0, x.jsxs)("label", {
				className: "contractsCheck",
				children: [/* @__PURE__ */ (0, x.jsx)("input", {
					type: "checkbox",
					checked: t.gatesReviewed,
					onChange: (e) => n({ gatesReviewed: e.target.checked })
				}), "בדקתי את הראיות ופתרתי במפורש את כל החסמים המוצגים"]
			}),
			r && e.storageDisposition === "candidate_for_schedule_contract_milestones" && /* @__PURE__ */ (0, x.jsxs)("label", { children: ["מפתח אבן דרך", /* @__PURE__ */ (0, x.jsx)("input", {
				value: t.milestoneKey,
				onChange: (e) => n({ milestoneKey: e.target.value }),
				placeholder: e.candidateKey
			})] }),
			r && a && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsFieldGrid",
				children: [/* @__PURE__ */ (0, x.jsxs)("label", { children: ["מפתח אבן הדרך שמקבלת את ההארכה", /* @__PURE__ */ (0, x.jsx)("input", {
					value: t.milestoneKey,
					onChange: (e) => n({ milestoneKey: e.target.value })
				})] }), /* @__PURE__ */ (0, x.jsxs)("label", { children: ["מאשר ההארכה", /* @__PURE__ */ (0, x.jsx)("input", {
					value: t.approvedBy,
					onChange: (e) => n({ approvedBy: e.target.value })
				})] })]
			}),
			r && o && /* @__PURE__ */ (0, x.jsxs)("label", { children: ["משמעות \"יום\" שאושרה", /* @__PURE__ */ (0, x.jsxs)("select", {
				value: t.calendarSemantics,
				onChange: (e) => n({ calendarSemantics: e.target.value }),
				children: [/* @__PURE__ */ (0, x.jsx)("option", {
					value: "",
					children: "לא נבחר"
				}), /* @__PURE__ */ (0, x.jsx)("option", {
					value: "calendar_days",
					children: "ימים קלנדריים"
				})]
			})] }),
			r && e.conflictGroupId && /* @__PURE__ */ (0, x.jsxs)("label", { children: ["נימוק לבחירת מועמד זה מתוך הסתירה", /* @__PURE__ */ (0, x.jsx)("textarea", {
				value: t.conflictReason,
				onChange: (e) => n({ conflictReason: e.target.value }),
				rows: "2"
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("label", { children: ["נימוק החלטה", /* @__PURE__ */ (0, x.jsx)("textarea", {
				value: t.reason,
				onChange: (e) => n({ reason: e.target.value }),
				rows: "2"
			})] })
		]
	});
}
function ti({ preview: e, classicDocumentVersionId: t = "" }) {
	let [n, r] = (0, b.useState)(""), [i, a] = (0, b.useState)("operative"), [o, s] = (0, b.useState)("all"), [c, l] = (0, b.useState)("all"), [u, d] = (0, b.useState)(!1), f = (0, b.useMemo)(() => Wn(e), [e]), p = f.clauses || [], m = (0, b.useMemo)(() => [...new Set(p.map((e) => e.clauseType))].sort(), [p]), h = (0, b.useMemo)(() => [...new Set(p.flatMap((e) => e.hashtags || []))].sort(), [p]), g = (0, b.useMemo)(() => new Map(p.map((e) => [e.clauseKey, e])), [p]), _ = n.trim().toLocaleLowerCase("he"), v = (0, b.useMemo)(() => p.filter((e) => i !== "all" && e.structuralRole !== i || o !== "all" && e.clauseType !== o || c !== "all" && !(e.hashtags || []).includes(c) || u && !(e.crossReferences || []).length ? !1 : _ ? [
		e.clauseKey,
		e.parentClauseKey,
		e.clauseTitle,
		e.summaryHe,
		e.rawText,
		e.displayLabelHe,
		e.structuralRoleLabelHe,
		...e.hashtags || [],
		...e.tagLabelsHe || []
	].filter(Boolean).join(" ").toLocaleLowerCase("he").includes(_) : !0), [
		p,
		_,
		u,
		i,
		c,
		o
	]), y = (0, b.useMemo)(() => {
		let e = [], t = /* @__PURE__ */ new Set();
		for (let n of v) {
			let r = g.get(n.parentClauseKey), i = n.structuralRole === "heading" ? n : r?.structuralRole === "heading" ? r : null;
			i && !t.has(i.clauseKey) && (e.push({
				kind: "heading",
				clause: i
			}), t.add(i.clauseKey)), n.structuralRole !== "heading" && e.push({
				kind: "record",
				clause: n
			});
		}
		return e;
	}, [g, v]), S = t ? t === f.document.documentVersionId ? "same-document" : "different-document" : "classic-missing";
	return /* @__PURE__ */ (0, x.jsxs)("section", {
		className: "contractsPanel contractsClausePreviewPanel",
		"aria-labelledby": "contracts-clause-preview-title",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsSectionHeader",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
					/* @__PURE__ */ (0, x.jsxs)("p", {
						className: "contractsEyebrow",
						children: ["סוכן החוזים · ", f.persisted ? "חילוץ שמור R3.2" : "תצוגת אימות R3.1"]
					}),
					/* @__PURE__ */ (0, x.jsx)("h2", {
						id: "contracts-clause-preview-title",
						children: "2. תוכן החוזה שחולץ"
					}),
					/* @__PURE__ */ (0, x.jsxs)("p", { children: [
						f.document.filename,
						" · ",
						f.document.pageCount,
						" עמודים · ",
						p.length,
						" רשומות מסמך · ",
						f.coverage.operativeCount,
						" הוראות חוזיות"
					] })
				] }), /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "contractsWorkspaceSaveState",
					children: [/* @__PURE__ */ (0, x.jsx)("span", {
						className: "contractsPlanReady",
						children: "כיסוי מקור מלא"
					}), /* @__PURE__ */ (0, x.jsx)("span", {
						className: "contractsDryBadge",
						children: f.persisted ? "נשמר ב־KAPAIM · פתיחה ללא חילוץ חוזר" : "תצוגה מקומית · לא נשמר"
					})]
				})]
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: `contractsComparisonNotice is-${S}`,
				role: "status",
				children: S === "same-document" ? "תוצאת החילוץ הקלאסי שייכת לאותה גרסת PDF — אפשר להשוות בין שתי התוצאות במסך זה." : S === "different-document" ? "תוצאת החילוץ הקלאסי הפתוחה שייכת לגרסת PDF אחרת. יש להריץ אותה מחדש על הקובץ הנבחר לפני ההשוואה." : "כדי להשוות, אפשר להריץ גם את החילוץ הקלאסי באמצעות הכפתור שבאזור העלאת הקובץ."
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsClauseMetrics",
				"aria-label": "מדדי שלמות החילוץ",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "שורות מקור" }), /* @__PURE__ */ (0, x.jsxs)("strong", { children: [
						f.coverage.accountedSourceLineCount,
						"/",
						f.coverage.sourceLineCount
					] })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "יחידות ממוספרות" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: f.coverage.numberedSourceCount })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "הוראות חוזיות" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: f.coverage.operativeCount })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "כותרות מבניות" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: f.coverage.headingCount })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "הגדרות חוזיות" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: f.coverage.definitionCount })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "רשומות הקשר" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: f.coverage.contextCount })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "הפניות שזוהו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: f.quality.referenceCount })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "שגיאות כיסוי" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: f.coverage.errorCount })] })
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsClauseFilters",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["חיפוש בכל הסעיפים", /* @__PURE__ */ (0, x.jsx)("input", {
						type: "search",
						value: n,
						onChange: (e) => r(e.target.value),
						placeholder: "מספר סעיף, מילה, תקציר או תגית"
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["תצוגה", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: i,
						onChange: (e) => a(e.target.value),
						children: [
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "operative",
								children: "הוראות חוזיות בלבד"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "all",
								children: "כל רשומות המסמך"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "heading",
								children: "כותרות ומבנה"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "definition",
								children: "הגדרות חוזיות"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "context",
								children: "הקשר מסמך"
							})
						]
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["סוג רשומה", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: o,
						onChange: (e) => s(e.target.value),
						children: [/* @__PURE__ */ (0, x.jsx)("option", {
							value: "all",
							children: "כל הסוגים"
						}), m.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
							value: e,
							children: Rn(e)
						}, e))]
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["תגית", /* @__PURE__ */ (0, x.jsxs)("select", {
						value: c,
						onChange: (e) => l(e.target.value),
						children: [/* @__PURE__ */ (0, x.jsx)("option", {
							value: "all",
							children: "כל התגיות"
						}), h.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
							value: e,
							children: Bn(e)
						}, e))]
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", {
						className: "contractsCheck contractsClauseReferenceFilter",
						children: [/* @__PURE__ */ (0, x.jsx)("input", {
							type: "checkbox",
							checked: u,
							onChange: (e) => d(e.target.checked)
						}), "רק סעיפים עם הפניות"]
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsClauseResultBar",
				children: [
					/* @__PURE__ */ (0, x.jsx)("strong", { children: v.length }),
					" מתוך ",
					p.length,
					" רשומות מוצגות",
					(n || i !== "operative" || o !== "all" || c !== "all" || u) && /* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: () => {
							r(""), a("operative"), s("all"), l("all"), d(!1);
						},
						children: "נקה סינון"
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsClauseList",
				children: y.map((e) => e.kind === "heading" ? /* @__PURE__ */ (0, x.jsxs)("section", {
					className: "contractsClauseHeading",
					"aria-label": e.clause.displayLabelHe,
					children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("bdi", {
						dir: "ltr",
						children: e.clause.clauseKey.replace(/\.heading$/u, "")
					}), /* @__PURE__ */ (0, x.jsxs)("span", {
						className: "contractsClauseHeadingText",
						children: [/* @__PURE__ */ (0, x.jsx)("h3", { children: e.clause.clauseTitle || e.clause.displayLabelHe }), e.clause.structuralLeadHe && /* @__PURE__ */ (0, x.jsxs)("p", { children: ["פתיח הסעיף: ", e.clause.structuralLeadHe] })]
					})] }), /* @__PURE__ */ (0, x.jsxs)("span", { children: [e.clause.childCount, " רשומות תחת כותרת זו"] })]
				}, `heading-${e.clause.clauseKey}`) : /* @__PURE__ */ (0, x.jsxs)("details", {
					className: `contractsClauseCard is-${e.clause.structuralRole}`,
					children: [/* @__PURE__ */ (0, x.jsxs)("summary", { children: [
						/* @__PURE__ */ (0, x.jsxs)("span", {
							className: "contractsClauseIdentity",
							children: [/* @__PURE__ */ (0, x.jsx)("bdi", {
								dir: "ltr",
								children: e.clause.clauseKey
							}), /* @__PURE__ */ (0, x.jsxs)("small", { children: [
								e.clause.structuralRoleLabelHe,
								" · ",
								e.clause.pageStart === e.clause.pageEnd ? `עמוד ${e.clause.pageStart}` : `עמודים ${e.clause.pageStart}–${e.clause.pageEnd}`
							] })]
						}),
						/* @__PURE__ */ (0, x.jsx)("span", {
							className: "contractsClauseSummary",
							children: e.clause.summaryHe
						}),
						/* @__PURE__ */ (0, x.jsx)("span", {
							className: "contractsClauseTags",
							children: (e.clause.hashtags || []).map((e) => /* @__PURE__ */ (0, x.jsx)("i", { children: Bn(e) }, e))
						})
					] }), /* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsClauseBody",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "contractsClauseSource",
								children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: "הטקסט המקורי" }), /* @__PURE__ */ (0, x.jsx)("p", { children: e.clause.rawText })]
							}),
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "contractsClauseEnrichment",
								children: [
									/* @__PURE__ */ (0, x.jsx)("strong", { children: "תוצאת סוכן החוזים" }),
									/* @__PURE__ */ (0, x.jsx)("p", { children: e.clause.summaryHe }),
									/* @__PURE__ */ (0, x.jsxs)("small", { children: ["סיווג: ", zn(e.clause.structuralRole)] })
								]
							}),
							(e.clause.crossReferences || []).length > 0 && /* @__PURE__ */ (0, x.jsxs)("div", {
								className: "contractsClauseReferences",
								children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: "הפניות מפורשות שנמצאו" }), /* @__PURE__ */ (0, x.jsx)("ul", { children: e.clause.crossReferences.map((e, t) => /* @__PURE__ */ (0, x.jsxs)("li", { children: [
									"“",
									e.referenceText,
									"” ← ",
									e.targetLabelHe,
									/* @__PURE__ */ (0, x.jsx)("span", {
										className: e.resolution === "resolved" ? "is-resolved" : "is-unresolved",
										children: e.resolution === "resolved" ? "נמצא יעד" : "היעד חסר במסמך"
									})
								] }, `${e.referenceText}-${e.targetClauseKey}-${t}`)) })]
							}),
							/* @__PURE__ */ (0, x.jsxs)("details", {
								className: "contractsClauseTechnical contractsClauseRecordTechnical",
								children: [
									/* @__PURE__ */ (0, x.jsx)("summary", { children: "פרטים טכניים של הרשומה" }),
									/* @__PURE__ */ (0, x.jsxs)("div", {
										className: "contractsClauseSearchContent",
										children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: "תוכן החיפוש בעברית" }), /* @__PURE__ */ (0, x.jsx)("p", { children: e.clause.displayContentHe })]
									}),
									/* @__PURE__ */ (0, x.jsxs)("small", { children: ["סטטוס עיבוד: ", e.clause.processingStatus === "processed" ? "עובד ואומת" : e.clause.processingStatus] }),
									e.clause.parentClauseKey && /* @__PURE__ */ (0, x.jsxs)("small", { children: ["מזהה רשומת אב: ", /* @__PURE__ */ (0, x.jsx)("bdi", {
										dir: "ltr",
										children: e.clause.parentClauseKey
									})] }),
									(e.clause.crossReferences || []).map((e, t) => /* @__PURE__ */ (0, x.jsxs)("small", { children: ["מזהה יעד: ", /* @__PURE__ */ (0, x.jsx)("bdi", {
										dir: "ltr",
										children: e.targetClauseKey
									})] }, `technical-reference-${t}`)),
									/* @__PURE__ */ (0, x.jsxs)("footer", { children: [/* @__PURE__ */ (0, x.jsxs)("code", {
										dir: "ltr",
										children: ["מקור ", e.clause.rawTextSha256]
									}), /* @__PURE__ */ (0, x.jsxs)("code", {
										dir: "ltr",
										children: ["תוכן ", e.clause.contentSha256]
									})] })
								]
							})
						]
					})]
				}, e.clause.clauseKey))
			}),
			/* @__PURE__ */ (0, x.jsxs)("details", {
				className: "contractsClauseTechnical",
				children: [
					/* @__PURE__ */ (0, x.jsx)("summary", { children: "פרטי גרסאות טכניים" }),
					/* @__PURE__ */ (0, x.jsx)("code", {
						dir: "ltr",
						children: f.presentationVersion
					}),
					/* @__PURE__ */ (0, x.jsx)("code", {
						dir: "ltr",
						children: f.generations.parserGenerationId
					}),
					/* @__PURE__ */ (0, x.jsx)("code", {
						dir: "ltr",
						children: f.generations.enrichmentGenerationId
					}),
					/* @__PURE__ */ (0, x.jsx)("code", {
						dir: "ltr",
						children: f.generations.modelVersion
					})
				]
			})
		]
	});
}
function ni(e) {
	let t = Number(e || 0);
	return t >= .97 ? "גבוה מאוד" : t >= .9 ? "גבוה" : "בינוני";
}
var ri = Object.freeze([
	"supports_same_decision",
	"depends_on",
	"condition_of",
	"exception_to",
	"amends",
	"duplicates",
	"conflicts_with"
]);
function ii({ item: e, busy: t = !1, onReview: n }) {
	let [r, i] = (0, b.useState)(""), [a, o] = (0, b.useState)(e.relationshipType), [s, c] = (0, b.useState)(!1), l = e.reviewStatus === "proposed", u = r.trim().length >= 10 && /[\u0590-\u05ff]/u.test(r), d = ["duplicates", "conflicts_with"].includes(a), f = a !== e.relationshipType || !d && s, p = s && !d ? e.targetClauseKey : e.sourceClauseKey, m = s && !d ? e.sourceClauseKey : e.targetClauseKey, h = Array.isArray(e.evidence?.excerpts) ? e.evidence.excerpts : [], g = e.evidence?.signals?.autoReview, _ = String(e.reviewReason || "").startsWith(`[${Tn}:`), v = g?.mode === "model_auto_approval" || _ && e.reviewStatus === "approved";
	function y(t) {
		let i = { reasonHe: r.trim() };
		t === "correct" && (i.correction = {
			relationshipType: a,
			sourceClauseKey: p,
			targetClauseKey: m
		}), n(e, t, i);
	}
	return /* @__PURE__ */ (0, x.jsxs)("article", {
		className: `contractsRelationshipCard is-semantic is-review-${e.reviewStatus}`,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsRelationshipRoute",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [
						/* @__PURE__ */ (0, x.jsxs)("small", { children: ["סעיף מקור · עמודים ", e.sourcePageStart === e.sourcePageEnd ? e.sourcePageStart : `${e.sourcePageStart}–${e.sourcePageEnd}`] }),
						/* @__PURE__ */ (0, x.jsx)("strong", { children: /* @__PURE__ */ (0, x.jsx)("bdi", {
							dir: "ltr",
							children: e.sourceClauseKey
						}) }),
						/* @__PURE__ */ (0, x.jsx)("p", { children: e.sourceSummaryHe })
					] }),
					/* @__PURE__ */ (0, x.jsx)("b", {
						className: "contractsRelationshipArrow",
						"aria-label": "קשור אל",
						children: "←"
					}),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [
						/* @__PURE__ */ (0, x.jsxs)("small", { children: ["סעיף יעד · עמודים ", e.targetPageStart === e.targetPageEnd ? e.targetPageStart : `${e.targetPageStart}–${e.targetPageEnd}`] }),
						/* @__PURE__ */ (0, x.jsx)("strong", { children: /* @__PURE__ */ (0, x.jsx)("bdi", {
							dir: "ltr",
							children: e.targetClauseKey
						}) }),
						/* @__PURE__ */ (0, x.jsx)("p", { children: e.targetSummaryHe })
					] })
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsRelationshipMeta",
				children: [
					/* @__PURE__ */ (0, x.jsx)("i", { children: er(e.relationshipType) }),
					/* @__PURE__ */ (0, x.jsx)("i", { children: tr(e.origin) }),
					/* @__PURE__ */ (0, x.jsx)("i", { children: Dn(e) ? "לא הוכרע אוטומטית" : nr(e.reviewStatus) }),
					v && /* @__PURE__ */ (0, x.jsx)("i", {
						title: `מדיניות: ${g?.policyVersion || "contracts-automatic-pipeline.v1"}`,
						children: "אושר אוטומטית בידי המודל"
					}),
					e.confidence !== null && e.confidence !== void 0 && /* @__PURE__ */ (0, x.jsxs)("i", {
						title: "ביטחון הסיווג של המודל; אינו ודאות משפטית",
						children: ["ביטחון סיווג: ", ni(e.confidence)]
					}),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: ["גרסה ", e.revision] })
				]
			}),
			/* @__PURE__ */ (0, x.jsx)("p", {
				className: "contractsRelationshipRationale",
				children: e.evidence?.rationaleHe
			}),
			/* @__PURE__ */ (0, x.jsxs)("details", {
				className: "contractsRelationshipEvidence",
				children: [/* @__PURE__ */ (0, x.jsx)("summary", { children: "הצג את שתי הראיות המקוריות" }), /* @__PURE__ */ (0, x.jsx)("div", { children: h.map((e, t) => /* @__PURE__ */ (0, x.jsx)("blockquote", { children: e.excerpt }, e.clauseId || t)) })]
			}),
			l ? /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsRelationshipReviewForm",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "נימוק סקירה בעברית — לפחות 10 תווים" }), /* @__PURE__ */ (0, x.jsx)("textarea", {
						rows: "2",
						value: r,
						onChange: (e) => i(e.target.value),
						placeholder: "לדוגמה: שתי הראיות מתארות את אותו קנס יומי בסכומים סותרים.",
						disabled: t
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsRelationshipReviewActions",
						children: [/* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							className: "contractsPrimary",
							disabled: !u || t,
							onClick: () => y("approve"),
							children: "אשר קשר"
						}), /* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							disabled: !u || t,
							onClick: () => y("reject"),
							children: "דחה קשר"
						})]
					}),
					/* @__PURE__ */ (0, x.jsxs)("details", {
						className: "contractsRelationshipCorrection",
						children: [/* @__PURE__ */ (0, x.jsx)("summary", { children: "תקן סוג קשר או כיוון" }), /* @__PURE__ */ (0, x.jsxs)("div", { children: [
							/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "סוג הקשר המתוקן" }), /* @__PURE__ */ (0, x.jsx)("select", {
								value: a,
								onChange: (e) => o(e.target.value),
								disabled: t,
								children: ri.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
									value: e,
									children: er(e)
								}, e))
							})] }),
							/* @__PURE__ */ (0, x.jsxs)("label", {
								className: "contractsRelationshipDirectionToggle",
								children: [/* @__PURE__ */ (0, x.jsx)("input", {
									type: "checkbox",
									checked: s && !d,
									onChange: (e) => c(e.target.checked),
									disabled: t || d
								}), /* @__PURE__ */ (0, x.jsxs)("span", { children: [
									"הפוך כיוון: ",
									/* @__PURE__ */ (0, x.jsx)("bdi", {
										dir: "ltr",
										children: e.targetClauseKey
									}),
									" ← ",
									/* @__PURE__ */ (0, x.jsx)("bdi", {
										dir: "ltr",
										children: e.sourceClauseKey
									})
								] })]
							}),
							d && /* @__PURE__ */ (0, x.jsx)("small", { children: "בקשר סימטרי אין משמעות לכיוון; נקודות הקצה נשמרות בסדר קבוע." }),
							/* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								className: "contractsPrimary",
								disabled: !u || !f || t,
								onClick: () => y("correct"),
								children: "שמור תיקון ואשר"
							})
						] })]
					})
				]
			}) : /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsRelationshipReviewedState",
				role: "status",
				children: [
					/* @__PURE__ */ (0, x.jsx)("strong", { children: nr(e.reviewStatus) }),
					v && /* @__PURE__ */ (0, x.jsx)("p", { children: "האישור בוצע אוטומטית לאחר הסכמה בין המסווג לבודק העצמאי ועמידה בכללי הבטיחות." }),
					e.reviewReason && /* @__PURE__ */ (0, x.jsx)("p", { children: e.reviewReason }),
					e.reviewedAt && /* @__PURE__ */ (0, x.jsx)("time", {
						dateTime: e.reviewedAt,
						children: Fr(e.reviewedAt)
					})
				]
			})
		]
	});
}
function ai({ preview: e, workspaceId: t = "", persistenceStatus: n = null, persistenceResult: r = null, persistenceError: i = "", persistenceBusy: a = !1, onPersist: o, semanticStatus: s = null, semanticResult: c = null, semanticError: l = "", semanticBusy: u = !1, onRunSemantic: d, reviewStatus: f = null, reviewResult: p = null, reviewError: m = "", reviewBusyId: h = "", onReview: g, autoReviewStatus: _ = null, autoReviewResult: v = null, autoReviewError: y = "", autoReviewBusy: S = !1, onAutoReview: C }) {
	let w = (0, b.useMemo)(() => rr(e), [e]), T = Number(r?.metrics?.explicitRelationshipCount || 0), E = Number(p?.metrics?.currentRelationshipCount || 0), D = Number(p?.metrics?.proposedCount || 0), O = !!(n?.ready && t && !a && !u), ee = !!(s?.ready && t && !u && !a), k = !!(_?.ready && D > 0 && !S && !u && !a), A = T === w.metrics.explicitRelationshipCount && w.metrics.explicitRelationshipCount > 0, j = Number(c?.metrics?.classificationFailedPairCount || 0), M = Number(c?.metrics?.verificationFailedPairCount || 0), N = c?.metrics?.classificationComplete !== !1 && c?.metrics?.verificationComplete !== !1;
	return /* @__PURE__ */ (0, x.jsxs)("section", {
		className: "contractsPanel contractsRelationshipsPanel",
		"aria-labelledby": "contracts-relationships-title",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsSectionHeader",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
					/* @__PURE__ */ (0, x.jsx)("p", {
						className: "contractsEyebrow",
						children: "סוכן הקשרים בחוזים · R4.0 + R4.1 + R4.2A"
					}),
					/* @__PURE__ */ (0, x.jsx)("h2", {
						id: "contracts-relationships-title",
						children: "3. קשרים בין סעיפי החוזה"
					}),
					/* @__PURE__ */ (0, x.jsx)("p", { children: "הפניות מפורשות נשמרות בנפרד; קשרים סמנטיים נשמרים כהצעות וממתינים להחלטת סוקר." })
				] }), /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "contractsWorkspaceSaveState",
					role: "status",
					children: [/* @__PURE__ */ (0, x.jsx)("span", {
						className: A ? "contractsPlanReady" : "contractsDryBadge",
						children: A ? `נשמרו ${T} הצעות קשר ב־KAPAIM` : "תצוגה דטרמיניסטית לפני שמירה"
					}), /* @__PURE__ */ (0, x.jsx)("span", {
						className: "contractsDryBadge",
						children: "ללא החלטות חוזיות · ללא כתיבה ללוח הזמנים"
					})]
				})]
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsRelationshipBoundary",
				role: "note",
				children: "הפניה מפורשת מוכיחה שסעיף אחד מפנה לסעיף אחר. היא אינה מוכיחה לבדה ששני הסעיפים שייכים לאותה החלטה, תלויים זה בזה או סותרים זה את זה."
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsClauseMetrics",
				"aria-label": "מדדי סוכן הקשרים",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "הפניות מפורשות שנמצאו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: w.metrics.explicitReferenceCount })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "הצעות קשר ישירות" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: w.metrics.explicitRelationshipCount })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "הפניות ללא יעד" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: w.metrics.unresolvedReferenceCount })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "קשרים שהוצעו בידי מודל" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: w.metrics.modelRelationshipCount })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "החלטות חוזיות שנוצרו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: w.metrics.decisionCount })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "כתיבות ללוח הזמנים" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: w.metrics.scheduleWriteCount })] })
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsRelationshipActions",
				children: [/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					className: "contractsPrimary",
					disabled: !O,
					onClick: o,
					children: a ? "שומר הצעות קשר מפורשות…" : A ? "בדוק ושמור שוב ללא כפילויות" : "שמור את הצעות הקשר המפורשות"
				}), /* @__PURE__ */ (0, x.jsx)("p", { children: t ? n?.ready ? "השמירה אטומית וחוזרת משתמשת באותן רשומות במקום ליצור כפילויות." : "מיגרציית R4.0 והפעלת השרת עדיין נדרשות לפני שמירה; התצוגה המקומית כבר זמינה לבדיקה." : "שמירת קשרים זמינה רק לאחר פתיחת חילוץ סעיפים שמור." })]
			}),
			n?.ready && i && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsMessage is-error",
				role: "alert",
				children: i
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsRelationshipList",
				children: w.proposals.map((e) => /* @__PURE__ */ (0, x.jsxs)("article", {
					className: "contractsRelationshipCard",
					children: [
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "contractsRelationshipRoute",
							children: [
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [
									/* @__PURE__ */ (0, x.jsx)("small", { children: "סעיף מפנה" }),
									/* @__PURE__ */ (0, x.jsxs)("strong", { children: [
										/* @__PURE__ */ (0, x.jsx)("bdi", {
											dir: "ltr",
											children: e.sourceClauseKey
										}),
										" · ",
										e.sourceLabelHe
									] }),
									/* @__PURE__ */ (0, x.jsx)("p", { children: e.sourceSummaryHe })
								] }),
								/* @__PURE__ */ (0, x.jsx)("b", {
									className: "contractsRelationshipArrow",
									"aria-label": "מפנה אל",
									children: "←"
								}),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [
									/* @__PURE__ */ (0, x.jsx)("small", { children: "סעיף יעד" }),
									/* @__PURE__ */ (0, x.jsxs)("strong", { children: [
										/* @__PURE__ */ (0, x.jsx)("bdi", {
											dir: "ltr",
											children: e.targetClauseKey
										}),
										" · ",
										e.targetLabelHe
									] }),
									/* @__PURE__ */ (0, x.jsx)("p", { children: e.targetSummaryHe })
								] })
							]
						}),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "contractsRelationshipMeta",
							children: [
								/* @__PURE__ */ (0, x.jsx)("i", { children: er(e.relationshipType) }),
								/* @__PURE__ */ (0, x.jsx)("i", { children: tr(e.origin) }),
								/* @__PURE__ */ (0, x.jsx)("i", { children: nr(e.reviewStatus) }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: ["הטקסט המפנה: ", e.referenceTexts.map((e) => `“${e}”`).join(" · ")] })
							]
						}),
						/* @__PURE__ */ (0, x.jsx)("p", {
							className: "contractsRelationshipRationale",
							children: e.rationaleHe
						})
					]
				}, e.proposalKey))
			}),
			w.unresolvedReferences.length > 0 && /* @__PURE__ */ (0, x.jsxs)("details", {
				className: "contractsRelationshipUnresolved",
				children: [/* @__PURE__ */ (0, x.jsxs)("summary", { children: [w.unresolvedReferences.length, " הפניות נשמרו לבדיקה משום שלא נמצא להן יעד"] }), /* @__PURE__ */ (0, x.jsx)("ul", { children: w.unresolvedReferences.map((e, t) => /* @__PURE__ */ (0, x.jsxs)("li", { children: [
					/* @__PURE__ */ (0, x.jsx)("bdi", {
						dir: "ltr",
						children: e.sourceClauseKey
					}),
					" · “",
					e.referenceText,
					"” → ",
					e.targetLabelHe,
					". ",
					e.reasonHe
				] }, `${e.sourceClauseKey}-${e.targetClauseKey}-${t}`)) })]
			}),
			/* @__PURE__ */ (0, x.jsxs)("section", {
				className: "contractsSemanticRelationships",
				"aria-labelledby": "contracts-semantic-relationships-title",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsSectionHeader",
						children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
							/* @__PURE__ */ (0, x.jsx)("p", {
								className: "contractsEyebrow",
								children: "R4.1 · גילוי קשרים סמנטיים"
							}),
							/* @__PURE__ */ (0, x.jsx)("h3", {
								id: "contracts-semantic-relationships-title",
								children: "הצעות קשר שאינן כתובות כהפניה ישירה"
							}),
							/* @__PURE__ */ (0, x.jsx)("p", { children: "הסוכן מדרג זוגות מתוך אותה גרסת חוזה ומציע קשר רק כאשר שתי הראיות תומכות בסוג הקשר ובכיוונו." })
						] }), /* @__PURE__ */ (0, x.jsxs)("div", {
							className: "contractsWorkspaceSaveState",
							role: "status",
							children: [/* @__PURE__ */ (0, x.jsx)("span", {
								className: f?.ready ? "contractsPlanReady" : "contractsDryBadge",
								children: f?.ready ? E > 0 ? `${E} קשרים שמורים · ${D} ממתינים לסקירה` : "תוצאות מלאות יישמרו ב־KAPAIM לסקירה" : "תצוגת איכות זמנית · אינה נשמרת"
							}), /* @__PURE__ */ (0, x.jsx)("span", {
								className: "contractsDryBadge",
								children: "ללא יצירת החלטות · ללא הכרעה בסתירות"
							})]
						})]
					}),
					/* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsRelationshipBoundary is-semantic",
						role: "note",
						children: "דמיון בנושא בלבד אינו מספיק. כל הצעה עוברת כלל מקור קשיח ובדיקה ספקנית נפרדת של המודל. ביטחון הסיווג אינו ודאות משפטית. רק הצעות בביטחון גבוה שעוברות גם בדיקות פערים עשויות לקבל אישור אוטומטי; כל היתר נשארות לסקירה אנושית."
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsRelationshipActions",
						children: [/* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							className: "contractsPrimary",
							disabled: !ee,
							onClick: d,
							children: u ? "מאתר, בודק ושומר קשרים סמנטיים…" : f?.ready ? c ? "הרץ שוב ושמור ללא כפילויות" : "הרץ, אמת ושמור הצעות לסקירה" : c ? "הרץ שוב תצוגת קשרים סמנטיים" : "הרץ תצוגת קשרים סמנטיים"
						}), /* @__PURE__ */ (0, x.jsx)("p", { children: t ? s?.applyApproved ? s?.modelConfigured ? f?.ready ? "רק ניתוח מלא שעבר את הבדיקה הספקנית יישמר; הרצה חוזרת משתמשת ברשומות קיימות ואינה מוחקת החלטות סקירה." : "הניתוח משתמש רק בסעיפים השמורים ובמפתח המודל שבשרת; הדפדפן אינו שולח סעיפים או הגדרות מודל." : "מפתח המודל אינו מוגדר בשרת." : "הפעלת R4.1 המקומית עדיין לא אושרה בשרת." : "הניתוח זמין לאחר פתיחת חילוץ סעיפים שמור." })]
					}),
					l && /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsMessage is-error",
						role: "alert",
						children: l
					}),
					m && /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsMessage is-error",
						role: "alert",
						children: m
					}),
					c && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
						!N && /* @__PURE__ */ (0, x.jsxs)("div", {
							className: "contractsMessage is-warning",
							role: "status",
							children: [
								"הניתוח הושלם חלקית ובאופן בטוח. ",
								[j > 0 ? `${j} זוגות לא סווגו משום שתשובת המסווג לא הייתה תקינה.` : "", M > 0 ? `${M} זוגות לא הוצגו משום שהבדיקה הספקנית שלהם לא הושלמה.` : ""].filter(Boolean).join(" "),
								" אפשר להריץ שוב כדי לנסות להשלים אותם."
							]
						}),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "contractsClauseMetrics",
							"aria-label": "מדדי גילוי קשרים סמנטיים",
							children: [
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "זוגות מועמדים שנבחרו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: c.metrics?.candidatePairCount || 0 })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "זוגות שנבדקו בידי המודל" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: c.metrics?.modelAssessedPairCount || 0 })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "זוגות שלא סווגו עקב תשובה לא תקינה" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: j })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "קשרים שהציע המסווג" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: c.metrics?.classifierRelationshipCount || 0 })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "הצעות שנשלחו לבדיקה ספקנית" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: c.metrics?.relationshipVerificationAssessedCount || 0 })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "הצעות שנדחו בכלל מקור קשיח" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: c.metrics?.deterministicTypeGateRejectedCount || 0 })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "הצעות שנדחו בבדיקה הספקנית" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: c.metrics?.relationshipVerificationRejectedCount || 0 })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "זוגות שלא הוצגו עקב כשל בבדיקה" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: M })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "הצעות סופיות לסקירה" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: c.metrics?.modelRelationshipCount || 0 })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "זוגות שסווגו ללא קשר" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: c.metrics?.noRelationshipCount || 0 })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "הצעות מתחת לסף הביטחון" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: c.metrics?.belowThresholdCount || 0 })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "מתוכן: סתירות בין צדדים שונים שנדחו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: c.metrics?.asymmetricConflictRejectedCount || 0 })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "החלטות חוזיות שנוצרו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: c.metrics?.decisionCount || 0 })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "קשרים שמורים לסקירה" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: E })] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "כתיבות ללוח הזמנים" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: c.metrics?.scheduleWriteCount || 0 })] })
							]
						}),
						/* @__PURE__ */ (0, x.jsx)("div", {
							className: "contractsRelationshipList",
							children: (c.proposals || []).map((e) => /* @__PURE__ */ (0, x.jsxs)("article", {
								className: "contractsRelationshipCard is-semantic",
								children: [
									/* @__PURE__ */ (0, x.jsxs)("div", {
										className: "contractsRelationshipRoute",
										children: [
											/* @__PURE__ */ (0, x.jsxs)("span", { children: [
												/* @__PURE__ */ (0, x.jsxs)("small", { children: ["סעיף מקור · עמודים ", e.sourcePageStart === e.sourcePageEnd ? e.sourcePageStart : `${e.sourcePageStart}–${e.sourcePageEnd}`] }),
												/* @__PURE__ */ (0, x.jsx)("strong", { children: /* @__PURE__ */ (0, x.jsx)("bdi", {
													dir: "ltr",
													children: e.sourceClauseKey
												}) }),
												/* @__PURE__ */ (0, x.jsx)("p", { children: e.sourceSummaryHe })
											] }),
											/* @__PURE__ */ (0, x.jsx)("b", {
												className: "contractsRelationshipArrow",
												"aria-label": "קשור אל",
												children: "←"
											}),
											/* @__PURE__ */ (0, x.jsxs)("span", { children: [
												/* @__PURE__ */ (0, x.jsxs)("small", { children: ["סעיף יעד · עמודים ", e.targetPageStart === e.targetPageEnd ? e.targetPageStart : `${e.targetPageStart}–${e.targetPageEnd}`] }),
												/* @__PURE__ */ (0, x.jsx)("strong", { children: /* @__PURE__ */ (0, x.jsx)("bdi", {
													dir: "ltr",
													children: e.targetClauseKey
												}) }),
												/* @__PURE__ */ (0, x.jsx)("p", { children: e.targetSummaryHe })
											] })
										]
									}),
									/* @__PURE__ */ (0, x.jsxs)("div", {
										className: "contractsRelationshipMeta",
										children: [
											/* @__PURE__ */ (0, x.jsx)("i", { children: er(e.relationshipType) }),
											/* @__PURE__ */ (0, x.jsx)("i", { children: tr(e.origin) }),
											/* @__PURE__ */ (0, x.jsx)("i", { children: nr(e.reviewStatus) }),
											/* @__PURE__ */ (0, x.jsxs)("i", {
												title: "ביטחון סיווג של המודל לאחר בדיקה ספקנית; אינו ודאות משפטית",
												children: ["ביטחון סיווג: ", ni(e.confidence)]
											})
										]
									}),
									/* @__PURE__ */ (0, x.jsx)("p", {
										className: "contractsRelationshipRationale",
										children: e.rationaleHe
									}),
									/* @__PURE__ */ (0, x.jsxs)("details", {
										className: "contractsRelationshipEvidence",
										children: [/* @__PURE__ */ (0, x.jsx)("summary", { children: "הצג את שתי הראיות המקוריות" }), /* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("blockquote", { children: e.sourceExcerpt }), /* @__PURE__ */ (0, x.jsx)("blockquote", { children: e.targetExcerpt })] })]
									})
								]
							}, e.proposalKey))
						}),
						(c.proposals || []).length === 0 && N && /* @__PURE__ */ (0, x.jsx)("div", {
							className: "contractsMessage",
							role: "status",
							children: "לא נמצאה הצעת קשר שעברה את סף הביטחון. לא נוצרה תוצאה מלאכותית."
						}),
						(c.proposals || []).length === 0 && !N && /* @__PURE__ */ (0, x.jsx)("div", {
							className: "contractsMessage",
							role: "status",
							children: "לא מוצגות הצעות שלא עברו סיווג ובדיקה ספקנית מלאים. אפשר להריץ שוב כדי להשלים את הניתוח."
						})
					] }),
					p && /* @__PURE__ */ (0, x.jsxs)("section", {
						className: "contractsRelationshipReviewQueue",
						"aria-labelledby": "contracts-relationship-review-title",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "contractsSectionHeader",
								children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
									/* @__PURE__ */ (0, x.jsx)("p", {
										className: "contractsEyebrow",
										children: "R4.2A + R4.2A.1 · סקירה שמורה ואישור אוטומטי בטוח"
									}),
									/* @__PURE__ */ (0, x.jsx)("h4", {
										id: "contracts-relationship-review-title",
										children: "הצעות קשר שנשמרו ב־KAPAIM"
									}),
									/* @__PURE__ */ (0, x.jsx)("p", { children: "כל פעולה יוצרת גרסה חדשה ביומן; שום הצעה קיימת אינה נדרסת או נמחקת." })
								] }), /* @__PURE__ */ (0, x.jsxs)("span", {
									className: "contractsPlanReady",
									children: [D, " ממתינים להחלטה"]
								})]
							}),
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "contractsClauseMetrics",
								"aria-label": "מדדי סקירת קשרים שמורים",
								children: [
									/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "קשרים נוכחיים" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: p.metrics?.currentRelationshipCount || 0 })] }),
									/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "ממתינים לסקירה" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: D })] }),
									/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "אושרו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: p.metrics?.approvedCount || 0 })] }),
									/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "תוקנו ואושרו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: p.metrics?.correctedCount || 0 })] }),
									/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "נדחו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: p.metrics?.rejectedCount || 0 })] }),
									/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "הוחלפו בתיקון" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: p.metrics?.supersededCount || 0 })] }),
									/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "החלטות חוזיות שנוצרו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: p.metrics?.decisionCount || 0 })] }),
									/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "כתיבות ללוח הזמנים" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: p.metrics?.scheduleWriteCount || 0 })] })
								]
							}),
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "contractsRelationshipActions",
								children: [/* @__PURE__ */ (0, x.jsx)("button", {
									type: "button",
									className: "contractsPrimary",
									disabled: !k,
									onClick: C,
									children: S ? "בודק ומאשר קשרים בטוחים…" : "אשר אוטומטית קשרים בטוחים"
								}), /* @__PURE__ */ (0, x.jsx)("p", { children: _?.ready ? D === 0 ? "אין קשרים שממתינים לבדיקה אוטומטית." : "הפעולה מאשרת בלבד: סתירות, כפילויות, פערי סכומים או מועדים ומקרים לא ודאיים נשארים לסקירה אנושית." : "מיגרציית R4.2A.1 נדרשת. אין צורך במשתנה סביבה חדש." })]
							}),
							y && /* @__PURE__ */ (0, x.jsx)("div", {
								className: "contractsMessage is-error",
								role: "alert",
								children: y
							}),
							v && /* @__PURE__ */ (0, x.jsxs)("div", {
								className: "contractsMessage is-success",
								role: "status",
								children: [
									"אושרו אוטומטית ",
									v.autoReview?.approvedCount || 0,
									" קשרים; ",
									v.autoReview?.humanReviewRequiredCount || 0,
									" נשארו לסקירה אנושית. לא נוצרו החלטות ולא בוצעו כתיבות ללוח הזמנים."
								]
							}),
							/* @__PURE__ */ (0, x.jsx)("div", {
								className: "contractsRelationshipList",
								children: (p.items || []).map((e) => /* @__PURE__ */ (0, x.jsx)(ii, {
									item: e,
									busy: h === e.relationshipId,
									onReview: g
								}, e.relationshipId))
							}),
							(p.items || []).length === 0 && /* @__PURE__ */ (0, x.jsx)("div", {
								className: "contractsMessage",
								role: "status",
								children: "עדיין לא נשמרו הצעות קשר סמנטיות עבור חילוץ זה."
							})
						]
					})
				]
			})
		]
	});
}
function oi(e, { sourceClauseIds: t = null, primaryClauseId: n = null, titleHe: r = null, summaryHe: i = null, decisionTextHe: a = null, decisionCategory: o = null, scheduleImpact: s = null, responsibleParty: c = void 0, beneficiary: l = void 0 } = {}) {
	let u = (t || e.sourceEvidence?.map((e) => e.clauseId) || []).filter(Boolean), d = [...new Set((Array.isArray(e.tags) ? e.tags : []).map((e) => String(e || "").trim()).filter(Boolean).map((e) => /[\u0590-\u05ff]/u.test(e) ? e : Bn(e)))].slice(0, 12);
	return {
		primaryClauseId: n || u[0],
		sourceClauseIds: u,
		titleHe: (r ?? e.titleHe ?? "").trim(),
		summaryHe: (i ?? e.summaryHe ?? "").trim(),
		decisionTextHe: (a ?? e.decisionTextHe ?? "").trim(),
		tags: d,
		responsibleParty: c === void 0 ? e.responsibleParty || null : c || null,
		beneficiary: l === void 0 ? e.beneficiary || null : l || null,
		decisionCategory: o || e.decisionCategory || "other",
		conflictStatus: e.conflictStatus || "none",
		scheduleImpact: s || e.scheduleImpact || "unknown",
		temporalKind: e.temporalKind || "none",
		contractDate: e.contractDate || null,
		triggerKind: e.triggerKind || null,
		triggerDescriptionHe: e.triggerDescriptionHe || null,
		offsetValue: e.offsetValue ?? null,
		offsetUnit: e.offsetUnit || null,
		calendarSemantics: e.calendarSemantics || "unknown",
		recurring: !!e.recurring
	};
}
function si(e, t) {
	let n = (e.sourceEvidence || []).map((e) => e.clauseId).filter(Boolean);
	return {
		id: `${e.decisionId}:split:${t}:${Date.now()}`,
		titleHe: `חלק ${t + 1}: ${e.titleHe || "החלטה חוזית"}`,
		summaryHe: e.summaryHe || "",
		decisionTextHe: e.decisionTextHe || "",
		decisionCategory: e.decisionCategory || "other",
		scheduleImpact: e.scheduleImpact || "unknown",
		sourceClauseIds: n,
		primaryClauseId: n[0] || ""
	};
}
function ci({ item: e, busy: t = !1, onCancel: n, onSplit: r }) {
	let [i, a] = (0, b.useState)(""), [o, s] = (0, b.useState)(() => [si(e, 0), si(e, 1)]), c = Array.isArray(e.sourceEvidence) ? e.sourceEvidence : [], l = c.map((e) => e.clauseId).filter(Boolean);
	function u(e, t) {
		s((n) => n.map((n, r) => r === e ? {
			...n,
			...t
		} : n));
	}
	function d(e, t) {
		let n = o[e], r = n.sourceClauseIds.includes(t) ? n.sourceClauseIds.filter((e) => e !== t) : [...n.sourceClauseIds, t];
		u(e, {
			sourceClauseIds: r,
			primaryClauseId: r.includes(n.primaryClauseId) ? n.primaryClauseId : r[0] || ""
		});
	}
	let f = i.trim().length >= 10 && /[א-ת]/u.test(i), p = o.length >= 2 && o.every((e) => e.sourceClauseIds.length > 0 && e.sourceClauseIds.includes(e.primaryClauseId) && e.titleHe.trim().length >= 5 && /[א-ת]/u.test(e.titleHe) && e.summaryHe.trim().length >= 10 && /[א-ת]/u.test(e.summaryHe) && e.decisionTextHe.trim().length >= 10 && /[א-ת]/u.test(e.decisionTextHe)) && l.every((e) => o.some((t) => t.sourceClauseIds.includes(e)));
	function m() {
		r(e, {
			expectedRevision: e.revision,
			reasonHe: i.trim(),
			outputs: o.map((t) => oi(e, t))
		});
	}
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "contractsDecisionLineageEditor is-split",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsSectionHeader",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: "פיצול החלטה עם יוחסין מלאים" }), /* @__PURE__ */ (0, x.jsx)("p", { children: "כל חלק נשמר כהחלטה חדשה. אפשר להשתמש באותה ראיית מקור בכמה חלקים, אך יחד הם חייבים לכסות את כל הראיות המקוריות." })] }), /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					onClick: n,
					disabled: t,
					children: "בטל פיצול"
				})]
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsDecisionSplitParts",
				children: o.map((e, n) => /* @__PURE__ */ (0, x.jsxs)("fieldset", {
					className: "contractsDecisionSplitPart",
					children: [
						/* @__PURE__ */ (0, x.jsxs)("legend", { children: ["החלטה חדשה ", n + 1] }),
						/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "כותרת" }), /* @__PURE__ */ (0, x.jsx)("input", {
							value: e.titleHe,
							onChange: (e) => u(n, { titleHe: e.target.value }),
							disabled: t
						})] }),
						/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "תקציר" }), /* @__PURE__ */ (0, x.jsx)("textarea", {
							rows: "3",
							value: e.summaryHe,
							onChange: (e) => u(n, { summaryHe: e.target.value }),
							disabled: t
						})] }),
						/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "משמעות חוזית מנורמלת" }), /* @__PURE__ */ (0, x.jsx)("textarea", {
							rows: "4",
							value: e.decisionTextHe,
							onChange: (e) => u(n, { decisionTextHe: e.target.value }),
							disabled: t
						})] }),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "contractsDecisionLineageFields",
							children: [/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "קטגוריה" }), /* @__PURE__ */ (0, x.jsx)("select", {
								value: e.decisionCategory,
								onChange: (e) => u(n, { decisionCategory: e.target.value }),
								disabled: t,
								children: Rr.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
									value: e,
									children: jr(e)
								}, e))
							})] }), /* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "השפעה אפשרית על לוח הזמנים" }), /* @__PURE__ */ (0, x.jsxs)("select", {
								value: e.scheduleImpact,
								onChange: (e) => u(n, { scheduleImpact: e.target.value }),
								disabled: t,
								children: [
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "yes",
										children: "כן"
									}),
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "no",
										children: "לא"
									}),
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "unknown",
										children: "טרם הוכרע"
									})
								]
							})] })]
						}),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "contractsDecisionEvidencePicker",
							children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: "ראיות מקור להחלטה זו" }), c.map((r, i) => /* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("input", {
								type: "checkbox",
								checked: e.sourceClauseIds.includes(r.clauseId),
								onChange: () => d(n, r.clauseId),
								disabled: t
							}), /* @__PURE__ */ (0, x.jsxs)("span", { children: [
								"עמודים ",
								r.pageStart === r.pageEnd ? r.pageStart : `${r.pageStart}–${r.pageEnd}`,
								" · ",
								String(r.excerpt || "").slice(0, 180)
							] })] }, r.clauseId || i))]
						}),
						o.length > 2 && /* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							onClick: () => s((e) => e.filter((e, t) => t !== n)),
							disabled: t,
							children: "הסר חלק"
						})
					]
				}, e.id))
			}),
			o.length < 10 && /* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				onClick: () => s((t) => [...t, si(e, t.length)]),
				disabled: t,
				children: "הוסף החלטה לפיצול"
			}),
			/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "נימוק הפיצול בעברית — לפחות 10 תווים" }), /* @__PURE__ */ (0, x.jsx)("textarea", {
				rows: "3",
				value: i,
				onChange: (e) => a(e.target.value),
				disabled: t
			})] }),
			!p && /* @__PURE__ */ (0, x.jsx)("p", {
				className: "contractsLineageValidation",
				children: "יש להשלים לפחות שתי החלטות ולוודא שכל ראיות המקור נכללות לפחות באחת מהן."
			}),
			/* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				className: "contractsPrimary",
				disabled: !f || !p || t,
				onClick: m,
				children: "שמור פיצול אטומי"
			})
		]
	});
}
function li({ items: e, busy: t = !1, onCancel: n, onMerge: r }) {
	let [i, a] = (0, b.useState)(e[0]?.decisionId || ""), o = e.find((e) => e.decisionId === i) || e[0], [s, c] = (0, b.useState)(""), [l, u] = (0, b.useState)(o?.titleHe || ""), [d, f] = (0, b.useState)(o?.summaryHe || ""), [p, m] = (0, b.useState)(o?.decisionTextHe || ""), [h, g] = (0, b.useState)(o?.decisionCategory || "other"), [_, v] = (0, b.useState)(o?.scheduleImpact || "unknown"), y = /* @__PURE__ */ new Map();
	for (let t of e) for (let e of t.sourceEvidence || []) y.set(e.clauseId, e);
	let S = [...y.values()], C = [...new Set(e.flatMap((e) => Array.isArray(e.tags) ? e.tags : []))].slice(0, 12), w = e.some((e) => e.conflictStatus === "unresolved"), T = e.length >= 2 && s.trim().length >= 10 && /[א-ת]/u.test(s) && l.trim().length >= 5 && /[א-ת]/u.test(l) && d.trim().length >= 10 && /[א-ת]/u.test(d) && p.trim().length >= 10 && /[א-ת]/u.test(p) && S.length > 0;
	function E(t) {
		let n = e.find((e) => e.decisionId === t);
		a(t), u(n?.titleHe || ""), f(n?.summaryHe || ""), m(n?.decisionTextHe || ""), g(n?.decisionCategory || "other"), v(n?.scheduleImpact || "unknown");
	}
	function D() {
		let t = oi({
			...o,
			tags: C,
			conflictStatus: w ? "unresolved" : o.conflictStatus
		}, {
			sourceClauseIds: S.map((e) => e.clauseId),
			primaryClauseId: S.some((e) => e.clauseId === o.primaryClauseId) ? o.primaryClauseId : S[0]?.clauseId,
			titleHe: l,
			summaryHe: d,
			decisionTextHe: p,
			decisionCategory: h,
			scheduleImpact: _
		});
		r({
			sources: e.map((e) => ({
				decisionId: e.decisionId,
				expectedRevision: e.revision
			})),
			reasonHe: s.trim(),
			output: t
		});
	}
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "contractsDecisionLineageEditor is-merge",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsSectionHeader",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsxs)("strong", { children: [
					"מיזוג ",
					e.length,
					" החלטות"
				] }), /* @__PURE__ */ (0, x.jsx)("p", { children: "ההחלטות המקוריות יסומנו כממוזגות, תיווצר החלטה חדשה וכל קישורי היוחסין והראיות יישמרו אטומית." })] }), /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					onClick: n,
					disabled: t,
					children: "בטל בחירה"
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "החלטת בסיס לשדות הזמנים והגורמים" }), /* @__PURE__ */ (0, x.jsx)("select", {
				value: i,
				onChange: (e) => E(e.target.value),
				disabled: t,
				children: e.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
					value: e.decisionId,
					children: e.titleHe
				}, e.decisionId))
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsDecisionLineageFields",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "כותרת ההחלטה הממוזגת" }), /* @__PURE__ */ (0, x.jsx)("input", {
						value: l,
						onChange: (e) => u(e.target.value),
						disabled: t
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "קטגוריה" }), /* @__PURE__ */ (0, x.jsx)("select", {
						value: h,
						onChange: (e) => g(e.target.value),
						disabled: t,
						children: Rr.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
							value: e,
							children: jr(e)
						}, e))
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "השפעה אפשרית על לוח הזמנים" }), /* @__PURE__ */ (0, x.jsxs)("select", {
						value: _,
						onChange: (e) => v(e.target.value),
						disabled: t,
						children: [
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "yes",
								children: "כן"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "no",
								children: "לא"
							}),
							/* @__PURE__ */ (0, x.jsx)("option", {
								value: "unknown",
								children: "טרם הוכרע"
							})
						]
					})] })
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "תקציר מאוחד" }), /* @__PURE__ */ (0, x.jsx)("textarea", {
				rows: "3",
				value: d,
				onChange: (e) => f(e.target.value),
				disabled: t
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "משמעות חוזית מאוחדת" }), /* @__PURE__ */ (0, x.jsx)("textarea", {
				rows: "5",
				value: p,
				onChange: (e) => m(e.target.value),
				disabled: t
			})] }),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsDecisionMergeSources",
				children: e.map((e) => /* @__PURE__ */ (0, x.jsxs)("span", { children: [
					e.titleHe,
					" · גרסה ",
					e.revision
				] }, e.decisionId))
			}),
			/* @__PURE__ */ (0, x.jsxs)("p", { children: [
				"המיזוג ישמור ",
				S.length,
				" ראיות מקור מאוחדות. ",
				w ? "הסתירה תישאר לא פתורה; לא תיבחר הוראה גוברת." : "לא מתבצעת הכרעה משפטית אוטומטית."
			] }),
			/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "נימוק המיזוג בעברית — לפחות 10 תווים" }), /* @__PURE__ */ (0, x.jsx)("textarea", {
				rows: "3",
				value: s,
				onChange: (e) => c(e.target.value),
				disabled: t
			})] }),
			/* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				className: "contractsPrimary",
				disabled: !T || t,
				onClick: D,
				children: "שמור מיזוג אטומי"
			})
		]
	});
}
function ui({ item: e, busy: t = !1, lineageEnabled: n = !1, selectedForMerge: r = !1, onToggleMerge: i, onSplit: a, onReview: o }) {
	let [s, c] = (0, b.useState)(""), [l, u] = (0, b.useState)(!1), [d, f] = (0, b.useState)(!1), [p, m] = (0, b.useState)(() => ({
		titleHe: e.titleHe || "",
		summaryHe: e.summaryHe || "",
		decisionTextHe: e.decisionTextHe || "",
		responsibleParty: e.responsibleParty || "",
		beneficiary: e.beneficiary || "",
		decisionCategory: e.decisionCategory || "other",
		scheduleImpact: e.scheduleImpact || "unknown"
	})), h = e.reviewStatus === "proposed", g = n && [
		"proposed",
		"approved",
		"corrected",
		"unresolved"
	].includes(e.reviewStatus) && e.projectionStatus !== "projected", _ = s.trim().length >= 10 && /[א-ת]/u.test(s), v = /[א-ת]/u.test(p.titleHe) && p.titleHe.trim().length >= 5 && /[א-ת]/u.test(p.summaryHe) && p.summaryHe.trim().length >= 10 && /[א-ת]/u.test(p.decisionTextHe) && p.decisionTextHe.trim().length >= 10, y = Array.isArray(e.sourceEvidence) ? e.sourceEvidence : [];
	function S(t) {
		o(e, t, {
			reasonHe: s.trim(),
			...t === "correct" ? { correction: {
				titleHe: p.titleHe.trim(),
				summaryHe: p.summaryHe.trim(),
				decisionTextHe: p.decisionTextHe.trim(),
				responsibleParty: p.responsibleParty.trim() || null,
				beneficiary: p.beneficiary.trim() || null,
				decisionCategory: p.decisionCategory,
				conflictStatus: e.conflictStatus || "none",
				scheduleImpact: p.scheduleImpact,
				temporalKind: e.temporalKind || "none",
				contractDate: e.contractDate || null,
				triggerKind: e.triggerKind || null,
				triggerDescriptionHe: e.triggerDescriptionHe || null,
				offsetValue: e.offsetValue ?? null,
				offsetUnit: e.offsetUnit || null,
				calendarSemantics: e.calendarSemantics || "unknown",
				recurring: !!e.recurring
			} } : {}
		});
	}
	return /* @__PURE__ */ (0, x.jsxs)("article", {
		className: `contractsDecisionCard is-${e.reviewStatus}`,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsDecisionCardHeader",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsxs)("small", { children: [
					jr(e.decisionCategory),
					" · גרסה ",
					e.revision
				] }), /* @__PURE__ */ (0, x.jsx)("h4", { children: e.titleHe })] }), /* @__PURE__ */ (0, x.jsx)("span", {
					className: "contractsPlanReady",
					children: Mr(e.reviewStatus)
				})]
			}),
			/* @__PURE__ */ (0, x.jsx)("p", {
				className: "contractsDecisionSummary",
				children: e.summaryHe
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsDecisionMeaning",
				children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: "המשמעות החוזית המנורמלת" }), /* @__PURE__ */ (0, x.jsx)("p", { children: e.decisionTextHe })]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsRelationshipMeta",
				children: [
					/* @__PURE__ */ (0, x.jsx)("i", { children: Nr(e.scheduleImpact) }),
					/* @__PURE__ */ (0, x.jsx)("i", { children: Pr(e.temporalKind) }),
					e.responsibleParty && /* @__PURE__ */ (0, x.jsxs)("i", { children: ["אחראי: ", e.responsibleParty] }),
					e.beneficiary && /* @__PURE__ */ (0, x.jsxs)("i", { children: ["זכאי: ", e.beneficiary] }),
					e.conflictStatus === "unresolved" && /* @__PURE__ */ (0, x.jsx)("i", { children: "סתירה לא פתורה · לא נבחרה חלופה" })
				]
			}),
			(e.contractDate || e.triggerDescriptionHe || e.offsetValue !== null && e.offsetValue !== void 0) && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsDecisionTemporal",
				children: [
					e.contractDate && /* @__PURE__ */ (0, x.jsxs)("span", { children: ["מועד חוזי מפורש: ", /* @__PURE__ */ (0, x.jsx)("bdi", {
						dir: "ltr",
						children: e.contractDate
					})] }),
					e.triggerDescriptionHe && /* @__PURE__ */ (0, x.jsxs)("span", { children: ["אירוע מפעיל: ", e.triggerDescriptionHe] }),
					e.offsetValue !== null && e.offsetValue !== void 0 && /* @__PURE__ */ (0, x.jsxs)("span", { children: [
						"מרווח מקור: ",
						e.offsetValue,
						" ",
						kr(e.offsetUnit)
					] })
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("details", {
				className: "contractsRelationshipEvidence",
				children: [/* @__PURE__ */ (0, x.jsxs)("summary", { children: [
					"הצג ",
					y.length,
					" ראיות מקור מדויקות"
				] }), /* @__PURE__ */ (0, x.jsx)("div", { children: y.map((e, t) => /* @__PURE__ */ (0, x.jsxs)("blockquote", { children: [/* @__PURE__ */ (0, x.jsxs)("small", { children: ["עמודים ", e.pageStart === e.pageEnd ? e.pageStart : `${e.pageStart}–${e.pageEnd}`] }), e.excerpt] }, e.clauseId || t)) })]
			}),
			g && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsDecisionLineageActions",
				role: "group",
				"aria-label": "פעולות פיצול ומיזוג",
				children: [/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					disabled: t,
					onClick: () => f((e) => !e),
					children: d ? "סגור פיצול" : "פצל החלטה"
				}), /* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("input", {
					type: "checkbox",
					checked: r,
					onChange: () => i(e),
					disabled: t
				}), "בחר למיזוג"] })]
			}),
			d && g && /* @__PURE__ */ (0, x.jsx)(ci, {
				item: e,
				busy: t,
				onCancel: () => f(!1),
				onSplit: a
			}),
			h ? /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsDecisionReviewForm",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "נימוק סקירה בעברית — לפחות 10 תווים" }), /* @__PURE__ */ (0, x.jsx)("textarea", {
						rows: "2",
						value: s,
						onChange: (e) => c(e.target.value),
						placeholder: "לדוגמה: ההחלטה משקפת במדויק את הסעיפים המצוטטים ואת הגורם האחראי.",
						disabled: t
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsRelationshipReviewActions",
						children: [
							/* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								className: "contractsPrimary",
								disabled: !_ || t,
								onClick: () => S("approve"),
								children: "אשר החלטה"
							}),
							/* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								disabled: !_ || t,
								onClick: () => S("reject"),
								children: "דחה החלטה"
							}),
							/* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								disabled: !_ || t,
								onClick: () => S("unresolved"),
								children: "סמן כלא פתורה"
							}),
							/* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								disabled: t,
								onClick: () => u((e) => !e),
								children: "תקן לפני אישור"
							})
						]
					}),
					l && /* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsDecisionCorrection",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "כותרת ההחלטה" }), /* @__PURE__ */ (0, x.jsx)("input", {
								value: p.titleHe,
								onChange: (e) => m((t) => ({
									...t,
									titleHe: e.target.value
								})),
								disabled: t
							})] }),
							/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "תקציר" }), /* @__PURE__ */ (0, x.jsx)("textarea", {
								rows: "3",
								value: p.summaryHe,
								onChange: (e) => m((t) => ({
									...t,
									summaryHe: e.target.value
								})),
								disabled: t
							})] }),
							/* @__PURE__ */ (0, x.jsxs)("label", {
								className: "contractsDecisionCorrectionWide",
								children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "משמעות חוזית מנורמלת" }), /* @__PURE__ */ (0, x.jsx)("textarea", {
									rows: "5",
									value: p.decisionTextHe,
									onChange: (e) => m((t) => ({
										...t,
										decisionTextHe: e.target.value
									})),
									disabled: t
								})]
							}),
							/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "קטגוריה" }), /* @__PURE__ */ (0, x.jsx)("select", {
								value: p.decisionCategory,
								onChange: (e) => m((t) => ({
									...t,
									decisionCategory: e.target.value
								})),
								disabled: t,
								children: Rr.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
									value: e,
									children: jr(e)
								}, e))
							})] }),
							/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "השפעה חוזית אפשרית על לוח הזמנים" }), /* @__PURE__ */ (0, x.jsxs)("select", {
								value: p.scheduleImpact,
								onChange: (e) => m((t) => ({
									...t,
									scheduleImpact: e.target.value
								})),
								disabled: t,
								children: [
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "yes",
										children: "כן"
									}),
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "no",
										children: "לא"
									}),
									/* @__PURE__ */ (0, x.jsx)("option", {
										value: "unknown",
										children: "טרם הוכרע"
									})
								]
							})] }),
							/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "גורם אחראי" }), /* @__PURE__ */ (0, x.jsx)("input", {
								value: p.responsibleParty,
								onChange: (e) => m((t) => ({
									...t,
									responsibleParty: e.target.value
								})),
								disabled: t
							})] }),
							/* @__PURE__ */ (0, x.jsxs)("label", { children: [/* @__PURE__ */ (0, x.jsx)("span", { children: "גורם זכאי" }), /* @__PURE__ */ (0, x.jsx)("input", {
								value: p.beneficiary,
								onChange: (e) => m((t) => ({
									...t,
									beneficiary: e.target.value
								})),
								disabled: t
							})] }),
							/* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								className: "contractsPrimary",
								disabled: !_ || !v || t,
								onClick: () => S("correct"),
								children: "שמור תיקון ואשר"
							})
						]
					})
				]
			}) : /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsRelationshipReviewedState",
				role: "status",
				children: [
					/* @__PURE__ */ (0, x.jsx)("strong", { children: Mr(e.reviewStatus) }),
					e.reviewReason && /* @__PURE__ */ (0, x.jsx)("p", { children: e.reviewReason }),
					e.reviewedAt && /* @__PURE__ */ (0, x.jsx)("time", {
						dateTime: e.reviewedAt,
						children: Fr(e.reviewedAt)
					})
				]
			})
		]
	});
}
function di({ status: e, lineageStatus: t, result: n, autoReviewStatus: r, autoReviewResult: i, autoReviewError: a = "", autoReviewBusy: o = !1, relationshipPendingCount: s = 0, error: c = "", generationBusy: l = !1, reviewBusyId: u = "", onGenerate: d, onAutoReview: f, onSplit: p, onMerge: m, onReview: h }) {
	let [g, _] = (0, b.useState)([]), v = Number(n?.metrics?.pendingRelationshipCount ?? s ?? 0), y = Number(n?.metrics?.currentDecisionCount || 0), S = Number(n?.lineage?.metrics?.activeDecisionCount ?? y), C = Number(n?.metrics?.proposedCount || 0), w = !!(t?.ready && n?.lineage?.gates?.splitEnabled && n?.lineage?.gates?.mergeEnabled), T = new Map((n?.items || []).map((e) => [e.decisionId, e])), E = g.map((e) => T.get(e)).filter(Boolean), D = !!(e?.ready && n?.workspace?.workspaceId && v === 0 && y === 0 && !l), O = !!(r?.ready && C > 0 && !l && !o && !u), ee = i?.plan?.metrics;
	function k(e) {
		_((t) => t.includes(e.decisionId) ? t.filter((t) => t !== e.decisionId) : t.length < 10 ? [...t, e.decisionId] : t);
	}
	function A(e) {
		m(e);
	}
	return /* @__PURE__ */ (0, x.jsxs)("section", {
		className: "contractsPanel contractsDecisionsPanel",
		"aria-labelledby": "contracts-decisions-title",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsSectionHeader",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
					/* @__PURE__ */ (0, x.jsx)("p", {
						className: "contractsEyebrow",
						children: "סוכן ההחלטות בחוזים · R4.2B + R4.2C"
					}),
					/* @__PURE__ */ (0, x.jsx)("h2", {
						id: "contracts-decisions-title",
						children: "4. החלטות חוזיות מנורמלות"
					}),
					/* @__PURE__ */ (0, x.jsx)("p", { children: "הסוכן מאחד סעיפים קשורים להצעה אחת; הסוקר יכול לאשר, לתקן, לפצל או למזג, וכל פעולה נשמרת עם ראיות ויוחסין בלתי־ניתנים לדריסה." })
				] }), /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "contractsWorkspaceSaveState",
					role: "status",
					children: [/* @__PURE__ */ (0, x.jsx)("span", {
						className: y > 0 ? "contractsPlanReady" : "contractsDryBadge",
						children: y > 0 ? `${y} החלטות שמורות ב־KAPAIM` : "טרם נוצרו הצעות החלטה"
					}), /* @__PURE__ */ (0, x.jsx)("span", {
						className: "contractsDryBadge",
						children: "ללא הכרעת סתירות · ללא כתיבה ללוח הזמנים"
					})]
				})]
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsRelationshipBoundary is-semantic",
				role: "note",
				children: "R4.2B משתמש רק בסעיפים ובקשרים השמורים. R4.2C אינו קורא שוב למודל: פיצול ומיזוג הם פעולות סוקר אטומיות בלבד. אף אחד מהשלבים אינו בוחר הוראה גוברת, מחשב מועד ביצוע או כותב ללוח הזמנים."
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: w ? "contractsMessage is-success" : "contractsMessage is-warning",
				role: "status",
				children: w ? "R4.2C פעיל: אפשר לפצל החלטה או לבחור 2–10 החלטות למיזוג. כל קישור יוחסין נשמר ב־KAPAIM." : "פעולות הפיצול והמיזוג יופיעו לאחר הפעלת מיגרציית R4.2C בצד השרת."
			}),
			v > 0 ? /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsMessage is-warning",
				role: "status",
				children: [
					"לפני יצירת החלטות יש לעבור על ",
					v,
					" הצעות הקשר שנותרו למעלה. לאחר ההחלטה האחרונה הכפתור ייפתח אוטומטית."
				]
			}) : /* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsMessage is-success",
				role: "status",
				children: "סקירת הקשרים הושלמה. אפשר ליצור ולשמור את הצעות ההחלטה המנורמלות."
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsRelationshipActions",
				children: [/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					className: "contractsPrimary",
					disabled: !D,
					onClick: d,
					children: l ? "מנרמל ושומר את כל הצעות ההחלטה…" : y > 0 ? "הצעות ההחלטה כבר שמורות" : "צור ושמור הצעות החלטה"
				}), /* @__PURE__ */ (0, x.jsx)("p", { children: e?.applyApproved ? e?.modelConfigured ? v > 0 ? "היצירה נעולה עד שכל קשר נשמר כאישור, תיקון או דחייה." : y > 0 ? "הרצה חוזרת אינה קוראת שוב למודל ואינה מחליפה החלטות שכבר נשמרו." : "היצירה אטומית: אם הצעה אחת אינה תקינה, לא תישמר תוצאה חלקית." : "מפתח המודל אינו מוגדר בצד השרת." : "הפעלת R4.2B המקומית או המיגרציה עדיין אינן זמינות." })]
			}),
			y > 0 && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsRelationshipActions contractsDecisionAutoReviewActions",
				children: [/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					className: "contractsPrimary",
					disabled: !O,
					onClick: f,
					children: o ? "בודק כל החלטה בבדיקה עצמאית…" : C > 0 ? "בדוק ואשר אוטומטית החלטות בטוחות" : "אין החלטות שממתינות לסקירה"
				}), /* @__PURE__ */ (0, x.jsx)("p", { children: "בודק עצמאי מאמת כל החלטה מול ראיות המקור. רק הסכמה בביטחון של 98% ומעלה עוברת אישור; כל ספק, פער מספרי או סיווג זמן חסר נשאר לסקירה אנושית. אין דחייה, תיקון או מסירה אוטומטית ל־Indicator." })]
			}),
			!r?.applyApproved && y > 0 && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsMessage is-warning",
				role: "status",
				children: "מסלול R4.2B.1 לאישור אוטומטי בטוח עדיין אינו זמין בתהליך השרת או ב־KAPAIM."
			}),
			a && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsMessage is-error",
				role: "alert",
				children: a
			}),
			ee && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsClauseMetrics",
				"aria-label": "מדדי אישור אוטומטי של החלטות",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "נבדקו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: ee.inputPendingCount || 0 })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "אושרו אוטומטית" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: i.autoReview?.approvedCount || 0 })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "נשארו לסקירה אנושית" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: i.autoReview?.humanReviewRequiredCount || 0 })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "קריאות לבודק" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: ee.modelCallCount || 0 })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "קבוצות בדיקה שנכשלו בבטחה" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: ee.failedBatchCount || 0 })] }),
					/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "כתיבות ללוח הזמנים" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: ee.scheduleWriteCount || 0 })] })
				]
			}),
			c && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsMessage is-error",
				role: "alert",
				children: c
			}),
			n && y > 0 && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
				/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "contractsClauseMetrics",
					"aria-label": "מדדי החלטות חוזיות שמורות",
					children: [
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "החלטות פעילות" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: S })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "ממתינות לסקירה" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: C })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "אושרו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: n.metrics?.approvedCount || 0 })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "תוקנו ואושרו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: n.metrics?.correctedCount || 0 })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "נדחו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: n.metrics?.rejectedCount || 0 })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "סומנו כלא פתורות" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: n.metrics?.unresolvedCount || 0 })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "מקורות שפוצלו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: n.lineage?.metrics?.splitParentCount || 0 })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "מקורות שמוזגו" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: n.lineage?.metrics?.mergedSourceCount || 0 })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "קישורי יוחסין שמורים" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: n.lineage?.metrics?.lineageLinkCount || 0 })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "כתיבות ללוח הזמנים" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: n.metrics?.scheduleWriteCount || 0 })] })
					]
				}),
				w && E.length > 0 && E.length < 2 && /* @__PURE__ */ (0, x.jsx)("div", {
					className: "contractsMessage is-warning",
					role: "status",
					children: "נבחרה החלטה אחת למיזוג. יש לבחור לפחות החלטה נוספת."
				}),
				w && E.length >= 2 && /* @__PURE__ */ (0, x.jsx)(li, {
					items: E,
					busy: u === "lineage:merge",
					onCancel: () => _([]),
					onMerge: A
				}, E.map((e) => e.decisionId).join(":")),
				/* @__PURE__ */ (0, x.jsx)("div", {
					className: "contractsDecisionList",
					children: (n.items || []).map((e) => /* @__PURE__ */ (0, x.jsx)(ui, {
						item: e,
						busy: u === e.decisionId || u === `lineage:${e.decisionId}` || u === "lineage:merge",
						lineageEnabled: w,
						selectedForMerge: g.includes(e.decisionId),
						onToggleMerge: k,
						onSplit: p,
						onReview: h
					}, e.decisionId))
				}),
				(n.lineage?.links || []).length > 0 && /* @__PURE__ */ (0, x.jsxs)("section", {
					className: "contractsDecisionLineageHistory",
					"aria-labelledby": "contracts-lineage-history-title",
					children: [/* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsSectionHeader",
						children: /* @__PURE__ */ (0, x.jsxs)("div", { children: [
							/* @__PURE__ */ (0, x.jsx)("p", {
								className: "contractsEyebrow",
								children: "R4.2C · יומן יוחסין שמור"
							}),
							/* @__PURE__ */ (0, x.jsx)("h3", {
								id: "contracts-lineage-history-title",
								children: "פיצולים ומיזוגים"
							}),
							/* @__PURE__ */ (0, x.jsx)("p", { children: "כל חץ הוא רשומת קשר עצמאית בגרף החוזי, עם סוקר, זמן ונימוק." })
						] })
					}), /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsDecisionLineageLinks",
						children: (n.lineage.links || []).map((e) => {
							let t = T.get(e.sourceDecisionId), n = T.get(e.targetDecisionId);
							return /* @__PURE__ */ (0, x.jsxs)("article", { children: [
								/* @__PURE__ */ (0, x.jsx)("strong", { children: er(e.relationshipType) }),
								/* @__PURE__ */ (0, x.jsxs)("p", { children: [
									t?.titleHe || e.sourceDecisionId,
									" ← ",
									n?.titleHe || e.targetDecisionId
								] }),
								/* @__PURE__ */ (0, x.jsxs)("small", { children: [
									e.reviewReason,
									" · ",
									Fr(e.reviewedAt)
								] })
							] }, e.relationshipId);
						})
					})]
				})
			] })
		]
	});
}
function fi({ item: e }) {
	return /* @__PURE__ */ (0, x.jsxs)("article", {
		className: `contractsScheduleProjectionCard is-${e.handoffStatus}`,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: Cr(e.handoffStatus) }), /* @__PURE__ */ (0, x.jsx)("h3", { children: e.titleHe })] }), /* @__PURE__ */ (0, x.jsx)("span", { children: e.reviewStatus || Mr(e.reviewStatusCode) })] }),
			/* @__PURE__ */ (0, x.jsx)("p", { children: e.summaryHe }),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsRelationshipMeta",
				children: [
					/* @__PURE__ */ (0, x.jsx)("i", { children: e.categoryHe || jr("other") }),
					/* @__PURE__ */ (0, x.jsx)("i", { children: e.indicatorSuitability || "נדרשת בדיקה" }),
					/* @__PURE__ */ (0, x.jsx)("i", { children: Pr(e.timing?.kind || "none") })
				]
			}),
			/* @__PURE__ */ (0, x.jsx)("ul", {
				className: "contractsScheduleProjectionBlockers",
				children: (e.reasonCodes || []).map((e) => /* @__PURE__ */ (0, x.jsx)("li", { children: Sr(e) }, e))
			}),
			e.sourceEvidence?.length > 0 && /* @__PURE__ */ (0, x.jsxs)("details", {
				className: "contractsRelationshipEvidence",
				children: [/* @__PURE__ */ (0, x.jsx)("summary", { children: "הצג ראיות מקור מדויקות" }), /* @__PURE__ */ (0, x.jsx)("div", {
					className: "contractsScheduleAuditEvidence",
					children: e.sourceEvidence.map((t, n) => /* @__PURE__ */ (0, x.jsxs)("blockquote", { children: [/* @__PURE__ */ (0, x.jsxs)("small", { children: [
						"סעיף ",
						t.clauseKey || "ללא מספר",
						" · עמודים ",
						t.pageStart || "?",
						t.pageEnd && t.pageEnd !== t.pageStart ? `–${t.pageEnd}` : ""
					] }), /* @__PURE__ */ (0, x.jsx)("p", { children: t.excerpt })] }, `${t.clauseId || e.decisionId}:${n}`))
				})]
			})
		]
	});
}
function pi({ status: e, result: t, error: n = "", busy: r = !1, disabled: i = !1, onRun: a }) {
	let o = t?.metrics || {}, s = (t?.items || []).filter((e) => e.handoffStatus === "suitable"), c = (t?.items || []).filter((e) => e.handoffStatus === "requires_review"), l = (t?.items || []).filter((e) => e.handoffStatus === "not_suitable"), u = !!(e?.ready && e?.mode === "indicator_handoff_read_only");
	return /* @__PURE__ */ (0, x.jsxs)("section", {
		className: "contractsPanel contractsScheduleProjectionPanel",
		"aria-labelledby": "contracts-indicator-handoff-title",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsSectionHeader",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
					/* @__PURE__ */ (0, x.jsx)("p", {
						className: "contractsEyebrow",
						children: "מסירת החלטות לסוכן Indicator · R5"
					}),
					/* @__PURE__ */ (0, x.jsx)("h2", {
						id: "contracts-indicator-handoff-title",
						children: "5. ערכת החלטות ל־Indicator"
					}),
					/* @__PURE__ */ (0, x.jsx)("p", { children: "סוכן החוזים קובע רק אילו החלטות חוזיות מתאימות להמשך טיפול. סוכן Indicator יקבע בהמשך פרויקט, יעד, פעילות, חישובי תאריך וכל כתיבה ללוח הזמנים." })
				] }), /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "contractsWorkspaceSaveState",
					role: "status",
					children: [/* @__PURE__ */ (0, x.jsx)("span", {
						className: "contractsPlanReady",
						children: "ערכת מסירה לקריאה בלבד"
					}), /* @__PURE__ */ (0, x.jsx)("span", {
						className: "contractsDryBadge",
						children: "אפס כתיבות · ללא שיבוץ בלוח הזמנים"
					})]
				})]
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsRelationshipBoundary is-semantic",
				role: "note",
				children: "הסיווג נגזר מן ההחלטה השמורה שכבר עברה סקירה: מתאימה ל־Indicator, אינה מתאימה, או דורשת השלמת סקירה. אין טבלת אמת נוספת ואין שכפול של ההחלטה החוזית."
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "contractsRelationshipActions",
				children: [/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					className: "contractsPrimary",
					disabled: !u || i,
					onClick: a,
					children: r ? "טוען ערכת מסירה…" : "טען את ערכת המסירה ל־Indicator"
				}), /* @__PURE__ */ (0, x.jsx)("p", { children: "הערכה משתמשת רק באמת החוזית השמורה. היא אינה קוראת פעילויות, אינה דורשת מיפוי פרויקט ואינה מפעילה את מנוע Schedule." })]
			}),
			!u && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsMessage is-warning",
				role: "status",
				children: "ערכת המסירה של R5 טרם הופעלה בתהליך השרת הנוכחי. יש להפעיל מחדש את השרת לאחר עדכון הקוד."
			}),
			n && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsMessage is-error",
				role: "alert",
				children: n
			}),
			t && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
				/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "contractsClauseMetrics contractsScheduleProjectionMetrics",
					children: [
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "כל ההחלטות הנוכחיות" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: o.currentDecisionCount || 0 })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "מתאימות ל־Indicator" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: o.suitableCount || 0 })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "אינן מתאימות" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: o.notSuitableCount || 0 })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "דורשות סקירה" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: o.requiresReviewCount || 0 })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "קריאות למודל" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: o.modelCallCount || 0 })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "כתיבות אמת חוזית" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: o.contractTruthWriteCount || 0 })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "כתיבות ללוח הזמנים" }), /* @__PURE__ */ (0, x.jsx)("strong", { children: o.scheduleWriteCount || 0 })] })
					]
				}),
				/* @__PURE__ */ (0, x.jsx)("div", {
					className: "contractsMessage is-success",
					role: "status",
					children: "ערכת המסירה הושלמה מתוך ההחלטות השמורות. סוכן החוזים לא בחר פרויקט, יעד או פעילות ולא כתב שורת Schedule."
				}),
				/* @__PURE__ */ (0, x.jsxs)("section", {
					className: "contractsScheduleAuditSection",
					"aria-labelledby": "contracts-indicator-suitable-title",
					children: [/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsSectionHeader",
						children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h3", {
							id: "contracts-indicator-suitable-title",
							children: "החלטות מתאימות למסירה ל־Indicator"
						}), /* @__PURE__ */ (0, x.jsx)("p", { children: "אלו החלטות שנבדקו, סומנו כבעלות השפעה רלוונטית ואין בהן סתירה פתוחה. ה־Indicator יחליט לבדו אם וכיצד לשבץ אותן." })] }), /* @__PURE__ */ (0, x.jsxs)("span", {
							className: "contractsPlanReady",
							children: [s.length, " החלטות"]
						})]
					}), /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsScheduleProjectionList",
						children: s.map((e) => /* @__PURE__ */ (0, x.jsx)(fi, { item: e }, e.decisionId))
					})]
				}),
				/* @__PURE__ */ (0, x.jsxs)("section", {
					className: "contractsScheduleAuditSection",
					"aria-labelledby": "contracts-indicator-review-title",
					children: [/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsSectionHeader",
						children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h3", {
							id: "contracts-indicator-review-title",
							children: "החלטות הדורשות השלמת סקירה חוזית"
						}), /* @__PURE__ */ (0, x.jsx)("p", { children: "רק כאן נדרשת פעולה נוספת בסוכן החוזים. אין צורך במיפוי או בשיבוץ ללוח הזמנים." })] }), /* @__PURE__ */ (0, x.jsxs)("span", {
							className: "contractsDryBadge",
							children: [c.length, " החלטות"]
						})]
					}), c.length ? /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsScheduleProjectionList",
						children: c.map((e) => /* @__PURE__ */ (0, x.jsx)(fi, { item: e }, e.decisionId))
					}) : /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsMessage is-success",
						role: "status",
						children: "אין החלטות שממתינות להכרעת התאמה ל־Indicator."
					})]
				}),
				/* @__PURE__ */ (0, x.jsxs)("details", {
					className: "contractsRelationshipEvidence",
					children: [/* @__PURE__ */ (0, x.jsxs)("summary", { children: [
						"הצג ",
						l.length,
						" החלטות שאינן מתאימות למסירה"
					] }), /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsScheduleProjectionList",
						children: l.map((e) => /* @__PURE__ */ (0, x.jsx)(fi, { item: e }, e.decisionId))
					})]
				})
			] })
		]
	});
}
function mi() {
	let [e, t] = (0, b.useState)(null), n = (0, b.useRef)(!1), r = (0, b.useRef)(!0), i = (0, b.useRef)(!1), [a, o] = (0, b.useState)(null), [s, c] = (0, b.useState)(null), [l, u] = (0, b.useState)(""), [d, f] = (0, b.useState)(null), [p, m] = (0, b.useState)(""), [h, g] = (0, b.useState)([]), [_, v] = (0, b.useState)(null), [y, S] = (0, b.useState)(""), [C, w] = (0, b.useState)([]), [T, E] = (0, b.useState)(null), [D, O] = (0, b.useState)(""), [ee, k] = (0, b.useState)(null), [A, j] = (0, b.useState)(null), [M, N] = (0, b.useState)(""), [P, F] = (0, b.useState)(null), [I, L] = (0, b.useState)(null), [R, z] = (0, b.useState)(null), [B, V] = (0, b.useState)(""), [H, te] = (0, b.useState)(null), [ne, re] = (0, b.useState)(null), [ie, ae] = (0, b.useState)(""), [oe, se] = (0, b.useState)(null), [ce, le] = (0, b.useState)(null), [ue, de] = (0, b.useState)(null), [fe, pe] = (0, b.useState)(""), [me, he] = (0, b.useState)(null), [ge, _e] = (0, b.useState)(null), [ve, ye] = (0, b.useState)(""), [be, xe] = (0, b.useState)(null), [Se, Ce] = (0, b.useState)(null), [we, Te] = (0, b.useState)(""), [U, Ee] = (0, b.useState)(""), [De, Oe] = (0, b.useState)(null), [ke, Ae] = (0, b.useState)(""), [je, W] = (0, b.useState)("idle"), [Me, Ne] = (0, b.useState)(""), [Pe, Fe] = (0, b.useState)(null), [Ie, Le] = (0, b.useState)(null), [Re, ze] = (0, b.useState)(Ir), [Be, Ve] = (0, b.useState)(Lr), [He, Ue] = (0, b.useState)("אולם תצוגה הרצליה"), [We, Ge] = (0, b.useState)(null), [Ke, qe] = (0, b.useState)(null), [Je, Ye] = (0, b.useState)("clauses"), [Xe, Ze] = (0, b.useState)({}), [Qe, $e] = (0, b.useState)(""), [et, tt] = (0, b.useState)(""), [nt, rt] = (0, b.useState)(""), [it, at] = (0, b.useState)(null), [ot, st] = (0, b.useState)(null), [G, K] = (0, b.useState)(""), [ct, lt] = (0, b.useState)(""), ut = (0, b.useRef)(0), dt = (0, b.useRef)(null), ft = (0, b.useRef)(null), pt = (0, b.useRef)(null), mt = (0, b.useRef)(""), ht = (0, b.useRef)(0), gt = (0, b.useRef)(""), _t = (0, b.useRef)(!1);
	async function vt(e, i = "explicit", a = !1) {
		if (n.current) return;
		n.current = !0, K("automatic"), lt(""), t({
			workspaceId: e,
			step: i,
			status: "running"
		});
		let o = async () => {
			if (a) {
				let t = await J(`/api/contracts/clauses/workspaces/${e}`, { timeoutMs: 6e4 });
				r.current && (qe(t.preview), Ee(e));
			}
			(await kn({
				workspaceId: e,
				nextStep: i,
				request: J,
				cancelled: () => !r.current,
				saveCheckpoint(e) {
					e ? localStorage.setItem("bidoc.contracts.automatic.v1", JSON.stringify(e)) : localStorage.removeItem("bidoc.contracts.automatic.v1");
				},
				onProgress(e) {
					if (!r.current) return;
					t((t) => ({
						...t,
						...e
					}));
					let n = e.response;
					n?.relationships && k(n.relationships), n?.relationshipReview && z(n.relationshipReview), n?.decisionReview && de(n.decisionReview), n?.handoff && Ce(n.handoff);
				}
			})).completed && r.current && (t((e) => ({
				...e,
				status: "completed"
			})), Ae("העיבוד האוטומטי הסתיים. ההמלצות והממצאים נשמרו; תנאים שתלויים באירוע עתידי יישארו ממתינים לאסמכתה."));
		};
		try {
			navigator.locks ? await navigator.locks.request(`contracts-automatic:${e}`, o) : await o();
		} catch (e) {
			r.current && (t((e) => ({
				...e,
				status: "failed"
			})), lt(q(e)));
		} finally {
			n.current = !1, r.current && K("");
		}
	}
	(0, b.useEffect)(() => (r.current = !0, () => {
		r.current = !1;
	}), []), (0, b.useEffect)(() => {
		if (!_?.ready || i.current) return;
		i.current = !0;
		let e = On(localStorage);
		e && (Ee(e.workspaceId), vt(e.workspaceId, e.nextStep, !0));
	}, [_?.ready]);
	function yt(e) {
		return !!(e && e.epoch === ut.current && e.workspaceId === mt.current);
	}
	function bt() {
		dt.current && clearTimeout(dt.current), dt.current = null;
	}
	function xt(e) {
		if (!yt(e) || _t.current) return;
		bt();
		let t = Math.max(0, e.readyAt - Date.now());
		dt.current = setTimeout(() => {
			dt.current = null, St();
		}, t);
	}
	async function St() {
		if (ft.current || _t.current) return;
		let e = pt.current;
		if (!yt(e)) {
			pt.current = null;
			return;
		}
		if (pt.current = null, e.snapshot === gt.current) {
			W("saved"), Ne("");
			return;
		}
		let t = ht.current;
		ft.current = e, W("saving"), Ne("");
		try {
			let n = await J(`/api/contracts/workspaces/${e.workspaceId}/draft`, {
				method: "PUT",
				body: {
					...e.payload,
					expectedRevision: t
				}
			}), r = Number(n.saved?.revision);
			if (!Number.isSafeInteger(r) || r <= t) {
				let e = /* @__PURE__ */ Error("The saved draft revision is invalid.");
				throw e.code = "contracts_workspace_response_invalid", e;
			}
			if (yt(e)) {
				ht.current = r, gt.current = e.snapshot, Oe((t) => t?.workspaceId === e.workspaceId ? {
					...t,
					draft: {
						...t.draft || {},
						...e.payload,
						revision: r,
						updatedAt: n.saved?.updatedAt || (/* @__PURE__ */ new Date()).toISOString(),
						reviewedCount: n.saved?.reviewedCount,
						approvedCount: n.saved?.approvedCount,
						rejectedCount: n.saved?.rejectedCount
					}
				} : t);
				let t = pt.current;
				yt(t) && t.snapshot !== e.snapshot ? W("pending") : W("saved"), Ot();
			}
		} catch (t) {
			if (yt(e) && (t?.status === 409 || t?.code === "contracts_workspace_draft_stale")) {
				_t.current = !0, ut.current += 1, pt.current = null, bt();
				try {
					Wt((await J(`/api/contracts/workspaces/${e.workspaceId}`)).workspace, "", { autosaveConflictMessage: "הטיוטה השתנתה בחלון אחר. נטענה הגרסה העדכנית מהשרת; השינויים המקומיים שלא נשמרו לא הוחלו ולא דרסו החלטות חדשות יותר." });
				} catch {
					W("conflict"), Ne("זוהתה טיוטה חדשה יותר ולא בוצעה דריסה. לא ניתן היה לטעון אותה כעת; יש לפתוח מחדש את החוזה השמור לפני עריכה נוספת.");
				}
			} else yt(e) && (W("error"), Ne(q(t)));
		} finally {
			ft.current === e && (ft.current = null);
			let t = pt.current;
			yt(t) && !_t.current && xt(t);
		}
	}
	(0, b.useEffect)(() => {
		J("/api/contracts/review/status").then(o).catch((e) => lt(q(e))), J("/api/contracts/activity-mapping/status").then(c).catch((e) => u(q(e))), J("/api/contracts/workspaces/status").then((e) => {
			f(e), e.ready && Ot(e);
		}).catch((e) => m(q(e))), J("/api/contracts/clauses/status").then((e) => {
			v(e), e.ready && kt(e);
		}).catch((e) => S(q(e))), J("/api/contracts/relationships/status").then(E).catch((e) => O(q(e))), J("/api/contracts/relationships/semantic/status").then(j).catch((e) => N(q(e))), J("/api/contracts/relationships/review/status").then(L).catch((e) => V(q(e))), J("/api/contracts/relationships/auto-review/status").then(te).catch((e) => ae(q(e))), J("/api/contracts/decisions/status").then(se).catch((e) => pe(q(e))), J("/api/contracts/decisions/auto-review/status").then(he).catch((e) => ye(q(e))), J("/api/contracts/decisions/lineage/status").then(le).catch((e) => pe(q(e))), J("/api/contracts/decisions/indicator-handoff/status").then(xe).catch((e) => Te(q(e)));
	}, []), (0, b.useEffect)(() => {
		if (!d?.ready || !/^[0-9a-f-]{36}$/iu.test(Re.trim())) return;
		let e = setTimeout(() => Ot(), 350);
		return () => clearTimeout(e);
	}, [Re, d?.ready]), (0, b.useEffect)(() => {
		let e = setTimeout(() => kt(), 350);
		return () => clearTimeout(e);
	}, []), (0, b.useEffect)(() => {
		n.current || !I?.ready || !U || Nt(U);
	}, [U, I?.ready]), (0, b.useEffect)(() => {
		n.current || !oe?.applyApproved || !U || Pt(U);
	}, [
		U,
		oe?.applyApproved,
		ce?.ready
	]), (0, b.useEffect)(() => {
		Ce(null), Te(""), re(null), ae(""), _e(null), ye("");
	}, [U]), (0, b.useEffect)(() => {
		if (!d?.ready || !De?.workspaceId || !We || !et || !nt || _t.current) return;
		let e = Jr({
			decisions: Xe,
			reviewReason: Qe,
			batchId: et,
			reviewedAt: nt,
			mappingDraft: Pe
		}), t = Yr(e), n = ft.current;
		if (t === gt.current && !yt(n)) {
			pt.current = null, bt(), W(De.draft ? "saved" : "idle"), Ne("");
			return;
		}
		let r = {
			epoch: ut.current,
			workspaceId: De.workspaceId,
			payload: e,
			snapshot: t,
			readyAt: Date.now() + 700
		};
		return pt.current = r, W("pending"), Ne(""), xt(r), bt;
	}, [
		Xe,
		Qe,
		et,
		nt,
		Pe,
		We?.document?.documentVersionId,
		De?.workspaceId,
		d?.ready
	]), (0, b.useEffect)(() => () => {
		ut.current += 1, pt.current = null, bt();
	}, []);
	let Ct = We?.candidates?.length || 0, wt = We?.document?.documentVersionId || "", Tt = (0, b.useMemo)(() => Object.values(Xe).filter((e) => e.action === "approve").length, [Xe]), Et = Ct - Tt, Dt = jn(it?.plan);
	async function Ot(e = d) {
		if (!(!e?.ready || !/^[0-9a-f-]{36}$/iu.test(Re.trim()))) try {
			g((await J(`/api/contracts/workspaces?${new URLSearchParams({
				sourceProjectId: Re.trim(),
				limit: "50"
			})}`)).items || []), m("");
		} catch (e) {
			g([]), m(q(e));
		}
	}
	async function kt() {
		try {
			w((await J(`/api/contracts/clauses/workspaces?${new URLSearchParams({
				sourceProjectId: Ir,
				limit: "50"
			})}`)).items || []), S("");
		} catch (e) {
			w([]), S(q(e));
		}
	}
	async function At(e) {
		K("open-clause-workspace"), S("");
		try {
			let t = await J(`/api/contracts/clauses/workspaces/${e}`, { timeoutMs: 6e4 });
			qe(t.preview), Ye("clauses"), Ee(t.workspace?.workspaceId || e), k(null), F(null), N(""), z(null), V(""), de(null), pe(""), _e(null), ye(""), Ce(null), Te(""), Le(null), Ue(t.workspace?.projectSite || ""), Ae("תוצאת סוכן החוזים נטענה מהשמירה ללא קריאה חוזרת למודל וללא המתנה לחילוץ."), lt(""), T?.ready && await jt(t.workspace?.workspaceId || e);
		} catch (e) {
			S(q(e));
		} finally {
			K("");
		}
	}
	async function jt(e) {
		if (!(!T?.ready || !e)) try {
			k(await J(`/api/contracts/relationships/workspaces/${e}`, { timeoutMs: 6e4 })), O("");
		} catch (e) {
			k(null), O(q(e));
		}
	}
	async function Mt() {
		if (!U) return O("יש לפתוח תחילה חילוץ סעיפים שמור.");
		if (!T?.ready) return O("שמירת קשרי R4.0 עדיין אינה מופעלת בשרת.");
		K("relationships-persist"), O("");
		try {
			k(await J(`/api/contracts/relationships/workspaces/${U}/explicit`, {
				method: "POST",
				timeoutMs: 6e4
			}));
		} catch (e) {
			O(q(e));
		} finally {
			K("");
		}
	}
	async function Nt(e) {
		if (!(!I?.ready || !e)) try {
			z(await J(`/api/contracts/relationships/workspaces/${e}/semantic-review`, { timeoutMs: 6e4 })), V("");
		} catch (e) {
			z(null), V(q(e));
		}
	}
	async function Pt(e) {
		if (!(!oe?.applyApproved || !e)) try {
			de(await J(ce?.ready ? `/api/contracts/decisions/workspaces/${e}/lineage` : `/api/contracts/decisions/workspaces/${e}`, { timeoutMs: 6e4 })), pe(""), Ce(null);
		} catch (e) {
			de(null), pe(q(e));
		}
	}
	async function Ft() {
		if (!U) return Te("יש לפתוח תחילה חילוץ סעיפים שמור.");
		if (!be?.ready) return Te("ערכת המסירה ל־Indicator עדיין אינה מופעלת בתהליך השרת הנוכחי.");
		K("indicator-handoff"), Te(""), Ce(null);
		try {
			Ce(await J(`/api/contracts/decisions/workspaces/${U}/indicator-handoff`, { timeoutMs: 9e4 }));
		} catch (e) {
			Te(q(e));
		} finally {
			K("");
		}
	}
	async function It() {
		if (!U) return N("יש לפתוח תחילה חילוץ סעיפים שמור.");
		if (!A?.ready) return N("תצוגת קשרי R4.1 עדיין אינה מופעלת או שמפתח המודל אינו מוגדר בשרת.");
		K("semantic-relationships"), N(""), F(null);
		try {
			let e = await J(I?.ready ? `/api/contracts/relationships/workspaces/${U}/semantic-proposals` : `/api/contracts/relationships/workspaces/${U}/semantic-preview`, {
				method: "POST",
				body: {},
				timeoutMs: 21e4
			});
			e.analysis && e.review ? (F(e.analysis), z(e.review), V(""), oe?.applyApproved && await Pt(U)) : F(e);
		} catch (e) {
			N(q(e));
		} finally {
			K("");
		}
	}
	async function Lt(e, t, n) {
		if (!U || !e?.relationshipId) return V("הצעת הקשר השמורה אינה זמינה לסקירה.");
		K(`relationship-review:${e.relationshipId}`), V("");
		try {
			z(await J(`/api/contracts/relationships/workspaces/${U}/semantic-review/${e.relationshipId}`, {
				method: "POST",
				body: {
					expectedRevision: e.revision,
					action: t,
					reasonHe: n.reasonHe,
					...n.correction ? { correction: n.correction } : {}
				},
				timeoutMs: 6e4
			})), oe?.applyApproved && await Pt(U);
		} catch (e) {
			V(q(e)), e?.status === 409 && await Nt(U);
		} finally {
			K("");
		}
	}
	async function Rt() {
		if (!U) return ae("יש לפתוח תחילה חילוץ סעיפים שמור.");
		if (!H?.ready) return ae("מיגרציית R4.2A.1 לאישור אוטומטי עדיין אינה זמינה ב־KAPAIM.");
		K("relationship-auto-review"), ae(""), re(null);
		try {
			let e = await J(`/api/contracts/relationships/workspaces/${U}/semantic-auto-review`, {
				method: "POST",
				body: {},
				timeoutMs: 6e4
			});
			re(e), z(e.review), oe?.applyApproved && await Pt(U);
		} catch (e) {
			ae(q(e)), e?.status === 409 && await Nt(U);
		} finally {
			K("");
		}
	}
	async function zt() {
		if (!U) return pe("יש לפתוח תחילה חילוץ סעיפים שמור.");
		if (!oe?.ready) return pe("R4.2B עדיין אינו מופעל או שמפתח המודל אינו מוגדר בשרת.");
		if (Number(ue?.metrics?.pendingRelationshipCount || 0) > 0) return pe("יש לסיים תחילה את סקירת כל הקשרים השמורים.");
		K("decision-proposals"), pe("");
		try {
			de((await J(`/api/contracts/decisions/workspaces/${U}/proposals`, {
				method: "POST",
				body: {},
				timeoutMs: 27e4
			})).review), Ce(null);
		} catch (e) {
			pe(q(e)), e?.status === 409 && await Pt(U);
		} finally {
			K("");
		}
	}
	async function Bt() {
		if (!U) return ye("יש לפתוח תחילה חילוץ סעיפים שמור.");
		if (!me?.ready) return ye("R4.2B.1 עדיין אינו מופעל או שמפתח המודל אינו מוגדר בשרת.");
		if (!(Number(ue?.metrics?.proposedCount || 0) < 1)) {
			K("decision-auto-review"), ye(""), _e(null);
			try {
				_e(await J(`/api/contracts/decisions/workspaces/${U}/auto-review`, {
					method: "POST",
					body: {},
					timeoutMs: 3e5
				})), Ce(null), await Pt(U);
			} catch (e) {
				ye(q(e)), e?.status === 409 && await Pt(U);
			} finally {
				K("");
			}
		}
	}
	async function Vt(e, t, n) {
		if (!U || !e?.decisionId) return pe("הצעת ההחלטה השמורה אינה זמינה לסקירה.");
		K(`decision-review:${e.decisionId}`), pe("");
		try {
			de(await J(`/api/contracts/decisions/workspaces/${U}/review/${e.decisionId}`, {
				method: "POST",
				body: {
					expectedRevision: e.revision,
					action: t,
					reasonHe: n.reasonHe,
					...n.correction ? { correction: n.correction } : {}
				},
				timeoutMs: 6e4
			})), Ce(null);
		} catch (e) {
			pe(q(e)), e?.status === 409 && await Pt(U);
		} finally {
			K("");
		}
	}
	async function Ht(e, t) {
		if (!U || !e?.decisionId || !ce?.ready) return pe("פעולת הפיצול של R4.2C אינה זמינה כעת.");
		K(`decision-lineage:${e.decisionId}`), pe("");
		try {
			de(await J(`/api/contracts/decisions/workspaces/${U}/lineage/split/${e.decisionId}`, {
				method: "POST",
				body: t,
				timeoutMs: 6e4
			})), Ce(null);
		} catch (e) {
			pe(q(e)), e?.status === 409 && await Pt(U);
		} finally {
			K("");
		}
	}
	async function Ut(e) {
		if (!U || !ce?.ready) return pe("פעולת המיזוג של R4.2C אינה זמינה כעת.");
		K("decision-lineage:merge"), pe("");
		try {
			de(await J(`/api/contracts/decisions/workspaces/${U}/lineage/merge`, {
				method: "POST",
				body: e,
				timeoutMs: 6e4
			})), Ce(null);
		} catch (e) {
			pe(q(e)), e?.status === 409 && await Pt(U);
		} finally {
			K("");
		}
	}
	function Wt(e, t = "", { autosaveConflictMessage: n = "", preserveClausePreview: r = !1, preserveFile: i = !1 } = {}) {
		let a = e.extraction, o = qr(a, e.draft), s = Jr(o);
		bt(), ut.current += 1, pt.current = null, _t.current = !!n, mt.current = e.workspaceId, ht.current = Xr(e.draft), gt.current = Yr(s), W(n ? "conflict" : e.draft ? "saved" : "idle"), Ne(n), Ge(a), Ze(o.decisions), $e(o.reviewReason), tt(o.batchId), rt(o.reviewedAt), Fe(o.mappingDraft), ze(e.sourceProjectId || a.projectBinding?.projectId || Ir), Ve(e.scheduleProjectId || Lr), Ue(e.projectSite || a.projectBinding?.projectSite || ""), Oe(e), Ae(t), at(null), st(null), lt(""), r || qe(null), i || Le(null);
	}
	async function Gt(e) {
		K("open-workspace"), m("");
		try {
			Wt((await J(`/api/contracts/workspaces/${e}`)).workspace, "החוזה והחלטות הטיוטה נטענו ללא קריאה חדשה למודל.");
		} catch (e) {
			m(q(e));
		} finally {
			K("");
		}
	}
	function Kt(e, t) {
		Ze((n) => ({
			...n,
			[e]: {
				...n[e],
				...t
			}
		})), at(null), st(null);
	}
	function qt() {
		if (!We) return "יש להריץ חילוץ לפני סקירה.";
		if (Qe.trim().length < 10) return "נדרש נימוק סקירה כללי של לפחות 10 תווים.";
		for (let e of We.candidates || []) {
			let t = Xe[e.candidateKey];
			if (!t?.reason?.trim()) return "נדרש נימוק לכל החלטה.";
			if (t.action === "approve" && !t.gatesReviewed) return "יש לאשר במפורש שהחסמים נבדקו לכל מועמד שמקודם.";
			if (t.action === "approve" && e.conflictGroupId && !t.conflictReason.trim()) return "נדרש נימוק מפורש לפתרון סתירה.";
		}
		return "";
	}
	async function Jt() {
		if (!Ie) return lt("יש לבחור קובץ PDF.");
		K("extract"), lt(""), m(""), Ae(""), at(null), st(null);
		try {
			let e = await Hr(Ie), t = {
				filename: Ie.name,
				mediaType: "application/pdf",
				pdfBase64: e,
				mode: "dry_run",
				projectSelection: {
					projectId: Re.trim(),
					projectSite: He.trim(),
					selectedByUser: !0
				}
			}, n = d?.ready ? await J("/api/contracts/workspaces/extract", {
				method: "POST",
				timeoutMs: 3e5,
				body: {
					extractionRequest: t,
					scheduleProjectId: Be.trim()
				}
			}) : await J("/api/contracts/extract", {
				method: "POST",
				timeoutMs: 3e5,
				body: t
			}), r = n.extraction || n, i = qr(r, n.draft);
			if (d?.ready) {
				let e = n.reused ? "החוזה כבר היה שמור: החילוץ והטיוטה נטענו ללא קריאת מודל וללא עלות טוקנים נוספת." : "החוזה, ה-PDF ותוצאת החילוץ נשמרו. השינויים בהחלטות יישמרו אוטומטית.";
				Wt({
					...n.workspace,
					extraction: r,
					draft: n.draft || null
				}, e, {
					preserveClausePreview: !0,
					preserveFile: !0
				}), Ot();
			} else mt.current = "", ht.current = 0, gt.current = "", Oe(null), Ge(r), Ze(i.decisions), tt(i.batchId), rt(i.reviewedAt), $e(i.reviewReason), Fe(i.mappingDraft), Ae("השמירה הקבועה עדיין אינה מופעלת בשרת; החילוץ נשמר רק במסך הנוכחי.");
		} catch (e) {
			lt(q(e));
		} finally {
			K("");
		}
	}
	async function Yt() {
		if (!Ie) return lt("יש לבחור קובץ PDF.");
		if (!_?.ready) return lt("שמירת תוצאת סוכן החוזים עדיין אינה מופעלת בשרת.");
		K("clause-persist"), lt(""), Ae("");
		try {
			let e = await Hr(Ie), t = await J("/api/contracts/clauses/workspaces/extract", {
				method: "POST",
				timeoutMs: 3e5,
				body: {
					filename: Ie.name,
					mediaType: "application/pdf",
					pdfBase64: e,
					mode: "persist",
					projectSelection: {
						projectId: Re.trim(),
						projectSite: He.trim(),
						selectedByUser: !0
					}
				}
			});
			qe(t), Ye("clauses"), Ee(t.workspace?.workspaceId || ""), k(null), O(""), F(null), N(""), z(null), V(""), Ae(t.modelAvoided ? "החילוץ הזה כבר היה שמור ונטען מיד, ללא קריאה חוזרת למודל." : "ה־PDF וכל תוצאת סוכן החוזים נשמרו. מעכשיו אפשר לפתוח אותם מחדש ללא חילוץ חוזר."), kt();
			let n = t.workspace?.workspaceId;
			if (!n) throw Error("The saved contract did not return a workspace ID.");
			await vt(n);
		} catch (e) {
			lt(q(e));
		} finally {
			K("");
		}
	}
	async function Xt() {
		let e = qt();
		if (e) return lt(e);
		K("plan"), lt("");
		try {
			at(await J("/api/contracts/review/plan", {
				method: "POST",
				body: $r({
					extraction: We,
					decisions: Xe,
					reviewReason: Qe,
					batchId: et,
					reviewedAt: nt,
					sourceProjectId: Re,
					scheduleProjectId: Be
				})
			})), st(null);
		} catch (e) {
			lt(q(e));
		} finally {
			K("");
		}
	}
	async function Zt(e) {
		if (!it) return lt("יש להכין ולאמת את תוכנית הסקירה לפני השמירה או הקידום.");
		if (e !== Dt || e === An.blocked) return lt("תוכנית הסקירה אינה מוכנה לפעולה בטוחה.");
		let t = e === An.reviewOnly;
		K(t ? "save-review" : "commit"), lt("");
		try {
			let e = $r({
				extraction: We,
				decisions: Xe,
				reviewReason: Qe,
				batchId: et,
				reviewedAt: nt,
				sourceProjectId: Re,
				scheduleProjectId: Be
			});
			st(await J(t ? "/api/contracts/review/save" : "/api/contracts/review/commit", {
				method: "POST",
				body: t ? {
					...e,
					persistReview: !0
				} : {
					...e,
					commit: !0
				}
			}));
		} catch (e) {
			lt(q(e));
		} finally {
			K("");
		}
	}
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "contractsPage",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("header", {
				className: "contractsHero",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
					/* @__PURE__ */ (0, x.jsx)("p", {
						className: "contractsEyebrow",
						children: "סוכן חוזים · R3.2 + שלב 2 + שלב 3F + שלב 3F.1"
					}),
					/* @__PURE__ */ (0, x.jsx)("h1", { children: "חילוץ, סקירה וקישור עובדות חוזיות ללוח" }),
					/* @__PURE__ */ (0, x.jsx)("p", { children: "עובדות ומיפויי פעילות אינם משפיעים על מנוע הלו״ז לפני סקירה אנושית, פתרון חסמים וכתיבה אטומית מאושרת." })
				] }), /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "contractsModeStack",
					children: [
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: `contractsMode ${a?.applyApproved ? "is-ready" : "is-paused"}`,
							children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: a?.applyApproved ? "קידום עובדות פעיל" : "קידום עובדות מושבת" }), /* @__PURE__ */ (0, x.jsxs)("span", { children: ["שלב 2 · גרסת תשתית ", a?.migrationVersion || "—"] })]
						}),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: `contractsMode ${s?.reviewApplyApproved ? "is-ready" : "is-paused"}`,
							children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: s?.reviewApplyApproved ? "ביקורת מיפוי פעילה" : "ביקורת מיפוי לקריאה בלבד" }), /* @__PURE__ */ (0, x.jsxs)("span", { children: ["שלב 3F · גרסת תשתית ", s?.historyMigrationVersion || "—"] })]
						}),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: `contractsMode ${d?.ready ? "is-ready" : "is-paused"}`,
							children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: d?.ready ? "שמירת חוזים פעילה" : "שמירת חוזים ממתינה להפעלה" }), /* @__PURE__ */ (0, x.jsxs)("span", { children: ["שלב 3F.1 · גרסת תשתית ", d?.migrationVersion || "—"] })]
						}),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: `contractsMode ${_?.ready ? "is-ready" : "is-paused"}`,
							children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: _?.ready ? "שמירת כל סעיפי החוזה פעילה" : "שמירת כל הסעיפים ממתינה להפעלה" }), /* @__PURE__ */ (0, x.jsxs)("span", { children: ["R3.2 · גרסת תשתית ", _?.migrationVersion || "—"] })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("section", {
				className: "contractsPanel contractsWorkspacePanel contractsClauseWorkspacePanel",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsSectionHeader",
						children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h2", { children: "חוזי קייס־סטדי — כפיים" }), /* @__PURE__ */ (0, x.jsx)("p", { children: "אותם חוזים ציבוריים שמופיעים בבידוק כפיים. פתיחה טוענת סעיפים והחלטות חוזיות בלי העלאת PDF ובלי קריאה נוספת למודל." })] }), /* @__PURE__ */ (0, x.jsx)("span", {
							className: "contractsPlanReady",
							children: "קייס־סטדי כפיים"
						})]
					}),
					C.length === 0 && /* @__PURE__ */ (0, x.jsx)("p", {
						className: "contractsMappingEmpty",
						children: "אין עדיין חוזים ציבוריים בקייס־סטדי כפיים."
					}),
					C.length > 0 && /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsSavedList",
						"aria-label": "חוזי קייס־סטדי כפיים",
						children: C.map((e) => /* @__PURE__ */ (0, x.jsxs)("article", { children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
							/* @__PURE__ */ (0, x.jsx)("strong", { children: e.projectSite || e.filename }),
							/* @__PURE__ */ (0, x.jsxs)("span", { children: [
								e.filename,
								e.clauseCount == null ? "" : ` · ${e.clauseCount} רשומות`,
								e.pageCount == null ? "" : ` · ${e.pageCount} עמודים`
							] }),
							/* @__PURE__ */ (0, x.jsxs)("small", { children: ["נשמר ", Fr(e.createdAt)] }),
							/* @__PURE__ */ (0, x.jsx)("small", {
								dir: "ltr",
								children: e.documentVersionId
							})
						] }), /* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							disabled: !!G,
							onClick: () => At(e.workspaceId),
							children: G === "open-clause-workspace" ? "פותח…" : "פתח ללא חילוץ חוזר"
						})] }, e.workspaceId))
					}),
					y && /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsMessage is-error",
						role: "alert",
						children: y
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("section", {
				className: "contractsPanel contractsWorkspacePanel",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsSectionHeader",
						children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h2", { children: "חוזים שמורים — חילוץ קלאסי והמשך עבודה" }), /* @__PURE__ */ (0, x.jsx)("p", { children: "פתיחה מחדש אינה שולחת את ה-PDF למודל. כל גרסת מסמך נשמרת בנפרד והחלטות אינן מועתקות אוטומטית לגרסה חדשה." })] }), /* @__PURE__ */ (0, x.jsx)("span", {
							className: d?.ready ? "contractsPlanReady" : "contractsPlanBlocked",
							children: d?.ready ? "שמירה אוטומטית פעילה" : "שמירה קבועה מושבתת"
						})]
					}),
					!d?.ready && /* @__PURE__ */ (0, x.jsx)("p", {
						className: "contractsActivationNotice",
						children: p || "המיגרציה ודלי האחסון הפרטי עדיין לא הופעלו בשרת. אפשר להמשיך בחילוץ יבש, אך רענון הדף יאבד את הטיוטה."
					}),
					d?.ready && h.length === 0 && /* @__PURE__ */ (0, x.jsx)("p", {
						className: "contractsMappingEmpty",
						children: "אין עדיין חוזים שמורים לפרויקט MAIN הנבחר."
					}),
					d?.ready && h.length > 0 && /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsSavedList",
						"aria-label": "חוזים שמורים",
						children: h.map((e) => /* @__PURE__ */ (0, x.jsxs)("article", { children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
							/* @__PURE__ */ (0, x.jsx)("strong", { children: e.projectSite || e.filename }),
							/* @__PURE__ */ (0, x.jsxs)("span", { children: [
								e.filename,
								" · ",
								e.candidateCount,
								" מועמדים"
							] }),
							/* @__PURE__ */ (0, x.jsx)("small", { children: e.draft ? `${e.draft.reviewedCount}/${e.candidateCount} החלטות עם נימוק · נשמר ${Fr(e.draft.updatedAt)}` : `טרם נשמרה טיוטת החלטות · נוצר ${Fr(e.createdAt)}` }),
							/* @__PURE__ */ (0, x.jsxs)("small", { children: ["מזהה פרויקט לוח זמנים: ", /* @__PURE__ */ (0, x.jsx)("bdi", {
								dir: "ltr",
								children: e.scheduleProjectId || "לא שויך"
							})] }),
							/* @__PURE__ */ (0, x.jsx)("small", {
								dir: "ltr",
								children: e.documentVersionId
							})
						] }), /* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							disabled: !!G,
							onClick: () => Gt(e.workspaceId),
							children: G === "open-workspace" ? "פותח…" : "פתח והמשך"
						})] }, e.workspaceId))
					}),
					d?.ready && p && /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsMessage is-error",
						role: "alert",
						children: p
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("section", {
				className: "contractsPanel",
				children: [
					/* @__PURE__ */ (0, x.jsx)("h2", { children: "1. חוזה וקישור פרויקט" }),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsFieldGrid",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("label", { children: ["קובץ PDF", /* @__PURE__ */ (0, x.jsx)("input", {
								type: "file",
								accept: "application/pdf,.pdf",
								onChange: (e) => {
									Le(e.target.files?.[0] || null), qe(null), Ye("clauses"), Ee(""), k(null), O(""), F(null), N(""), z(null), V(""), de(null), pe(""), _e(null), ye(""), Ce(null), Te("");
								}
							})] }),
							/* @__PURE__ */ (0, x.jsxs)("label", { children: ["אתר / תיאור פרויקט", /* @__PURE__ */ (0, x.jsx)("input", {
								value: He,
								onChange: (e) => Ue(e.target.value)
							})] }),
							/* @__PURE__ */ (0, x.jsxs)("label", { children: ["מזהה פרויקט מקור ב־MAIN", /* @__PURE__ */ (0, x.jsx)("input", {
								dir: "ltr",
								value: Re,
								onChange: (e) => ze(e.target.value)
							})] }),
							/* @__PURE__ */ (0, x.jsxs)("label", { children: ["מזהה פרויקט לוח זמנים ב־KAPAIM", /* @__PURE__ */ (0, x.jsx)("input", {
								dir: "ltr",
								value: Be,
								onChange: (e) => Ve(e.target.value)
							})] })
						]
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsUploadActions",
						children: [/* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							className: "contractsPrimary",
							disabled: !!G || !_?.ready,
							onClick: Yt,
							children: G === "clause-persist" ? "מפרק, מעשיר ושומר את כל סעיפי החוזה…" : G === "automatic" ? "מעבד את החוזה אוטומטית…" : "העלה חוזה והפעל עיבוד אוטומטי מלא"
						}), /* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							className: "contractsSecondary",
							disabled: !!G,
							onClick: Jt,
							children: G === "extract" ? "בודק אם החוזה שמור, ומחלץ רק אם נדרש…" : d?.ready ? "הרץ גם את החילוץ הקלאסי ושמור" : "הרץ גם את החילוץ הקלאסי"
						})]
					}),
					/* @__PURE__ */ (0, x.jsx)("p", {
						className: "contractsFieldHint",
						children: "לאחר ההעלאה יופעלו ברצף חילוץ, קשרים, בדיקת מודל, החלטות, מסירה ל־Indicator וחישוב לוח הזמנים. אין צורך ללחוץ בין השלבים. השאירו את המסך פתוח במהלך העיבוד; אם נסגר, העיבוד ימשיך מהשלב השמור בפתיחה הבאה."
					}),
					e && /* @__PURE__ */ (0, x.jsxs)("div", {
						className: `contractsMessage ${e.status === "failed" ? "is-error" : "is-success"}`,
						role: "status",
						"aria-live": "polite",
						children: [
							/* @__PURE__ */ (0, x.jsx)("strong", { children: e.status === "completed" ? "העיבוד האוטומטי הסתיים" : e.status === "failed" ? "העיבוד נשמר ונעצר עקב שגיאה" : e.status === "retrying" ? "מנסה שוב את השלב השמור" : "עיבוד אוטומטי מתבצע" }),
							/* @__PURE__ */ (0, x.jsx)("p", { children: {
								explicit: "שמירת הפניות בין סעיפים",
								semantic: "ניתוח קשרים בין הסעיפים",
								"relationship-review": "הכרעת מודל בקשרים",
								decisions: "יצירת החלטות מכל סעיפי החוזה",
								"decision-review": "בדיקה עצמאית של ההחלטות",
								"decision-findings": "שמירת הממצאים שלא הוכרעו",
								handoff: "הכנת המלצות ל־Indicator",
								indicator: "סנכרון ההמלצות למנוע לוח הזמנים",
								schedule: "בדיקת אסמכתאות וחישוב לוח הזמנים"
							}[e.step] }),
							e.status === "completed" && /* @__PURE__ */ (0, x.jsxs)("p", { children: [
								"ממצאים לא פתורים: ",
								e.response?.unresolvedDecisions || 0,
								". הם נשמרו ללא אישור לתזמון ואינם מעכבים את יתר ההמלצות."
							] }),
							e.response?.schedule?.warnings?.map((e, t) => /* @__PURE__ */ (0, x.jsx)("p", { children: e }, t)),
							e.status === "failed" && /* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								disabled: !!G,
								onClick: () => {
									let e = On(localStorage);
									e && vt(e.workspaceId, e.nextStep);
								},
								children: "נסה שוב מהשלב השמור"
							})
						]
					}),
					ke && /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsMessage is-success",
						role: "status",
						children: ke
					})
				]
			}),
			Ke && /* @__PURE__ */ (0, x.jsxs)("section", {
				className: "contractsWorkspaceTabsShell",
				"aria-labelledby": "contracts-open-workspace-title",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsWorkspaceTabsHeader",
						children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
							/* @__PURE__ */ (0, x.jsx)("p", {
								className: "contractsEyebrow",
								children: "חוזה פתוח · סביבת עבודה שמורה"
							}),
							/* @__PURE__ */ (0, x.jsx)("h2", {
								id: "contracts-open-workspace-title",
								children: He || Ke.document?.filename || "חוזה שמור"
							}),
							/* @__PURE__ */ (0, x.jsxs)("p", { children: [Ke.document?.filename || "", " · בחרו שלב כדי להציג רק את המידע הרלוונטי."] })
						] }), /* @__PURE__ */ (0, x.jsx)("span", {
							className: "contractsPlanReady",
							children: "החילוץ השמור נשאר טעון בעת מעבר בין הכרטיסיות"
						})]
					}),
					/* @__PURE__ */ (0, x.jsx)(Br, {
						activeTab: Je,
						onChange: Ye
					}),
					/* @__PURE__ */ (0, x.jsx)(Vr, {
						id: "clauses",
						activeTab: Je,
						children: /* @__PURE__ */ (0, x.jsx)(ti, {
							preview: Ke,
							classicDocumentVersionId: wt
						})
					}),
					/* @__PURE__ */ (0, x.jsx)(Vr, {
						id: "relationships",
						activeTab: Je,
						children: /* @__PURE__ */ (0, x.jsx)(ai, {
							preview: Ke,
							workspaceId: U,
							persistenceStatus: T,
							persistenceResult: ee,
							persistenceError: D,
							persistenceBusy: G === "relationships-persist",
							onPersist: Mt,
							semanticStatus: A,
							semanticResult: P,
							semanticError: M,
							semanticBusy: G === "semantic-relationships",
							onRunSemantic: It,
							reviewStatus: I,
							reviewResult: R,
							reviewError: B,
							reviewBusyId: G.startsWith("relationship-review:") ? G.slice(20) : "",
							onReview: Lt,
							autoReviewStatus: H,
							autoReviewResult: ne,
							autoReviewError: ie,
							autoReviewBusy: G === "relationship-auto-review",
							onAutoReview: Rt
						})
					}),
					/* @__PURE__ */ (0, x.jsx)(Vr, {
						id: "decisions",
						activeTab: Je,
						children: /* @__PURE__ */ (0, x.jsx)(di, {
							status: oe,
							lineageStatus: ce,
							result: ue,
							autoReviewStatus: me,
							autoReviewResult: ge,
							autoReviewError: ve,
							autoReviewBusy: G === "decision-auto-review",
							relationshipPendingCount: R?.metrics?.proposedCount || 0,
							error: fe,
							generationBusy: G === "decision-proposals",
							reviewBusyId: G.startsWith("decision-review:") ? G.slice(16) : G === "decision-lineage:merge" ? "lineage:merge" : G.startsWith("decision-lineage:") ? `lineage:${G.slice(17)}` : "",
							onGenerate: zt,
							onAutoReview: Bt,
							onSplit: Ht,
							onMerge: Ut,
							onReview: Vt
						})
					}),
					/* @__PURE__ */ (0, x.jsx)(Vr, {
						id: "indicator",
						activeTab: Je,
						children: /* @__PURE__ */ (0, x.jsx)(pi, {
							status: be,
							result: Se,
							error: we,
							busy: G === "indicator-handoff",
							disabled: !!G,
							onRun: Ft
						})
					})
				]
			}),
			We && /* @__PURE__ */ (0, x.jsxs)("section", {
				className: "contractsPanel",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsSectionHeader",
						children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [
							/* @__PURE__ */ (0, x.jsx)("p", {
								className: "contractsEyebrow",
								children: "חילוץ קלאסי · תצוגת השוואה"
							}),
							/* @__PURE__ */ (0, x.jsx)("h2", { children: "תוצאת הסוכן הקלאסי: סקירת מועמדים" }),
							/* @__PURE__ */ (0, x.jsxs)("p", { children: [
								Ct,
								" מועמדים · ",
								Tt,
								" לאישור · ",
								Et,
								" לדחייה"
							] })
						] }), /* @__PURE__ */ (0, x.jsxs)("div", {
							className: "contractsWorkspaceSaveState",
							role: "status",
							children: [/* @__PURE__ */ (0, x.jsx)("span", {
								className: "contractsDryBadge",
								children: "חילוץ יבש · ללא כתיבה ללוח"
							}), De?.workspaceId && /* @__PURE__ */ (0, x.jsx)("span", {
								className: `contractsAutosave is-${je}`,
								children: je === "saving" || je === "pending" ? "שומר טיוטה…" : je === "conflict" ? "זוהתה טיוטה חדשה יותר" : je === "idle" ? "טרם בוצעו שינויים בטיוטה" : je === "error" ? "השמירה האוטומטית נכשלה" : "כל שינויי הטיוטה נשמרו"
							})]
						})]
					}),
					Me && /* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsMessage is-error",
						role: "alert",
						children: Me
					}),
					/* @__PURE__ */ (0, x.jsx)("div", {
						className: "contractsCandidateList",
						children: (We.candidates || []).map((e) => /* @__PURE__ */ (0, x.jsx)(ei, {
							candidate: e,
							decision: Xe[e.candidateKey],
							onChange: (t) => Kt(e.candidateKey, t)
						}, e.candidateKey))
					}),
					/* @__PURE__ */ (0, x.jsxs)("label", {
						className: "contractsReviewReason",
						children: ["נימוק סקירה כללי", /* @__PURE__ */ (0, x.jsx)("textarea", {
							rows: "3",
							value: Qe,
							onChange: (e) => {
								$e(e.target.value), at(null);
							}
						})]
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						className: "contractsPrimary",
						disabled: !!G,
						onClick: Xt,
						children: G === "plan" ? "בודק תוכנית…" : "הכן ובדוק תוכנית קידום"
					})
				]
			}),
			it && /* @__PURE__ */ (0, x.jsxs)("section", {
				className: "contractsPanel contractsPlanPanel",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsSectionHeader",
						children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h2", { children: "3. תוכנית טרנזקציה" }), /* @__PURE__ */ (0, x.jsxs)("p", { children: [
							"מצב: ",
							Dr(it.plan?.status),
							" · פעולה בטוחה: ",
							Dt === An.promotion ? "קידום עובדות מאושרות" : Dt === An.reviewOnly ? "שמירת סקירה בלבד" : "אין"
						] })] }), /* @__PURE__ */ (0, x.jsx)("span", {
							className: Dt === An.blocked ? "contractsPlanBlocked" : "contractsPlanReady",
							children: Dt === An.promotion ? "מוכן לקידום" : Dt === An.reviewOnly ? "מוכן לשמירת סקירה" : "חסום"
						})]
					}),
					(it.plan?.globalBlockers || []).length > 0 && /* @__PURE__ */ (0, x.jsx)("ul", {
						className: "contractsBlockers",
						children: it.plan.globalBlockers.map((e) => /* @__PURE__ */ (0, x.jsx)("li", { children: xr(e) }, e))
					}),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsPlanCounts",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("span", { children: ["אבני דרך ", /* @__PURE__ */ (0, x.jsx)("strong", { children: it.plan?.rowsByTable?.schedule_contract_milestones?.length || 0 })] }),
							/* @__PURE__ */ (0, x.jsxs)("span", { children: ["הארכות ", /* @__PURE__ */ (0, x.jsx)("strong", { children: it.plan?.rowsByTable?.schedule_contract_extensions?.length || 0 })] }),
							/* @__PURE__ */ (0, x.jsxs)("span", { children: ["תנאים ", /* @__PURE__ */ (0, x.jsx)("strong", { children: it.plan?.rowsByTable?.schedule_contract_conditions?.length || 0 })] })
						]
					}),
					Dt === An.reviewOnly && /* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsActionBlock",
						children: [
							/* @__PURE__ */ (0, x.jsx)("p", { children: "כל המועמדים נדחו. הפעולה תשמור ביקורת בלתי־ניתנת לשינוי בלבד ותיצור אפס רשומות לו״ז." }),
							!a?.applyApproved && /* @__PURE__ */ (0, x.jsx)("p", {
								className: "contractsActivationNotice",
								children: "שמירת ביקורות מושבתת בצד השרת. שינוי תשתית הנתונים אינו נבדק או מופעל מכפתור זה."
							}),
							/* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								className: "contractsCommit contractsReviewOnlyAction",
								disabled: !!G || !a?.applyApproved,
								onClick: () => Zt(An.reviewOnly),
								children: G === "save-review" ? "שומר סקירה ללא קידום…" : "שמור סקירה ללא קידום"
							})
						]
					}),
					Dt === An.promotion && /* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsActionBlock",
						children: [
							/* @__PURE__ */ (0, x.jsx)("p", { children: "רק העובדות שאושרו ועמדו בכל החסמים ייכתבו אטומית לטבלאות הלו״ז הקיימות." }),
							!a?.applyApproved && /* @__PURE__ */ (0, x.jsx)("p", {
								className: "contractsActivationNotice",
								children: "קידום עובדות מושבת בצד השרת. נדרש אישור הפעלה נפרד."
							}),
							/* @__PURE__ */ (0, x.jsx)("button", {
								type: "button",
								className: "contractsCommit",
								disabled: !!G || !a?.applyApproved,
								onClick: () => Zt(An.promotion),
								children: G === "commit" ? "מבצע קידום אטומי…" : "קדם עובדות מאושרות"
							})
						]
					}),
					Dt === An.blocked && /* @__PURE__ */ (0, x.jsxs)("div", {
						className: "contractsActionBlock",
						children: [/* @__PURE__ */ (0, x.jsx)("p", {
							className: "contractsActivationNotice",
							children: "התוכנית כוללת החלטה חסרה או מועמד שאושר אך עדיין אינו בטוח לקידום. יש לחזור לסקירה ולפתור את החסמים."
						}), /* @__PURE__ */ (0, x.jsx)("button", {
							type: "button",
							className: "contractsCommit",
							disabled: !0,
							children: "נדרשת השלמת חסמים"
						})]
					})
				]
			}),
			We && /* @__PURE__ */ (0, x.jsx)(Qr, {
				extraction: We,
				sourceProjectId: Re.trim(),
				status: s,
				statusError: l,
				savedState: Pe,
				savedStateKey: De?.workspaceId || "",
				onDraftStateChange: Fe
			}),
			ct && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsMessage is-error",
				role: "alert",
				children: ct
			}),
			ot && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "contractsMessage is-success",
				children: ot.status === "reviewed_no_promotion" ? "הסקירה נשמרה ביומן הביקורת בלבד. לא קודמו ולא נוצרו רשומות לו״ז." : `הקידום הושלם. קודמו ${ot.promotedCount} רשומות.`
			})
		]
	});
}
//#endregion
//#region src/react/DashboardNotifications.jsx
function hi() {
	let [e, t] = (0, b.useState)([]), [n, r] = (0, b.useState)(null), i = (0, b.useRef)(/* @__PURE__ */ new WeakSet()), a = (0, b.useRef)(!0);
	(0, b.useEffect)(() => (a.current = !0, () => {
		a.current = !1;
	}), []);
	function o(e) {
		if (i.current.has(e)) return;
		i.current.add(e), t((t) => [{
			job: e,
			status: "pending",
			unread: !1
		}, ...t]);
		let n = (n) => {
			a.current && (t((t) => t.map((t) => t.job === e ? {
				...t,
				status: n,
				unread: !0
			} : t)), r({
				job: e,
				status: n
			}));
		};
		e.promise.then(() => n("done"), () => n("error"));
	}
	function s(e) {
		t((t) => t.map((t) => t.job === e ? {
			...t,
			unread: !1
		} : t)), r((t) => t?.job === e ? null : t);
	}
	return {
		entries: e,
		toast: n,
		track: o,
		read: s,
		dismiss: () => r(null)
	};
}
var gi = (e) => e === "pending" ? "מכין תשובה…" : e === "done" ? "התשובה מוכנה" : "הניתוח לא הושלם";
function _i({ entries: e, toast: t, onOpen: n, onDismiss: r }) {
	let [i, a] = (0, b.useState)(!1), o = (0, b.useRef)(null), s = (0, b.useRef)(null), c = e.filter((e) => e.status === "pending").length, l = e.filter((e) => e.unread).length;
	return (0, b.useEffect)(() => {
		if (!i) return;
		let e = (e) => {
			o.current?.contains(e.target) || a(!1);
		}, t = (e) => {
			e.key === "Escape" && a(!1);
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("keydown", t);
		};
	}, [i]), (0, b.useEffect)(() => {
		if (!t) return;
		let e = s.current;
		e?.showPopover();
		let n = setTimeout(r, 6500);
		return () => {
			clearTimeout(n), e?.hidePopover();
		};
	}, [t]), /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "db-notifications",
		ref: o,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("button", {
				type: "button",
				className: "db-notification-toggle",
				"aria-label": "התראות BIDOC AI",
				"aria-expanded": i,
				onClick: () => a(!i),
				children: [
					/* @__PURE__ */ (0, x.jsx)("span", {
						className: c ? "db-ai-pulse" : "",
						children: /* @__PURE__ */ (0, x.jsx)("svg", {
							width: "18",
							height: "18",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.6",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, x.jsx)("path", { d: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" })
						})
					}),
					/* @__PURE__ */ (0, x.jsx)("span", { children: "התראות AI" }),
					c + l > 0 && /* @__PURE__ */ (0, x.jsx)("b", { children: c + l })
				]
			}),
			i && /* @__PURE__ */ (0, x.jsxs)("section", {
				className: "db-notification-list",
				"aria-label": "בקשות AI",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: "הפעילות שלך ב־BIDOC AI" }), /* @__PURE__ */ (0, x.jsx)("small", { children: c ? `${c} בקשות בעיבוד` : "כל העדכונים במקום אחד" })] }),
					!e.length && /* @__PURE__ */ (0, x.jsx)("p", { children: "תשובות ועדכונים מהניתוחים שלך יופיעו כאן." }),
					e.map((e, t) => /* @__PURE__ */ (0, x.jsxs)("button", {
						type: "button",
						className: `db-notification-entry is-${e.status}`,
						onClick: () => {
							a(!1), n(e.job);
						},
						children: [/* @__PURE__ */ (0, x.jsx)("span", {
							className: e.status === "pending" ? "db-ai-spinner" : "db-notification-state",
							children: e.status === "pending" ? "" : e.status === "done" ? "✓" : "!"
						}), /* @__PURE__ */ (0, x.jsxs)("span", { children: [
							/* @__PURE__ */ (0, x.jsxs)("strong", { children: [gi(e.status), e.unread && /* @__PURE__ */ (0, x.jsx)("i", { className: "db-unread" })] }),
							/* @__PURE__ */ (0, x.jsx)("span", { children: e.job.question }),
							/* @__PURE__ */ (0, x.jsx)("small", { children: e.job.context.projectName })
						] })]
					}, t))
				]
			}),
			t && /* @__PURE__ */ (0, x.jsxs)("aside", {
				ref: s,
				popover: "manual",
				className: `db-ai-toast is-${t.status}`,
				"aria-live": "polite",
				children: [/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					className: "db-toast-close",
					"aria-label": "סגור התראה",
					onClick: r,
					children: "×"
				}), /* @__PURE__ */ (0, x.jsxs)("button", {
					type: "button",
					onClick: () => n(t.job),
					children: [
						/* @__PURE__ */ (0, x.jsx)("b", { children: gi(t.status) }),
						/* @__PURE__ */ (0, x.jsx)("span", { children: t.job.question }),
						/* @__PURE__ */ (0, x.jsxs)("small", { children: [
							t.job.context.projectName,
							" · ",
							t.status === "done" ? "פתח תשובה ←" : "הצג פרטים ←"
						] })
					]
				})]
			})
		]
	});
}
//#endregion
//#region src/react/DashboardWidget.jsx
function vi({ title: e, className: t = "", id: n, children: r }) {
	let i = (0, b.useRef)(null), a = (0, b.useRef)(null), [o, s] = (0, b.useState)(!1);
	(0, b.useEffect)(() => () => {
		i.current?.close();
	}, []);
	function c() {
		i.current?.close(), s(!1), a.current?.focus({ preventScroll: !0 });
	}
	function l() {
		o ? c() : (i.current?.showModal(), s(!0));
	}
	return /* @__PURE__ */ (0, x.jsxs)("dialog", {
		ref: i,
		id: n,
		className: "db-widget " + t,
		role: o ? "dialog" : "region",
		"aria-label": e,
		"aria-modal": o ? !0 : void 0,
		onClose: (e) => {
			e.target === i.current && s(!1);
		},
		onCancel: (e) => {
			e.target === i.current && (e.preventDefault(), c());
		},
		children: [/* @__PURE__ */ (0, x.jsx)("button", {
			ref: a,
			type: "button",
			className: "db-widget-expand",
			"aria-label": (o ? "הקטן: " : "הגדל למסך מלא: ") + e,
			title: o ? "חזרה לדשבורד (Esc)" : "הגדל למסך מלא",
			"aria-expanded": o,
			onClick: l,
			children: /* @__PURE__ */ (0, x.jsx)("svg", {
				width: "16",
				height: "16",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.7",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: o ? /* @__PURE__ */ (0, x.jsx)(x.Fragment, { children: /* @__PURE__ */ (0, x.jsx)("path", { d: "M21 3l-7 7m0-6v6h6M3 21l7-7m-6 0h6v6" }) }) : /* @__PURE__ */ (0, x.jsx)(x.Fragment, { children: /* @__PURE__ */ (0, x.jsx)("path", { d: "M14 10l7-7m-6 0h6v6M10 14l-7 7m0-6v6h6" }) })
			})
		}), r]
	});
}
//#endregion
//#region src/dashboard/insightQuestions.js
var yi = "period-insights-v4", bi = {
	overview: "מהם הנושאים הבולטים בפרויקט בתקופה ומה משמעותם הניהולית?",
	risks: "מהו מוקד הסיכון המרכזי בפרויקט בתקופה ומהן השלכותיו? נתח חסמים, בטיחות ולוח זמנים על בסיס מקורות הפרויקט.",
	actions: "מהי העדיפות הניהולית המרכזית בפרויקט בתקופה, ומה במקורות מצדיק אותה?"
};
function xi(e, { dateFrom: t, dateTo: n } = {}) {
	if (!bi[e]) throw Error("Unknown dashboard insight section");
	return `${bi[e]} טווח הניתוח: ${t || "תחילת הפרויקט"} עד ${n || "היום"}.`;
}
//#endregion
//#region src/react/DashboardInsights.jsx
var Si = [
	{
		key: "overview",
		title: "תמונת מצב לתקופה",
		icon: "◈"
	},
	{
		key: "risks",
		title: "סיכונים וחסמים",
		icon: "△"
	},
	{
		key: "actions",
		title: "פעולות מומלצות",
		icon: "✓"
	}
], Ci = (e) => String(e || "").replace(/\s+/g, " ").trim();
function wi(e) {
	let t = document.createElement("div");
	window.__bidocRenderDashboardAnswer?.(t, {
		...e,
		sources: []
	});
	let n = [...t.querySelectorAll("h1,h2,h3,h4")].find((e) => Ci(e.textContent) === "התובנה"), r = n?.nextElementSibling;
	return r && ![
		"P",
		"UL",
		"OL"
	].includes(r.tagName) && (r = null), n || (r = t.querySelector("p,ul,ol")), [{ title: Ci(r?.matches("ul,ol") ? r.querySelector("li")?.textContent : r?.textContent) || "פתח את הניתוח המלא לצפייה בתובנה ובביסוס שלה" }];
}
function Y({ section: e, context: t, onJob: n, onOpen: r }) {
	let [i, a] = (0, b.useState)(null), [o, s] = (0, b.useState)(null), [c, l] = (0, b.useState)(""), [u, d] = (0, b.useState)(0), [f, p] = (0, b.useState)([]), m = (0, b.useRef)({
		onJob: n,
		onOpen: r
	});
	return m.current = {
		onJob: n,
		onOpen: r
	}, (0, b.useEffect)(() => {
		let n = !0;
		s(null), l(""), a(null);
		let r = setTimeout(() => {
			try {
				if (!window.__bidocRunDashboardChat) throw Error("הצ׳אט עדיין אינו זמין. ניתן לנסות שוב.");
				let r = window.__bidocRunDashboardChat({
					...t,
					mode: yi,
					question: xi(e.key, t)
				}, { force: u > 0 });
				a(r), m.current.onJob?.(r), r.promise.then((e) => {
					if (n) {
						if (!e?.answer) {
							l("לא התקבלה תשובה לניתוח.");
							return;
						}
						s(e);
					}
				}, (e) => {
					n && l(e.message || "לא ניתן להשלים את הניתוח.");
				});
			} catch (e) {
				n && l(e.message);
			}
		}, 400);
		return () => {
			n = !1, clearTimeout(r);
		};
	}, [u]), (0, b.useEffect)(() => {
		p(o ? wi(o) : []);
	}, [o]), /* @__PURE__ */ (0, x.jsxs)("section", {
		className: `db-insight-section insight-${e.key}`,
		"aria-label": e.title,
		"aria-busy": !o && !c,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("h3", { children: [/* @__PURE__ */ (0, x.jsx)("span", {
				"aria-hidden": "true",
				className: !o && !c ? "db-ai-pulse" : "",
				children: e.icon
			}), e.title] }),
			!o && !c && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "db-insight-loading",
				role: "status",
				children: [
					/* @__PURE__ */ (0, x.jsx)("span", { className: "db-ai-spinner" }),
					"מנתח את מקורות התקופה…",
					/* @__PURE__ */ (0, x.jsx)("small", { children: "אפשר להמשיך לעבוד בדשבורד" })
				]
			}),
			c && /* @__PURE__ */ (0, x.jsx)("p", {
				role: "alert",
				className: "db-insight-error",
				children: c
			}),
			o && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "db-insight-answer db-insight-cards",
				children: f.map((e, t) => /* @__PURE__ */ (0, x.jsxs)("button", {
					type: "button",
					className: "db-insight-card",
					onClick: () => m.current.onOpen?.(i),
					"aria-label": `פתח תובנה ${t + 1}: ${e.title || e.detail}`,
					children: [/* @__PURE__ */ (0, x.jsxs)("span", {
						className: "db-insight-copy",
						children: [e.title && /* @__PURE__ */ (0, x.jsx)("strong", { children: e.title }), e.detail && /* @__PURE__ */ (0, x.jsx)("span", { children: e.detail })]
					}), /* @__PURE__ */ (0, x.jsx)("span", {
						className: "db-insight-open",
						"aria-hidden": "true",
						children: "↗"
					})]
				}, t))
			}),
			(o || c) && /* @__PURE__ */ (0, x.jsxs)("footer", { children: [/* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				onClick: () => d((e) => e + 1),
				children: "בדוק מחדש"
			}), o && i && /* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				onClick: () => m.current.onOpen?.(i),
				children: "למה זו התובנה? ←"
			})] })
		]
	});
}
function Ti({ view: e, onJob: t, onOpen: n }) {
	let r = {
		projectId: e.project.id,
		projectName: e.project.name,
		fileId: e.schedule.fileId || null,
		token: e.queryToken,
		itemId: null,
		dateFrom: e.dateRange?.from || null,
		dateTo: e.dateRange?.to || null
	}, i = JSON.stringify([
		r.projectId,
		r.fileId,
		r.dateFrom,
		r.dateTo,
		e.asOf
	]);
	return /* @__PURE__ */ (0, x.jsxs)(vi, {
		title: "תובנות AI לתקופה",
		className: "ref-panel db-period-insights",
		children: [/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("h2", { children: "✦ תובנות AI לתקופה" }), /* @__PURE__ */ (0, x.jsxs)("span", { children: [r.dateFrom || "מאז תחילת הפרויקט", r.dateTo ? ` — ${r.dateTo}` : ""] })] }), /* @__PURE__ */ (0, x.jsx)("div", {
			className: "db-insights-grid",
			children: Si.map((e) => /* @__PURE__ */ (0, x.jsx)(Y, {
				section: e,
				context: r,
				onJob: t,
				onOpen: n
			}, e.key))
		}, i)]
	});
}
//#endregion
//#region src/react/DashboardEventDialog.jsx
var Ei = (e) => new Date(e).toLocaleDateString("he-IL", {
	day: "numeric",
	month: "long",
	year: "numeric"
}), Di = (e) => ({
	email: "מייל",
	emails: "מייל",
	mail: "מייל",
	whatsapp_analysis: "WhatsApp",
	email_analysis: "מייל",
	whatsapp: "WhatsApp",
	whatsapp_message: "WhatsApp",
	whatsapp_messages: "WhatsApp",
	document: "מסמך",
	documents: "מסמך",
	file: "מסמך",
	attachment: "קובץ מצורף",
	meeting: "ישיבה",
	meetings: "ישיבה",
	"attachment/meeting_summary": "מסמך סיכום ישיבה",
	"attachment/safety_report": "מסמך דוח בטיחות",
	"attachment/exception_report": "מסמך דוח חריגים"
})[String(e || "").toLowerCase()] || e || "לא צוין במקור";
function Oi({ kind: e }) {
	let t = {
		chat: "M21 11a8 8 0 0 1-8 8H5l-3 3V11a9 9 0 0 1 19 0ZM7 10h10M7 14h6",
		mail: "M3 5h18v14H3ZM3 5l9 8 9-8",
		document: "M6 2h8l4 4v16H6ZM14 2v5h4M9 12h6M9 16h6",
		calendar: "M3 5h18v16H3ZM7 2v6M17 2v6M3 10h18",
		alert: "M12 3 2 21h20ZM12 9v5M12 17v1"
	};
	return /* @__PURE__ */ (0, x.jsx)("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, x.jsx)("path", { d: t[e] || t.document })
	});
}
function ki({ event: e, onClose: t }) {
	let n = (0, b.useRef)(null), r = Di(e.sourceType), i = r === "WhatsApp" ? "chat" : r === "מייל" ? "mail" : "document";
	return (0, b.useEffect)(() => {
		let e = n.current;
		return e.showModal(), () => e.close();
	}, []), /* @__PURE__ */ (0, x.jsxs)("dialog", {
		ref: n,
		className: "db-event-dialog",
		"aria-label": "פרטי אירוע",
		dir: "rtl",
		onCancel: (e) => {
			e.preventDefault(), e.stopPropagation(), t();
		},
		onClick: (e) => {
			e.target === n.current && t();
		},
		children: [
			/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsxs)("span", {
				className: "db-event-heading",
				children: [/* @__PURE__ */ (0, x.jsx)("span", {
					className: "db-event-heading-icon",
					children: /* @__PURE__ */ (0, x.jsx)(Oi, { kind: e.end ? "calendar" : "alert" })
				}), /* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: e.end ? "פרטי פעילות" : "פרטי התראה" }), /* @__PURE__ */ (0, x.jsx)("small", { children: e.type || "אירוע בציר הזמן" })] })]
			}), /* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				"aria-label": "סגור אירוע",
				onClick: t,
				children: "×"
			})] }),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "db-event-dialog-body",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "db-event-meta",
						children: [/* @__PURE__ */ (0, x.jsxs)("time", { children: [
							/* @__PURE__ */ (0, x.jsx)(Oi, { kind: "calendar" }),
							Ei(e.date),
							e.end ? " — " + Ei(e.end) : ""
						] }), e.status && /* @__PURE__ */ (0, x.jsxs)("span", {
							className: "db-event-status",
							children: ["מצב במקור: ", /* @__PURE__ */ (0, x.jsx)("strong", { children: e.status })]
						})]
					}),
					/* @__PURE__ */ (0, x.jsx)("h2", { children: e.title }),
					!e.end && /* @__PURE__ */ (0, x.jsxs)("div", {
						className: `db-event-source source-${i}`,
						children: [
							/* @__PURE__ */ (0, x.jsx)("span", {
								className: "db-event-source-icon",
								children: /* @__PURE__ */ (0, x.jsx)(Oi, { kind: i })
							}),
							/* @__PURE__ */ (0, x.jsxs)("div", { children: [
								/* @__PURE__ */ (0, x.jsx)("span", { children: "מקור ההתראה" }),
								/* @__PURE__ */ (0, x.jsx)("strong", { children: r }),
								e.sourceId != null && /* @__PURE__ */ (0, x.jsxs)("small", { children: ["מזהה מקור: ", /* @__PURE__ */ (0, x.jsx)("bdi", { children: String(e.sourceId) })] })
							] }),
							e.url && /* @__PURE__ */ (0, x.jsx)("a", {
								href: e.url,
								target: "_blank",
								rel: "noreferrer",
								children: "פתח מקור ↗"
							})
						]
					}),
					e.description && e.description !== e.title && /* @__PURE__ */ (0, x.jsx)("p", { children: e.description }),
					e.sourceExcerpt && e.sourceExcerpt !== e.description && e.sourceExcerpt !== e.title && /* @__PURE__ */ (0, x.jsxs)("details", {
						className: "db-event-excerpt",
						children: [/* @__PURE__ */ (0, x.jsx)("summary", { children: "הצג תוכן מהמקור" }), /* @__PURE__ */ (0, x.jsx)("blockquote", { children: e.sourceExcerpt })]
					}),
					e.reportedPercent != null && /* @__PURE__ */ (0, x.jsxs)("p", { children: [
						"אחוז מדווח בלוח: ",
						e.reportedPercent,
						"% · אינו אימות ביצוע בשטח"
					] }),
					!e.end && !e.url && /* @__PURE__ */ (0, x.jsx)("p", {
						className: "db-event-no-link",
						children: "לא נשמר קישור ישיר למקור."
					}),
					e.end && e.url && /* @__PURE__ */ (0, x.jsx)("a", {
						href: e.url,
						target: "_blank",
						rel: "noreferrer",
						children: "פתח מקור ↗"
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsx)("footer", { children: /* @__PURE__ */ (0, x.jsx)("button", {
				type: "button",
				onClick: t,
				children: "סגור"
			}) })
		]
	});
}
//#endregion
//#region src/react/DashboardTimeline.jsx
var Ai = (e) => e ? Date.parse(e) : NaN, ji = (e) => new Date(e).toLocaleDateString("he-IL", {
	day: "2-digit",
	month: "2-digit",
	year: "2-digit"
}), Mi = (e) => new Date(e).toLocaleDateString("he-IL", {
	day: "numeric",
	month: "short",
	year: "2-digit"
});
function Ni({ view: e, target: t, compact: n = !1 }) {
	let [r, i] = (0, b.useState)(!1), [a, o] = (0, b.useState)(null), [s, c] = (0, b.useState)(""), l = (0, b.useRef)(null), u = (0, b.useRef)(null), d = (0, b.useId)(), [f, p] = (0, b.useState)(null);
	function m() {
		u.current?.hidePopover(), p(null);
	}
	function h(e, t) {
		let n = t.getBoundingClientRect();
		p({
			title: e.title,
			x: n.left + n.width / 2,
			y: n.top,
			bottom: n.bottom
		});
	}
	(0, b.useLayoutEffect)(() => {
		let e = u.current;
		if (!f || !e) return;
		e.showPopover();
		let t = e.getBoundingClientRect();
		e.style.left = Math.max(8, Math.min(innerWidth - t.width - 8, f.x - t.width / 2)) + "px", e.style.top = (f.y - t.height - 10 >= 8 ? f.y - t.height - 10 : Math.min(innerHeight - t.height - 8, f.bottom + 10)) + "px";
	}, [f]);
	function g(e) {
		return {
			onMouseEnter: (t) => h(e, t.currentTarget),
			onMouseLeave: m,
			onFocus: (t) => h(e, t.currentTarget),
			onBlur: m,
			"aria-describedby": f?.title === e.title ? d : void 0,
			onClick: () => {
				m(), T(e);
			}
		};
	}
	let [_, v] = (0, b.useState)({
		first: 0,
		last: 4
	}), y = (0, b.useRef)(null), [S, C] = (0, b.useState)("plan"), [w, T] = (0, b.useState)(null), [E, D] = (0, b.useState)(null), O = (0, b.useMemo)(() => [...e.schedule.timeline].filter((e) => Number.isFinite(Ai(e.start)) && Number.isFinite(Ai(e.end))).sort((e, t) => Ai(e.start) - Ai(t.start)), [e.schedule.timeline]);
	function ee() {
		let e = y.current;
		if (!e || !O.length) return;
		let t = e.firstElementChild?.getBoundingClientRect().height || (n ? 20 : 29), r = Math.min(O.length - 1, Math.floor((e.scrollTop + .01) / t)), i = Math.min(O.length - 1, Math.max(r, Math.ceil((e.scrollTop + e.clientHeight - .01) / t) - 1));
		v((e) => e.first === r && e.last === i ? e : {
			first: r,
			last: i
		});
	}
	(0, b.useLayoutEffect)(() => {
		let e = y.current;
		if (!e) return;
		ee();
		let t = new ResizeObserver(ee);
		return t.observe(e), e.firstElementChild && t.observe(e.firstElementChild), () => t.disconnect();
	}, [O, n]);
	let k = (e.timeline?.events || []).filter((e) => Number.isFinite(Ai(e.date)));
	(0, b.useLayoutEffect)(() => {
		if (!t || t.projectId !== e.project.id) return;
		let n = t.item, r = (e) => String(e || "").trim(), i = k.filter((e) => t.sources.some((t) => t.sourceTable === "alerts" && String(t.sourceId) === e.id)), a = k.filter((e) => r(e.title) === r(n.title) || r(e.title) === r(n.summary)), s = i.find((e) => O.some((t) => t.activityKey === e.activityKey)) || i[0] || (a.length === 1 ? a[0] : null), u = s?.activityKey || n.activityKey, d = O.findIndex((e) => u && e.activityKey === u);
		if (D(d >= 0 ? u : null), T(null), o(s || null), C(d >= 0 ? "plan" : "all"), c(d >= 0 ? "" : s ? "לעדכון אין פעילות זמינה בגרסת הלוח הזאת; הנקודה מוצגת בציר האירועים." : "לא נמצא לעדכון קישור לפעילות או נקודה מזוהה בציר הזמן."), d >= 0 && y.current) {
			let e = y.current.children[d];
			y.current.scrollTop = d * (e?.getBoundingClientRect().height || 20), ee(), e?.querySelector("button")?.focus({ preventScroll: !0 });
		}
		l.current?.scrollIntoView({
			behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
			block: "center"
		});
	}, [
		t,
		e.project.id,
		e.schedule.fileId
	]);
	let A = O.flatMap((e) => [Ai(e.start), Ai(e.end)]), j = S === "all" || !A.length ? [...A, ...k.map((e) => Ai(e.date))] : A, M = O[Math.min(_.first, O.length - 1)], N = O[Math.min(_.last, O.length - 1)], P = S === "plan" && M && N, F = P ? Ai(M.start) : j.length ? Math.min(...j) : Date.now(), I = P ? Math.max(F, Ai(N.end)) : j.length ? Math.max(...j) : F + 864e5, L = a ? Math.min(F, Ai(a.date)) : F, R = a ? Math.max(I, Ai(a.date)) : I, z = e.dateRange?.from ? Math.max(L, Ai(e.dateRange.from)) : L, B = Math.max(z, e.dateRange?.to ? Math.min(R, Ai(e.dateRange.to)) : R), V = Math.max(1, B - z), H = (e) => Math.max(0, Math.min(100, (Ai(e) - z) / V * 100)), te = k.filter((e) => Ai(e.date) >= z && Ai(e.date) <= B && (!E || e.activityKey === E)), ne = O;
	return /* @__PURE__ */ (0, x.jsxs)("section", {
		className: `db-panel db-unified-timeline ${n ? "is-compact" : ""} ${r ? "is-expanded" : ""}`,
		id: "db-planning",
		ref: l,
		onWheelCapture: m,
		onTouchMove: m,
		children: [
			/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h2", { children: "לו״ז וציר אירועים" }), /* @__PURE__ */ (0, x.jsx)("small", { children: "תכנון הפעילויות לצד התראות ציר הזמן" })] }), /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "db-timeline-switch",
				children: [/* @__PURE__ */ (0, x.jsx)("button", {
					"aria-pressed": S === "plan",
					onClick: () => C("plan"),
					children: "לפי פעילויות"
				}), /* @__PURE__ */ (0, x.jsx)("button", {
					"aria-pressed": S === "all",
					onClick: () => C("all"),
					children: "כל התקופה"
				})]
			})] }),
			s && /* @__PURE__ */ (0, x.jsx)("p", {
				className: "db-timeline-warning",
				role: "status",
				children: s
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "db-timeline-content",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "db-gantt-mini",
					children: [
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "db-gantt-axis",
							"data-range-start": new Date(z).toISOString(),
							"data-range-end": new Date(B).toISOString(),
							children: [
								/* @__PURE__ */ (0, x.jsx)("span", { children: "פעילות מתוכננת" }),
								/* @__PURE__ */ (0, x.jsx)("span", { children: "תאריך התחלה" }),
								/* @__PURE__ */ (0, x.jsx)("span", { children: "תאריך סיום" }),
								/* @__PURE__ */ (0, x.jsx)("div", { children: [
									0,
									.25,
									.5,
									.75,
									1
								].map((e) => /* @__PURE__ */ (0, x.jsx)("time", { children: Mi(z + V * e) }, e)) })
							]
						}),
						/* @__PURE__ */ (0, x.jsx)("div", {
							className: "db-gantt-scroll",
							ref: y,
							tabIndex: 0,
							role: "region",
							"aria-label": "רשימת פעילויות נגללת",
							onScroll: () => {
								ee(), C("plan");
							},
							children: ne.map((e) => /* @__PURE__ */ (0, x.jsxs)("div", {
								className: `db-gantt-row ${E === e.activityKey ? "selected" : ""}`,
								children: [
									/* @__PURE__ */ (0, x.jsx)("button", {
										title: e.title,
										onClick: () => D(E === e.activityKey ? null : e.activityKey),
										children: e.title
									}),
									/* @__PURE__ */ (0, x.jsx)("time", {
										className: "db-task-date",
										dateTime: e.start,
										children: ji(e.start)
									}),
									/* @__PURE__ */ (0, x.jsx)("time", {
										className: "db-task-date",
										dateTime: e.end,
										children: ji(e.end)
									}),
									/* @__PURE__ */ (0, x.jsxs)("div", {
										className: "db-gantt-track",
										children: [/* @__PURE__ */ (0, x.jsx)("button", {
											className: e.milestone ? "db-gantt-diamond" : "db-gantt-bar",
											style: {
												left: `${H(e.start)}%`,
												width: e.milestone ? 10 : `${Math.max(1, H(e.end) - H(e.start))}%`
											},
											title: `${e.title} · ${Mi(Ai(e.start))} — ${Mi(Ai(e.end))}`,
											"aria-label": `פעילות: ${e.title}`,
											onClick: () => {
												T({
													title: e.title,
													date: e.start,
													end: e.end,
													type: "תכנון בלוח",
													reportedPercent: e.reportedPercent
												}), D(e.activityKey);
											}
										}), te.filter((t) => t.activityKey === e.activityKey).sort((e, t) => Number(t.id === a?.id) - Number(e.id === a?.id)).slice(0, 25).map((e) => /* @__PURE__ */ (0, x.jsx)("button", {
											className: `db-event-dot ${a?.id === e.id ? "is-target" : ""}`,
											style: { left: `${H(e.date)}%` },
											...g(e),
											"aria-label": `התראה: ${e.title}`
										}, e.id))]
									})
								]
							}, e.id))
						}),
						!O.length && /* @__PURE__ */ (0, x.jsx)("p", {
							className: "db-quiet",
							children: "אין פעילויות עם תאריכים להצגת גאנט."
						}),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "db-gantt-row db-event-track",
							children: [/* @__PURE__ */ (0, x.jsxs)("span", { children: [
								"התראות בתקופה (",
								te.length,
								")"
							] }), /* @__PURE__ */ (0, x.jsx)("div", {
								className: "db-gantt-track",
								children: [...te].sort((e, t) => Number(t.id === a?.id) - Number(e.id === a?.id)).slice(0, 80).map((e) => /* @__PURE__ */ (0, x.jsx)("button", {
									className: `db-event-dot ${a?.id === e.id ? "is-target" : ""}`,
									style: { left: `${H(e.date)}%` },
									...g(e),
									"aria-label": `אירוע בציר: ${e.title}`
								}, e.id))
							})]
						}),
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "db-gantt-legend",
							children: [
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("i", {}), "תכנון"] }),
								/* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("i", {}), "התראה"] }),
								/* @__PURE__ */ (0, x.jsx)("span", { children: "תאריכים משמאל לימין" }),
								/* @__PURE__ */ (0, x.jsx)("span", { children: O.length ? `${_.first + 1}–${Math.min(_.last + 1, O.length)} / ${O.length}` : "0" }),
								/* @__PURE__ */ (0, x.jsx)("span", { children: "גלול ברשימה לשינוי הטווח" })
							]
						})
					]
				}), /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "db-timeline-feed",
					children: [
						/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "db-feed-heading",
							children: [
								/* @__PURE__ */ (0, x.jsx)("strong", { children: E ? "התראות לפעילות" : "התראות ציר הזמן" }),
								E && /* @__PURE__ */ (0, x.jsx)("button", {
									onClick: () => D(null),
									children: "נקה סינון ×"
								}),
								/* @__PURE__ */ (0, x.jsx)("span", { children: te.length })
							]
						}),
						!e.timeline?.complete && /* @__PURE__ */ (0, x.jsx)("p", {
							className: "db-timeline-warning",
							children: "טעינת ההתראות חלקית או לא זמינה."
						}),
						!e.timeline?.linksComplete && /* @__PURE__ */ (0, x.jsx)("p", {
							className: "db-timeline-warning",
							children: "שיוכים לפעילויות אינם זמינים."
						}),
						te.slice(0, 30).map((e) => /* @__PURE__ */ (0, x.jsxs)("button", {
							className: "db-feed-event",
							onClick: () => T(e),
							children: [/* @__PURE__ */ (0, x.jsx)("i", {}), /* @__PURE__ */ (0, x.jsxs)("span", { children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: e.title }), /* @__PURE__ */ (0, x.jsxs)("small", { children: [
								Mi(Ai(e.date)),
								" · ",
								e.type || "התראה",
								" · ",
								e.activityKey ? "משויכת לפעילות" : "ללא שיוך לפעילות"
							] })] })]
						}, e.id)),
						!te.length && /* @__PURE__ */ (0, x.jsx)("p", {
							className: "db-quiet",
							children: "אין התראות בטווח או בסינון זה. ניתן לעבור לכל התקופה."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, x.jsx)("div", {
				ref: u,
				id: d,
				popover: "manual",
				role: "tooltip",
				className: "db-event-tooltip",
				children: f?.title
			}),
			w && /* @__PURE__ */ (0, x.jsx)(ki, {
				event: w,
				onClose: () => T(null)
			}),
			/* @__PURE__ */ (0, x.jsxs)("button", {
				className: "db-event-toggle",
				onClick: () => i(!r),
				children: [
					r ? "סגור רשימת התראות" : "הצג התראות בציר",
					" · ",
					k.length
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("footer", { children: [
				k.length,
				" התראות בעלות תאריך במקור · ",
				te.length,
				" בטווח ובסינון · עד 80 סמנים ו־30 פריטים מוצגים. שיוך לפעילות מוצג רק כשנשמר במקור."
			] })
		]
	});
}
//#endregion
//#region src/react/DashboardOverview.jsx
var Pi = (e) => e == null ? "—" : e.toLocaleString("he-IL"), Fi = (e) => e ? new Date(e).toLocaleDateString("he-IL") : "לא דווח";
function Ii({ kind: e }) {
	let t = {
		safety: /* @__PURE__ */ (0, x.jsx)(x.Fragment, { children: /* @__PURE__ */ (0, x.jsx)("path", { d: "M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6zM12 7v6m0 3v1" }) }),
		progress: /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("rect", {
			x: "4",
			y: "5",
			width: "16",
			height: "16",
			rx: "2"
		}), /* @__PURE__ */ (0, x.jsx)("path", { d: "M8 2v6m8-6v6M4 11h16" })] }),
		critical: /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("path", { d: "m12 3 10 18H2L12 3Z" }), /* @__PURE__ */ (0, x.jsx)("path", { d: "M12 9v5m0 3v1" })] }),
		approvals: /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "9"
		}), /* @__PURE__ */ (0, x.jsx)("path", { d: "M12 6v6l4 3" })] }),
		decisions: /* @__PURE__ */ (0, x.jsx)(x.Fragment, { children: /* @__PURE__ */ (0, x.jsx)("path", { d: "M6 3h9l4 4v14H6zM14 3v5h5M9 12h7m-7 4h5" }) }),
		schedule: /* @__PURE__ */ (0, x.jsx)(x.Fragment, { children: /* @__PURE__ */ (0, x.jsx)("path", { d: "M4 18v-5a8 8 0 0 1 16 0v5M2 18h20M12 4v8" }) }),
		attention: /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "9"
		}), /* @__PURE__ */ (0, x.jsx)("path", { d: "M12 7v6m0 3v1" })] })
	};
	return /* @__PURE__ */ (0, x.jsx)("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: t[e] || t.decisions
	});
}
function Li({ tasks: e }) {
	let t = e.filter((e) => e.end && Number.isFinite(Date.parse(e.end))).map((e) => Date.parse(e.end)).sort((e, t) => e - t);
	if (!t.length) return /* @__PURE__ */ (0, x.jsx)("div", {
		className: "ref-no-chart",
		children: "אין תאריכים להצגת תכנון"
	});
	let n = t[0], r = Math.max(864e5, t.at(-1) - n), i = Array.from({ length: 9 }, (e, i) => ({
		x: 32 + i * 32,
		y: 138 - t.filter((e) => e <= n + r * i / 8).length / t.length * 108
	})), a = i.map((e, t) => `${t ? "L" : "M"}${e.x},${e.y}`).join(" ");
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "ref-curve",
		children: [/* @__PURE__ */ (0, x.jsxs)("svg", {
			viewBox: "0 0 320 172",
			role: "img",
			"aria-label": "תכנון מצטבר של מועדי סיום הפעילויות, לא ביצוע בפועל",
			children: [
				[
					0,
					1,
					2,
					3,
					4
				].map((e) => /* @__PURE__ */ (0, x.jsxs)("g", { children: [/* @__PURE__ */ (0, x.jsx)("line", {
					x1: "32",
					x2: "290",
					y1: 30 + e * 27,
					y2: 30 + e * 27,
					stroke: "#e8eef9"
				}), /* @__PURE__ */ (0, x.jsx)("text", {
					x: "24",
					y: 33 + e * 27,
					textAnchor: "end",
					fontSize: "8",
					fill: "#8795b2",
					children: Math.round(t.length * (4 - e) / 4)
				})] }, e)),
				i.map((e, t) => /* @__PURE__ */ (0, x.jsx)("line", {
					x1: e.x,
					x2: e.x,
					y1: "25",
					y2: "138",
					stroke: "#f0f3fa"
				}, t)),
				/* @__PURE__ */ (0, x.jsx)("path", {
					d: `${a} L288,138 L32,138 Z`,
					fill: "#eaf1ff"
				}),
				/* @__PURE__ */ (0, x.jsx)("path", {
					d: a,
					fill: "none",
					stroke: "#3775ec",
					strokeWidth: "2.5"
				}),
				[
					0,
					2,
					4,
					6,
					8
				].map((e) => /* @__PURE__ */ (0, x.jsx)("text", {
					x: 32 + e * 32,
					y: "155",
					textAnchor: "middle",
					fontSize: "8",
					fill: "#8492b0",
					children: new Date(n + r * e / 8).toLocaleDateString("he-IL", {
						month: "short",
						year: "2-digit"
					})
				}, e))
			]
		}), /* @__PURE__ */ (0, x.jsxs)("span", { children: [
			"תכנון מצטבר לפי מועדי סיום · ",
			t.length,
			" פעילויות עם תאריך"
		] })]
	});
}
function Ri({ view: e, history: t, onDetail: n, onAsk: r, onSchedule: i, scheduleTarget: a, pendingJobs: o = [], onInsightJob: s, onInsightOpen: c }) {
	let [l, u] = (0, b.useState)(""), d = (t) => e.metrics.find((e) => e.key === t), f = {
		key: "attention",
		label: "נושאים לטיפול",
		value: e.attentionTotal,
		note: "נושאים תקפים שסומנו לתשומת לב או בעלי חריג פתוח."
	}, p = [
		{
			...d("safety"),
			key: "safety",
			label: "אירועי בטיחות",
			color: "orange",
			icon: "safety",
			note: "פתוחים, בטיפול או במעקב"
		},
		{
			...d("progress"),
			label: "התקדמות כוללת",
			color: "blue",
			icon: "progress",
			note: "אין דיווח ביצוע מאומת"
		},
		{
			...f,
			color: "green",
			icon: "attention",
			note: "נושאים שסומנו במקור"
		},
		{
			...d("critical"),
			label: "סיכונים קריטיים",
			color: "red",
			icon: "critical",
			note: "פתוחים ודורשים בדיקה"
		},
		{
			...d("approvals"),
			label: "אישורים ממתינים",
			color: "orange",
			icon: "approvals",
			note: "בקשות ואישורים בבדיקה"
		},
		{
			...d("decisions"),
			label: "החלטות לבדיקה",
			color: "purple",
			icon: "decisions",
			note: "כולל החלטות שכבר התקבלו"
		},
		{
			...d("schedule"),
			label: "התראות לו״ז",
			color: "teal",
			icon: "schedule",
			note: "בגרסת הלוח הנבחרת"
		}
	], m = e.schedule;
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "ref-dashboard",
		children: [
			/* @__PURE__ */ (0, x.jsx)("section", {
				className: "ref-metrics",
				"aria-label": "מדדי הפרויקט",
				children: p.map((e) => /* @__PURE__ */ (0, x.jsxs)("button", {
					className: `ref-metric db-kpi-${e.key} ${e.color}`,
					onClick: () => n({
						type: "metric",
						metric: e
					}),
					children: [
						/* @__PURE__ */ (0, x.jsx)("span", {
							className: "ref-metric-icon",
							children: /* @__PURE__ */ (0, x.jsx)(Ii, { kind: e.icon })
						}),
						/* @__PURE__ */ (0, x.jsxs)("span", {
							className: "ref-metric-content",
							children: [
								/* @__PURE__ */ (0, x.jsx)("b", { children: e.label }),
								/* @__PURE__ */ (0, x.jsxs)("strong", {
									className: "db-kpi-value",
									children: [Pi(e.value), e.unit === "percent" && e.value != null ? "%" : ""]
								}),
								/* @__PURE__ */ (0, x.jsx)("small", { children: e.note })
							]
						}),
						/* @__PURE__ */ (0, x.jsxs)("span", {
							className: "ref-metric-bottom",
							children: [e.key === "progress" ? "נדרש דיווח כולל לפרויקט" : e.value == null ? "כיסוי מידע חסר" : "הצג פירוט", /* @__PURE__ */ (0, x.jsx)("span", { children: "↗" })]
						})
					]
				}, e.key))
			}),
			/* @__PURE__ */ (0, x.jsx)(Ti, {
				view: e,
				onJob: s,
				onOpen: c
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "ref-layout",
				children: [
					/* @__PURE__ */ (0, x.jsxs)(vi, {
						title: "דורש את תשומת לבך",
						className: "ref-panel ref-attention",
						id: "db-worklist",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsxs)("h2", { children: ["דורש את תשומת לבך ", /* @__PURE__ */ (0, x.jsx)("span", { children: e.attentionTotal })] }), /* @__PURE__ */ (0, x.jsx)("button", {
								onClick: () => n({
									type: "metric",
									metric: f
								}),
								children: "הצג הכל ←"
							})] }),
							e.attention.slice(0, 3).map((e, t) => /* @__PURE__ */ (0, x.jsxs)("article", {
								className: `ref-issue issue-${t}`,
								children: [
									/* @__PURE__ */ (0, x.jsxs)("div", {
										className: "ref-issue-top",
										children: [
											/* @__PURE__ */ (0, x.jsx)("span", {
												className: `ref-issue-icon ${o.some((t) => t.context.itemId === e.id) ? "db-ai-pulse" : ""}`,
												"aria-label": o.some((t) => t.context.itemId === e.id) ? "AI מנתח את הנושא" : void 0,
												"aria-busy": o.some((t) => t.context.itemId === e.id),
												children: /* @__PURE__ */ (0, x.jsx)(Ii, { kind: t === 0 ? "critical" : t === 1 ? "approvals" : "attention" })
											}),
											/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h3", {
												title: e.title,
												children: e.title
											}), /* @__PURE__ */ (0, x.jsx)("p", { children: e.overdueDays > 0 ? `מועד היעד חלף ב־${Pi(e.overdueDays)} ימים` : e.reasons?.[0] || "נדרשת בדיקת הנושא" })] }),
											/* @__PURE__ */ (0, x.jsx)("time", { children: Fi(e.sourceDate) })
										]
									}),
									/* @__PURE__ */ (0, x.jsx)("p", {
										className: "ref-issue-summary",
										children: e.summary || "פרטים נוספים ברשומת המקור"
									}),
									/* @__PURE__ */ (0, x.jsxs)("div", {
										className: "ref-issue-meta",
										children: [
											e.owner || "אחראי לא זוהה",
											" · ",
											e.closed ? "סגור במקור — סומן לבדיקה" : "רשומה פתוחה במקור"
										]
									}),
									/* @__PURE__ */ (0, x.jsxs)("div", {
										className: "ref-issue-actions",
										children: [
											/* @__PURE__ */ (0, x.jsx)("button", {
												"aria-label": `פרטים ומקורות: ${e.title}`,
												onClick: () => n({
													type: "item",
													item: e
												}),
												children: "הצג ראיות"
											}),
											/* @__PURE__ */ (0, x.jsx)("button", {
												onClick: () => r(e),
												children: "נתח השפעה"
											}),
											/* @__PURE__ */ (0, x.jsx)("button", {
												onClick: (t) => {
													t.currentTarget.closest("dialog[open]")?.close(), i(e);
												},
												children: "פתח לו״ז"
											})
										]
									})
								]
							}, e.id)),
							!e.attention.length && /* @__PURE__ */ (0, x.jsx)("p", {
								className: "ref-empty",
								children: "אין נושאים לטיפול במקורות שנקראו."
							})
						]
					}),
					/* @__PURE__ */ (0, x.jsxs)(vi, {
						title: "מצב לוח זמנים",
						className: "ref-panel ref-schedule",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("h2", { children: "מצב לוח זמנים" }), /* @__PURE__ */ (0, x.jsx)("button", {
								onClick: () => n({ type: "schedule" }),
								children: "פתח לו״ז ←"
							})] }),
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "ref-schedule-stats",
								children: [
									/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "סיום מתוכנן" }), /* @__PURE__ */ (0, x.jsx)("b", { children: Fi(m.endDate) })] }),
									/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "תאריך דיווח בלוח" }), /* @__PURE__ */ (0, x.jsx)("b", {
										className: "ref-red",
										children: Fi(m.sourceDate)
									})] }),
									/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "התקדמות" }), /* @__PURE__ */ (0, x.jsx)("b", { children: Pi(d("progress").value) })] })
								]
							}),
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "ref-chart-title",
								children: [/* @__PURE__ */ (0, x.jsx)("h3", { children: "תכנון מצטבר" }), /* @__PURE__ */ (0, x.jsx)("span", { children: "● תאריכי סיום בלוח" })]
							}),
							/* @__PURE__ */ (0, x.jsx)(Li, { tasks: m.timeline }),
							/* @__PURE__ */ (0, x.jsxs)("p", {
								className: "ref-data-note",
								children: [m.status === "stale" ? "נדרש אימות עדכניות הלוח. " : "", "הגרף מציג תכנון; אין בסיס להשוואת ביצוע בפועל."]
							}),
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "ref-schedule-footer",
								children: [
									/* @__PURE__ */ (0, x.jsxs)("button", {
										onClick: () => n({ type: "schedule" }),
										children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: m.taskCount }), /* @__PURE__ */ (0, x.jsx)("span", { children: "פעילויות בלוח" })]
									}),
									/* @__PURE__ */ (0, x.jsxs)("button", {
										onClick: () => n({
											type: "metric",
											metric: d("schedule")
										}),
										children: [/* @__PURE__ */ (0, x.jsx)("strong", {
											className: "ref-orange",
											children: Pi(d("schedule").value)
										}), /* @__PURE__ */ (0, x.jsx)("span", { children: "התראות פתוחות" })]
									}),
									/* @__PURE__ */ (0, x.jsxs)("button", {
										onClick: () => n({ type: "schedule" }),
										children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: m.milestones.length }), /* @__PURE__ */ (0, x.jsx)("span", { children: "אבני דרך מוצגות" })]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, x.jsxs)(vi, {
						title: "BIDOC AI",
						className: "ref-panel ref-ai",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "ref-ai-header",
								children: [
									/* @__PURE__ */ (0, x.jsx)("span", {
										className: o.length ? "db-ai-pulse" : "",
										"aria-busy": o.length > 0,
										children: "✦"
									}),
									/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h2", { children: "BIDOC AI" }), /* @__PURE__ */ (0, x.jsx)("small", { children: "ניתוח הפרויקט מתוך המקורות" })] }),
									/* @__PURE__ */ (0, x.jsx)("i", { children: o.length ? "מנתח…" : "זמין" })
								]
							}),
							/* @__PURE__ */ (0, x.jsxs)("form", {
								onSubmit: (e) => {
									e.preventDefault(), l.trim() && r(null, l);
								},
								children: [/* @__PURE__ */ (0, x.jsx)("input", {
									"aria-label": "שאלה על הפרויקט",
									placeholder: "שאל על הפרויקט…",
									value: l,
									onChange: (e) => u(e.target.value)
								}), /* @__PURE__ */ (0, x.jsx)("button", {
									disabled: !l.trim(),
									"aria-label": "שלח שאלה ל־BIDOC AI",
									children: "←"
								})]
							}),
							/* @__PURE__ */ (0, x.jsx)("h3", { children: "שאלות לדוגמה" }),
							[
								"מה מאחר ומדוע?",
								"מה השתנה בפרויקט?",
								"אילו אישורים מעכבים התקדמות?",
								"מה מסכן את המסירה?"
							].map((e, t) => /* @__PURE__ */ (0, x.jsxs)("button", {
								className: "ref-ai-question",
								onClick: () => r(null, e),
								children: [/* @__PURE__ */ (0, x.jsx)(Ii, { kind: [
									"progress",
									"attention",
									"approvals",
									"critical"
								][t] }), e]
							}, e)),
							/* @__PURE__ */ (0, x.jsxs)("div", {
								className: "ref-insight",
								children: [
									/* @__PURE__ */ (0, x.jsx)("h3", { children: "פער המידע המרכזי" }),
									/* @__PURE__ */ (0, x.jsxs)("p", { children: [
										"אין עדיין דיווח ביצוע כולל מאומת. לוח המקור כולל ",
										m.taskCount,
										" פעילויות; כדאי לבדוק את עדכניות הדיווח לפני הערכת מסירה."
									] }),
									/* @__PURE__ */ (0, x.jsx)("button", {
										"aria-label": "שאל את BIDoc",
										onClick: () => r(null, "סכם את מצב הפרויקט: בדוק את עדכניות לוח הזמנים ואת פערי המידע להערכת מועד המסירה."),
										children: "הצג ניתוח מלא"
									})
								]
							}),
							/* @__PURE__ */ (0, x.jsx)("small", {
								className: "ref-ai-disclaimer",
								children: "התשובה תיפתח כאן ותישמר גם בהיסטוריית הצ׳אט."
							}),
							/* @__PURE__ */ (0, x.jsxs)("details", {
								className: "ref-history",
								children: [/* @__PURE__ */ (0, x.jsxs)("summary", { children: ["תמונות מצב · ", t?.snapshots?.length || 0] }), t?.snapshots?.slice(0, 3).map((e) => /* @__PURE__ */ (0, x.jsxs)("button", {
									onClick: () => n({
										type: "historyItems",
										snapshot: e,
										metric: e.metrics.find((e) => e.key === "approvals")
									}),
									children: [
										Fi(e.captured_at),
										" · אישורים ",
										Pi(e.metrics.find((e) => e.key === "approvals")?.value)
									]
								}, e.id))]
							})
						]
					}),
					/* @__PURE__ */ (0, x.jsx)(vi, {
						title: "לו״ז וציר אירועים",
						className: "ref-gantt",
						children: /* @__PURE__ */ (0, x.jsx)(Ni, {
							view: e,
							target: a,
							compact: !0
						}, `${e.project.id}:${m.fileId}:${e.dateRange?.from}:${e.dateRange?.to}`)
					}),
					/* @__PURE__ */ (0, x.jsxs)(vi, {
						title: "מקורות אחרונים",
						className: "ref-panel ref-docs",
						children: [/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsx)("h2", { children: "מקורות אחרונים" }), /* @__PURE__ */ (0, x.jsx)("button", {
							onClick: () => n({ type: "health" }),
							children: "כיסוי ←"
						})] }), e.documents.slice(0, 4).map((e) => /* @__PURE__ */ (0, x.jsxs)("div", {
							className: "ref-doc-row",
							children: [/* @__PURE__ */ (0, x.jsx)("span", { children: /* @__PURE__ */ (0, x.jsx)(Ii, { kind: "decisions" }) }), /* @__PURE__ */ (0, x.jsxs)("div", { children: [e.url ? /* @__PURE__ */ (0, x.jsx)("a", {
								href: e.url,
								target: "_blank",
								rel: "noreferrer",
								children: e.title
							}) : /* @__PURE__ */ (0, x.jsx)("b", { children: e.title }), /* @__PURE__ */ (0, x.jsx)("small", { children: Fi(e.ingestedAt) })] })]
						}, e.id))]
					}),
					/* @__PURE__ */ (0, x.jsxs)(vi, {
						title: "עדכונים בפרויקט",
						className: "ref-panel ref-updates",
						children: [/* @__PURE__ */ (0, x.jsx)("header", { children: /* @__PURE__ */ (0, x.jsx)("h2", { children: "עדכונים בפרויקט" }) }), e.activity.slice(0, 4).map((e) => /* @__PURE__ */ (0, x.jsxs)("button", {
							className: "ref-update-row",
							onClick: () => n({
								type: "item",
								item: e
							}),
							children: [/* @__PURE__ */ (0, x.jsx)("span", { children: /* @__PURE__ */ (0, x.jsx)(Ii, { kind: "progress" }) }), /* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("b", { children: e.title }), /* @__PURE__ */ (0, x.jsxs)("small", { children: [Fi(e.updatedAt), " · עדכון רשומה"] })] })]
						}, e.id))]
					})
				]
			})
		]
	});
}
//#endregion
//#region src/react/DashboardAiDialog.jsx
function zi({ job: e, onClose: t, onRefresh: n }) {
	let r = (0, b.useRef)(null), i = (0, b.useRef)(null), [a, o] = (0, b.useState)(null), [s, c] = (0, b.useState)(""), [l, u] = (0, b.useState)(!1);
	(0, b.useEffect)(() => (r.current?.showModal(), () => r.current?.close()), []), (0, b.useEffect)(() => {
		let t = !0;
		return o(null), c(""), e.promise.then((e) => {
			t && o(e);
		}, (e) => {
			t && c(e.message || "לא ניתן להשלים את הניתוח.");
		}), () => {
			t = !1;
		};
	}, [e]), (0, b.useEffect)(() => {
		a && i.current && window.__bidocRenderDashboardAnswer?.(i.current, a);
	}, [a]);
	async function d() {
		u(!0), c("");
		try {
			await window.__bidocContinueDashboardChat(e), t();
		} catch (e) {
			c(e.message);
		} finally {
			u(!1);
		}
	}
	return /* @__PURE__ */ (0, x.jsxs)("dialog", {
		ref: r,
		className: "db-ai-dialog",
		"aria-labelledby": "db-ai-dialog-title",
		onCancel: t,
		onClick: (e) => {
			e.target === r.current && t();
		},
		children: [
			/* @__PURE__ */ (0, x.jsxs)("header", { children: [
				/* @__PURE__ */ (0, x.jsx)("span", {
					className: "db-ai-emblem",
					children: "✦"
				}),
				/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("h2", {
					id: "db-ai-dialog-title",
					children: "BIDOC AI"
				}), /* @__PURE__ */ (0, x.jsx)("p", { children: e.context.projectName })] }),
				/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					onClick: t,
					"aria-label": "סגור חלון",
					children: "×"
				})
			] }),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "db-ai-question",
				children: [/* @__PURE__ */ (0, x.jsx)("small", { children: "השאלה שלך" }), /* @__PURE__ */ (0, x.jsx)("h3", { children: e.question })]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "db-ai-response",
				"aria-busy": !a && !s,
				children: [
					!a && !s && /* @__PURE__ */ (0, x.jsxs)("div", {
						role: "status",
						className: "db-ai-working",
						children: [
							/* @__PURE__ */ (0, x.jsx)("span", { className: "db-ai-spinner" }),
							/* @__PURE__ */ (0, x.jsx)("h3", { children: "בודק את המקורות ומכין תשובה…" }),
							/* @__PURE__ */ (0, x.jsx)("p", { children: "הניתוח מתבצע דרך הצ׳אט הראשי ונשמר כשיחה בהיסטוריה." }),
							/* @__PURE__ */ (0, x.jsx)("small", { children: "אפשר לסגור את החלון; הבקשה תמשיך ברקע." })
						]
					}),
					a && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("div", {
						className: "db-ai-answer",
						ref: i
					}), !a.dashboardSaved && /* @__PURE__ */ (0, x.jsx)("p", {
						className: "db-ai-save-warning",
						children: "התקבלה תשובה אך שמירת השיחה לא אושרה. המשך בצ׳אט אינו זמין."
					})] }),
					s && /* @__PURE__ */ (0, x.jsx)("p", {
						role: "alert",
						className: "db-ai-error",
						children: s
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("footer", { children: [
				/* @__PURE__ */ (0, x.jsx)("span", { children: a?.dashboardSaved ? "השיחה נשמרה בהיסטוריית הצ׳אט" : s ? "הפעולה לא הושלמה" : "התשובה תופיע כאן כשהניתוח יסתיים" }),
				/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					disabled: !a && !s || l,
					onClick: n,
					children: "בדוק מחדש"
				}),
				/* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					onClick: t,
					children: "סגור חלון"
				}),
				/* @__PURE__ */ (0, x.jsx)("button", {
					className: "db-ai-continue",
					type: "button",
					disabled: !a?.dashboardSaved || l,
					onClick: d,
					children: l ? "פותח…" : "המשך בצ׳אט ←"
				})
			] })
		]
	});
}
//#endregion
//#region src/react/DashboardPage.jsx
var Bi = new Intl.DateTimeFormat("he-IL", {
	day: "numeric",
	month: "short",
	year: "numeric"
}), Vi = (e) => {
	if (!e) return "לא דווח";
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "לא דווח" : Bi.format(t);
}, Hi = (e) => e == null ? "—" : new Intl.NumberFormat("he-IL").format(e), Ui = {
	intelligence: "החלטות",
	approval: "אישורים",
	question: "שאלות פתוחות",
	delay: "עיכובים",
	safety: "בטיחות",
	quality: "איכות",
	commercial: "מסחרי",
	progress: "ביצוע",
	conflict: "חוזים",
	schedule: "לו״ז"
}, Wi = {
	critical: "קריטי",
	high: "גבוה",
	medium: "בינוני",
	low: "נמוך",
	unknown: "טרם סווג",
	ready: "זמין",
	partial: "חלקי",
	stale: "לא עדכני",
	unavailable: "חסר מידע",
	empty: "אין פריטים",
	error: "לא זמין"
};
async function Gi(e, { signal: t, body: n } = {}) {
	let r = await fetch(`/api/dashboard/v1${e}`, {
		signal: t,
		cache: "no-store",
		method: n ? "POST" : "GET",
		headers: n ? { "Content-Type": "application/json" } : void 0,
		body: n ? JSON.stringify(n) : void 0
	}), i = await r.json();
	if (!r.ok) throw Object.assign(Error(i.error || "לא ניתן לטעון את המידע"), {
		code: i.code,
		status: r.status
	});
	return i;
}
function Ki({ name: e, size: t = 20 }) {
	let n = {
		grid: /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
			/* @__PURE__ */ (0, x.jsx)("rect", {
				x: "3",
				y: "3",
				width: "7",
				height: "7",
				rx: "1.5"
			}),
			/* @__PURE__ */ (0, x.jsx)("rect", {
				x: "14",
				y: "3",
				width: "7",
				height: "7",
				rx: "1.5"
			}),
			/* @__PURE__ */ (0, x.jsx)("rect", {
				x: "3",
				y: "14",
				width: "7",
				height: "7",
				rx: "1.5"
			}),
			/* @__PURE__ */ (0, x.jsx)("rect", {
				x: "14",
				y: "14",
				width: "7",
				height: "7",
				rx: "1.5"
			})
		] }),
		arrow: /* @__PURE__ */ (0, x.jsx)(x.Fragment, { children: /* @__PURE__ */ (0, x.jsx)("path", { d: "M19 12H5m6-6-6 6 6 6" }) }),
		refresh: /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("path", { d: "M20 7v5h-5M4 17v-5h5" }), /* @__PURE__ */ (0, x.jsx)("path", { d: "M6 7a7 7 0 0 1 12-1l2 6M4 12l2 6a7 7 0 0 0 12-1" })] }),
		clock: /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "9"
		}), /* @__PURE__ */ (0, x.jsx)("path", { d: "M12 7v5l3 2" })] }),
		alert: /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("path", { d: "m12 3 10 18H2L12 3Z" }), /* @__PURE__ */ (0, x.jsx)("path", { d: "M12 9v5m0 3h.01" })] }),
		document: /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("path", { d: "M14 2H5v20h14V7l-5-5Z" }), /* @__PURE__ */ (0, x.jsx)("path", { d: "M14 2v6h5M8 13h8M8 17h5" })] }),
		check: /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("path", { d: "m5 12 4 4L19 6" }), /* @__PURE__ */ (0, x.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "10"
		})] }),
		spark: /* @__PURE__ */ (0, x.jsx)(x.Fragment, { children: /* @__PURE__ */ (0, x.jsx)("path", { d: "m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" }) }),
		close: /* @__PURE__ */ (0, x.jsx)("path", { d: "m6 6 12 12M6 18 18 6" }),
		chart: /* @__PURE__ */ (0, x.jsx)(x.Fragment, { children: /* @__PURE__ */ (0, x.jsx)("path", { d: "M3 3v18h18M6 16l5-5 4 2 6-8" }) }),
		save: /* @__PURE__ */ (0, x.jsx)(x.Fragment, { children: /* @__PURE__ */ (0, x.jsx)("path", { d: "M4 3h13l4 4v14H3V3h1ZM7 3v6h10V3M7 21v-8h10v8" }) })
	};
	return /* @__PURE__ */ (0, x.jsx)("svg", {
		width: t,
		height: t,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: n[e] || n.grid
	});
}
function qi({ children: e }) {
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "db-empty",
		children: [/* @__PURE__ */ (0, x.jsx)(Ki, { name: "document" }), /* @__PURE__ */ (0, x.jsx)("p", { children: e })]
	});
}
function Ji({ detail: e, view: t, onClose: n, onAsk: r, onExpired: i }) {
	let a = (0, b.useRef)(null), [o, s] = (0, b.useState)(null), [c, l] = (0, b.useState)(""), u = (0, b.useRef)(null);
	(0, b.useEffect)(() => (a.current?.showModal(), () => a.current?.close()), []), (0, b.useEffect)(() => {
		s(null), l("");
		let n = new AbortController(), r;
		return e.type === "item" && (r = `/evidence?token=${t.queryToken}&id=${encodeURIComponent(e.item.id)}`), e.type === "metric" && (r = `/items?token=${t.queryToken}&metric=${encodeURIComponent(e.metric.key)}`), e.type === "historyItems" && (r = `/snapshot-items?project_id=${t.project.id}&snapshot_id=${e.snapshot.id}&metric=${e.metric.key}`), r ? Gi(r, { signal: n.signal }).then(s).catch(async (t) => {
			if (!n.signal.aborted) if (t.code === "context_expired" && u.current !== e) {
				u.current = e;
				try {
					await i();
				} catch (e) {
					n.signal.aborted || l(e.message);
				}
			} else t.name !== "AbortError" && l(t.message);
		}) : s({}), () => n.abort();
	}, [e, t.queryToken]);
	let d = e.type === "item" ? e.item.title : e.type === "metric" ? e.metric.label : e.type === "health" ? "עדכניות וכיסוי המידע" : e.type === "schedule" ? "לוח הזמנים — קריאה בלבד" : e.type === "historyItems" ? `${e.metric.label} · ${Vi(e.snapshot.as_of_date)}` : "תמונות מצב שמורות";
	return /* @__PURE__ */ (0, x.jsxs)("dialog", {
		ref: a,
		className: "db-dialog",
		onCancel: n,
		onClick: (e) => {
			e.target === a.current && n();
		},
		children: [/* @__PURE__ */ (0, x.jsxs)("header", { children: [/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("span", {
			className: "db-eyebrow",
			children: "BIDOC / PROJECT INTELLIGENCE"
		}), /* @__PURE__ */ (0, x.jsx)("h2", { children: d })] }), /* @__PURE__ */ (0, x.jsx)("button", {
			type: "button",
			"aria-label": "סגור פרטים",
			onClick: n,
			children: /* @__PURE__ */ (0, x.jsx)(Ki, { name: "close" })
		})] }), /* @__PURE__ */ (0, x.jsxs)("div", {
			className: "db-dialog-body",
			children: [
				c && /* @__PURE__ */ (0, x.jsx)("div", {
					role: "alert",
					className: "db-error",
					children: c
				}),
				!o && !c && /* @__PURE__ */ (0, x.jsx)("p", {
					role: "status",
					children: "טוען פרטים…"
				}),
				e.type === "metric" && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
					/* @__PURE__ */ (0, x.jsx)("p", {
						className: "db-explanation",
						children: e.metric.note
					}),
					o?.items?.length === 0 && /* @__PURE__ */ (0, x.jsx)(qi, { children: "אין פריטים במדד זה. מידע חסר מפורט בכיסוי המקורות." }),
					o?.items?.map((e) => /* @__PURE__ */ (0, x.jsxs)("article", {
						className: "db-detail-row",
						children: [
							/* @__PURE__ */ (0, x.jsx)("strong", { children: e.title }),
							/* @__PURE__ */ (0, x.jsx)("p", { children: e.summary }),
							/* @__PURE__ */ (0, x.jsxs)("small", { children: [
								Ui[e.domain],
								" · ",
								Vi(e.sourceDate),
								" · ",
								e.closed ? "סגור במקור" : "מצב: " + e.status
							] }),
							/* @__PURE__ */ (0, x.jsxs)("button", {
								type: "button",
								onClick: () => r(e),
								children: ["שאל את BIDoc על הפריט ", /* @__PURE__ */ (0, x.jsx)(Ki, {
									name: "arrow",
									size: 14
								})]
							})
						]
					}, e.id))
				] }),
				e.type === "item" && o && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
					/* @__PURE__ */ (0, x.jsx)("p", {
						className: "db-explanation",
						children: o.item.summary
					}),
					/* @__PURE__ */ (0, x.jsxs)("dl", {
						className: "db-fact-grid",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("dt", { children: "מצב במקור" }), /* @__PURE__ */ (0, x.jsx)("dd", { children: o.item.status })] }),
							/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("dt", { children: "מועד יעד" }), /* @__PURE__ */ (0, x.jsx)("dd", { children: Vi(o.item.dueDate) })] }),
							/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("dt", { children: "אחראי" }), /* @__PURE__ */ (0, x.jsx)("dd", { children: o.item.owner || "לא זוהה" })] }),
							/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("dt", { children: "עודכן במקור" }), /* @__PURE__ */ (0, x.jsx)("dd", { children: Vi(o.item.updatedAt) })] })
						]
					}),
					/* @__PURE__ */ (0, x.jsx)("h3", { children: "הראיות שמאחורי הנושא" }),
					!o.sources?.length && /* @__PURE__ */ (0, x.jsx)(qi, { children: o.note || "לא נמצאו מקורות מקושרים לפריט זה. אין בכך אימות של המסקנה." }),
					o.sources?.map((e) => /* @__PURE__ */ (0, x.jsxs)("article", {
						className: "db-evidence",
						children: [
							/* @__PURE__ */ (0, x.jsxs)("small", { children: [
								e.sourceTable,
								" · ",
								Vi(e.date)
							] }),
							/* @__PURE__ */ (0, x.jsx)("blockquote", { children: e.excerpt || "אין ציטוט שמור" }),
							/* @__PURE__ */ (0, x.jsxs)("bdi", { children: ["מזהה מקור: ", e.sourceId] }),
							e.url && /* @__PURE__ */ (0, x.jsx)("a", {
								href: e.url,
								target: "_blank",
								rel: "noreferrer",
								children: "פתח מקור"
							})
						]
					}, e.id)),
					/* @__PURE__ */ (0, x.jsxs)("button", {
						type: "button",
						className: "db-primary",
						onClick: () => r(o.item),
						children: [/* @__PURE__ */ (0, x.jsx)(Ki, { name: "spark" }), "שאל את BIDoc"]
					})
				] }),
				e.type === "health" && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [/* @__PURE__ */ (0, x.jsx)("p", {
					className: "db-explanation",
					children: "מועד חישוב אינו מועד עדכון של המידע. הטבלאות הקיימות משמשות לקריאה בלבד."
				}), t.sourceHealth.map((e) => /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "db-health-row",
					children: [
						/* @__PURE__ */ (0, x.jsxs)("div", { children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: e.label }), /* @__PURE__ */ (0, x.jsx)("small", { children: e.reason || `עדכון רשומה אחרון: ${Vi(e.sourceUpdatedAt)}` })] }),
						/* @__PURE__ */ (0, x.jsxs)("span", { children: [Hi(e.count), " רשומות"] }),
						/* @__PURE__ */ (0, x.jsx)("span", {
							className: `db-badge is-${e.status}`,
							children: Wi[e.status] || e.status
						})
					]
				}, e.key))] }),
				e.type === "schedule" && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
					/* @__PURE__ */ (0, x.jsxs)("p", {
						className: "db-explanation",
						children: [t.schedule.title, " · התאריכים להלן הם תכנון, לא ראיות ביצוע. בסיס מאושר ותחזית פרויקט טרם הוגדרו."]
					}),
					t.schedule.timeline.map((e) => /* @__PURE__ */ (0, x.jsxs)("div", {
						className: "db-detail-row",
						children: [/* @__PURE__ */ (0, x.jsx)("strong", { children: e.title }), /* @__PURE__ */ (0, x.jsxs)("p", { children: [
							Vi(e.start),
							" — ",
							Vi(e.end)
						] })]
					}, e.id)),
					/* @__PURE__ */ (0, x.jsxs)("p", {
						className: "db-footnote",
						children: [
							"פעילויות בגרסה הנבחרת; ",
							Hi(t.schedule.taskCount),
							" פעילויות בלוח המקור."
						]
					})
				] }),
				e.type === "historyItems" && /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
					/* @__PURE__ */ (0, x.jsx)("p", {
						className: "db-explanation",
						children: "הפריטים שנכללו בזמן השמירה. מצבי המקור כיום עשויים להיות שונים."
					}),
					o?.rows?.map((e) => /* @__PURE__ */ (0, x.jsxs)("div", {
						className: "db-detail-row",
						children: [/* @__PURE__ */ (0, x.jsxs)("bdi", { children: [
							e.source_table,
							" / ",
							e.source_id
						] }), /* @__PURE__ */ (0, x.jsxs)("p", { children: ["מצב בזמן השמירה: ", e.native_status] })]
					}, e.member_key)),
					o?.rows?.length === 0 && /* @__PURE__ */ (0, x.jsx)(qi, { children: "אין פריטים שמורים למדד זה." })
				] })
			]
		})]
	});
}
function Yi() {
	let [e, t] = (0, b.useState)(location.hash === "#dashboard"), [n, r] = (0, b.useState)([]), [i, a] = (0, b.useState)(""), [o, s] = (0, b.useState)(""), [c, l] = (0, b.useState)({
		from: "",
		to: ""
	}), [u, d] = (0, b.useState)(""), [f, p] = (0, b.useState)(""), [m, h] = (0, b.useState)(null), [g, _] = (0, b.useState)(!1), [v, y] = (0, b.useState)(""), [S, C] = (0, b.useState)(null), [w, T] = (0, b.useState)(null), [E, D] = (0, b.useState)(""), [O, ee] = (0, b.useState)(!1), [k, A] = (0, b.useState)(7), [j, M] = (0, b.useState)(""), N = (0, b.useRef)(0), P = (0, b.useRef)(null), [F, I] = (0, b.useState)(null), [L, R] = (0, b.useState)(!1), z = hi();
	(0, b.useEffect)(() => {
		L && z.toast?.job === F && z.read(F);
	}, [
		L,
		F,
		z.toast
	]);
	function B(e) {
		z.read(e), I(e), R(!0);
	}
	function V(e) {
		z.track(e), I(e), R(!0);
	}
	let [H, te] = (0, b.useState)("overview"), [ne, re] = (0, b.useState)(null), ie = (0, b.useRef)(0), [ae, oe] = (0, b.useState)(!0);
	(0, b.useEffect)(() => {
		let e = document.getElementById("dashboard"), n = new MutationObserver(() => t(e.classList.contains("active")));
		return e && n.observe(e, {
			attributes: !0,
			attributeFilter: ["class"]
		}), () => n.disconnect();
	}, []), (0, b.useEffect)(() => {
		if (!e || n.length) return;
		let t = new AbortController();
		return Gi("/projects", { signal: t.signal }).then((e) => {
			r(e.projects);
			let t;
			try {
				t = localStorage.getItem("bidoc-dashboard-project");
			} catch {}
			d(e.projects.find((e) => e.id === t)?.id || e.projects[0]?.id || "");
		}).catch((e) => {
			e.name !== "AbortError" && y(e.message);
		}).finally(() => {
			t.signal.aborted || oe(!1);
		}), () => t.abort();
	}, [e, n.length]), (0, b.useEffect)(() => {
		if (!e || !u) return;
		let t = new AbortController(), n = ++N.current;
		return h(null), C(null), y(""), _(!0), D(""), T(null), Gi(`/overview?project_id=${u}${f ? "&file_id=" + encodeURIComponent(f) : ""}&date_from=${c.from}&date_to=${c.to}`, { signal: t.signal }).then((e) => {
			n === N.current && h(e);
		}).catch((e) => {
			e.name !== "AbortError" && n === N.current && y(e.message);
		}).finally(() => {
			n === N.current && _(!1);
		}), Gi(`/history?project_id=${u}`, { signal: t.signal }).then((e) => {
			n === N.current && T(e);
		}).catch(() => {}), () => {
			t.abort(), N.current++;
		};
	}, [
		e,
		u,
		f,
		c
	]);
	async function se() {
		let e = N.current;
		_(!0), y("");
		try {
			let t = await Gi("/refresh", { body: {
				project_id: u,
				file_id: f || null,
				date_from: c.from,
				date_to: c.to
			} });
			e === N.current && (h(t), D("הנתונים נרעננו. מקורות הפרויקט לא שונו."));
		} catch (t) {
			e === N.current && y(t.message);
		} finally {
			e === N.current && _(!1);
		}
	}
	function ce() {
		let e = N.current;
		if (P.current?.generation === e) return P.current.promise;
		let t = { generation: e };
		return t.promise = Gi("/refresh", { body: {
			project_id: u,
			file_id: f || null,
			date_from: c.from,
			date_to: c.to
		} }).then((t) => {
			if (e !== N.current) throw new DOMException("Aborted", "AbortError");
			return h(t), t;
		}).finally(() => {
			P.current === t && (P.current = null);
		}), P.current = t, t.promise;
	}
	async function le() {
		let e = N.current;
		ee(!0), y("");
		try {
			let t = await Gi("/snapshots", { body: { token: m.queryToken } });
			if (e !== N.current) return;
			h(t.overview), D(t.saved.reused ? "תמונת מצב זהה כבר שמורה." : "תמונת המצב נשמרה.");
			let n = await Gi(`/history?project_id=${u}`);
			e === N.current && T(n);
		} catch (t) {
			e === N.current && y(t.message);
		} finally {
			ee(!1);
		}
	}
	async function ue(e) {
		let t = ++ie.current, n = N.current, r = (r) => {
			t === ie.current && n === N.current && re({
				item: e,
				sources: r,
				request: t,
				projectId: m.project.id
			});
		};
		if (e.activityKey) {
			r([]);
			return;
		}
		try {
			let t;
			try {
				t = await Gi("/evidence?token=" + encodeURIComponent(m.queryToken) + "&id=" + encodeURIComponent(e.id));
			} catch (n) {
				if (n.code !== "context_expired") throw n;
				let r = await ce();
				t = await Gi("/evidence?token=" + encodeURIComponent(r.queryToken) + "&id=" + encodeURIComponent(e.id));
			}
			r(t.sources || []);
		} catch {
			r([]);
		}
	}
	function de(e, t) {
		if (C(null), window.__bidocRunDashboardChat) {
			let n = window.__bidocRunDashboardChat({
				projectId: m.project.id,
				projectName: m.project.name,
				fileId: f || null,
				dateFrom: c.from,
				dateTo: c.to,
				token: m.queryToken,
				itemId: e?.id || null,
				question: t || `מה המצב של ״${e.title}״, על מה הוא מבוסס ומה נדרש לעשות?`
			});
			n.settled ? B(n) : V(n);
		} else y("הצ׳אט עדיין נטען. נסה שוב בעוד רגע.");
	}
	m?.schedule, m?.activity.filter((e) => Date.parse(e.updatedAt) >= Date.now() - k * 864e5), m?.metrics.slice(0, 4);
	let fe = m?.sourceHealth.filter((e) => !e.complete).length || 0;
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "db-page",
		dir: "rtl",
		children: [
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "db-appbar",
				children: [/* @__PURE__ */ (0, x.jsxs)("a", {
					className: "db-wordmark",
					href: "#dashboard",
					children: ["BIDOC", /* @__PURE__ */ (0, x.jsx)("span", { children: "PROJECT CONTROL" })]
				}), /* @__PURE__ */ (0, x.jsxs)("nav", {
					"aria-label": "ניווט סביבת הבקרה",
					children: [
						/* @__PURE__ */ (0, x.jsx)("button", {
							"aria-pressed": H === "overview",
							onClick: () => {
								te("overview"), document.getElementById("dashboard")?.scrollTo({
									top: 0,
									behavior: "smooth"
								});
							},
							children: "סקירה"
						}),
						/* @__PURE__ */ (0, x.jsx)("button", {
							"aria-pressed": H === "planning",
							onClick: () => {
								te("planning"), document.getElementById("db-planning")?.scrollIntoView({
									behavior: "smooth",
									block: "center"
								});
							},
							children: "תכנון ואירועים"
						}),
						/* @__PURE__ */ (0, x.jsx)("button", {
							"aria-pressed": H === "work",
							onClick: () => {
								te("work"), document.getElementById("db-worklist")?.scrollIntoView({
									behavior: "smooth",
									block: "center"
								});
							},
							children: "נושאים לטיפול"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, x.jsxs)("header", {
				className: "db-page-header",
				children: [
					/* @__PURE__ */ (0, x.jsxs)("div", { children: [
						/* @__PURE__ */ (0, x.jsx)("span", {
							className: "db-eyebrow",
							children: "סביבת עבודה / ניהול פרויקט"
						}),
						/* @__PURE__ */ (0, x.jsxs)("h1", { children: [m?.project.name || "מרכז בקרה", /* @__PURE__ */ (0, x.jsx)("span", {
							className: "db-title-dot",
							children: "."
						})] }),
						/* @__PURE__ */ (0, x.jsx)("p", { children: "לוח בקרה ראשי" })
					] }),
					/* @__PURE__ */ (0, x.jsxs)("div", {
						className: "db-project-picker",
						children: [/* @__PURE__ */ (0, x.jsx)("label", {
							htmlFor: "db-project",
							children: "הפרויקט שלי"
						}), /* @__PURE__ */ (0, x.jsxs)("select", {
							id: "db-project",
							value: u,
							onChange: (e) => {
								d(e.target.value), p(""), a(""), s(""), l({
									from: "",
									to: ""
								});
								try {
									localStorage.setItem("bidoc-dashboard-project", e.target.value);
								} catch {}
							},
							children: [/* @__PURE__ */ (0, x.jsx)("option", {
								value: "",
								disabled: !0,
								children: "בחר פרויקט"
							}), n.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
								value: e.id,
								children: e.name
							}, e.id))]
						})]
					}),
					/* @__PURE__ */ (0, x.jsx)(_i, {
						entries: z.entries,
						toast: L && z.toast?.job === F ? null : z.toast,
						onOpen: B,
						onDismiss: z.dismiss
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						className: "db-back",
						onClick: () => window.__bidocActivateTab?.("chat"),
						children: "חזרה למערכת ↗"
					})
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("form", {
				className: "db-date-filter",
				onSubmit: (e) => {
					e.preventDefault(), !(i && o && i > o) && l({
						from: i,
						to: o
					});
				},
				children: [
					/* @__PURE__ */ (0, x.jsx)("strong", { children: "טווח תאריכים" }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["מתאריך", /* @__PURE__ */ (0, x.jsx)("input", {
						type: "date",
						"aria-label": "מתאריך",
						value: i,
						max: o || void 0,
						onChange: (e) => a(e.target.value)
					})] }),
					/* @__PURE__ */ (0, x.jsxs)("label", { children: ["עד תאריך", /* @__PURE__ */ (0, x.jsx)("input", {
						type: "date",
						"aria-label": "עד תאריך",
						value: o,
						min: i || void 0,
						onChange: (e) => s(e.target.value)
					})] }),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "submit",
						disabled: g,
						children: "החל טווח"
					}),
					/* @__PURE__ */ (0, x.jsx)("button", {
						type: "button",
						onClick: () => {
							a(""), s(""), l({
								from: "",
								to: ""
							});
						},
						children: "מאז תחילת הפרויקט"
					}),
					/* @__PURE__ */ (0, x.jsxs)("small", { children: [!c.from && !c.to ? "כל תקופת הפרויקט" : `${c.from || "תחילת הפרויקט"} — ${c.to || "ללא הגבלת סיום"}`, " · לפי תאריך המקור, ובאין תאריך — תאריך הרשומה. הלוח מציג פעילויות החופפות לטווח. המצבים הם המצבים הנוכחיים."] }),
					m?.dateRange?.excludedUndated > 0 && /* @__PURE__ */ (0, x.jsxs)("small", { children: [m.dateRange.excludedUndated, " רשומות ללא תאריך אינן נכללות בטווח."] })
				]
			}),
			/* @__PURE__ */ (0, x.jsxs)("div", {
				className: "db-toolbar",
				children: [/* @__PURE__ */ (0, x.jsxs)("div", {
					className: "db-time",
					children: [
						/* @__PURE__ */ (0, x.jsx)("span", { className: "db-live-dot" }),
						/* @__PURE__ */ (0, x.jsx)("span", { children: "מצב נוכחי" }),
						/* @__PURE__ */ (0, x.jsx)("span", { className: "db-separator" }),
						"נכון ל־",
						Vi(m?.asOf || /* @__PURE__ */ new Date())
					]
				}), /* @__PURE__ */ (0, x.jsxs)("div", {
					className: "db-toolbar-actions",
					children: [
						/* @__PURE__ */ (0, x.jsxs)("button", {
							type: "button",
							disabled: !m,
							onClick: () => C({ type: "health" }),
							children: [/* @__PURE__ */ (0, x.jsx)(Ki, {
								name: "grid",
								size: 15
							}), fe ? `${fe} מקורות לא זמינים` : "מקורות ועדכניות"]
						}),
						/* @__PURE__ */ (0, x.jsxs)("button", {
							type: "button",
							disabled: !u || g || O,
							onClick: se,
							children: [/* @__PURE__ */ (0, x.jsx)(Ki, {
								name: "refresh",
								size: 15
							}), g ? "מרענן…" : "רענון"]
						}),
						/* @__PURE__ */ (0, x.jsxs)("button", {
							type: "button",
							disabled: !m || O || g || w?.available === !1,
							onClick: le,
							children: [/* @__PURE__ */ (0, x.jsx)(Ki, {
								name: "save",
								size: 15
							}), O ? "שומר…" : "שמור תמונת מצב"]
						})
					]
				})]
			}),
			E && /* @__PURE__ */ (0, x.jsx)("div", {
				className: "db-notice",
				role: "status",
				children: E
			}),
			v && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "db-error",
				role: "alert",
				children: [v, /* @__PURE__ */ (0, x.jsx)("button", {
					type: "button",
					onClick: se,
					disabled: !u || g,
					children: "נסה שוב"
				})]
			}),
			F && !L && /* @__PURE__ */ (0, x.jsx)("button", {
				className: "db-ai-reopen",
				onClick: () => {
					B(F);
				},
				children: "פתח ניתוח BIDOC AI האחרון"
			}),
			!m && g && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "db-loading",
				role: "status",
				children: [
					/* @__PURE__ */ (0, x.jsx)("div", { className: "db-skeleton" }),
					/* @__PURE__ */ (0, x.jsx)("div", { className: "db-skeleton" }),
					/* @__PURE__ */ (0, x.jsx)("p", { children: "מחבר את תמונת הפרויקט מהמקורות…" })
				]
			}),
			!m && !g && !v && /* @__PURE__ */ (0, x.jsx)(qi, { children: ae ? "טוען את סביבת העבודה…" : n.length ? "בחר פרויקט כדי להציג את הנתונים." : "לא נמצאו פרויקטים פעילים בחיבור." }),
			m && /* @__PURE__ */ (0, x.jsx)(Ri, {
				view: m,
				history: w,
				onDetail: C,
				onAsk: de,
				onSchedule: ue,
				scheduleTarget: ne,
				onInsightJob: z.track,
				onInsightOpen: B,
				pendingJobs: z.entries.filter((e) => e.status === "pending" && e.job.context.projectId === m.project.id).map((e) => e.job)
			}),
			m && /* @__PURE__ */ (0, x.jsxs)("div", {
				className: "db-version-footer",
				children: [/* @__PURE__ */ (0, x.jsx)("label", {
					htmlFor: "db-version",
					children: "גרסת לוח"
				}), /* @__PURE__ */ (0, x.jsx)("select", {
					id: "db-version",
					value: f || m.schedule.fileId || "",
					onChange: (e) => p(e.target.value),
					children: m.schedule.files.map((e) => /* @__PURE__ */ (0, x.jsx)("option", {
						value: e.id,
						children: e.name
					}, e.id))
				})]
			}),
			S && m && /* @__PURE__ */ (0, x.jsx)(Ji, {
				detail: S,
				view: m,
				onClose: () => C(null),
				onAsk: de,
				onExpired: ce
			}),
			L && F && /* @__PURE__ */ (0, x.jsx)(zi, {
				job: F,
				onClose: () => R(!1),
				onRefresh: () => V(window.__bidocRunDashboardChat(F.context, { force: !0 }))
			}, F.sessionId)
		]
	});
}
//#endregion
//#region src/react/main.jsx
var Xi = /* @__PURE__ */ new WeakMap();
function Zi({ label: e = "React bridge ready" }) {
	return /* @__PURE__ */ (0, x.jsx)("span", {
		className: "reactBridgeStatus",
		"data-react-ready": "true",
		children: e
	});
}
var Qi = {
	status: Zi,
	settings: Ae,
	workflow: Fe,
	insights: Qe,
	schedule: wn,
	contracts: mi,
	dashboard: Yi
};
function $i(e) {
	let t = Qi[e.dataset.reactIsland];
	if (!t || Xi.has(e)) return !1;
	let n = e.dataset.reactProps ? JSON.parse(e.dataset.reactProps) : {}, r = (0, y.createRoot)(e);
	return r.render(/* @__PURE__ */ (0, x.jsx)(b.StrictMode, { children: /* @__PURE__ */ (0, x.jsx)(t, { ...n }) })), Xi.set(e, r), !0;
}
function ea(e = document) {
	return Array.from(e.querySelectorAll("[data-react-island]")).reduce((e, t) => e + +!!$i(t), 0);
}
typeof window < "u" && (window.BiDocReact = {
	islands: Object.keys(Qi),
	mountReactIslands: ea,
	version: "0.1.0"
}, document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => ea(), { once: !0 }) : ea());
//#endregion
export { ea as mountReactIslands };
