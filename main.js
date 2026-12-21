(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../../opt/files/node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "../../opt/files/node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l = /* @__PURE__ */ Symbol.for("react.element");
      var n = /* @__PURE__ */ Symbol.for("react.portal");
      var p = /* @__PURE__ */ Symbol.for("react.fragment");
      var q = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var r = /* @__PURE__ */ Symbol.for("react.profiler");
      var t = /* @__PURE__ */ Symbol.for("react.provider");
      var u = /* @__PURE__ */ Symbol.for("react.context");
      var v = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var w = /* @__PURE__ */ Symbol.for("react.suspense");
      var x = /* @__PURE__ */ Symbol.for("react.memo");
      var y = /* @__PURE__ */ Symbol.for("react.lazy");
      var z = Symbol.iterator;
      function A(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z && a[z] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C = Object.assign;
      var D = {};
      function E(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      E.prototype.isReactComponent = {};
      E.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F() {
      }
      F.prototype = E.prototype;
      function G(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      var H = G.prototype = new F();
      H.constructor = G;
      C(H, E.prototype);
      H.isPureReactComponent = true;
      var I = Array.isArray;
      var J = Object.prototype.hasOwnProperty;
      var K = { current: null };
      var L = { key: true, ref: true, __self: true, __source: true };
      function M(a, b, e) {
        var d, c = {}, k = null, h = null;
        if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e;
        else if (1 < g) {
          for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
          c.children = f;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l, type: a, key: k, ref: h, props: c, _owner: K.current };
      }
      function N(a, b) {
        return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P = /\/+/g;
      function Q(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R(a, b, e, d, c) {
        var k = typeof a;
        if ("undefined" === k || "boolean" === k) a = null;
        var h = false;
        if (null === a) h = true;
        else switch (k) {
          case "string":
          case "number":
            h = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l:
              case n:
                h = true;
            }
        }
        if (h) return h = a, c = c(h), a = "" === d ? "." + Q(h, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c, b, e, "", function(a2) {
          return a2;
        })) : null != c && (O(c) && (c = N(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
        h = 0;
        d = "" === d ? "." : d + ":";
        if (I(a)) for (var g = 0; g < a.length; g++) {
          k = a[g];
          var f = d + Q(k, g);
          h += R(k, b, e, f, c);
        }
        else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h += R(k, b, e, f, c);
        else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h;
      }
      function S(a, b, e) {
        if (null == a) return a;
        var d = [], c = 0;
        R(a, d, "", "", function(a2) {
          return b.call(e, a2, c++);
        });
        return d;
      }
      function T(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U = { current: null };
      var V = { transition: null };
      var W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
      function X() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S, forEach: function(a, b, e) {
        S(a, function() {
          b.apply(this, arguments);
        }, e);
      }, count: function(a) {
        var b = 0;
        S(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G;
      exports.StrictMode = q;
      exports.Suspense = w;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
      exports.act = X;
      exports.cloneElement = function(a, b, e) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c = a.key, k = a.ref, h = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k = b.ref, h = K.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
        }
        var f = arguments.length - 2;
        if (1 === f) d.children = e;
        else if (1 < f) {
          g = Array(f);
          for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M;
      exports.createFactory = function(a) {
        var b = M.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v, render: a };
      };
      exports.isValidElement = O;
      exports.lazy = function(a) {
        return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V.transition;
        V.transition = {};
        try {
          a();
        } finally {
          V.transition = b;
        }
      };
      exports.unstable_act = X;
      exports.useCallback = function(a, b) {
        return U.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e) {
        return U.current.useImperativeHandle(a, b, e);
      };
      exports.useInsertionEffect = function(a, b) {
        return U.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e) {
        return U.current.useReducer(a, b, e);
      };
      exports.useRef = function(a) {
        return U.current.useRef(a);
      };
      exports.useState = function(a) {
        return U.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e) {
        return U.current.useSyncExternalStore(a, b, e);
      };
      exports.useTransition = function() {
        return U.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // ../../opt/files/node_modules/react/index.js
  var require_react = __commonJS({
    "../../opt/files/node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "../../opt/files/node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e = a[d];
          if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
          else break a;
        }
      }
      function h(a) {
        return 0 === a.length ? null : a[0];
      }
      function k(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e = a.length, w = e >>> 1; d < w; ) {
            var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x = a[n];
            if (0 > g(C, c)) n < e && 0 > g(x, C) ? (a[d] = x, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
            else if (n < e && 0 > g(x, c)) a[d] = x, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l = performance;
        exports.unstable_now = function() {
          return l.now();
        };
      } else {
        p = Date, q = p.now();
        exports.unstable_now = function() {
          return p.now() - q;
        };
      }
      var l;
      var p;
      var q;
      var r = [];
      var t = [];
      var u = 1;
      var v = null;
      var y = 3;
      var z = false;
      var A = false;
      var B = false;
      var D = "function" === typeof setTimeout ? setTimeout : null;
      var E = "function" === typeof clearTimeout ? clearTimeout : null;
      var F = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G(a) {
        for (var b = h(t); null !== b; ) {
          if (null === b.callback) k(t);
          else if (b.startTime <= a) k(t), b.sortIndex = b.expirationTime, f(r, b);
          else break;
          b = h(t);
        }
      }
      function H(a) {
        B = false;
        G(a);
        if (!A) if (null !== h(r)) A = true, I(J);
        else {
          var b = h(t);
          null !== b && K(H, b.startTime - a);
        }
      }
      function J(a, b) {
        A = false;
        B && (B = false, E(L), L = -1);
        z = true;
        var c = y;
        try {
          G(b);
          for (v = h(r); null !== v && (!(v.expirationTime > b) || a && !M()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e ? v.callback = e : v === h(r) && k(r);
              G(b);
            } else k(r);
            v = h(r);
          }
          if (null !== v) var w = true;
          else {
            var m = h(t);
            null !== m && K(H, m.startTime - b);
            w = false;
          }
          return w;
        } finally {
          v = null, y = c, z = false;
        }
      }
      var N = false;
      var O = null;
      var L = -1;
      var P = 5;
      var Q = -1;
      function M() {
        return exports.unstable_now() - Q < P ? false : true;
      }
      function R() {
        if (null !== O) {
          var a = exports.unstable_now();
          Q = a;
          var b = true;
          try {
            b = O(true, a);
          } finally {
            b ? S() : (N = false, O = null);
          }
        } else N = false;
      }
      var S;
      if ("function" === typeof F) S = function() {
        F(R);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T = new MessageChannel(), U = T.port2;
        T.port1.onmessage = R;
        S = function() {
          U.postMessage(null);
        };
      } else S = function() {
        D(R, 0);
      };
      var T;
      var U;
      function I(a) {
        O = a;
        N || (N = true, S());
      }
      function K(a, b) {
        L = D(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A || z || (A = true, I(J));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e = -1;
            break;
          case 2:
            e = 250;
            break;
          case 5:
            e = 1073741823;
            break;
          case 4:
            e = 1e4;
            break;
          default:
            e = 5e3;
        }
        e = c + e;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f(t, a), null === h(r) && a === h(t) && (B ? (E(L), L = -1) : B = true, K(H, c - d))) : (a.sortIndex = e, f(r, a), A || z || (A = true, I(J)));
        return a;
      };
      exports.unstable_shouldYield = M;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    }
  });

  // ../../opt/files/node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "../../opt/files/node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "../../opt/files/node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa = require_react();
      var ca = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da = /* @__PURE__ */ new Set();
      var ea = {};
      function fa(a, b) {
        ha(a, b);
        ha(a + "Capture", b);
      }
      function ha(a, b) {
        ea[a] = b;
        for (a = 0; a < b.length; a++) da.add(b[a]);
      }
      var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la = {};
      var ma = {};
      function oa(a) {
        if (ja.call(ma, a)) return true;
        if (ja.call(la, a)) return false;
        if (ka.test(a)) return ma[a] = true;
        la[a] = true;
        return false;
      }
      function pa(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a, b, c, d, e, f, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f;
        this.removeEmptyString = g;
      }
      var z = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z[a] = new v(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z[b] = new v(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z[a] = new v(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z[a] = new v(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z[a] = new v(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z[a] = new v(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra = /[\-:]([a-z])/g;
      function sa(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra,
          sa
        );
        z[b] = new v(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta(a, b, c, d) {
        var e = z.hasOwnProperty(b) ? z[b] : null;
        if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va = /* @__PURE__ */ Symbol.for("react.element");
      var wa = /* @__PURE__ */ Symbol.for("react.portal");
      var ya = /* @__PURE__ */ Symbol.for("react.fragment");
      var za = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var Aa = /* @__PURE__ */ Symbol.for("react.profiler");
      var Ba = /* @__PURE__ */ Symbol.for("react.provider");
      var Ca = /* @__PURE__ */ Symbol.for("react.context");
      var Da = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var Ea = /* @__PURE__ */ Symbol.for("react.suspense");
      var Fa = /* @__PURE__ */ Symbol.for("react.suspense_list");
      var Ga = /* @__PURE__ */ Symbol.for("react.memo");
      var Ha = /* @__PURE__ */ Symbol.for("react.lazy");
      var Ia = /* @__PURE__ */ Symbol.for("react.offscreen");
      var Ja = Symbol.iterator;
      function Ka(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja && a[Ja] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A = Object.assign;
      var La;
      function Ma(a) {
        if (void 0 === La) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La = b && b[1] || "";
        }
        return "\n" + La + a;
      }
      var Na = false;
      function Oa(a, b) {
        if (!a || Na) return "";
        Na = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l) {
              var d = l;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l) {
              d = l;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l) {
              d = l;
            }
            a();
          }
        } catch (l) {
          if (l && d && "string" === typeof l.stack) {
            for (var e = l.stack.split("\n"), f = d.stack.split("\n"), g = e.length - 1, h = f.length - 1; 1 <= g && 0 <= h && e[g] !== f[h]; ) h--;
            for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f[h]) {
              if (1 !== g || 1 !== h) {
                do
                  if (g--, h--, 0 > h || e[g] !== f[h]) {
                    var k = "\n" + e[g].replace(" at new ", " at ");
                    a.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a.displayName));
                    return k;
                  }
                while (1 <= g && 0 <= h);
              }
              break;
            }
          }
        } finally {
          Na = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
      }
      function Pa(a) {
        switch (a.tag) {
          case 5:
            return Ma(a.type);
          case 16:
            return Ma("Lazy");
          case 13:
            return Ma("Suspense");
          case 19:
            return Ma("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa(a.type, false), a;
          case 11:
            return a = Oa(a.type.render, false), a;
          case 1:
            return a = Oa(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya:
            return "Fragment";
          case wa:
            return "Portal";
          case Aa:
            return "Profiler";
          case za:
            return "StrictMode";
          case Ea:
            return "Suspense";
          case Fa:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca:
            return (a.displayName || "Context") + ".Consumer";
          case Ba:
            return (a._context.displayName || "Context") + ".Provider";
          case Da:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga:
            return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
          case Ha:
            b = a._payload;
            a = a._init;
            try {
              return Qa(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa(b);
          case 8:
            return b === za ? "StrictMode" : "Mode";
          case 22:
            return "Offscreen";
          case 12:
            return "Profiler";
          case 21:
            return "Scope";
          case 13:
            return "Suspense";
          case 19:
            return "SuspenseList";
          case 25:
            return "TracingMarker";
          case 1:
          case 0:
          case 17:
          case 2:
          case 14:
          case 15:
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e = c.get, f = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya(a, b) {
        var c = b.checked;
        return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
          for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa(c);
          b = null;
          for (e = 0; e < a.length; e++) {
            if (a[e].value === c) {
              a[e].selected = true;
              d && (a[e].defaultSelected = true);
              return;
            }
            null !== b || a[e].disabled || (b = a[e]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa(c) };
      }
      function ib(a, b) {
        var c = Sa(b.value), d = Sa(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = (function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e);
          });
        } : a;
      })(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e) : a[c] = e;
        }
      }
      var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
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
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e, f, g, h, k) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e, f, g, h, k) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e, f, g, h, k) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e = c.return;
          if (null === e) break;
          var f = e.alternate;
          if (null === f) {
            d = e.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e.child === f.child) {
            for (f = e.child; f; ) {
              if (f === c) return Xb(e), a;
              if (f === d) return Xb(e), b;
              f = f.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e, d = f;
          else {
            for (var g = false, h = e.child; h; ) {
              if (h === c) {
                g = true;
                c = e;
                d = f;
                break;
              }
              if (h === d) {
                g = true;
                d = e;
                c = f;
                break;
              }
              h = h.sibling;
            }
            if (!g) {
              for (h = f.child; h; ) {
                if (h === c) {
                  g = true;
                  c = f;
                  d = e;
                  break;
                }
                if (h === d) {
                  g = true;
                  d = f;
                  c = e;
                  break;
                }
                h = h.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca.unstable_scheduleCallback;
      var bc = ca.unstable_cancelCallback;
      var cc = ca.unstable_shouldYield;
      var dc = ca.unstable_requestPaint;
      var B = ca.unstable_now;
      var ec = ca.unstable_getCurrentPriorityLevel;
      var fc = ca.unstable_ImmediatePriority;
      var gc = ca.unstable_UserBlockingPriority;
      var hc = ca.unstable_NormalPriority;
      var ic = ca.unstable_LowPriority;
      var jc = ca.unstable_IdlePriority;
      var kc = null;
      var lc = null;
      function mc(a) {
        if (lc && "function" === typeof lc.onCommitFiberRoot) try {
          lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc = Math.clz32 ? Math.clz32 : nc;
      var pc = Math.log;
      var qc = Math.LN2;
      function nc(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
      }
      var rc = 64;
      var sc = 4194304;
      function tc(a) {
        switch (a & -a) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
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
          case 2097152:
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e = a.suspendedLanes, f = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h = g & ~e;
          0 !== h ? d = tc(h) : (f &= g, 0 !== f && (d = tc(f)));
        } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f && (d = tc(f));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f = b & -b, e >= f || 16 === e && 0 !== (f & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
        return d;
      }
      function vc(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
          case 8:
          case 16:
          case 32:
          case 64:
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
          case 2097152:
            return b + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return -1;
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function wc(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f = a.pendingLanes; 0 < f; ) {
          var g = 31 - oc(f), h = 1 << g, k = e[g];
          if (-1 === k) {
            if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
          } else k <= b && (a.expiredLanes |= h);
          f &= ~h;
        }
      }
      function xc(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc() {
        var a = rc;
        rc <<= 1;
        0 === (rc & 4194240) && (rc = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e = 31 - oc(c), f = 1 << e;
          b[e] = 0;
          d[e] = -1;
          a[e] = -1;
          c &= ~f;
        }
      }
      function Cc(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc(c), e = 1 << d;
          e & b | a[d] & b && (a[d] |= b);
          c &= ~e;
        }
      }
      var C = 0;
      function Dc(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec;
      var Fc;
      var Gc;
      var Hc;
      var Ic;
      var Jc = false;
      var Kc = [];
      var Lc = null;
      var Mc = null;
      var Nc = null;
      var Oc = /* @__PURE__ */ new Map();
      var Pc = /* @__PURE__ */ new Map();
      var Qc = [];
      var Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e, f) {
        if (null === a || a.nativeEvent !== f) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e && -1 === b.indexOf(e) && b.push(e);
        return a;
      }
      function Uc(a, b, c, d, e) {
        switch (b) {
          case "focusin":
            return Lc = Tc(Lc, a, b, c, d, e), true;
          case "dragenter":
            return Mc = Tc(Mc, a, b, c, d, e), true;
          case "mouseover":
            return Nc = Tc(Nc, a, b, c, d, e), true;
          case "pointerover":
            var f = e.pointerId;
            Oc.set(f, Tc(Oc.get(f) || null, a, b, c, d, e));
            return true;
          case "gotpointercapture":
            return f = e.pointerId, Pc.set(f, Tc(Pc.get(f) || null, a, b, c, d, e)), true;
        }
        return false;
      }
      function Vc(a) {
        var b = Wc(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc(a) && c.delete(b);
      }
      function $c() {
        Jc = false;
        null !== Lc && Xc(Lc) && (Lc = null);
        null !== Mc && Xc(Mc) && (Mc = null);
        null !== Nc && Xc(Nc) && (Nc = null);
        Oc.forEach(Zc);
        Pc.forEach(Zc);
      }
      function ad(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
      }
      function bd(a) {
        function b(b2) {
          return ad(b2, a);
        }
        if (0 < Kc.length) {
          ad(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc && ad(Lc, a);
        null !== Mc && ad(Mc, a);
        null !== Nc && ad(Nc, a);
        Oc.forEach(b);
        Pc.forEach(b);
        for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
      }
      var cd = ua.ReactCurrentBatchConfig;
      var dd = true;
      function ed(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 1, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function gd(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 4, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function fd(a, b, c, d) {
        if (dd) {
          var e = Yc(a, b, c, d);
          if (null === e) hd(a, b, d, id, c), Sc(a, d);
          else if (Uc(e, a, b, c, d)) d.stopPropagation();
          else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
            for (; null !== e; ) {
              var f = Cb(e);
              null !== f && Ec(f);
              f = Yc(a, b, c, d);
              null === f && hd(a, b, d, id, c);
              if (f === e) break;
              e = f;
            }
            null !== e && d.stopPropagation();
          } else hd(a, b, d, null, c);
        }
      }
      var id = null;
      function Yc(a, b, c, d) {
        id = null;
        a = xb(d);
        a = Wc(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id = a;
        return null;
      }
      function jd(a) {
        switch (a) {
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
          case "selectstart":
            return 1;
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
          case "toggle":
          case "touchmove":
          case "wheel":
          case "mouseenter":
          case "mouseleave":
          case "pointerenter":
          case "pointerleave":
            return 4;
          case "message":
            switch (ec()) {
              case fc:
                return 1;
              case gc:
                return 4;
              case hc:
              case ic:
                return 16;
              case jc:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld = null;
      var md = null;
      function nd() {
        if (md) return md;
        var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f = e.length;
        for (a = 0; a < c && b[a] === e[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e[f - d]; d++) ;
        return md = e.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a) {
        function b(b2, d, e, f, g) {
          this._reactName = b2;
          this._targetInst = e;
          this.type = d;
          this.nativeEvent = f;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f) : f[c]);
          this.isDefaultPrevented = (null != f.defaultPrevented ? f.defaultPrevented : false === f.returnValue) ? pd : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
        }, persist: function() {
        }, isPersistent: pd });
        return b;
      }
      var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td = rd(sd);
      var ud = A({}, sd, { view: 0, detail: 0 });
      var vd = rd(ud);
      var wd;
      var xd;
      var yd;
      var Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
        return wd;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd;
      } });
      var Bd = rd(Ad);
      var Cd = A({}, Ad, { dataTransfer: 0 });
      var Dd = rd(Cd);
      var Ed = A({}, ud, { relatedTarget: 0 });
      var Fd = rd(Ed);
      var Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd(Gd);
      var Id = A({}, sd, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id);
      var Kd = A({}, sd, { data: 0 });
      var Ld = rd(Kd);
      var Md = {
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
      };
      var Nd = {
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
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd;
      }
      var Qd = A({}, ud, { key: function(a) {
        if (a.key) {
          var b = Md[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd = rd(Qd);
      var Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd(Sd);
      var Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd(Ud);
      var Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd = A({}, Ad, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd = rd(Yd);
      var $d = [9, 13, 27, 32];
      var ae = ia && "CompositionEvent" in window;
      var be = null;
      ia && "documentMode" in document && (be = document.documentMode);
      var ce = ia && "TextEvent" in window && !be;
      var de = ia && (!ae || be && 8 < be && 11 >= be);
      var ee = String.fromCharCode(32);
      var fe = false;
      function ge(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie = false;
      function je(a, b) {
        switch (a) {
          case "compositionend":
            return he(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe = true;
            return ee;
          case "textInput":
            return a = b.data, a === ee && fe ? null : a;
          default:
            return null;
        }
      }
      function ke(a, b) {
        if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
      }
      function ne(a, b, c, d) {
        Eb(d);
        b = oe(b, "onChange");
        0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe = null;
      var qe = null;
      function re(a) {
        se(a, 0);
      }
      function te(a) {
        var b = ue(a);
        if (Wa(b)) return a;
      }
      function ve(a, b) {
        if ("change" === a) return b;
      }
      var we = false;
      if (ia) {
        if (ia) {
          ye = "oninput" in document;
          if (!ye) {
            ze = document.createElement("div");
            ze.setAttribute("oninput", "return;");
            ye = "function" === typeof ze.oninput;
          }
          xe = ye;
        } else xe = false;
        we = xe && (!document.documentMode || 9 < document.documentMode);
      }
      var xe;
      var ye;
      var ze;
      function Ae() {
        pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
      }
      function Be(a) {
        if ("value" === a.propertyName && te(qe)) {
          var b = [];
          ne(b, qe, a, xb(a));
          Jb(re, b);
        }
      }
      function Ce(a, b, c) {
        "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
      }
      function De(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
      }
      function Ee(a, b) {
        if ("click" === a) return te(b);
      }
      function Fe(a, b) {
        if ("input" === a || "change" === a) return te(b);
      }
      function Ge(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He = "function" === typeof Object.is ? Object.is : Ge;
      function Ie(a, b) {
        if (He(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e = c[d];
          if (!ja.call(b, e) || !He(a[e], b[e])) return false;
        }
        return true;
      }
      function Je(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke(a, b) {
        var c = Je(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je(c);
        }
      }
      function Le(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me() {
        for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa(a.document);
        }
        return b;
      }
      function Ne(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe(a) {
        var b = Me(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e = c.textContent.length, f = Math.min(d.start, e);
              d = void 0 === d.end ? f : Math.min(d.end, e);
              !a.extend && f > d && (e = d, d = f, f = e);
              e = Ke(c, f);
              var g = Ke(
                c,
                d
              );
              e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe = ia && "documentMode" in document && 11 >= document.documentMode;
      var Qe = null;
      var Re = null;
      var Se = null;
      var Te = false;
      function Ue(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
      }
      function Ve(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") };
      var Xe = {};
      var Ye = {};
      ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
      function Ze(a) {
        if (Xe[a]) return Xe[a];
        if (!We[a]) return a;
        var b = We[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
        return a;
      }
      var $e = Ze("animationend");
      var af = Ze("animationiteration");
      var bf = Ze("animationstart");
      var cf = Ze("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa(b, [a]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha("onMouseEnter", ["mouseout", "mouseover"]);
      ha("onMouseLeave", ["mouseout", "mouseover"]);
      ha("onPointerEnter", ["pointerout", "pointerover"]);
      ha("onPointerLeave", ["pointerout", "pointerover"]);
      fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e = d.event;
          d = d.listeners;
          a: {
            var f = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h = d[g], k = h.instance, l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
            else for (g = 0; g < d.length; g++) {
              h = d[g];
              k = h.instance;
              l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e = ed;
            break;
          case 4:
            e = gd;
            break;
          default:
            e = fd;
        }
        c = e.bind(null, b, c, a);
        e = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
        d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
      }
      function hd(a, b, c, d, e) {
        var f = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h = d.stateNode.containerInfo;
            if (h === e || 8 === h.nodeType && h.parentNode === e) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k = g.tag;
              if (3 === k || 4 === k) {
                if (k = g.stateNode.containerInfo, k === e || 8 === k.nodeType && k.parentNode === e) return;
              }
              g = g.return;
            }
            for (; null !== h; ) {
              g = Wc(h);
              if (null === g) return;
              k = g.tag;
              if (5 === k || 6 === k) {
                d = f = g;
                continue a;
              }
              h = h.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f, e2 = xb(c), g2 = [];
          a: {
            var h2 = df.get(a);
            if (void 0 !== h2) {
              var k2 = td, n = a;
              switch (a) {
                case "keypress":
                  if (0 === od(c)) break a;
                case "keydown":
                case "keyup":
                  k2 = Rd;
                  break;
                case "focusin":
                  n = "focus";
                  k2 = Fd;
                  break;
                case "focusout":
                  n = "blur";
                  k2 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k2 = Fd;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k2 = Bd;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k2 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k2 = Vd;
                  break;
                case $e:
                case af:
                case bf:
                  k2 = Hd;
                  break;
                case cf:
                  k2 = Xd;
                  break;
                case "scroll":
                  k2 = vd;
                  break;
                case "wheel":
                  k2 = Zd;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k2 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k2 = Td;
              }
              var t = 0 !== (b & 4), J = !t && "scroll" === a, x = t ? null !== h2 ? h2 + "Capture" : null : h2;
              t = [];
              for (var w = d2, u; null !== w; ) {
                u = w;
                var F = u.stateNode;
                5 === u.tag && null !== F && (u = F, null !== x && (F = Kb(w, x), null != F && t.push(tf(w, F, u))));
                if (J) break;
                w = w.return;
              }
              0 < t.length && (h2 = new k2(h2, n, null, c, e2), g2.push({ event: h2, listeners: t }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h2 = "mouseover" === a || "pointerover" === a;
              k2 = "mouseout" === a || "pointerout" === a;
              if (h2 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc(n) || n[uf])) break a;
              if (k2 || h2) {
                h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
                if (k2) {
                  if (n = c.relatedTarget || c.toElement, k2 = d2, n = n ? Wc(n) : null, null !== n && (J = Vb(n), n !== J || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k2 = null, n = d2;
                if (k2 !== n) {
                  t = Bd;
                  F = "onMouseLeave";
                  x = "onMouseEnter";
                  w = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t = Td, F = "onPointerLeave", x = "onPointerEnter", w = "pointer";
                  J = null == k2 ? h2 : ue(k2);
                  u = null == n ? h2 : ue(n);
                  h2 = new t(F, w + "leave", k2, c, e2);
                  h2.target = J;
                  h2.relatedTarget = u;
                  F = null;
                  Wc(e2) === d2 && (t = new t(x, w + "enter", n, c, e2), t.target = u, t.relatedTarget = J, F = t);
                  J = F;
                  if (k2 && n) b: {
                    t = k2;
                    x = n;
                    w = 0;
                    for (u = t; u; u = vf(u)) w++;
                    u = 0;
                    for (F = x; F; F = vf(F)) u++;
                    for (; 0 < w - u; ) t = vf(t), w--;
                    for (; 0 < u - w; ) x = vf(x), u--;
                    for (; w--; ) {
                      if (t === x || null !== x && t === x.alternate) break b;
                      t = vf(t);
                      x = vf(x);
                    }
                    t = null;
                  }
                  else t = null;
                  null !== k2 && wf(g2, h2, k2, t, false);
                  null !== n && null !== J && wf(g2, J, n, t, true);
                }
              }
            }
            a: {
              h2 = d2 ? ue(d2) : window;
              k2 = h2.nodeName && h2.nodeName.toLowerCase();
              if ("select" === k2 || "input" === k2 && "file" === h2.type) var na = ve;
              else if (me(h2)) if (we) na = Fe;
              else {
                na = De;
                var xa = Ce;
              }
              else (k2 = h2.nodeName) && "input" === k2.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
              if (na && (na = na(a, d2))) {
                ne(g2, na, c, e2);
                break a;
              }
              xa && xa(a, h2, d2);
              "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
            }
            xa = d2 ? ue(d2) : window;
            switch (a) {
              case "focusin":
                if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
                break;
              case "focusout":
                Se = Re = Qe = null;
                break;
              case "mousedown":
                Te = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te = false;
                Ue(g2, c, e2);
                break;
              case "selectionchange":
                if (Pe) break;
              case "keydown":
              case "keyup":
                Ue(g2, c, e2);
            }
            var $a;
            if (ae) b: {
              switch (a) {
                case "compositionstart":
                  var ba = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba = "onCompositionUpdate";
                  break b;
              }
              ba = void 0;
            }
            else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
            ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
            if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
          }
          se(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e = a, f = e.stateNode;
          5 === e.tag && null !== f && (e = f, f = Kb(a, c), null != f && d.unshift(tf(a, f, e)), f = Kb(a, b), null != f && d.push(tf(a, f, e)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e) {
        for (var f = b._reactName, g = []; null !== c && c !== d; ) {
          var h = c, k = h.alternate, l = h.stateNode;
          if (null !== k && k === d) break;
          5 === h.tag && null !== l && (h = l, e ? (k = Kb(c, f), null != k && g.unshift(tf(c, k, h))) : e || (k = Kb(c, f), null != k && g.push(tf(c, k, h))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e = c.nextSibling;
          a.removeChild(c);
          if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e;
        } while (c);
        bd(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e = {}, f;
        for (f in c) e[f] = b[f];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
        return e;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E(Wf);
        E(H);
      }
      function ag(a, b, c) {
        if (H.current !== Vf) throw Error(p(168));
        G(H, b);
        G(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
        return A({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H.current;
        G(H, a);
        G(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
        G(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C;
          try {
            var c = eg;
            for (C = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
          } finally {
            C = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg;
        var e = 32 - oc(d) - 1;
        d &= ~(1 << e);
        c += 1;
        var f = 32 - oc(b) + e;
        if (30 < f) {
          var g = e - e % 5;
          f = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e -= g;
          rg = 1 << 32 - oc(b) + e | c << e | d;
          sg = f + a;
        } else rg = 1 << f | c << e | d, sg = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I) return Fg(a), I = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e = d, f = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f) return b.ref;
            b = function(a2) {
              var b2 = e.refs;
              null === a2 ? delete b2[f] : b2[f] = a2;
            };
            b._stringRef = f;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k(a2, b2, c2, d2) {
          var f2 = c2.type;
          if (f2 === ya) return m(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f2 || "object" === typeof f2 && null !== f2 && f2.$$typeof === Ha && Ng(f2) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m(a2, b2, c2, d2, f2) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha:
                var d2 = b2._init;
                return q(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e2 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va:
                return c2.key === e2 ? k(a2, b2, c2, d2) : null;
              case wa:
                return c2.key === e2 ? l(a2, b2, c2, d2) : null;
              case Ha:
                return e2 = c2._init, r(
                  a2,
                  b2,
                  e2(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka(c2)) return null !== e2 ? null : m(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y(a2, b2, c2, d2, e2) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k(b2, a2, d2, e2);
              case wa:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l(b2, a2, d2, e2);
              case Ha:
                var f2 = d2._init;
                return y(a2, b2, c2, f2(d2._payload), e2);
            }
            if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e2, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e2, g2, h2, k2) {
          for (var l2 = null, m2 = null, u = g2, w = g2 = 0, x = null; null !== u && w < h2.length; w++) {
            u.index > w ? (x = u, u = null) : x = u.sibling;
            var n2 = r(e2, u, h2[w], k2);
            if (null === n2) {
              null === u && (u = x);
              break;
            }
            a && u && null === n2.alternate && b(e2, u);
            g2 = f(n2, g2, w);
            null === m2 ? l2 = n2 : m2.sibling = n2;
            m2 = n2;
            u = x;
          }
          if (w === h2.length) return c(e2, u), I && tg(e2, w), l2;
          if (null === u) {
            for (; w < h2.length; w++) u = q(e2, h2[w], k2), null !== u && (g2 = f(u, g2, w), null === m2 ? l2 = u : m2.sibling = u, m2 = u);
            I && tg(e2, w);
            return l2;
          }
          for (u = d(e2, u); w < h2.length; w++) x = y(u, e2, w, h2[w], k2), null !== x && (a && null !== x.alternate && u.delete(null === x.key ? w : x.key), g2 = f(x, g2, w), null === m2 ? l2 = x : m2.sibling = x, m2 = x);
          a && u.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function t(e2, g2, h2, k2) {
          var l2 = Ka(h2);
          if ("function" !== typeof l2) throw Error(p(150));
          h2 = l2.call(h2);
          if (null == h2) throw Error(p(151));
          for (var u = l2 = null, m2 = g2, w = g2 = 0, x = null, n2 = h2.next(); null !== m2 && !n2.done; w++, n2 = h2.next()) {
            m2.index > w ? (x = m2, m2 = null) : x = m2.sibling;
            var t2 = r(e2, m2, n2.value, k2);
            if (null === t2) {
              null === m2 && (m2 = x);
              break;
            }
            a && m2 && null === t2.alternate && b(e2, m2);
            g2 = f(t2, g2, w);
            null === u ? l2 = t2 : u.sibling = t2;
            u = t2;
            m2 = x;
          }
          if (n2.done) return c(
            e2,
            m2
          ), I && tg(e2, w), l2;
          if (null === m2) {
            for (; !n2.done; w++, n2 = h2.next()) n2 = q(e2, n2.value, k2), null !== n2 && (g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
            I && tg(e2, w);
            return l2;
          }
          for (m2 = d(e2, m2); !n2.done; w++, n2 = h2.next()) n2 = y(m2, e2, w, n2.value, k2), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w : n2.key), g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
          a && m2.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function J(a2, d2, f2, h2) {
          "object" === typeof f2 && null !== f2 && f2.type === ya && null === f2.key && (f2 = f2.props.children);
          if ("object" === typeof f2 && null !== f2) {
            switch (f2.$$typeof) {
              case va:
                a: {
                  for (var k2 = f2.key, l2 = d2; null !== l2; ) {
                    if (l2.key === k2) {
                      k2 = f2.type;
                      if (k2 === ya) {
                        if (7 === l2.tag) {
                          c(a2, l2.sibling);
                          d2 = e(l2, f2.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l2.elementType === k2 || "object" === typeof k2 && null !== k2 && k2.$$typeof === Ha && Ng(k2) === l2.type) {
                        c(a2, l2.sibling);
                        d2 = e(l2, f2.props);
                        d2.ref = Lg(a2, l2, f2);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l2);
                      break;
                    } else b(a2, l2);
                    l2 = l2.sibling;
                  }
                  f2.type === ya ? (d2 = Tg(f2.props.children, a2.mode, h2, f2.key), d2.return = a2, a2 = d2) : (h2 = Rg(f2.type, f2.key, f2.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f2), h2.return = a2, a2 = h2);
                }
                return g(a2);
              case wa:
                a: {
                  for (l2 = f2.key; null !== d2; ) {
                    if (d2.key === l2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                      c(a2, d2.sibling);
                      d2 = e(d2, f2.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f2, a2.mode, h2);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha:
                return l2 = f2._init, J(a2, d2, l2(f2._payload), h2);
            }
            if (eb(f2)) return n(a2, d2, f2, h2);
            if (Ka(f2)) return t(a2, d2, f2, h2);
            Mg(a2, f2);
          }
          return "string" === typeof f2 && "" !== f2 || "number" === typeof f2 ? (f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f2), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f2, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e = b.interleaved;
        null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K & 2)) {
          var e = d.pending;
          null === e ? b.next = b : (b.next = e.next, e.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e = d.interleaved;
        null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e = null, f = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f ? e = f = g : f = f.next = g;
              c = c.next;
            } while (null !== c);
            null === f ? e = f = b : f = f.next = b;
          } else e = f = b;
          c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e = a.updateQueue;
        jh = false;
        var f = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
        if (null !== h) {
          e.shared.pending = null;
          var k = h, l = k.next;
          k.next = null;
          null === g ? f = l : g.next = l;
          g = k;
          var m = a.alternate;
          null !== m && (m = m.updateQueue, h = m.lastBaseUpdate, h !== g && (null === h ? m.firstBaseUpdate = l : h.next = l, m.lastBaseUpdate = k));
        }
        if (null !== f) {
          var q = e.baseState;
          g = 0;
          m = l = k = null;
          h = f;
          do {
            var r = h.lane, y = h.eventTime;
            if ((d & r) === r) {
              null !== m && (m = m.next = {
                eventTime: y,
                lane: 0,
                tag: h.tag,
                payload: h.payload,
                callback: h.callback,
                next: null
              });
              a: {
                var n = a, t = h;
                r = b;
                y = c;
                switch (t.tag) {
                  case 1:
                    n = t.payload;
                    if ("function" === typeof n) {
                      q = n.call(y, q, r);
                      break a;
                    }
                    q = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t.payload;
                    r = "function" === typeof n ? n.call(y, q, r) : n;
                    if (null === r || void 0 === r) break a;
                    q = A({}, q, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h.callback && 0 !== h.lane && (a.flags |= 64, r = e.effects, null === r ? e.effects = [h] : r.push(h));
            } else y = { eventTime: y, lane: r, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m ? (l = m = y, k = q) : m = m.next = y, g |= r;
            h = h.next;
            if (null === h) if (h = e.shared.pending, null === h) break;
            else r = h, h = r.next, r.next = null, e.lastBaseUpdate = r, e.shared.pending = null;
          } while (1);
          null === m && (k = q);
          e.baseState = k;
          e.firstBaseUpdate = l;
          e.lastBaseUpdate = m;
          b = e.shared.interleaved;
          if (null !== b) {
            e = b;
            do
              g |= e.lane, e = e.next;
            while (e !== b);
          } else null === f && (e.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e = d.callback;
          if (null !== e) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e) throw Error(p(191, e));
            e.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G(wh, b);
        G(vh, a);
        G(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E(uh);
        G(uh, b);
      }
      function zh() {
        E(uh);
        E(vh);
        E(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G(vh, a), G(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E(uh), E(vh));
      }
      var L = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua.ReactCurrentDispatcher;
      var Gh = ua.ReactCurrentBatchConfig;
      var Hh = 0;
      var M = null;
      var N = null;
      var O = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e, f) {
        Hh = f;
        M = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e);
        if (Jh) {
          f = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f) throw Error(p(301));
            f += 1;
            O = N = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N && null !== N.next;
        Hh = 0;
        O = N = M = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O ? M.memoizedState = O = a : O = O.next = a;
        return O;
      }
      function Uh() {
        if (null === N) {
          var a = M.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N.next;
        var b = null === O ? M.memoizedState : O.next;
        if (null !== b) O = b, N = a;
        else {
          if (null === a) throw Error(p(310));
          N = a;
          a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
          null === O ? M.memoizedState = O = a : O = O.next = a;
        }
        return O;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N, e = d.baseQueue, f = c.pending;
        if (null !== f) {
          if (null !== e) {
            var g = e.next;
            e.next = f.next;
            f.next = g;
          }
          d.baseQueue = e = f;
          c.pending = null;
        }
        if (null !== e) {
          f = e.next;
          d = d.baseState;
          var h = g = null, k = null, l = f;
          do {
            var m = l.lane;
            if ((Hh & m) === m) null !== k && (k = k.next = { lane: 0, action: l.action, hasEagerState: l.hasEagerState, eagerState: l.eagerState, next: null }), d = l.hasEagerState ? l.eagerState : a(d, l.action);
            else {
              var q = {
                lane: m,
                action: l.action,
                hasEagerState: l.hasEagerState,
                eagerState: l.eagerState,
                next: null
              };
              null === k ? (h = k = q, g = d) : k = k.next = q;
              M.lanes |= m;
              rh |= m;
            }
            l = l.next;
          } while (null !== l && l !== f);
          null === k ? g = d : k.next = h;
          He(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e = a;
          do
            f = e.lane, M.lanes |= f, rh |= f, e = e.next;
          while (e !== a);
        } else null === e && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e = c.pending, f = b.memoizedState;
        if (null !== e) {
          c.pending = null;
          var g = e = e.next;
          do
            f = a(f, g.action), g = g.next;
          while (g !== e);
          He(f, b.memoizedState) || (dh = true);
          b.memoizedState = f;
          null === b.baseQueue && (b.baseState = f);
          c.lastRenderedState = f;
        }
        return [f, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M, d = Uh(), e = b(), f = !He(d.memoizedState, e);
        f && (d.memoizedState = e, dh = true);
        d = d.queue;
        $h(ai.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f || null !== O && O.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d, e, b), void 0, null);
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e);
        }
        return e;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei(b) && fi(a);
      }
      function ai(a, b, c) {
        return c(function() {
          ei(b) && fi(a);
        });
      }
      function ei(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi(b, a, 1, -1);
      }
      function hi(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii.bind(null, M, a);
        return [b.memoizedState, a];
      }
      function bi(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e = Th();
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li(a, b, c, d) {
        var e = Uh();
        d = void 0 === d ? null : d;
        var f = void 0;
        if (null !== N) {
          var g = N.memoizedState;
          f = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e.memoizedState = bi(b, c, f, d);
            return;
          }
        }
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, f, d);
      }
      function mi(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li(2048, 8, a, b);
      }
      function ni(a, b) {
        return li(4, 2, a, b);
      }
      function oi(a, b) {
        return li(4, 4, a, b);
      }
      function pi(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li(4, 4, pi.bind(null, b, a), c);
      }
      function ri() {
      }
      function si(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi(a, b) {
        var c = C;
        C = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C = c, Gh.transition = d;
        }
      }
      function wi() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e = R();
          gi(c, a, d, e);
          Bi(c, b, d);
        }
      }
      function ii(a, b, c) {
        var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, e);
        else {
          var f = a.alternate;
          if (0 === a.lanes && (null === f || 0 === f.lanes) && (f = b.lastRenderedReducer, null !== f)) try {
            var g = b.lastRenderedState, h = f(g, c);
            e.hasEagerState = true;
            e.eagerState = h;
            if (He(h, g)) {
              var k = b.interleaved;
              null === k ? (e.next = e, gh(b)) : (e.next = k.next, k.next = e);
              b.interleaved = e;
              return;
            }
          } catch (l) {
          } finally {
          }
          c = hh(a, b, e, d);
          null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
        }
      }
      function zi(a) {
        var b = a.alternate;
        return a === M || null !== b && b === M;
      }
      function Ai(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi(false), b = a[0];
        a = vi.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M, e = Th();
        if (I) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e.memoizedState = c;
        var f = { value: c, getSnapshot: b };
        e.queue = f;
        mi(ai.bind(
          null,
          d,
          f,
          a
        ), [a]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q.identifierPrefix;
        if (I) {
          var c = sg;
          var d = rg;
          c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi,
        useInsertionEffect: ni,
        useLayoutEffect: oi,
        useMemo: ti,
        useReducer: Wh,
        useRef: ji,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui(b, N.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri, useDeferredValue: function(a) {
        var b = Uh();
        return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
      function Ci(a, b) {
        if (a && a.defaultProps) {
          b = A({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.tag = 1;
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R(), d = yi(a), e = mh(c, d);
        e.tag = 2;
        void 0 !== b && null !== b && (e.callback = b);
        b = nh(a, e, d);
        null !== b && (gi(b, a, d, c), oh(b, a, d));
      } };
      function Fi(a, b, c, d, e, f, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f) : true;
      }
      function Gi(a, b, c) {
        var d = false, e = Vf;
        var f = b.contextType;
        "object" === typeof f && null !== f ? f = eh(f) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
        b = new b(c, f);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f);
        return b;
      }
      function Hi(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
      }
      function Ii(a, b, c, d) {
        var e = a.stateNode;
        e.props = c;
        e.state = a.memoizedState;
        e.refs = {};
        kh(a);
        var f = b.contextType;
        "object" === typeof f && null !== f ? e.context = eh(f) : (f = Zf(b) ? Xf : H.current, e.context = Yf(a, f));
        e.state = a.memoizedState;
        f = b.getDerivedStateFromProps;
        "function" === typeof f && (Di(a, b, f, c), e.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
        "function" === typeof e.componentDidMount && (a.flags |= 4194308);
      }
      function Ji(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa(d), d = d.return;
          while (d);
          var e = c;
        } catch (f) {
          e = "\nError generating stack: " + f.message + "\n" + f.stack;
        }
        return { value: a, source: b, stack: e, digest: null };
      }
      function Ki(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi || (Oi = true, Pi = d);
          Li(a, b);
        };
        return c;
      }
      function Qi(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e = b.value;
          c.payload = function() {
            return d(e);
          };
          c.callback = function() {
            Li(a, b);
          };
        }
        var f = a.stateNode;
        null !== f && "function" === typeof f.componentDidCatch && (c.callback = function() {
          Li(a, b);
          "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi();
          var e = /* @__PURE__ */ new Set();
          d.set(b, e);
        } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
        e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
      }
      function Ui(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi(a, b, c, d, e) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e;
        return a;
      }
      var Wi = ua.ReactCurrentOwner;
      var dh = false;
      function Xi(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi(a, b, c, d, e) {
        c = c.render;
        var f = b.ref;
        ch(b, e);
        d = Nh(a, b, c, d, f, e);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && c && vg(b);
        b.flags |= 1;
        Xi(a, b, d, e);
        return b.child;
      }
      function $i(a, b, c, d, e) {
        if (null === a) {
          var f = c.type;
          if ("function" === typeof f && !aj(f) && void 0 === f.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f, bj(a, b, f, d, e);
          a = Rg(c.type, null, d, b, b.mode, e);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f = a.child;
        if (0 === (a.lanes & e)) {
          var g = f.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie;
          if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
        }
        b.flags |= 1;
        a = Pg(f, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e) {
        if (null !== a) {
          var f = a.memoizedProps;
          if (Ie(f, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi(a, b, e);
        }
        return cj(a, b, c, d, e);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e = d.children, f = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f ? f.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f ? f.baseLanes : c;
          G(ej, fj);
          fj |= d;
        }
        else null !== f ? (d = f.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
        Xi(a, b, e, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e) {
        var f = Zf(c) ? Xf : H.current;
        f = Yf(b, f);
        ch(b, e);
        c = Nh(a, b, c, d, f, e);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && d && vg(b);
        b.flags |= 1;
        Xi(a, b, c, e);
        return b.child;
      }
      function hj(a, b, c, d, e) {
        if (Zf(c)) {
          var f = true;
          cg(b);
        } else f = false;
        ch(b, e);
        if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
        else if (null === a) {
          var g = b.stateNode, h = b.memoizedProps;
          g.props = h;
          var k = g.context, l = c.contextType;
          "object" === typeof l && null !== l ? l = eh(l) : (l = Zf(c) ? Xf : H.current, l = Yf(b, l));
          var m = c.getDerivedStateFromProps, q = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k !== l) && Hi(b, g, d, l);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          k = b.memoizedState;
          h !== d || r !== k || Wf.current || jh ? ("function" === typeof m && (Di(b, c, m, d), k = b.memoizedState), (h = jh || Fi(b, c, h, d, r, k, l)) ? (q || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k), g.props = d, g.state = k, g.context = l, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h = b.memoizedProps;
          l = b.type === b.elementType ? h : Ci(b.type, h);
          g.props = l;
          q = b.pendingProps;
          r = g.context;
          k = c.contextType;
          "object" === typeof k && null !== k ? k = eh(k) : (k = Zf(c) ? Xf : H.current, k = Yf(b, k));
          var y = c.getDerivedStateFromProps;
          (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q || r !== k) && Hi(b, g, d, k);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          var n = b.memoizedState;
          h !== q || r !== n || Wf.current || jh ? ("function" === typeof y && (Di(b, c, y, d), n = b.memoizedState), (l = jh || Fi(b, c, l, d, r, n, k) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k, d = l) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f, e);
      }
      function jj(a, b, c, d, e, f) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e && dg(b, c, false), Zi(a, b, f);
        d = b.stateNode;
        Wi.current = b;
        var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f), b.child = Ug(b, null, h, f)) : Xi(a, b, h, f);
        b.memoizedState = d.state;
        e && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e) {
        Ig();
        Jg(e);
        b.flags |= 256;
        Xi(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e = L.current, f = false, g = 0 !== (b.flags & 128), h;
        (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
        if (h) f = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e |= 1;
        G(L, e & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f ? (d = b.mode, f = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f ? (f.childLanes = 0, f.pendingProps = g) : f = pj(g, d, 0, null), a = Tg(a, d, c, null), f.return = b, a.return = b, f.sibling = a, b.child = f, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e = a.memoizedState;
        if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
        if (f) {
          f = d.fallback;
          g = b.mode;
          e = a.child;
          h = e.sibling;
          var k = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k, b.deletions = null) : (d = Pg(e, k), d.subtreeFlags = e.subtreeFlags & 14680064);
          null !== h ? f = Pg(h, f) : (f = Tg(f, g, c, null), f.flags |= 2);
          f.return = b;
          d.return = b;
          d.sibling = f;
          b.child = d;
          d = f;
          f = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f.memoizedState = g;
          f.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f = a.child;
        a = f.sibling;
        d = Pg(f, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e, f, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f = d.fallback;
          e = b.mode;
          d = pj({ mode: "visible", children: d.children }, e, 0, null);
          f = Tg(f, e, g, null);
          f.flags |= 2;
          d.return = b;
          f.return = b;
          d.sibling = f;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e.data) {
          d = e.nextSibling && e.nextSibling.dataset;
          if (d) var h = d.dgst;
          d = h;
          f = Error(p(419));
          d = Ki(f, d, void 0);
          return sj(a, b, g, d);
        }
        h = 0 !== (g & a.childLanes);
        if (dh || h) {
          d = Q;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e = 2;
                break;
              case 16:
                e = 8;
                break;
              case 64:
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
              case 2097152:
              case 4194304:
              case 8388608:
              case 16777216:
              case 33554432:
              case 67108864:
                e = 32;
                break;
              case 536870912:
                e = 268435456;
                break;
              default:
                e = 0;
            }
            e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
            0 !== e && e !== f.retryLane && (f.retryLane = e, ih(a, e), gi(d, a, e, -1));
          }
          tj();
          d = Ki(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
        a = f.treeContext;
        yg = Lf(e.nextSibling);
        xg = b;
        I = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e) {
        var f = a.memoizedState;
        null === f ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f.isBackwards = b, f.rendering = null, f.renderingStartTime = 0, f.last = d, f.tail = c, f.tailMode = e);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e = d.revealOrder, f = d.tail;
        Xi(a, b, d.children, c);
        d = L.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G(L, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e) {
          case "forwards":
            c = b.child;
            for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
            c = e;
            null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
            wj(b, false, e, c, f);
            break;
          case "backwards":
            c = null;
            e = b.child;
            for (b.child = null; null !== e; ) {
              a = e.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e;
                break;
              }
              a = e.sibling;
              e.sibling = c;
              c = e;
              e = a;
            }
            wj(b, true, c, null, f);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e = b.memoizedProps.value;
            G(Wg, d._currentValue);
            d._currentValue = e;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G(L, L.current & 1);
              a = Zi(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G(L, L.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e = b.memoizedState;
            null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
            G(L, L.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e = a.memoizedProps;
        if (e !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f = null;
          switch (c) {
            case "input":
              e = Ya(a, e);
              d = Ya(a, d);
              f = [];
              break;
            case "select":
              e = A({}, e, { value: void 0 });
              d = A({}, d, { value: void 0 });
              f = [];
              break;
            case "textarea":
              e = gb(a, e);
              d = gb(a, d);
              f = [];
              break;
            default:
              "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l in e) if (!d.hasOwnProperty(l) && e.hasOwnProperty(l) && null != e[l]) if ("style" === l) {
            var h = e[l];
            for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l && "children" !== l && "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && "autoFocus" !== l && (ea.hasOwnProperty(l) ? f || (f = []) : (f = f || []).push(l, null));
          for (l in d) {
            var k = d[l];
            h = null != e ? e[l] : void 0;
            if (d.hasOwnProperty(l) && k !== h && (null != k || null != h)) if ("style" === l) if (h) {
              for (g in h) !h.hasOwnProperty(g) || k && k.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k) k.hasOwnProperty(g) && h[g] !== k[g] && (c || (c = {}), c[g] = k[g]);
            } else c || (f || (f = []), f.push(
              l,
              c
            )), c = k;
            else "dangerouslySetInnerHTML" === l ? (k = k ? k.__html : void 0, h = h ? h.__html : void 0, null != k && h !== k && (f = f || []).push(l, k)) : "children" === l ? "string" !== typeof k && "number" !== typeof k || (f = f || []).push(l, "" + k) : "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && (ea.hasOwnProperty(l) ? (null != k && "onScroll" === l && D("scroll", a), f || h === k || (f = [])) : (f = f || []).push(l, k));
          }
          c && (f = f || []).push("style", c);
          var l = f;
          if (b.updateQueue = l) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
        else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
          case 2:
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return S(b), null;
          case 1:
            return Zf(b.type) && $f(), S(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E(Wf);
            E(H);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S(b);
            return null;
          case 5:
            Bh(b);
            var e = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D("cancel", d);
                    D("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e = 0; e < lf.length; e++) D(lf[e], d);
                    break;
                  case "source":
                    D("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D(
                      "error",
                      d
                    );
                    D("load", d);
                    break;
                  case "details":
                    D("toggle", d);
                    break;
                  case "input":
                    Za(d, f);
                    D("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f.multiple };
                    D("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f), D("invalid", d);
                }
                ub(c, f);
                e = null;
                for (var g in f) if (f.hasOwnProperty(g)) {
                  var h = f[g];
                  "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f.suppressHydrationWarning && Af(
                    d.textContent,
                    h,
                    a
                  ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va(d);
                    db(d, f, true);
                    break;
                  case "textarea":
                    Va(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f.onClick && (d.onclick = Bf);
                }
                d = e;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e.nodeType ? e : e.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D("cancel", a);
                      D("close", a);
                      e = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D("load", a);
                      e = d;
                      break;
                    case "video":
                    case "audio":
                      for (e = 0; e < lf.length; e++) D(lf[e], a);
                      e = d;
                      break;
                    case "source":
                      D("error", a);
                      e = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D(
                        "error",
                        a
                      );
                      D("load", a);
                      e = d;
                      break;
                    case "details":
                      D("toggle", a);
                      e = d;
                      break;
                    case "input":
                      Za(a, d);
                      e = Ya(a, d);
                      D("invalid", a);
                      break;
                    case "option":
                      e = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e = A({}, d, { value: void 0 });
                      D("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e = gb(a, d);
                      D("invalid", a);
                      break;
                    default:
                      e = d;
                  }
                  ub(c, e);
                  h = e;
                  for (f in h) if (h.hasOwnProperty(f)) {
                    var k = h[f];
                    "style" === f ? sb(a, k) : "dangerouslySetInnerHTML" === f ? (k = k ? k.__html : void 0, null != k && nb(a, k)) : "children" === f ? "string" === typeof k ? ("textarea" !== c || "" !== k) && ob(a, k) : "number" === typeof k && ob(a, "" + k) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (ea.hasOwnProperty(f) ? null != k && "onScroll" === f && D("scroll", a) : null != k && ta(a, f, k, g));
                  }
                  switch (c) {
                    case "input":
                      Va(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f = d.value;
                      null != f ? fb(a, !!d.multiple, f, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S(b);
            return null;
          case 13:
            E(L);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f = false;
              else if (f = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f) throw Error(p(318));
                  f = b.memoizedState;
                  f = null !== f ? f.dehydrated : null;
                  if (!f) throw Error(p(317));
                  f[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S(b);
                f = false;
              } else null !== zg && (Fj(zg), zg = null), f = true;
              if (!f) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
          case 10:
            return ah(b.type._context), S(b), null;
          case 17:
            return Zf(b.type) && $f(), S(b), null;
          case 19:
            E(L);
            f = b.memoizedState;
            if (null === f) return S(b), null;
            d = 0 !== (b.flags & 128);
            g = f.rendering;
            if (null === g) if (d) Dj(f, false);
            else {
              if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f = c, a = d, f.flags &= 14680066, g = f.alternate, null === g ? (f.childLanes = 0, f.lanes = a, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = g.childLanes, f.lanes = g.lanes, f.child = g.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = g.memoizedProps, f.memoizedState = g.memoizedState, f.updateQueue = g.updateQueue, f.type = g.type, a = g.dependencies, f.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G(L, L.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f, true), null === f.tail && "hidden" === f.tailMode && !g.alternate && !I) return S(b), null;
              } else 2 * B() - f.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
              f.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f.last, null !== c ? c.sibling = g : b.child = g, f.last = g);
            }
            if (null !== f.tail) return b = f.tail, f.rendering = b, f.tail = b.sibling, f.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
            S(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E(L);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E(L), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd;
        a = Me();
        if (Ne(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e = d.anchorOffset, f = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f.nodeType;
              } catch (F) {
                c = null;
                break a;
              }
              var g = 0, h = -1, k = -1, l = 0, m = 0, q = a, r = null;
              b: for (; ; ) {
                for (var y; ; ) {
                  q !== c || 0 !== e && 3 !== q.nodeType || (h = g + e);
                  q !== f || 0 !== d && 3 !== q.nodeType || (k = g + d);
                  3 === q.nodeType && (g += q.nodeValue.length);
                  if (null === (y = q.firstChild)) break;
                  r = q;
                  q = y;
                }
                for (; ; ) {
                  if (q === a) break b;
                  r === c && ++l === e && (h = g);
                  r === f && ++m === d && (k = g);
                  if (null !== (y = q.nextSibling)) break;
                  q = r;
                  r = q.parentNode;
                }
                q = y;
              }
              c = -1 === h || -1 === k ? null : { start: h, end: k };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd = false;
        for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
        else for (; null !== V; ) {
          b = V;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t = n.memoizedProps, J = n.memoizedState, x = b.stateNode, w = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci(b.type, t), J);
                  x.__reactInternalSnapshotBeforeUpdate = w;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F) {
            W(b, b.return, F);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V = a;
            break;
          }
          V = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e = d = d.next;
          do {
            if ((e.tag & a) === a) {
              var f = e.destroy;
              e.destroy = void 0;
              void 0 !== f && Mj(b, c, f);
            }
            e = e.next;
          } while (e !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
          lc.onCommitFiberUnmount(kc, c);
        } catch (h) {
        }
        switch (c.tag) {
          case 5:
            U || Lj(c, b);
          case 6:
            var d = X, e = Xj;
            X = null;
            Yj(a, b, c);
            X = d;
            Xj = e;
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
            break;
          case 18:
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
            break;
          case 4:
            d = X;
            e = Xj;
            X = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X = d;
            Xj = e;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e = d = d.next;
              do {
                var f = e, g = f.destroy;
                f = f.tag;
                void 0 !== g && (0 !== (f & 2) ? Mj(c, b, g) : 0 !== (f & 4) && Mj(c, b, g));
                e = e.next;
              } while (e !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h) {
              W(c, b, h);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e = c[d];
          try {
            var f = a, g = b, h = g;
            a: for (; null !== h; ) {
              switch (h.tag) {
                case 5:
                  X = h.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h = h.return;
            }
            if (null === X) throw Error(p(160));
            Zj(f, g, e);
            X = null;
            Xj = false;
            var k = e.alternate;
            null !== k && (k.return = null);
            e.return = null;
          } catch (l) {
            W(e, b, l);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t) {
                W(a, a.return, t);
              }
              try {
                Pj(5, a, a.return);
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e = a.stateNode;
              try {
                ob(e, "");
              } catch (t) {
                W(a, a.return, t);
              }
            }
            if (d & 4 && (e = a.stateNode, null != e)) {
              var f = a.memoizedProps, g = null !== c ? c.memoizedProps : f, h = a.type, k = a.updateQueue;
              a.updateQueue = null;
              if (null !== k) try {
                "input" === h && "radio" === f.type && null != f.name && ab(e, f);
                vb(h, g);
                var l = vb(h, f);
                for (g = 0; g < k.length; g += 2) {
                  var m = k[g], q = k[g + 1];
                  "style" === m ? sb(e, q) : "dangerouslySetInnerHTML" === m ? nb(e, q) : "children" === m ? ob(e, q) : ta(e, m, q, l);
                }
                switch (h) {
                  case "input":
                    bb(e, f);
                    break;
                  case "textarea":
                    ib(e, f);
                    break;
                  case "select":
                    var r = e._wrapperState.wasMultiple;
                    e._wrapperState.wasMultiple = !!f.multiple;
                    var y = f.value;
                    null != y ? fb(e, !!f.multiple, y, false) : r !== !!f.multiple && (null != f.defaultValue ? fb(
                      e,
                      !!f.multiple,
                      f.defaultValue,
                      true
                    ) : fb(e, !!f.multiple, f.multiple ? [] : "", false));
                }
                e[Pf] = f;
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e = a.stateNode;
              f = a.memoizedProps;
              try {
                e.nodeValue = f;
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t) {
              W(a, a.return, t);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e = a.child;
            e.flags & 8192 && (f = null !== e.memoizedState, e.stateNode.isHidden = f, !f || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
            d & 4 && ak(a);
            break;
          case 22:
            m = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U = (l = U) || m, ck(b, a), U = l) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l) && !m && 0 !== (a.mode & 1)) for (V = a, m = a.child; null !== m; ) {
                for (q = V = m; null !== V; ) {
                  r = V;
                  y = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n = r.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t) {
                          W(d, c, t);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q);
                        continue;
                      }
                  }
                  null !== y ? (y.return = r, V = y) : gk(q);
                }
                m = m.sibling;
              }
              a: for (m = null, q = a; ; ) {
                if (5 === q.tag) {
                  if (null === m) {
                    m = q;
                    try {
                      e = q.stateNode, l ? (f = e.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (h = q.stateNode, k = q.memoizedProps.style, g = void 0 !== k && null !== k && k.hasOwnProperty("display") ? k.display : null, h.style.display = rb("display", g));
                    } catch (t) {
                      W(a, a.return, t);
                    }
                  }
                } else if (6 === q.tag) {
                  if (null === m) try {
                    q.stateNode.nodeValue = l ? "" : q.memoizedProps;
                  } catch (t) {
                    W(a, a.return, t);
                  }
                } else if ((22 !== q.tag && 23 !== q.tag || null === q.memoizedState || q === a) && null !== q.child) {
                  q.child.return = q;
                  q = q.child;
                  continue;
                }
                if (q === a) break a;
                for (; null === q.sibling; ) {
                  if (null === q.return || q.return === a) break a;
                  m === q && (m = null);
                  q = q.return;
                }
                m === q && (m = null);
                q.sibling.return = q.return;
                q = q.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e = d.stateNode;
                d.flags & 32 && (ob(e, ""), d.flags &= -33);
                var f = Uj(a);
                Wj(a, f, e);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h = Uj(a);
                Vj(a, h, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k) {
            W(a, a.return, k);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V; ) {
          var e = V, f = e.child;
          if (22 === e.tag && d) {
            var g = null !== e.memoizedState || Jj;
            if (!g) {
              var h = e.alternate, k = null !== h && null !== h.memoizedState || U;
              h = Jj;
              var l = U;
              Jj = g;
              if ((U = k) && !l) for (V = e; null !== V; ) g = V, k = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k ? (k.return = g, V = k) : jk(e);
              for (; null !== f; ) V = f, ik(f, b, c), f = f.sibling;
              V = e;
              Jj = h;
              U = l;
            }
            kk(a, b, c);
          } else 0 !== (e.subtreeFlags & 8772) && null !== f ? (f.return = e, V = f) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V; ) {
          var b = V;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
                  else {
                    var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
                    d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f = b.updateQueue;
                  null !== f && sh(b, f, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h;
                    var k = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k.autoFocus && c.focus();
                        break;
                      case "img":
                        k.src && (c.src = k.src);
                    }
                  }
                  break;
                case 6:
                  break;
                case 4:
                  break;
                case 12:
                  break;
                case 13:
                  if (null === b.memoizedState) {
                    var l = b.alternate;
                    if (null !== l) {
                      var m = l.memoizedState;
                      if (null !== m) {
                        var q = m.dehydrated;
                        null !== q && bd(q);
                      }
                    }
                  }
                  break;
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                default:
                  throw Error(p(163));
              }
              U || b.flags & 512 && Rj(b);
            } catch (r) {
              W(b, b.return, r);
            }
          }
          if (b === a) {
            V = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function gk(a) {
        for (; null !== V; ) {
          var b = V;
          if (b === a) {
            V = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function jk(a) {
        for (; null !== V; ) {
          var b = V;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k) {
                  W(b, c, k);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k) {
                    W(b, e, k);
                  }
                }
                var f = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, f, k);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, g, k);
                }
            }
          } catch (k) {
            W(b, b.return, k);
          }
          if (b === a) {
            V = null;
            break;
          }
          var h = b.sibling;
          if (null !== h) {
            h.return = b.return;
            V = h;
            break;
          }
          V = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua.ReactCurrentDispatcher;
      var nk = ua.ReactCurrentOwner;
      var ok = ua.ReactCurrentBatchConfig;
      var K = 0;
      var Q = null;
      var Y = null;
      var Z = 0;
      var fj = 0;
      var ej = Uf(0);
      var T = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi = false;
      var Pi = null;
      var Ri = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R() {
        return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
        a = C;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac(a, c, d);
        if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc(a, b);
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K & 6) && jg();
          }), c = null;
          else {
            switch (Dc(d)) {
              case 1:
                c = fc;
                break;
              case 4:
                c = gc;
                break;
              case 16:
                c = hc;
                break;
              case 536870912:
                c = jc;
                break;
              default:
                c = hc;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e = K;
          K |= 2;
          var f = Jk();
          if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h) {
              Mk(a, h);
            }
          while (1);
          $g();
          mk.current = f;
          K = e;
          null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
        }
        if (0 !== b) {
          2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
          if (6 === b) Ck(a, d);
          else {
            e = a.current.alternate;
            if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f = xc(a), 0 !== f && (d = f, b = Nk(a, f))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
            a.finishedWork = e;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
                  if (0 !== uc(a, 0)) break;
                  e = a.suspendedLanes;
                  if ((e & d) !== d) {
                    R();
                    a.pingedLanes |= a.suspendedLanes & e;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e = -1; 0 < d; ) {
                  var g = 31 - oc(d);
                  f = 1 << g;
                  g = b[g];
                  g > e && (e = g);
                  d &= ~f;
                }
                d = e;
                d = B() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e = c[d], f = e.getSnapshot;
              e = e.value;
              try {
                if (!He(f(), e)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K & 6)) throw Error(p(327));
        Hk();
        var b = uc(a, 0);
        if (0 === (b & 1)) return Dk(a, B()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B());
        return null;
      }
      function Qk(a, b) {
        var c = K;
        K |= 1;
        try {
          return a(b);
        } finally {
          K = c, 0 === K && (Gj = B() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
        var b = K;
        K |= 1;
        var c = ok.transition, d = C;
        try {
          if (ok.transition = null, C = 1, a) return a();
        } finally {
          C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y) for (c = Y.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E(Wf);
              E(H);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E(L);
              break;
            case 19:
              E(L);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q = a;
        Y = a = Pg(a.current, null);
        Z = fj = b;
        T = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e = d.next, f = c.pending;
            if (null !== f) {
              var g = f.next;
              f.next = e;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M.memoizedState; null !== d; ) {
                var e = d.queue;
                null !== e && (e.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O = N = M = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f = a, g = c.return, h = c, k = b;
              b = Z;
              h.flags |= 32768;
              if (null !== k && "object" === typeof k && "function" === typeof k.then) {
                var l = k, m = h, q = m.tag;
                if (0 === (m.mode & 1) && (0 === q || 11 === q || 15 === q)) {
                  var r = m.alternate;
                  r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y = Ui(g);
                if (null !== y) {
                  y.flags &= -257;
                  Vi(y, g, h, f, b);
                  y.mode & 1 && Si(f, l, b);
                  b = y;
                  k = l;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t = /* @__PURE__ */ new Set();
                    t.add(k);
                    b.updateQueue = t;
                  } else n.add(k);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si(f, l, b);
                    tj();
                    break a;
                  }
                  k = Error(p(426));
                }
              } else if (I && h.mode & 1) {
                var J = Ui(g);
                if (null !== J) {
                  0 === (J.flags & 65536) && (J.flags |= 256);
                  Vi(J, g, h, f, b);
                  Jg(Ji(k, h));
                  break a;
                }
              }
              f = k = Ji(k, h);
              4 !== T && (T = 2);
              null === sk ? sk = [f] : sk.push(f);
              f = g;
              do {
                switch (f.tag) {
                  case 3:
                    f.flags |= 65536;
                    b &= -b;
                    f.lanes |= b;
                    var x = Ni(f, k, b);
                    ph(f, x);
                    break a;
                  case 1:
                    h = k;
                    var w = f.type, u = f.stateNode;
                    if (0 === (f.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                      f.flags |= 65536;
                      b &= -b;
                      f.lanes |= b;
                      var F = Qi(f, h, b);
                      ph(f, F);
                      break a;
                    }
                }
                f = f.return;
              } while (null !== f);
            }
            Sk(c);
          } catch (na) {
            b = na;
            Y === c && null !== c && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T || 3 === T || 2 === T) T = 4;
        null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
      }
      function Ik(a, b) {
        var c = K;
        K |= 2;
        var d = Jk();
        if (Q !== a || Z !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e) {
            Mk(a, e);
          }
        while (1);
        $g();
        K = c;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q = null;
        Z = 0;
        return T;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc(); ) Uk(Y);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a;
        } while (null !== b);
        0 === T && (T = 5);
      }
      function Pk(a, b, c) {
        var d = C, e = ok.transition;
        try {
          ok.transition = null, C = 1, Wk(a, b, c, d);
        } finally {
          ok.transition = e, C = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f = c.lanes | c.childLanes;
        Bc(a, f);
        a === Q && (Y = Q = null, Z = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
          Hk();
          return null;
        }));
        f = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f) {
          f = ok.transition;
          ok.transition = null;
          var g = C;
          C = 1;
          var h = K;
          K |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe(Df);
          dd = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e);
          dc();
          K = h;
          C = g;
          ok.transition = f;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e);
        f = a.pendingLanes;
        0 === f && (Ri = null);
        mc(c.stateNode, d);
        Dk(a, B());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
        if (Oi) throw Oi = false, a = Pi, Pi = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f = a.pendingLanes;
        0 !== (f & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc(xk), b = ok.transition, c = C;
          try {
            ok.transition = null;
            C = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K & 6)) throw Error(p(331));
              var e = K;
              K |= 4;
              for (V = a.current; null !== V; ) {
                var f = V, g = f.child;
                if (0 !== (V.flags & 16)) {
                  var h = f.deletions;
                  if (null !== h) {
                    for (var k = 0; k < h.length; k++) {
                      var l = h[k];
                      for (V = l; null !== V; ) {
                        var m = V;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f);
                        }
                        var q = m.child;
                        if (null !== q) q.return = m, V = q;
                        else for (; null !== V; ) {
                          m = V;
                          var r = m.sibling, y = m.return;
                          Sj(m);
                          if (m === l) {
                            V = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y;
                            V = r;
                            break;
                          }
                          V = y;
                        }
                      }
                    }
                    var n = f.alternate;
                    if (null !== n) {
                      var t = n.child;
                      if (null !== t) {
                        n.child = null;
                        do {
                          var J = t.sibling;
                          t.sibling = null;
                          t = J;
                        } while (null !== t);
                      }
                    }
                    V = f;
                  }
                }
                if (0 !== (f.subtreeFlags & 2064) && null !== g) g.return = f, V = g;
                else b: for (; null !== V; ) {
                  f = V;
                  if (0 !== (f.flags & 2048)) switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f, f.return);
                  }
                  var x = f.sibling;
                  if (null !== x) {
                    x.return = f.return;
                    V = x;
                    break b;
                  }
                  V = f.return;
                }
              }
              var w = a.current;
              for (V = w; null !== V; ) {
                g = V;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
                else b: for (g = w; null !== V; ) {
                  h = V;
                  if (0 !== (h.flags & 2048)) try {
                    switch (h.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h);
                    }
                  } catch (na) {
                    W(h, h.return, na);
                  }
                  if (h === g) {
                    V = null;
                    break b;
                  }
                  var F = h.sibling;
                  if (null !== F) {
                    F.return = h.return;
                    V = F;
                    break b;
                  }
                  V = h.return;
                }
              }
              K = e;
              jg();
              if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
                lc.onPostCommitFiberRoot(kc, a);
              } catch (na) {
              }
              d = true;
            }
            return d;
          } finally {
            C = c, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji(c, b);
        b = Ni(a, b, 1);
        a = nh(a, b, 1);
        b = R();
        null !== a && (Ac(a, 1, b), Dk(a, b));
      }
      function W(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
              a = Ji(c, a);
              a = Qi(b, a, 1);
              b = nh(b, a, 1);
              a = R();
              null !== b && (Ac(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R();
        a.pingedLanes |= a.suspendedLanes & c;
        Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
        var c = R();
        a = ih(a, b);
        null !== a && (Ac(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e = a.memoizedState;
            null !== e && (c = e.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e = Yf(b, H.current);
            ch(b, c);
            e = Nh(null, b, d, a, e, c);
            var f = Sh();
            b.flags |= 1;
            "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f = true, cg(b)) : f = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f, c)) : (b.tag = 0, I && f && vg(b), Xi(null, b, e, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e = d._init;
              d = e(d._payload);
              b.type = d;
              e = b.tag = Zk(d);
              a = Ci(d, a);
              switch (e) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i(null, b, d, Ci(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
          case 1:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f = b.memoizedState;
              e = f.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f.isDehydrated) if (f = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f, b.memoizedState = f, b.flags & 256) {
                e = Ji(Error(p(423)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else if (d !== e) {
                e = Ji(Error(p(424)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e) {
                  b = Zi(a, b, c);
                  break a;
                }
                Xi(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f && Ef(d, f) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
          case 11:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
          case 7:
            return Xi(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e = b.pendingProps;
              f = b.memoizedProps;
              g = e.value;
              G(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f) if (He(f.value, g)) {
                if (f.children === e.children && !Wf.current) {
                  b = Zi(a, b, c);
                  break a;
                }
              } else for (f = b.child, null !== f && (f.return = b); null !== f; ) {
                var h = f.dependencies;
                if (null !== h) {
                  g = f.child;
                  for (var k = h.firstContext; null !== k; ) {
                    if (k.context === d) {
                      if (1 === f.tag) {
                        k = mh(-1, c & -c);
                        k.tag = 2;
                        var l = f.updateQueue;
                        if (null !== l) {
                          l = l.shared;
                          var m = l.pending;
                          null === m ? k.next = k : (k.next = m.next, m.next = k);
                          l.pending = k;
                        }
                      }
                      f.lanes |= c;
                      k = f.alternate;
                      null !== k && (k.lanes |= c);
                      bh(
                        f.return,
                        c,
                        b
                      );
                      h.lanes |= c;
                      break;
                    }
                    k = k.next;
                  }
                } else if (10 === f.tag) g = f.type === b.type ? null : f.child;
                else if (18 === f.tag) {
                  g = f.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h = g.alternate;
                  null !== h && (h.lanes |= c);
                  bh(g, c, b);
                  g = f.sibling;
                } else g = f.child;
                if (null !== g) g.return = f;
                else for (g = f; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f = g.sibling;
                  if (null !== f) {
                    f.return = g.return;
                    g = f;
                    break;
                  }
                  g = g.return;
                }
                f = g;
              }
              Xi(a, b, e.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
          case 14:
            return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da) return 11;
          if (a === Ga) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e, f) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya:
            return Tg(c.children, e, f, b);
          case za:
            g = 8;
            e |= 8;
            break;
          case Aa:
            return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f, a;
          case Ea:
            return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f, a;
          case Fa:
            return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f, a;
          case Ia:
            return pj(c, e, f, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba:
                g = 10;
                break a;
              case Ca:
                g = 9;
                break a;
              case Da:
                g = 11;
                break a;
              case Ga:
                g = 14;
                break a;
              case Ha:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e);
        b.elementType = a;
        b.type = d;
        b.lanes = f;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al(a, b, c, d, e) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl(a, b, c, d, e, f, g, h, k) {
        a = new al(a, b, c, h, k);
        1 === b ? (b = 1, true === f && (b |= 8)) : b = 0;
        f = Bg(3, null, null, b);
        a.current = f;
        f.stateNode = a;
        f.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f);
        return a;
      }
      function cl(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el(a, b, c, d, e, f, g, h, k) {
        a = bl(c, d, true, a, e, f, g, h, k);
        a.context = dl(null);
        c = a.current;
        d = R();
        e = yi(c);
        f = mh(d, e);
        f.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f, e);
        a.current.lanes = e;
        Ac(a, e, d);
        Dk(a, d);
        return a;
      }
      function fl(a, b, c, d) {
        var e = b.current, f = R(), g = yi(e);
        c = dl(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e, b, g);
        null !== a && (gi(a, e, g, f), oh(a, e, g));
        return g;
      }
      function gl(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il(a, b) {
        hl(a, b);
        (a = a.alternate) && hl(a, b);
      }
      function jl() {
        return null;
      }
      var kl = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll(a) {
        this._internalRoot = a;
      }
      ml.prototype.render = ll.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl(a, b, null, null);
      };
      ml.prototype.unmount = ll.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml(a) {
        this._internalRoot = a;
      }
      ml.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
          Qc.splice(c, 0, a);
          0 === c && Vc(a);
        }
      };
      function nl(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl() {
      }
      function ql(a, b, c, d, e) {
        if (e) {
          if ("function" === typeof d) {
            var f = d;
            d = function() {
              var a2 = gl(g);
              f.call(a2);
            };
          }
          var g = el(b, d, a, 0, null, false, false, "", pl);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e = a.lastChild; ) a.removeChild(e);
        if ("function" === typeof d) {
          var h = d;
          d = function() {
            var a2 = gl(k);
            h.call(a2);
          };
        }
        var k = bl(a, 0, false, null, null, false, false, "", pl);
        a._reactRootContainer = k;
        a[uf] = k.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl(b, k, c, d);
        });
        return k;
      }
      function rl(a, b, c, d, e) {
        var f = c._reactRootContainer;
        if (f) {
          var g = f;
          if ("function" === typeof e) {
            var h = e;
            e = function() {
              var a2 = gl(g);
              h.call(a2);
            };
          }
          fl(b, g, a, e);
        } else g = ql(c, b, a, e, d);
        return gl(g);
      }
      Ec = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc(b.pendingLanes);
              0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R();
                gi(b2, a, 1, c2);
              }
            }), il(a, 1);
        }
      };
      Fc = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R();
            gi(b, a, 134217728, c);
          }
          il(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R();
            gi(c, a, b, d);
          }
          il(a, b);
        }
      };
      Hc = function() {
        return C;
      };
      Ic = function(a, b) {
        var c = C;
        try {
          return C = a, b();
        } finally {
          C = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e = Db(d);
                  if (!e) throw Error(p(90));
                  Wa(d);
                  bb(d, e);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] };
      var tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl.isDisabled && vl.supportsFiber) try {
          kc = vl.inject(ul), lc = vl;
        } catch (a) {
        }
      }
      var vl;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl(b)) throw Error(p(200));
        return cl(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl(a)) throw Error(p(299));
        var c = false, d = "", e = kl;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
        b = bl(a, 1, false, null, null, c, false, d, e);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e = false, f = "", g = kl;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el(b, null, a, 1, null != c ? c : null, e, false, f, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
          c,
          e
        );
        return new ml(b);
      };
      exports.render = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // ../../opt/files/node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "../../opt/files/node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/react-dom/client.js
  var require_client = __commonJS({
    "../../opt/files/node_modules/react-dom/client.js"(exports) {
      "use strict";
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c, h, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // ../../opt/files/node_modules/react/cjs/react-jsx-runtime.production.min.js
  var require_react_jsx_runtime_production_min = __commonJS({
    "../../opt/files/node_modules/react/cjs/react-jsx-runtime.production.min.js"(exports) {
      "use strict";
      var f = require_react();
      var k = /* @__PURE__ */ Symbol.for("react.element");
      var l = /* @__PURE__ */ Symbol.for("react.fragment");
      var m = Object.prototype.hasOwnProperty;
      var n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
      var p = { key: true, ref: true, __self: true, __source: true };
      function q(c, a, g) {
        var b, d = {}, e = null, h = null;
        void 0 !== g && (e = "" + g);
        void 0 !== a.key && (e = "" + a.key);
        void 0 !== a.ref && (h = a.ref);
        for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
        if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
        return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
      }
      exports.Fragment = l;
      exports.jsx = q;
      exports.jsxs = q;
    }
  });

  // ../../opt/files/node_modules/react/jsx-runtime.js
  var require_jsx_runtime = __commonJS({
    "../../opt/files/node_modules/react/jsx-runtime.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_jsx_runtime_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // src/main.tsx
  var import_client = __toESM(require_client());

  // src/App.tsx
  var import_react = __toESM(require_react());

  // src/markup.ts
  var markup = '\n\n  <!-- Top Navbar -->\n  <header class="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#EAE3D9]">\n    <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-2">\n      <div class="flex items-center gap-2.5 min-w-0">\n        <div id="navLogo" class="w-10 h-10 rounded-xl brand-bg text-white flex items-center justify-center font-extrabold text-lg shrink-0 shadow-sm">\u0645</div>\n        <div class="min-w-0">\n          <div class="flex items-center gap-2">\n            <h1 id="navStoreName" class="font-extrabold text-base sm:text-lg truncate">\u0645\u0637\u0639\u0645 \u0627\u0644\u0639\u0642\u062F\u0629</h1>\n            <span id="navStatusBadge" class="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">\n              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>\n              \u0645\u0641\u062A\u0648\u062D \u0627\u0644\u0622\u0646\n            </span>\n          </div>\n          <p id="navTagline" class="text-[11px] sm:text-xs text-[#6B655E] truncate">\u0628\u0631\u062C\u0631\u060C \u0628\u064A\u062A\u0632\u0627 \u062D\u0637\u0628\u060C \u0645\u0634\u0631\u0648\u0628\u0627\u062A \u0648\u062D\u0644\u0648\u064A\u0627\u062A</p>\n        </div>\n      </div>\n\n      <div class="flex items-center gap-2 shrink-0">\n        <button id="toggleModeBtn" type="button"\n          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold border border-[#EAE3D9] bg-[#FAF7F2] hover:bg-[#F1ECE4] transition whitespace-nowrap">\n          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n            <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />\n            <circle cx="12" cy="12" r="3" />\n          </svg>\n          <span id="toggleModeLabel">\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u0627\u062C\u0631</span>\n        </button>\n\n        <button id="openCartBtn" type="button"\n          class="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold text-white brand-bg transition shadow-sm whitespace-nowrap">\n          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n            <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 7.5M17 13l1.5 7.5M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" />\n          </svg>\n          <span class="hidden sm:inline">\u0627\u0644\u0633\u0644\u0629</span>\n          <span id="navCartCount" class="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-white text-[#1F1D1A] text-[11px] font-extrabold">0</span>\n        </button>\n      </div>\n    </div>\n  </header>\n\n  <!-- CUSTOMER VIEW -->\n  <main id="customerView" class="flex-1 pb-28">\n    <!-- Hero Section -->\n    <section class="max-w-6xl mx-auto px-4 pt-4">\n      <div class="relative rounded-3xl overflow-hidden shadow-md bg-[#1F1D1A]">\n        <img id="heroImg" src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAMgBLADASIAAhEBAxEB/8QAGwABAQEBAQEBAQAAAAAAAAAAAAECBgUEAwf/xABLEAEAAgIBAQYEAgYECwUIAwAAARECAwQFBhIXIVXSEzFBpCJRFBUWMnGBI2GRkgcmMzVCUlRicqHTJDREVpQlU3OClcHR8DaTs//EABkBAQEBAQEBAAAAAAAAAAAAAAABAgMEBv/EADQRAQACAQEGAwUIAgMBAAAAAAABEQISAwQhUpLSMUFREzJhcZEUIoGhscHR8DPhJFNyQv/aAAwDAQACEQMRAD8A/jwllvC+2USywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywVC0AWEWBFWEIBYahmGoEWFSFgGlSFgFahlqBFAUUAFCy0QCywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACyweeANgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACwiiKsMqCrCKosNQiiNQsJCwCtQy0CkJCwIoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgARsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBLUSFUWFZagRVRQaVIWAahYZagRYUgBYWGVC2hCAUAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8FloI2tloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAAKiwEALCpCgqpCwI0sMwsA1DTMNCLEqkKA0igEACgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA86ywRossALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywULLAFgIBFhYSFBYahmFgGoVmGgahbSARqJVIUFiVtmFBVSFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB54A0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACLAllg1AlqCtMw0IrUMtQDUBADUKhao1AhYNQrMLaCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWD4ABoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJBRkC2iAEVUUFaZagFahmFhUbhYZggGxIUFEhQUIEAASwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALfBZaA2tloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtoAgADQigqxKAjVrbLQNQsMtQDUEEEKjUKkKBCpCgsBAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1rwz27MdevHLPPKYxxxxi5mZ+URAMj2eJ2Z61yu/8AC6dvx7tX8WI1/P8ALvVf8nqcfsF1fbpxzzy4unKfnhnsmZj+7Ex/zefPfNhh72cfVmcojzckOz19lOjxsxnZ2m4eWFx3oxnCJmPrU9+a/sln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LLACywAssALLAFstAFstAFstAFstAFstAFstAFstAVRAFCywAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+pIC2kAi2rKwDSsw1ANKzCwI3CwzCwDTUSxCg1axLIDdiECKto/TjaNnJ5OrRox723bnGGGNxF5TNRHmkzXGVdZ2F06+Bxuf2i5ePe1cLCcNONzHe2TFV5fL96I84mPx39HKcnfs5PI279+Xe27c5zzyqrmZuZ8nV9ut+vgcfgdneJl3tXCwjPdlUx3tuUXfn8v3pnymY/HX0ce8m6x7S94n/68P/MeH18fxSPVbLQexVstAFstAH09P4e/qHM18bia/ibs7mImYxiIiJnLLLKajHGIiZnKZiIiJmZiIej2k5vH2bdPTumbPidL6f39Wjb3ZxnkzOUzlvyxmqyz8vKrjDHXjM5d25/f/MfZ7/3fV+pfy2aOJOH/AC+N3/8Ady7mv64bvPnhmPvTa2WgNLZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaAPOstLLBbLSywWy0ssFEssFEssFEssFEssFEssFstLLBbLSywasZssGhm1sFEssFEuFsALLACywAssAsssUssssCyywCywAssALLACywAssALLACywAssALLACywAssALLACywALABYQBVhLLEaVm1iQahbZiVBq2olhqAaiVtlRG4GYlqwWFZtbUah2X+DzRo42XP65ze9Gjg66wmq72cxN1NxEzXlX+/H9TjIl7f6/2R2W/UuvRr14zt+Jntx+ezG7rKK+d1538sYh5d72ee12fs8POYifl5/wkvL53Jz5nN5HJ2xjGzdsy2ZRj8omZua/tfiWW9ERERUKBZagFlgPV7O9O1c/m57Odlsw6Xw8Y5HOz1zHfx09/HGYwiYm88ss8ccfKryiZrGJmPKt0PWP/ZXZ/g9Ijy5HK7nUuZ/V3sJ/R8PrHlrzy2XE+fx+7lF4EM5TPhDyus9R29W6pyedyMdeGe7K4164mMNWPyx14RMzWGOMRjjH0iIj6PjLLGo4cIAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACyweWFlqAllgollgollgolloKJZYKJZYKJZaiiWWChYAAC2Wgha2IBaiFitWWllgqs2WDQza2CiWWWKJalgAWAAAAoAAAAAAAAAAAAAAAAAAAAAAAAABCooiwrK2DSwzErEgsNM2tiNQsMw0CtQzCwDQCiqkKCiKlgAWACj2eyvC4/J6hs5PUNfxOm9P1TzOXh3pj4mGMxGOu484+Jnlr196L7vf71VjLzuo83kdS6hyudzdnxOVyduW7bn3YjvZ5TM5TUeUXMz8no/pvH4nZj9D4mzvc3nbe/zMoxmO5qwn+j1X5XeXezyjzxnu6ZiYyxyiPGGY4zMyADQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADyxLLRlRLLBRLLUURAaGQGhkBoZAaGVBRLLBRLLQUSwFssBVsQUUQsFEssLUS1sUASgW0AUQFasSwGhCwUSywUSywUSwFAAAAAAAAAAAAAAAAAAAAAAIRQUSywWFRYEaVmFgGoahhqAaVmGoUaiVYatEVWbWJUaVi1iUGhLLFUSyxFEstRRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLB5VloDNrZaAWtloBa2lgFllgFllgFllgFlraAWtloBa2IBaiAWqs2tha2WlgWogFtDK2LaiWBalgC2IAogLaiFhbViCFqFgoAAAULYgUKIC2ogFqIBaiAWogFqIBaiAWogFqIBaiAiiANDKgqoQo0rMKI2sMkA3EtRL84ahBuJGVUbGYloFEIEaEVFACgAUABAALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsAC3lCBTKiBQpaCi2liAtloAtloWFrZaALa2yoLYgCiCUKIWCiWtgABYtoAtloAtiArRbK2C2WgFrasgrQlqAWAFraANWWyqKtiAKFigAAAKAAAAAAAAAAAAAAAAAALCANCQohaxKEA1ErbKwDVtRLELAjcLDMKDTUSxCwDYkKBCwiwCiQoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPHstBWFstAFstAFtLACywAssALLAC1tAFstAFstAFEAUS1sLFtLAWy0AasZVKFEssVRLAUsAWxAFEtRbWxAFCwUABbW2QVotLEGhC1FEssFEtbAAFAAAAAAAAAAAAAAAAFQgRQssFiVZWwatbZhRGolqJYagGliWYlQbiVYWJBpUsBq1thYkGhLLBRLLBQsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB44llq5qJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJagLaALYgCiWtgACqWgDQytoKJZai2rKiqJaoWWqAqiWoAAq2rKgoigAAKgCiWWKollgollgollgollgollgollgollgolgKJagKiwIsLDKg1CpCwDULDKg0rMSsSDSxKAjQi2CwrK2CgAAAohYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYPHAVzAAAAAAAAAAAAAAAAAAAAAAAACwAtUBVEAUtARqxksW2hALURQsW0BbVWQLatWFsLaEtUW1sQBRCxVW0AVWQVoRQAAAAsACwALAAsACwALAAsACwALUSFBYEIBtWVEahWVgGliWFBuJVmAG1YWJBqFQEasZClbEiVAAAAAAVAALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAt44A5gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoAAACiFgtraALYgKoALaxLIK1ZaWqCiKKLaALYgKqwlgNCWWCiWWCgCgAAAAAAAAAAAAABYAohYi2sSzaxINWtsWoNxK2wsA3axLDUA0rMSojUS0woNDNrYKsSgo1as2toKJZYKJZYKIogAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8ULLGALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLAVLLBbLSywWy0BWi0LBbLRQLW0AUtFsUtYlAGrLSwVqy2VsFstFFLWJQBbVBFULLACywABQAAAAAAAAAAAAABbQEaEgsFtYlm1iQatbZsUbstlbEatqJYWJBu1tiJVBuyJZtVRuy2bW0VbLS1VFtWSwaEiVtACywAstQCywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLB4wCsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABYAohYKts2WDYzEraCiWooACiFg0JErYosICtCWWCqyoqgAAAsCFoKJZYqiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCgKiqyoNLbKg0rNgjcSsSwtg2rFrYNjNlg3asWsSDSs2tgpaWWDQzZYNCWoAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKAA8cBXMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACxbQC1VlQtVZClaEVFsVBRVZVBQgFGmQGoVhYFaEIBQAABbAAsACwALAAsACwALAAsACxbQBQsEW1ZAatWbUGlthQttX5qFtqxaxINLbMSojS2yA3YysSChYAtoA1a2woNDNrYKFgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgCWWCjNlg0WygPJssFcyywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywBbEAUBFAAAFFEVAVAFstAVohIUFW2YUVbEWBQAFhWWkUssFC1QBQEUAAAAAAAAAAAAAAAAABbLQEW1iWRRqxLAatWbUGrEsEatbZUG7GIlbBsSwGltksG7LZLBoQsFCwFLQBqy2QGrLZUFstLLBbLSywWy0AWywAssALLACywAstCwWy0ssFstLAWy2QGrS0AW0AAAALLAEsB5QCuYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWAFlgBZYAoigWtoCrZaALa2yQK1a2ysA1ZbKoq2tsrYLZEoCtWWkALZaALa2ytirZaWWC2WllgtlpZYLZaWWC2WllgtlpZYLZaWWC2WllgtlpZYLZaWWC2ts2WDVloCNWWytg1a2wWDdrbC2Ddlslg3a2wA/Sy2LWwatbZsuAatbZssRuy2LWwbsti1sVqy2bWwWy0ssRbLS4WwLLLLAssssCyyywLLLLAssssCyyywLLLLAssssCyy4S4BbLSyxVstmy4Bq0tLSwastm0sRqy2bLBq5LlmywecJZasKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJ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PTPcXD9eXx9vE5e7jcjHubtOeWvZjcTWUTUxceXzh+QPTF1xQAAAAAAAB+ACuQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWAKEFiiwiwClooqiLYosJZAKtpYKtloAsKkFgolliqJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYPwAVyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACABRAsUSFFIVFAARWhLVQVFRQAAAFgILFAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywfiArkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACiwhAKqAqhAgLCKKqsqCiQooAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8RBXK1EAtRALUQC1EAtRALUQC1EAtRALUQC1EAtRALUQC1EAtRALUQC1EAtRALUQC1EAtRALUQC1EAtRALUQC1EAtRALUQC2hIUUAAAAIAVRIUFgRYAAFWFZaRSFQBRFAAFsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAt+ACuQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACloAtloAqoooABCpCgLCLAoAKNMtIAABYCllgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgD/2Q==" alt="\u063A\u0644\u0627\u0641 \u0627\u0644\u0645\u0637\u0639\u0645"\n          class="w-full h-56 sm:h-72 object-cover opacity-80" />\n        <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15"></div>\n        <div class="absolute inset-0 p-5 sm:p-8 flex flex-col justify-end text-white">\n          <div class="flex flex-wrap items-center gap-2 mb-2">\n            <span id="heroStatusBadge" class="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/90 text-white">\n              <span class="w-2 h-2 rounded-full bg-white"></span>\n              \u0645\u0641\u062A\u0648\u062D \u0648\u064A\u0633\u062A\u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A\n            </span>\n            <span id="heroPromoBadge" class="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-amber-400 text-[#1F1D1A]">\n              \u062E\u0635\u0645 10% \u0628\u0643\u0648\u062F: SAVE10\n            </span>\n          </div>\n          <h2 id="heroStoreName" class="text-2xl sm:text-4xl font-extrabold leading-tight">\u0645\u0637\u0639\u0645 \u0627\u0644\u0639\u0642\u062F\u0629</h2>\n          <p id="heroTagline" class="text-sm sm:text-base text-white/90 mt-1 max-w-2xl">\u0628\u0631\u062C\u0631 \u0633\u0645\u0627\u0634 \u0637\u0627\u0632\u062C\u060C \u0628\u064A\u062A\u0632\u0627 \u0641\u0631\u0646 \u062D\u0637\u0628\u060C \u0645\u0634\u0631\u0648\u0628\u0627\u062A \u0628\u0627\u0631\u062F\u0629 \u0648\u062D\u0644\u0648\u064A\u0627\u062A \u062A\u064F\u062D\u0636\u0631 \u0639\u0646\u062F \u0627\u0644\u0637\u0644\u0628.</p>\n\n          <div class="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-4 text-xs sm:text-sm text-white/95 font-medium">\n            <span class="inline-flex items-center gap-1.5">\n              <span>\u23F1</span>\n              <span id="heroDeliveryTime">30 - 45 \u062F\u0642\u064A\u0642\u0629</span>\n            </span>\n            <span class="inline-flex items-center gap-1.5">\n              <span>\u{1F6F5}</span>\n              \u062A\u0648\u0635\u064A\u0644: <strong id="heroDeliveryFee">25 \u062C.\u0645</strong>\n            </span>\n            <span class="inline-flex items-center gap-1.5">\n              <span>\u{1F9FE}</span>\n              \u062D\u062F \u0623\u062F\u0646\u0649: <strong id="heroMinOrder">100 \u062C.\u0645</strong>\n            </span>\n            <span class="inline-flex items-center gap-1.5">\n              <span>\u{1F552}</span>\n              <span id="heroHours">\u064A\u0648\u0645\u064A\u0627\u064B 12:00 \u0638\u0647\u0631\u0627\u064B - 12:00 \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0644\u064A\u0644</span>\n            </span>\n          </div>\n        </div>\n      </div>\n    </section>\n\n    <!-- Search & Categories -->\n    <section class="max-w-6xl mx-auto px-4 mt-5">\n      <div class="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">\n        <div class="relative flex-1 max-w-md">\n          <svg class="w-4 h-4 text-[#6B655E] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n            <circle cx="11" cy="11" r="8" /><path stroke-linecap="round" d="M21 21l-4.35-4.35" />\n          </svg>\n          <input id="searchInput" type="search" placeholder="\u0627\u0628\u062D\u062B \u0639\u0646 \u0628\u0631\u062C\u0631\u060C \u0628\u064A\u062A\u0632\u0627\u060C \u0645\u0634\u0631\u0648\u0628..."\n            class="w-full pr-10 pl-4 py-2.5 rounded-2xl bg-white border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30 focus:border-[#C84B31]" />\n        </div>\n        <div class="flex items-center gap-2 text-xs text-[#6B655E]">\n          <span>\u0627\u0644\u0637\u0644\u0628 \u064A\u0648\u0635\u0644\u0643 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 \u0628\u062F\u0648\u0646 \u062A\u0633\u062C\u064A\u0644 \u062D\u0633\u0627\u0628</span>\n        </div>\n      </div>\n\n      <div id="categoryTabs" class="flex items-center gap-2 overflow-x-auto no-scrollbar py-4"></div>\n    </section>\n\n    <!-- Menu Grid -->\n    <section class="max-w-6xl mx-auto px-4">\n      <div class="flex items-center justify-between mb-3">\n        <h3 id="currentCategoryTitle" class="text-lg sm:text-xl font-extrabold">\u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0635\u0646\u0627\u0641</h3>\n        <span id="itemCountLabel" class="text-xs font-bold text-[#6B655E] bg-white border border-[#EAE3D9] px-3 py-1 rounded-full">0 \u0635\u0646\u0641</span>\n      </div>\n      <div id="menuGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"></div>\n      <div id="emptyMenuState" class="hidden text-center py-14 bg-white rounded-3xl border border-[#EAE3D9]">\n        <div class="text-4xl mb-2">\u{1F37D}\uFE0F</div>\n        <p class="font-bold text-base">\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0635\u0646\u0627\u0641 \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0628\u062D\u062B\u0643</p>\n        <p class="text-xs text-[#6B655E] mt-1">\u062C\u0631\u0651\u0628 \u0627\u0644\u0628\u062D\u062B \u0628\u0643\u0644\u0645\u0629 \u0623\u062E\u0631\u0649 \u0623\u0648 \u0627\u062E\u062A\u0631 \u0642\u0633\u0645 "\u0627\u0644\u0643\u0644"</p>\n      </div>\n    </section>\n  </main>\n\n  <!-- MERCHANT ADMIN VIEW -->\n  <section id="adminView" class="hidden flex-1 pb-20">\n    <div class="max-w-6xl mx-auto px-4 pt-6">\n      <div class="bg-white border border-[#EAE3D9] rounded-3xl p-5 sm:p-6 shadow-sm mb-5">\n        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">\n          <div>\n            <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full brand-soft brand-text mb-1">\u0648\u0636\u0639 \u0627\u0644\u062A\u0627\u062C\u0631 \u0648\u0627\u0644\u0628\u064A\u0639</span>\n            <h2 class="text-xl sm:text-2xl font-extrabold">\u0644\u0648\u062D\u0629 \u062A\u062E\u0635\u064A\u0635 \u0627\u0644\u0645\u0646\u064A\u0648</h2>\n            <p class="text-xs sm:text-sm text-[#6B655E] mt-0.5">\u0639\u062F\u0651\u0644 \u0627\u0633\u0645 \u0627\u0644\u0645\u0637\u0639\u0645\u060C \u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628\u060C \u0627\u0644\u0639\u0645\u0644\u0629\u060C \u0627\u0644\u0623\u0644\u0648\u0627\u0646\u060C \u0648\u0627\u0644\u0623\u0635\u0646\u0627\u0641 \u2014 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u062A\u0638\u0647\u0631 \u0641\u0648\u0631\u0627\u064B \u0644\u0644\u0639\u0645\u0644\u0627\u0621.</p>\n          </div>\n          <button id="backToMenuBtn" type="button"\n            class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white brand-bg transition shrink-0">\n            <span>\u{1F441}</span>\n            <span>\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0645\u0646\u064A\u0648 \u0644\u0644\u0639\u0645\u064A\u0644</span>\n          </button>\n        </div>\n\n        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar mt-5 pt-4 border-t border-[#EAE3D9]">\n          <button data-admin-tab="settings" class="admin-tab px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition">\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u062A\u062C\u0631</button>\n          <button data-admin-tab="items" class="admin-tab px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition">\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0623\u0635\u0646\u0627\u0641</button>\n          <button data-admin-tab="export" class="admin-tab px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition">\u062A\u0635\u062F\u064A\u0631 \u0648\u0627\u0633\u062A\u064A\u0631\u0627\u062F</button>\n        </div>\n      </div>\n\n      <!-- Tab 1: Settings -->\n      <div id="adminSettingsTab" class="bg-white border border-[#EAE3D9] rounded-3xl p-5 sm:p-6 shadow-sm fade-in">\n        <form id="settingsForm" class="space-y-5">\n          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">\n            <div>\n              <label class="block text-xs font-bold mb-1.5">\u0627\u0633\u0645 \u0627\u0644\u0645\u0637\u0639\u0645 / \u0627\u0644\u0645\u062A\u062C\u0631</label>\n              <input id="setStoreName" type="text" required class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n            </div>\n            <div>\n              <label class="block text-xs font-bold mb-1.5">\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0644\u0627\u0633\u062A\u0642\u0628\u0627\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A (\u0645\u0639 \u0643\u0648\u062F \u0627\u0644\u062F\u0648\u0644\u0629 \u0628\u062F\u0648\u0646 +)</label>\n              <input id="setWhatsapp" type="text" dir="ltr" placeholder="201000000000" required class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm text-left focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n            </div>\n            <div class="md:col-span-2">\n              <label class="block text-xs font-bold mb-1.5">\u0648\u0635\u0641 \u0642\u0635\u064A\u0631 \u062A\u062D\u062A \u0627\u0644\u0627\u0633\u0645</label>\n              <input id="setTagline" type="text" class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n            </div>\n            <div>\n              <label class="block text-xs font-bold mb-1.5">\u0627\u0644\u0639\u0645\u0644\u0629</label>\n              <select id="setCurrency" class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30">\n                <option value="\u062C.\u0645">\u062C.\u0645 (\u0645\u0635\u0631)</option>\n                <option value="\u0631.\u0633">\u0631.\u0633 (\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629)</option>\n                <option value="\u062F.\u0625">\u062F.\u0625 (\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A)</option>\n                <option value="\u062F.\u0643">\u062F.\u0643 (\u0627\u0644\u0643\u0648\u064A\u062A)</option>\n                <option value="\u0631.\u0642">\u0631.\u0642 (\u0642\u0637\u0631)</option>\n                <option value="\u062F.\u0623">\u062F.\u0623 (\u0627\u0644\u0623\u0631\u062F\u0646)</option>\n                <option value="$">$ (\u062F\u0648\u0644\u0627\u0631)</option>\n              </select>\n            </div>\n            <div>\n              <label class="block text-xs font-bold mb-1.5">\u0645\u062F\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u0629</label>\n              <input id="setDeliveryTime" type="text" class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n            </div>\n            <div>\n              <label class="block text-xs font-bold mb-1.5">\u0631\u0633\u0648\u0645 \u0627\u0644\u062A\u0648\u0635\u064A\u0644</label>\n              <input id="setDeliveryFee" type="number" min="0" step="1" class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n            </div>\n            <div>\n              <label class="block text-xs font-bold mb-1.5">\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0644\u0637\u0644\u0628 (\u0644\u0644\u062A\u0648\u0635\u064A\u0644)</label>\n              <input id="setMinOrder" type="number" min="0" step="1" class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n            </div>\n            <div>\n              <label class="block text-xs font-bold mb-1.5">\u0643\u0648\u062F \u0627\u0644\u062E\u0635\u0645 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)</label>\n              <input id="setCouponCode" type="text" dir="ltr" placeholder="SAVE10" class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm text-left uppercase focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n            </div>\n            <div>\n              <label class="block text-xs font-bold mb-1.5">\u0646\u0633\u0628\u0629 \u0627\u0644\u062E\u0635\u0645 %</label>\n              <input id="setCouponPercent" type="number" min="0" max="90" step="1" class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n            </div>\n            <div class="md:col-span-2">\n              <label class="block text-xs font-bold mb-1.5">\u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0639\u0645\u0644</label>\n              <input id="setHours" type="text" class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n            </div>\n          </div>\n\n          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9]">\n            <div>\n              <label class="block text-xs font-bold mb-2">\u0644\u0648\u0646 \u0647\u0648\u064A\u0629 \u0627\u0644\u0645\u0637\u0639\u0645</label>\n              <div class="flex flex-wrap items-center gap-2">\n                <button type="button" data-color="#C84B31" class="color-swatch w-8 h-8 rounded-full border-2 border-white shadow ring-1 ring-black/10" style="background:#C84B31" title="\u062A\u064A\u0631\u0627\u0643\u0648\u062A\u0627"></button>\n                <button type="button" data-color="#2D6A4F" class="color-swatch w-8 h-8 rounded-full border-2 border-white shadow ring-1 ring-black/10" style="background:#2D6A4F" title="\u0623\u062E\u0636\u0631 \u0632\u064A\u062A\u0648\u0646\u064A"></button>\n                <button type="button" data-color="#1D3557" class="color-swatch w-8 h-8 rounded-full border-2 border-white shadow ring-1 ring-black/10" style="background:#1D3557" title="\u0643\u062D\u0644\u064A \u0623\u0646\u064A\u0642"></button>\n                <button type="button" data-color="#B91C1C" class="color-swatch w-8 h-8 rounded-full border-2 border-white shadow ring-1 ring-black/10" style="background:#B91C1C" title="\u0623\u062D\u0645\u0631 \u0643\u0644\u0627\u0633\u064A\u0643\u064A"></button>\n                <button type="button" data-color="#7C2D12" class="color-swatch w-8 h-8 rounded-full border-2 border-white shadow ring-1 ring-black/10" style="background:#7C2D12" title="\u0628\u0646\u064A \u0642\u0647\u0648\u0629"></button>\n                <button type="button" data-color="#6D28D9" class="color-swatch w-8 h-8 rounded-full border-2 border-white shadow ring-1 ring-black/10" style="background:#6D28D9" title="\u0628\u0646\u0641\u0633\u062C\u064A"></button>\n                <input id="setColorPicker" type="color" class="w-9 h-8 rounded-lg cursor-pointer border border-[#EAE3D9] bg-white p-0.5" title="\u0644\u0648\u0646 \u0645\u062E\u0635\u0635" />\n              </div>\n            </div>\n\n            <label class="inline-flex items-center gap-3 cursor-pointer select-none">\n              <input id="setIsOpen" type="checkbox" class="w-5 h-5 accent-emerald-600 rounded" />\n              <div>\n                <div class="text-sm font-bold">\u0627\u0644\u0645\u0637\u0639\u0645 \u0645\u0641\u062A\u0648\u062D \u0644\u0627\u0633\u062A\u0642\u0628\u0627\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A</div>\n                <div class="text-[11px] text-[#6B655E]">\u0639\u0646\u062F \u0627\u0644\u0625\u063A\u0644\u0627\u0642 \u062A\u0638\u0647\u0631 \u0634\u0627\u0631\u0629 "\u0645\u063A\u0644\u0642 \u062D\u0627\u0644\u064A\u0627\u064B" \u0644\u0644\u0639\u0645\u064A\u0644</div>\n              </div>\n            </label>\n          </div>\n\n          <div class="flex items-center justify-end gap-3">\n            <button type="submit" class="px-6 py-2.5 rounded-xl text-sm font-bold text-white brand-bg transition shadow-sm">\n              \u062D\u0641\u0638 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u062A\u062C\u0631\n            </button>\n          </div>\n        </form>\n      </div>\n\n      <!-- Tab 2: Menu Items -->\n      <div id="adminItemsTab" class="hidden space-y-5 fade-in">\n        <div class="bg-white border border-[#EAE3D9] rounded-3xl p-5 sm:p-6 shadow-sm">\n          <h3 id="itemFormHeading" class="text-base sm:text-lg font-extrabold mb-4">\u0625\u0636\u0627\u0641\u0629 \u0635\u0646\u0641 \u062C\u062F\u064A\u062F</h3>\n          <form id="adminItemForm" class="space-y-4">\n            <input type="hidden" id="editItemId" />\n            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">\n              <div>\n                <label class="block text-xs font-bold mb-1.5">\u0627\u0633\u0645 \u0627\u0644\u0635\u0646\u0641</label>\n                <input id="itemName" type="text" required placeholder="\u0645\u062B\u0627\u0644: \u0628\u0631\u062C\u0631 \u062F\u0628\u0644 \u062A\u0634\u064A\u0632" class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n              </div>\n              <div>\n                <label class="block text-xs font-bold mb-1.5">\u0627\u0644\u0642\u0633\u0645</label>\n                <input id="itemCategory" type="text" required list="categorySuggestions" placeholder="\u0645\u062B\u0627\u0644: \u0628\u0631\u062C\u0631" class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n                <datalist id="categorySuggestions"></datalist>\n              </div>\n              <div>\n                <label class="block text-xs font-bold mb-1.5">\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0623\u0633\u0627\u0633\u064A</label>\n                <input id="itemPrice" type="number" min="1" step="0.5" required placeholder="120" class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n              </div>\n              <div class="md:col-span-2">\n                <label class="block text-xs font-bold mb-1.5">\u0648\u0635\u0641 \u0627\u0644\u0635\u0646\u0641</label>\n                <input id="itemDesc" type="text" placeholder="\u0627\u0644\u0645\u0643\u0648\u0646\u0627\u062A \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0634\u0647\u064A\u0629..." class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n              </div>\n              <div>\n                <label class="block text-xs font-bold mb-1.5">\u0635\u0648\u0631\u0629 \u0627\u0644\u0635\u0646\u0641</label>\n                <select id="itemImagePreset" class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30">\n                  <option value="burger">\u0635\u0648\u0631\u0629 \u0628\u0631\u062C\u0631</option>\n                  <option value="pizza">\u0635\u0648\u0631\u0629 \u0628\u064A\u062A\u0632\u0627</option>\n                  <option value="chicken">\u0635\u0648\u0631\u0629 \u062F\u062C\u0627\u062C \u0643\u0631\u064A\u0633\u0628\u064A</option>\n                  <option value="coffee">\u0635\u0648\u0631\u0629 \u0645\u0634\u0631\u0648\u0628 \u0628\u0627\u0631\u062F</option>\n                  <option value="dessert">\u0635\u0648\u0631\u0629 \u062D\u0644\u0648\u064A\u0627\u062A</option>\n                  <option value="hero">\u0635\u0648\u0631\u0629 \u0645\u0627\u0626\u062F\u0629 \u0645\u0646\u0648\u0639\u0629</option>\n                </select>\n              </div>\n            </div>\n            <div class="flex flex-wrap items-center justify-between gap-3 pt-1">\n              <div class="flex flex-wrap items-center gap-4">\n                <label class="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">\n                  <input id="itemAvailable" type="checkbox" checked class="w-4 h-4 accent-emerald-600" />\n                  \u0645\u062A\u0627\u062D \u062D\u0627\u0644\u064A\u0627\u064B\n                </label>\n                <label class="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">\n                  <input id="itemFeatured" type="checkbox" class="w-4 h-4 accent-amber-500" />\n                  \u0627\u0644\u0623\u0643\u062B\u0631 \u0645\u0628\u064A\u0639\u0627\u064B (\u0634\u0627\u0631\u0629 \u0645\u0645\u064A\u0632\u0629)\n                </label>\n              </div>\n              <div class="flex items-center gap-2">\n                <button id="cancelEditBtn" type="button" class="hidden px-4 py-2 rounded-xl text-xs font-bold border border-[#EAE3D9] hover:bg-[#FAF7F2]">\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062A\u0639\u062F\u064A\u0644</button>\n                <button id="saveItemBtn" type="submit" class="px-5 py-2.5 rounded-xl text-sm font-bold text-white brand-bg transition">\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0635\u0646\u0641</button>\n              </div>\n            </div>\n          </form>\n        </div>\n\n        <div class="bg-white border border-[#EAE3D9] rounded-3xl p-5 sm:p-6 shadow-sm">\n          <div class="flex items-center justify-between mb-4">\n            <h3 class="text-base sm:text-lg font-extrabold">\u0627\u0644\u0623\u0635\u0646\u0627\u0641 \u0627\u0644\u062D\u0627\u0644\u064A\u0629</h3>\n            <span id="adminItemsCount" class="text-xs font-bold text-[#6B655E]">0 \u0635\u0646\u0641</span>\n          </div>\n          <div id="adminItemsList" class="divide-y divide-[#EAE3D9]"></div>\n        </div>\n      </div>\n\n      <!-- Tab 3: Export / Import -->\n      <div id="adminExportTab" class="hidden bg-white border border-[#EAE3D9] rounded-3xl p-5 sm:p-6 shadow-sm fade-in space-y-5">\n        <div>\n          <h3 class="text-base sm:text-lg font-extrabold">\u062A\u0633\u0644\u064A\u0645 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0644\u0639\u0645\u064A\u0644 \u062C\u062F\u064A\u062F (\u062A\u0635\u062F\u064A\u0631 \u0648\u0627\u0633\u062A\u064A\u0631\u0627\u062F)</h3>\n          <p class="text-xs sm:text-sm text-[#6B655E] mt-1">\u0628\u0639\u062F \u0645\u0627 \u062A\u0639\u062F\u0644 \u0627\u0644\u0645\u0646\u064A\u0648 \u0644\u0623\u064A \u0645\u0637\u0639\u0645 \u0623\u0648 \u0643\u0627\u0641\u064A\u0647\u060C \u062A\u0642\u062F\u0631 \u062A\u0646\u0633\u062E \u0623\u0648 \u062A\u062D\u0645\u0651\u0644 \u0645\u0644\u0641 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A (JSON) \u0639\u0634\u0627\u0646 \u062A\u062D\u062A\u0641\u0638 \u0628\u064A\u0647 \u0623\u0648 \u062A\u0646\u0642\u0644\u0647 \u0641\u064A \u062B\u0648\u0627\u0646\u064D.</p>\n        </div>\n\n        <div class="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">\n          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">\n            <div>\n              <h4 class="text-sm sm:text-base font-extrabold text-emerald-900">\u062A\u0635\u062F\u064A\u0631 \u0646\u0633\u062E\u0629 \u0627\u0644\u0639\u0645\u064A\u0644 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 (\u0645\u0644\u0641 HTML \u062C\u0627\u0647\u0632 \u0644\u0644\u0631\u0641\u0639)</h4>\n              <p class="text-xs text-emerald-800 mt-0.5">\u064A\u064F\u0646\u0632\u0651\u0644 \u0645\u0644\u0641 <strong>index.html</strong> \u0645\u062F\u0645\u062C \u0641\u064A\u0647 \u0643\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0637\u0639\u0645 \u0648\u0627\u0644\u0635\u0648\u0631 \u0648\u0627\u0644\u0623\u0635\u0646\u0627\u0641\u060C \u062C\u0627\u0647\u0632 \u062A\u0631\u0641\u0639\u0647 \u0639\u0644\u0649 \u0623\u064A \u0627\u0633\u062A\u0636\u0627\u0641\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 (\u0632\u064A Netlify Drop) \u0641\u0648\u0631\u0627\u064B.</p>\n            </div>\n            <button id="downloadClientHtmlBtn" type="button" class="px-5 py-3 rounded-xl text-sm font-extrabold text-white wa-bg shadow-sm transition whitespace-nowrap shrink-0">\n              \u062A\u062D\u0645\u064A\u0644 \u0646\u0633\u062E\u0629 \u0627\u0644\u0639\u0645\u064A\u0644 (HTML)\n            </button>\n          </div>\n          <label class="inline-flex items-center gap-2 text-xs font-bold text-emerald-900 cursor-pointer select-none">\n            <input id="hideAdminInExport" type="checkbox" checked class="w-4 h-4 accent-emerald-600 rounded" />\n            <span>\u0625\u062E\u0641\u0627\u0621 \u0632\u0631 \xAB\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u0627\u062C\u0631\xBB \u0641\u064A \u0646\u0633\u062E\u0629 \u0627\u0644\u0639\u0645\u064A\u0644 (\u064A\u0638\u0647\u0631 \u0627\u0644\u0645\u0646\u064A\u0648 \u0641\u0642\u0637 \u0644\u0644\u0632\u0628\u0627\u064A\u0646)</span>\n          </label>\n        </div>\n\n        <div class="flex flex-wrap gap-3">\n          <button id="downloadJsonBtn" type="button" class="px-4 py-2.5 rounded-xl text-sm font-bold text-white brand-bg transition">\u062A\u062D\u0645\u064A\u0644 \u0645\u0644\u0641 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A (JSON)</button>\n          <button id="copyJsonBtn" type="button" class="px-4 py-2.5 rounded-xl text-sm font-bold border border-[#EAE3D9] bg-[#FAF7F2] hover:bg-[#F1ECE4] transition">\u0646\u0633\u062E \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A</button>\n          <label class="px-4 py-2.5 rounded-xl text-sm font-bold border border-[#EAE3D9] bg-white hover:bg-[#FAF7F2] transition cursor-pointer">\n            \u0627\u0633\u062A\u064A\u0631\u0627\u062F \u0645\u0644\u0641 JSON\n            <input id="importJsonInput" type="file" accept=".json,application/json" class="hidden" />\n          </label>\n          <button id="resetDemoBtn" type="button" class="px-4 py-2.5 rounded-xl text-sm font-bold text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 transition">\u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A\u0629</button>\n        </div>\n\n        <textarea id="jsonPreviewBox" rows="10" readonly dir="ltr"\n          class="w-full p-4 rounded-2xl bg-[#1F1D1A] text-emerald-300 font-mono text-xs leading-relaxed border border-[#EAE3D9] focus:outline-none"></textarea>\n      </div>\n    </div>\n  </section>\n\n  <!-- Sticky Bottom Cart Bar (Mobile & Desktop) -->\n  <div id="floatingCartBar" class="hidden fixed bottom-4 left-4 right-4 z-30 max-w-2xl mx-auto">\n    <button id="floatingCartBtn" type="button"\n      class="w-full flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl brand-bg text-white shadow-xl transition transform active:scale-[0.99]">\n      <div class="flex items-center gap-3">\n        <span id="floatingCartCount" class="inline-flex items-center justify-center min-w-[28px] h-7 px-2 rounded-xl bg-white/20 text-sm font-extrabold">0</span>\n        <span class="font-bold text-sm sm:text-base">\u0639\u0631\u0636 \u0627\u0644\u0633\u0644\u0629 \u0648\u0625\u062A\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628</span>\n      </div>\n      <span id="floatingCartTotal" class="font-extrabold text-sm sm:text-base">0 \u062C.\u0645</span>\n    </button>\n  </div>\n\n  <!-- Item Customization Modal -->\n  <div id="itemModal" class="hidden fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-[2px] p-0 sm:p-4">\n    <div class="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col fade-in">\n      <div class="relative h-48 sm:h-56 bg-[#1F1D1A] shrink-0">\n        <img id="modalItemImg" src="" alt="" class="w-full h-full object-cover" />\n        <button id="closeItemModalBtn" type="button"\n          class="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/90 text-[#1F1D1A] font-bold flex items-center justify-center shadow hover:bg-white">\u2715</button>\n      </div>\n      <div class="p-5 overflow-y-auto flex-1 space-y-4">\n        <div>\n          <div class="flex items-start justify-between gap-3">\n            <h3 id="modalItemName" class="text-xl font-extrabold"></h3>\n            <span id="modalItemBasePrice" class="text-base font-extrabold brand-text shrink-0"></span>\n          </div>\n          <p id="modalItemDesc" class="text-sm text-[#6B655E] mt-1"></p>\n        </div>\n\n        <div id="modalSizesSection">\n          <h4 class="text-sm font-bold mb-2">\u0627\u062E\u062A\u0631 \u0627\u0644\u062D\u062C\u0645</h4>\n          <div id="modalSizesList" class="grid grid-cols-2 sm:grid-cols-3 gap-2"></div>\n        </div>\n\n        <div id="modalExtrasSection">\n          <h4 class="text-sm font-bold mb-2">\u0625\u0636\u0627\u0641\u0627\u062A \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0629</h4>\n          <div id="modalExtrasList" class="space-y-2"></div>\n        </div>\n\n        <div>\n          <label class="block text-sm font-bold mb-1.5">\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u062E\u0627\u0635\u0629 \u0639\u0644\u0649 \u0627\u0644\u0635\u0646\u0641</label>\n          <input id="modalItemNote" type="text" placeholder="\u0645\u062B\u0627\u0644: \u0628\u062F\u0648\u0646 \u0628\u0635\u0644\u060C \u0635\u0648\u0635 \u0632\u064A\u0627\u062F\u0629..."\n            class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n        </div>\n      </div>\n      <div class="p-4 border-t border-[#EAE3D9] bg-[#FAF7F2] flex items-center gap-3 shrink-0">\n        <div class="flex items-center bg-white border border-[#EAE3D9] rounded-xl overflow-hidden">\n          <button id="modalQtyMinus" type="button" class="w-10 h-10 font-bold text-lg hover:bg-[#FAF7F2]">\u2212</button>\n          <span id="modalQtyValue" class="w-9 text-center font-extrabold text-sm">1</span>\n          <button id="modalQtyPlus" type="button" class="w-10 h-10 font-bold text-lg hover:bg-[#FAF7F2]">+</button>\n        </div>\n        <button id="modalAddToCartBtn" type="button"\n          class="flex-1 py-2.5 px-4 rounded-xl text-white brand-bg font-bold text-sm sm:text-base flex items-center justify-between transition">\n          <span>\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629</span>\n          <span id="modalTotalPrice" class="font-extrabold"></span>\n        </button>\n      </div>\n    </div>\n  </div>\n\n  <!-- Slide-over Cart & Checkout Drawer -->\n  <div id="cartDrawer" class="hidden fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]">\n    <div class="bg-white w-full max-w-md h-full flex flex-col shadow-2xl slide-over">\n      <div class="p-4 border-b border-[#EAE3D9] flex items-center justify-between shrink-0">\n        <div class="flex items-center gap-2">\n          <h3 class="text-lg font-extrabold">\u0633\u0644\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062A</h3>\n          <span id="drawerCartBadge" class="text-xs font-bold px-2 py-0.5 rounded-full brand-soft brand-text">0</span>\n        </div>\n        <div class="flex items-center gap-2">\n          <button id="clearCartBtn" type="button" class="text-xs font-bold text-red-600 hover:underline px-2">\u0625\u0641\u0631\u0627\u063A</button>\n          <button id="closeCartDrawerBtn" type="button" class="w-9 h-9 rounded-full bg-[#FAF7F2] hover:bg-[#EAE3D9] font-bold flex items-center justify-center">\u2715</button>\n        </div>\n      </div>\n\n      <div id="drawerBody" class="flex-1 overflow-y-auto p-4 space-y-5">\n        <div id="drawerEmptyState" class="text-center py-16">\n          <div class="text-5xl mb-3">\u{1F6D2}</div>\n          <p class="font-extrabold text-base">\u0633\u0644\u062A\u0643 \u0641\u0627\u0636\u064A\u0629 \u062D\u0627\u0644\u064A\u0627\u064B</p>\n          <p class="text-xs text-[#6B655E] mt-1">\u0623\u0636\u0641 \u0623\u0635\u0646\u0627\u0641\u0643 \u0627\u0644\u0645\u0641\u0636\u0644\u0629 \u0645\u0646 \u0627\u0644\u0645\u0646\u064A\u0648 \u0648\u0627\u0637\u0644\u0628\u0647\u0627 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628</p>\n        </div>\n\n        <div id="drawerCartContent" class="hidden space-y-5">\n          <!-- Cart Items -->\n          <div id="drawerItemsList" class="space-y-3"></div>\n\n          <!-- Order Type -->\n          <div class="p-1 bg-[#FAF7F2] border border-[#EAE3D9] rounded-2xl grid grid-cols-2 gap-1">\n            <button id="orderTypeDelivery" type="button" class="py-2 rounded-xl text-sm font-bold transition">\u{1F6F5} \u062A\u0648\u0635\u064A\u0644 \u0644\u0644\u0645\u0646\u0632\u0644</button>\n            <button id="orderTypePickup" type="button" class="py-2 rounded-xl text-sm font-bold transition">\u{1F3EA} \u0627\u0633\u062A\u0644\u0627\u0645 \u0645\u0646 \u0627\u0644\u0641\u0631\u0639</button>\n          </div>\n\n          <!-- Coupon -->\n          <div>\n            <label class="block text-xs font-bold mb-1.5">\u0643\u0648\u062F \u0627\u0644\u062E\u0635\u0645</label>\n            <div class="flex gap-2">\n              <input id="couponInput" type="text" dir="ltr" placeholder="SAVE10"\n                class="flex-1 px-3.5 py-2 rounded-xl border border-[#EAE3D9] text-sm text-left uppercase focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n              <button id="applyCouponBtn" type="button" class="px-4 py-2 rounded-xl text-xs font-bold bg-[#1F1D1A] text-white hover:opacity-90">\u062A\u0637\u0628\u064A\u0642</button>\n            </div>\n            <p id="couponFeedback" class="text-[11px] mt-1 font-bold"></p>\n          </div>\n\n          <!-- Customer Info -->\n          <div class="space-y-3 pt-2 border-t border-[#EAE3D9]">\n            <h4 class="text-sm font-extrabold">\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0648\u0635\u064A\u0644</h4>\n            <input id="custName" type="text" placeholder="\u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u0643\u0627\u0645\u0644 *"\n              class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n            <input id="custPhone" type="tel" dir="ltr" placeholder="\u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644 *"\n              class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm text-right focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n            <textarea id="custAddress" rows="2" placeholder="\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0628\u0627\u0644\u062A\u0641\u0635\u064A\u0644 (\u0627\u0644\u0645\u0646\u0637\u0642\u0629\u060C \u0627\u0644\u0634\u0627\u0631\u0639\u060C \u0631\u0642\u0645 \u0627\u0644\u0634\u0642\u0629) *"\n              class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30"></textarea>\n\n            <div>\n              <label class="block text-xs font-bold mb-1.5">\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062F\u0641\u0639</label>\n              <select id="custPayment" class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30">\n                <option value="\u0643\u0627\u0634 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645">\u0643\u0627\u0634 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645</option>\n                <option value="\u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634">\u0641\u0648\u062F\u0627\u0641\u0648\u0646 \u0643\u0627\u0634</option>\n                <option value="\u0625\u0646\u0633\u062A\u0627\u0628\u0627\u064A">\u0625\u0646\u0633\u062A\u0627\u0628\u0627\u064A (InstaPay)</option>\n                <option value="\u0628\u0637\u0627\u0642\u0629 \u0628\u0646\u0643\u064A\u0629 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645">\u0628\u0637\u0627\u0642\u0629 \u0628\u0646\u0643\u064A\u0629 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645</option>\n              </select>\n            </div>\n\n            <input id="custNotes" type="text" placeholder="\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0639\u0627\u0645\u0629 \u0644\u0644\u0637\u0644\u0628 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"\n              class="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE3D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#C84B31]/30" />\n          </div>\n\n          <!-- Summary -->\n          <div class="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE3D9] space-y-2 text-sm">\n            <div class="flex justify-between">\n              <span class="text-[#6B655E]">\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0641\u0631\u0639\u064A</span>\n              <span id="sumSubtotal" class="font-bold">0</span>\n            </div>\n            <div id="sumDiscountRow" class="hidden flex justify-between text-emerald-700">\n              <span>\u0627\u0644\u062E\u0635\u0645</span>\n              <span id="sumDiscount" class="font-bold">-0</span>\n            </div>\n            <div class="flex justify-between">\n              <span class="text-[#6B655E]">\u0631\u0633\u0648\u0645 \u0627\u0644\u062A\u0648\u0635\u064A\u0644</span>\n              <span id="sumDelivery" class="font-bold">0</span>\n            </div>\n            <div class="flex justify-between pt-2 border-t border-[#EAE3D9] text-base font-extrabold">\n              <span>\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0646\u0647\u0627\u0626\u064A</span>\n              <span id="sumTotal" class="brand-text">0</span>\n            </div>\n            <p id="minOrderWarning" class="hidden text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 mt-2"></p>\n          </div>\n        </div>\n      </div>\n\n      <div id="drawerFooter" class="hidden p-4 border-t border-[#EAE3D9] bg-white space-y-2 shrink-0">\n        <button id="sendWhatsappBtn" type="button"\n          class="w-full py-3 px-4 rounded-2xl wa-bg text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md transition">\n          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">\n            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.77 14.08c-.24.68-1.42 1.31-1.95 1.39-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.49.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.7-.17 1.38z"/>\n          </svg>\n          <span>\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628</span>\n        </button>\n        <button id="previewMessageBtn" type="button"\n          class="w-full py-2 px-4 rounded-xl text-xs font-bold border border-[#EAE3D9] bg-[#FAF7F2] hover:bg-[#F1ECE4] transition">\n          \u0645\u0639\u0627\u064A\u0646\u0629 \u0648\u0646\u0633\u062E \u0646\u0635 \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628\n        </button>\n      </div>\n    </div>\n  </div>\n\n  <!-- Order Message Preview Modal -->\n  <div id="messageModal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4">\n    <div class="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl space-y-4 fade-in">\n      <div class="flex items-center justify-between">\n        <h3 class="text-lg font-extrabold">\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u062C\u0627\u0647\u0632\u0629</h3>\n        <button id="closeMessageModalBtn" type="button" class="w-8 h-8 rounded-full bg-[#FAF7F2] font-bold">\u2715</button>\n      </div>\n      <p class="text-xs text-[#6B655E]">\u062A\u0642\u062F\u0631 \u062A\u0646\u0633\u062E \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0623\u0648 \u062A\u0628\u0639\u062A\u0647\u0627 \u0645\u0628\u0627\u0634\u0631\u0629 \u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0645\u0637\u0639\u0645.</p>\n      <pre id="messagePreviewText" class="whitespace-pre-wrap font-sans text-sm bg-[#ECFDF5] border border-emerald-200 rounded-2xl p-4 max-h-72 overflow-y-auto leading-relaxed"></pre>\n      <div class="flex gap-2">\n        <button id="copyOrderMsgBtn" type="button" class="flex-1 py-2.5 rounded-xl text-sm font-bold border border-[#EAE3D9] bg-[#FAF7F2] hover:bg-[#F1ECE4]">\u0646\u0633\u062E \u0627\u0644\u0631\u0633\u0627\u0644\u0629</button>\n        <a id="openWaLinkBtn" href="#" target="_blank" rel="noopener noreferrer"\n          class="flex-1 py-2.5 rounded-xl text-sm font-bold text-white wa-bg text-center">\u0641\u062A\u062D \u0648\u0627\u062A\u0633\u0627\u0628</a>\n      </div>\n    </div>\n  </div>\n\n  <!-- Confirm Delete Modal -->\n  <div id="confirmModal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">\n    <div class="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl space-y-4 text-center fade-in">\n      <h3 class="text-lg font-extrabold">\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062D\u0630\u0641</h3>\n      <p id="confirmModalText" class="text-sm text-[#6B655E]"></p>\n      <div class="flex gap-2">\n        <button id="confirmCancelBtn" type="button" class="flex-1 py-2.5 rounded-xl text-sm font-bold border border-[#EAE3D9] bg-[#FAF7F2]">\u0625\u0644\u063A\u0627\u0621</button>\n        <button id="confirmOkBtn" type="button" class="flex-1 py-2.5 rounded-xl text-sm font-bold bg-red-600 text-white hover:bg-red-700">\u062D\u0630\u0641</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- Toast -->\n  <div id="toast" class="hidden fixed top-20 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-2xl bg-[#1F1D1A] text-white text-sm font-bold shadow-xl"></div>\n\n  <!-- Footer -->\n  <footer class="mt-auto border-t border-[#EAE3D9] bg-white">\n    <div class="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B655E]">\n      <span id="footerCopy">\xA9 2026 \u0645\u0637\u0639\u0645 \u0627\u0644\u0639\u0642\u062F\u0629 \u2014 \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629</span>\n      <span>\u0646\u0638\u0627\u0645 \u0627\u0644\u0645\u0646\u064A\u0648 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0648\u0627\u0644\u0637\u0644\u0628 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628</span>\n      <span>\u062A\u0635\u0645\u064A\u0645 \u0648\u062A\u0637\u0648\u064A\u0631: \u0625\u0633\u0631\u0627\u0621</span>\n    </div>\n  </footer>\n\n  ';

  // src/her-app.js
  function startApp() {
    const IMAGES = {
      hero: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAMgBLADASIAAhEBAxEB/8QAGwABAQEBAQEBAQAAAAAAAAAAAAECBgUEAwf/xABLEAEAAgIBAQYEAgYECwUIAwAAARECAwQFBhIXIVXSEzFBpCJRFBUWMnGBI2GRkgcmMzVCUlRicqHTJDREVpQlU3OClcHR8DaTs//EABkBAQEBAQEBAAAAAAAAAAAAAAABAgMEBv/EADQRAQACAQEGAwUIAgMBAAAAAAABEQISAwQhUpLSMUFREzJhcZEUIoGhscHR8DPhJFNyQv/aAAwDAQACEQMRAD8A/jwllvC+2USywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywUSywVC0AWEWBFWEIBYahmGoEWFSFgGlSFgFahlqBFAUUAFCy0QCywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACyweeANgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACwiiKsMqCrCKosNQiiNQsJCwCtQy0CkJCwIoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgARsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBLUSFUWFZagRVRQaVIWAahYZagRYUgBYWGVC2hCAUAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8FloI2tloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAAKiwEALCpCgqpCwI0sMwsA1DTMNCLEqkKA0igEACgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA86ywRossALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywULLAFgIBFhYSFBYahmFgGoVmGgahbSARqJVIUFiVtmFBVSFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB54A0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACLAllg1AlqCtMw0IrUMtQDUBADUKhao1AhYNQrMLaCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWD4ABoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJBRkC2iAEVUUFaZagFahmFhUbhYZggGxIUFEhQUIEAASwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALfBZaA2tloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtloAtoAgADQigqxKAjVrbLQNQsMtQDUEEEKjUKkKBCpCgsBAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1rwz27MdevHLPPKYxxxxi5mZ+URAMj2eJ2Z61yu/8AC6dvx7tX8WI1/P8ALvVf8nqcfsF1fbpxzzy4unKfnhnsmZj+7Ex/zefPfNhh72cfVmcojzckOz19lOjxsxnZ2m4eWFx3oxnCJmPrU9+a/sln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LLACywAssALLAFstAFstAFstAFstAFstAFstAFstAVRAFCywAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+pIC2kAi2rKwDSsw1ANKzCwI3CwzCwDTUSxCg1axLIDdiECKto/TjaNnJ5OrRox723bnGGGNxF5TNRHmkzXGVdZ2F06+Bxuf2i5ePe1cLCcNONzHe2TFV5fL96I84mPx39HKcnfs5PI279+Xe27c5zzyqrmZuZ8nV9ut+vgcfgdneJl3tXCwjPdlUx3tuUXfn8v3pnymY/HX0ce8m6x7S94n/68P/MeH18fxSPVbLQexVstAFstAH09P4e/qHM18bia/ibs7mImYxiIiJnLLLKajHGIiZnKZiIiJmZiIej2k5vH2bdPTumbPidL6f39Wjb3ZxnkzOUzlvyxmqyz8vKrjDHXjM5d25/f/MfZ7/3fV+pfy2aOJOH/AC+N3/8Ady7mv64bvPnhmPvTa2WgNLZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaALZaAPOstLLBbLSywWy0ssFEssFEssFEssFEssFEssFstLLBbLSywasZssGhm1sFEssFEuFsALLACywAssAsssUssssCyywCywAssALLACywAssALLACywAssALLACywAssALLACywALABYQBVhLLEaVm1iQahbZiVBq2olhqAaiVtlRG4GYlqwWFZtbUah2X+DzRo42XP65ze9Gjg66wmq72cxN1NxEzXlX+/H9TjIl7f6/2R2W/UuvRr14zt+Jntx+ezG7rKK+d1538sYh5d72ee12fs8POYifl5/wkvL53Jz5nN5HJ2xjGzdsy2ZRj8omZua/tfiWW9ERERUKBZagFlgPV7O9O1c/m57Odlsw6Xw8Y5HOz1zHfx09/HGYwiYm88ss8ccfKryiZrGJmPKt0PWP/ZXZ/g9Ijy5HK7nUuZ/V3sJ/R8PrHlrzy2XE+fx+7lF4EM5TPhDyus9R29W6pyedyMdeGe7K4164mMNWPyx14RMzWGOMRjjH0iIj6PjLLGo4cIAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACyweWFlqAllgollgollgolloKJZYKJZYKJZaiiWWChYAAC2Wgha2IBaiFitWWllgqs2WDQza2CiWWWKJalgAWAAAAoAAAAAAAAAAAAAAAAAAAAAAAAABCooiwrK2DSwzErEgsNM2tiNQsMw0CtQzCwDQCiqkKCiKlgAWACj2eyvC4/J6hs5PUNfxOm9P1TzOXh3pj4mGMxGOu484+Jnlr196L7vf71VjLzuo83kdS6hyudzdnxOVyduW7bn3YjvZ5TM5TUeUXMz8no/pvH4nZj9D4mzvc3nbe/zMoxmO5qwn+j1X5XeXezyjzxnu6ZiYyxyiPGGY4zMyADQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADyxLLRlRLLBRLLUURAaGQGhkBoZAaGVBRLLBRLLQUSwFssBVsQUUQsFEssLUS1sUASgW0AUQFasSwGhCwUSywUSywUSwFAAAAAAAAAAAAAAAAAAAAAAIRQUSywWFRYEaVmFgGoahhqAaVmGoUaiVYatEVWbWJUaVi1iUGhLLFUSyxFEstRRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLBRLLB5VloDNrZaAWtloBa2lgFllgFllgFllgFlraAWtloBa2IBaiAWqs2tha2WlgWogFtDK2LaiWBalgC2IAogLaiFhbViCFqFgoAAAULYgUKIC2ogFqIBaiAWogFqIBaiAWogFqIBaiAiiANDKgqoQo0rMKI2sMkA3EtRL84ahBuJGVUbGYloFEIEaEVFACgAUABAALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsAC3lCBTKiBQpaCi2liAtloAtloWFrZaALa2yoLYgCiCUKIWCiWtgABYtoAtloAtiArRbK2C2WgFrasgrQlqAWAFraANWWyqKtiAKFigAAAKAAAAAAAAAAAAAAAAAALCANCQohaxKEA1ErbKwDVtRLELAjcLDMKDTUSxCwDYkKBCwiwCiQoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPHstBWFstAFstAFtLACywAssALLAC1tAFstAFstAFEAUS1sLFtLAWy0AasZVKFEssVRLAUsAWxAFEtRbWxAFCwUABbW2QVotLEGhC1FEssFEtbAAFAAAAAAAAAAAAAAAAFQgRQssFiVZWwatbZhRGolqJYagGliWYlQbiVYWJBpUsBq1thYkGhLLBRLLBQsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB44llq5qJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJagLaALYgCiWtgACqWgDQytoKJZai2rKiqJaoWWqAqiWoAAq2rKgoigAAKgCiWWKollgollgollgollgollgollgollgolgKJagKiwIsLDKg1CpCwDULDKg0rMSsSDSxKAjQi2CwrK2CgAAAohYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYPHAVzAAAAAAAAAAAAAAAAAAAAAAAACwAtUBVEAUtARqxksW2hALURQsW0BbVWQLatWFsLaEtUW1sQBRCxVW0AVWQVoRQAAAAsACwALAAsACwALAAsACwALUSFBYEIBtWVEahWVgGliWFBuJVmAG1YWJBqFQEasZClbEiVAAAAAAVAALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAt44A5gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoAAACiFgtraALYgKoALaxLIK1ZaWqCiKKLaALYgKqwlgNCWWCiWWCgCgAAAAAAAAAAAAABYAohYi2sSzaxINWtsWoNxK2wsA3axLDUA0rMSojUS0woNDNrYKsSgo1as2toKJZYKJZYKIogAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8ULLGALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLAVLLBbLSywWy0BWi0LBbLRQLW0AUtFsUtYlAGrLSwVqy2VsFstFFLWJQBbVBFULLACywABQAAAAAAAAAAAAABbQEaEgsFtYlm1iQatbZsUbstlbEatqJYWJBu1tiJVBuyJZtVRuy2bW0VbLS1VFtWSwaEiVtACywAstQCywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLB4wCsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABYAohYKts2WDYzEraCiWooACiFg0JErYosICtCWWCqyoqgAAAsCFoKJZYqiWWCiWWCiWWCiWWCiWWCiWWCiWWCiWWCgKiqyoNLbKg0rNgjcSsSwtg2rFrYNjNlg3asWsSDSs2tgpaWWDQzZYNCWoAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKAA8cBXMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACxbQC1VlQtVZClaEVFsVBRVZVBQgFGmQGoVhYFaEIBQAABbAAsACwALAAsACwALAAsACxbQBQsEW1ZAatWbUGlthQttX5qFtqxaxINLbMSojS2yA3YysSChYAtoA1a2woNDNrYKFgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgCWWCjNlg0WygPJssFcyywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywBbEAUBFAAAFFEVAVAFstAVohIUFW2YUVbEWBQAFhWWkUssFC1QBQEUAAAAAAAAAAAAAAAAABbLQEW1iWRRqxLAatWbUGrEsEatbZUG7GIlbBsSwGltksG7LZLBoQsFCwFLQBqy2QGrLZUFstLLBbLSywWy0AWywAssALLACywAstCwWy0ssFstLAWy2QGrS0AW0AAAALLAEsB5QCuYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWAFlgBZYAoigWtoCrZaALa2yQK1a2ysA1ZbKoq2tsrYLZEoCtWWkALZaALa2ytirZaWWC2WllgtlpZYLZaWWC2WllgtlpZYLZaWWC2WllgtlpZYLZaWWC2ts2WDVloCNWWytg1a2wWDdrbC2Ddlslg3a2wA/Sy2LWwatbZsuAatbZssRuy2LWwbsti1sVqy2bWwWy0ssRbLS4WwLLLLAssssCyyywLLLLAssssCyyywLLLLAssssCyy4S4BbLSyxVstmy4Bq0tLSwastm0sRqy2bLBq5LlmywecJZasKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJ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PTPcXD9eXx9vE5e7jcjHubtOeWvZjcTWUTUxceXzh+QPTF1xQAAAAAAAB+ACuQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWAKEFiiwiwClooqiLYosJZAKtpYKtloAsKkFgolliqJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYKJZYPwAVyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACABRAsUSFFIVFAARWhLVQVFRQAAAFgILFAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywAssALLACywfiArkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACiwhAKqAqhAgLCKKqsqCiQooAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8RBXK1EAtRALUQC1EAtRALUQC1EAtRALUQC1EAtRALUQC1EAtRALUQC1EAtRALUQC1EAtRALUQC1EAtRALUQC1EAtRALUQC2hIUUAAAAIAVRIUFgRYAAFWFZaRSFQBRFAAFsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAsACwALAAt+ACuQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACloAtloAqoooABCpCgLCLAoAKNMtIAABYCllgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgBZYAWWAFlgD/2Q==",
      broast: "data:image/jpeg;base64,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",
      burger: "data:image/jpeg;base64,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",
      sandwich: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAJYAyADASIAAhEBAxEB/8QAHAABAAMBAQEBAQAAAAAAAAAAAAMEBQIBBgcI/8QARxABAAIBAgMDBQsJCAICAwAAAAECAwQRBSExEkFRExRhcbEGFSI0VHOBkZKh0SMyNVOCssHh8BYzQlJicqLSJPFDVWNko//EABoBAQEBAQEBAQAAAAAAAAAAAAABAgMEBQb/xAAuEQEBAAIABAQDCQADAAAAAAAAAQIREiExUQMEMkEiQoEFEzNDYXGRweEjobH/2gAMAwEAAhEDEQA/AP6XAeZ3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAZPDeG6TUaLHly4u1e2+89qY759LnnnlMpjjFkmt1rCl7z6H9R/wA7fie8+h/Uf87fim/E7T+f8XWPddFL3n0P6j/nb8T3n0P6j/nb8Tfidp/P+Gse66KXvPof1H/O34nvPof1H/O34m/E7T+f8NY910UvefQ/qP8Anb8T3n0P6j/nb8Tfidp/P+Gse66KXvPof1H/ADt+K3SlcdK0rG1axERHhDWNy+af9/4l17OgG0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFLg/6Nw/tfvSuqXB/wBG4f2v3pcr+JP2v9NT01dAdWQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABS4P8Ao3D+1+9K6pcH/RuH9r96XK/iT9r/AE1PTV0B1ZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFLg/6Nw/tfvSuqXB/0bh/a/elyv4k/a/01PTV0B1ZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFLg/6Nw/tfvSuqXB/0bh/a/elyv4k/a/01PTV0B1ZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFLg/6Nw/tfvSuuaUrjrFaVrWsdIrG0QxcfimX7/0u+WnQDaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKWt4tpNBvGXJ2r/q6c7fy694slvKLrnJkpipN8l60rHW1p2iGPOs4txGYnRYI02GZ5ZMu28x47T3Ty6RPrd4/c7iveMms1ObVWjlHamYjbw8fvRrgk9Vd6j3RaDBbsxa+ad5ifJ15R9M7b/Qh99OK6i0V0/DJxzETM+V32n1TOzUwaPTaXbyODHjmI7O9a85j0z1lMHFjOkY3m3Hc35+sw4q361rHOkT3Ry6x6/pPeTW//AHGo+/8A7NkNH3l9mN/ZbRfrdR9qPwP7LaL9bqPtR+DZDR95l3Y39ltF+t1H2o/A94tVX4OPi2opSOVa8+Ud0dWyGj7zLuxvMeNYfgYeIY70jpbJHwp9e8T7XnvlxfT2jzjhsZKzE7Ri3md/Ttu2g0cfeMnF7pNHa00z1y6e8R8KL13iJ745c/uaeLNiz1m2LJTJWJ23paJjd5m02HUbeWw48nZ6dusTt9bNy+53T9qMmlyZdLkiNomlpmI8fT09IfDf0awxe3xnh1p7dI12CIjaa8rbdI9O/Tfr61rR8b0Wtt2K3nHeZ2iuTlM+ru7+nUS4XrObQAVkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAV9br9PoMcXz32337NYjebepS1/F7Rkvo9Bjtm1PSZrG9aev0xy9Hse6TgmOuS2o1to1WovO8zaPgxy6bd//rlCNzGTnkgtm4nxeY83rbRaaf8AHadrXjeOcd/Tw5dea1oOB6TQ7W7Plcsf47908ukd3T1+logXO9JyAFYAAAAAAAAAAAAFLW8J0mv3nLj7N/1lOVv59O9dBZbOcYdMXFODzHYmddpojbsR+dHSI26zHqjeOvRoaDimm4jE+RtMXiN5paNpiP68Fxna7gun1c+Ux/8Aj54mLRlpHfvvzjx9PVGuKZepojH03Fs2ky+a8UrNbzbameI2paP62+vns2BnLGwAVAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHlrVpWbWmK1iN5mZ2iIAtatKza0xWsRvMzO0RDEzavU8cm2n0VZx6XtdnJnn/FHhEfw9W+zzJky+6HPOHDNsegxz8O/Sck/1+M90NrDhx6fFXFipFKVjaIhHT0deqLRaDT6DHNMFNt9u1aZ3m3rWAVzt3zoAAAAAAAAAAAAAAAAAAACLU6XDrMXks+OL0332nulj1tqvc9NomltRoJmOzbf4WPef69HTpu3Xlq1vWa2iLVmNpiY3iYRrHLXK9HOHNj1GKuXFeL0tG8TDthZMeX3PZ5zYYtk0GSfh06zjn+vwnultYc2PUYq5cV4vS0bxMBljrnOjsBWQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABh575OO6y+lw5YrosMxOS9Z53n+on0ct+fJLxjU5dRk969JXfLkjfJfflSvp2/rae/do6TSYtFgrhw12rHWe+0+M+lG58M37u8OHHp8VcWKkUpWNoiHYKwAAAAAAAhy6rBg5ZMlYnw6z9QaTCr5znyf3WltEdO1kns7T6vA8nrb/nZsWLb/JXff60XS0KvmmS/PJqs0z/AKPgx9R5j/8As6n7YandaFXzO9edNVni3d2p7UfUeS1lOddRjyT4XptH3Bqd1oVfL6nH/e6ftRHW2Od9/VHV3j1mDLPZi8Vt0mtuU7+CmqnAEAAAAAAeWrW9ZraItWY2mJjeJhh3pf3PaquTHbfQZr7WraeeOfGP67tp7pbrjNhx6jFbFlpF6WjaYlGsctdejqtq3rFqzFqzG8TE7xMPWLw/Jk4TrPe7PE+RyWmcGSbfd/XfPpbQmWOqAKgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAApcV4jXh2lnJ8Gcs8qUnvn8IXWJptuNcVtqp7U6bTbRi6x2rdd/wCtv8KNYSdb0WuD8N8yw+UzRvqsnPJaZ3nr039vp+hogJbbd0AVAAAABDm1OPDMVntWvPOKVjeZR2z5NTM00sxEVna2WY5fR4pcOmx4N5pX4U9bTzmfpF1rqi7Gp1H95byFP8tJ3t9f4JcOmw6ffyeOKzPf1lKBsAEAAAAEeXBjz17OSkWj74SAKvkM2n54L9ukf/HefZLvFqq5L+TvW2PL/kt3+qe9Ojy4MeevZyUi0ffCLvfVIKnlcmj38tM5MO+0XjrX1/itRMWiJiYmJ5xMKlj0AAAAAFPifD8fEdNbHaI8pETOO3Tsz+Hih4Nr7ajFbT55iNTgnsXjfeZiOW/4/wA2kxuK454frcXFMUWmN+xniN53jpvt/XPZG8ec4a2RzjyVy465KTvW8RaJ8Yl0rAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADL4/q7YNHGDHEzl1E9isRG87d/t2+la4do66DR48EbdqI3vMd9u/wDrwZ2m7HFeN5dT8G2LSxFKf6p57T37x1n6m2jeXKTEAVgAAAAVItfW2tWPg6eJ2mY65PV6HuSbanN5Gv8Ac1/vLRPWf8v4rMRFYiIiIiOURCL0IiKxEREREcoiHoKgAAAAAAAAAAAAqZIvovh469rBvvanfT0x6PQtgSvImLRExMTE84mHqrO+jyxtERp79f8A8dvwlaCwAAAAR6jBTVYL4ckb1vG0+j0+tIAxuAZr4ZzcNz8smCZmvLrXfn3dN53+lssXjNa6DW6bidYjlbyeSNucxtPOPTtv3+DZrat6xasxasxvExO8TCN58/i7vQFYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFXiWpnSaHNmiZi1a7VmI32meUffK0xePWjU6nR8PjefKXi9+zHOI6bx9Ha+pGsJurXA9NGm4bijaO1kjylpieu/T7tmgAlu7sAVAABBqs1sda48f97knavLeI8ZTqul/L5b6mek/Ap/tj8ZFndNhw00+OMeONoj659KQBAAAAAAAAAAAAAAAAHN6Vy0ml4i1Z6xKDS3ml7aW+/ax86Tt1p3LKvrKzFa56RvfDPa28Y74+pFnZYHlbResWrO8WjeJeqgAAACDXaaNZo8uDaN71mI3naInu+/ZU4BqZ1PDccTMzbFM45mY8On3TDSYuitGj4/qtPO8V1EeUrNo5zPXl6OdvqRvHnjY2gFYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGLprRq/dHnyc7009OxW220VnpMffZtMb3N/lseq1duV82We1EdI7+X2pRvHlLWyArAAAACtrrW8lGLHt28s9iPRHfKxWsUrFaxtFY2iFaPy2vnww12/anv8AqWkW9gBUAAAAAAAAAAAAAAAAAAVdHvivl00xERSe1T/bK0q6j8lqcGaOlp8lbxnfp960i3uAKgAAxeN2jScQ0GsjesRaaZL7bxFfD6ps2mX7o8VcnC72mZ3x2raNvHfb+KVvw/U1BFpMts+lw5bREWvStp26bzG6VWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEGvtamh1FqzNbRitMTE7TE7Sqe56ta8JwzERE2m0ztHWe1Mfwd8cyWxcK1FqTtMxFfomYifulJwrHXFw3TVpG0Tjrb6ZjefvlG/k+q2ArAAADnJeMdLXnfasTM7Ar6H4VcuXrGTJM1t3zXuWlfQUmmjxRO3Tfl6eawi5dQBUAAAAAQa3WYtBpcmpzTMY8cbztG8z3RH1s5ZTGW3oSb5RJlzY8GOcmXJTHSOtrztEfSzr+6fhFL2rOsiZrO07UtMfXEc3xHEeKarimWMmpydrs79msRtWsT4R/U8lR+e8b7by4v+LHl+r24+Umvir9SwajDqaTfBmx5axO02paLRv4ckj8w0et1GgzRm02WceTaY3jnvHhMT1foPB+J04roaaivK8fByRtttfaN9vRzfR8j9o4+Z+GzWTj43gXDn7LwD6TgAAAAAAr6+s20t5rHwq7Wie+Np6p62i9YtWd4tG8S5zUnJhvSNt7VmI39SPRXi+kxTG/5sRz9HJF9k4CoAAKvE61vw7UxaImPJWnnHfEbwtOcmOuXHbHeN63iazHjEhLq7UeA2tfhOnm0zM7WjnPdFpiGgyPcxktfhs1tO8UyTWvojaJ9sy10jWc1lQBWQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGdx/8ARGf9n96Fnh36P0vzVPZCtx/9EZ/2f3oWeHfo/S/NU9kI38n1WAFYAAEWq+LZv9lvYlRar4tm/wBlvYE6ml+LYf8AZX2JUWl+LYf9lfYlQvUAUAAAAHzHu4z2rp9LgiI7N72vM9+9YiI/el9OwfdhoJ1XDYz0p2r6e3anrv2J68vqn1RLxfaOOWXls5i6+BZM5t8OA/GPqD6T3EZ7V1uowREdm+OLzPfvWdo/el82+u9xOgmmPPrr027f5PHM79I529G2+31S9/2ZjlfM48Ps4+Ysnh3b6gB+xfMAAAAAAFXhvxLH9PtlaVeG/Esf0+2UX2WgFQAAABje5b9H5PnZ9kNlje5b9H5PnZ9kNlI34nqoArAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACnxbFXNw3U1tMxEUm3LxjnHsc8Fy2zcL09rRETFezy8InaPYtanD5xp8uHtdnylJrvtvtvGzO9zebynDK17O3k72rvv17/4o38jVAVgAAABV4dy0lKz1rMxMd8TvK0q6T4GbU4uu1+3v/uhaRcuoAqAAAAAAPkeLe469beV4bParPXFe3OOf+GfD1+HWWHfg3EqXtWdBqZms7TtjmY+uOr9KHyPG+x/Bzy4sbr/x6MfNZSavN8Zwz3HanNk7WvnyGKN/g0tE3nw8YiPw6d77DDipgxUxY47NKVitY332iOUOx7fLeT8Py81hPq5+J4uWfUAepzAAAAAAQ6uYjS5ZmYj4Exz9TrTxNdPiiYmJikRMT6kPEPhYa4v1t6038Of8lpF9gBUAAEWry2waXNlrETalLWjfpvEbpVLjGbyHDNRbs9renZ238eX8UXGbukHucxVx8LpaJnfJa1p38d9v4NRS4Ph8hwzT17Xa3p2t9vHn/FdFzu8qAKyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMXgdo0+t12i50rW83x0mO7fbff1dltMXNaNF7o8eSd4pqqdibTHLfpER9VfrRvDnLG0ArAAAACrm/JazDl7rxOKZ8O+PvWkOqwRqMFsc7bzzifCXumzeXwxeY2t0tHhPei3olAVAAAAAAAAAAAAAAAAAHGXJXDjtkt0rG4IJ/La+PDDXf8Aanu+paV9HinHjm94iMmSe3b0b9ywi0AVAABj+6XNaNHj09Jmb5rxHZiN5tEfz7LYYuttGs4/pdPG8108eUtNY5xPXn6OVfrSt+H132bGPHXFjrjpG1aRFYjwiHQKwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMn3RYrea49VjmIyae8Wi090TPh067fU1nGbFXPhyYrTMVvWazt12mNkXG6uzDlrnw48tYmK3rFo367TG7tke53NbzfLo8lezfTXms/TM/fvv9zXDKaugBUAAFWZ811ff5PP4R0v/NacZsVc+O2O+/Zt4CyuxBpst7b4s20Zaddv8UeMJxLNAAAAAAAAAAAAAAAACrmnznUV08b9inw8nLlPhCTUZpxUiKRFsluVK+MvdPh8jj2md72ntXnxtPVFnLmlAVAAAABjcD/8vVaziNufbv2Kb8pisd0x06dn6ljj2q814bk2jecv5KPCN4nf7t0/DdNOk0OHDMTFq13tEzvtM85++UbnLHfdaAVgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABicRtPDOL4ddtthzR5PLPOfp6eG08uvZltqvEdHXX6PJgnbtTG9Jnut3f14KvANXbPo5wZImMunnsWiY2nbu9m30I3eeO+zUAVgAAABDnweUtXJTauWn5tpjlPon0PcGeues7cr1na1d+dZSoMun7V/LYpimaO/ut6JRf0qcQ4NTXNa1JrNMlfzqW6/zhMqWaAAAAAAAAAAAAEebNTT45yZJ2iPrn0PM+opp6xNt5m07VrXnM+pxTBOS8Zs8RN451rvyp+M+kWT3r3Fhmcnl80R5SY2iI6Ujw9fpTgJaAAAAApcW1vmGhvlifhz8Gn+6fw5z9ASbuoo2tPE+PVrEb4NHvMzz/O+rrvty/0y22dwPQeY6GvartlyfDvvHOPCPo9u7RSN53nqewArAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAxeKRk4bxDHxLFWZx3iKZ4iN+XLn19X0x6W04zYceoxWxZaRelo2mJRrHLVdVtW9YtWYtWY3iYneJh6xeGZsnDNV716q9OxMdrDfpvvPT6ef0+PJtCZY6oAqAAAAIs+npqKxFt4ms71tXlMepF5xl007amsTT9bSJ2+mO5aBZXlbVvWLVtFonvid4eq9tHWLTfBacF5/y9J9cOY1Goxb+W083juth5/d1Q12WhDj1mny/mZa7zO0RM7TP1plTQAAAAIsupw4d+3lrEx1jfn9SKdVly8tPgtP8Arycq7ePpF1VmZisTMzERHOZlWnVWy27GlrF/HJbfsx6PS9jSTkmLam85J6xSOVY+jv8ApWIiKxEREREcoiA5RFg01cNrXm03yW/Ovbr/AChMAluwAAAAABiYptxji/ldt9JpJnsTEcrW5d+/Pnz9UR4peL6zJkyV4bpJpObPExeZn8yu38Y3+j1wv6LR49DpqYMcRyj4UxG3anvlG58M371OArAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAClxXh1eI6WcfwYyxzpee6fwlHwriGXU+U02qp2NVh5Wjl8KPHb+o5x4tFmcU4XbPeNXpLeT1ePnExy7fon0/+p9Ebxss4a0xQ4XxSuvpNL18nqMfLJjnl9Mej2L4zZZdUAVAAAAAAEeTBizf3mOtp223mOaH3vxV/urZcXj2LzG60C7qr5rmpyx6vJEf66xafrPIar5Z/wDyhaEOKqvm2otyvq7TXv7NIrP1nmGO3LJkzZY8L35etaFOKosemw4duxirEx0nbn9aUBAAAAAAAABS4pxDzDBE0p5TNkns46eM+rrt/J1xHiOLh2DymTnaeVKR1tP4elT4dw7Lnz++HEOeaeePHPTHHdy8fR3evpG8cfmvRNwjh1tJS+fUdm2qzTNr2ju37v8A1/BogM27u6AKgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADM4pwu2e8avSW8nq8fOJjl2/RPp/9T6O+GcWx66vk8m2LU1ns2xTymZ9H1fQ0GfxPhOPXV8pj2xams9quWOUzPp+r6EbllmsmgMjTcYvp89tJxSK4ssbdnJEfBvHTf8An09WzXGcsbOoAqAAAAAAAAAAAAAAAAAACnxDieDh2KbZLRbJt8HHE87fhHpV9fxmMeWNLoqxqNVNuz2duVfHf+uXPfo94fwjyOS2p1lq6jVXnftTzivht6fZ3I3MZOeSPh3DsufP74cQ55p548c9Mcd3Lx9Hd6+muAzllugCoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAh1ekxa3BbDmrvWek99Z8Y9LJt74cD37MTrNHvyiZntY4iPuj7uXdu3BGsctcvZV0fEdNr674MsTbbeaTytH0fT16LTN1/BMGrvGbHadPnid4vSOs777zHj6VSNdxPhO1ddi84wRtHladY6d/wCO2894vDL6W6Kmk4npNbFfJZq9qf8ABadrdN+n4LasWWdQAAAAAAAAAAAAQanXabRx+Xz0pO2/Zmecx6urKni2u4lbscN080pvtObJHTp9H0c52RqYWtbU6zT6Onb1GWuOJ6b9Z9UdZZPnfEONb10tZ0mm3ifLTv2rRv3T/CPDqm0fAcePJ5fWZJ1WaY59vnXp6ev0/U1hd449OaroOH4OHYpx4YnnO9rW5zb1rQKxbvnQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGfrOCaLW27dqTjvM7zbHymfX3d/XqreacY0PPT6uurrHOaZesz07+7v6w2RGpnejF/tBk01oprtDlwztMdqvOLTHXbfu+mVzFxrh+a01rqqRMRv8AD3rH1yvKWbg+gz7drS442/yR2fZsLvG9YuVtW9YtWYtWY3iYneJh6x7e5nSxab4sufFffekxaNqz3d2/L1vPeTW//caj7/8AsHDj3bIxvNeP/LtP9mP+p5rx/wCXaf7Mf9Q4P1jZGN5rx/5dp/sx/wBT3m19/hX4vmraecxWJ2ifRzjl9AcE962VLNxjQYNu1qsc7/5J7Xs3U/7M4cnw9RqtRlyz+dfeOf17+1bxcF4fhtNq6WkzMbfD3tH1SGsJ7ql/dHXJk7Gj0mbUzG++3Ll4xtEzt9R5DjWu5Zs2PR06TGPnbx3jb8YbFa1pWK1iK1iNoiI2iIehxydIzNNwDSYL+Uy9rU5Z5zbLzjfvnb0+ndpgM3K3qAKgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACDW/E8/zdvYaL4ng+br7DW/E8/wA3b2Gi+J4Pm6+xy/M+jXypwHVkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBrfief5u3sNF8TwfN19hrfief5u3sNF8TwfN19jl+Z9GvlTgOrIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACDW/E8/wA3b2Gi+J4Pm6+w1vxPP83b2Gi+J4Pm6+xy/M+jXypwHVkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBrfief5u3sNF8TwfN19hrfief5u3sNF8TwfN19jl+Z9GvlTgOrIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACDz3S/KcP24ZuUnU0nEHnul+U4ftwee6X5Th+3CcePddVOIPPdL8pw/bg890vynD9uDjx7mqnEHnul+U4ftwee6X5Th+3Bx49zVTiDz3S/KcP24PPdL8pw/bg48e5qmt+J5/m7ew0XxPB83X2ItZrNNbSZ611GGZnHaIiLxz5JdF8TwfN19jEsvicuy6+FOA7MgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACDzLS/JsP2ITjNxl6m0HmWl+TYfsQeZaX5Nh+xCcTgx7LuoPMtL8mw/Yg8y0vybD9iE4cGPY3UHmWl+TYfsQeZaX5Nh+xCcODHsbqDzLS/JsP2IPMtL8mw/YhOHBj2N1B5lpfk2H7EJq1itYrWIiIjaIjueizGTpE2ANAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/2Q==",
      pizza: "data:image/jpeg;base64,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",
      feteer: "data:image/jpeg;base64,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",
      pasta: "data:image/jpeg;base64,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",
      drinks: "data:image/jpeg;base64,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",
      extras: "data:image/jpeg;base64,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",
      sweets: "data:image/jpeg;base64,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"
    };
    const STORAGE_KEY = "alokda_menu_v1";
    const DEFAULT_STATE = {
      settings: {
        name: "\u0627\u0644\u0639\u0642\u062F\u0629",
        tagline: "\u0628\u0631\u062C \u0627\u0644\u0645\u0635\u0644\u064A \xB7 \u0645\u0646\u062A\u0635\u0641 \u0634\u0627\u0631\u0639 \u0627\u0644\u0633\u0644\u062E \xB7 \u0628\u062C\u0648\u0627\u0631 \u0628\u0646\u0643 \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \xB7 \u0634\u0628\u0631\u064A\u0646",
        whatsapp: "201069700299",
        currency: "\u062C.\u0645",
        deliveryTime: "30 - 45 \u062F\u0642\u064A\u0642\u0629",
        deliveryFee: 25,
        minOrder: 100,
        hours: "\u064A\u0648\u0645\u064A\u0627\u064B 12:00 \u0638\u0647\u0631\u0627\u064B - 12:00 \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0644\u064A\u0644",
        couponCode: "",
        couponPercent: 0,
        color: "#8A1C24",
        isOpen: true
      },
      items: [
        {
          id: "broast-01",
          name: "\u0648\u062C\u0628\u0629 2 \u0642\u0637\u0639\u0629 \u0628\u0631\u0648\u0633\u062A",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 160,
          desc: "2 \u0642\u0637\u0639\u0629 \u0628\u0631\u0648\u0633\u062A + \u0623\u0631\u0632 + \u0628\u0637\u0627\u0637\u0633 + \u0639\u064A\u0634 + \u062A\u0648\u0645\u064A\u0629",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-02",
          name: "\u0648\u062C\u0628\u0629 3 \u0642\u0637\u0639 \u0628\u0631\u0648\u0633\u062A",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 220,
          desc: "3 \u0642\u0637\u0639 \u0628\u0631\u0648\u0633\u062A + \u0623\u0631\u0632 + \u0628\u0637\u0627\u0637\u0633 + \u0639\u064A\u0634 + \u062A\u0648\u0645\u064A\u0629",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-03",
          name: "\u0648\u062C\u0628\u0629 4 \u0642\u0637\u0639 \u0628\u0631\u0648\u0633\u062A",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 280,
          desc: "4 \u0642\u0637\u0639 \u0628\u0631\u0648\u0633\u062A + \u0623\u0631\u0632 + \u0628\u0637\u0627\u0637\u0633 + \u0639\u064A\u0634 + \u0643\u0648\u0644 \u0633\u0644\u0648 + \u062A\u0648\u0645\u064A\u0629",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-04",
          name: "\u0648\u062C\u0628\u0629 3 \u0642\u0637\u0639 \u0627\u0633\u062A\u0631\u0628\u0633",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 140,
          desc: "3 \u0642\u0637\u0639 \u0627\u0633\u062A\u0631\u0628\u0633 + \u0623\u0631\u0632 + \u0628\u0637\u0627\u0637\u0633 + \u0639\u064A\u0634 + \u062A\u0648\u0645\u064A\u0629",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-05",
          name: "\u0648\u062C\u0628\u0629 \u0627\u0644\u0639\u0642\u062F\u0629 \u0645\u064A\u0643\u0633",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 230,
          desc: "2 \u0642\u0637\u0639\u0629 \u0641\u0631\u0627\u062E + 2 \u0642\u0637\u0639\u0629 \u0627\u0633\u062A\u0631\u0628\u0633 + \u0623\u0631\u0632 + \u0628\u0637\u0627\u0637\u0633 + \u0639\u064A\u0634 + \u0643\u0648\u0644 \u0633\u0644\u0648 + \u062A\u0648\u0645\u064A\u0629",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-06",
          name: "\u0648\u062C\u0628\u0629 1 \u0628\u0631\u0648\u0633\u062A + 1 \u0627\u0633\u062A\u0631\u0628\u0633",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 140,
          desc: "\u0642\u0637\u0639\u0629 \u0628\u0631\u0648\u0633\u062A + \u0642\u0637\u0639\u0629 \u0627\u0633\u062A\u0631\u0628\u0633",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-07",
          name: "\u0648\u062C\u0628\u0629 5 \u0642\u0637\u0639 \u0627\u0633\u062A\u0631\u0628\u0633",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 220,
          desc: "\u0623\u0631\u0632 + \u062A\u0648\u0645\u064A\u0629 + \u0628\u0637\u0627\u0637\u0633 + \u0643\u0648\u0644 \u0633\u0644\u0648 + 2 \u0639\u064A\u0634",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-08",
          name: "\u0648\u062C\u0628\u0629 5 \u0628\u0631\u0648\u0633\u062A + 5 \u0627\u0633\u062A\u0631\u0628\u0633",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 520,
          desc: "\u0628\u0637\u0627\u0637\u0633 + \u0623\u0631\u0632 + 4 \u0639\u064A\u0634 + \u0643\u0648\u0644 \u0633\u0644\u0648 + 2 \u062A\u0648\u0645\u064A\u0629 + \u0644\u062A\u0631 \u0645\u0634\u0631\u0648\u0628",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-09",
          name: "\u0648\u062C\u0628\u0629 9 \u0642\u0637\u0639 \u0628\u0631\u0648\u0633\u062A",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 590,
          desc: "\u0628\u0637\u0627\u0637\u0633 + \u0623\u0631\u0632 + 4 \u0639\u064A\u0634 + \u0643\u0648\u0644 \u0633\u0644\u0648 + 2 \u062A\u0648\u0645\u064A\u0629 + \u0644\u062A\u0631 \u0645\u0634\u0631\u0648\u0628",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-10",
          name: "\u0648\u062C\u0628\u0629 \u0639\u0627\u0626\u0644\u064A\u0629 \u0645\u064A\u0643\u0633",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 700,
          desc: "8 \u0628\u0631\u0648\u0633\u062A + 8 \u0627\u0633\u062A\u0631\u0628\u0633 + \u0628\u0637\u0627\u0637\u0633 \u0639\u0627\u0626\u0644\u064A + 8 \u0639\u064A\u0634 + 2 \u0643\u0648\u0644 \u0633\u0644\u0648 + 2 \u062A\u0648\u0645\u064A\u0629",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-11",
          name: "\u0648\u062C\u0628\u0629 12 \u0642\u0637\u0639\u0629 \u0628\u0631\u0648\u0633\u062A",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 785,
          desc: "\u0628\u0637\u0627\u0637\u0633 \u0639\u0627\u0626\u0644\u064A + 6 \u0639\u064A\u0634 + 2 \u0643\u0648\u0644 \u0633\u0644\u0648 + 2 \u062A\u0648\u0645\u064A\u0629 + \u0644\u062A\u0631 \u0645\u0634\u0631\u0648\u0628",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-12",
          name: "\u0648\u062C\u0628\u0629 18 \u0642\u0637\u0639\u0629 \u0628\u0631\u0648\u0633\u062A",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 1050,
          desc: "\u0628\u0637\u0627\u0637\u0633 \u0639\u0627\u0626\u0644\u064A + 8 \u0639\u064A\u0634 + 3 \u0643\u0648\u0644 \u0633\u0644\u0648 + 3 \u062A\u0648\u0645\u064A\u0629 + \u0644\u062A\u0631 \u0645\u0634\u0631\u0648\u0628",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-13",
          name: "\u0648\u062C\u0628\u0629 21 \u0642\u0637\u0639\u0629 \u0628\u0631\u0648\u0633\u062A",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 1175,
          desc: "\u0628\u0637\u0627\u0637\u0633 \u0639\u0627\u0626\u0644\u064A + 10 \u0639\u064A\u0634 + 2 \u0643\u0648\u0644 \u0633\u0644\u0648 + 2 \u062A\u0648\u0645\u064A\u0629 + \u0644\u062A\u0631 \u0645\u0634\u0631\u0648\u0628",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-14",
          name: "\u0648\u062C\u0628\u0629 \u0623\u0637\u0641\u0627\u0644 1",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 99,
          desc: "\u0642\u0637\u0639\u0629 \u0628\u0631\u0648\u0633\u062A + \u0628\u0637\u0627\u0637\u0633 + \u0639\u064A\u0634 + \u0639\u0635\u064A\u0631 + \u0644\u0639\u0628\u0629",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "broast-15",
          name: "\u0648\u062C\u0628\u0629 \u0623\u0637\u0641\u0627\u0644 2",
          category: "\u0628\u0631\u0648\u0633\u062A\u062F",
          price: 99,
          desc: "2 \u0642\u0637\u0639\u0629 \u0627\u0633\u062A\u0631\u0628\u0633 + \u0628\u0637\u0627\u0637\u0633 + \u0639\u064A\u0634 + \u0639\u0635\u064A\u0631 + \u0644\u0639\u0628\u0629",
          imgKey: "broast",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "burger-01",
          name: "\u0643\u0644\u0627\u0633\u064A\u0643 \u0628\u064A\u0641",
          category: "\u0628\u0631\u062C\u0631",
          price: 130,
          desc: "\u0628\u0631\u062C\u0631 160 \u062C\u0631\u0627\u0645 + \u0635\u0648\u0635 \u0627\u0644\u0639\u0642\u062F\u0629 + \u062E\u064A\u0627\u0631 \u0645\u062E\u0644\u0644 + \u0637\u0645\u0627\u0637\u0645 + \u0628\u0635\u0644 + \u062E\u0633 + \u062C\u0628\u0646\u0629 \u0634\u064A\u062F\u0631",
          imgKey: "burger",
          available: true,
          featured: false,
          sizes: [],
          extras: [{ label: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0634\u0631\u0648\u0628", price: 25 }]
        },
        {
          id: "burger-02",
          name: "\u062A\u0634\u0627\u0632\u064A \u0628\u064A\u0641",
          category: "\u0628\u0631\u062C\u0631",
          price: 130,
          desc: "\u0628\u0631\u062C\u0631 160 \u062C\u0631\u0627\u0645 + \u0628\u0627\u0631\u0628\u064A\u0643\u064A\u0648 + \u062E\u064A\u0627\u0631 \u0645\u062E\u0644\u0644 + \u062E\u0633 + \u0637\u0645\u0627\u0637\u0645 + \u0628\u0635\u0644 + \u0635\u0648\u0635 \u062C\u0628\u0646\u0629",
          imgKey: "burger",
          available: true,
          featured: false,
          sizes: [],
          extras: [{ label: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0634\u0631\u0648\u0628", price: 25 }]
        },
        {
          id: "burger-03",
          name: "\u0645\u0648\u062A\u0632\u0627 \u0644\u0627\u0641\u0627",
          category: "\u0628\u0631\u062C\u0631",
          price: 140,
          desc: "\u0628\u0631\u062C\u0631 160 \u062C\u0631\u0627\u0645 + \u0635\u0648\u0635 \u062C\u0628\u0646\u0629 + \u0628\u064A\u0641 \u0633\u062C\u0642 + \u062E\u064A\u0627\u0631 \u0645\u062E\u0644\u0644 + \u0637\u0645\u0627\u0637\u0645 + \u0628\u0635\u0644 \u0645\u0643\u0631\u0645\u0644 + \u062E\u0633",
          imgKey: "burger",
          available: true,
          featured: false,
          sizes: [],
          extras: [{ label: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0634\u0631\u0648\u0628", price: 25 }]
        },
        {
          id: "burger-04",
          name: "\u0628\u064A\u0641 \u0627\u0644\u0639\u0642\u062F\u0629",
          category: "\u0628\u0631\u062C\u0631",
          price: 170,
          desc: "\u0628\u0631\u062C\u0631 160 \u062C\u0631\u0627\u0645 + 2 \u0627\u0633\u062A\u0631\u0628\u0633 + \u0635\u0648\u0635 \u062C\u0628\u0646\u0629 + \u062C\u0628\u0646\u0629 \u0634\u064A\u062F\u0631 + \u0628\u064A\u0641 \u0633\u062C\u0642 + \u0628\u0635\u0644 + \u062E\u0633",
          imgKey: "burger",
          available: true,
          featured: false,
          sizes: [],
          extras: [{ label: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0634\u0631\u0648\u0628", price: 25 }]
        },
        {
          id: "burger-05",
          name: "\u0641\u0648\u0644\u0643\u0627\u0646\u0648",
          category: "\u0628\u0631\u062C\u0631",
          price: 150,
          desc: "\u0628\u0631\u062C\u0631 160 \u062C\u0631\u0627\u0645 + \u0628\u064A\u0641 \u0633\u062C\u0642 + \u0635\u0648\u0635 \u0627\u0644\u0639\u0642\u062F\u0629 + \u0633\u0645\u0648\u0643\u062F \u062A\u0631\u0643\u064A + \u0628\u064A\u0641 \u0628\u064A\u0643\u0648\u0646 + \u0628\u0635\u0644 \u0645\u0643\u0631\u0645\u0644 + \u0637\u0645\u0627\u0637\u0645 + \u062E\u064A\u0627\u0631 \u0645\u062E\u0644\u0644 + \u062E\u0633",
          imgKey: "burger",
          available: true,
          featured: false,
          sizes: [],
          extras: [{ label: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0634\u0631\u0648\u0628", price: 25 }]
        },
        {
          id: "burger-06",
          name: "\u0628\u064A\u0641 \u0628\u064A\u0643\u0648\u0646 \u0628\u0631\u062C\u0631",
          category: "\u0628\u0631\u062C\u0631",
          price: 150,
          desc: "\u0628\u0631\u062C\u0631 160 \u062C\u0631\u0627\u0645 + \u0628\u064A\u0641 \u0628\u064A\u0643\u0648\u0646 + \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627 \u0634\u064A\u062F\u0631 + \u0647\u0627\u0644\u0628\u064A\u0646\u0648 + \u0635\u0648\u0635 \u0627\u0644\u0639\u0642\u062F\u0629 + \u062E\u064A\u0627\u0631 \u0645\u062E\u0644\u0644 + \u0637\u0645\u0627\u0637\u0645 + \u0628\u0635\u0644",
          imgKey: "burger",
          available: true,
          featured: false,
          sizes: [],
          extras: [{ label: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0634\u0631\u0648\u0628", price: 25 }]
        },
        {
          id: "burger-01",
          name: "\u0643\u0627\u0648 \u0628\u0648\u064A \u0628\u0627\u0631\u0628\u064A\u0643\u064A\u0648",
          category: "\u0628\u0631\u062C\u0631",
          price: 95,
          desc: "\u0641\u0631\u0627\u062E \u0645\u0642\u0644\u064A\u0629 + \u0628\u0627\u0631\u0628\u064A\u0643\u064A\u0648 + \u062D\u0644\u0642\u0627\u062A \u0628\u0635\u0644 + \u062A\u0631\u0643\u064A + \u0635\u0648\u0635 \u062C\u0628\u0646\u0629",
          imgKey: "burger",
          available: true,
          featured: false,
          sizes: [{ label: "\u0633\u0646\u062C\u0644", extra: 0 }, { label: "\u062F\u0628\u0644", extra: 60 }],
          extras: []
        },
        {
          id: "burger-02",
          name: "\u0623\u0648\u0631\u064A\u062C\u0646\u0627\u0644 \u062A\u064A\u0633\u062A",
          category: "\u0628\u0631\u062C\u0631",
          price: 100,
          desc: "\u0641\u0631\u0627\u062E \u0645\u0642\u0644\u064A\u0629 + \u0635\u0648\u0635 \u062C\u0628\u0646\u0629 + \u0635\u0648\u0635 \u0647\u0627\u0646\u064A + \u0645\u0627\u0633\u062A\u0631\u062F",
          imgKey: "burger",
          available: true,
          featured: false,
          sizes: [{ label: "\u0633\u0646\u062C\u0644", extra: 0 }, { label: "\u062F\u0628\u0644", extra: 60 }],
          extras: []
        },
        {
          id: "burger-03",
          name: "\u0634\u0633\u062A\u0631\u0632 \u062D\u0627\u0631",
          category: "\u0628\u0631\u062C\u0631",
          price: 95,
          desc: "\u0641\u0631\u0627\u062E \u0645\u0642\u0644\u064A\u0629 + \u062F\u0648\u0631\u064A\u062A\u0648\u0633 + \u0641\u0644\u0641\u0644 \u0623\u0644\u0648\u0627\u0646 + \u0647\u0627\u0644\u0628\u064A\u0646\u0648 + \u0633\u0648\u064A\u062A \u0634\u064A\u0644\u064A",
          imgKey: "burger",
          available: true,
          featured: false,
          sizes: [{ label: "\u0633\u0646\u062C\u0644", extra: 0 }, { label: "\u062F\u0628\u0644", extra: 50 }],
          extras: []
        },
        {
          id: "burger-04",
          name: "\u062C\u0648\u0633\u064A \u0644\u0648\u0633\u064A",
          category: "\u0628\u0631\u062C\u0631",
          price: 100,
          desc: "\u0641\u0631\u0627\u062E \u0645\u0642\u0644\u064A\u0629 + \u0635\u0648\u0635 \u0631\u0627\u0646\u0634 + \u0633\u0645\u0648\u0643\u062F \u062A\u0631\u0643\u064A + \u0634\u0631\u064A\u062D\u0629 \u062C\u0628\u0646\u0629 \u0623\u0645\u0631\u064A\u0643\u064A",
          imgKey: "burger",
          available: true,
          featured: false,
          sizes: [{ label: "\u0633\u0646\u062C\u0644", extra: 0 }, { label: "\u062F\u0628\u0644", extra: 55 }],
          extras: []
        },
        {
          id: "burger-05",
          name: "\u0627\u0644\u0639\u0642\u062F\u0629 \u0641\u0627\u064A\u0631",
          category: "\u0628\u0631\u062C\u0631",
          price: 115,
          desc: "\u0641\u0631\u0627\u062E \u0645\u0642\u0644\u064A\u0629 + \u0647\u0627\u0644\u0628\u064A\u0646\u0648 \u0633\u062A\u064A\u0643 + \u0641\u0644\u0641\u0644 \u0647\u0627\u0644\u0628\u064A\u0646\u0648 + \u0633\u0645\u0648\u0643\u062F \u0628\u064A\u0641 + \u0641\u0627\u064A\u0631 \u0635\u0648\u0635 + \u0643\u0648\u0644 \u0633\u0644\u0648",
          imgKey: "burger",
          available: true,
          featured: false,
          sizes: [{ label: "\u0633\u0646\u062C\u0644", extra: 0 }, { label: "\u062F\u0628\u0644", extra: 60 }],
          extras: []
        },
        {
          id: "burger-06",
          name: "\u062A\u064A\u0633\u064A \u062A\u0627\u0648\u0646",
          category: "\u0628\u0631\u062C\u0631",
          price: 100,
          desc: "\u0641\u0631\u0627\u062E \u0645\u0642\u0644\u064A\u0629 + \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627 \u0633\u062A\u064A\u0643 + \u0635\u0648\u0635 \u0631\u0627\u0646\u0634 + \u062C\u0628\u0646\u0629 \u0623\u0645\u0631\u064A\u0643\u064A",
          imgKey: "burger",
          available: true,
          featured: false,
          sizes: [{ label: "\u0633\u0646\u062C\u0644", extra: 0 }, { label: "\u062F\u0628\u0644", extra: 60 }],
          extras: []
        },
        {
          id: "sandwich-01",
          name: "\u0643\u0631\u0627\u0646\u0634\u064A \u0631\u0627\u0634",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 80,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-02",
          name: "\u0645\u0634\u0648\u064A \u0635\u062F\u0648\u0631",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 75,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-03",
          name: "\u0634\u064A\u0634 \u0637\u0627\u0648\u0648\u0642",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 80,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-04",
          name: "\u0643\u0648\u0631\u062F\u0646 \u0628\u0644\u0648 \u062A\u0634\u064A\u0632",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 75,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-05",
          name: "\u0643\u0641\u062A\u0629 \u0645\u0634\u0648\u064A\u0629",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 70,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-06",
          name: "\u062A\u0634\u064A\u0632 \u0628\u0637\u0627\u0637\u0633",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 50,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-07",
          name: "\u0628\u0637\u0627\u0637\u0633 \u0633\u0648\u0631\u064A",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 45,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-08",
          name: "\u062D\u0648\u0627\u0648\u0634\u064A \u062A\u0634\u064A\u0632 \u0644\u062D\u0645",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 110,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-09",
          name: "\u062D\u0648\u0627\u0648\u0634\u064A \u0633\u0627\u062F\u0629",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 90,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-10",
          name: "\u062A\u0634\u064A\u0643\u0646 \u0631\u0627\u0628",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 99,
          desc: "\u0639\u064A\u0634 \u062A\u0648\u0631\u062A\u064A\u0644\u0627 + \u0641\u0631\u0627\u062E \u0645\u0642\u0644\u064A\u0629 + \u062A\u0634\u064A\u0632 + \u062E\u0633 + \u062C\u0628\u0646 + \u062E\u064A\u0627\u0631 + \u0637\u0645\u0627\u0637\u0645 + \u062C\u0628\u0646\u0629 \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-11",
          name: "\u0643\u0631\u064A\u0628 \u0643\u0631\u0627\u0646\u0634\u064A \u0631\u0627\u0634",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 130,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-12",
          name: "\u0643\u0631\u064A\u0628 \u0645\u0634\u0643\u0644 \u0641\u0631\u0627\u062E",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 150,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-13",
          name: "\u0643\u0631\u064A\u0628 \u0645\u0634\u0648\u064A \u0635\u062F\u0648\u0631",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 155,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-14",
          name: "\u0643\u0631\u064A\u0628 \u0631\u0627\u0646\u0686\u0631",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 125,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-15",
          name: "\u0643\u0631\u064A\u0628 \u0634\u064A\u0634 \u0637\u0627\u0648\u0648\u0642",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 145,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-16",
          name: "\u0643\u0631\u064A\u0628 \u0645\u0627\u0647\u064A\u062A\u0627",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 130,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-17",
          name: "\u0643\u0631\u064A\u0628 \u0643\u0648\u0631\u062F\u0646 \u0628\u0644\u0648",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 125,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-18",
          name: "\u0643\u0631\u064A\u0628 \u062A\u0634\u064A\u0632 \u0628\u0637\u0627\u0637\u0633",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 75,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-19",
          name: "\u0643\u0631\u064A\u0628 \u062A\u0634\u064A\u0632 \u0628\u0631\u062C\u0631",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 125,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-20",
          name: "\u0643\u0631\u064A\u0628 \u0645\u064A\u0643\u0633 \u0644\u062D\u0648\u0645",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 150,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-21",
          name: "\u0643\u0631\u064A\u0628 \u0628\u0631\u062C\u0631 \u0643\u064A\u0631\u064A",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 150,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-22",
          name: "\u0643\u0631\u064A\u0628 \u062C\u0645\u0628\u0631\u064A \u0641\u0631\u0627\u064A\u062F",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 160,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-23",
          name: "\u0643\u0631\u064A\u0628 \u0643\u0641\u062A\u0629",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 110,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sandwich-24",
          name: "\u0643\u0631\u064A\u0628 \u0628\u0627\u0646\u064A\u0647",
          category: "\u0633\u0646\u062F\u0648\u062A\u0634\u0627\u062A \u0648\u0643\u0631\u064A\u0628",
          price: 85,
          desc: "",
          imgKey: "sandwich",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pizza-01",
          name: "\u0645\u0627\u0631\u062C\u0631\u064A\u062A\u0627",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 120,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 40 }, { label: "\u0643\u0628\u064A\u0631", extra: 70 }],
          extras: []
        },
        {
          id: "pizza-02",
          name: "\u0639\u0634\u0627\u0642 \u0627\u0644\u062C\u0628\u0646",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 120,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 70 }],
          extras: []
        },
        {
          id: "pizza-03",
          name: "\u0627\u0644\u0639\u0642\u062F\u0629 \u0645\u064A\u0643\u0633",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 170,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 110 }],
          extras: []
        },
        {
          id: "pizza-04",
          name: "\u062A\u0634\u064A\u0643\u0646 \u0631\u0627\u0646\u0634",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 170,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 110 }],
          extras: []
        },
        {
          id: "pizza-05",
          name: "\u062A\u0634\u064A\u0643\u0646 \u062A\u0643\u0633\u0627\u0633",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 170,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 110 }],
          extras: []
        },
        {
          id: "pizza-06",
          name: "\u062A\u0634\u064A\u0643\u0646 \u0628\u0627\u0631\u0628\u064A\u0643\u064A\u0648",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 170,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 110 }],
          extras: []
        },
        {
          id: "pizza-07",
          name: "\u062A\u0634\u064A\u0643\u0646 \u0623\u0644\u0627\u0646\u062F",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 170,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 110 }],
          extras: []
        },
        {
          id: "pizza-08",
          name: "\u0634\u0627\u0648\u0631\u0645\u0627 \u0644\u062D\u0645 \u0645\u0641\u0631\u0648\u0645",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 160,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 60 }, { label: "\u0643\u0628\u064A\u0631", extra: 120 }],
          extras: []
        },
        {
          id: "pizza-09",
          name: "\u0634\u0627\u0648\u0631\u0645\u0627 \u0641\u0631\u0627\u062E",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 160,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 60 }, { label: "\u0643\u0628\u064A\u0631", extra: 120 }],
          extras: []
        },
        {
          id: "pizza-10",
          name: "\u0645\u0634\u0643\u0644 \u0644\u062D\u0648\u0645 \u0648\u0641\u0631\u0627\u062E",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 170,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 110 }],
          extras: []
        },
        {
          id: "pizza-11",
          name: "\u0628\u064A\u062A\u0632\u0627 \u0643\u0631\u0627\u0646\u0634\u064A",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 160,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 110 }],
          extras: []
        },
        {
          id: "pizza-12",
          name: "\u0628\u064A\u0628\u0631\u0648\u0646\u064A",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 160,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 110 }],
          extras: []
        },
        {
          id: "pizza-13",
          name: "\u0647\u0648\u062A \u062F\u0648\u062C",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 160,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 110 }],
          extras: []
        },
        {
          id: "pizza-14",
          name: "\u0628\u064A\u062A\u0632\u0627 \u0634\u064A\u0634 \u0637\u0627\u0648\u0648\u0642",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 170,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 110 }],
          extras: []
        },
        {
          id: "pizza-15",
          name: "\u0641\u0648\u0631 \u0633\u064A\u0632\u0648\u0646",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 180,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 120 }],
          extras: []
        },
        {
          id: "pizza-16",
          name: "\u0641\u0627\u0647\u064A\u062A\u0627 \u0644\u062D\u0645",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 170,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 110 }],
          extras: []
        },
        {
          id: "pizza-17",
          name: "\u0641\u0627\u0647\u064A\u062A\u0627 \u0641\u0631\u0627\u062E",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 170,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 110 }],
          extras: []
        },
        {
          id: "pizza-18",
          name: "\u0633\u064A \u0641\u0648\u062F \u0631\u0627\u0646\u0634",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 280,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 70 }, { label: "\u0643\u0628\u064A\u0631", extra: 140 }],
          extras: []
        },
        {
          id: "pizza-19",
          name: "\u0643\u0627\u0644\u062A\u0631\u06CC\u0627 \u0627\u0644\u0641\u0631\u0627\u062E",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 150,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pizza-20",
          name: "\u0643\u0627\u0644\u062A\u0631\u06CC\u0627 \u0627\u0644\u0644\u062D\u0648\u0645",
          category: "\u0628\u064A\u062A\u0632\u0627",
          price: 145,
          desc: "",
          imgKey: "pizza",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "feteer-01",
          name: "\u0628\u0633\u0637\u0631\u0645\u0629 \u0643\u064A\u0631\u064A",
          category: "\u0641\u0637\u0627\u0626\u0631",
          price: 180,
          desc: "",
          imgKey: "feteer",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 70 }, { label: "\u0643\u0628\u064A\u0631", extra: 120 }],
          extras: []
        },
        {
          id: "feteer-02",
          name: "\u0633\u062C\u0642 \u0643\u064A\u0631\u064A",
          category: "\u0641\u0637\u0627\u0626\u0631",
          price: 180,
          desc: "",
          imgKey: "feteer",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 100 }],
          extras: []
        },
        {
          id: "feteer-03",
          name: "\u0644\u062D\u0645 \u0643\u064A\u0631\u064A",
          category: "\u0641\u0637\u0627\u0626\u0631",
          price: 180,
          desc: "",
          imgKey: "feteer",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 100 }],
          extras: []
        },
        {
          id: "feteer-04",
          name: "\u0634\u0627\u0648\u0631\u0645\u0627 \u0641\u0631\u0627\u062E",
          category: "\u0641\u0637\u0627\u0626\u0631",
          price: 200,
          desc: "",
          imgKey: "feteer",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 100 }],
          extras: []
        },
        {
          id: "feteer-05",
          name: "\u0645\u0634\u0643\u0644 \u0644\u062D\u0648\u0645 \u0643\u064A\u0631\u064A",
          category: "\u0641\u0637\u0627\u0626\u0631",
          price: 200,
          desc: "",
          imgKey: "feteer",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 100 }],
          extras: []
        },
        {
          id: "feteer-06",
          name: "\u0645\u0634\u0643\u0644 \u0641\u0631\u0627\u062E",
          category: "\u0641\u0637\u0627\u0626\u0631",
          price: 200,
          desc: "",
          imgKey: "feteer",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 100 }],
          extras: []
        },
        {
          id: "feteer-07",
          name: "\u062A\u0634\u064A\u0643\u0646 \u0631\u0627\u0646\u0634",
          category: "\u0641\u0637\u0627\u0626\u0631",
          price: 200,
          desc: "",
          imgKey: "feteer",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 50 }, { label: "\u0643\u0628\u064A\u0631", extra: 100 }],
          extras: []
        },
        {
          id: "feteer-08",
          name: "\u0645\u0634\u0643\u0644 \u062C\u0628\u0646",
          category: "\u0641\u0637\u0627\u0626\u0631",
          price: 160,
          desc: "",
          imgKey: "feteer",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 30 }, { label: "\u0643\u0628\u064A\u0631", extra: 70 }],
          extras: []
        },
        {
          id: "feteer-09",
          name: "\u0631\u0648\u0645\u064A",
          category: "\u0641\u0637\u0627\u0626\u0631",
          price: 160,
          desc: "",
          imgKey: "feteer",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 30 }, { label: "\u0643\u0628\u064A\u0631", extra: 70 }],
          extras: []
        },
        {
          id: "feteer-10",
          name: "\u0641\u0637\u064A\u0631\u0629 \u0634\u064A\u0634 \u0637\u0627\u0648\u0648\u0642",
          category: "\u0641\u0637\u0627\u0626\u0631",
          price: 200,
          desc: "",
          imgKey: "feteer",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 40 }, { label: "\u0643\u0628\u064A\u0631", extra: 100 }],
          extras: []
        },
        {
          id: "feteer-11",
          name: "\u0633\u064A \u0641\u0648\u062F \u0631\u0627\u0646\u0634",
          category: "\u0641\u0637\u0627\u0626\u0631",
          price: 250,
          desc: "",
          imgKey: "feteer",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 70 }, { label: "\u0643\u0628\u064A\u0631", extra: 150 }],
          extras: []
        },
        {
          id: "feteer-12",
          name: "\u062A\u0648\u0646\u0629 (\u062D\u0644\u0642\u0627\u062A \u0628\u0635\u0644)",
          category: "\u0641\u0637\u0627\u0626\u0631",
          price: 200,
          desc: "",
          imgKey: "feteer",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 40 }, { label: "\u0643\u0628\u064A\u0631", extra: 80 }],
          extras: []
        },
        {
          id: "pasta-01",
          name: "\u0637\u0627\u0633\u0629 \u0623\u0644\u0641\u0631\u064A\u062F\u0648 \u0628\u0627\u0633\u062A\u0627",
          category: "\u0645\u0643\u0631\u0648\u0646\u0629 \u0648\u0628\u0637\u0627\u0637\u0633",
          price: 190,
          desc: "\u0648\u0627\u064A\u062A \u0635\u0648\u0635 + \u0634\u0631\u0627\u0626\u062D \u0641\u0631\u0627\u062E \u0645\u0634\u0648\u064A\u0629 + \u0645\u0634\u0631\u0648\u0645 + \u0645\u0643\u0631\u0648\u0646\u0629 \u0628\u064A\u0646\u064A + \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627",
          imgKey: "pasta",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pasta-02",
          name: "\u0637\u0627\u0633\u0629 \u0632\u0646\u062C\u0631 \u0628\u0627\u0633\u062A\u0627",
          category: "\u0645\u0643\u0631\u0648\u0646\u0629 \u0648\u0628\u0637\u0627\u0637\u0633",
          price: 180,
          desc: "\u0648\u0627\u064A\u062A \u0635\u0648\u0635 + \u0642\u0637\u0639 \u0641\u0631\u0627\u062E \u0645\u0642\u0631\u0645\u0634\u0629 + \u0645\u0643\u0631\u0648\u0646\u0629 \u0628\u064A\u0646\u064A + \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627",
          imgKey: "pasta",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pasta-03",
          name: "\u0637\u0627\u0633\u0629 \u0627\u0644\u0639\u0642\u062F\u0629 \u0641\u0631\u0627\u064A\u0632",
          category: "\u0645\u0643\u0631\u0648\u0646\u0629 \u0648\u0628\u0637\u0627\u0637\u0633",
          price: 140,
          desc: "\u0635\u0648\u0627\u0628\u0639 \u0628\u0637\u0627\u0637\u0633 + \u0642\u0637\u0639 \u0641\u0631\u0627\u062E \u0645\u0642\u0631\u0645\u0634\u0629 + \u0633\u0648\u0633\u064A\u0633 + \u0628\u064A\u0643\u0648\u0646 + \u0645\u0643\u0631\u0648\u0646\u0629 \u0628\u064A\u0646\u064A + \u0630\u0631\u0629 + \u0635\u0648\u0635 \u0627\u0644\u062C\u0628\u0646\u0629 \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A + \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627",
          imgKey: "pasta",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pasta-04",
          name: "\u0631\u064A\u0632\u0648 \u0627\u0633\u062A\u0631\u0628\u0633",
          category: "\u0645\u0643\u0631\u0648\u0646\u0629 \u0648\u0628\u0637\u0627\u0637\u0633",
          price: 80,
          desc: "",
          imgKey: "pasta",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pasta-05",
          name: "\u0631\u064A\u0632\u0648 \u0643\u0644\u0627\u0633\u064A\u0643",
          category: "\u0645\u0643\u0631\u0648\u0646\u0629 \u0648\u0628\u0637\u0627\u0637\u0633",
          price: 30,
          desc: "",
          imgKey: "pasta",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pasta-06",
          name: "\u0631\u064A\u0632\u0648 \u0634\u064A\u0634 \u0637\u0627\u0648\u0648\u0642",
          category: "\u0645\u0643\u0631\u0648\u0646\u0629 \u0648\u0628\u0637\u0627\u0637\u0633",
          price: 99,
          desc: "",
          imgKey: "pasta",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pasta-07",
          name: "\u0641\u0631\u064A\u0646\u0634 \u0641\u0631\u0627\u064A\u0632",
          category: "\u0645\u0643\u0631\u0648\u0646\u0629 \u0648\u0628\u0637\u0627\u0637\u0633",
          price: 30,
          desc: "",
          imgKey: "pasta",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pasta-08",
          name: "\u0628\u0637\u0627\u0637\u0633 \u0643\u0627\u062A\u0634\u0628 \u0645\u0627\u064A\u0648\u0646\u064A\u0632",
          category: "\u0645\u0643\u0631\u0648\u0646\u0629 \u0648\u0628\u0637\u0627\u0637\u0633",
          price: 45,
          desc: "",
          imgKey: "pasta",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pasta-09",
          name: "\u062A\u0634\u064A\u0632 \u0641\u0631\u0627\u064A\u0632",
          category: "\u0645\u0643\u0631\u0648\u0646\u0629 \u0648\u0628\u0637\u0627\u0637\u0633",
          price: 55,
          desc: "",
          imgKey: "pasta",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pasta-10",
          name: "\u062A\u0634\u064A\u0643\u0646 \u062A\u0634\u064A\u0632 \u0641\u0631\u0627\u064A\u0632",
          category: "\u0645\u0643\u0631\u0648\u0646\u0629 \u0648\u0628\u0637\u0627\u0637\u0633",
          price: 95,
          desc: "",
          imgKey: "pasta",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pasta-11",
          name: "\u0628\u0637\u0627\u0637\u0633 \u0647\u0648\u062A \u062F\u0648\u062C",
          category: "\u0645\u0643\u0631\u0648\u0646\u0629 \u0648\u0628\u0637\u0627\u0637\u0633",
          price: 60,
          desc: "\u0635\u0648\u0635 \u062C\u0628\u0646\u0629",
          imgKey: "pasta",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pasta-12",
          name: "\u0628\u0637\u0627\u0637\u0633 \u0628\u0627\u0644\u0644\u062D\u0645\u0629",
          category: "\u0645\u0643\u0631\u0648\u0646\u0629 \u0648\u0628\u0637\u0627\u0637\u0633",
          price: 85,
          desc: "\u0644\u062D\u0645\u0629 \u0645\u0641\u0631\u0648\u0645\u0629 + \u0635\u0648\u0635 \u062C\u0628\u0646\u0629",
          imgKey: "pasta",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "pasta-13",
          name: "\u062A\u0643\u0633\u0627\u0633 \u0641\u0631\u0627\u064A\u0632",
          category: "\u0645\u0643\u0631\u0648\u0646\u0629 \u0648\u0628\u0637\u0627\u0637\u0633",
          price: 60,
          desc: "\u0633\u0644\u0627\u0645\u064A + \u0644\u062D\u0645 + \u0635\u0648\u0635 \u062C\u0628\u0646\u0629",
          imgKey: "pasta",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "drinks-01",
          name: "\u0643\u0627\u0646\u0632 \u0635\u0648\u062F\u0627",
          category: "\u0645\u0634\u0631\u0648\u0628\u0627\u062A",
          price: 25,
          desc: "",
          imgKey: "drinks",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "drinks-02",
          name: "1 \u0644\u062A\u0631 \u0635\u0648\u062F\u0627",
          category: "\u0645\u0634\u0631\u0648\u0628\u0627\u062A",
          price: 45,
          desc: "",
          imgKey: "drinks",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "extras-01",
          name: "\u0639\u064A\u0634",
          category: "\u0625\u0636\u0627\u0641\u0627\u062A",
          price: 5,
          desc: "",
          imgKey: "extras",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "extras-02",
          name: "\u0647\u0627\u0644\u0628\u064A\u0646\u0648",
          category: "\u0625\u0636\u0627\u0641\u0627\u062A",
          price: 15,
          desc: "",
          imgKey: "extras",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "extras-03",
          name: "\u0645\u062E\u0644\u0644",
          category: "\u0625\u0636\u0627\u0641\u0627\u062A",
          price: 10,
          desc: "",
          imgKey: "extras",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "extras-04",
          name: "\u0633\u0644\u0627\u0645\u064A \u0628\u064A\u0641",
          category: "\u0625\u0636\u0627\u0641\u0627\u062A",
          price: 20,
          desc: "",
          imgKey: "extras",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "extras-05",
          name: "\u0628\u064A\u0641 \u0628\u064A\u0643\u0648\u0646",
          category: "\u0625\u0636\u0627\u0641\u0627\u062A",
          price: 20,
          desc: "",
          imgKey: "extras",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "extras-06",
          name: "\u0633\u0645\u0648\u0643\u062F \u062A\u0631\u0643\u064A",
          category: "\u0625\u0636\u0627\u0641\u0627\u062A",
          price: 20,
          desc: "",
          imgKey: "extras",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "extras-07",
          name: "\u0639\u0644\u0628\u0629 \u062A\u0648\u0645\u064A\u0629",
          category: "\u0625\u0636\u0627\u0641\u0627\u062A",
          price: 20,
          desc: "",
          imgKey: "extras",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "extras-08",
          name: "\u0643\u0648\u0644 \u0633\u0644\u0648",
          category: "\u0625\u0636\u0627\u0641\u0627\u062A",
          price: 30,
          desc: "",
          imgKey: "extras",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "extras-09",
          name: "\u0642\u0637\u0639\u0629 \u0627\u0633\u062A\u0631\u0628\u0633",
          category: "\u0625\u0636\u0627\u0641\u0627\u062A",
          price: 45,
          desc: "",
          imgKey: "extras",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "extras-10",
          name: "5 \u0642\u0637\u0639 \u062D\u0644\u0642\u0627\u062A \u0628\u0635\u0644",
          category: "\u0625\u0636\u0627\u0641\u0627\u062A",
          price: 40,
          desc: "",
          imgKey: "extras",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "extras-11",
          name: "3 \u0642\u0637\u0639 \u0645\u0648\u062A\u0632\u0627\u0631\u064A\u0644\u0627 \u0633\u062A\u064A\u0643",
          category: "\u0625\u0636\u0627\u0641\u0627\u062A",
          price: 45,
          desc: "",
          imgKey: "extras",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "extras-12",
          name: "\u0642\u0637\u0639\u0629 \u0628\u0631\u0648\u0633\u062A",
          category: "\u0625\u0636\u0627\u0641\u0627\u062A",
          price: 60,
          desc: "",
          imgKey: "extras",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "extras-13",
          name: "\u0644\u0641\u0648\u0631\u0629 \u062C\u0628\u0646",
          category: "\u0625\u0636\u0627\u0641\u0627\u062A",
          price: 100,
          desc: "",
          imgKey: "extras",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sweets-01",
          name: "\u0648\u0627\u0641\u0644 \u0646\u0648\u062A\u064A\u0644\u0627",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 45,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [{ label: "\u0646\u0635", extra: 0 }, { label: "\u0643\u0627\u0645\u0644", extra: 35 }],
          extras: []
        },
        {
          id: "sweets-02",
          name: "\u0648\u0627\u0641\u0644 \u0623\u0648\u0631\u064A\u0648",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 55,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [{ label: "\u0646\u0635", extra: 0 }, { label: "\u0643\u0627\u0645\u0644", extra: 30 }],
          extras: []
        },
        {
          id: "sweets-03",
          name: "\u0648\u0627\u0641\u0644 \u0643\u064A\u0646\u062F\u0631",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 55,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [{ label: "\u0646\u0635", extra: 0 }, { label: "\u0643\u0627\u0645\u0644", extra: 30 }],
          extras: []
        },
        {
          id: "sweets-04",
          name: "\u0648\u0627\u0641\u0644 \u0644\u0648\u062A\u0633",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 55,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [{ label: "\u0646\u0635", extra: 0 }, { label: "\u0643\u0627\u0645\u0644", extra: 30 }],
          extras: []
        },
        {
          id: "sweets-05",
          name: "\u0648\u0627\u0641\u0644 \u0628\u064A\u0633\u062A\u0627\u0634\u064A\u0648",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 75,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [{ label: "\u0646\u0635", extra: 0 }, { label: "\u0643\u0627\u0645\u0644", extra: 40 }],
          extras: []
        },
        {
          id: "sweets-06",
          name: "\u0648\u0627\u0641\u0644 \u0641\u0648\u0631 \u0633\u064A\u0632\u0648\u0646",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 130,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [{ label: "\u0643\u0627\u0645\u0644", extra: 0 }],
          extras: []
        },
        {
          id: "sweets-07",
          name: "\u0641\u0637\u064A\u0631 \u0645\u0647\u0644\u0628\u064A\u0629 \u0645\u0643\u0633\u0631\u0627\u062A",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 180,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [{ label: "\u0635\u063A\u064A\u0631", extra: 0 }, { label: "\u0648\u0633\u0637", extra: 70 }, { label: "\u0643\u0628\u064A\u0631", extra: 120 }],
          extras: []
        },
        {
          id: "sweets-08",
          name: "\u0641\u0637\u064A\u0631 \u0646\u0648\u062A\u064A\u0644\u0627",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 200,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sweets-09",
          name: "\u0641\u0637\u064A\u0631 \u0642\u0637\u064A\u0631\u0629 \u062F\u064A (\u0628\u064A\u0633\u062A\u0627\u0634\u064A\u0648)",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 200,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sweets-10",
          name: "\u0641\u0637\u064A\u0631 \u0645\u0634\u0644\u062A\u062A \u0633\u0645\u0646\u0629 \u0628\u0644\u062F\u064A",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 150,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sweets-11",
          name: "\u0645\u0648\u0644\u062A\u0646 \u0643\u064A\u0643",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 95,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sweets-12",
          name: "\u062A\u0634\u064A\u0632 \u0643\u064A\u0643",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 75,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sweets-13",
          name: "\u0637\u0627\u062C\u0646 \u0646\u0648\u062A\u064A\u0644\u0627",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 75,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sweets-14",
          name: "\u0645\u064A\u0646\u064A \u0645\u0648\u0633",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 60,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sweets-15",
          name: "\u0622\u064A\u0633 \u0643\u0631\u064A\u0645 \u0641\u0627\u0646\u064A\u0644\u064A\u0627",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 20,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        },
        {
          id: "sweets-16",
          name: "\u0622\u064A\u0633 \u0643\u0631\u064A\u0645 \u0634\u064A\u0643\u0648\u0644\u0627\u062A\u0629",
          category: "\u062D\u0644\u0648\u064A\u0627\u062A",
          price: 25,
          desc: "",
          imgKey: "sweets",
          available: true,
          featured: false,
          sizes: [],
          extras: []
        }
      ]
    };
    let state = loadState();
    let cart = [];
    let activeCategory = "\u0627\u0644\u0643\u0644";
    let searchQuery = "";
    let orderType = "delivery";
    let appliedCoupon = null;
    let isAdminMode = false;
    let activeAdminTab = "settings";
    let currentModalItem = null;
    let modalSizeIdx = 0;
    let modalExtrasSelected = /* @__PURE__ */ new Set();
    let modalQty = 1;
    let pendingConfirmAction = null;
    function clone(obj) {
      return JSON.parse(JSON.stringify(obj));
    }
    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.settings && Array.isArray(parsed.items)) {
            return parsed;
          }
        }
      } catch (e) {
      }
      return clone(DEFAULT_STATE);
    }
    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
      }
    }
    function formatPrice(val) {
      const n = Number(val) || 0;
      const clean = Number.isInteger(n) ? n.toString() : n.toFixed(2);
      return `${clean} ${state.settings.currency}`;
    }
    function getImageSrc(imgKey) {
      return IMAGES[imgKey] || IMAGES.hero;
    }
    function showToast(msg) {
      const el = document.getElementById("toast");
      el.textContent = msg;
      el.classList.remove("hidden");
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
    }
    function shadeColor(hex, percent) {
      try {
        let num = parseInt(hex.replace("#", ""), 16);
        let r = Math.min(255, Math.max(0, (num >> 16) + percent));
        let g = Math.min(255, Math.max(0, (num >> 8 & 255) + percent));
        let b = Math.min(255, Math.max(0, (num & 255) + percent));
        return "#" + (1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1);
      } catch (e) {
        return hex;
      }
    }
    function hexToSoft(hex) {
      try {
        let num = parseInt(hex.replace("#", ""), 16);
        let r = num >> 16 & 255;
        let g = num >> 8 & 255;
        let b = num & 255;
        return `rgba(${r}, ${g}, ${b}, 0.11)`;
      } catch (e) {
        return "#FDF2EE";
      }
    }
    function applyTheme() {
      const color = state.settings.color || "#C84B31";
      document.documentElement.style.setProperty("--brand", color);
      document.documentElement.style.setProperty("--brand-dark", shadeColor(color, -22));
      document.documentElement.style.setProperty("--brand-soft", hexToSoft(color));
    }
    function renderHeaderAndHero() {
      const s = state.settings;
      applyTheme();
      document.title = `${s.name} | \u0645\u0646\u064A\u0648 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0648\u0637\u0644\u0628 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628`;
      document.getElementById("navLogo").textContent = (s.name || "\u0645").trim().charAt(0);
      document.getElementById("navStoreName").textContent = s.name;
      document.getElementById("navTagline").textContent = s.tagline;
      document.getElementById("heroStoreName").textContent = s.name;
      document.getElementById("heroTagline").textContent = s.tagline;
      document.getElementById("heroDeliveryTime").textContent = s.deliveryTime;
      document.getElementById("heroDeliveryFee").textContent = s.deliveryFee > 0 ? formatPrice(s.deliveryFee) : "\u0645\u062C\u0627\u0646\u064A";
      document.getElementById("heroMinOrder").textContent = formatPrice(s.minOrder);
      document.getElementById("heroHours").textContent = s.hours;
      document.getElementById("footerCopy").textContent = `\xA9 2026 ${s.name} \u2014 \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629`;
      const navBadge = document.getElementById("navStatusBadge");
      const heroBadge = document.getElementById("heroStatusBadge");
      if (s.isOpen) {
        navBadge.className = "hidden sm:inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200";
        navBadge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> \u0645\u0641\u062A\u0648\u062D \u0627\u0644\u0622\u0646`;
        heroBadge.className = "inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/90 text-white";
        heroBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-white"></span> \u0645\u0641\u062A\u0648\u062D \u0648\u064A\u0633\u062A\u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A`;
      } else {
        navBadge.className = "hidden sm:inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200";
        navBadge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-red-500"></span> \u0645\u063A\u0644\u0642 \u062D\u0627\u0644\u064A\u0627\u064B`;
        heroBadge.className = "inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-red-600/90 text-white";
        heroBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-white"></span> \u0645\u063A\u0644\u0642 \u062D\u0627\u0644\u064A\u0627\u064B`;
      }
      const promoBadge = document.getElementById("heroPromoBadge");
      if (s.couponCode && Number(s.couponPercent) > 0) {
        promoBadge.classList.remove("hidden");
        promoBadge.textContent = `\u062E\u0635\u0645 ${s.couponPercent}% \u0628\u0643\u0648\u062F: ${s.couponCode.toUpperCase()}`;
      } else {
        promoBadge.classList.add("hidden");
      }
    }
    function getCategories() {
      const cats = /* @__PURE__ */ new Set();
      state.items.forEach((item) => {
        if (item.category) cats.add(item.category.trim());
      });
      return ["\u0627\u0644\u0643\u0644", ...Array.from(cats)];
    }
    function renderCategories() {
      const cats = getCategories();
      if (!cats.includes(activeCategory)) activeCategory = "\u0627\u0644\u0643\u0644";
      const container = document.getElementById("categoryTabs");
      container.innerHTML = cats.map((cat) => {
        const count = cat === "\u0627\u0644\u0643\u0644" ? state.items.length : state.items.filter((i) => i.category === cat).length;
        const active = cat === activeCategory;
        return `
          <button type="button" data-cat="${escapeHtml(cat)}"
            class="cat-pill inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition border ${active ? "brand-bg text-white border-transparent shadow-sm" : "bg-white text-[#1F1D1A] border-[#EAE3D9] hover:border-[#C84B31]/40"}">
            <span>${escapeHtml(cat)}</span>
            <span class="text-[11px] px-1.5 py-0.2 rounded-full ${active ? "bg-white/25 text-white" : "bg-[#FAF7F2] text-[#6B655E]"}">${count}</span>
          </button>
        `;
      }).join("");
      container.querySelectorAll(".cat-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.getAttribute("data-cat");
          renderCategories();
          renderMenuGrid();
        });
      });
      const dl = document.getElementById("categorySuggestions");
      dl.innerHTML = cats.filter((c) => c !== "\u0627\u0644\u0643\u0644").map((c) => `<option value="${escapeHtml(c)}"></option>`).join("");
    }
    function escapeHtml(str) {
      return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    function renderMenuGrid() {
      const q = searchQuery.trim().toLowerCase();
      const filtered = state.items.filter((item) => {
        const matchCat = activeCategory === "\u0627\u0644\u0643\u0644" || item.category === activeCategory;
        const matchQ = !q || item.name.toLowerCase().includes(q) || (item.desc || "").toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
        return matchCat && matchQ;
      });
      document.getElementById("currentCategoryTitle").textContent = activeCategory === "\u0627\u0644\u0643\u0644" ? "\u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0635\u0646\u0627\u0641" : activeCategory;
      document.getElementById("itemCountLabel").textContent = `${filtered.length} \u0635\u0646\u0641`;
      const grid = document.getElementById("menuGrid");
      const empty = document.getElementById("emptyMenuState");
      if (filtered.length === 0) {
        grid.innerHTML = "";
        empty.classList.remove("hidden");
        return;
      }
      empty.classList.add("hidden");
      grid.innerHTML = filtered.map((item) => `
        <article class="group bg-white rounded-3xl border border-[#EAE3D9] overflow-hidden shadow-sm hover:shadow-md transition flex flex-col ${!item.available ? "opacity-65" : ""}">
          <div class="relative aspect-[4/3] bg-[#F1ECE4] overflow-hidden cursor-pointer open-item-btn" data-id="${escapeHtml(item.id)}">
            <img src="${getImageSrc(item.imgKey)}" alt="${escapeHtml(item.name)}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
            ${item.featured ? `<span class="absolute top-3 right-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-400 text-[#1F1D1A] shadow-sm">\u0627\u0644\u0623\u0643\u062B\u0631 \u0645\u0628\u064A\u0639\u0627\u064B</span>` : ""}
            ${!item.available ? `<div class="absolute inset-0 bg-black/45 flex items-center justify-center"><span class="bg-white text-[#1F1D1A] text-xs font-extrabold px-3 py-1 rounded-full">\u0646\u0641\u062F\u062A \u0627\u0644\u0643\u0645\u064A\u0629</span></div>` : ""}
          </div>
          <div class="p-4 flex-1 flex flex-col">
            <div class="flex items-start justify-between gap-2">
              <h4 class="font-extrabold text-base leading-snug cursor-pointer open-item-btn hover:underline" data-id="${escapeHtml(item.id)}">${escapeHtml(item.name)}</h4>
              <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FAF7F2] text-[#6B655E] shrink-0">${escapeHtml(item.category)}</span>
            </div>
            <p class="text-xs text-[#6B655E] mt-1.5 line-clamp-2 flex-1">${escapeHtml(item.desc || "")}</p>
            <div class="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-[#F1ECE4]">
              <div>
                <span class="text-base font-extrabold brand-text">${formatPrice(item.price)}</span>
              </div>
              <button type="button" data-id="${escapeHtml(item.id)}" ${!item.available ? "disabled" : ""}
                class="quick-add-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white brand-bg transition disabled:opacity-40 disabled:cursor-not-allowed">
                <span>+</span>
                <span>\u0623\u0636\u0641 \u0644\u0644\u0633\u0644\u0629</span>
              </button>
            </div>
          </div>
        </article>
      `).join("");
      grid.querySelectorAll(".open-item-btn").forEach((el) => {
        el.addEventListener("click", () => openItemModal(el.getAttribute("data-id")));
      });
      grid.querySelectorAll(".quick-add-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = state.items.find((i) => i.id === btn.getAttribute("data-id"));
          if (!item || !item.available) return;
          openItemModal(item.id);
        });
      });
    }
    function openItemModal(itemId) {
      const item = state.items.find((i) => i.id === itemId);
      if (!item || !item.available) return;
      currentModalItem = item;
      modalSizeIdx = 0;
      modalExtrasSelected = /* @__PURE__ */ new Set();
      modalQty = 1;
      document.getElementById("modalItemImg").src = getImageSrc(item.imgKey);
      document.getElementById("modalItemName").textContent = item.name;
      document.getElementById("modalItemBasePrice").textContent = formatPrice(item.price);
      document.getElementById("modalItemDesc").textContent = item.desc || "";
      document.getElementById("modalItemNote").value = "";
      document.getElementById("modalQtyValue").textContent = "1";
      renderModalOptions();
      document.getElementById("itemModal").classList.remove("hidden");
    }
    function renderModalOptions() {
      const item = currentModalItem;
      if (!item) return;
      const sizesSec = document.getElementById("modalSizesSection");
      const sizesList = document.getElementById("modalSizesList");
      const sizes = Array.isArray(item.sizes) ? item.sizes : [];
      if (sizes.length > 0) {
        sizesSec.classList.remove("hidden");
        sizesList.innerHTML = sizes.map((sz, idx) => `
          <button type="button" data-idx="${idx}"
            class="modal-size-btn p-2.5 rounded-xl border text-xs font-bold text-center transition ${idx === modalSizeIdx ? "brand-border brand-soft brand-text" : "border-[#EAE3D9] bg-white hover:bg-[#FAF7F2]"}">
            <div>${escapeHtml(sz.label)}</div>
            <div class="text-[11px] opacity-80 mt-0.5">${sz.extra > 0 ? `+${formatPrice(sz.extra)}` : "\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0623\u0633\u0627\u0633\u064A"}</div>
          </button>
        `).join("");
        sizesList.querySelectorAll(".modal-size-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            modalSizeIdx = Number(btn.getAttribute("data-idx"));
            renderModalOptions();
          });
        });
      } else {
        sizesSec.classList.add("hidden");
      }
      const extrasSec = document.getElementById("modalExtrasSection");
      const extrasList = document.getElementById("modalExtrasList");
      const extras = Array.isArray(item.extras) ? item.extras : [];
      if (extras.length > 0) {
        extrasSec.classList.remove("hidden");
        extrasList.innerHTML = extras.map((ex, idx) => {
          const checked = modalExtrasSelected.has(idx);
          return `
            <label class="flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer transition ${checked ? "brand-border brand-soft" : "border-[#EAE3D9] hover:bg-[#FAF7F2]"}">
              <span class="flex items-center gap-2 text-xs sm:text-sm font-bold">
                <input type="checkbox" class="modal-extra-chk w-4 h-4 accent-[#C84B31]" data-idx="${idx}" ${checked ? "checked" : ""} />
                <span>${escapeHtml(ex.label)}</span>
              </span>
              <span class="text-xs font-bold brand-text">+${formatPrice(ex.price)}</span>
            </label>
          `;
        }).join("");
        extrasList.querySelectorAll(".modal-extra-chk").forEach((chk) => {
          chk.addEventListener("change", () => {
            const idx = Number(chk.getAttribute("data-idx"));
            if (chk.checked) modalExtrasSelected.add(idx);
            else modalExtrasSelected.delete(idx);
            updateModalTotal();
            renderModalOptions();
          });
        });
      } else {
        extrasSec.classList.add("hidden");
      }
      updateModalTotal();
    }
    function getModalUnitPrice() {
      if (!currentModalItem) return 0;
      let price = Number(currentModalItem.price) || 0;
      const sizes = Array.isArray(currentModalItem.sizes) ? currentModalItem.sizes : [];
      if (sizes[modalSizeIdx]) price += Number(sizes[modalSizeIdx].extra) || 0;
      const extras = Array.isArray(currentModalItem.extras) ? currentModalItem.extras : [];
      modalExtrasSelected.forEach((idx) => {
        if (extras[idx]) price += Number(extras[idx].price) || 0;
      });
      return price;
    }
    function updateModalTotal() {
      document.getElementById("modalTotalPrice").textContent = formatPrice(getModalUnitPrice() * modalQty);
    }
    function addModalItemToCart() {
      if (!currentModalItem) return;
      const sizes = Array.isArray(currentModalItem.sizes) ? currentModalItem.sizes : [];
      const extras = Array.isArray(currentModalItem.extras) ? currentModalItem.extras : [];
      const chosenSize = sizes[modalSizeIdx] ? sizes[modalSizeIdx].label : "";
      const chosenExtras = Array.from(modalExtrasSelected).map((idx) => extras[idx]).filter(Boolean);
      const note = document.getElementById("modalItemNote").value.trim();
      const unitPrice = getModalUnitPrice();
      const key = JSON.stringify({ id: currentModalItem.id, chosenSize, extras: chosenExtras.map((e) => e.label), note });
      const existing = cart.find((c) => c.key === key);
      if (existing) {
        existing.qty += modalQty;
      } else {
        cart.push({
          key,
          id: currentModalItem.id,
          name: currentModalItem.name,
          imgKey: currentModalItem.imgKey,
          size: chosenSize,
          extras: chosenExtras,
          note,
          unitPrice,
          qty: modalQty
        });
      }
      document.getElementById("itemModal").classList.add("hidden");
      updateCartUI();
      showToast(`\u062A\u0645\u062A \u0625\u0636\u0627\u0641\u0629 "${currentModalItem.name}" \u0644\u0644\u0633\u0644\u0629`);
    }
    function getCartTotals() {
      const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
      let discount = 0;
      if (appliedCoupon && state.settings.couponCode && appliedCoupon === state.settings.couponCode.toUpperCase()) {
        discount = Math.round(subtotal * (Number(state.settings.couponPercent) || 0) / 100);
      }
      const delivery = orderType === "delivery" && cart.length > 0 ? Number(state.settings.deliveryFee) || 0 : 0;
      const total = Math.max(0, subtotal - discount) + delivery;
      const count = cart.reduce((sum, item) => sum + item.qty, 0);
      return { subtotal, discount, delivery, total, count };
    }
    function updateCartUI() {
      const { subtotal, discount, delivery, total, count } = getCartTotals();
      document.getElementById("navCartCount").textContent = count;
      document.getElementById("drawerCartBadge").textContent = count;
      const floatBar = document.getElementById("floatingCartBar");
      if (count > 0 && !isAdminMode) {
        floatBar.classList.remove("hidden");
        document.getElementById("floatingCartCount").textContent = count;
        document.getElementById("floatingCartTotal").textContent = formatPrice(total);
      } else {
        floatBar.classList.add("hidden");
      }
      const emptyEl = document.getElementById("drawerEmptyState");
      const contentEl = document.getElementById("drawerCartContent");
      const footerEl = document.getElementById("drawerFooter");
      if (cart.length === 0) {
        emptyEl.classList.remove("hidden");
        contentEl.classList.add("hidden");
        footerEl.classList.add("hidden");
        return;
      }
      emptyEl.classList.add("hidden");
      contentEl.classList.remove("hidden");
      footerEl.classList.remove("hidden");
      const listEl = document.getElementById("drawerItemsList");
      listEl.innerHTML = cart.map((item, idx) => `
        <div class="flex gap-3 p-3 rounded-2xl border border-[#EAE3D9] bg-[#FAF7F2]/60">
          <img src="${getImageSrc(item.imgKey)}" alt="${escapeHtml(item.name)}" class="w-16 h-16 rounded-xl object-cover shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-2">
              <h5 class="font-bold text-sm truncate">${escapeHtml(item.name)}</h5>
              <button type="button" data-idx="${idx}" class="remove-cart-item text-xs text-red-500 hover:text-red-700 font-bold">\u062D\u0630\u0641</button>
            </div>
            ${item.size ? `<p class="text-[11px] text-[#6B655E]">\u0627\u0644\u062D\u062C\u0645: ${escapeHtml(item.size)}</p>` : ""}
            ${item.extras && item.extras.length ? `<p class="text-[11px] text-[#6B655E]">\u0625\u0636\u0627\u0641\u0627\u062A: ${item.extras.map((e) => escapeHtml(e.label)).join("\u060C ")}</p>` : ""}
            ${item.note ? `<p class="text-[11px] text-amber-700">\u0645\u0644\u0627\u062D\u0638\u0629: ${escapeHtml(item.note)}</p>` : ""}
            <div class="flex items-center justify-between mt-2">
              <span class="text-sm font-extrabold brand-text">${formatPrice(item.unitPrice * item.qty)}</span>
              <div class="flex items-center bg-white border border-[#EAE3D9] rounded-lg">
                <button type="button" data-idx="${idx}" class="cart-qty-minus w-7 h-7 font-bold text-sm hover:bg-[#FAF7F2]">\u2212</button>
                <span class="w-7 text-center text-xs font-extrabold">${item.qty}</span>
                <button type="button" data-idx="${idx}" class="cart-qty-plus w-7 h-7 font-bold text-sm hover:bg-[#FAF7F2]">+</button>
              </div>
            </div>
          </div>
        </div>
      `).join("");
      listEl.querySelectorAll(".cart-qty-minus").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.getAttribute("data-idx"));
          if (cart[i].qty > 1) cart[i].qty--;
          else cart.splice(i, 1);
          updateCartUI();
        });
      });
      listEl.querySelectorAll(".cart-qty-plus").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.getAttribute("data-idx"));
          cart[i].qty++;
          updateCartUI();
        });
      });
      listEl.querySelectorAll(".remove-cart-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.getAttribute("data-idx"));
          cart.splice(i, 1);
          updateCartUI();
        });
      });
      const delBtn = document.getElementById("orderTypeDelivery");
      const pickBtn = document.getElementById("orderTypePickup");
      const addrInput = document.getElementById("custAddress");
      if (orderType === "delivery") {
        delBtn.className = "py-2 rounded-xl text-sm font-bold bg-white shadow-sm brand-text transition";
        pickBtn.className = "py-2 rounded-xl text-sm font-bold text-[#6B655E] transition";
        addrInput.classList.remove("hidden");
      } else {
        pickBtn.className = "py-2 rounded-xl text-sm font-bold bg-white shadow-sm brand-text transition";
        delBtn.className = "py-2 rounded-xl text-sm font-bold text-[#6B655E] transition";
        addrInput.classList.add("hidden");
      }
      document.getElementById("sumSubtotal").textContent = formatPrice(subtotal);
      const discRow = document.getElementById("sumDiscountRow");
      if (discount > 0) {
        discRow.classList.remove("hidden");
        document.getElementById("sumDiscount").textContent = `-${formatPrice(discount)}`;
      } else {
        discRow.classList.add("hidden");
      }
      document.getElementById("sumDelivery").textContent = orderType === "delivery" ? delivery > 0 ? formatPrice(delivery) : "\u0645\u062C\u0627\u0646\u064A" : "0 (\u0627\u0633\u062A\u0644\u0627\u0645)";
      document.getElementById("sumTotal").textContent = formatPrice(total);
      const minWarn = document.getElementById("minOrderWarning");
      if (orderType === "delivery" && subtotal < (Number(state.settings.minOrder) || 0)) {
        minWarn.classList.remove("hidden");
        minWarn.textContent = `\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0647\u0648 ${formatPrice(state.settings.minOrder)} (\u0645\u062A\u0628\u0642\u064A ${formatPrice(state.settings.minOrder - subtotal)})`;
      } else {
        minWarn.classList.add("hidden");
      }
    }
    function buildOrderMessage() {
      const { subtotal, discount, delivery, total } = getCartTotals();
      const orderNo = Math.floor(1e3 + Math.random() * 9e3);
      const name = document.getElementById("custName").value.trim() || "\u0639\u0645\u064A\u0644";
      const phone = document.getElementById("custPhone").value.trim() || "-";
      const address = document.getElementById("custAddress").value.trim() || "-";
      const payment = document.getElementById("custPayment").value;
      const notes = document.getElementById("custNotes").value.trim();
      let lines = [];
      lines.push(`\u{1F9FE} *\u0637\u0644\u0628 \u062C\u062F\u064A\u062F #${orderNo} - ${state.settings.name}*`);
      lines.push(`\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500`);
      lines.push(`\u0646\u0648\u0639 \u0627\u0644\u0637\u0644\u0628: ${orderType === "delivery" ? "\u062A\u0648\u0635\u064A\u0644 \u0644\u0644\u0645\u0646\u0632\u0644 \u{1F6F5}" : "\u0627\u0633\u062A\u0644\u0627\u0645 \u0645\u0646 \u0627\u0644\u0641\u0631\u0639 \u{1F3EA}"}`);
      lines.push(`\u0627\u0644\u0627\u0633\u0645: ${name}`);
      lines.push(`\u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644: ${phone}`);
      if (orderType === "delivery") {
        lines.push(`\u0627\u0644\u0639\u0646\u0648\u0627\u0646: ${address}`);
      }
      lines.push(`\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062F\u0641\u0639: ${payment}`);
      if (notes) lines.push(`\u0645\u0644\u0627\u062D\u0638\u0627\u062A: ${notes}`);
      lines.push(`\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500`);
      lines.push(`*\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0623\u0635\u0646\u0627\u0641:*`);
      cart.forEach((item, i) => {
        let extraTxt = item.extras && item.extras.length ? ` | \u0625\u0636\u0627\u0641\u0627\u062A: ${item.extras.map((e) => e.label).join("\u060C ")}` : "";
        let sizeTxt = item.size ? ` (${item.size})` : "";
        let noteTxt = item.note ? ` [\u0645\u0644\u0627\u062D\u0638\u0629: ${item.note}]` : "";
        lines.push(`${i + 1}. ${item.name}${sizeTxt} \xD7 ${item.qty} = ${formatPrice(item.unitPrice * item.qty)}${extraTxt}${noteTxt}`);
      });
      lines.push(`\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500`);
      lines.push(`\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0641\u0631\u0639\u064A: ${formatPrice(subtotal)}`);
      if (discount > 0) lines.push(`\u0627\u0644\u062E\u0635\u0645 (${appliedCoupon}): -${formatPrice(discount)}`);
      lines.push(`\u0627\u0644\u062A\u0648\u0635\u064A\u0644: ${orderType === "delivery" ? formatPrice(delivery) : "\u0645\u062C\u0627\u0646\u064A (\u0627\u0633\u062A\u0644\u0627\u0645)"}`);
      lines.push(`*\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0646\u0647\u0627\u0626\u064A: ${formatPrice(total)}*`);
      return lines.join("\n");
    }
    function validateBeforeOrder() {
      if (cart.length === 0) {
        showToast("\u0627\u0644\u0633\u0644\u0629 \u0641\u0627\u0636\u064A\u0629!");
        return false;
      }
      if (!state.settings.isOpen) {
        showToast("\u0627\u0644\u0645\u0637\u0639\u0645 \u0645\u063A\u0644\u0642 \u062D\u0627\u0644\u064A\u0627\u064B \u0644\u0627\u0633\u062A\u0642\u0628\u0627\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A");
        return false;
      }
      const { subtotal } = getCartTotals();
      if (orderType === "delivery" && subtotal < (Number(state.settings.minOrder) || 0)) {
        showToast(`\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0644\u062A\u0648\u0635\u064A\u0644 ${formatPrice(state.settings.minOrder)}`);
        return false;
      }
      const name = document.getElementById("custName").value.trim();
      const phone = document.getElementById("custPhone").value.trim();
      const address = document.getElementById("custAddress").value.trim();
      if (!name || !phone) {
        showToast("\u0645\u0646 \u0641\u0636\u0644\u0643 \u0623\u062F\u062E\u0644 \u0627\u0644\u0627\u0633\u0645 \u0648\u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644");
        return false;
      }
      if (orderType === "delivery" && !address) {
        showToast("\u0645\u0646 \u0641\u0636\u0644\u0643 \u0623\u062F\u062E\u0644 \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062A\u0648\u0635\u064A\u0644");
        return false;
      }
      return true;
    }
    function copyText(text, successMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
      } else {
        fallbackCopy(text, successMsg);
      }
    }
    function fallbackCopy(text, successMsg) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch (e) {
        showToast("\u062A\u0645 \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0646\u0635\u060C \u0627\u0646\u0633\u062E\u0647 \u064A\u062F\u0648\u064A\u0627\u064B");
      }
      document.body.removeChild(ta);
    }
    function openMessagePreview(alsoOpenWa = false) {
      const msg = buildOrderMessage();
      const waNumber = String(state.settings.whatsapp || "").replace(/[^\d]/g, "");
      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
      document.getElementById("messagePreviewText").textContent = msg;
      document.getElementById("openWaLinkBtn").href = waUrl;
      document.getElementById("messageModal").classList.remove("hidden");
      if (alsoOpenWa && waNumber) {
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }
    }
    function setMode(admin) {
      isAdminMode = admin;
      const custView = document.getElementById("customerView");
      const adminView = document.getElementById("adminView");
      const label = document.getElementById("toggleModeLabel");
      if (admin) {
        custView.classList.add("hidden");
        adminView.classList.remove("hidden");
        label.textContent = "\u0639\u0631\u0636 \u0627\u0644\u0645\u0646\u064A\u0648";
        document.getElementById("floatingCartBar").classList.add("hidden");
        populateSettingsForm();
        renderAdminItems();
        refreshJsonPreview();
        renderAdminTabs();
      } else {
        adminView.classList.add("hidden");
        custView.classList.remove("hidden");
        label.textContent = "\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u0627\u062C\u0631";
        renderHeaderAndHero();
        renderCategories();
        renderMenuGrid();
        updateCartUI();
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function renderAdminTabs() {
      document.querySelectorAll(".admin-tab").forEach((btn) => {
        const t = btn.getAttribute("data-admin-tab");
        if (t === activeAdminTab) {
          btn.className = "admin-tab px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition brand-bg text-white";
        } else {
          btn.className = "admin-tab px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition bg-[#FAF7F2] text-[#1F1D1A] hover:bg-[#F1ECE4]";
        }
      });
      document.getElementById("adminSettingsTab").classList.toggle("hidden", activeAdminTab !== "settings");
      document.getElementById("adminItemsTab").classList.toggle("hidden", activeAdminTab !== "items");
      document.getElementById("adminExportTab").classList.toggle("hidden", activeAdminTab !== "export");
      if (activeAdminTab === "export") refreshJsonPreview();
    }
    function populateSettingsForm() {
      const s = state.settings;
      document.getElementById("setStoreName").value = s.name;
      document.getElementById("setWhatsapp").value = s.whatsapp;
      document.getElementById("setTagline").value = s.tagline;
      document.getElementById("setCurrency").value = s.currency;
      document.getElementById("setDeliveryTime").value = s.deliveryTime;
      document.getElementById("setDeliveryFee").value = s.deliveryFee;
      document.getElementById("setMinOrder").value = s.minOrder;
      document.getElementById("setCouponCode").value = s.couponCode || "";
      document.getElementById("setCouponPercent").value = s.couponPercent || 0;
      document.getElementById("setHours").value = s.hours;
      document.getElementById("setColorPicker").value = s.color || "#C84B31";
      document.getElementById("setIsOpen").checked = Boolean(s.isOpen);
    }
    function renderAdminItems() {
      document.getElementById("adminItemsCount").textContent = `${state.items.length} \u0635\u0646\u0641`;
      const list = document.getElementById("adminItemsList");
      if (state.items.length === 0) {
        list.innerHTML = `<p class="text-center text-sm text-[#6B655E] py-8">\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0635\u0646\u0627\u0641 \u062D\u0627\u0644\u064A\u0627\u064B. \u0623\u0636\u0641 \u0623\u0648\u0644 \u0635\u0646\u0641 \u0645\u0646 \u0627\u0644\u0623\u0639\u0644\u0649.</p>`;
        return;
      }
      list.innerHTML = state.items.map((item) => `
        <div class="py-3 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <img src="${getImageSrc(item.imgKey)}" alt="${escapeHtml(item.name)}" class="w-12 h-12 rounded-xl object-cover shrink-0" />
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <span class="font-bold text-sm truncate">${escapeHtml(item.name)}</span>
                ${!item.available ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-50 text-red-600">\u063A\u064A\u0631 \u0645\u062A\u0627\u062D</span>` : ""}
              </div>
              <div class="text-xs text-[#6B655E]">${escapeHtml(item.category)} \u2022 <strong class="brand-text">${formatPrice(item.price)}</strong></div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" data-id="${escapeHtml(item.id)}" class="edit-item-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-[#FAF7F2] border border-[#EAE3D9] hover:bg-[#F1ECE4]">\u062A\u0639\u062F\u064A\u0644</button>
            <button type="button" data-id="${escapeHtml(item.id)}" class="delete-item-btn px-3 py-1.5 rounded-lg text-xs font-bold text-red-600 bg-red-50 border border-red-200 hover:bg-red-100">\u062D\u0630\u0641</button>
          </div>
        </div>
      `).join("");
      list.querySelectorAll(".edit-item-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = state.items.find((i) => i.id === btn.getAttribute("data-id"));
          if (!item) return;
          document.getElementById("editItemId").value = item.id;
          document.getElementById("itemName").value = item.name;
          document.getElementById("itemCategory").value = item.category;
          document.getElementById("itemPrice").value = item.price;
          document.getElementById("itemDesc").value = item.desc || "";
          document.getElementById("itemImagePreset").value = item.imgKey || "burger";
          document.getElementById("itemAvailable").checked = item.available !== false;
          document.getElementById("itemFeatured").checked = Boolean(item.featured);
          document.getElementById("itemFormHeading").textContent = `\u062A\u0639\u062F\u064A\u0644 \u0635\u0646\u0641: ${item.name}`;
          document.getElementById("saveItemBtn").textContent = "\u062D\u0641\u0638 \u0627\u0644\u062A\u0639\u062F\u064A\u0644\u0627\u062A";
          document.getElementById("cancelEditBtn").classList.remove("hidden");
          document.getElementById("adminItemForm").scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });
      list.querySelectorAll(".delete-item-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = state.items.find((i) => i.id === btn.getAttribute("data-id"));
          if (!item) return;
          openConfirmModal(`\u0647\u0644 \u0623\u0646\u062A \u0645\u062A\u0623\u0643\u062F \u0645\u0646 \u062D\u0630\u0641 "${item.name}" \u0645\u0646 \u0627\u0644\u0645\u0646\u064A\u0648\u061F`, () => {
            state.items = state.items.filter((i) => i.id !== item.id);
            cart = cart.filter((c) => c.id !== item.id);
            saveState();
            renderAdminItems();
            renderCategories();
            renderMenuGrid();
            updateCartUI();
            refreshJsonPreview();
            showToast("\u062A\u0645 \u062D\u0630\u0641 \u0627\u0644\u0635\u0646\u0641");
          });
        });
      });
    }
    function resetItemForm() {
      document.getElementById("editItemId").value = "";
      document.getElementById("adminItemForm").reset();
      document.getElementById("itemAvailable").checked = true;
      document.getElementById("itemFormHeading").textContent = "\u0625\u0636\u0627\u0641\u0629 \u0635\u0646\u0641 \u062C\u062F\u064A\u062F";
      document.getElementById("saveItemBtn").textContent = "\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0635\u0646\u0641";
      document.getElementById("cancelEditBtn").classList.add("hidden");
    }
    function refreshJsonPreview() {
      document.getElementById("jsonPreviewBox").value = JSON.stringify(state, null, 2);
    }
    function openConfirmModal(text, onConfirm) {
      document.getElementById("confirmModalText").textContent = text;
      pendingConfirmAction = onConfirm;
      document.getElementById("confirmModal").classList.remove("hidden");
    }
    document.getElementById("toggleModeBtn").addEventListener("click", () => setMode(!isAdminMode));
    document.getElementById("backToMenuBtn").addEventListener("click", () => setMode(false));
    document.getElementById("searchInput").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderMenuGrid();
    });
    document.getElementById("openCartBtn").addEventListener("click", () => {
      updateCartUI();
      document.getElementById("cartDrawer").classList.remove("hidden");
    });
    document.getElementById("floatingCartBtn").addEventListener("click", () => {
      updateCartUI();
      document.getElementById("cartDrawer").classList.remove("hidden");
    });
    document.getElementById("closeCartDrawerBtn").addEventListener("click", () => {
      document.getElementById("cartDrawer").classList.add("hidden");
    });
    document.getElementById("cartDrawer").addEventListener("click", (e) => {
      if (e.target.id === "cartDrawer") document.getElementById("cartDrawer").classList.add("hidden");
    });
    document.getElementById("clearCartBtn").addEventListener("click", () => {
      if (cart.length === 0) return;
      openConfirmModal("\u0647\u0644 \u062A\u0631\u064A\u062F \u0625\u0641\u0631\u0627\u063A \u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0635\u0646\u0627\u0641 \u0645\u0646 \u0627\u0644\u0633\u0644\u0629\u061F", () => {
        cart = [];
        appliedCoupon = null;
        document.getElementById("couponFeedback").textContent = "";
        updateCartUI();
        showToast("\u062A\u0645 \u0625\u0641\u0631\u0627\u063A \u0627\u0644\u0633\u0644\u0629");
      });
    });
    document.getElementById("orderTypeDelivery").addEventListener("click", () => {
      orderType = "delivery";
      updateCartUI();
    });
    document.getElementById("orderTypePickup").addEventListener("click", () => {
      orderType = "pickup";
      updateCartUI();
    });
    document.getElementById("applyCouponBtn").addEventListener("click", () => {
      const code = document.getElementById("couponInput").value.trim().toUpperCase();
      const fb = document.getElementById("couponFeedback");
      const validCode = (state.settings.couponCode || "").trim().toUpperCase();
      if (!code) {
        appliedCoupon = null;
        fb.textContent = "";
        updateCartUI();
        return;
      }
      if (validCode && code === validCode && Number(state.settings.couponPercent) > 0) {
        appliedCoupon = code;
        fb.className = "text-[11px] mt-1 font-bold text-emerald-700";
        fb.textContent = `\u062A\u0645 \u062A\u0637\u0628\u064A\u0642 \u062E\u0635\u0645 ${state.settings.couponPercent}% \u0628\u0646\u062C\u0627\u062D!`;
        updateCartUI();
      } else {
        appliedCoupon = null;
        fb.className = "text-[11px] mt-1 font-bold text-red-600";
        fb.textContent = "\u0643\u0648\u062F \u0627\u0644\u062E\u0635\u0645 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D \u0623\u0648 \u063A\u064A\u0631 \u0645\u0641\u0639\u0651\u0644";
        updateCartUI();
      }
    });
    document.getElementById("sendWhatsappBtn").addEventListener("click", () => {
      if (!validateBeforeOrder()) return;
      openMessagePreview(true);
    });
    document.getElementById("previewMessageBtn").addEventListener("click", () => {
      if (cart.length === 0) {
        showToast("\u0627\u0644\u0633\u0644\u0629 \u0641\u0627\u0636\u064A\u0629!");
        return;
      }
      openMessagePreview(false);
    });
    document.getElementById("closeMessageModalBtn").addEventListener("click", () => {
      document.getElementById("messageModal").classList.add("hidden");
    });
    document.getElementById("copyOrderMsgBtn").addEventListener("click", () => {
      copyText(document.getElementById("messagePreviewText").textContent, "\u062A\u0645 \u0646\u0633\u062E \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0637\u0644\u0628!");
    });
    document.getElementById("closeItemModalBtn").addEventListener("click", () => {
      document.getElementById("itemModal").classList.add("hidden");
    });
    document.getElementById("itemModal").addEventListener("click", (e) => {
      if (e.target.id === "itemModal") document.getElementById("itemModal").classList.add("hidden");
    });
    document.getElementById("modalQtyMinus").addEventListener("click", () => {
      if (modalQty > 1) {
        modalQty--;
        document.getElementById("modalQtyValue").textContent = modalQty;
        updateModalTotal();
      }
    });
    document.getElementById("modalQtyPlus").addEventListener("click", () => {
      modalQty++;
      document.getElementById("modalQtyValue").textContent = modalQty;
      updateModalTotal();
    });
    document.getElementById("modalAddToCartBtn").addEventListener("click", addModalItemToCart);
    document.getElementById("confirmCancelBtn").addEventListener("click", () => {
      pendingConfirmAction = null;
      document.getElementById("confirmModal").classList.add("hidden");
    });
    document.getElementById("confirmOkBtn").addEventListener("click", () => {
      const fn = pendingConfirmAction;
      pendingConfirmAction = null;
      document.getElementById("confirmModal").classList.add("hidden");
      if (fn) fn();
    });
    document.querySelectorAll(".admin-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAdminTab = btn.getAttribute("data-admin-tab");
        renderAdminTabs();
      });
    });
    document.querySelectorAll(".color-swatch").forEach((sw) => {
      sw.addEventListener("click", () => {
        const c = sw.getAttribute("data-color");
        document.getElementById("setColorPicker").value = c;
        state.settings.color = c;
        applyTheme();
      });
    });
    document.getElementById("setColorPicker").addEventListener("input", (e) => {
      state.settings.color = e.target.value;
      applyTheme();
    });
    document.getElementById("settingsForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.settings.name = document.getElementById("setStoreName").value.trim() || "\u0645\u0637\u0639\u0645 \u0645\u0630\u0627\u0642";
      state.settings.whatsapp = document.getElementById("setWhatsapp").value.trim();
      state.settings.tagline = document.getElementById("setTagline").value.trim();
      state.settings.currency = document.getElementById("setCurrency").value;
      state.settings.deliveryTime = document.getElementById("setDeliveryTime").value.trim() || "30 - 45 \u062F\u0642\u064A\u0642\u0629";
      state.settings.deliveryFee = Math.max(0, Number(document.getElementById("setDeliveryFee").value) || 0);
      state.settings.minOrder = Math.max(0, Number(document.getElementById("setMinOrder").value) || 0);
      state.settings.couponCode = document.getElementById("setCouponCode").value.trim().toUpperCase();
      state.settings.couponPercent = Math.min(90, Math.max(0, Number(document.getElementById("setCouponPercent").value) || 0));
      state.settings.hours = document.getElementById("setHours").value.trim();
      state.settings.color = document.getElementById("setColorPicker").value || "#C84B31";
      state.settings.isOpen = document.getElementById("setIsOpen").checked;
      saveState();
      renderHeaderAndHero();
      renderAdminItems();
      updateCartUI();
      refreshJsonPreview();
      showToast("\u062A\u0645 \u062D\u0641\u0638 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u062A\u062C\u0631 \u0628\u0646\u062C\u0627\u062D!");
    });
    document.getElementById("adminItemForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = document.getElementById("editItemId").value;
      const name = document.getElementById("itemName").value.trim();
      const category = document.getElementById("itemCategory").value.trim();
      const price = Math.max(1, Number(document.getElementById("itemPrice").value) || 0);
      const desc = document.getElementById("itemDesc").value.trim();
      const imgKey = document.getElementById("itemImagePreset").value;
      const available = document.getElementById("itemAvailable").checked;
      const featured = document.getElementById("itemFeatured").checked;
      if (editId) {
        const idx = state.items.findIndex((i) => i.id === editId);
        if (idx !== -1) {
          state.items[idx] = { ...state.items[idx], name, category, price, desc, imgKey, available, featured };
          showToast("\u062A\u0645 \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0635\u0646\u0641 \u0628\u0646\u062C\u0627\u062D");
        }
      } else {
        state.items.unshift({
          id: "item_" + Date.now(),
          name,
          category,
          price,
          desc,
          imgKey,
          available,
          featured,
          sizes: [{ label: "\u0639\u0627\u062F\u064A", extra: 0 }, { label: "\u0643\u0628\u064A\u0631", extra: Math.round(price * 0.35) }],
          extras: []
        });
        showToast("\u062A\u0645\u062A \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0635\u0646\u0641 \u0627\u0644\u062C\u062F\u064A\u062F");
      }
      saveState();
      resetItemForm();
      renderAdminItems();
      renderCategories();
      renderMenuGrid();
      refreshJsonPreview();
    });
    document.getElementById("cancelEditBtn").addEventListener("click", resetItemForm);
    document.getElementById("copyJsonBtn").addEventListener("click", () => {
      copyText(JSON.stringify(state, null, 2), "\u062A\u0645 \u0646\u0633\u062E \u0645\u0644\u0641 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A!");
    });
    document.getElementById("downloadClientHtmlBtn").addEventListener("click", () => {
      try {
        const hideAdmin = document.getElementById("hideAdminInExport").checked;
        let html = "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
        const safeState = JSON.stringify(state, null, 2).replace(/<\/script/gi, "<\\/script");
        const uniqueKey = "whatsapp_menu_client_" + Date.now();
        html = html.replace(
          /const STORAGE_KEY = [^;]+; \/\/__CLIENT_STORAGE_KEY__/,
          `const STORAGE_KEY = "${uniqueKey}"; //__CLIENT_STORAGE_KEY__`
        );
        html = html.replace(
          /\/\*__CLIENT_STATE_START__\*\/[\s\S]*?\/\*__CLIENT_STATE_END__\*\//,
          `/*__CLIENT_STATE_START__*/
    const DEFAULT_STATE = ${safeState};
    /*__CLIENT_STATE_END__*/`
        );
        html = html.replace(
          /const HIDE_ADMIN_UI = (?:true|false); \/\/__HIDE_ADMIN_FLAG__/,
          `const HIDE_ADMIN_UI = ${hideAdmin ? "true" : "false"}; //__HIDE_ADMIN_FLAG__`
        );
        html = html.replace(/id="adminView" class="(?!hidden)/, 'id="adminView" class="hidden ');
        html = html.replace(/id="customerView" class="hidden /, 'id="customerView" class="');
        const blob = new Blob([html], { type: "text/html;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "index.html";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("\u062A\u0645 \u062A\u062D\u0645\u064A\u0644 \u0645\u0644\u0641 index.html \u062C\u0627\u0647\u0632 \u0644\u0644\u0631\u0641\u0639 \u0644\u0644\u0639\u0645\u064A\u0644!");
      } catch (err) {
        showToast("\u062D\u062F\u062B \u062E\u0637\u0623 \u0623\u062B\u0646\u0627\u0621 \u0625\u0646\u0634\u0627\u0621 \u0646\u0633\u062E\u0629 \u0627\u0644\u0639\u0645\u064A\u0644");
      }
    });
    document.getElementById("downloadJsonBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "menu-config.json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("\u062A\u0645 \u062A\u062D\u0645\u064A\u0644 \u0645\u0644\u0641 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A");
    });
    document.getElementById("importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (parsed && parsed.settings && Array.isArray(parsed.items)) {
            state = parsed;
            saveState();
            populateSettingsForm();
            renderAdminItems();
            renderHeaderAndHero();
            renderCategories();
            renderMenuGrid();
            refreshJsonPreview();
            showToast("\u062A\u0645 \u0627\u0633\u062A\u064A\u0631\u0627\u062F \u0627\u0644\u0645\u0646\u064A\u0648 \u0628\u0646\u062C\u0627\u062D!");
          } else {
            showToast("\u0635\u064A\u063A\u0629 \u0627\u0644\u0645\u0644\u0641 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629");
          }
        } catch (err) {
          showToast("\u062A\u0639\u0630\u0631 \u0642\u0631\u0627\u0621\u0629 \u0645\u0644\u0641 JSON");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });
    document.getElementById("resetDemoBtn").addEventListener("click", () => {
      openConfirmModal("\u0647\u0644 \u062A\u0631\u064A\u062F \u0627\u0633\u062A\u0631\u062C\u0627\u0639 \u0627\u0644\u0645\u0646\u064A\u0648 \u0648\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629\u061F", () => {
        state = clone(DEFAULT_STATE);
        cart = [];
        appliedCoupon = null;
        saveState();
        populateSettingsForm();
        renderAdminItems();
        renderHeaderAndHero();
        renderCategories();
        renderMenuGrid();
        updateCartUI();
        refreshJsonPreview();
        showToast("\u062A\u0645\u062A \u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A\u0629");
      });
    });
    const HIDE_ADMIN_UI = false;
    if (HIDE_ADMIN_UI) {
      const tBtn = document.getElementById("toggleModeBtn");
      if (tBtn) tBtn.classList.add("hidden");
    }
    renderHeaderAndHero();
    renderCategories();
    renderMenuGrid();
    updateCartUI();
  }

  // src/App.tsx
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  function App() {
    const host = (0, import_react.useRef)(null);
    (0, import_react.useEffect)(() => {
      if (host.current) startApp();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: host, dir: "rtl", lang: "ar", dangerouslySetInnerHTML: { __html: markup } });
  }

  // src/main.tsx
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App, {}));
})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
