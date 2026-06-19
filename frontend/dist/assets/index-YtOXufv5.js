function wd(e,t){for(var r=0;r<t.length;r++){const n=t[r];if(typeof n!="string"&&!Array.isArray(n)){for(const a in n)if(a!=="default"&&!(a in e)){const i=Object.getOwnPropertyDescriptor(n,a);i&&Object.defineProperty(e,a,i.get?i:{enumerable:!0,get:()=>n[a]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function r(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=r(a);fetch(a.href,i)}})();function jd(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var $o={exports:{}},Sa={},Uo={exports:{}},T={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gn=Symbol.for("react.element"),kd=Symbol.for("react.portal"),Nd=Symbol.for("react.fragment"),Sd=Symbol.for("react.strict_mode"),Cd=Symbol.for("react.profiler"),bd=Symbol.for("react.provider"),Ed=Symbol.for("react.context"),zd=Symbol.for("react.forward_ref"),Pd=Symbol.for("react.suspense"),_d=Symbol.for("react.memo"),Ld=Symbol.for("react.lazy"),ws=Symbol.iterator;function Md(e){return e===null||typeof e!="object"?null:(e=ws&&e[ws]||e["@@iterator"],typeof e=="function"?e:null)}var Bo={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Vo=Object.assign,Ho={};function jr(e,t,r){this.props=e,this.context=t,this.refs=Ho,this.updater=r||Bo}jr.prototype.isReactComponent={};jr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};jr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Wo(){}Wo.prototype=jr.prototype;function pi(e,t,r){this.props=e,this.context=t,this.refs=Ho,this.updater=r||Bo}var hi=pi.prototype=new Wo;hi.constructor=pi;Vo(hi,jr.prototype);hi.isPureReactComponent=!0;var js=Array.isArray,Qo=Object.prototype.hasOwnProperty,gi={current:null},Ko={key:!0,ref:!0,__self:!0,__source:!0};function qo(e,t,r){var n,a={},i=null,s=null;if(t!=null)for(n in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(i=""+t.key),t)Qo.call(t,n)&&!Ko.hasOwnProperty(n)&&(a[n]=t[n]);var o=arguments.length-2;if(o===1)a.children=r;else if(1<o){for(var c=Array(o),u=0;u<o;u++)c[u]=arguments[u+2];a.children=c}if(e&&e.defaultProps)for(n in o=e.defaultProps,o)a[n]===void 0&&(a[n]=o[n]);return{$$typeof:gn,type:e,key:i,ref:s,props:a,_owner:gi.current}}function Od(e,t){return{$$typeof:gn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function vi(e){return typeof e=="object"&&e!==null&&e.$$typeof===gn}function Rd(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(r){return t[r]})}var ks=/\/+/g;function Va(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Rd(""+e.key):t.toString(36)}function Un(e,t,r,n,a){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(i){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case gn:case kd:s=!0}}if(s)return s=e,a=a(s),e=n===""?"."+Va(s,0):n,js(a)?(r="",e!=null&&(r=e.replace(ks,"$&/")+"/"),Un(a,t,r,"",function(u){return u})):a!=null&&(vi(a)&&(a=Od(a,r+(!a.key||s&&s.key===a.key?"":(""+a.key).replace(ks,"$&/")+"/")+e)),t.push(a)),1;if(s=0,n=n===""?".":n+":",js(e))for(var o=0;o<e.length;o++){i=e[o];var c=n+Va(i,o);s+=Un(i,t,r,c,a)}else if(c=Md(e),typeof c=="function")for(e=c.call(e),o=0;!(i=e.next()).done;)i=i.value,c=n+Va(i,o++),s+=Un(i,t,r,c,a);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function Sn(e,t,r){if(e==null)return e;var n=[],a=0;return Un(e,n,"","",function(i){return t.call(r,i,a++)}),n}function Td(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r)},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var me={current:null},Bn={transition:null},Fd={ReactCurrentDispatcher:me,ReactCurrentBatchConfig:Bn,ReactCurrentOwner:gi};function Yo(){throw Error("act(...) is not supported in production builds of React.")}T.Children={map:Sn,forEach:function(e,t,r){Sn(e,function(){t.apply(this,arguments)},r)},count:function(e){var t=0;return Sn(e,function(){t++}),t},toArray:function(e){return Sn(e,function(t){return t})||[]},only:function(e){if(!vi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};T.Component=jr;T.Fragment=Nd;T.Profiler=Cd;T.PureComponent=pi;T.StrictMode=Sd;T.Suspense=Pd;T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Fd;T.act=Yo;T.cloneElement=function(e,t,r){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var n=Vo({},e.props),a=e.key,i=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,s=gi.current),t.key!==void 0&&(a=""+t.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(c in t)Qo.call(t,c)&&!Ko.hasOwnProperty(c)&&(n[c]=t[c]===void 0&&o!==void 0?o[c]:t[c])}var c=arguments.length-2;if(c===1)n.children=r;else if(1<c){o=Array(c);for(var u=0;u<c;u++)o[u]=arguments[u+2];n.children=o}return{$$typeof:gn,type:e.type,key:a,ref:i,props:n,_owner:s}};T.createContext=function(e){return e={$$typeof:Ed,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:bd,_context:e},e.Consumer=e};T.createElement=qo;T.createFactory=function(e){var t=qo.bind(null,e);return t.type=e,t};T.createRef=function(){return{current:null}};T.forwardRef=function(e){return{$$typeof:zd,render:e}};T.isValidElement=vi;T.lazy=function(e){return{$$typeof:Ld,_payload:{_status:-1,_result:e},_init:Td}};T.memo=function(e,t){return{$$typeof:_d,type:e,compare:t===void 0?null:t}};T.startTransition=function(e){var t=Bn.transition;Bn.transition={};try{e()}finally{Bn.transition=t}};T.unstable_act=Yo;T.useCallback=function(e,t){return me.current.useCallback(e,t)};T.useContext=function(e){return me.current.useContext(e)};T.useDebugValue=function(){};T.useDeferredValue=function(e){return me.current.useDeferredValue(e)};T.useEffect=function(e,t){return me.current.useEffect(e,t)};T.useId=function(){return me.current.useId()};T.useImperativeHandle=function(e,t,r){return me.current.useImperativeHandle(e,t,r)};T.useInsertionEffect=function(e,t){return me.current.useInsertionEffect(e,t)};T.useLayoutEffect=function(e,t){return me.current.useLayoutEffect(e,t)};T.useMemo=function(e,t){return me.current.useMemo(e,t)};T.useReducer=function(e,t,r){return me.current.useReducer(e,t,r)};T.useRef=function(e){return me.current.useRef(e)};T.useState=function(e){return me.current.useState(e)};T.useSyncExternalStore=function(e,t,r){return me.current.useSyncExternalStore(e,t,r)};T.useTransition=function(){return me.current.useTransition()};T.version="18.3.1";Uo.exports=T;var x=Uo.exports;const Go=jd(x),Dd=wd({__proto__:null,default:Go},[x]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Id=x,Ad=Symbol.for("react.element"),$d=Symbol.for("react.fragment"),Ud=Object.prototype.hasOwnProperty,Bd=Id.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Vd={key:!0,ref:!0,__self:!0,__source:!0};function Xo(e,t,r){var n,a={},i=null,s=null;r!==void 0&&(i=""+r),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(s=t.ref);for(n in t)Ud.call(t,n)&&!Vd.hasOwnProperty(n)&&(a[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps,t)a[n]===void 0&&(a[n]=t[n]);return{$$typeof:Ad,type:e,key:i,ref:s,props:a,_owner:Bd.current}}Sa.Fragment=$d;Sa.jsx=Xo;Sa.jsxs=Xo;$o.exports=Sa;var l=$o.exports,gl={},Jo={exports:{}},Ce={},Zo={exports:{}},ec={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(z,S){var L=z.length;z.push(S);e:for(;0<L;){var I=L-1>>>1,Y=z[I];if(0<a(Y,S))z[I]=S,z[L]=Y,L=I;else break e}}function r(z){return z.length===0?null:z[0]}function n(z){if(z.length===0)return null;var S=z[0],L=z.pop();if(L!==S){z[0]=L;e:for(var I=0,Y=z.length,Lt=Y>>>1;I<Lt;){var Ge=2*(I+1)-1,Ba=z[Ge],Mt=Ge+1,Nn=z[Mt];if(0>a(Ba,L))Mt<Y&&0>a(Nn,Ba)?(z[I]=Nn,z[Mt]=L,I=Mt):(z[I]=Ba,z[Ge]=L,I=Ge);else if(Mt<Y&&0>a(Nn,L))z[I]=Nn,z[Mt]=L,I=Mt;else break e}}return S}function a(z,S){var L=z.sortIndex-S.sortIndex;return L!==0?L:z.id-S.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var s=Date,o=s.now();e.unstable_now=function(){return s.now()-o}}var c=[],u=[],m=1,d=null,p=3,y=!1,v=!1,w=!1,C=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,f=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(z){for(var S=r(u);S!==null;){if(S.callback===null)n(u);else if(S.startTime<=z)n(u),S.sortIndex=S.expirationTime,t(c,S);else break;S=r(u)}}function j(z){if(w=!1,g(z),!v)if(r(c)!==null)v=!0,br(k);else{var S=r(u);S!==null&&Er(j,S.startTime-z)}}function k(z,S){v=!1,w&&(w=!1,h(_),_=-1),y=!0;var L=p;try{for(g(S),d=r(c);d!==null&&(!(d.expirationTime>S)||z&&!H());){var I=d.callback;if(typeof I=="function"){d.callback=null,p=d.priorityLevel;var Y=I(d.expirationTime<=S);S=e.unstable_now(),typeof Y=="function"?d.callback=Y:d===r(c)&&n(c),g(S)}else n(c);d=r(c)}if(d!==null)var Lt=!0;else{var Ge=r(u);Ge!==null&&Er(j,Ge.startTime-S),Lt=!1}return Lt}finally{d=null,p=L,y=!1}}var b=!1,E=null,_=-1,D=5,O=-1;function H(){return!(e.unstable_now()-O<D)}function Ee(){if(E!==null){var z=e.unstable_now();O=z;var S=!0;try{S=E(!0,z)}finally{S?Re():(b=!1,E=null)}}else b=!1}var Re;if(typeof f=="function")Re=function(){f(Ee)};else if(typeof MessageChannel<"u"){var Ve=new MessageChannel,Ua=Ve.port2;Ve.port1.onmessage=Ee,Re=function(){Ua.postMessage(null)}}else Re=function(){C(Ee,0)};function br(z){E=z,b||(b=!0,Re())}function Er(z,S){_=C(function(){z(e.unstable_now())},S)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(z){z.callback=null},e.unstable_continueExecution=function(){v||y||(v=!0,br(k))},e.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<z?Math.floor(1e3/z):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return r(c)},e.unstable_next=function(z){switch(p){case 1:case 2:case 3:var S=3;break;default:S=p}var L=p;p=S;try{return z()}finally{p=L}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(z,S){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var L=p;p=z;try{return S()}finally{p=L}},e.unstable_scheduleCallback=function(z,S,L){var I=e.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?I+L:I):L=I,z){case 1:var Y=-1;break;case 2:Y=250;break;case 5:Y=1073741823;break;case 4:Y=1e4;break;default:Y=5e3}return Y=L+Y,z={id:m++,callback:S,priorityLevel:z,startTime:L,expirationTime:Y,sortIndex:-1},L>I?(z.sortIndex=L,t(u,z),r(c)===null&&z===r(u)&&(w?(h(_),_=-1):w=!0,Er(j,L-I))):(z.sortIndex=Y,t(c,z),v||y||(v=!0,br(k))),z},e.unstable_shouldYield=H,e.unstable_wrapCallback=function(z){var S=p;return function(){var L=p;p=S;try{return z.apply(this,arguments)}finally{p=L}}}})(ec);Zo.exports=ec;var Hd=Zo.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wd=x,Se=Hd;function N(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var tc=new Set,Yr={};function Wt(e,t){mr(e,t),mr(e+"Capture",t)}function mr(e,t){for(Yr[e]=t,e=0;e<t.length;e++)tc.add(t[e])}var rt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vl=Object.prototype.hasOwnProperty,Qd=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ns={},Ss={};function Kd(e){return vl.call(Ss,e)?!0:vl.call(Ns,e)?!1:Qd.test(e)?Ss[e]=!0:(Ns[e]=!0,!1)}function qd(e,t,r,n){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Yd(e,t,r,n){if(t===null||typeof t>"u"||qd(e,t,r,n))return!0;if(n)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function pe(e,t,r,n,a,i,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=a,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=s}var le={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){le[e]=new pe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];le[t]=new pe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){le[e]=new pe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){le[e]=new pe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){le[e]=new pe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){le[e]=new pe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){le[e]=new pe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){le[e]=new pe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){le[e]=new pe(e,5,!1,e.toLowerCase(),null,!1,!1)});var yi=/[\-:]([a-z])/g;function xi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(yi,xi);le[t]=new pe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(yi,xi);le[t]=new pe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(yi,xi);le[t]=new pe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){le[e]=new pe(e,1,!1,e.toLowerCase(),null,!1,!1)});le.xlinkHref=new pe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){le[e]=new pe(e,1,!1,e.toLowerCase(),null,!0,!0)});function wi(e,t,r,n){var a=le.hasOwnProperty(t)?le[t]:null;(a!==null?a.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Yd(t,r,a,n)&&(r=null),n||a===null?Kd(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):a.mustUseProperty?e[a.propertyName]=r===null?a.type===3?!1:"":r:(t=a.attributeName,n=a.attributeNamespace,r===null?e.removeAttribute(t):(a=a.type,r=a===3||a===4&&r===!0?"":""+r,n?e.setAttributeNS(n,t,r):e.setAttribute(t,r))))}var it=Wd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Cn=Symbol.for("react.element"),Yt=Symbol.for("react.portal"),Gt=Symbol.for("react.fragment"),ji=Symbol.for("react.strict_mode"),yl=Symbol.for("react.profiler"),rc=Symbol.for("react.provider"),nc=Symbol.for("react.context"),ki=Symbol.for("react.forward_ref"),xl=Symbol.for("react.suspense"),wl=Symbol.for("react.suspense_list"),Ni=Symbol.for("react.memo"),ot=Symbol.for("react.lazy"),ac=Symbol.for("react.offscreen"),Cs=Symbol.iterator;function zr(e){return e===null||typeof e!="object"?null:(e=Cs&&e[Cs]||e["@@iterator"],typeof e=="function"?e:null)}var K=Object.assign,Ha;function Fr(e){if(Ha===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);Ha=t&&t[1]||""}return`
`+Ha+e}var Wa=!1;function Qa(e,t){if(!e||Wa)return"";Wa=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var n=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){n=u}e.call(t.prototype)}else{try{throw Error()}catch(u){n=u}e()}}catch(u){if(u&&n&&typeof u.stack=="string"){for(var a=u.stack.split(`
`),i=n.stack.split(`
`),s=a.length-1,o=i.length-1;1<=s&&0<=o&&a[s]!==i[o];)o--;for(;1<=s&&0<=o;s--,o--)if(a[s]!==i[o]){if(s!==1||o!==1)do if(s--,o--,0>o||a[s]!==i[o]){var c=`
`+a[s].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=s&&0<=o);break}}}finally{Wa=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?Fr(e):""}function Gd(e){switch(e.tag){case 5:return Fr(e.type);case 16:return Fr("Lazy");case 13:return Fr("Suspense");case 19:return Fr("SuspenseList");case 0:case 2:case 15:return e=Qa(e.type,!1),e;case 11:return e=Qa(e.type.render,!1),e;case 1:return e=Qa(e.type,!0),e;default:return""}}function jl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Gt:return"Fragment";case Yt:return"Portal";case yl:return"Profiler";case ji:return"StrictMode";case xl:return"Suspense";case wl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case nc:return(e.displayName||"Context")+".Consumer";case rc:return(e._context.displayName||"Context")+".Provider";case ki:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ni:return t=e.displayName||null,t!==null?t:jl(e.type)||"Memo";case ot:t=e._payload,e=e._init;try{return jl(e(t))}catch{}}return null}function Xd(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return jl(t);case 8:return t===ji?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function St(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function lc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Jd(e){var t=lc(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var a=r.get,i=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(s){n=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function bn(e){e._valueTracker||(e._valueTracker=Jd(e))}function ic(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),n="";return e&&(n=lc(e)?e.checked?"true":"false":e.value),e=n,e!==r?(t.setValue(e),!0):!1}function Zn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function kl(e,t){var r=t.checked;return K({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function bs(e,t){var r=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;r=St(t.value!=null?t.value:r),e._wrapperState={initialChecked:n,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function sc(e,t){t=t.checked,t!=null&&wi(e,"checked",t,!1)}function Nl(e,t){sc(e,t);var r=St(t.value),n=t.type;if(r!=null)n==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Sl(e,t.type,r):t.hasOwnProperty("defaultValue")&&Sl(e,t.type,St(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Es(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function Sl(e,t,r){(t!=="number"||Zn(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Dr=Array.isArray;function sr(e,t,r,n){if(e=e.options,t){t={};for(var a=0;a<r.length;a++)t["$"+r[a]]=!0;for(r=0;r<e.length;r++)a=t.hasOwnProperty("$"+e[r].value),e[r].selected!==a&&(e[r].selected=a),a&&n&&(e[r].defaultSelected=!0)}else{for(r=""+St(r),t=null,a=0;a<e.length;a++){if(e[a].value===r){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function Cl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(N(91));return K({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function zs(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(N(92));if(Dr(r)){if(1<r.length)throw Error(N(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:St(r)}}function oc(e,t){var r=St(t.value),n=St(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),n!=null&&(e.defaultValue=""+n)}function Ps(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function cc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function bl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?cc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var En,uc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,n,a){MSApp.execUnsafeLocalFunction(function(){return e(t,r,n,a)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(En=En||document.createElement("div"),En.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=En.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Gr(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var $r={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Zd=["Webkit","ms","Moz","O"];Object.keys($r).forEach(function(e){Zd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),$r[t]=$r[e]})});function dc(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||$r.hasOwnProperty(e)&&$r[e]?(""+t).trim():t+"px"}function fc(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var n=r.indexOf("--")===0,a=dc(r,t[r],n);r==="float"&&(r="cssFloat"),n?e.setProperty(r,a):e[r]=a}}var ef=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function El(e,t){if(t){if(ef[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(N(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(N(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(N(61))}if(t.style!=null&&typeof t.style!="object")throw Error(N(62))}}function zl(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pl=null;function Si(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var _l=null,or=null,cr=null;function _s(e){if(e=xn(e)){if(typeof _l!="function")throw Error(N(280));var t=e.stateNode;t&&(t=Pa(t),_l(e.stateNode,e.type,t))}}function mc(e){or?cr?cr.push(e):cr=[e]:or=e}function pc(){if(or){var e=or,t=cr;if(cr=or=null,_s(e),t)for(e=0;e<t.length;e++)_s(t[e])}}function hc(e,t){return e(t)}function gc(){}var Ka=!1;function vc(e,t,r){if(Ka)return e(t,r);Ka=!0;try{return hc(e,t,r)}finally{Ka=!1,(or!==null||cr!==null)&&(gc(),pc())}}function Xr(e,t){var r=e.stateNode;if(r===null)return null;var n=Pa(r);if(n===null)return null;r=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(N(231,t,typeof r));return r}var Ll=!1;if(rt)try{var Pr={};Object.defineProperty(Pr,"passive",{get:function(){Ll=!0}}),window.addEventListener("test",Pr,Pr),window.removeEventListener("test",Pr,Pr)}catch{Ll=!1}function tf(e,t,r,n,a,i,s,o,c){var u=Array.prototype.slice.call(arguments,3);try{t.apply(r,u)}catch(m){this.onError(m)}}var Ur=!1,ea=null,ta=!1,Ml=null,rf={onError:function(e){Ur=!0,ea=e}};function nf(e,t,r,n,a,i,s,o,c){Ur=!1,ea=null,tf.apply(rf,arguments)}function af(e,t,r,n,a,i,s,o,c){if(nf.apply(this,arguments),Ur){if(Ur){var u=ea;Ur=!1,ea=null}else throw Error(N(198));ta||(ta=!0,Ml=u)}}function Qt(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function yc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ls(e){if(Qt(e)!==e)throw Error(N(188))}function lf(e){var t=e.alternate;if(!t){if(t=Qt(e),t===null)throw Error(N(188));return t!==e?null:e}for(var r=e,n=t;;){var a=r.return;if(a===null)break;var i=a.alternate;if(i===null){if(n=a.return,n!==null){r=n;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===r)return Ls(a),e;if(i===n)return Ls(a),t;i=i.sibling}throw Error(N(188))}if(r.return!==n.return)r=a,n=i;else{for(var s=!1,o=a.child;o;){if(o===r){s=!0,r=a,n=i;break}if(o===n){s=!0,n=a,r=i;break}o=o.sibling}if(!s){for(o=i.child;o;){if(o===r){s=!0,r=i,n=a;break}if(o===n){s=!0,n=i,r=a;break}o=o.sibling}if(!s)throw Error(N(189))}}if(r.alternate!==n)throw Error(N(190))}if(r.tag!==3)throw Error(N(188));return r.stateNode.current===r?e:t}function xc(e){return e=lf(e),e!==null?wc(e):null}function wc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=wc(e);if(t!==null)return t;e=e.sibling}return null}var jc=Se.unstable_scheduleCallback,Ms=Se.unstable_cancelCallback,sf=Se.unstable_shouldYield,of=Se.unstable_requestPaint,G=Se.unstable_now,cf=Se.unstable_getCurrentPriorityLevel,Ci=Se.unstable_ImmediatePriority,kc=Se.unstable_UserBlockingPriority,ra=Se.unstable_NormalPriority,uf=Se.unstable_LowPriority,Nc=Se.unstable_IdlePriority,Ca=null,qe=null;function df(e){if(qe&&typeof qe.onCommitFiberRoot=="function")try{qe.onCommitFiberRoot(Ca,e,void 0,(e.current.flags&128)===128)}catch{}}var Ae=Math.clz32?Math.clz32:pf,ff=Math.log,mf=Math.LN2;function pf(e){return e>>>=0,e===0?32:31-(ff(e)/mf|0)|0}var zn=64,Pn=4194304;function Ir(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function na(e,t){var r=e.pendingLanes;if(r===0)return 0;var n=0,a=e.suspendedLanes,i=e.pingedLanes,s=r&268435455;if(s!==0){var o=s&~a;o!==0?n=Ir(o):(i&=s,i!==0&&(n=Ir(i)))}else s=r&~a,s!==0?n=Ir(s):i!==0&&(n=Ir(i));if(n===0)return 0;if(t!==0&&t!==n&&!(t&a)&&(a=n&-n,i=t&-t,a>=i||a===16&&(i&4194240)!==0))return t;if(n&4&&(n|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)r=31-Ae(t),a=1<<r,n|=e[r],t&=~a;return n}function hf(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gf(e,t){for(var r=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes;0<i;){var s=31-Ae(i),o=1<<s,c=a[s];c===-1?(!(o&r)||o&n)&&(a[s]=hf(o,t)):c<=t&&(e.expiredLanes|=o),i&=~o}}function Ol(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Sc(){var e=zn;return zn<<=1,!(zn&4194240)&&(zn=64),e}function qa(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function vn(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ae(t),e[t]=r}function vf(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<r;){var a=31-Ae(r),i=1<<a;t[a]=0,n[a]=-1,e[a]=-1,r&=~i}}function bi(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var n=31-Ae(r),a=1<<n;a&t|e[n]&t&&(e[n]|=t),r&=~a}}var A=0;function Cc(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var bc,Ei,Ec,zc,Pc,Rl=!1,_n=[],ht=null,gt=null,vt=null,Jr=new Map,Zr=new Map,ut=[],yf="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Os(e,t){switch(e){case"focusin":case"focusout":ht=null;break;case"dragenter":case"dragleave":gt=null;break;case"mouseover":case"mouseout":vt=null;break;case"pointerover":case"pointerout":Jr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zr.delete(t.pointerId)}}function _r(e,t,r,n,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:r,eventSystemFlags:n,nativeEvent:i,targetContainers:[a]},t!==null&&(t=xn(t),t!==null&&Ei(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function xf(e,t,r,n,a){switch(t){case"focusin":return ht=_r(ht,e,t,r,n,a),!0;case"dragenter":return gt=_r(gt,e,t,r,n,a),!0;case"mouseover":return vt=_r(vt,e,t,r,n,a),!0;case"pointerover":var i=a.pointerId;return Jr.set(i,_r(Jr.get(i)||null,e,t,r,n,a)),!0;case"gotpointercapture":return i=a.pointerId,Zr.set(i,_r(Zr.get(i)||null,e,t,r,n,a)),!0}return!1}function _c(e){var t=Tt(e.target);if(t!==null){var r=Qt(t);if(r!==null){if(t=r.tag,t===13){if(t=yc(r),t!==null){e.blockedOn=t,Pc(e.priority,function(){Ec(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Vn(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=Tl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var n=new r.constructor(r.type,r);Pl=n,r.target.dispatchEvent(n),Pl=null}else return t=xn(r),t!==null&&Ei(t),e.blockedOn=r,!1;t.shift()}return!0}function Rs(e,t,r){Vn(e)&&r.delete(t)}function wf(){Rl=!1,ht!==null&&Vn(ht)&&(ht=null),gt!==null&&Vn(gt)&&(gt=null),vt!==null&&Vn(vt)&&(vt=null),Jr.forEach(Rs),Zr.forEach(Rs)}function Lr(e,t){e.blockedOn===t&&(e.blockedOn=null,Rl||(Rl=!0,Se.unstable_scheduleCallback(Se.unstable_NormalPriority,wf)))}function en(e){function t(a){return Lr(a,e)}if(0<_n.length){Lr(_n[0],e);for(var r=1;r<_n.length;r++){var n=_n[r];n.blockedOn===e&&(n.blockedOn=null)}}for(ht!==null&&Lr(ht,e),gt!==null&&Lr(gt,e),vt!==null&&Lr(vt,e),Jr.forEach(t),Zr.forEach(t),r=0;r<ut.length;r++)n=ut[r],n.blockedOn===e&&(n.blockedOn=null);for(;0<ut.length&&(r=ut[0],r.blockedOn===null);)_c(r),r.blockedOn===null&&ut.shift()}var ur=it.ReactCurrentBatchConfig,aa=!0;function jf(e,t,r,n){var a=A,i=ur.transition;ur.transition=null;try{A=1,zi(e,t,r,n)}finally{A=a,ur.transition=i}}function kf(e,t,r,n){var a=A,i=ur.transition;ur.transition=null;try{A=4,zi(e,t,r,n)}finally{A=a,ur.transition=i}}function zi(e,t,r,n){if(aa){var a=Tl(e,t,r,n);if(a===null)al(e,t,n,la,r),Os(e,n);else if(xf(a,e,t,r,n))n.stopPropagation();else if(Os(e,n),t&4&&-1<yf.indexOf(e)){for(;a!==null;){var i=xn(a);if(i!==null&&bc(i),i=Tl(e,t,r,n),i===null&&al(e,t,n,la,r),i===a)break;a=i}a!==null&&n.stopPropagation()}else al(e,t,n,null,r)}}var la=null;function Tl(e,t,r,n){if(la=null,e=Si(n),e=Tt(e),e!==null)if(t=Qt(e),t===null)e=null;else if(r=t.tag,r===13){if(e=yc(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return la=e,null}function Lc(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(cf()){case Ci:return 1;case kc:return 4;case ra:case uf:return 16;case Nc:return 536870912;default:return 16}default:return 16}}var ft=null,Pi=null,Hn=null;function Mc(){if(Hn)return Hn;var e,t=Pi,r=t.length,n,a="value"in ft?ft.value:ft.textContent,i=a.length;for(e=0;e<r&&t[e]===a[e];e++);var s=r-e;for(n=1;n<=s&&t[r-n]===a[i-n];n++);return Hn=a.slice(e,1<n?1-n:void 0)}function Wn(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ln(){return!0}function Ts(){return!1}function be(e){function t(r,n,a,i,s){this._reactName=r,this._targetInst=a,this.type=n,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(r=e[o],this[o]=r?r(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ln:Ts,this.isPropagationStopped=Ts,this}return K(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Ln)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Ln)},persist:function(){},isPersistent:Ln}),t}var kr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_i=be(kr),yn=K({},kr,{view:0,detail:0}),Nf=be(yn),Ya,Ga,Mr,ba=K({},yn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Li,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Mr&&(Mr&&e.type==="mousemove"?(Ya=e.screenX-Mr.screenX,Ga=e.screenY-Mr.screenY):Ga=Ya=0,Mr=e),Ya)},movementY:function(e){return"movementY"in e?e.movementY:Ga}}),Fs=be(ba),Sf=K({},ba,{dataTransfer:0}),Cf=be(Sf),bf=K({},yn,{relatedTarget:0}),Xa=be(bf),Ef=K({},kr,{animationName:0,elapsedTime:0,pseudoElement:0}),zf=be(Ef),Pf=K({},kr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),_f=be(Pf),Lf=K({},kr,{data:0}),Ds=be(Lf),Mf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Of={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Rf={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Tf(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Rf[e])?!!t[e]:!1}function Li(){return Tf}var Ff=K({},yn,{key:function(e){if(e.key){var t=Mf[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Wn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Of[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Li,charCode:function(e){return e.type==="keypress"?Wn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Wn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Df=be(Ff),If=K({},ba,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Is=be(If),Af=K({},yn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Li}),$f=be(Af),Uf=K({},kr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Bf=be(Uf),Vf=K({},ba,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Hf=be(Vf),Wf=[9,13,27,32],Mi=rt&&"CompositionEvent"in window,Br=null;rt&&"documentMode"in document&&(Br=document.documentMode);var Qf=rt&&"TextEvent"in window&&!Br,Oc=rt&&(!Mi||Br&&8<Br&&11>=Br),As=" ",$s=!1;function Rc(e,t){switch(e){case"keyup":return Wf.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Tc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Xt=!1;function Kf(e,t){switch(e){case"compositionend":return Tc(t);case"keypress":return t.which!==32?null:($s=!0,As);case"textInput":return e=t.data,e===As&&$s?null:e;default:return null}}function qf(e,t){if(Xt)return e==="compositionend"||!Mi&&Rc(e,t)?(e=Mc(),Hn=Pi=ft=null,Xt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Oc&&t.locale!=="ko"?null:t.data;default:return null}}var Yf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Us(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Yf[e.type]:t==="textarea"}function Fc(e,t,r,n){mc(n),t=ia(t,"onChange"),0<t.length&&(r=new _i("onChange","change",null,r,n),e.push({event:r,listeners:t}))}var Vr=null,tn=null;function Gf(e){Kc(e,0)}function Ea(e){var t=er(e);if(ic(t))return e}function Xf(e,t){if(e==="change")return t}var Dc=!1;if(rt){var Ja;if(rt){var Za="oninput"in document;if(!Za){var Bs=document.createElement("div");Bs.setAttribute("oninput","return;"),Za=typeof Bs.oninput=="function"}Ja=Za}else Ja=!1;Dc=Ja&&(!document.documentMode||9<document.documentMode)}function Vs(){Vr&&(Vr.detachEvent("onpropertychange",Ic),tn=Vr=null)}function Ic(e){if(e.propertyName==="value"&&Ea(tn)){var t=[];Fc(t,tn,e,Si(e)),vc(Gf,t)}}function Jf(e,t,r){e==="focusin"?(Vs(),Vr=t,tn=r,Vr.attachEvent("onpropertychange",Ic)):e==="focusout"&&Vs()}function Zf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ea(tn)}function em(e,t){if(e==="click")return Ea(t)}function tm(e,t){if(e==="input"||e==="change")return Ea(t)}function rm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ue=typeof Object.is=="function"?Object.is:rm;function rn(e,t){if(Ue(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var a=r[n];if(!vl.call(t,a)||!Ue(e[a],t[a]))return!1}return!0}function Hs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ws(e,t){var r=Hs(e);e=0;for(var n;r;){if(r.nodeType===3){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=Hs(r)}}function Ac(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ac(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function $c(){for(var e=window,t=Zn();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=Zn(e.document)}return t}function Oi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function nm(e){var t=$c(),r=e.focusedElem,n=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&Ac(r.ownerDocument.documentElement,r)){if(n!==null&&Oi(r)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=r.textContent.length,i=Math.min(n.start,a);n=n.end===void 0?i:Math.min(n.end,a),!e.extend&&i>n&&(a=n,n=i,i=a),a=Ws(r,i);var s=Ws(r,n);a&&s&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),i>n?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var am=rt&&"documentMode"in document&&11>=document.documentMode,Jt=null,Fl=null,Hr=null,Dl=!1;function Qs(e,t,r){var n=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Dl||Jt==null||Jt!==Zn(n)||(n=Jt,"selectionStart"in n&&Oi(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Hr&&rn(Hr,n)||(Hr=n,n=ia(Fl,"onSelect"),0<n.length&&(t=new _i("onSelect","select",null,t,r),e.push({event:t,listeners:n}),t.target=Jt)))}function Mn(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var Zt={animationend:Mn("Animation","AnimationEnd"),animationiteration:Mn("Animation","AnimationIteration"),animationstart:Mn("Animation","AnimationStart"),transitionend:Mn("Transition","TransitionEnd")},el={},Uc={};rt&&(Uc=document.createElement("div").style,"AnimationEvent"in window||(delete Zt.animationend.animation,delete Zt.animationiteration.animation,delete Zt.animationstart.animation),"TransitionEvent"in window||delete Zt.transitionend.transition);function za(e){if(el[e])return el[e];if(!Zt[e])return e;var t=Zt[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in Uc)return el[e]=t[r];return e}var Bc=za("animationend"),Vc=za("animationiteration"),Hc=za("animationstart"),Wc=za("transitionend"),Qc=new Map,Ks="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function bt(e,t){Qc.set(e,t),Wt(t,[e])}for(var tl=0;tl<Ks.length;tl++){var rl=Ks[tl],lm=rl.toLowerCase(),im=rl[0].toUpperCase()+rl.slice(1);bt(lm,"on"+im)}bt(Bc,"onAnimationEnd");bt(Vc,"onAnimationIteration");bt(Hc,"onAnimationStart");bt("dblclick","onDoubleClick");bt("focusin","onFocus");bt("focusout","onBlur");bt(Wc,"onTransitionEnd");mr("onMouseEnter",["mouseout","mouseover"]);mr("onMouseLeave",["mouseout","mouseover"]);mr("onPointerEnter",["pointerout","pointerover"]);mr("onPointerLeave",["pointerout","pointerover"]);Wt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Wt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Wt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Wt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Wt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Wt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ar="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sm=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ar));function qs(e,t,r){var n=e.type||"unknown-event";e.currentTarget=r,af(n,t,void 0,e),e.currentTarget=null}function Kc(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var n=e[r],a=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var s=n.length-1;0<=s;s--){var o=n[s],c=o.instance,u=o.currentTarget;if(o=o.listener,c!==i&&a.isPropagationStopped())break e;qs(a,o,u),i=c}else for(s=0;s<n.length;s++){if(o=n[s],c=o.instance,u=o.currentTarget,o=o.listener,c!==i&&a.isPropagationStopped())break e;qs(a,o,u),i=c}}}if(ta)throw e=Ml,ta=!1,Ml=null,e}function U(e,t){var r=t[Bl];r===void 0&&(r=t[Bl]=new Set);var n=e+"__bubble";r.has(n)||(qc(t,e,2,!1),r.add(n))}function nl(e,t,r){var n=0;t&&(n|=4),qc(r,e,n,t)}var On="_reactListening"+Math.random().toString(36).slice(2);function nn(e){if(!e[On]){e[On]=!0,tc.forEach(function(r){r!=="selectionchange"&&(sm.has(r)||nl(r,!1,e),nl(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[On]||(t[On]=!0,nl("selectionchange",!1,t))}}function qc(e,t,r,n){switch(Lc(t)){case 1:var a=jf;break;case 4:a=kf;break;default:a=zi}r=a.bind(null,t,r,e),a=void 0,!Ll||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,r,{capture:!0,passive:a}):e.addEventListener(t,r,!0):a!==void 0?e.addEventListener(t,r,{passive:a}):e.addEventListener(t,r,!1)}function al(e,t,r,n,a){var i=n;if(!(t&1)&&!(t&2)&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var o=n.stateNode.containerInfo;if(o===a||o.nodeType===8&&o.parentNode===a)break;if(s===4)for(s=n.return;s!==null;){var c=s.tag;if((c===3||c===4)&&(c=s.stateNode.containerInfo,c===a||c.nodeType===8&&c.parentNode===a))return;s=s.return}for(;o!==null;){if(s=Tt(o),s===null)return;if(c=s.tag,c===5||c===6){n=i=s;continue e}o=o.parentNode}}n=n.return}vc(function(){var u=i,m=Si(r),d=[];e:{var p=Qc.get(e);if(p!==void 0){var y=_i,v=e;switch(e){case"keypress":if(Wn(r)===0)break e;case"keydown":case"keyup":y=Df;break;case"focusin":v="focus",y=Xa;break;case"focusout":v="blur",y=Xa;break;case"beforeblur":case"afterblur":y=Xa;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Fs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Cf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=$f;break;case Bc:case Vc:case Hc:y=zf;break;case Wc:y=Bf;break;case"scroll":y=Nf;break;case"wheel":y=Hf;break;case"copy":case"cut":case"paste":y=_f;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Is}var w=(t&4)!==0,C=!w&&e==="scroll",h=w?p!==null?p+"Capture":null:p;w=[];for(var f=u,g;f!==null;){g=f;var j=g.stateNode;if(g.tag===5&&j!==null&&(g=j,h!==null&&(j=Xr(f,h),j!=null&&w.push(an(f,j,g)))),C)break;f=f.return}0<w.length&&(p=new y(p,v,null,r,m),d.push({event:p,listeners:w}))}}if(!(t&7)){e:{if(p=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",p&&r!==Pl&&(v=r.relatedTarget||r.fromElement)&&(Tt(v)||v[nt]))break e;if((y||p)&&(p=m.window===m?m:(p=m.ownerDocument)?p.defaultView||p.parentWindow:window,y?(v=r.relatedTarget||r.toElement,y=u,v=v?Tt(v):null,v!==null&&(C=Qt(v),v!==C||v.tag!==5&&v.tag!==6)&&(v=null)):(y=null,v=u),y!==v)){if(w=Fs,j="onMouseLeave",h="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(w=Is,j="onPointerLeave",h="onPointerEnter",f="pointer"),C=y==null?p:er(y),g=v==null?p:er(v),p=new w(j,f+"leave",y,r,m),p.target=C,p.relatedTarget=g,j=null,Tt(m)===u&&(w=new w(h,f+"enter",v,r,m),w.target=g,w.relatedTarget=C,j=w),C=j,y&&v)t:{for(w=y,h=v,f=0,g=w;g;g=qt(g))f++;for(g=0,j=h;j;j=qt(j))g++;for(;0<f-g;)w=qt(w),f--;for(;0<g-f;)h=qt(h),g--;for(;f--;){if(w===h||h!==null&&w===h.alternate)break t;w=qt(w),h=qt(h)}w=null}else w=null;y!==null&&Ys(d,p,y,w,!1),v!==null&&C!==null&&Ys(d,C,v,w,!0)}}e:{if(p=u?er(u):window,y=p.nodeName&&p.nodeName.toLowerCase(),y==="select"||y==="input"&&p.type==="file")var k=Xf;else if(Us(p))if(Dc)k=tm;else{k=Zf;var b=Jf}else(y=p.nodeName)&&y.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(k=em);if(k&&(k=k(e,u))){Fc(d,k,r,m);break e}b&&b(e,p,u),e==="focusout"&&(b=p._wrapperState)&&b.controlled&&p.type==="number"&&Sl(p,"number",p.value)}switch(b=u?er(u):window,e){case"focusin":(Us(b)||b.contentEditable==="true")&&(Jt=b,Fl=u,Hr=null);break;case"focusout":Hr=Fl=Jt=null;break;case"mousedown":Dl=!0;break;case"contextmenu":case"mouseup":case"dragend":Dl=!1,Qs(d,r,m);break;case"selectionchange":if(am)break;case"keydown":case"keyup":Qs(d,r,m)}var E;if(Mi)e:{switch(e){case"compositionstart":var _="onCompositionStart";break e;case"compositionend":_="onCompositionEnd";break e;case"compositionupdate":_="onCompositionUpdate";break e}_=void 0}else Xt?Rc(e,r)&&(_="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(_="onCompositionStart");_&&(Oc&&r.locale!=="ko"&&(Xt||_!=="onCompositionStart"?_==="onCompositionEnd"&&Xt&&(E=Mc()):(ft=m,Pi="value"in ft?ft.value:ft.textContent,Xt=!0)),b=ia(u,_),0<b.length&&(_=new Ds(_,e,null,r,m),d.push({event:_,listeners:b}),E?_.data=E:(E=Tc(r),E!==null&&(_.data=E)))),(E=Qf?Kf(e,r):qf(e,r))&&(u=ia(u,"onBeforeInput"),0<u.length&&(m=new Ds("onBeforeInput","beforeinput",null,r,m),d.push({event:m,listeners:u}),m.data=E))}Kc(d,t)})}function an(e,t,r){return{instance:e,listener:t,currentTarget:r}}function ia(e,t){for(var r=t+"Capture",n=[];e!==null;){var a=e,i=a.stateNode;a.tag===5&&i!==null&&(a=i,i=Xr(e,r),i!=null&&n.unshift(an(e,i,a)),i=Xr(e,t),i!=null&&n.push(an(e,i,a))),e=e.return}return n}function qt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ys(e,t,r,n,a){for(var i=t._reactName,s=[];r!==null&&r!==n;){var o=r,c=o.alternate,u=o.stateNode;if(c!==null&&c===n)break;o.tag===5&&u!==null&&(o=u,a?(c=Xr(r,i),c!=null&&s.unshift(an(r,c,o))):a||(c=Xr(r,i),c!=null&&s.push(an(r,c,o)))),r=r.return}s.length!==0&&e.push({event:t,listeners:s})}var om=/\r\n?/g,cm=/\u0000|\uFFFD/g;function Gs(e){return(typeof e=="string"?e:""+e).replace(om,`
`).replace(cm,"")}function Rn(e,t,r){if(t=Gs(t),Gs(e)!==t&&r)throw Error(N(425))}function sa(){}var Il=null,Al=null;function $l(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ul=typeof setTimeout=="function"?setTimeout:void 0,um=typeof clearTimeout=="function"?clearTimeout:void 0,Xs=typeof Promise=="function"?Promise:void 0,dm=typeof queueMicrotask=="function"?queueMicrotask:typeof Xs<"u"?function(e){return Xs.resolve(null).then(e).catch(fm)}:Ul;function fm(e){setTimeout(function(){throw e})}function ll(e,t){var r=t,n=0;do{var a=r.nextSibling;if(e.removeChild(r),a&&a.nodeType===8)if(r=a.data,r==="/$"){if(n===0){e.removeChild(a),en(t);return}n--}else r!=="$"&&r!=="$?"&&r!=="$!"||n++;r=a}while(r);en(t)}function yt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Js(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var Nr=Math.random().toString(36).slice(2),Ke="__reactFiber$"+Nr,ln="__reactProps$"+Nr,nt="__reactContainer$"+Nr,Bl="__reactEvents$"+Nr,mm="__reactListeners$"+Nr,pm="__reactHandles$"+Nr;function Tt(e){var t=e[Ke];if(t)return t;for(var r=e.parentNode;r;){if(t=r[nt]||r[Ke]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=Js(e);e!==null;){if(r=e[Ke])return r;e=Js(e)}return t}e=r,r=e.parentNode}return null}function xn(e){return e=e[Ke]||e[nt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function er(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(N(33))}function Pa(e){return e[ln]||null}var Vl=[],tr=-1;function Et(e){return{current:e}}function B(e){0>tr||(e.current=Vl[tr],Vl[tr]=null,tr--)}function $(e,t){tr++,Vl[tr]=e.current,e.current=t}var Ct={},ue=Et(Ct),ye=Et(!1),$t=Ct;function pr(e,t){var r=e.type.contextTypes;if(!r)return Ct;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var a={},i;for(i in r)a[i]=t[i];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function xe(e){return e=e.childContextTypes,e!=null}function oa(){B(ye),B(ue)}function Zs(e,t,r){if(ue.current!==Ct)throw Error(N(168));$(ue,t),$(ye,r)}function Yc(e,t,r){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return r;n=n.getChildContext();for(var a in n)if(!(a in t))throw Error(N(108,Xd(e)||"Unknown",a));return K({},r,n)}function ca(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ct,$t=ue.current,$(ue,e),$(ye,ye.current),!0}function eo(e,t,r){var n=e.stateNode;if(!n)throw Error(N(169));r?(e=Yc(e,t,$t),n.__reactInternalMemoizedMergedChildContext=e,B(ye),B(ue),$(ue,e)):B(ye),$(ye,r)}var Je=null,_a=!1,il=!1;function Gc(e){Je===null?Je=[e]:Je.push(e)}function hm(e){_a=!0,Gc(e)}function zt(){if(!il&&Je!==null){il=!0;var e=0,t=A;try{var r=Je;for(A=1;e<r.length;e++){var n=r[e];do n=n(!0);while(n!==null)}Je=null,_a=!1}catch(a){throw Je!==null&&(Je=Je.slice(e+1)),jc(Ci,zt),a}finally{A=t,il=!1}}return null}var rr=[],nr=0,ua=null,da=0,ze=[],Pe=0,Ut=null,Ze=1,et="";function Ot(e,t){rr[nr++]=da,rr[nr++]=ua,ua=e,da=t}function Xc(e,t,r){ze[Pe++]=Ze,ze[Pe++]=et,ze[Pe++]=Ut,Ut=e;var n=Ze;e=et;var a=32-Ae(n)-1;n&=~(1<<a),r+=1;var i=32-Ae(t)+a;if(30<i){var s=a-a%5;i=(n&(1<<s)-1).toString(32),n>>=s,a-=s,Ze=1<<32-Ae(t)+a|r<<a|n,et=i+e}else Ze=1<<i|r<<a|n,et=e}function Ri(e){e.return!==null&&(Ot(e,1),Xc(e,1,0))}function Ti(e){for(;e===ua;)ua=rr[--nr],rr[nr]=null,da=rr[--nr],rr[nr]=null;for(;e===Ut;)Ut=ze[--Pe],ze[Pe]=null,et=ze[--Pe],ze[Pe]=null,Ze=ze[--Pe],ze[Pe]=null}var Ne=null,ke=null,V=!1,Ie=null;function Jc(e,t){var r=_e(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function to(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ne=e,ke=yt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ne=e,ke=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=Ut!==null?{id:Ze,overflow:et}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=_e(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,Ne=e,ke=null,!0):!1;default:return!1}}function Hl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Wl(e){if(V){var t=ke;if(t){var r=t;if(!to(e,t)){if(Hl(e))throw Error(N(418));t=yt(r.nextSibling);var n=Ne;t&&to(e,t)?Jc(n,r):(e.flags=e.flags&-4097|2,V=!1,Ne=e)}}else{if(Hl(e))throw Error(N(418));e.flags=e.flags&-4097|2,V=!1,Ne=e}}}function ro(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ne=e}function Tn(e){if(e!==Ne)return!1;if(!V)return ro(e),V=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!$l(e.type,e.memoizedProps)),t&&(t=ke)){if(Hl(e))throw Zc(),Error(N(418));for(;t;)Jc(e,t),t=yt(t.nextSibling)}if(ro(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(N(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){ke=yt(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}ke=null}}else ke=Ne?yt(e.stateNode.nextSibling):null;return!0}function Zc(){for(var e=ke;e;)e=yt(e.nextSibling)}function hr(){ke=Ne=null,V=!1}function Fi(e){Ie===null?Ie=[e]:Ie.push(e)}var gm=it.ReactCurrentBatchConfig;function Or(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(N(309));var n=r.stateNode}if(!n)throw Error(N(147,e));var a=n,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(s){var o=a.refs;s===null?delete o[i]:o[i]=s},t._stringRef=i,t)}if(typeof e!="string")throw Error(N(284));if(!r._owner)throw Error(N(290,e))}return e}function Fn(e,t){throw e=Object.prototype.toString.call(t),Error(N(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function no(e){var t=e._init;return t(e._payload)}function eu(e){function t(h,f){if(e){var g=h.deletions;g===null?(h.deletions=[f],h.flags|=16):g.push(f)}}function r(h,f){if(!e)return null;for(;f!==null;)t(h,f),f=f.sibling;return null}function n(h,f){for(h=new Map;f!==null;)f.key!==null?h.set(f.key,f):h.set(f.index,f),f=f.sibling;return h}function a(h,f){return h=kt(h,f),h.index=0,h.sibling=null,h}function i(h,f,g){return h.index=g,e?(g=h.alternate,g!==null?(g=g.index,g<f?(h.flags|=2,f):g):(h.flags|=2,f)):(h.flags|=1048576,f)}function s(h){return e&&h.alternate===null&&(h.flags|=2),h}function o(h,f,g,j){return f===null||f.tag!==6?(f=ml(g,h.mode,j),f.return=h,f):(f=a(f,g),f.return=h,f)}function c(h,f,g,j){var k=g.type;return k===Gt?m(h,f,g.props.children,j,g.key):f!==null&&(f.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===ot&&no(k)===f.type)?(j=a(f,g.props),j.ref=Or(h,f,g),j.return=h,j):(j=Jn(g.type,g.key,g.props,null,h.mode,j),j.ref=Or(h,f,g),j.return=h,j)}function u(h,f,g,j){return f===null||f.tag!==4||f.stateNode.containerInfo!==g.containerInfo||f.stateNode.implementation!==g.implementation?(f=pl(g,h.mode,j),f.return=h,f):(f=a(f,g.children||[]),f.return=h,f)}function m(h,f,g,j,k){return f===null||f.tag!==7?(f=At(g,h.mode,j,k),f.return=h,f):(f=a(f,g),f.return=h,f)}function d(h,f,g){if(typeof f=="string"&&f!==""||typeof f=="number")return f=ml(""+f,h.mode,g),f.return=h,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Cn:return g=Jn(f.type,f.key,f.props,null,h.mode,g),g.ref=Or(h,null,f),g.return=h,g;case Yt:return f=pl(f,h.mode,g),f.return=h,f;case ot:var j=f._init;return d(h,j(f._payload),g)}if(Dr(f)||zr(f))return f=At(f,h.mode,g,null),f.return=h,f;Fn(h,f)}return null}function p(h,f,g,j){var k=f!==null?f.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return k!==null?null:o(h,f,""+g,j);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Cn:return g.key===k?c(h,f,g,j):null;case Yt:return g.key===k?u(h,f,g,j):null;case ot:return k=g._init,p(h,f,k(g._payload),j)}if(Dr(g)||zr(g))return k!==null?null:m(h,f,g,j,null);Fn(h,g)}return null}function y(h,f,g,j,k){if(typeof j=="string"&&j!==""||typeof j=="number")return h=h.get(g)||null,o(f,h,""+j,k);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case Cn:return h=h.get(j.key===null?g:j.key)||null,c(f,h,j,k);case Yt:return h=h.get(j.key===null?g:j.key)||null,u(f,h,j,k);case ot:var b=j._init;return y(h,f,g,b(j._payload),k)}if(Dr(j)||zr(j))return h=h.get(g)||null,m(f,h,j,k,null);Fn(f,j)}return null}function v(h,f,g,j){for(var k=null,b=null,E=f,_=f=0,D=null;E!==null&&_<g.length;_++){E.index>_?(D=E,E=null):D=E.sibling;var O=p(h,E,g[_],j);if(O===null){E===null&&(E=D);break}e&&E&&O.alternate===null&&t(h,E),f=i(O,f,_),b===null?k=O:b.sibling=O,b=O,E=D}if(_===g.length)return r(h,E),V&&Ot(h,_),k;if(E===null){for(;_<g.length;_++)E=d(h,g[_],j),E!==null&&(f=i(E,f,_),b===null?k=E:b.sibling=E,b=E);return V&&Ot(h,_),k}for(E=n(h,E);_<g.length;_++)D=y(E,h,_,g[_],j),D!==null&&(e&&D.alternate!==null&&E.delete(D.key===null?_:D.key),f=i(D,f,_),b===null?k=D:b.sibling=D,b=D);return e&&E.forEach(function(H){return t(h,H)}),V&&Ot(h,_),k}function w(h,f,g,j){var k=zr(g);if(typeof k!="function")throw Error(N(150));if(g=k.call(g),g==null)throw Error(N(151));for(var b=k=null,E=f,_=f=0,D=null,O=g.next();E!==null&&!O.done;_++,O=g.next()){E.index>_?(D=E,E=null):D=E.sibling;var H=p(h,E,O.value,j);if(H===null){E===null&&(E=D);break}e&&E&&H.alternate===null&&t(h,E),f=i(H,f,_),b===null?k=H:b.sibling=H,b=H,E=D}if(O.done)return r(h,E),V&&Ot(h,_),k;if(E===null){for(;!O.done;_++,O=g.next())O=d(h,O.value,j),O!==null&&(f=i(O,f,_),b===null?k=O:b.sibling=O,b=O);return V&&Ot(h,_),k}for(E=n(h,E);!O.done;_++,O=g.next())O=y(E,h,_,O.value,j),O!==null&&(e&&O.alternate!==null&&E.delete(O.key===null?_:O.key),f=i(O,f,_),b===null?k=O:b.sibling=O,b=O);return e&&E.forEach(function(Ee){return t(h,Ee)}),V&&Ot(h,_),k}function C(h,f,g,j){if(typeof g=="object"&&g!==null&&g.type===Gt&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Cn:e:{for(var k=g.key,b=f;b!==null;){if(b.key===k){if(k=g.type,k===Gt){if(b.tag===7){r(h,b.sibling),f=a(b,g.props.children),f.return=h,h=f;break e}}else if(b.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===ot&&no(k)===b.type){r(h,b.sibling),f=a(b,g.props),f.ref=Or(h,b,g),f.return=h,h=f;break e}r(h,b);break}else t(h,b);b=b.sibling}g.type===Gt?(f=At(g.props.children,h.mode,j,g.key),f.return=h,h=f):(j=Jn(g.type,g.key,g.props,null,h.mode,j),j.ref=Or(h,f,g),j.return=h,h=j)}return s(h);case Yt:e:{for(b=g.key;f!==null;){if(f.key===b)if(f.tag===4&&f.stateNode.containerInfo===g.containerInfo&&f.stateNode.implementation===g.implementation){r(h,f.sibling),f=a(f,g.children||[]),f.return=h,h=f;break e}else{r(h,f);break}else t(h,f);f=f.sibling}f=pl(g,h.mode,j),f.return=h,h=f}return s(h);case ot:return b=g._init,C(h,f,b(g._payload),j)}if(Dr(g))return v(h,f,g,j);if(zr(g))return w(h,f,g,j);Fn(h,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,f!==null&&f.tag===6?(r(h,f.sibling),f=a(f,g),f.return=h,h=f):(r(h,f),f=ml(g,h.mode,j),f.return=h,h=f),s(h)):r(h,f)}return C}var gr=eu(!0),tu=eu(!1),fa=Et(null),ma=null,ar=null,Di=null;function Ii(){Di=ar=ma=null}function Ai(e){var t=fa.current;B(fa),e._currentValue=t}function Ql(e,t,r){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===r)break;e=e.return}}function dr(e,t){ma=e,Di=ar=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ve=!0),e.firstContext=null)}function Me(e){var t=e._currentValue;if(Di!==e)if(e={context:e,memoizedValue:t,next:null},ar===null){if(ma===null)throw Error(N(308));ar=e,ma.dependencies={lanes:0,firstContext:e}}else ar=ar.next=e;return t}var Ft=null;function $i(e){Ft===null?Ft=[e]:Ft.push(e)}function ru(e,t,r,n){var a=t.interleaved;return a===null?(r.next=r,$i(t)):(r.next=a.next,a.next=r),t.interleaved=r,at(e,n)}function at(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var ct=!1;function Ui(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function nu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function tt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function xt(e,t,r){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,F&2){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,at(e,r)}return a=n.interleaved,a===null?(t.next=t,$i(n)):(t.next=a.next,a.next=t),n.interleaved=t,at(e,r)}function Qn(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,bi(e,r)}}function ao(e,t){var r=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,r===n)){var a=null,i=null;if(r=r.firstBaseUpdate,r!==null){do{var s={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};i===null?a=i=s:i=i.next=s,r=r.next}while(r!==null);i===null?a=i=t:i=i.next=t}else a=i=t;r={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:n.shared,effects:n.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function pa(e,t,r,n){var a=e.updateQueue;ct=!1;var i=a.firstBaseUpdate,s=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var c=o,u=c.next;c.next=null,s===null?i=u:s.next=u,s=c;var m=e.alternate;m!==null&&(m=m.updateQueue,o=m.lastBaseUpdate,o!==s&&(o===null?m.firstBaseUpdate=u:o.next=u,m.lastBaseUpdate=c))}if(i!==null){var d=a.baseState;s=0,m=u=c=null,o=i;do{var p=o.lane,y=o.eventTime;if((n&p)===p){m!==null&&(m=m.next={eventTime:y,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var v=e,w=o;switch(p=t,y=r,w.tag){case 1:if(v=w.payload,typeof v=="function"){d=v.call(y,d,p);break e}d=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=w.payload,p=typeof v=="function"?v.call(y,d,p):v,p==null)break e;d=K({},d,p);break e;case 2:ct=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,p=a.effects,p===null?a.effects=[o]:p.push(o))}else y={eventTime:y,lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},m===null?(u=m=y,c=d):m=m.next=y,s|=p;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;p=o,o=p.next,p.next=null,a.lastBaseUpdate=p,a.shared.pending=null}}while(!0);if(m===null&&(c=d),a.baseState=c,a.firstBaseUpdate=u,a.lastBaseUpdate=m,t=a.shared.interleaved,t!==null){a=t;do s|=a.lane,a=a.next;while(a!==t)}else i===null&&(a.shared.lanes=0);Vt|=s,e.lanes=s,e.memoizedState=d}}function lo(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],a=n.callback;if(a!==null){if(n.callback=null,n=r,typeof a!="function")throw Error(N(191,a));a.call(n)}}}var wn={},Ye=Et(wn),sn=Et(wn),on=Et(wn);function Dt(e){if(e===wn)throw Error(N(174));return e}function Bi(e,t){switch($(on,t),$(sn,e),$(Ye,wn),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:bl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=bl(t,e)}B(Ye),$(Ye,t)}function vr(){B(Ye),B(sn),B(on)}function au(e){Dt(on.current);var t=Dt(Ye.current),r=bl(t,e.type);t!==r&&($(sn,e),$(Ye,r))}function Vi(e){sn.current===e&&(B(Ye),B(sn))}var W=Et(0);function ha(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var sl=[];function Hi(){for(var e=0;e<sl.length;e++)sl[e]._workInProgressVersionPrimary=null;sl.length=0}var Kn=it.ReactCurrentDispatcher,ol=it.ReactCurrentBatchConfig,Bt=0,Q=null,Z=null,te=null,ga=!1,Wr=!1,cn=0,vm=0;function ie(){throw Error(N(321))}function Wi(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!Ue(e[r],t[r]))return!1;return!0}function Qi(e,t,r,n,a,i){if(Bt=i,Q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Kn.current=e===null||e.memoizedState===null?jm:km,e=r(n,a),Wr){i=0;do{if(Wr=!1,cn=0,25<=i)throw Error(N(301));i+=1,te=Z=null,t.updateQueue=null,Kn.current=Nm,e=r(n,a)}while(Wr)}if(Kn.current=va,t=Z!==null&&Z.next!==null,Bt=0,te=Z=Q=null,ga=!1,t)throw Error(N(300));return e}function Ki(){var e=cn!==0;return cn=0,e}function Qe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return te===null?Q.memoizedState=te=e:te=te.next=e,te}function Oe(){if(Z===null){var e=Q.alternate;e=e!==null?e.memoizedState:null}else e=Z.next;var t=te===null?Q.memoizedState:te.next;if(t!==null)te=t,Z=e;else{if(e===null)throw Error(N(310));Z=e,e={memoizedState:Z.memoizedState,baseState:Z.baseState,baseQueue:Z.baseQueue,queue:Z.queue,next:null},te===null?Q.memoizedState=te=e:te=te.next=e}return te}function un(e,t){return typeof t=="function"?t(e):t}function cl(e){var t=Oe(),r=t.queue;if(r===null)throw Error(N(311));r.lastRenderedReducer=e;var n=Z,a=n.baseQueue,i=r.pending;if(i!==null){if(a!==null){var s=a.next;a.next=i.next,i.next=s}n.baseQueue=a=i,r.pending=null}if(a!==null){i=a.next,n=n.baseState;var o=s=null,c=null,u=i;do{var m=u.lane;if((Bt&m)===m)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),n=u.hasEagerState?u.eagerState:e(n,u.action);else{var d={lane:m,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(o=c=d,s=n):c=c.next=d,Q.lanes|=m,Vt|=m}u=u.next}while(u!==null&&u!==i);c===null?s=n:c.next=o,Ue(n,t.memoizedState)||(ve=!0),t.memoizedState=n,t.baseState=s,t.baseQueue=c,r.lastRenderedState=n}if(e=r.interleaved,e!==null){a=e;do i=a.lane,Q.lanes|=i,Vt|=i,a=a.next;while(a!==e)}else a===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function ul(e){var t=Oe(),r=t.queue;if(r===null)throw Error(N(311));r.lastRenderedReducer=e;var n=r.dispatch,a=r.pending,i=t.memoizedState;if(a!==null){r.pending=null;var s=a=a.next;do i=e(i,s.action),s=s.next;while(s!==a);Ue(i,t.memoizedState)||(ve=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),r.lastRenderedState=i}return[i,n]}function lu(){}function iu(e,t){var r=Q,n=Oe(),a=t(),i=!Ue(n.memoizedState,a);if(i&&(n.memoizedState=a,ve=!0),n=n.queue,qi(cu.bind(null,r,n,e),[e]),n.getSnapshot!==t||i||te!==null&&te.memoizedState.tag&1){if(r.flags|=2048,dn(9,ou.bind(null,r,n,a,t),void 0,null),re===null)throw Error(N(349));Bt&30||su(r,t,a)}return a}function su(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=Q.updateQueue,t===null?(t={lastEffect:null,stores:null},Q.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function ou(e,t,r,n){t.value=r,t.getSnapshot=n,uu(t)&&du(e)}function cu(e,t,r){return r(function(){uu(t)&&du(e)})}function uu(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!Ue(e,r)}catch{return!0}}function du(e){var t=at(e,1);t!==null&&$e(t,e,1,-1)}function io(e){var t=Qe();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:un,lastRenderedState:e},t.queue=e,e=e.dispatch=wm.bind(null,Q,e),[t.memoizedState,e]}function dn(e,t,r,n){return e={tag:e,create:t,destroy:r,deps:n,next:null},t=Q.updateQueue,t===null?(t={lastEffect:null,stores:null},Q.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(n=r.next,r.next=e,e.next=n,t.lastEffect=e)),e}function fu(){return Oe().memoizedState}function qn(e,t,r,n){var a=Qe();Q.flags|=e,a.memoizedState=dn(1|t,r,void 0,n===void 0?null:n)}function La(e,t,r,n){var a=Oe();n=n===void 0?null:n;var i=void 0;if(Z!==null){var s=Z.memoizedState;if(i=s.destroy,n!==null&&Wi(n,s.deps)){a.memoizedState=dn(t,r,i,n);return}}Q.flags|=e,a.memoizedState=dn(1|t,r,i,n)}function so(e,t){return qn(8390656,8,e,t)}function qi(e,t){return La(2048,8,e,t)}function mu(e,t){return La(4,2,e,t)}function pu(e,t){return La(4,4,e,t)}function hu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function gu(e,t,r){return r=r!=null?r.concat([e]):null,La(4,4,hu.bind(null,t,e),r)}function Yi(){}function vu(e,t){var r=Oe();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&Wi(t,n[1])?n[0]:(r.memoizedState=[e,t],e)}function yu(e,t){var r=Oe();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&Wi(t,n[1])?n[0]:(e=e(),r.memoizedState=[e,t],e)}function xu(e,t,r){return Bt&21?(Ue(r,t)||(r=Sc(),Q.lanes|=r,Vt|=r,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ve=!0),e.memoizedState=r)}function ym(e,t){var r=A;A=r!==0&&4>r?r:4,e(!0);var n=ol.transition;ol.transition={};try{e(!1),t()}finally{A=r,ol.transition=n}}function wu(){return Oe().memoizedState}function xm(e,t,r){var n=jt(e);if(r={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null},ju(e))ku(t,r);else if(r=ru(e,t,r,n),r!==null){var a=fe();$e(r,e,n,a),Nu(r,t,n)}}function wm(e,t,r){var n=jt(e),a={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null};if(ju(e))ku(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,o=i(s,r);if(a.hasEagerState=!0,a.eagerState=o,Ue(o,s)){var c=t.interleaved;c===null?(a.next=a,$i(t)):(a.next=c.next,c.next=a),t.interleaved=a;return}}catch{}finally{}r=ru(e,t,a,n),r!==null&&(a=fe(),$e(r,e,n,a),Nu(r,t,n))}}function ju(e){var t=e.alternate;return e===Q||t!==null&&t===Q}function ku(e,t){Wr=ga=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function Nu(e,t,r){if(r&4194240){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,bi(e,r)}}var va={readContext:Me,useCallback:ie,useContext:ie,useEffect:ie,useImperativeHandle:ie,useInsertionEffect:ie,useLayoutEffect:ie,useMemo:ie,useReducer:ie,useRef:ie,useState:ie,useDebugValue:ie,useDeferredValue:ie,useTransition:ie,useMutableSource:ie,useSyncExternalStore:ie,useId:ie,unstable_isNewReconciler:!1},jm={readContext:Me,useCallback:function(e,t){return Qe().memoizedState=[e,t===void 0?null:t],e},useContext:Me,useEffect:so,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,qn(4194308,4,hu.bind(null,t,e),r)},useLayoutEffect:function(e,t){return qn(4194308,4,e,t)},useInsertionEffect:function(e,t){return qn(4,2,e,t)},useMemo:function(e,t){var r=Qe();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var n=Qe();return t=r!==void 0?r(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=xm.bind(null,Q,e),[n.memoizedState,e]},useRef:function(e){var t=Qe();return e={current:e},t.memoizedState=e},useState:io,useDebugValue:Yi,useDeferredValue:function(e){return Qe().memoizedState=e},useTransition:function(){var e=io(!1),t=e[0];return e=ym.bind(null,e[1]),Qe().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var n=Q,a=Qe();if(V){if(r===void 0)throw Error(N(407));r=r()}else{if(r=t(),re===null)throw Error(N(349));Bt&30||su(n,t,r)}a.memoizedState=r;var i={value:r,getSnapshot:t};return a.queue=i,so(cu.bind(null,n,i,e),[e]),n.flags|=2048,dn(9,ou.bind(null,n,i,r,t),void 0,null),r},useId:function(){var e=Qe(),t=re.identifierPrefix;if(V){var r=et,n=Ze;r=(n&~(1<<32-Ae(n)-1)).toString(32)+r,t=":"+t+"R"+r,r=cn++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=vm++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},km={readContext:Me,useCallback:vu,useContext:Me,useEffect:qi,useImperativeHandle:gu,useInsertionEffect:mu,useLayoutEffect:pu,useMemo:yu,useReducer:cl,useRef:fu,useState:function(){return cl(un)},useDebugValue:Yi,useDeferredValue:function(e){var t=Oe();return xu(t,Z.memoizedState,e)},useTransition:function(){var e=cl(un)[0],t=Oe().memoizedState;return[e,t]},useMutableSource:lu,useSyncExternalStore:iu,useId:wu,unstable_isNewReconciler:!1},Nm={readContext:Me,useCallback:vu,useContext:Me,useEffect:qi,useImperativeHandle:gu,useInsertionEffect:mu,useLayoutEffect:pu,useMemo:yu,useReducer:ul,useRef:fu,useState:function(){return ul(un)},useDebugValue:Yi,useDeferredValue:function(e){var t=Oe();return Z===null?t.memoizedState=e:xu(t,Z.memoizedState,e)},useTransition:function(){var e=ul(un)[0],t=Oe().memoizedState;return[e,t]},useMutableSource:lu,useSyncExternalStore:iu,useId:wu,unstable_isNewReconciler:!1};function Fe(e,t){if(e&&e.defaultProps){t=K({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function Kl(e,t,r,n){t=e.memoizedState,r=r(n,t),r=r==null?t:K({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Ma={isMounted:function(e){return(e=e._reactInternals)?Qt(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var n=fe(),a=jt(e),i=tt(n,a);i.payload=t,r!=null&&(i.callback=r),t=xt(e,i,a),t!==null&&($e(t,e,a,n),Qn(t,e,a))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var n=fe(),a=jt(e),i=tt(n,a);i.tag=1,i.payload=t,r!=null&&(i.callback=r),t=xt(e,i,a),t!==null&&($e(t,e,a,n),Qn(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=fe(),n=jt(e),a=tt(r,n);a.tag=2,t!=null&&(a.callback=t),t=xt(e,a,n),t!==null&&($e(t,e,n,r),Qn(t,e,n))}};function oo(e,t,r,n,a,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,s):t.prototype&&t.prototype.isPureReactComponent?!rn(r,n)||!rn(a,i):!0}function Su(e,t,r){var n=!1,a=Ct,i=t.contextType;return typeof i=="object"&&i!==null?i=Me(i):(a=xe(t)?$t:ue.current,n=t.contextTypes,i=(n=n!=null)?pr(e,a):Ct),t=new t(r,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Ma,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=i),t}function co(e,t,r,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,n),t.state!==e&&Ma.enqueueReplaceState(t,t.state,null)}function ql(e,t,r,n){var a=e.stateNode;a.props=r,a.state=e.memoizedState,a.refs={},Ui(e);var i=t.contextType;typeof i=="object"&&i!==null?a.context=Me(i):(i=xe(t)?$t:ue.current,a.context=pr(e,i)),a.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Kl(e,t,i,r),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&Ma.enqueueReplaceState(a,a.state,null),pa(e,r,a,n),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function yr(e,t){try{var r="",n=t;do r+=Gd(n),n=n.return;while(n);var a=r}catch(i){a=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:a,digest:null}}function dl(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function Yl(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var Sm=typeof WeakMap=="function"?WeakMap:Map;function Cu(e,t,r){r=tt(-1,r),r.tag=3,r.payload={element:null};var n=t.value;return r.callback=function(){xa||(xa=!0,li=n),Yl(e,t)},r}function bu(e,t,r){r=tt(-1,r),r.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var a=t.value;r.payload=function(){return n(a)},r.callback=function(){Yl(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(r.callback=function(){Yl(e,t),typeof n!="function"&&(wt===null?wt=new Set([this]):wt.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),r}function uo(e,t,r){var n=e.pingCache;if(n===null){n=e.pingCache=new Sm;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(r)||(a.add(r),e=Im.bind(null,e,t,r),t.then(e,e))}function fo(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function mo(e,t,r,n,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=tt(-1,1),t.tag=2,xt(r,t,1))),r.lanes|=1),e)}var Cm=it.ReactCurrentOwner,ve=!1;function de(e,t,r,n){t.child=e===null?tu(t,null,r,n):gr(t,e.child,r,n)}function po(e,t,r,n,a){r=r.render;var i=t.ref;return dr(t,a),n=Qi(e,t,r,n,i,a),r=Ki(),e!==null&&!ve?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,lt(e,t,a)):(V&&r&&Ri(t),t.flags|=1,de(e,t,n,a),t.child)}function ho(e,t,r,n,a){if(e===null){var i=r.type;return typeof i=="function"&&!ns(i)&&i.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=i,Eu(e,t,i,n,a)):(e=Jn(r.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&a)){var s=i.memoizedProps;if(r=r.compare,r=r!==null?r:rn,r(s,n)&&e.ref===t.ref)return lt(e,t,a)}return t.flags|=1,e=kt(i,n),e.ref=t.ref,e.return=t,t.child=e}function Eu(e,t,r,n,a){if(e!==null){var i=e.memoizedProps;if(rn(i,n)&&e.ref===t.ref)if(ve=!1,t.pendingProps=n=i,(e.lanes&a)!==0)e.flags&131072&&(ve=!0);else return t.lanes=e.lanes,lt(e,t,a)}return Gl(e,t,r,n,a)}function zu(e,t,r){var n=t.pendingProps,a=n.children,i=e!==null?e.memoizedState:null;if(n.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},$(ir,je),je|=r;else{if(!(r&1073741824))return e=i!==null?i.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,$(ir,je),je|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=i!==null?i.baseLanes:r,$(ir,je),je|=n}else i!==null?(n=i.baseLanes|r,t.memoizedState=null):n=r,$(ir,je),je|=n;return de(e,t,a,r),t.child}function Pu(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function Gl(e,t,r,n,a){var i=xe(r)?$t:ue.current;return i=pr(t,i),dr(t,a),r=Qi(e,t,r,n,i,a),n=Ki(),e!==null&&!ve?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,lt(e,t,a)):(V&&n&&Ri(t),t.flags|=1,de(e,t,r,a),t.child)}function go(e,t,r,n,a){if(xe(r)){var i=!0;ca(t)}else i=!1;if(dr(t,a),t.stateNode===null)Yn(e,t),Su(t,r,n),ql(t,r,n,a),n=!0;else if(e===null){var s=t.stateNode,o=t.memoizedProps;s.props=o;var c=s.context,u=r.contextType;typeof u=="object"&&u!==null?u=Me(u):(u=xe(r)?$t:ue.current,u=pr(t,u));var m=r.getDerivedStateFromProps,d=typeof m=="function"||typeof s.getSnapshotBeforeUpdate=="function";d||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==n||c!==u)&&co(t,s,n,u),ct=!1;var p=t.memoizedState;s.state=p,pa(t,n,s,a),c=t.memoizedState,o!==n||p!==c||ye.current||ct?(typeof m=="function"&&(Kl(t,r,m,n),c=t.memoizedState),(o=ct||oo(t,r,o,n,p,c,u))?(d||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=c),s.props=n,s.state=c,s.context=u,n=o):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{s=t.stateNode,nu(e,t),o=t.memoizedProps,u=t.type===t.elementType?o:Fe(t.type,o),s.props=u,d=t.pendingProps,p=s.context,c=r.contextType,typeof c=="object"&&c!==null?c=Me(c):(c=xe(r)?$t:ue.current,c=pr(t,c));var y=r.getDerivedStateFromProps;(m=typeof y=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==d||p!==c)&&co(t,s,n,c),ct=!1,p=t.memoizedState,s.state=p,pa(t,n,s,a);var v=t.memoizedState;o!==d||p!==v||ye.current||ct?(typeof y=="function"&&(Kl(t,r,y,n),v=t.memoizedState),(u=ct||oo(t,r,u,n,p,v,c)||!1)?(m||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,v,c),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,v,c)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=v),s.props=n,s.state=v,s.context=c,n=u):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),n=!1)}return Xl(e,t,r,n,i,a)}function Xl(e,t,r,n,a,i){Pu(e,t);var s=(t.flags&128)!==0;if(!n&&!s)return a&&eo(t,r,!1),lt(e,t,i);n=t.stateNode,Cm.current=t;var o=s&&typeof r.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&s?(t.child=gr(t,e.child,null,i),t.child=gr(t,null,o,i)):de(e,t,o,i),t.memoizedState=n.state,a&&eo(t,r,!0),t.child}function _u(e){var t=e.stateNode;t.pendingContext?Zs(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Zs(e,t.context,!1),Bi(e,t.containerInfo)}function vo(e,t,r,n,a){return hr(),Fi(a),t.flags|=256,de(e,t,r,n),t.child}var Jl={dehydrated:null,treeContext:null,retryLane:0};function Zl(e){return{baseLanes:e,cachePool:null,transitions:null}}function Lu(e,t,r){var n=t.pendingProps,a=W.current,i=!1,s=(t.flags&128)!==0,o;if((o=s)||(o=e!==null&&e.memoizedState===null?!1:(a&2)!==0),o?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),$(W,a&1),e===null)return Wl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=n.children,e=n.fallback,i?(n=t.mode,i=t.child,s={mode:"hidden",children:s},!(n&1)&&i!==null?(i.childLanes=0,i.pendingProps=s):i=Ta(s,n,0,null),e=At(e,n,r,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Zl(r),t.memoizedState=Jl,e):Gi(t,s));if(a=e.memoizedState,a!==null&&(o=a.dehydrated,o!==null))return bm(e,t,s,n,o,a,r);if(i){i=n.fallback,s=t.mode,a=e.child,o=a.sibling;var c={mode:"hidden",children:n.children};return!(s&1)&&t.child!==a?(n=t.child,n.childLanes=0,n.pendingProps=c,t.deletions=null):(n=kt(a,c),n.subtreeFlags=a.subtreeFlags&14680064),o!==null?i=kt(o,i):(i=At(i,s,r,null),i.flags|=2),i.return=t,n.return=t,n.sibling=i,t.child=n,n=i,i=t.child,s=e.child.memoizedState,s=s===null?Zl(r):{baseLanes:s.baseLanes|r,cachePool:null,transitions:s.transitions},i.memoizedState=s,i.childLanes=e.childLanes&~r,t.memoizedState=Jl,n}return i=e.child,e=i.sibling,n=kt(i,{mode:"visible",children:n.children}),!(t.mode&1)&&(n.lanes=r),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n}function Gi(e,t){return t=Ta({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Dn(e,t,r,n){return n!==null&&Fi(n),gr(t,e.child,null,r),e=Gi(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function bm(e,t,r,n,a,i,s){if(r)return t.flags&256?(t.flags&=-257,n=dl(Error(N(422))),Dn(e,t,s,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=n.fallback,a=t.mode,n=Ta({mode:"visible",children:n.children},a,0,null),i=At(i,a,s,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,t.mode&1&&gr(t,e.child,null,s),t.child.memoizedState=Zl(s),t.memoizedState=Jl,i);if(!(t.mode&1))return Dn(e,t,s,null);if(a.data==="$!"){if(n=a.nextSibling&&a.nextSibling.dataset,n)var o=n.dgst;return n=o,i=Error(N(419)),n=dl(i,n,void 0),Dn(e,t,s,n)}if(o=(s&e.childLanes)!==0,ve||o){if(n=re,n!==null){switch(s&-s){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(n.suspendedLanes|s)?0:a,a!==0&&a!==i.retryLane&&(i.retryLane=a,at(e,a),$e(n,e,a,-1))}return rs(),n=dl(Error(N(421))),Dn(e,t,s,n)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=Am.bind(null,e),a._reactRetry=t,null):(e=i.treeContext,ke=yt(a.nextSibling),Ne=t,V=!0,Ie=null,e!==null&&(ze[Pe++]=Ze,ze[Pe++]=et,ze[Pe++]=Ut,Ze=e.id,et=e.overflow,Ut=t),t=Gi(t,n.children),t.flags|=4096,t)}function yo(e,t,r){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Ql(e.return,t,r)}function fl(e,t,r,n,a){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:a}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=n,i.tail=r,i.tailMode=a)}function Mu(e,t,r){var n=t.pendingProps,a=n.revealOrder,i=n.tail;if(de(e,t,n.children,r),n=W.current,n&2)n=n&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&yo(e,r,t);else if(e.tag===19)yo(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if($(W,n),!(t.mode&1))t.memoizedState=null;else switch(a){case"forwards":for(r=t.child,a=null;r!==null;)e=r.alternate,e!==null&&ha(e)===null&&(a=r),r=r.sibling;r=a,r===null?(a=t.child,t.child=null):(a=r.sibling,r.sibling=null),fl(t,!1,a,r,i);break;case"backwards":for(r=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&ha(e)===null){t.child=a;break}e=a.sibling,a.sibling=r,r=a,a=e}fl(t,!0,r,null,i);break;case"together":fl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Yn(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function lt(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),Vt|=t.lanes,!(r&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(N(153));if(t.child!==null){for(e=t.child,r=kt(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=kt(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function Em(e,t,r){switch(t.tag){case 3:_u(t),hr();break;case 5:au(t);break;case 1:xe(t.type)&&ca(t);break;case 4:Bi(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,a=t.memoizedProps.value;$(fa,n._currentValue),n._currentValue=a;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?($(W,W.current&1),t.flags|=128,null):r&t.child.childLanes?Lu(e,t,r):($(W,W.current&1),e=lt(e,t,r),e!==null?e.sibling:null);$(W,W.current&1);break;case 19:if(n=(r&t.childLanes)!==0,e.flags&128){if(n)return Mu(e,t,r);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),$(W,W.current),n)break;return null;case 22:case 23:return t.lanes=0,zu(e,t,r)}return lt(e,t,r)}var Ou,ei,Ru,Tu;Ou=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}};ei=function(){};Ru=function(e,t,r,n){var a=e.memoizedProps;if(a!==n){e=t.stateNode,Dt(Ye.current);var i=null;switch(r){case"input":a=kl(e,a),n=kl(e,n),i=[];break;case"select":a=K({},a,{value:void 0}),n=K({},n,{value:void 0}),i=[];break;case"textarea":a=Cl(e,a),n=Cl(e,n),i=[];break;default:typeof a.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=sa)}El(r,n);var s;r=null;for(u in a)if(!n.hasOwnProperty(u)&&a.hasOwnProperty(u)&&a[u]!=null)if(u==="style"){var o=a[u];for(s in o)o.hasOwnProperty(s)&&(r||(r={}),r[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Yr.hasOwnProperty(u)?i||(i=[]):(i=i||[]).push(u,null));for(u in n){var c=n[u];if(o=a!=null?a[u]:void 0,n.hasOwnProperty(u)&&c!==o&&(c!=null||o!=null))if(u==="style")if(o){for(s in o)!o.hasOwnProperty(s)||c&&c.hasOwnProperty(s)||(r||(r={}),r[s]="");for(s in c)c.hasOwnProperty(s)&&o[s]!==c[s]&&(r||(r={}),r[s]=c[s])}else r||(i||(i=[]),i.push(u,r)),r=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(i=i||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(i=i||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Yr.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&U("scroll",e),i||o===c||(i=[])):(i=i||[]).push(u,c))}r&&(i=i||[]).push("style",r);var u=i;(t.updateQueue=u)&&(t.flags|=4)}};Tu=function(e,t,r,n){r!==n&&(t.flags|=4)};function Rr(e,t){if(!V)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function se(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,n=0;if(t)for(var a=e.child;a!==null;)r|=a.lanes|a.childLanes,n|=a.subtreeFlags&14680064,n|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)r|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=r,t}function zm(e,t,r){var n=t.pendingProps;switch(Ti(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return se(t),null;case 1:return xe(t.type)&&oa(),se(t),null;case 3:return n=t.stateNode,vr(),B(ye),B(ue),Hi(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Tn(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ie!==null&&(oi(Ie),Ie=null))),ei(e,t),se(t),null;case 5:Vi(t);var a=Dt(on.current);if(r=t.type,e!==null&&t.stateNode!=null)Ru(e,t,r,n,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(N(166));return se(t),null}if(e=Dt(Ye.current),Tn(t)){n=t.stateNode,r=t.type;var i=t.memoizedProps;switch(n[Ke]=t,n[ln]=i,e=(t.mode&1)!==0,r){case"dialog":U("cancel",n),U("close",n);break;case"iframe":case"object":case"embed":U("load",n);break;case"video":case"audio":for(a=0;a<Ar.length;a++)U(Ar[a],n);break;case"source":U("error",n);break;case"img":case"image":case"link":U("error",n),U("load",n);break;case"details":U("toggle",n);break;case"input":bs(n,i),U("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!i.multiple},U("invalid",n);break;case"textarea":zs(n,i),U("invalid",n)}El(r,i),a=null;for(var s in i)if(i.hasOwnProperty(s)){var o=i[s];s==="children"?typeof o=="string"?n.textContent!==o&&(i.suppressHydrationWarning!==!0&&Rn(n.textContent,o,e),a=["children",o]):typeof o=="number"&&n.textContent!==""+o&&(i.suppressHydrationWarning!==!0&&Rn(n.textContent,o,e),a=["children",""+o]):Yr.hasOwnProperty(s)&&o!=null&&s==="onScroll"&&U("scroll",n)}switch(r){case"input":bn(n),Es(n,i,!0);break;case"textarea":bn(n),Ps(n);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(n.onclick=sa)}n=a,t.updateQueue=n,n!==null&&(t.flags|=4)}else{s=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=cc(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=s.createElement(r,{is:n.is}):(e=s.createElement(r),r==="select"&&(s=e,n.multiple?s.multiple=!0:n.size&&(s.size=n.size))):e=s.createElementNS(e,r),e[Ke]=t,e[ln]=n,Ou(e,t,!1,!1),t.stateNode=e;e:{switch(s=zl(r,n),r){case"dialog":U("cancel",e),U("close",e),a=n;break;case"iframe":case"object":case"embed":U("load",e),a=n;break;case"video":case"audio":for(a=0;a<Ar.length;a++)U(Ar[a],e);a=n;break;case"source":U("error",e),a=n;break;case"img":case"image":case"link":U("error",e),U("load",e),a=n;break;case"details":U("toggle",e),a=n;break;case"input":bs(e,n),a=kl(e,n),U("invalid",e);break;case"option":a=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},a=K({},n,{value:void 0}),U("invalid",e);break;case"textarea":zs(e,n),a=Cl(e,n),U("invalid",e);break;default:a=n}El(r,a),o=a;for(i in o)if(o.hasOwnProperty(i)){var c=o[i];i==="style"?fc(e,c):i==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&uc(e,c)):i==="children"?typeof c=="string"?(r!=="textarea"||c!=="")&&Gr(e,c):typeof c=="number"&&Gr(e,""+c):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Yr.hasOwnProperty(i)?c!=null&&i==="onScroll"&&U("scroll",e):c!=null&&wi(e,i,c,s))}switch(r){case"input":bn(e),Es(e,n,!1);break;case"textarea":bn(e),Ps(e);break;case"option":n.value!=null&&e.setAttribute("value",""+St(n.value));break;case"select":e.multiple=!!n.multiple,i=n.value,i!=null?sr(e,!!n.multiple,i,!1):n.defaultValue!=null&&sr(e,!!n.multiple,n.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=sa)}switch(r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return se(t),null;case 6:if(e&&t.stateNode!=null)Tu(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(N(166));if(r=Dt(on.current),Dt(Ye.current),Tn(t)){if(n=t.stateNode,r=t.memoizedProps,n[Ke]=t,(i=n.nodeValue!==r)&&(e=Ne,e!==null))switch(e.tag){case 3:Rn(n.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Rn(n.nodeValue,r,(e.mode&1)!==0)}i&&(t.flags|=4)}else n=(r.nodeType===9?r:r.ownerDocument).createTextNode(n),n[Ke]=t,t.stateNode=n}return se(t),null;case 13:if(B(W),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(V&&ke!==null&&t.mode&1&&!(t.flags&128))Zc(),hr(),t.flags|=98560,i=!1;else if(i=Tn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(N(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(N(317));i[Ke]=t}else hr(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;se(t),i=!1}else Ie!==null&&(oi(Ie),Ie=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=r,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,t.mode&1&&(e===null||W.current&1?ee===0&&(ee=3):rs())),t.updateQueue!==null&&(t.flags|=4),se(t),null);case 4:return vr(),ei(e,t),e===null&&nn(t.stateNode.containerInfo),se(t),null;case 10:return Ai(t.type._context),se(t),null;case 17:return xe(t.type)&&oa(),se(t),null;case 19:if(B(W),i=t.memoizedState,i===null)return se(t),null;if(n=(t.flags&128)!==0,s=i.rendering,s===null)if(n)Rr(i,!1);else{if(ee!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=ha(e),s!==null){for(t.flags|=128,Rr(i,!1),n=s.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=r,r=t.child;r!==null;)i=r,e=n,i.flags&=14680066,s=i.alternate,s===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=s.childLanes,i.lanes=s.lanes,i.child=s.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=s.memoizedProps,i.memoizedState=s.memoizedState,i.updateQueue=s.updateQueue,i.type=s.type,e=s.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return $(W,W.current&1|2),t.child}e=e.sibling}i.tail!==null&&G()>xr&&(t.flags|=128,n=!0,Rr(i,!1),t.lanes=4194304)}else{if(!n)if(e=ha(s),e!==null){if(t.flags|=128,n=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),Rr(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!V)return se(t),null}else 2*G()-i.renderingStartTime>xr&&r!==1073741824&&(t.flags|=128,n=!0,Rr(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(r=i.last,r!==null?r.sibling=s:t.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=G(),t.sibling=null,r=W.current,$(W,n?r&1|2:r&1),t):(se(t),null);case 22:case 23:return ts(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&t.mode&1?je&1073741824&&(se(t),t.subtreeFlags&6&&(t.flags|=8192)):se(t),null;case 24:return null;case 25:return null}throw Error(N(156,t.tag))}function Pm(e,t){switch(Ti(t),t.tag){case 1:return xe(t.type)&&oa(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return vr(),B(ye),B(ue),Hi(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Vi(t),null;case 13:if(B(W),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(N(340));hr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return B(W),null;case 4:return vr(),null;case 10:return Ai(t.type._context),null;case 22:case 23:return ts(),null;case 24:return null;default:return null}}var In=!1,ce=!1,_m=typeof WeakSet=="function"?WeakSet:Set,P=null;function lr(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(n){q(e,t,n)}else r.current=null}function ti(e,t,r){try{r()}catch(n){q(e,t,n)}}var xo=!1;function Lm(e,t){if(Il=aa,e=$c(),Oi(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var n=r.getSelection&&r.getSelection();if(n&&n.rangeCount!==0){r=n.anchorNode;var a=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{r.nodeType,i.nodeType}catch{r=null;break e}var s=0,o=-1,c=-1,u=0,m=0,d=e,p=null;t:for(;;){for(var y;d!==r||a!==0&&d.nodeType!==3||(o=s+a),d!==i||n!==0&&d.nodeType!==3||(c=s+n),d.nodeType===3&&(s+=d.nodeValue.length),(y=d.firstChild)!==null;)p=d,d=y;for(;;){if(d===e)break t;if(p===r&&++u===a&&(o=s),p===i&&++m===n&&(c=s),(y=d.nextSibling)!==null)break;d=p,p=d.parentNode}d=y}r=o===-1||c===-1?null:{start:o,end:c}}else r=null}r=r||{start:0,end:0}}else r=null;for(Al={focusedElem:e,selectionRange:r},aa=!1,P=t;P!==null;)if(t=P,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,P=e;else for(;P!==null;){t=P;try{var v=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var w=v.memoizedProps,C=v.memoizedState,h=t.stateNode,f=h.getSnapshotBeforeUpdate(t.elementType===t.type?w:Fe(t.type,w),C);h.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var g=t.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(N(163))}}catch(j){q(t,t.return,j)}if(e=t.sibling,e!==null){e.return=t.return,P=e;break}P=t.return}return v=xo,xo=!1,v}function Qr(e,t,r){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var a=n=n.next;do{if((a.tag&e)===e){var i=a.destroy;a.destroy=void 0,i!==void 0&&ti(t,r,i)}a=a.next}while(a!==n)}}function Oa(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var n=r.create;r.destroy=n()}r=r.next}while(r!==t)}}function ri(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function Fu(e){var t=e.alternate;t!==null&&(e.alternate=null,Fu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ke],delete t[ln],delete t[Bl],delete t[mm],delete t[pm])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Du(e){return e.tag===5||e.tag===3||e.tag===4}function wo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Du(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ni(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=sa));else if(n!==4&&(e=e.child,e!==null))for(ni(e,t,r),e=e.sibling;e!==null;)ni(e,t,r),e=e.sibling}function ai(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(ai(e,t,r),e=e.sibling;e!==null;)ai(e,t,r),e=e.sibling}var ne=null,De=!1;function st(e,t,r){for(r=r.child;r!==null;)Iu(e,t,r),r=r.sibling}function Iu(e,t,r){if(qe&&typeof qe.onCommitFiberUnmount=="function")try{qe.onCommitFiberUnmount(Ca,r)}catch{}switch(r.tag){case 5:ce||lr(r,t);case 6:var n=ne,a=De;ne=null,st(e,t,r),ne=n,De=a,ne!==null&&(De?(e=ne,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):ne.removeChild(r.stateNode));break;case 18:ne!==null&&(De?(e=ne,r=r.stateNode,e.nodeType===8?ll(e.parentNode,r):e.nodeType===1&&ll(e,r),en(e)):ll(ne,r.stateNode));break;case 4:n=ne,a=De,ne=r.stateNode.containerInfo,De=!0,st(e,t,r),ne=n,De=a;break;case 0:case 11:case 14:case 15:if(!ce&&(n=r.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){a=n=n.next;do{var i=a,s=i.destroy;i=i.tag,s!==void 0&&(i&2||i&4)&&ti(r,t,s),a=a.next}while(a!==n)}st(e,t,r);break;case 1:if(!ce&&(lr(r,t),n=r.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=r.memoizedProps,n.state=r.memoizedState,n.componentWillUnmount()}catch(o){q(r,t,o)}st(e,t,r);break;case 21:st(e,t,r);break;case 22:r.mode&1?(ce=(n=ce)||r.memoizedState!==null,st(e,t,r),ce=n):st(e,t,r);break;default:st(e,t,r)}}function jo(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new _m),t.forEach(function(n){var a=$m.bind(null,e,n);r.has(n)||(r.add(n),n.then(a,a))})}}function Te(e,t){var r=t.deletions;if(r!==null)for(var n=0;n<r.length;n++){var a=r[n];try{var i=e,s=t,o=s;e:for(;o!==null;){switch(o.tag){case 5:ne=o.stateNode,De=!1;break e;case 3:ne=o.stateNode.containerInfo,De=!0;break e;case 4:ne=o.stateNode.containerInfo,De=!0;break e}o=o.return}if(ne===null)throw Error(N(160));Iu(i,s,a),ne=null,De=!1;var c=a.alternate;c!==null&&(c.return=null),a.return=null}catch(u){q(a,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Au(t,e),t=t.sibling}function Au(e,t){var r=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Te(t,e),He(e),n&4){try{Qr(3,e,e.return),Oa(3,e)}catch(w){q(e,e.return,w)}try{Qr(5,e,e.return)}catch(w){q(e,e.return,w)}}break;case 1:Te(t,e),He(e),n&512&&r!==null&&lr(r,r.return);break;case 5:if(Te(t,e),He(e),n&512&&r!==null&&lr(r,r.return),e.flags&32){var a=e.stateNode;try{Gr(a,"")}catch(w){q(e,e.return,w)}}if(n&4&&(a=e.stateNode,a!=null)){var i=e.memoizedProps,s=r!==null?r.memoizedProps:i,o=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{o==="input"&&i.type==="radio"&&i.name!=null&&sc(a,i),zl(o,s);var u=zl(o,i);for(s=0;s<c.length;s+=2){var m=c[s],d=c[s+1];m==="style"?fc(a,d):m==="dangerouslySetInnerHTML"?uc(a,d):m==="children"?Gr(a,d):wi(a,m,d,u)}switch(o){case"input":Nl(a,i);break;case"textarea":oc(a,i);break;case"select":var p=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!i.multiple;var y=i.value;y!=null?sr(a,!!i.multiple,y,!1):p!==!!i.multiple&&(i.defaultValue!=null?sr(a,!!i.multiple,i.defaultValue,!0):sr(a,!!i.multiple,i.multiple?[]:"",!1))}a[ln]=i}catch(w){q(e,e.return,w)}}break;case 6:if(Te(t,e),He(e),n&4){if(e.stateNode===null)throw Error(N(162));a=e.stateNode,i=e.memoizedProps;try{a.nodeValue=i}catch(w){q(e,e.return,w)}}break;case 3:if(Te(t,e),He(e),n&4&&r!==null&&r.memoizedState.isDehydrated)try{en(t.containerInfo)}catch(w){q(e,e.return,w)}break;case 4:Te(t,e),He(e);break;case 13:Te(t,e),He(e),a=e.child,a.flags&8192&&(i=a.memoizedState!==null,a.stateNode.isHidden=i,!i||a.alternate!==null&&a.alternate.memoizedState!==null||(Zi=G())),n&4&&jo(e);break;case 22:if(m=r!==null&&r.memoizedState!==null,e.mode&1?(ce=(u=ce)||m,Te(t,e),ce=u):Te(t,e),He(e),n&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!m&&e.mode&1)for(P=e,m=e.child;m!==null;){for(d=P=m;P!==null;){switch(p=P,y=p.child,p.tag){case 0:case 11:case 14:case 15:Qr(4,p,p.return);break;case 1:lr(p,p.return);var v=p.stateNode;if(typeof v.componentWillUnmount=="function"){n=p,r=p.return;try{t=n,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()}catch(w){q(n,r,w)}}break;case 5:lr(p,p.return);break;case 22:if(p.memoizedState!==null){No(d);continue}}y!==null?(y.return=p,P=y):No(d)}m=m.sibling}e:for(m=null,d=e;;){if(d.tag===5){if(m===null){m=d;try{a=d.stateNode,u?(i=a.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(o=d.stateNode,c=d.memoizedProps.style,s=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=dc("display",s))}catch(w){q(e,e.return,w)}}}else if(d.tag===6){if(m===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(w){q(e,e.return,w)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===e)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===e)break e;for(;d.sibling===null;){if(d.return===null||d.return===e)break e;m===d&&(m=null),d=d.return}m===d&&(m=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:Te(t,e),He(e),n&4&&jo(e);break;case 21:break;default:Te(t,e),He(e)}}function He(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(Du(r)){var n=r;break e}r=r.return}throw Error(N(160))}switch(n.tag){case 5:var a=n.stateNode;n.flags&32&&(Gr(a,""),n.flags&=-33);var i=wo(e);ai(e,i,a);break;case 3:case 4:var s=n.stateNode.containerInfo,o=wo(e);ni(e,o,s);break;default:throw Error(N(161))}}catch(c){q(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Mm(e,t,r){P=e,$u(e)}function $u(e,t,r){for(var n=(e.mode&1)!==0;P!==null;){var a=P,i=a.child;if(a.tag===22&&n){var s=a.memoizedState!==null||In;if(!s){var o=a.alternate,c=o!==null&&o.memoizedState!==null||ce;o=In;var u=ce;if(In=s,(ce=c)&&!u)for(P=a;P!==null;)s=P,c=s.child,s.tag===22&&s.memoizedState!==null?So(a):c!==null?(c.return=s,P=c):So(a);for(;i!==null;)P=i,$u(i),i=i.sibling;P=a,In=o,ce=u}ko(e)}else a.subtreeFlags&8772&&i!==null?(i.return=a,P=i):ko(e)}}function ko(e){for(;P!==null;){var t=P;if(t.flags&8772){var r=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ce||Oa(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!ce)if(r===null)n.componentDidMount();else{var a=t.elementType===t.type?r.memoizedProps:Fe(t.type,r.memoizedProps);n.componentDidUpdate(a,r.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&lo(t,i,n);break;case 3:var s=t.updateQueue;if(s!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}lo(t,s,r)}break;case 5:var o=t.stateNode;if(r===null&&t.flags&4){r=o;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&r.focus();break;case"img":c.src&&(r.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var m=u.memoizedState;if(m!==null){var d=m.dehydrated;d!==null&&en(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(N(163))}ce||t.flags&512&&ri(t)}catch(p){q(t,t.return,p)}}if(t===e){P=null;break}if(r=t.sibling,r!==null){r.return=t.return,P=r;break}P=t.return}}function No(e){for(;P!==null;){var t=P;if(t===e){P=null;break}var r=t.sibling;if(r!==null){r.return=t.return,P=r;break}P=t.return}}function So(e){for(;P!==null;){var t=P;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{Oa(4,t)}catch(c){q(t,r,c)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var a=t.return;try{n.componentDidMount()}catch(c){q(t,a,c)}}var i=t.return;try{ri(t)}catch(c){q(t,i,c)}break;case 5:var s=t.return;try{ri(t)}catch(c){q(t,s,c)}}}catch(c){q(t,t.return,c)}if(t===e){P=null;break}var o=t.sibling;if(o!==null){o.return=t.return,P=o;break}P=t.return}}var Om=Math.ceil,ya=it.ReactCurrentDispatcher,Xi=it.ReactCurrentOwner,Le=it.ReactCurrentBatchConfig,F=0,re=null,J=null,ae=0,je=0,ir=Et(0),ee=0,fn=null,Vt=0,Ra=0,Ji=0,Kr=null,ge=null,Zi=0,xr=1/0,Xe=null,xa=!1,li=null,wt=null,An=!1,mt=null,wa=0,qr=0,ii=null,Gn=-1,Xn=0;function fe(){return F&6?G():Gn!==-1?Gn:Gn=G()}function jt(e){return e.mode&1?F&2&&ae!==0?ae&-ae:gm.transition!==null?(Xn===0&&(Xn=Sc()),Xn):(e=A,e!==0||(e=window.event,e=e===void 0?16:Lc(e.type)),e):1}function $e(e,t,r,n){if(50<qr)throw qr=0,ii=null,Error(N(185));vn(e,r,n),(!(F&2)||e!==re)&&(e===re&&(!(F&2)&&(Ra|=r),ee===4&&dt(e,ae)),we(e,n),r===1&&F===0&&!(t.mode&1)&&(xr=G()+500,_a&&zt()))}function we(e,t){var r=e.callbackNode;gf(e,t);var n=na(e,e===re?ae:0);if(n===0)r!==null&&Ms(r),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(r!=null&&Ms(r),t===1)e.tag===0?hm(Co.bind(null,e)):Gc(Co.bind(null,e)),dm(function(){!(F&6)&&zt()}),r=null;else{switch(Cc(n)){case 1:r=Ci;break;case 4:r=kc;break;case 16:r=ra;break;case 536870912:r=Nc;break;default:r=ra}r=qu(r,Uu.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function Uu(e,t){if(Gn=-1,Xn=0,F&6)throw Error(N(327));var r=e.callbackNode;if(fr()&&e.callbackNode!==r)return null;var n=na(e,e===re?ae:0);if(n===0)return null;if(n&30||n&e.expiredLanes||t)t=ja(e,n);else{t=n;var a=F;F|=2;var i=Vu();(re!==e||ae!==t)&&(Xe=null,xr=G()+500,It(e,t));do try{Fm();break}catch(o){Bu(e,o)}while(!0);Ii(),ya.current=i,F=a,J!==null?t=0:(re=null,ae=0,t=ee)}if(t!==0){if(t===2&&(a=Ol(e),a!==0&&(n=a,t=si(e,a))),t===1)throw r=fn,It(e,0),dt(e,n),we(e,G()),r;if(t===6)dt(e,n);else{if(a=e.current.alternate,!(n&30)&&!Rm(a)&&(t=ja(e,n),t===2&&(i=Ol(e),i!==0&&(n=i,t=si(e,i))),t===1))throw r=fn,It(e,0),dt(e,n),we(e,G()),r;switch(e.finishedWork=a,e.finishedLanes=n,t){case 0:case 1:throw Error(N(345));case 2:Rt(e,ge,Xe);break;case 3:if(dt(e,n),(n&130023424)===n&&(t=Zi+500-G(),10<t)){if(na(e,0)!==0)break;if(a=e.suspendedLanes,(a&n)!==n){fe(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=Ul(Rt.bind(null,e,ge,Xe),t);break}Rt(e,ge,Xe);break;case 4:if(dt(e,n),(n&4194240)===n)break;for(t=e.eventTimes,a=-1;0<n;){var s=31-Ae(n);i=1<<s,s=t[s],s>a&&(a=s),n&=~i}if(n=a,n=G()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*Om(n/1960))-n,10<n){e.timeoutHandle=Ul(Rt.bind(null,e,ge,Xe),n);break}Rt(e,ge,Xe);break;case 5:Rt(e,ge,Xe);break;default:throw Error(N(329))}}}return we(e,G()),e.callbackNode===r?Uu.bind(null,e):null}function si(e,t){var r=Kr;return e.current.memoizedState.isDehydrated&&(It(e,t).flags|=256),e=ja(e,t),e!==2&&(t=ge,ge=r,t!==null&&oi(t)),e}function oi(e){ge===null?ge=e:ge.push.apply(ge,e)}function Rm(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var n=0;n<r.length;n++){var a=r[n],i=a.getSnapshot;a=a.value;try{if(!Ue(i(),a))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function dt(e,t){for(t&=~Ji,t&=~Ra,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-Ae(t),n=1<<r;e[r]=-1,t&=~n}}function Co(e){if(F&6)throw Error(N(327));fr();var t=na(e,0);if(!(t&1))return we(e,G()),null;var r=ja(e,t);if(e.tag!==0&&r===2){var n=Ol(e);n!==0&&(t=n,r=si(e,n))}if(r===1)throw r=fn,It(e,0),dt(e,t),we(e,G()),r;if(r===6)throw Error(N(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Rt(e,ge,Xe),we(e,G()),null}function es(e,t){var r=F;F|=1;try{return e(t)}finally{F=r,F===0&&(xr=G()+500,_a&&zt())}}function Ht(e){mt!==null&&mt.tag===0&&!(F&6)&&fr();var t=F;F|=1;var r=Le.transition,n=A;try{if(Le.transition=null,A=1,e)return e()}finally{A=n,Le.transition=r,F=t,!(F&6)&&zt()}}function ts(){je=ir.current,B(ir)}function It(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,um(r)),J!==null)for(r=J.return;r!==null;){var n=r;switch(Ti(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&oa();break;case 3:vr(),B(ye),B(ue),Hi();break;case 5:Vi(n);break;case 4:vr();break;case 13:B(W);break;case 19:B(W);break;case 10:Ai(n.type._context);break;case 22:case 23:ts()}r=r.return}if(re=e,J=e=kt(e.current,null),ae=je=t,ee=0,fn=null,Ji=Ra=Vt=0,ge=Kr=null,Ft!==null){for(t=0;t<Ft.length;t++)if(r=Ft[t],n=r.interleaved,n!==null){r.interleaved=null;var a=n.next,i=r.pending;if(i!==null){var s=i.next;i.next=a,n.next=s}r.pending=n}Ft=null}return e}function Bu(e,t){do{var r=J;try{if(Ii(),Kn.current=va,ga){for(var n=Q.memoizedState;n!==null;){var a=n.queue;a!==null&&(a.pending=null),n=n.next}ga=!1}if(Bt=0,te=Z=Q=null,Wr=!1,cn=0,Xi.current=null,r===null||r.return===null){ee=1,fn=t,J=null;break}e:{var i=e,s=r.return,o=r,c=t;if(t=ae,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,m=o,d=m.tag;if(!(m.mode&1)&&(d===0||d===11||d===15)){var p=m.alternate;p?(m.updateQueue=p.updateQueue,m.memoizedState=p.memoizedState,m.lanes=p.lanes):(m.updateQueue=null,m.memoizedState=null)}var y=fo(s);if(y!==null){y.flags&=-257,mo(y,s,o,i,t),y.mode&1&&uo(i,u,t),t=y,c=u;var v=t.updateQueue;if(v===null){var w=new Set;w.add(c),t.updateQueue=w}else v.add(c);break e}else{if(!(t&1)){uo(i,u,t),rs();break e}c=Error(N(426))}}else if(V&&o.mode&1){var C=fo(s);if(C!==null){!(C.flags&65536)&&(C.flags|=256),mo(C,s,o,i,t),Fi(yr(c,o));break e}}i=c=yr(c,o),ee!==4&&(ee=2),Kr===null?Kr=[i]:Kr.push(i),i=s;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var h=Cu(i,c,t);ao(i,h);break e;case 1:o=c;var f=i.type,g=i.stateNode;if(!(i.flags&128)&&(typeof f.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(wt===null||!wt.has(g)))){i.flags|=65536,t&=-t,i.lanes|=t;var j=bu(i,o,t);ao(i,j);break e}}i=i.return}while(i!==null)}Wu(r)}catch(k){t=k,J===r&&r!==null&&(J=r=r.return);continue}break}while(!0)}function Vu(){var e=ya.current;return ya.current=va,e===null?va:e}function rs(){(ee===0||ee===3||ee===2)&&(ee=4),re===null||!(Vt&268435455)&&!(Ra&268435455)||dt(re,ae)}function ja(e,t){var r=F;F|=2;var n=Vu();(re!==e||ae!==t)&&(Xe=null,It(e,t));do try{Tm();break}catch(a){Bu(e,a)}while(!0);if(Ii(),F=r,ya.current=n,J!==null)throw Error(N(261));return re=null,ae=0,ee}function Tm(){for(;J!==null;)Hu(J)}function Fm(){for(;J!==null&&!sf();)Hu(J)}function Hu(e){var t=Ku(e.alternate,e,je);e.memoizedProps=e.pendingProps,t===null?Wu(e):J=t,Xi.current=null}function Wu(e){var t=e;do{var r=t.alternate;if(e=t.return,t.flags&32768){if(r=Pm(r,t),r!==null){r.flags&=32767,J=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ee=6,J=null;return}}else if(r=zm(r,t,je),r!==null){J=r;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);ee===0&&(ee=5)}function Rt(e,t,r){var n=A,a=Le.transition;try{Le.transition=null,A=1,Dm(e,t,r,n)}finally{Le.transition=a,A=n}return null}function Dm(e,t,r,n){do fr();while(mt!==null);if(F&6)throw Error(N(327));r=e.finishedWork;var a=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(N(177));e.callbackNode=null,e.callbackPriority=0;var i=r.lanes|r.childLanes;if(vf(e,i),e===re&&(J=re=null,ae=0),!(r.subtreeFlags&2064)&&!(r.flags&2064)||An||(An=!0,qu(ra,function(){return fr(),null})),i=(r.flags&15990)!==0,r.subtreeFlags&15990||i){i=Le.transition,Le.transition=null;var s=A;A=1;var o=F;F|=4,Xi.current=null,Lm(e,r),Au(r,e),nm(Al),aa=!!Il,Al=Il=null,e.current=r,Mm(r),of(),F=o,A=s,Le.transition=i}else e.current=r;if(An&&(An=!1,mt=e,wa=a),i=e.pendingLanes,i===0&&(wt=null),df(r.stateNode),we(e,G()),t!==null)for(n=e.onRecoverableError,r=0;r<t.length;r++)a=t[r],n(a.value,{componentStack:a.stack,digest:a.digest});if(xa)throw xa=!1,e=li,li=null,e;return wa&1&&e.tag!==0&&fr(),i=e.pendingLanes,i&1?e===ii?qr++:(qr=0,ii=e):qr=0,zt(),null}function fr(){if(mt!==null){var e=Cc(wa),t=Le.transition,r=A;try{if(Le.transition=null,A=16>e?16:e,mt===null)var n=!1;else{if(e=mt,mt=null,wa=0,F&6)throw Error(N(331));var a=F;for(F|=4,P=e.current;P!==null;){var i=P,s=i.child;if(P.flags&16){var o=i.deletions;if(o!==null){for(var c=0;c<o.length;c++){var u=o[c];for(P=u;P!==null;){var m=P;switch(m.tag){case 0:case 11:case 15:Qr(8,m,i)}var d=m.child;if(d!==null)d.return=m,P=d;else for(;P!==null;){m=P;var p=m.sibling,y=m.return;if(Fu(m),m===u){P=null;break}if(p!==null){p.return=y,P=p;break}P=y}}}var v=i.alternate;if(v!==null){var w=v.child;if(w!==null){v.child=null;do{var C=w.sibling;w.sibling=null,w=C}while(w!==null)}}P=i}}if(i.subtreeFlags&2064&&s!==null)s.return=i,P=s;else e:for(;P!==null;){if(i=P,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Qr(9,i,i.return)}var h=i.sibling;if(h!==null){h.return=i.return,P=h;break e}P=i.return}}var f=e.current;for(P=f;P!==null;){s=P;var g=s.child;if(s.subtreeFlags&2064&&g!==null)g.return=s,P=g;else e:for(s=f;P!==null;){if(o=P,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Oa(9,o)}}catch(k){q(o,o.return,k)}if(o===s){P=null;break e}var j=o.sibling;if(j!==null){j.return=o.return,P=j;break e}P=o.return}}if(F=a,zt(),qe&&typeof qe.onPostCommitFiberRoot=="function")try{qe.onPostCommitFiberRoot(Ca,e)}catch{}n=!0}return n}finally{A=r,Le.transition=t}}return!1}function bo(e,t,r){t=yr(r,t),t=Cu(e,t,1),e=xt(e,t,1),t=fe(),e!==null&&(vn(e,1,t),we(e,t))}function q(e,t,r){if(e.tag===3)bo(e,e,r);else for(;t!==null;){if(t.tag===3){bo(t,e,r);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(wt===null||!wt.has(n))){e=yr(r,e),e=bu(t,e,1),t=xt(t,e,1),e=fe(),t!==null&&(vn(t,1,e),we(t,e));break}}t=t.return}}function Im(e,t,r){var n=e.pingCache;n!==null&&n.delete(t),t=fe(),e.pingedLanes|=e.suspendedLanes&r,re===e&&(ae&r)===r&&(ee===4||ee===3&&(ae&130023424)===ae&&500>G()-Zi?It(e,0):Ji|=r),we(e,t)}function Qu(e,t){t===0&&(e.mode&1?(t=Pn,Pn<<=1,!(Pn&130023424)&&(Pn=4194304)):t=1);var r=fe();e=at(e,t),e!==null&&(vn(e,t,r),we(e,r))}function Am(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),Qu(e,r)}function $m(e,t){var r=0;switch(e.tag){case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(r=a.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(N(314))}n!==null&&n.delete(t),Qu(e,r)}var Ku;Ku=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||ye.current)ve=!0;else{if(!(e.lanes&r)&&!(t.flags&128))return ve=!1,Em(e,t,r);ve=!!(e.flags&131072)}else ve=!1,V&&t.flags&1048576&&Xc(t,da,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;Yn(e,t),e=t.pendingProps;var a=pr(t,ue.current);dr(t,r),a=Qi(null,t,n,e,a,r);var i=Ki();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,xe(n)?(i=!0,ca(t)):i=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,Ui(t),a.updater=Ma,t.stateNode=a,a._reactInternals=t,ql(t,n,e,r),t=Xl(null,t,n,!0,i,r)):(t.tag=0,V&&i&&Ri(t),de(null,t,a,r),t=t.child),t;case 16:n=t.elementType;e:{switch(Yn(e,t),e=t.pendingProps,a=n._init,n=a(n._payload),t.type=n,a=t.tag=Bm(n),e=Fe(n,e),a){case 0:t=Gl(null,t,n,e,r);break e;case 1:t=go(null,t,n,e,r);break e;case 11:t=po(null,t,n,e,r);break e;case 14:t=ho(null,t,n,Fe(n.type,e),r);break e}throw Error(N(306,n,""))}return t;case 0:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:Fe(n,a),Gl(e,t,n,a,r);case 1:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:Fe(n,a),go(e,t,n,a,r);case 3:e:{if(_u(t),e===null)throw Error(N(387));n=t.pendingProps,i=t.memoizedState,a=i.element,nu(e,t),pa(t,n,null,r);var s=t.memoizedState;if(n=s.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){a=yr(Error(N(423)),t),t=vo(e,t,n,r,a);break e}else if(n!==a){a=yr(Error(N(424)),t),t=vo(e,t,n,r,a);break e}else for(ke=yt(t.stateNode.containerInfo.firstChild),Ne=t,V=!0,Ie=null,r=tu(t,null,n,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(hr(),n===a){t=lt(e,t,r);break e}de(e,t,n,r)}t=t.child}return t;case 5:return au(t),e===null&&Wl(t),n=t.type,a=t.pendingProps,i=e!==null?e.memoizedProps:null,s=a.children,$l(n,a)?s=null:i!==null&&$l(n,i)&&(t.flags|=32),Pu(e,t),de(e,t,s,r),t.child;case 6:return e===null&&Wl(t),null;case 13:return Lu(e,t,r);case 4:return Bi(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=gr(t,null,n,r):de(e,t,n,r),t.child;case 11:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:Fe(n,a),po(e,t,n,a,r);case 7:return de(e,t,t.pendingProps,r),t.child;case 8:return de(e,t,t.pendingProps.children,r),t.child;case 12:return de(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(n=t.type._context,a=t.pendingProps,i=t.memoizedProps,s=a.value,$(fa,n._currentValue),n._currentValue=s,i!==null)if(Ue(i.value,s)){if(i.children===a.children&&!ye.current){t=lt(e,t,r);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var o=i.dependencies;if(o!==null){s=i.child;for(var c=o.firstContext;c!==null;){if(c.context===n){if(i.tag===1){c=tt(-1,r&-r),c.tag=2;var u=i.updateQueue;if(u!==null){u=u.shared;var m=u.pending;m===null?c.next=c:(c.next=m.next,m.next=c),u.pending=c}}i.lanes|=r,c=i.alternate,c!==null&&(c.lanes|=r),Ql(i.return,r,t),o.lanes|=r;break}c=c.next}}else if(i.tag===10)s=i.type===t.type?null:i.child;else if(i.tag===18){if(s=i.return,s===null)throw Error(N(341));s.lanes|=r,o=s.alternate,o!==null&&(o.lanes|=r),Ql(s,r,t),s=i.sibling}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===t){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}de(e,t,a.children,r),t=t.child}return t;case 9:return a=t.type,n=t.pendingProps.children,dr(t,r),a=Me(a),n=n(a),t.flags|=1,de(e,t,n,r),t.child;case 14:return n=t.type,a=Fe(n,t.pendingProps),a=Fe(n.type,a),ho(e,t,n,a,r);case 15:return Eu(e,t,t.type,t.pendingProps,r);case 17:return n=t.type,a=t.pendingProps,a=t.elementType===n?a:Fe(n,a),Yn(e,t),t.tag=1,xe(n)?(e=!0,ca(t)):e=!1,dr(t,r),Su(t,n,a),ql(t,n,a,r),Xl(null,t,n,!0,e,r);case 19:return Mu(e,t,r);case 22:return zu(e,t,r)}throw Error(N(156,t.tag))};function qu(e,t){return jc(e,t)}function Um(e,t,r,n){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _e(e,t,r,n){return new Um(e,t,r,n)}function ns(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Bm(e){if(typeof e=="function")return ns(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ki)return 11;if(e===Ni)return 14}return 2}function kt(e,t){var r=e.alternate;return r===null?(r=_e(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Jn(e,t,r,n,a,i){var s=2;if(n=e,typeof e=="function")ns(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case Gt:return At(r.children,a,i,t);case ji:s=8,a|=8;break;case yl:return e=_e(12,r,t,a|2),e.elementType=yl,e.lanes=i,e;case xl:return e=_e(13,r,t,a),e.elementType=xl,e.lanes=i,e;case wl:return e=_e(19,r,t,a),e.elementType=wl,e.lanes=i,e;case ac:return Ta(r,a,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case rc:s=10;break e;case nc:s=9;break e;case ki:s=11;break e;case Ni:s=14;break e;case ot:s=16,n=null;break e}throw Error(N(130,e==null?e:typeof e,""))}return t=_e(s,r,t,a),t.elementType=e,t.type=n,t.lanes=i,t}function At(e,t,r,n){return e=_e(7,e,n,t),e.lanes=r,e}function Ta(e,t,r,n){return e=_e(22,e,n,t),e.elementType=ac,e.lanes=r,e.stateNode={isHidden:!1},e}function ml(e,t,r){return e=_e(6,e,null,t),e.lanes=r,e}function pl(e,t,r){return t=_e(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Vm(e,t,r,n,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qa(0),this.expirationTimes=qa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qa(0),this.identifierPrefix=n,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function as(e,t,r,n,a,i,s,o,c){return e=new Vm(e,t,r,o,c),t===1?(t=1,i===!0&&(t|=8)):t=0,i=_e(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:n,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ui(i),e}function Hm(e,t,r){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Yt,key:n==null?null:""+n,children:e,containerInfo:t,implementation:r}}function Yu(e){if(!e)return Ct;e=e._reactInternals;e:{if(Qt(e)!==e||e.tag!==1)throw Error(N(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(xe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(N(171))}if(e.tag===1){var r=e.type;if(xe(r))return Yc(e,r,t)}return t}function Gu(e,t,r,n,a,i,s,o,c){return e=as(r,n,!0,e,a,i,s,o,c),e.context=Yu(null),r=e.current,n=fe(),a=jt(r),i=tt(n,a),i.callback=t??null,xt(r,i,a),e.current.lanes=a,vn(e,a,n),we(e,n),e}function Fa(e,t,r,n){var a=t.current,i=fe(),s=jt(a);return r=Yu(r),t.context===null?t.context=r:t.pendingContext=r,t=tt(i,s),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=xt(a,t,s),e!==null&&($e(e,a,s,i),Qn(e,a,s)),s}function ka(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Eo(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function ls(e,t){Eo(e,t),(e=e.alternate)&&Eo(e,t)}function Wm(){return null}var Xu=typeof reportError=="function"?reportError:function(e){console.error(e)};function is(e){this._internalRoot=e}Da.prototype.render=is.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(N(409));Fa(e,t,null,null)};Da.prototype.unmount=is.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ht(function(){Fa(null,e,null,null)}),t[nt]=null}};function Da(e){this._internalRoot=e}Da.prototype.unstable_scheduleHydration=function(e){if(e){var t=zc();e={blockedOn:null,target:e,priority:t};for(var r=0;r<ut.length&&t!==0&&t<ut[r].priority;r++);ut.splice(r,0,e),r===0&&_c(e)}};function ss(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ia(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function zo(){}function Qm(e,t,r,n,a){if(a){if(typeof n=="function"){var i=n;n=function(){var u=ka(s);i.call(u)}}var s=Gu(t,n,e,0,null,!1,!1,"",zo);return e._reactRootContainer=s,e[nt]=s.current,nn(e.nodeType===8?e.parentNode:e),Ht(),s}for(;a=e.lastChild;)e.removeChild(a);if(typeof n=="function"){var o=n;n=function(){var u=ka(c);o.call(u)}}var c=as(e,0,!1,null,null,!1,!1,"",zo);return e._reactRootContainer=c,e[nt]=c.current,nn(e.nodeType===8?e.parentNode:e),Ht(function(){Fa(t,c,r,n)}),c}function Aa(e,t,r,n,a){var i=r._reactRootContainer;if(i){var s=i;if(typeof a=="function"){var o=a;a=function(){var c=ka(s);o.call(c)}}Fa(t,s,e,a)}else s=Qm(r,t,e,a,n);return ka(s)}bc=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=Ir(t.pendingLanes);r!==0&&(bi(t,r|1),we(t,G()),!(F&6)&&(xr=G()+500,zt()))}break;case 13:Ht(function(){var n=at(e,1);if(n!==null){var a=fe();$e(n,e,1,a)}}),ls(e,1)}};Ei=function(e){if(e.tag===13){var t=at(e,134217728);if(t!==null){var r=fe();$e(t,e,134217728,r)}ls(e,134217728)}};Ec=function(e){if(e.tag===13){var t=jt(e),r=at(e,t);if(r!==null){var n=fe();$e(r,e,t,n)}ls(e,t)}};zc=function(){return A};Pc=function(e,t){var r=A;try{return A=e,t()}finally{A=r}};_l=function(e,t,r){switch(t){case"input":if(Nl(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var n=r[t];if(n!==e&&n.form===e.form){var a=Pa(n);if(!a)throw Error(N(90));ic(n),Nl(n,a)}}}break;case"textarea":oc(e,r);break;case"select":t=r.value,t!=null&&sr(e,!!r.multiple,t,!1)}};hc=es;gc=Ht;var Km={usingClientEntryPoint:!1,Events:[xn,er,Pa,mc,pc,es]},Tr={findFiberByHostInstance:Tt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},qm={bundleType:Tr.bundleType,version:Tr.version,rendererPackageName:Tr.rendererPackageName,rendererConfig:Tr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:it.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=xc(e),e===null?null:e.stateNode},findFiberByHostInstance:Tr.findFiberByHostInstance||Wm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $n=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$n.isDisabled&&$n.supportsFiber)try{Ca=$n.inject(qm),qe=$n}catch{}}Ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Km;Ce.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ss(t))throw Error(N(200));return Hm(e,t,null,r)};Ce.createRoot=function(e,t){if(!ss(e))throw Error(N(299));var r=!1,n="",a=Xu;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=as(e,1,!1,null,null,r,!1,n,a),e[nt]=t.current,nn(e.nodeType===8?e.parentNode:e),new is(t)};Ce.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(N(188)):(e=Object.keys(e).join(","),Error(N(268,e)));return e=xc(t),e=e===null?null:e.stateNode,e};Ce.flushSync=function(e){return Ht(e)};Ce.hydrate=function(e,t,r){if(!Ia(t))throw Error(N(200));return Aa(null,e,t,!0,r)};Ce.hydrateRoot=function(e,t,r){if(!ss(e))throw Error(N(405));var n=r!=null&&r.hydratedSources||null,a=!1,i="",s=Xu;if(r!=null&&(r.unstable_strictMode===!0&&(a=!0),r.identifierPrefix!==void 0&&(i=r.identifierPrefix),r.onRecoverableError!==void 0&&(s=r.onRecoverableError)),t=Gu(t,null,e,1,r??null,a,!1,i,s),e[nt]=t.current,nn(e),n)for(e=0;e<n.length;e++)r=n[e],a=r._getVersion,a=a(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,a]:t.mutableSourceEagerHydrationData.push(r,a);return new Da(t)};Ce.render=function(e,t,r){if(!Ia(t))throw Error(N(200));return Aa(null,e,t,!1,r)};Ce.unmountComponentAtNode=function(e){if(!Ia(e))throw Error(N(40));return e._reactRootContainer?(Ht(function(){Aa(null,null,e,!1,function(){e._reactRootContainer=null,e[nt]=null})}),!0):!1};Ce.unstable_batchedUpdates=es;Ce.unstable_renderSubtreeIntoContainer=function(e,t,r,n){if(!Ia(r))throw Error(N(200));if(e==null||e._reactInternals===void 0)throw Error(N(38));return Aa(e,t,r,!1,n)};Ce.version="18.3.1-next-f1338f8080-20240426";function Ju(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ju)}catch(e){console.error(e)}}Ju(),Jo.exports=Ce;var Ym=Jo.exports,Po=Ym;gl.createRoot=Po.createRoot,gl.hydrateRoot=Po.hydrateRoot;/**
 * @remix-run/router v1.23.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function mn(){return mn=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},mn.apply(null,arguments)}var pt;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(pt||(pt={}));const _o="popstate";function Gm(e){e===void 0&&(e={});function t(n,a){let{pathname:i,search:s,hash:o}=n.location;return ci("",{pathname:i,search:s,hash:o},a.state&&a.state.usr||null,a.state&&a.state.key||"default")}function r(n,a){return typeof a=="string"?a:Na(a)}return Jm(t,r,null,e)}function X(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function os(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function Xm(){return Math.random().toString(36).substr(2,8)}function Lo(e,t){return{usr:e.state,key:e.key,idx:t}}function ci(e,t,r,n){return r===void 0&&(r=null),mn({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?Sr(t):t,{state:r,key:t&&t.key||n||Xm()})}function Na(e){let{pathname:t="/",search:r="",hash:n=""}=e;return r&&r!=="?"&&(t+=r.charAt(0)==="?"?r:"?"+r),n&&n!=="#"&&(t+=n.charAt(0)==="#"?n:"#"+n),t}function Sr(e){let t={};if(e){let r=e.indexOf("#");r>=0&&(t.hash=e.substr(r),e=e.substr(0,r));let n=e.indexOf("?");n>=0&&(t.search=e.substr(n),e=e.substr(0,n)),e&&(t.pathname=e)}return t}function Jm(e,t,r,n){n===void 0&&(n={});let{window:a=document.defaultView,v5Compat:i=!1}=n,s=a.history,o=pt.Pop,c=null,u=m();u==null&&(u=0,s.replaceState(mn({},s.state,{idx:u}),""));function m(){return(s.state||{idx:null}).idx}function d(){o=pt.Pop;let C=m(),h=C==null?null:C-u;u=C,c&&c({action:o,location:w.location,delta:h})}function p(C,h){o=pt.Push;let f=ci(w.location,C,h);u=m()+1;let g=Lo(f,u),j=w.createHref(f);try{s.pushState(g,"",j)}catch(k){if(k instanceof DOMException&&k.name==="DataCloneError")throw k;a.location.assign(j)}i&&c&&c({action:o,location:w.location,delta:1})}function y(C,h){o=pt.Replace;let f=ci(w.location,C,h);u=m();let g=Lo(f,u),j=w.createHref(f);s.replaceState(g,"",j),i&&c&&c({action:o,location:w.location,delta:0})}function v(C){let h=a.location.origin!=="null"?a.location.origin:a.location.href,f=typeof C=="string"?C:Na(C);return f=f.replace(/ $/,"%20"),X(h,"No window.location.(origin|href) available to create URL for href: "+f),new URL(f,h)}let w={get action(){return o},get location(){return e(a,s)},listen(C){if(c)throw new Error("A history only accepts one active listener");return a.addEventListener(_o,d),c=C,()=>{a.removeEventListener(_o,d),c=null}},createHref(C){return t(a,C)},createURL:v,encodeLocation(C){let h=v(C);return{pathname:h.pathname,search:h.search,hash:h.hash}},push:p,replace:y,go(C){return s.go(C)}};return w}var Mo;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(Mo||(Mo={}));function Zm(e,t,r){return r===void 0&&(r="/"),ep(e,t,r)}function ep(e,t,r,n){let a=typeof t=="string"?Sr(t):t,i=cs(a.pathname||"/",r);if(i==null)return null;let s=Zu(e);tp(s);let o=null,c=mp(i);for(let u=0;o==null&&u<s.length;++u)o=up(s[u],c);return o}function Zu(e,t,r,n){t===void 0&&(t=[]),r===void 0&&(r=[]),n===void 0&&(n="");let a=(i,s,o)=>{let c={relativePath:o===void 0?i.path||"":o,caseSensitive:i.caseSensitive===!0,childrenIndex:s,route:i};c.relativePath.startsWith("/")&&(X(c.relativePath.startsWith(n),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+n+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(n.length));let u=Nt([n,c.relativePath]),m=r.concat(c);i.children&&i.children.length>0&&(X(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),Zu(i.children,t,m,u)),!(i.path==null&&!i.index)&&t.push({path:u,score:op(u,i.index),routesMeta:m})};return e.forEach((i,s)=>{var o;if(i.path===""||!((o=i.path)!=null&&o.includes("?")))a(i,s);else for(let c of ed(i.path))a(i,s,c)}),t}function ed(e){let t=e.split("/");if(t.length===0)return[];let[r,...n]=t,a=r.endsWith("?"),i=r.replace(/\?$/,"");if(n.length===0)return a?[i,""]:[i];let s=ed(n.join("/")),o=[];return o.push(...s.map(c=>c===""?i:[i,c].join("/"))),a&&o.push(...s),o.map(c=>e.startsWith("/")&&c===""?"/":c)}function tp(e){e.sort((t,r)=>t.score!==r.score?r.score-t.score:cp(t.routesMeta.map(n=>n.childrenIndex),r.routesMeta.map(n=>n.childrenIndex)))}const rp=/^:[\w-]+$/,np=3,ap=2,lp=1,ip=10,sp=-2,Oo=e=>e==="*";function op(e,t){let r=e.split("/"),n=r.length;return r.some(Oo)&&(n+=sp),t&&(n+=ap),r.filter(a=>!Oo(a)).reduce((a,i)=>a+(rp.test(i)?np:i===""?lp:ip),n)}function cp(e,t){return e.length===t.length&&e.slice(0,-1).every((n,a)=>n===t[a])?e[e.length-1]-t[t.length-1]:0}function up(e,t,r){let{routesMeta:n}=e,a={},i="/",s=[];for(let o=0;o<n.length;++o){let c=n[o],u=o===n.length-1,m=i==="/"?t:t.slice(i.length)||"/",d=dp({path:c.relativePath,caseSensitive:c.caseSensitive,end:u},m),p=c.route;if(!d)return null;Object.assign(a,d.params),s.push({params:a,pathname:Nt([i,d.pathname]),pathnameBase:yp(Nt([i,d.pathnameBase])),route:p}),d.pathnameBase!=="/"&&(i=Nt([i,d.pathnameBase]))}return s}function dp(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[r,n]=fp(e.path,e.caseSensitive,e.end),a=t.match(r);if(!a)return null;let i=a[0],s=i.replace(/(.)\/+$/,"$1"),o=a.slice(1);return{params:n.reduce((u,m,d)=>{let{paramName:p,isOptional:y}=m;if(p==="*"){let w=o[d]||"";s=i.slice(0,i.length-w.length).replace(/(.)\/+$/,"$1")}const v=o[d];return y&&!v?u[p]=void 0:u[p]=(v||"").replace(/%2F/g,"/"),u},{}),pathname:i,pathnameBase:s,pattern:e}}function fp(e,t,r){t===void 0&&(t=!1),r===void 0&&(r=!0),os(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let n=[],a="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(s,o,c)=>(n.push({paramName:o,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(n.push({paramName:"*"}),a+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):r?a+="\\/*$":e!==""&&e!=="/"&&(a+="(?:(?=\\/|$))"),[new RegExp(a,t?void 0:"i"),n]}function mp(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return os(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function cs(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let r=t.endsWith("/")?t.length-1:t.length,n=e.charAt(r);return n&&n!=="/"?null:e.slice(r)||"/"}const pp=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,hp=e=>pp.test(e);function gp(e,t){t===void 0&&(t="/");let{pathname:r,search:n="",hash:a=""}=typeof e=="string"?Sr(e):e,i;if(r)if(hp(r))i=r;else{if(r.includes("//")){let s=r;r=td(r),os(!1,"Pathnames cannot have embedded double slashes - normalizing "+(s+" -> "+r))}r.startsWith("/")?i=Ro(r.substring(1),"/"):i=Ro(r,t)}else i=t;return{pathname:i,search:xp(n),hash:wp(a)}}function Ro(e,t){let r=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(a=>{a===".."?r.length>1&&r.pop():a!=="."&&r.push(a)}),r.length>1?r.join("/"):"/"}function hl(e,t,r,n){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(n)+"].  Please separate it out to the ")+("`to."+r+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function vp(e){return e.filter((t,r)=>r===0||t.route.path&&t.route.path.length>0)}function us(e,t){let r=vp(e);return t?r.map((n,a)=>a===r.length-1?n.pathname:n.pathnameBase):r.map(n=>n.pathnameBase)}function ds(e,t,r,n){n===void 0&&(n=!1);let a;typeof e=="string"?a=Sr(e):(a=mn({},e),X(!a.pathname||!a.pathname.includes("?"),hl("?","pathname","search",a)),X(!a.pathname||!a.pathname.includes("#"),hl("#","pathname","hash",a)),X(!a.search||!a.search.includes("#"),hl("#","search","hash",a)));let i=e===""||a.pathname==="",s=i?"/":a.pathname,o;if(s==null)o=r;else{let d=t.length-1;if(!n&&s.startsWith("..")){let p=s.split("/");for(;p[0]==="..";)p.shift(),d-=1;a.pathname=p.join("/")}o=d>=0?t[d]:"/"}let c=gp(a,o),u=s&&s!=="/"&&s.endsWith("/"),m=(i||s===".")&&r.endsWith("/");return!c.pathname.endsWith("/")&&(u||m)&&(c.pathname+="/"),c}const td=e=>e.replace(/\/\/+/g,"/"),Nt=e=>td(e.join("/")),yp=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),xp=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,wp=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function jp(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const rd=["post","put","patch","delete"];new Set(rd);const kp=["get",...rd];new Set(kp);/**
 * React Router v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function pn(){return pn=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},pn.apply(null,arguments)}const fs=x.createContext(null),Np=x.createContext(null),Pt=x.createContext(null),$a=x.createContext(null),_t=x.createContext({outlet:null,matches:[],isDataRoute:!1}),nd=x.createContext(null);function Sp(e,t){let{relative:r}=t===void 0?{}:t;Cr()||X(!1);let{basename:n,navigator:a}=x.useContext(Pt),{hash:i,pathname:s,search:o}=ld(e,{relative:r}),c=s;return n!=="/"&&(c=s==="/"?n:Nt([n,s])),a.createHref({pathname:c,search:o,hash:i})}function Cr(){return x.useContext($a)!=null}function Kt(){return Cr()||X(!1),x.useContext($a).location}function ad(e){x.useContext(Pt).static||x.useLayoutEffect(e)}function Be(){let{isDataRoute:e}=x.useContext(_t);return e?Dp():Cp()}function Cp(){Cr()||X(!1);let e=x.useContext(fs),{basename:t,future:r,navigator:n}=x.useContext(Pt),{matches:a}=x.useContext(_t),{pathname:i}=Kt(),s=JSON.stringify(us(a,r.v7_relativeSplatPath)),o=x.useRef(!1);return ad(()=>{o.current=!0}),x.useCallback(function(u,m){if(m===void 0&&(m={}),!o.current)return;if(typeof u=="number"){n.go(u);return}let d=ds(u,JSON.parse(s),i,m.relative==="path");e==null&&t!=="/"&&(d.pathname=d.pathname==="/"?t:Nt([t,d.pathname])),(m.replace?n.replace:n.push)(d,m.state,m)},[t,n,s,i,e])}function ld(e,t){let{relative:r}=t===void 0?{}:t,{future:n}=x.useContext(Pt),{matches:a}=x.useContext(_t),{pathname:i}=Kt(),s=JSON.stringify(us(a,n.v7_relativeSplatPath));return x.useMemo(()=>ds(e,JSON.parse(s),i,r==="path"),[e,s,i,r])}function bp(e,t){return Ep(e,t)}function Ep(e,t,r,n){Cr()||X(!1);let{navigator:a}=x.useContext(Pt),{matches:i}=x.useContext(_t),s=i[i.length-1],o=s?s.params:{};s&&s.pathname;let c=s?s.pathnameBase:"/";s&&s.route;let u=Kt(),m;if(t){var d;let C=typeof t=="string"?Sr(t):t;c==="/"||(d=C.pathname)!=null&&d.startsWith(c)||X(!1),m=C}else m=u;let p=m.pathname||"/",y=p;if(c!=="/"){let C=c.replace(/^\//,"").split("/");y="/"+p.replace(/^\//,"").split("/").slice(C.length).join("/")}let v=Zm(e,{pathname:y}),w=Mp(v&&v.map(C=>Object.assign({},C,{params:Object.assign({},o,C.params),pathname:Nt([c,a.encodeLocation?a.encodeLocation(C.pathname).pathname:C.pathname]),pathnameBase:C.pathnameBase==="/"?c:Nt([c,a.encodeLocation?a.encodeLocation(C.pathnameBase).pathname:C.pathnameBase])})),i,r,n);return t&&w?x.createElement($a.Provider,{value:{location:pn({pathname:"/",search:"",hash:"",state:null,key:"default"},m),navigationType:pt.Pop}},w):w}function zp(){let e=Fp(),t=jp(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),r=e instanceof Error?e.stack:null,a={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{style:{fontStyle:"italic"}},t),r?x.createElement("pre",{style:a},r):null,null)}const Pp=x.createElement(zp,null);class _p extends x.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,r){return r.location!==t.location||r.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:r.error,location:r.location,revalidation:t.revalidation||r.revalidation}}componentDidCatch(t,r){console.error("React Router caught the following error during render",t,r)}render(){return this.state.error!==void 0?x.createElement(_t.Provider,{value:this.props.routeContext},x.createElement(nd.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Lp(e){let{routeContext:t,match:r,children:n}=e,a=x.useContext(fs);return a&&a.static&&a.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=r.route.id),x.createElement(_t.Provider,{value:t},n)}function Mp(e,t,r,n){var a;if(t===void 0&&(t=[]),r===void 0&&(r=null),n===void 0&&(n=null),e==null){var i;if(!r)return null;if(r.errors)e=r.matches;else if((i=n)!=null&&i.v7_partialHydration&&t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let s=e,o=(a=r)==null?void 0:a.errors;if(o!=null){let m=s.findIndex(d=>d.route.id&&(o==null?void 0:o[d.route.id])!==void 0);m>=0||X(!1),s=s.slice(0,Math.min(s.length,m+1))}let c=!1,u=-1;if(r&&n&&n.v7_partialHydration)for(let m=0;m<s.length;m++){let d=s[m];if((d.route.HydrateFallback||d.route.hydrateFallbackElement)&&(u=m),d.route.id){let{loaderData:p,errors:y}=r,v=d.route.loader&&p[d.route.id]===void 0&&(!y||y[d.route.id]===void 0);if(d.route.lazy||v){c=!0,u>=0?s=s.slice(0,u+1):s=[s[0]];break}}}return s.reduceRight((m,d,p)=>{let y,v=!1,w=null,C=null;r&&(y=o&&d.route.id?o[d.route.id]:void 0,w=d.route.errorElement||Pp,c&&(u<0&&p===0?(Ip("route-fallback"),v=!0,C=null):u===p&&(v=!0,C=d.route.hydrateFallbackElement||null)));let h=t.concat(s.slice(0,p+1)),f=()=>{let g;return y?g=w:v?g=C:d.route.Component?g=x.createElement(d.route.Component,null):d.route.element?g=d.route.element:g=m,x.createElement(Lp,{match:d,routeContext:{outlet:m,matches:h,isDataRoute:r!=null},children:g})};return r&&(d.route.ErrorBoundary||d.route.errorElement||p===0)?x.createElement(_p,{location:r.location,revalidation:r.revalidation,component:w,error:y,children:f(),routeContext:{outlet:null,matches:h,isDataRoute:!0}}):f()},null)}var id=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(id||{}),sd=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(sd||{});function Op(e){let t=x.useContext(fs);return t||X(!1),t}function Rp(e){let t=x.useContext(Np);return t||X(!1),t}function Tp(e){let t=x.useContext(_t);return t||X(!1),t}function od(e){let t=Tp(),r=t.matches[t.matches.length-1];return r.route.id||X(!1),r.route.id}function Fp(){var e;let t=x.useContext(nd),r=Rp(),n=od();return t!==void 0?t:(e=r.errors)==null?void 0:e[n]}function Dp(){let{router:e}=Op(id.UseNavigateStable),t=od(sd.UseNavigateStable),r=x.useRef(!1);return ad(()=>{r.current=!0}),x.useCallback(function(a,i){i===void 0&&(i={}),r.current&&(typeof a=="number"?e.navigate(a):e.navigate(a,pn({fromRouteId:t},i)))},[e,t])}const To={};function Ip(e,t,r){To[e]||(To[e]=!0)}function Ap(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function ui(e){let{to:t,replace:r,state:n,relative:a}=e;Cr()||X(!1);let{future:i,static:s}=x.useContext(Pt),{matches:o}=x.useContext(_t),{pathname:c}=Kt(),u=Be(),m=ds(t,us(o,i.v7_relativeSplatPath),c,a==="path"),d=JSON.stringify(m);return x.useEffect(()=>u(JSON.parse(d),{replace:r,state:n,relative:a}),[u,d,a,r,n]),null}function oe(e){X(!1)}function $p(e){let{basename:t="/",children:r=null,location:n,navigationType:a=pt.Pop,navigator:i,static:s=!1,future:o}=e;Cr()&&X(!1);let c=t.replace(/^\/*/,"/"),u=x.useMemo(()=>({basename:c,navigator:i,static:s,future:pn({v7_relativeSplatPath:!1},o)}),[c,o,i,s]);typeof n=="string"&&(n=Sr(n));let{pathname:m="/",search:d="",hash:p="",state:y=null,key:v="default"}=n,w=x.useMemo(()=>{let C=cs(m,c);return C==null?null:{location:{pathname:C,search:d,hash:p,state:y,key:v},navigationType:a}},[c,m,d,p,y,v,a]);return w==null?null:x.createElement(Pt.Provider,{value:u},x.createElement($a.Provider,{children:r,value:w}))}function Up(e){let{children:t,location:r}=e;return bp(di(t),r)}new Promise(()=>{});function di(e,t){t===void 0&&(t=[]);let r=[];return x.Children.forEach(e,(n,a)=>{if(!x.isValidElement(n))return;let i=[...t,a];if(n.type===x.Fragment){r.push.apply(r,di(n.props.children,i));return}n.type!==oe&&X(!1),!n.props.index||!n.props.children||X(!1);let s={id:n.props.id||i.join("-"),caseSensitive:n.props.caseSensitive,element:n.props.element,Component:n.props.Component,index:n.props.index,path:n.props.path,loader:n.props.loader,action:n.props.action,errorElement:n.props.errorElement,ErrorBoundary:n.props.ErrorBoundary,hasErrorBoundary:n.props.ErrorBoundary!=null||n.props.errorElement!=null,shouldRevalidate:n.props.shouldRevalidate,handle:n.props.handle,lazy:n.props.lazy};n.props.children&&(s.children=di(n.props.children,i)),r.push(s)}),r}/**
 * React Router DOM v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function fi(){return fi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},fi.apply(null,arguments)}function Bp(e,t){if(e==null)return{};var r={};for(var n in e)if({}.hasOwnProperty.call(e,n)){if(t.indexOf(n)!==-1)continue;r[n]=e[n]}return r}function Vp(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Hp(e,t){return e.button===0&&(!t||t==="_self")&&!Vp(e)}function mi(e){return e===void 0&&(e=""),new URLSearchParams(typeof e=="string"||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,r)=>{let n=e[r];return t.concat(Array.isArray(n)?n.map(a=>[r,a]):[[r,n]])},[]))}function Wp(e,t){let r=mi(e);return t&&t.forEach((n,a)=>{r.has(a)||t.getAll(a).forEach(i=>{r.append(a,i)})}),r}const Qp=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],Kp="6";try{window.__reactRouterVersion=Kp}catch{}const qp="startTransition",Fo=Dd[qp];function Yp(e){let{basename:t,children:r,future:n,window:a}=e,i=x.useRef();i.current==null&&(i.current=Gm({window:a,v5Compat:!0}));let s=i.current,[o,c]=x.useState({action:s.action,location:s.location}),{v7_startTransition:u}=n||{},m=x.useCallback(d=>{u&&Fo?Fo(()=>c(d)):c(d)},[c,u]);return x.useLayoutEffect(()=>s.listen(m),[s,m]),x.useEffect(()=>Ap(n),[n]),x.createElement($p,{basename:t,children:r,location:o.location,navigationType:o.action,navigator:s,future:n})}const Gp=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Xp=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,M=x.forwardRef(function(t,r){let{onClick:n,relative:a,reloadDocument:i,replace:s,state:o,target:c,to:u,preventScrollReset:m,viewTransition:d}=t,p=Bp(t,Qp),{basename:y}=x.useContext(Pt),v,w=!1;if(typeof u=="string"&&Xp.test(u)&&(v=u,Gp))try{let g=new URL(window.location.href),j=u.startsWith("//")?new URL(g.protocol+u):new URL(u),k=cs(j.pathname,y);j.origin===g.origin&&k!=null?u=k+j.search+j.hash:w=!0}catch{}let C=Sp(u,{relative:a}),h=Jp(u,{replace:s,state:o,target:c,preventScrollReset:m,relative:a,viewTransition:d});function f(g){n&&n(g),g.defaultPrevented||h(g)}return x.createElement("a",fi({},p,{href:v||C,onClick:w||i?n:f,ref:r,target:c}))});var Do;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(Do||(Do={}));var Io;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(Io||(Io={}));function Jp(e,t){let{target:r,replace:n,state:a,preventScrollReset:i,relative:s,viewTransition:o}=t===void 0?{}:t,c=Be(),u=Kt(),m=ld(e,{relative:s});return x.useCallback(d=>{if(Hp(d,r)){d.preventDefault();let p=n!==void 0?n:Na(u)===Na(m);c(e,{replace:p,state:a,preventScrollReset:i,relative:s,viewTransition:o})}},[u,c,m,n,a,r,e,i,s,o])}function ms(e){let t=x.useRef(mi(e)),r=x.useRef(!1),n=Kt(),a=x.useMemo(()=>Wp(n.search,r.current?null:t.current),[n.search]),i=Be(),s=x.useCallback((o,c)=>{const u=mi(typeof o=="function"?o(a):o);r.current=!0,i("?"+u,c)},[i,a]);return[a,s]}const cd=x.createContext(),Zp=({children:e})=>{const[t,r]=x.useState(null),[n,a]=x.useState(!0),[i,s]=x.useState(null),o=(d,p="success")=>{s({message:d,type:p}),setTimeout(()=>{s(null)},3e3)};x.useEffect(()=>{const d=localStorage.getItem("userInfo");if(d)try{r(JSON.parse(d))}catch{localStorage.removeItem("userInfo")}a(!1)},[]);const c=async(d,p,y)=>{try{const v=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:d,email:p,password:y})}),w=await v.json();if(!v.ok)throw new Error(w.message||"Registration failed");return r(w),localStorage.setItem("userInfo",JSON.stringify(w)),o("Registration successful! Welcome.","success"),{success:!0}}catch(v){return o(v.message,"error"),{success:!1,error:v.message}}},u=async(d,p)=>{try{const y=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:d,password:p})}),v=await y.json();if(!y.ok)throw new Error(v.message||"Login failed");return r(v),localStorage.setItem("userInfo",JSON.stringify(v)),o(`Welcome back, ${v.name}!`,"success"),{success:!0}}catch(y){return o(y.message,"error"),{success:!1,error:y.message}}},m=()=>{r(null),localStorage.removeItem("userInfo"),localStorage.removeItem("cartItems"),o("Logged out successfully.","success")};return l.jsxs(cd.Provider,{value:{user:t,loading:n,register:c,login:u,logout:m,toast:i,showToast:o},children:[e,i&&l.jsxs("div",{className:`custom-toast ${i.type}`,children:[l.jsx("span",{children:i.type==="success"?"✨":"⚠️"}),l.jsx("span",{children:i.message})]})]})},he=()=>x.useContext(cd),ud=x.createContext(),eh=({children:e})=>{const[t,r]=x.useState([]),{showToast:n}=he();x.useEffect(()=>{const m=localStorage.getItem("cartItems");if(m)try{r(JSON.parse(m))}catch{localStorage.removeItem("cartItems")}},[]),x.useEffect(()=>{localStorage.setItem("cartItems",JSON.stringify(t))},[t]);const a=(m,d=1)=>{r(p=>p.find(v=>v.food===m._id)?(n(`Updated quantity of ${m.name} in cart.`,"success"),p.map(v=>v.food===m._id?{...v,quantity:v.quantity+d}:v)):(n(`${m.name} added to cart.`,"success"),[...p,{food:m._id,name:m.name,image:m.image,price:m.price,quantity:d}]))},i=(m,d)=>{r(p=>p.filter(y=>y.food!==m)),d&&n(`${d} removed from cart.`,"success")},s=(m,d)=>{if(d<=0){i(m);return}r(p=>p.map(y=>y.food===m?{...y,quantity:d}:y))},o=()=>{r([]),localStorage.removeItem("cartItems")},c=t.reduce((m,d)=>m+d.quantity,0),u=t.reduce((m,d)=>m+d.price*d.quantity,0);return l.jsx(ud.Provider,{value:{cartItems:t,addToCart:a,removeFromCart:i,updateQuantity:s,clearCart:o,totalItems:c,totalAmount:u},children:e})},jn=()=>x.useContext(ud);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const th=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),dd=(...e)=>e.filter((t,r,n)=>!!t&&n.indexOf(t)===r).join(" ");/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nh=x.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:r=2,absoluteStrokeWidth:n,className:a="",children:i,iconNode:s,...o},c)=>x.createElement("svg",{ref:c,...rh,width:t,height:t,stroke:e,strokeWidth:n?Number(r)*24/Number(t):r,className:dd("lucide",a),...o},[...s.map(([u,m])=>x.createElement(u,m)),...Array.isArray(i)?i:[i]]));/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=(e,t)=>{const r=x.forwardRef(({className:n,...a},i)=>x.createElement(nh,{ref:i,iconNode:t,className:dd(`lucide-${th(e)}`,n),...a}));return r.displayName=`${e}`,r};/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ah=R("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wr=R("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lh=R("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ih=R("BadgeCheck",[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sh=R("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oh=R("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ch=R("CircleCheckBig",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fd=R("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ps=R("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uh=R("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const md=R("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dh=R("DollarSign",[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fh=R("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pd=R("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mh=R("LogIn",[["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",key:"u53s6r"}],["polyline",{points:"10 17 15 12 10 7",key:"1ail0h"}],["line",{x1:"15",x2:"3",y1:"12",y2:"12",key:"v6grx8"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ao=R("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kn=R("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hn=R("MapPin",[["path",{d:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z",key:"2oe9fu"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ph=R("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hd=R("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hh=R("Pen",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hs=R("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gs=R("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gd=R("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gh=R("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vh=R("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vs=R("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=R("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xh=R("ShoppingBag",[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wh=R("ShoppingCart",[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jh=R("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=R("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ys=R("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nh=R("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=R("Truck",[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ch=R("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bh=R("UserPlus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xs=R("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vd=R("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eh=R("Utensils",[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",key:"j28e5"}]]);/**
 * @license lucide-react v0.395.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yd=R("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),xd=({food:e})=>{const{cartItems:t,addToCart:r,updateQuantity:n}=jn(),{user:a}=he(),i=Be(),s=t.find(u=>u.food===e._id),o=u=>new Intl.NumberFormat("en-LK",{style:"currency",currency:"LKR",minimumFractionDigits:2}).format(u),c=!a||a.role==="customer";return l.jsxs("div",{className:`food-card ${e.isAvailable?"":"sold-out"}`,children:[l.jsx("span",{className:"food-category-badge",children:e.category}),l.jsxs("div",{className:"food-img-container",children:[l.jsx("img",{src:e.image,alt:e.name,loading:"lazy"}),!e.isAvailable&&l.jsx("div",{className:"out-of-stock-overlay",children:"Out of Stock"})]}),l.jsxs("div",{className:"food-card-body",children:[l.jsx("h3",{className:"food-title",children:e.name}),l.jsx("p",{className:"food-description",children:e.description}),l.jsxs("div",{className:"food-card-footer",children:[l.jsx("span",{className:"food-price",children:o(e.price)}),c&&l.jsx("div",{className:"food-cart-actions",children:e.isAvailable?s?l.jsxs("div",{className:"food-cart-actions",children:[l.jsxs("div",{className:"qty-selector",children:[l.jsx("button",{onClick:()=>n(e._id,s.quantity-1),className:"qty-btn",children:l.jsx(hd,{size:14})}),l.jsx("span",{className:"qty-val",children:s.quantity}),l.jsx("button",{onClick:()=>n(e._id,s.quantity+1),className:"qty-btn",children:l.jsx(gs,{size:14})})]}),l.jsx("button",{onClick:()=>i("/cart"),className:"btn-view-cart",children:"View cart"})]}):l.jsxs("button",{onClick:()=>r(e),className:"btn-add-cart",children:[l.jsx(wh,{size:16})," Add"]}):l.jsx("button",{className:"btn-add-cart",disabled:!0,children:"Unavailable"})})]})]}),l.jsx("style",{children:`
        .food-card {
          background-color: var(--bg-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          transition: var(--transition);
          position: relative;
          display: flex;
          flex-direction: column;
        }
        .food-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-hover);
        }
        .food-category-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background-color: var(--secondary);
          color: var(--text-light);
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-full);
          font-size: 0.7rem;
          font-weight: 700;
          z-index: 2;
          text-transform: uppercase;
        }
        .food-img-container {
          position: relative;
          width: 100%;
          height: 200px;
          overflow: hidden;
          background-color: var(--bg-accent);
        }
        .food-img-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .food-card:hover .food-img-container img {
          transform: scale(1.08);
        }
        .out-of-stock-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.6);
          color: var(--text-light);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.1rem;
          z-index: 1;
        }
        .food-card-body {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .food-title {
          font-size: 1.15rem;
          color: var(--secondary);
          margin-bottom: 0.5rem;
        }
        .food-description {
          color: var(--text-muted);
          font-size: 0.85rem;
          line-height: 1.5;
          margin-bottom: 1.25rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
          height: 2.55rem;
        }
        .food-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
        }
        .food-price {
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--secondary);
        }
        .btn-add-cart {
          background-color: var(--primary);
          color: var(--text-light);
          border: none;
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          transition: var(--transition);
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .btn-add-cart:hover {
          background-color: var(--primary-hover);
          transform: translateY(-1px);
        }
        .food-cart-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .btn-view-cart {
          background: var(--bg-accent);
          border: 1px solid var(--border);
          color: var(--primary);
          padding: 0.45rem 0.7rem;
          border-radius: var(--radius-full);
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          transition: var(--transition);
        }
        .btn-view-cart:hover {
          background: var(--primary-light);
        }
        .qty-selector {
          display: flex;
          align-items: center;
          background-color: var(--bg-accent);
          border-radius: var(--radius-full);
          padding: 2px;
          border: 1px solid var(--border);
        }
        .qty-btn {
          background-color: var(--bg-card);
          border: none;
          color: var(--secondary);
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
        }
        .qty-btn:hover {
          background-color: var(--primary-light);
          color: var(--primary);
        }
        .qty-val {
          font-weight: 700;
          padding: 0 0.75rem;
          font-size: 0.85rem;
          color: var(--secondary);
          min-width: 24px;
          text-align: center;
        }
        .sold-out {
          opacity: 0.75;
        }
      `})]})},zh=()=>{const[e,t]=x.useState([]),[r,n]=x.useState(!0),a=Be();x.useEffect(()=>{(async()=>{try{const o=await fetch("/api/foods");if(o.ok){const c=await o.json();t(c.slice(0,4))}}catch(o){console.error("Error fetching featured foods:",o)}finally{n(!1)}})()},[]);const i=[{name:"Pizza",emoji:"🍕",color:"#ffedd5"},{name:"Burger",emoji:"🍔",color:"#fee2e2"},{name:"Cake",emoji:"🍰",color:"#f3e8ff"},{name:"Pasta",emoji:"🍝",color:"#fef9c3"},{name:"Beverage",emoji:"🥤",color:"#e0f2fe"},{name:"Dessert",emoji:"🍨",color:"#dcfce7"}];return l.jsxs("div",{className:"home-page animate-fade-in",children:[l.jsx("section",{className:"hero-section",children:l.jsxs("div",{className:"container hero-container",children:[l.jsxs("div",{className:"hero-content",children:[l.jsx("span",{className:"hero-tagline animate-float",children:"🚀 Fast & Reliable Delivery"}),l.jsx("h1",{className:"hero-title",children:"Delicious Food, Made Easy"}),l.jsx("p",{className:"hero-description",children:"Order your favorite pizzas, premium burgers, decadent cakes, and more from the comfort of your home. Secure checkout by PayHere sandbox."}),l.jsxs("div",{className:"hero-actions",children:[l.jsxs(M,{to:"/menu",className:"btn btn-primary",children:["Order Online Now ",l.jsx(wr,{size:18})]}),l.jsx(M,{to:"/menu",className:"btn btn-ghost",children:"View All Menu"})]})]}),l.jsx("div",{className:"hero-image-wrapper",children:l.jsx("img",{src:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800",alt:"Gourmet Platter",className:"hero-img animate-float"})})]})}),l.jsx("section",{className:"section categories-section",children:l.jsxs("div",{className:"container",children:[l.jsxs("div",{className:"text-center",children:[l.jsx("h2",{className:"section-title",children:"Explore Categories"}),l.jsx("p",{className:"section-subtitle",children:"Jump straight to what you crave right now"})]}),l.jsx("div",{className:"grid-6 categories-grid",children:i.map(s=>l.jsxs("div",{className:"category-card",onClick:()=>a(`/menu?category=${s.name}`),style:{"--cat-bg":s.color},children:[l.jsx("span",{className:"category-emoji",children:s.emoji}),l.jsxs("span",{className:"category-name",children:[s.name,"s"]})]},s.name))})]})}),l.jsx("section",{className:"section featured-section",children:l.jsxs("div",{className:"container",children:[l.jsxs("div",{className:"text-center",children:[l.jsx("h2",{className:"section-title",children:"Chef's Recommendations"}),l.jsx("p",{className:"section-subtitle",children:"Our most popular and highly rated culinary creations"})]}),r?l.jsx("div",{style:{display:"flex",justifyContent:"center",padding:"3rem"},children:l.jsx("div",{className:"spinner spinner-lg"})}):e.length>0?l.jsx("div",{className:"grid-4",children:e.map(s=>l.jsx(xd,{food:s},s._id))}):l.jsx("p",{className:"text-center text-muted",children:"No dishes currently listed in menu."}),l.jsx("div",{className:"text-center view-more-wrapper",children:l.jsxs(M,{to:"/menu",className:"btn btn-outline",children:["Explore Full Catalog ",l.jsx(wr,{size:16})]})})]})}),l.jsx("section",{className:"section features-banner",children:l.jsxs("div",{className:"container grid-3 features-grid",children:[l.jsxs("div",{className:"feature-item glass-card",children:[l.jsx("div",{className:"feature-icon",children:l.jsx(Sh,{size:24})}),l.jsx("h3",{children:"Super Fast Delivery"}),l.jsx("p",{children:"Your food will be delivered warm and fresh to your shipping address in under 45 minutes guaranteed."})]}),l.jsxs("div",{className:"feature-item glass-card",children:[l.jsx("div",{className:"feature-icon",children:l.jsx(lh,{size:24})}),l.jsx("h3",{children:"Master Chef Recipes"}),l.jsx("p",{children:"Every single dish on our menu is prepared using locally sourced premium ingredients and authentic culinary designs."})]}),l.jsxs("div",{className:"feature-item glass-card",children:[l.jsx("div",{className:"feature-icon",children:l.jsx(vs,{size:24})}),l.jsx("h3",{children:"PayHere Sandbox"}),l.jsx("p",{children:"Seamlessly process mock transactions in Sri Lanka's leading sandbox gateway with detailed checkout hashing."})]})]})}),l.jsx("style",{children:`
        /* Hero Section */
        .hero-section {
          background: linear-gradient(135deg, hsl(30, 20%, 98%) 0%, hsl(14, 100%, 94%) 100%);
          padding: 6rem 0;
          overflow: hidden;
        }
        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          align-items: center;
          gap: 4rem;
        }
        .hero-tagline {
          display: inline-block;
          background-color: var(--primary-light);
          color: var(--primary);
          padding: 0.4rem 1rem;
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: 0.85rem;
          margin-bottom: 1.5rem;
          box-shadow: 0 4px 12px rgba(255, 107, 74, 0.1);
        }
        .hero-title {
          font-size: 4rem;
          font-weight: 900;
          line-height: 1.15;
          margin-bottom: 1.5rem;
          letter-spacing: -1px;
        }
        .hero-description {
          color: var(--text-muted);
          font-size: 1.15rem;
          margin-bottom: 2.5rem;
          max-width: 550px;
        }
        .hero-actions {
          display: flex;
          gap: 1.25rem;
        }
        .hero-image-wrapper {
          position: relative;
          display: flex;
          justify-content: center;
        }
        .hero-img {
          width: 100%;
          max-width: 500px;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          border: 4px solid var(--bg-card);
        }
        
        /* Categories */
        .categories-section {
          background-color: var(--bg-card);
        }
        .grid-6 {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 1.5rem;
        }
        .category-card {
          background-color: var(--cat-bg);
          border-radius: var(--radius-md);
          padding: 2rem 1rem;
          text-align: center;
          cursor: pointer;
          transition: var(--transition);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          border: 1px solid transparent;
        }
        .category-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-md);
          border-color: rgba(0, 0, 0, 0.05);
        }
        .category-emoji {
          font-size: 3rem;
          transition: transform 0.3s ease;
        }
        .category-card:hover .category-emoji {
          transform: scale(1.15);
        }
        .category-name {
          font-weight: 700;
          font-family: 'Outfit', sans-serif;
          color: var(--secondary);
          font-size: 1rem;
        }

        /* Recommendation Section */
        .view-more-wrapper {
          margin-top: 3.5rem;
        }

        /* Features Section */
        .features-banner {
          background-color: var(--bg-accent);
        }
        .feature-item {
          padding: 3rem 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .feature-icon {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background-color: var(--primary);
          color: var(--text-light);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.5rem;
          box-shadow: var(--shadow-glow);
        }
        .feature-item h3 {
          font-size: 1.25rem;
        }
        .feature-item p {
          color: var(--text-muted);
          font-size: 0.9rem;
          line-height: 1.6;
        }

        @media (max-width: 1024px) {
          .hero-title { font-size: 3rem; }
          .grid-6 { grid-template-columns: repeat(3, 1fr); }
        }

        @media (max-width: 768px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 3rem;
          }
          .hero-description {
            margin: 0 auto 2rem auto;
          }
          .hero-actions {
            justify-content: center;
          }
          .grid-6 {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `})]})},Ph=()=>{const[e,t]=x.useState([]),[r,n]=x.useState(!0),[a,i]=ms(),[s,o]=x.useState(""),c=a.get("category")||"All";x.useEffect(()=>{const d=async()=>{n(!0);try{let y="/api/foods";const v=[];c&&c!=="All"&&v.push(`category=${c}`),s&&v.push(`search=${encodeURIComponent(s)}`),v.length>0&&(y+=`?${v.join("&")}`);const w=await fetch(y);if(w.ok){const C=await w.json();t(C)}}catch(y){console.error("Error fetching foods menu:",y)}finally{n(!1)}},p=setTimeout(()=>{d()},300);return()=>clearTimeout(p)},[c,s]);const u=["All","Pizza","Burger","Cake","Pasta","Beverage","Dessert"],m=d=>{d==="All"?a.delete("category"):a.set("category",d),i(a)};return l.jsxs("div",{className:"menu-page section",children:[l.jsxs("div",{className:"container",children:[l.jsxs("div",{className:"menu-header-flex mb-5",children:[l.jsxs("div",{children:[l.jsx("h1",{className:"menu-page-title",children:"Discover Our Menu"}),l.jsx("p",{className:"text-muted",children:"Fresh, flavorful, and delivered hot to your doorstep"})]}),l.jsxs("div",{className:"search-box-wrapper",children:[l.jsx(gh,{size:18,className:"search-icon"}),l.jsx("input",{type:"text",className:"form-input search-input",placeholder:"Search for dishes...",value:s,onChange:d=>o(d.target.value)})]})]}),l.jsxs("div",{className:"category-tabs-container mb-5",children:[l.jsx(jh,{size:16,className:"filter-icon"}),l.jsx("div",{className:"category-tabs",children:u.map(d=>l.jsx("button",{onClick:()=>m(d),className:`category-tab-btn ${c===d?"active":""}`,children:d},d))})]}),r?l.jsx("div",{style:{display:"flex",justifyContent:"center",padding:"5rem 0"},children:l.jsx("div",{className:"spinner spinner-lg"})}):e.length>0?l.jsx("div",{className:"grid-4 animate-fade-in",children:e.map(d=>l.jsx(xd,{food:d},d._id))}):l.jsxs("div",{className:"no-results-card text-center glass-card animate-slide-up",children:[l.jsx("span",{style:{fontSize:"3rem"},children:"🔍"}),l.jsx("h3",{children:"No Dishes Found"}),l.jsx("p",{className:"text-muted",children:"We couldn't find any food items matching your active filters or query. Try another search terms!"}),l.jsx("button",{onClick:()=>{o(""),m("All")},className:"btn btn-primary btn-sm",children:"Clear All Filters"})]})]}),l.jsx("style",{children:`
        .menu-header-flex {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 2rem;
        }
        .menu-page-title {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }
        .search-box-wrapper {
          position: relative;
          width: 100%;
          max-width: 350px;
        }
        .search-icon {
          position: absolute;
          left: 1.25rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }
        .search-input {
          padding-left: 3rem !important;
          border-radius: var(--radius-full) !important;
          height: 48px;
        }
        
        /* Category Tabs */
        .category-tabs-container {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          border-bottom: 1px solid var(--border);
          padding-bottom: 1rem;
          overflow-x: auto;
          scrollbar-width: none; /* Firefox */
        }
        .category-tabs-container::-webkit-scrollbar {
          display: none; /* Chrome/Safari */
        }
        .filter-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .category-tabs {
          display: flex;
          gap: 0.75rem;
        }
        .category-tab-btn {
          background-color: var(--bg-card);
          border: 1px solid var(--border);
          padding: 0.6rem 1.25rem;
          border-radius: var(--radius-full);
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition);
          white-space: nowrap;
        }
        .category-tab-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
        }
        .category-tab-btn.active {
          background-color: var(--primary);
          color: var(--text-light);
          border-color: var(--primary);
          box-shadow: var(--shadow-glow);
        }

        /* No results card */
        .no-results-card {
          padding: 4rem 2rem;
          max-width: 500px;
          margin: 3rem auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        @media (max-width: 768px) {
          .menu-header-flex {
            flex-direction: column;
            align-items: stretch;
            gap: 1.5rem;
          }
          .search-box-wrapper {
            max-width: none;
          }
        }
      `})]})},_h=()=>{const[e,t]=x.useState(""),[r,n]=x.useState(""),[a,i]=x.useState(!1),{user:s,login:o}=he(),c=Be();x.useEffect(()=>{s&&(s.role==="admin"?c("/admin"):c("/"))},[s,c]);const u=async m=>{if(m.preventDefault(),!e||!r)return;i(!0);const d=await o(e,r);i(!1),d.success};return l.jsxs("div",{className:"auth-page-container section",children:[l.jsx("div",{className:"container auth-flex",children:l.jsxs("div",{className:"glass-card auth-card animate-slide-up",children:[l.jsxs("div",{className:"auth-header text-center",children:[l.jsx("div",{className:"auth-icon-circle animate-float",children:l.jsx(mh,{size:28})}),l.jsx("h2",{children:"Welcome Back"}),l.jsx("p",{children:"Enter your details to access your gourmet account"})]}),l.jsxs("form",{onSubmit:u,className:"auth-form",children:[l.jsxs("div",{className:"form-group",children:[l.jsx("label",{className:"form-label",children:"Email Address"}),l.jsxs("div",{className:"input-with-icon",children:[l.jsx(kn,{size:18,className:"input-icon"}),l.jsx("input",{type:"email",className:"form-input",placeholder:"name@example.com",value:e,onChange:m=>t(m.target.value),required:!0})]})]}),l.jsxs("div",{className:"form-group",children:[l.jsx("label",{className:"form-label",children:"Password"}),l.jsxs("div",{className:"input-with-icon",children:[l.jsx(pd,{size:18,className:"input-icon"}),l.jsx("input",{type:"password",className:"form-input",placeholder:"••••••••",value:r,onChange:m=>n(m.target.value),required:!0})]})]}),l.jsx("button",{type:"submit",className:"btn btn-primary w-full btn-auth",disabled:a,children:a?l.jsx("div",{className:"spinner"}):"Sign In"})]}),l.jsx("div",{className:"auth-footer text-center",children:l.jsxs("p",{children:["Don't have an account? ",l.jsx(M,{to:"/register",children:"Register here"})]})})]})}),l.jsx("style",{children:`
        .auth-page-container {
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, hsl(30, 20%, 98%) 0%, hsl(14, 100%, 96%) 100%);
        }
        .auth-flex {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
        }
        .auth-card {
          width: 100%;
          max-width: 450px;
          padding: 3rem 2.5rem;
        }
        .auth-icon-circle {
          background-color: var(--primary-light);
          color: var(--primary);
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem auto;
          box-shadow: 0 8px 20px rgba(255, 107, 74, 0.15);
        }
        .auth-header h2 {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }
        .auth-header p {
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-bottom: 2rem;
        }
        .auth-form {
          margin-bottom: 2rem;
        }
        .input-with-icon {
          position: relative;
        }
        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
        }
        .input-with-icon .form-input {
          padding-left: 2.75rem;
        }
        .w-full {
          width: 100%;
        }
        .btn-auth {
          height: 48px;
          margin-top: 1rem;
        }
        .auth-footer p {
          font-size: 0.9rem;
          color: var(--text-muted);
        }
        .auth-footer a {
          color: var(--primary);
          font-weight: 600;
          transition: var(--transition);
        }
        .auth-footer a:hover {
          color: var(--primary-hover);
          text-decoration: underline;
        }
      `})]})},Lh=()=>{const[e,t]=x.useState(""),[r,n]=x.useState(""),[a,i]=x.useState(""),[s,o]=x.useState(!1),{user:c,register:u,showToast:m}=he(),d=Be();x.useEffect(()=>{c&&(c.role==="admin"?d("/admin"):d("/"))},[c,d]);const p=async y=>{if(y.preventDefault(),!e||!r||!a)return;if(a.length<6){m("Password must be at least 6 characters long.","error");return}o(!0);const v=await u(e,r,a);o(!1),v.success};return l.jsxs("div",{className:"auth-page-container section",children:[l.jsx("div",{className:"container auth-flex",children:l.jsxs("div",{className:"glass-card auth-card animate-slide-up",children:[l.jsxs("div",{className:"auth-header text-center",children:[l.jsx("div",{className:"auth-icon-circle animate-float",children:l.jsx(bh,{size:28})}),l.jsx("h2",{children:"Create your account"}),l.jsx("p",{children:"Join Gourmet Express and enjoy your favorite meals"})]}),l.jsxs("form",{onSubmit:p,className:"auth-form",children:[l.jsxs("div",{className:"form-group",children:[l.jsx("label",{className:"form-label",children:"Full Name"}),l.jsxs("div",{className:"input-with-icon",children:[l.jsx(xs,{size:18,className:"input-icon"}),l.jsx("input",{type:"text",className:"form-input",placeholder:"John Doe",value:e,onChange:y=>t(y.target.value),required:!0})]})]}),l.jsxs("div",{className:"form-group",children:[l.jsx("label",{className:"form-label",children:"Email Address"}),l.jsxs("div",{className:"input-with-icon",children:[l.jsx(kn,{size:18,className:"input-icon"}),l.jsx("input",{type:"email",className:"form-input",placeholder:"name@example.com",value:r,onChange:y=>n(y.target.value),required:!0})]})]}),l.jsxs("div",{className:"form-group",children:[l.jsx("label",{className:"form-label",children:"Password"}),l.jsxs("div",{className:"input-with-icon",children:[l.jsx(pd,{size:18,className:"input-icon"}),l.jsx("input",{type:"password",className:"form-input",placeholder:"•••••••• (min 6 chars)",value:a,onChange:y=>i(y.target.value),required:!0})]})]}),l.jsx("button",{type:"submit",className:"btn btn-primary w-full btn-auth",disabled:s,children:s?l.jsx("div",{className:"spinner"}):"Create Account"})]}),l.jsx("div",{className:"auth-footer text-center",children:l.jsxs("p",{children:["Already have an account? ",l.jsx(M,{to:"/login",children:"Sign in here"})]})})]})}),l.jsx("style",{children:`
        .auth-page-container {
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, hsl(30, 20%, 98%) 0%, hsl(14, 100%, 96%) 100%);
        }
        .auth-flex {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
        }
        .auth-card {
          width: 100%;
          max-width: 450px;
          padding: 3rem 2.5rem;
        }
        .auth-icon-circle {
          background-color: var(--primary-light);
          color: var(--primary);
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem auto;
          box-shadow: 0 8px 20px rgba(255, 107, 74, 0.15);
        }
        .auth-header h2 {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }
        .auth-header p {
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-bottom: 2rem;
        }
        .auth-form {
          margin-bottom: 2rem;
        }
        .input-with-icon {
          position: relative;
        }
        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
        }
        .input-with-icon .form-input {
          padding-left: 2.75rem;
        }
        .w-full {
          width: 100%;
        }
        .btn-auth {
          height: 48px;
          margin-top: 1rem;
        }
        .auth-footer p {
          font-size: 0.9rem;
          color: var(--text-muted);
        }
        .auth-footer a {
          color: var(--primary);
          font-weight: 600;
          transition: var(--transition);
        }
        .auth-footer a:hover {
          color: var(--primary-hover);
          text-decoration: underline;
        }
      `})]})},Mh=({item:e})=>{const{updateQuantity:t,removeFromCart:r}=jn(),n=a=>new Intl.NumberFormat("en-LK",{style:"currency",currency:"LKR",minimumFractionDigits:2}).format(a);return l.jsxs("div",{className:"cart-item-row",children:[l.jsx("img",{src:e.image,alt:e.name,className:"cart-item-img"}),l.jsxs("div",{className:"cart-item-details",children:[l.jsx("h4",{className:"cart-item-name",children:e.name}),l.jsxs("span",{className:"cart-item-unit-price",children:[n(e.price)," each"]})]}),l.jsx("div",{className:"cart-item-qty",children:l.jsxs("div",{className:"qty-selector",children:[l.jsx("button",{onClick:()=>t(e.food,e.quantity-1),className:"qty-btn",title:"Decrease",children:l.jsx(hd,{size:14})}),l.jsx("span",{className:"qty-val",children:e.quantity}),l.jsx("button",{onClick:()=>t(e.food,e.quantity+1),className:"qty-btn",title:"Increase",children:l.jsx(gs,{size:14})})]})}),l.jsx("div",{className:"cart-item-total",children:l.jsx("span",{children:n(e.price*e.quantity)})}),l.jsx("button",{onClick:()=>r(e.food,e.name),className:"btn-remove-item",title:"Remove item",children:l.jsx(ys,{size:16})}),l.jsx("style",{children:`
        .cart-item-row {
          display: grid;
          grid-template-columns: 80px 2fr 1fr 1fr auto;
          align-items: center;
          gap: 1.5rem;
          padding: 1.25rem 0;
          border-bottom: 1px solid var(--border);
        }
        .cart-item-row:last-child {
          border-bottom: none;
        }
        .cart-item-img {
          width: 80px;
          height: 80px;
          object-fit: cover;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          background-color: var(--bg-accent);
        }
        .cart-item-name {
          font-size: 1rem;
          color: var(--secondary);
          margin-bottom: 0.25rem;
        }
        .cart-item-unit-price {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .cart-item-qty {
          display: flex;
          justify-content: center;
        }
        .qty-selector {
          display: flex;
          align-items: center;
          background-color: var(--bg-accent);
          border-radius: var(--radius-full);
          padding: 2px;
          border: 1px solid var(--border);
        }
        .qty-btn {
          background-color: var(--bg-card);
          border: none;
          color: var(--secondary);
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
        }
        .qty-btn:hover {
          background-color: var(--primary-light);
          color: var(--primary);
        }
        .qty-val {
          font-weight: 700;
          padding: 0 0.75rem;
          font-size: 0.85rem;
          color: var(--secondary);
          min-width: 20px;
          text-align: center;
        }
        .cart-item-total {
          font-weight: 700;
          font-size: 1rem;
          color: var(--secondary);
          text-align: right;
        }
        .btn-remove-item {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition);
          padding: 8px;
          border-radius: 50%;
        }
        .btn-remove-item:hover {
          color: var(--danger);
          background-color: var(--danger-light);
        }
        @media (max-width: 768px) {
          .cart-item-row {
            grid-template-columns: 60px 1.5fr 1fr;
            grid-template-rows: auto auto;
            gap: 1rem 0.5rem;
          }
          .cart-item-img {
            width: 60px;
            height: 60px;
            grid-row: span 2;
          }
          .cart-item-details {
            grid-column: 2 / span 2;
          }
          .cart-item-qty {
            grid-column: 2;
            justify-content: flex-start;
          }
          .cart-item-total {
            grid-column: 3;
            text-align: right;
            align-self: center;
          }
          .btn-remove-item {
            grid-column: 4;
            grid-row: 1 / span 2;
            align-self: center;
          }
        }
      `})]})},Oh=()=>{const{cartItems:e,totalAmount:t,clearCart:r}=jn(),n=Be(),a=o=>new Intl.NumberFormat("en-LK",{style:"currency",currency:"LKR",minimumFractionDigits:2}).format(o),i=t>2500||t===0?0:250,s=t+i;return l.jsxs("div",{className:"cart-page section animate-fade-in",children:[l.jsxs("div",{className:"container",children:[l.jsx("h1",{className:"cart-page-title mb-4",children:"Your Shopping Cart"}),e.length===0?l.jsxs("div",{className:"empty-cart-card glass-card text-center animate-slide-up",children:[l.jsx("div",{className:"empty-cart-icon",children:"🛒"}),l.jsx("h3",{children:"Your Cart is Empty"}),l.jsx("p",{className:"text-muted",children:"Looks like you haven't added any delicious items to your order yet."}),l.jsx(M,{to:"/menu",className:"btn btn-primary btn-sm",children:"Browse Our Menu"})]}):l.jsxs("div",{className:"cart-layout-grid",children:[l.jsxs("div",{className:"cart-items-container glass-card",children:[l.jsxs("div",{className:"cart-items-header",children:[l.jsx("h3",{children:"Order Items"}),l.jsxs("button",{onClick:r,className:"btn-clear-cart",title:"Clear all items",children:[l.jsx(ys,{size:16})," Clear Cart"]})]}),l.jsx("div",{className:"cart-items-list",children:e.map(o=>l.jsx(Mh,{item:o},o.food))})]}),l.jsxs("div",{className:"order-summary-panel glass-card",children:[l.jsx("h3",{children:"Order Summary"}),l.jsxs("div",{className:"summary-row",children:[l.jsx("span",{className:"row-label",children:"Subtotal"}),l.jsx("span",{className:"row-val",children:a(t)})]}),l.jsxs("div",{className:"summary-row",children:[l.jsx("span",{className:"row-label",children:"Delivery Fee"}),l.jsx("span",{className:"row-val",children:i===0?l.jsx("span",{className:"free-delivery",children:"FREE"}):a(i)})]}),i>0&&l.jsx("div",{className:"delivery-promo-banner",children:"💡 Free delivery on orders above LKR 2,500.00!"}),l.jsx("div",{className:"summary-divider"}),l.jsxs("div",{className:"summary-row total-row",children:[l.jsx("span",{className:"row-label",children:"Total Amount"}),l.jsx("span",{className:"row-val",children:a(s)})]}),l.jsx("div",{className:"checkout-cta-banner",children:l.jsx("span",{children:"Ready to place your order?"})}),l.jsxs("button",{onClick:()=>n("/checkout"),className:"btn btn-primary w-full btn-checkout-cta",children:["Place Order ",l.jsx(wr,{size:18})]}),l.jsx("div",{className:"text-center back-menu-link",children:l.jsx(M,{to:"/menu",children:"Continue Shopping"})})]})]})]}),l.jsx("style",{children:`
        .cart-page-title {
          font-size: 2.25rem;
          font-weight: 800;
        }
        
        /* Empty Cart */
        .empty-cart-card {
          padding: 5rem 2rem;
          max-width: 500px;
          margin: 2rem auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
        }
        .empty-cart-icon {
          font-size: 4rem;
        }

        /* Cart Grid Layout */
        .cart-layout-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2.5rem;
          align-items: flex-start;
        }

        .cart-items-container {
          padding: 2rem;
        }
        .cart-items-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border);
        }
        .btn-clear-cart {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-weight: 600;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          transition: var(--transition);
        }
        .btn-clear-cart:hover {
          color: var(--danger);
        }

        /* Summary Panel */
        .order-summary-panel {
          padding: 2rem;
          position: sticky;
          top: 100px;
        }
        .order-summary-panel h3 {
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border);
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1rem;
          font-size: 0.95rem;
        }
        .row-label {
          color: var(--text-muted);
        }
        .row-val {
          font-weight: 600;
          color: var(--secondary);
        }
        .free-delivery {
          color: var(--success);
          font-weight: 700;
        }
        .delivery-promo-banner {
          background-color: var(--primary-light);
          color: var(--primary);
          padding: 0.5rem 0.75rem;
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 600;
          margin-bottom: 1rem;
        }
        .summary-divider {
          height: 1px;
          background-color: var(--border);
          margin: 1.5rem 0;
        }
        .total-row {
          font-size: 1.2rem;
          margin-bottom: 2rem;
        }
        .total-row .row-label {
          font-weight: 700;
          color: var(--secondary);
        }
        .total-row .row-val {
          font-weight: 800;
          color: var(--primary);
        }
        .checkout-cta-banner {
          margin-bottom: 0.75rem;
          text-align: center;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--primary);
          background: var(--primary-light);
          border-radius: var(--radius-sm);
          padding: 0.65rem 0.75rem;
        }
        .btn-checkout-cta {
          height: 52px;
          font-size: 0.98rem;
          font-weight: 700;
          box-shadow: var(--shadow-sm);
        }
        .back-menu-link {
          margin-top: 1.25rem;
          font-size: 0.9rem;
        }
        .back-menu-link a {
          color: var(--text-muted);
          font-weight: 600;
          transition: var(--transition);
        }
        .back-menu-link a:hover {
          color: var(--primary);
          text-decoration: underline;
        }

        @media (max-width: 1024px) {
          .cart-layout-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .order-summary-panel {
            position: static;
          }
        }
      `})]})},Rh=()=>{const{cartItems:e,totalAmount:t,clearCart:r}=jn(),{user:n,showToast:a}=he(),i=Be(),[s,o]=x.useState(""),[c,u]=x.useState(""),[m,d]=x.useState(""),[p,y]=x.useState(!1),[v,w]=x.useState(!1);x.useEffect(()=>{e.length===0&&i("/cart")},[e,i]);const C=k=>new Intl.NumberFormat("en-LK",{style:"currency",currency:"LKR",minimumFractionDigits:2}).format(k),h=t>2500?0:250,f=t+h,g=async k=>{if(k.preventDefault(),!s||!c||!m){a("Please fill in all delivery details.","error");return}y(!0);try{const b=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n.token}`},body:JSON.stringify({items:e.map(Ee=>({food:Ee.food,quantity:Ee.quantity})),deliveryAddress:{address:s,city:c,phone:m}})}),E=await b.json();if(!b.ok)throw new Error(E.message||"Failed to place order");const _=E._id,D=await fetch(`/api/payments/config/${_}`,{headers:{Authorization:`Bearer ${n.token}`}}),O=await D.json();if(!D.ok)throw new Error(O.message||"Failed to generate payment configurations");O.return_url=`${window.location.origin}/payment-success?order_id=${_}`,O.cancel_url=`${window.location.origin}/payment-cancel?order_id=${_}`,r();const H=document.createElement("form");H.method="POST",H.action="https://sandbox.payhere.lk/pay/checkout",Object.entries(O).forEach(([Ee,Re])=>{const Ve=document.createElement("input");Ve.type="hidden",Ve.name=Ee,Ve.value=Re,H.appendChild(Ve)}),document.body.appendChild(H),H.submit()}catch(b){a(b.message,"error")}finally{y(!1)}},j=async k=>{if(k.preventDefault(),!s||!c||!m){a("Please fill in all delivery details.","error");return}w(!0);try{const b=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n.token}`},body:JSON.stringify({items:e.map(H=>({food:H.food,quantity:H.quantity})),deliveryAddress:{address:s,city:c,phone:m}})}),E=await b.json();if(!b.ok)throw new Error(E.message||"Failed to place order");const _=E._id,D=await fetch(`/api/payments/simulate-success/${_}`,{method:"POST",headers:{Authorization:`Bearer ${n.token}`}}),O=await D.json();if(!D.ok)throw new Error(O.message||"Simulated payment notification failed");r(),a("Payment Simulation successful! Redirecting...","success"),setTimeout(()=>{i(`/payment-success?order_id=${_}`)},1500)}catch(b){a(b.message,"error")}finally{w(!1)}};return l.jsxs("div",{className:"checkout-page section animate-fade-in",children:[l.jsxs("div",{className:"container",children:[l.jsxs(M,{to:"/cart",className:"back-cart-btn mb-4",children:[l.jsx(oh,{size:16})," Back to Cart"]}),l.jsx("h1",{className:"checkout-page-title mb-4",children:"Delivery & Checkout"}),l.jsxs("div",{className:"checkout-layout-grid",children:[l.jsxs("div",{className:"checkout-form-container glass-card",children:[l.jsx("h3",{children:"Delivery Information"}),l.jsxs("form",{className:"delivery-form",children:[l.jsxs("div",{className:"form-group",children:[l.jsx("label",{className:"form-label",children:"Delivery Address"}),l.jsxs("div",{className:"input-with-icon",children:[l.jsx(hn,{size:18,className:"input-icon"}),l.jsx("input",{type:"text",className:"form-input",placeholder:"No. 123, Galle Road",value:s,onChange:k=>o(k.target.value),required:!0})]})]}),l.jsxs("div",{className:"form-group",children:[l.jsx("label",{className:"form-label",children:"City"}),l.jsxs("div",{className:"input-with-icon",children:[l.jsx(hn,{size:18,className:"input-icon"}),l.jsx("input",{type:"text",className:"form-input",placeholder:"Colombo 03",value:c,onChange:k=>u(k.target.value),required:!0})]})]}),l.jsxs("div",{className:"form-group",children:[l.jsx("label",{className:"form-label",children:"Contact Phone Number"}),l.jsxs("div",{className:"input-with-icon",children:[l.jsx(hs,{size:18,className:"input-icon"}),l.jsx("input",{type:"tel",className:"form-input",placeholder:"0771234567",value:m,onChange:k=>d(k.target.value),required:!0})]})]}),l.jsxs("div",{className:"payment-options-box",children:[l.jsx("h4",{children:"Payment Options"}),l.jsx("button",{type:"button",onClick:g,className:"btn btn-primary w-full btn-payhere mb-3",disabled:p||v,children:p?l.jsx("div",{className:"spinner"}):l.jsxs(l.Fragment,{children:[l.jsx(md,{size:18})," Pay with PayHere Sandbox"]})}),l.jsxs("div",{className:"simulator-card",children:[l.jsxs("div",{className:"simulator-header",children:[l.jsx(kh,{size:16,className:"simulator-icon"}),l.jsx("h5",{children:"Local Testing Simulator"})]}),l.jsx("p",{children:"Trigger the server-side callback to simulate transaction success instantly on localhost."}),l.jsx("button",{type:"button",onClick:j,className:"btn btn-secondary w-full btn-simulator",disabled:p||v,children:v?l.jsx("div",{className:"spinner"}):"Simulate Payment Success"})]})]})]})]}),l.jsxs("div",{className:"checkout-summary-container glass-card",children:[l.jsx("h3",{children:"Your Order"}),l.jsx("div",{className:"summary-items-list mb-4",children:e.map(k=>l.jsxs("div",{className:"summary-item-row",children:[l.jsxs("div",{className:"item-name-qty",children:[l.jsxs("span",{className:"summary-item-qty",children:[k.quantity,"x"]}),l.jsx("span",{className:"summary-item-name",children:k.name})]}),l.jsx("span",{className:"summary-item-total",children:C(k.price*k.quantity)})]},k.food))}),l.jsx("div",{className:"summary-divider mb-3"}),l.jsxs("div",{className:"checkout-summary-row mb-2",children:[l.jsx("span",{className:"label",children:"Subtotal"}),l.jsx("span",{className:"val",children:C(t)})]}),l.jsxs("div",{className:"checkout-summary-row mb-3",children:[l.jsx("span",{className:"label",children:"Delivery Fee"}),l.jsx("span",{className:"val",children:h===0?l.jsx("span",{className:"free-delivery",children:"FREE"}):C(h)})]}),l.jsx("div",{className:"summary-divider mb-3"}),l.jsxs("div",{className:"checkout-summary-row grand-total-row",children:[l.jsx("span",{className:"label",children:"Total Amount"}),l.jsx("span",{className:"val",children:C(f)})]}),l.jsxs("div",{className:"checkout-security-banner",children:[l.jsx(vh,{size:14}),l.jsx("span",{children:"Payments are processed securely via PayHere Sandbox test gates."})]})]})]})]}),l.jsx("style",{children:`
        .checkout-page-title {
          font-size: 2.25rem;
          font-weight: 800;
        }
        .back-cart-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--text-muted);
          font-weight: 600;
          transition: var(--transition);
        }
        .back-cart-btn:hover {
          color: var(--primary);
        }

        .checkout-layout-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 2.5rem;
          align-items: flex-start;
        }

        .checkout-form-container {
          padding: 2rem;
        }
        .checkout-form-container h3, .checkout-summary-container h3 {
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border);
        }
        .delivery-form {
          margin-top: 1.5rem;
        }
        .input-with-icon {
          position: relative;
        }
        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
        }
        .input-with-icon .form-input {
          padding-left: 2.75rem;
        }

        .payment-options-box {
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border);
        }
        .payment-options-box h4 {
          margin-bottom: 1rem;
          font-size: 1rem;
        }
        .btn-payhere {
          background-color: var(--primary);
          height: 48px;
        }
        .btn-payhere:hover {
          background-color: var(--primary-hover);
        }

        /* Simulator Styles */
        .simulator-card {
          margin-top: 1.5rem;
          background: hsl(30, 20%, 97%);
          border: 1px dashed var(--primary);
          padding: 1.25rem;
          border-radius: var(--radius-md);
        }
        .simulator-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }
        .simulator-icon {
          color: var(--primary);
        }
        .simulator-header h5 {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--secondary);
        }
        .simulator-card p {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 1rem;
          line-height: 1.4;
        }
        .btn-simulator {
          height: 40px;
          font-size: 0.85rem;
        }

        /* Summary Panel */
        .checkout-summary-container {
          padding: 2rem;
          position: sticky;
          top: 100px;
        }
        .summary-item-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
          font-size: 0.9rem;
        }
        .item-name-qty {
          display: flex;
          gap: 0.5rem;
        }
        .summary-item-qty {
          font-weight: 700;
          color: var(--primary);
        }
        .summary-item-name {
          color: var(--secondary);
          font-weight: 500;
        }
        .summary-item-total {
          font-weight: 600;
          color: var(--secondary);
        }
        .checkout-summary-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
        }
        .checkout-summary-row .label {
          color: var(--text-muted);
        }
        .checkout-summary-row .val {
          font-weight: 600;
          color: var(--secondary);
        }
        .summary-divider {
          height: 1px;
          background-color: var(--border);
        }
        .grand-total-row {
          font-size: 1.15rem;
        }
        .grand-total-row .label {
          font-weight: 700;
          color: var(--secondary);
        }
        .grand-total-row .val {
          font-weight: 800;
          color: var(--primary);
        }
        .free-delivery {
          color: var(--success);
          font-weight: 700;
        }
        .checkout-security-banner {
          margin-top: 1.5rem;
          padding: 0.75rem;
          background-color: var(--bg-accent);
          border-radius: var(--radius-sm);
          display: flex;
          gap: 0.5rem;
          align-items: center;
          font-size: 0.75rem;
          color: var(--text-muted);
          line-height: 1.3;
        }

        @media (max-width: 1024px) {
          .checkout-layout-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .checkout-summary-container {
            position: static;
          }
        }
      `})]})},Th=()=>{const[e]=ms(),{user:t}=he(),[r,n]=x.useState(null),[a,i]=x.useState(!0),s=e.get("order_id");x.useEffect(()=>{(async()=>{if(s)try{const u=await fetch(`/api/orders/${s}`,{headers:{Authorization:`Bearer ${t.token}`}});if(u.ok){const m=await u.json();n(m)}}catch(u){console.error("Error fetching order details:",u)}finally{i(!1)}})()},[s,t]);const o=c=>new Intl.NumberFormat("en-LK",{style:"currency",currency:"LKR",minimumFractionDigits:2}).format(c);return l.jsxs("div",{className:"success-page section animate-fade-in",children:[l.jsx("div",{className:"container success-flex",children:l.jsxs("div",{className:"glass-card success-card animate-slide-up",children:[l.jsx("div",{className:"success-icon-wrapper",children:l.jsx(ch,{size:64,className:"success-tick-icon"})}),l.jsx("h2",{className:"success-title",children:"Order Placed Successfully!"}),l.jsx("p",{className:"success-subtitle",children:"Thank you for your order. Your payment was verified via PayHere Sandbox."}),a?l.jsx("div",{style:{display:"flex",justifyContent:"center",padding:"2rem"},children:l.jsx("div",{className:"spinner"})}):r?l.jsxs("div",{className:"order-details-box animate-fade-in",children:[l.jsxs("div",{className:"order-meta",children:[l.jsxs("span",{className:"order-id-tag",children:["Order ID: #",r._id.substring(r._id.length-8).toUpperCase()]}),l.jsx("span",{className:"order-status-badge badge badge-success",children:r.status})]}),l.jsxs("div",{className:"items-summary",children:[r.items.map(c=>l.jsxs("div",{className:"item-row",children:[l.jsxs("span",{children:[c.name," ",l.jsxs("strong",{className:"qty-tag",children:["x",c.quantity]})]}),l.jsx("span",{children:o(c.price*c.quantity)})]},c.food)),l.jsx("div",{className:"items-summary-divider"}),l.jsxs("div",{className:"item-row total-row",children:[l.jsx("span",{children:"Amount Paid"}),l.jsx("span",{className:"total-amount",children:o(r.totalAmount)})]})]}),l.jsxs("div",{className:"delivery-summary",children:[l.jsxs("h4",{children:[l.jsx(hn,{size:16})," Delivery Address"]}),l.jsxs("p",{children:[r.deliveryAddress.address,", ",r.deliveryAddress.city]}),l.jsxs("p",{children:["Contact: ",r.deliveryAddress.phone]})]})]}):l.jsx("p",{className:"text-center text-muted",children:"Could not retrieve order details."}),l.jsxs("div",{className:"success-actions",children:[l.jsxs(M,{to:"/orders",className:"btn btn-primary",children:["Track My Orders ",l.jsx(ps,{size:18})]}),l.jsxs(M,{to:"/menu",className:"btn btn-ghost",children:["Order Something Else ",l.jsx(wr,{size:16})]})]})]})}),l.jsx("style",{children:`
        .success-flex {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .success-card {
          width: 100%;
          max-width: 600px;
          padding: 3rem 2rem;
          text-align: center;
          border-top: 5px solid var(--success) !important;
        }
        .success-icon-wrapper {
          color: var(--success);
          margin-bottom: 1.5rem;
          display: inline-block;
          animation: float 4s ease-in-out infinite;
        }
        .success-tick-icon {
          filter: drop-shadow(0 4px 10px rgba(34, 197, 94, 0.3));
        }
        .success-title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--secondary);
          margin-bottom: 0.5rem;
        }
        .success-subtitle {
          color: var(--text-muted);
          font-size: 0.95rem;
          max-width: 450px;
          margin: 0 auto 2rem auto;
        }

        /* Order Details Box */
        .order-details-box {
          background-color: var(--bg-main);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          text-align: left;
          margin-bottom: 2rem;
        }
        .order-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.25rem;
        }
        .order-id-tag {
          font-weight: 700;
          font-size: 0.9rem;
          color: var(--secondary);
          font-family: monospace;
        }
        
        .items-summary {
          margin-bottom: 1.5rem;
        }
        .item-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          color: var(--text-main);
          margin-bottom: 0.5rem;
        }
        .qty-tag {
          color: var(--primary);
          margin-left: 0.25rem;
        }
        .items-summary-divider {
          height: 1px;
          background-color: var(--border);
          margin: 0.75rem 0;
        }
        .total-row {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 0;
        }
        .total-amount {
          color: var(--primary);
          font-weight: 800;
        }

        .delivery-summary h4 {
          font-size: 0.95rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--secondary);
        }
        .delivery-summary p {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.4;
        }

        .success-actions {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }

        @media (max-width: 600px) {
          .success-actions {
            flex-direction: column;
            gap: 1rem;
          }
          .success-actions .btn {
            width: 100%;
          }
        }
      `})]})},Fh=()=>{const[e]=ms(),{user:t,showToast:r}=he(),n=Be(),[a,i]=x.useState(!1),s=e.get("order_id"),o=async()=>{if(!s){n("/menu");return}i(!0);try{const c=await fetch(`/api/payments/config/${s}`,{headers:{Authorization:`Bearer ${t.token}`}}),u=await c.json();if(!c.ok)throw new Error(u.message||"Failed to generate payment configurations");u.return_url=`${window.location.origin}/payment-success?order_id=${s}`,u.cancel_url=`${window.location.origin}/payment-cancel?order_id=${s}`;const m=document.createElement("form");m.method="POST",m.action="https://sandbox.payhere.lk/pay/checkout",Object.entries(u).forEach(([d,p])=>{const y=document.createElement("input");y.type="hidden",y.name=d,y.value=p,m.appendChild(y)}),document.body.appendChild(m),m.submit()}catch(c){r(c.message,"error"),i(!1)}};return l.jsxs("div",{className:"cancel-page section animate-fade-in",children:[l.jsx("div",{className:"container cancel-flex",children:l.jsxs("div",{className:"glass-card cancel-card animate-slide-up",children:[l.jsx("div",{className:"cancel-icon-wrapper",children:l.jsx(fd,{size:64,className:"cancel-tick-icon"})}),l.jsx("h2",{className:"cancel-title",children:"Payment Cancelled"}),l.jsx("p",{className:"cancel-subtitle",children:"Your transaction has been cancelled. No funds were debited from your test card."}),l.jsxs("div",{className:"cancel-message-box",children:[l.jsx(Nh,{size:18,className:"warning-icon"}),l.jsx("span",{children:"You can retry the checkout process using Sandbox test cards or make changes to your delivery address."})]}),l.jsxs("div",{className:"cancel-actions",children:[s&&l.jsx("button",{onClick:o,className:"btn btn-primary",disabled:a,children:a?l.jsx("div",{className:"spinner"}):l.jsxs(l.Fragment,{children:["Retry Checkout ",l.jsx(gd,{size:16})]})}),l.jsxs(M,{to:"/menu",className:"btn btn-ghost",children:[l.jsx(ah,{size:16})," Browse Food Menu"]})]})]})}),l.jsx("style",{children:`
        .cancel-flex {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .cancel-card {
          width: 100%;
          max-width: 600px;
          padding: 3rem 2rem;
          text-align: center;
          border-top: 5px solid var(--danger) !important;
        }
        .cancel-icon-wrapper {
          color: var(--danger);
          margin-bottom: 1.5rem;
          display: inline-block;
          animation: float 4s ease-in-out infinite;
        }
        .cancel-tick-icon {
          filter: drop-shadow(0 4px 10px rgba(239, 68, 68, 0.3));
        }
        .cancel-title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--secondary);
          margin-bottom: 0.5rem;
        }
        .cancel-subtitle {
          color: var(--text-muted);
          font-size: 0.95rem;
          max-width: 450px;
          margin: 0 auto 1.5rem auto;
        }

        .cancel-message-box {
          background-color: var(--danger-light);
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: var(--radius-sm);
          padding: 1rem;
          text-align: left;
          margin-bottom: 2rem;
          display: flex;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: hsl(0, 75%, 35%);
          align-items: center;
        }
        .warning-icon {
          color: var(--danger);
          flex-shrink: 0;
        }

        .cancel-actions {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }

        @media (max-width: 600px) {
          .cancel-actions {
            flex-direction: column;
            gap: 1rem;
          }
          .cancel-actions .btn {
            width: 100%;
          }
        }
      `})]})},Dh=()=>{const{user:e,showToast:t}=he(),[r,n]=x.useState([]),[a,i]=x.useState(!0),[s,o]=x.useState(null);x.useEffect(()=>{(async()=>{try{const y=await fetch("/api/orders/myorders",{headers:{Authorization:`Bearer ${e.token}`}});if(y.ok){const v=await y.json();n(v)}}catch(y){console.error("Error fetching user orders:",y)}finally{i(!1)}})()},[e]);const c=p=>new Intl.NumberFormat("en-LK",{style:"currency",currency:"LKR",minimumFractionDigits:2}).format(p),u=async p=>{o(p);try{const y=await fetch(`/api/payments/config/${p}`,{headers:{Authorization:`Bearer ${e.token}`}}),v=await y.json();if(!y.ok)throw new Error(v.message||"Failed to generate payment configurations");v.return_url=`${window.location.origin}/payment-success?order_id=${p}`,v.cancel_url=`${window.location.origin}/payment-cancel?order_id=${p}`;const w=document.createElement("form");w.method="POST",w.action="https://sandbox.payhere.lk/pay/checkout",Object.entries(v).forEach(([C,h])=>{const f=document.createElement("input");f.type="hidden",f.name=C,f.value=h,w.appendChild(f)}),document.body.appendChild(w),w.submit()}catch(y){t(y.message,"error"),o(null)}},m=p=>{switch(p){case"pending":return l.jsx("span",{className:"badge badge-warning",children:"Pending"});case"preparing":return l.jsx("span",{className:"badge badge-primary",children:"Preparing"});case"dispatched":return l.jsx("span",{className:"badge badge-primary",style:{backgroundColor:"#e0f2fe",color:"#0369a1"},children:"Dispatched"});case"delivered":return l.jsx("span",{className:"badge badge-success",children:"Delivered"});case"cancelled":return l.jsx("span",{className:"badge badge-danger",children:"Cancelled"});default:return l.jsx("span",{className:"badge",children:p})}},d=p=>{switch(p){case"paid":return l.jsx("span",{className:"badge badge-success",children:"Paid"});case"unpaid":return l.jsx("span",{className:"badge badge-warning",children:"Unpaid"});case"failed":return l.jsx("span",{className:"badge badge-danger",children:"Failed"});default:return l.jsx("span",{className:"badge",children:p})}};return l.jsxs("div",{className:"orders-page section animate-fade-in",children:[l.jsxs("div",{className:"container",children:[l.jsx("h1",{className:"orders-page-title mb-5",children:"Your Order History"}),a?l.jsx("div",{style:{display:"flex",justifyContent:"center",padding:"5rem 0"},children:l.jsx("div",{className:"spinner spinner-lg"})}):r.length===0?l.jsxs("div",{className:"empty-orders-card glass-card text-center animate-slide-up",children:[l.jsx(ps,{size:48,className:"text-muted mb-3"}),l.jsx("h3",{children:"No Orders Found"}),l.jsx("p",{className:"text-muted",children:"You haven't placed any orders yet. Head to our menu to place your first order!"}),l.jsx("a",{href:"/menu",className:"btn btn-primary btn-sm",children:"Browse Foods"})]}):l.jsx("div",{className:"orders-list animate-fade-in",children:r.map(p=>l.jsxs("div",{className:"order-item-card glass-card mb-4",children:[l.jsxs("div",{className:"order-item-header",children:[l.jsxs("div",{className:"order-meta-info",children:[l.jsxs("h4",{children:["Order #",p._id.substring(p._id.length-8).toUpperCase()]}),l.jsxs("span",{className:"order-date",children:[l.jsx(uh,{size:12})," ",new Date(p.createdAt).toLocaleDateString(void 0,{dateStyle:"medium"})]})]}),l.jsxs("div",{className:"order-status-badges",children:[l.jsxs("div",{className:"badge-wrapper",children:[l.jsx("span",{className:"badge-title",children:"Delivery Status"}),m(p.status)]}),l.jsxs("div",{className:"badge-wrapper",children:[l.jsx("span",{className:"badge-title",children:"Payment Status"}),d(p.paymentStatus)]})]})]}),l.jsxs("div",{className:"order-item-body",children:[l.jsx("div",{className:"order-items-summary",children:p.items.map(y=>l.jsxs("div",{className:"food-summary-row",children:[l.jsxs("span",{children:[y.name," ",l.jsxs("strong",{className:"qty-tag",children:["x",y.quantity]})]}),l.jsx("span",{children:c(y.price*y.quantity)})]},y.food))}),l.jsx("div",{className:"order-summary-divider"}),l.jsxs("div",{className:"order-item-footer",children:[l.jsxs("div",{className:"order-total-price",children:[l.jsx("span",{children:"Total Paid:"}),l.jsx("strong",{children:c(p.totalAmount)})]}),p.paymentStatus==="unpaid"&&p.status!=="cancelled"&&l.jsx("button",{onClick:()=>u(p._id),className:"btn btn-primary btn-sm btn-retry-pay",disabled:s===p._id,children:s===p._id?l.jsx("div",{className:"spinner"}):l.jsxs(l.Fragment,{children:["Complete Payment ",l.jsx(gd,{size:14})]})})]})]})]},p._id))})]}),l.jsx("style",{children:`
        .orders-page-title {
          font-size: 2.25rem;
          font-weight: 800;
        }
        
        .empty-orders-card {
          padding: 5rem 2rem;
          max-width: 500px;
          margin: 2rem auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .order-item-card {
          padding: 0;
          overflow: hidden;
        }
        .order-item-card:hover {
          transform: none; /* disable default translateY hover in cards */
        }
        .order-item-header {
          background-color: var(--bg-accent);
          padding: 1.5rem 2rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
        }
        .order-meta-info h4 {
          font-size: 1.15rem;
          color: var(--secondary);
          margin-bottom: 0.25rem;
        }
        .order-date {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--text-muted);
          font-size: 0.8rem;
          font-weight: 500;
        }
        .order-status-badges {
          display: flex;
          gap: 2rem;
        }
        .badge-wrapper {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.25rem;
        }
        .badge-title {
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        
        .order-item-body {
          padding: 2rem;
        }
        .order-items-summary {
          margin-bottom: 1.5rem;
        }
        .food-summary-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
          margin-bottom: 0.5rem;
          color: var(--text-main);
        }
        .qty-tag {
          color: var(--primary);
        }
        .order-summary-divider {
          height: 1px;
          background-color: var(--border);
          margin-bottom: 1.5rem;
        }
        
        .order-item-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
        }
        .order-total-price {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
        }
        .order-total-price span {
          color: var(--text-muted);
          font-size: 0.9rem;
        }
        .order-total-price strong {
          color: var(--primary);
          font-size: 1.25rem;
          font-weight: 800;
        }
        .btn-retry-pay {
          box-shadow: none;
        }

        @media (max-width: 768px) {
          .order-item-header {
            flex-direction: column;
            align-items: stretch;
            padding: 1.25rem;
            gap: 1.25rem;
          }
          .order-status-badges {
            justify-content: space-between;
            gap: 1rem;
          }
          .badge-wrapper {
            align-items: flex-start;
          }
          .order-item-body {
            padding: 1.25rem;
          }
        }
      `})]})},Ih=()=>{const{user:e}=he(),[t,r]=x.useState(null),[n,a]=x.useState(!0);x.useEffect(()=>{(async()=>{try{const o=await fetch("/api/admin/stats",{headers:{Authorization:`Bearer ${e.token}`}});if(o.ok){const c=await o.json();r(c)}}catch(o){console.error("Error fetching admin stats:",o)}finally{a(!1)}})()},[e]);const i=s=>new Intl.NumberFormat("en-LK",{style:"currency",currency:"LKR",minimumFractionDigits:2}).format(s);return l.jsxs("div",{className:"admin-page section animate-fade-in",children:[l.jsxs("div",{className:"container",children:[l.jsxs("div",{className:"admin-header mb-4",children:[l.jsxs("div",{children:[l.jsxs("span",{className:"admin-badge",children:[l.jsx(vs,{size:12})," Administrator"]}),l.jsx("h1",{children:"Admin Control Panel"}),l.jsx("p",{className:"text-muted",children:"Monitor ordering trends, catalog menus, and payments status"})]}),l.jsxs("div",{className:"admin-nav-tabs",children:[l.jsx(M,{to:"/admin",className:"tab-btn active",children:"Dashboard"}),l.jsx(M,{to:"/admin/foods",className:"tab-btn",children:"Manage Foods"}),l.jsx(M,{to:"/admin/orders",className:"tab-btn",children:"Manage Orders"}),l.jsx(M,{to:"/admin/customers",className:"tab-btn",children:"Manage Customers"}),l.jsx(M,{to:"/admin/payments",className:"tab-btn",children:"Manage Payments"})]})]}),n?l.jsx("div",{style:{display:"flex",justifyContent:"center",padding:"5rem 0"},children:l.jsx("div",{className:"spinner spinner-lg"})}):t?l.jsxs("div",{className:"admin-dashboard-content animate-fade-in",children:[l.jsxs("div",{className:"grid-4 mb-5",children:[l.jsxs("div",{className:"stats-card glass-card",children:[l.jsx("div",{className:"stats-icon revenue",children:l.jsx(dh,{size:20})}),l.jsxs("div",{className:"stats-data",children:[l.jsx("span",{className:"stats-label",children:"Total Revenue"}),l.jsx("h3",{children:i(t.totalRevenue)})]})]}),l.jsxs("div",{className:"stats-card glass-card",children:[l.jsx("div",{className:"stats-icon orders",children:l.jsx(ps,{size:20})}),l.jsxs("div",{className:"stats-data",children:[l.jsx("span",{className:"stats-label",children:"Total Orders"}),l.jsx("h3",{children:t.totalOrders})]})]}),l.jsxs("div",{className:"stats-card glass-card",children:[l.jsx("div",{className:"stats-icon foods",children:l.jsx(Eh,{size:20})}),l.jsxs("div",{className:"stats-data",children:[l.jsx("span",{className:"stats-label",children:"Active Foods"}),l.jsx("h3",{children:t.totalFoods})]})]}),l.jsxs("div",{className:"stats-card glass-card",children:[l.jsx("div",{className:"stats-icon customers",children:l.jsx(vd,{size:20})}),l.jsxs("div",{className:"stats-data",children:[l.jsx("span",{className:"stats-label",children:"Total Customers"}),l.jsx("h3",{children:t.totalCustomers})]})]})]}),l.jsxs("div",{className:"dashboard-columns-grid",children:[l.jsxs("div",{className:"dashboard-column glass-card",children:[l.jsxs("div",{className:"column-header",children:[l.jsx("h3",{children:"Recent Orders"}),l.jsxs(M,{to:"/admin/orders",className:"view-all-link",children:["View All ",l.jsx(wr,{size:14})]})]}),t.recentOrders&&t.recentOrders.length>0?l.jsx("div",{className:"table-container",children:l.jsxs("table",{className:"custom-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"Order ID"}),l.jsx("th",{children:"Customer"}),l.jsx("th",{children:"Total"}),l.jsx("th",{children:"Status"})]})}),l.jsx("tbody",{children:t.recentOrders.map(s=>l.jsxs("tr",{children:[l.jsxs("td",{className:"monospace-cell",children:["#",s._id.substring(s._id.length-6).toUpperCase()]}),l.jsx("td",{children:s.user?s.user.name:"Unknown User"}),l.jsx("td",{children:i(s.totalAmount)}),l.jsx("td",{children:l.jsx("span",{className:`badge badge-${s.status==="delivered"?"success":s.status==="pending"?"warning":"primary"}`,children:s.status})})]},s._id))})]})}):l.jsx("p",{className:"no-data-text",children:"No recent orders registered."})]}),l.jsxs("div",{className:"dashboard-column glass-card",children:[l.jsxs("div",{className:"column-header",children:[l.jsx("h3",{children:"Recent Payments"}),l.jsxs(M,{to:"/admin/payments",className:"view-all-link",children:["View All ",l.jsx(wr,{size:14})]})]}),t.recentPayments&&t.recentPayments.length>0?l.jsx("div",{className:"table-container",children:l.jsxs("table",{className:"custom-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"Payment ID"}),l.jsx("th",{children:"Amount"}),l.jsx("th",{children:"Method"}),l.jsx("th",{children:"Status"})]})}),l.jsx("tbody",{children:t.recentPayments.map(s=>l.jsxs("tr",{children:[l.jsxs("td",{className:"monospace-cell",children:["#",s.paymentId.substring(s.paymentId.length-8).toUpperCase()]}),l.jsx("td",{children:i(s.amount)}),l.jsx("td",{children:s.method||"VISA"}),l.jsx("td",{children:l.jsx("span",{className:`badge badge-${s.status==="success"?"success":"danger"}`,children:s.status})})]},s._id))})]})}):l.jsx("p",{className:"no-data-text",children:"No recent payments processed."})]})]})]}):l.jsx("p",{className:"text-center text-muted",children:"Failed to retrieve administration analytics data."})]}),l.jsx("style",{children:`
        .admin-header {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          border-bottom: 1px solid var(--border);
          padding-bottom: 1.5rem;
        }
        .admin-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          background-color: var(--secondary);
          color: var(--text-light);
          font-size: 0.7rem;
          font-weight: 700;
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.5rem;
        }
        .admin-nav-tabs {
          display: flex;
          gap: 0.5rem;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .admin-nav-tabs::-webkit-scrollbar {
          display: none;
        }
        .tab-btn {
          background-color: var(--bg-card);
          border: 1px solid var(--border);
          padding: 0.6rem 1.25rem;
          border-radius: var(--radius-sm);
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--text-muted);
          transition: var(--transition);
          white-space: nowrap;
        }
        .tab-btn:hover {
          color: var(--secondary);
          border-color: var(--secondary);
        }
        .tab-btn.active {
          background-color: var(--secondary);
          color: var(--text-light);
          border-color: var(--secondary);
        }

        /* Stats Cards */
        .stats-card {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1.5rem;
        }
        .stats-card:hover {
          transform: translateY(-4px);
        }
        .stats-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .stats-icon.revenue { background-color: var(--success-light); color: var(--success); }
        .stats-icon.orders { background-color: var(--primary-light); color: var(--primary); }
        .stats-icon.foods { background-color: #f3e8ff; color: #a855f7; }
        .stats-icon.customers { background-color: #e0f2fe; color: #0284c7; }
        
        .stats-data {
          display: flex;
          flex-direction: column;
        }
        .stats-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .stats-data h3 {
          font-size: 1.4rem;
          color: var(--secondary);
          margin-top: 0.15rem;
        }

        /* Columns Grid */
        .dashboard-columns-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 2.5rem;
        }
        .dashboard-column {
          padding: 2rem;
        }
        .dashboard-column:hover {
          transform: none;
        }
        .column-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }
        .view-all-link {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--primary);
          display: flex;
          align-items: center;
          gap: 0.25rem;
          transition: var(--transition);
        }
        .view-all-link:hover {
          color: var(--primary-hover);
          text-decoration: underline;
        }
        .monospace-cell {
          font-family: monospace;
          font-weight: 700;
          font-size: 0.85rem;
        }
        .no-data-text {
          color: var(--text-muted);
          font-size: 0.9rem;
          text-align: center;
          padding: 2rem 0;
        }

        @media (max-width: 1024px) {
          .dashboard-columns-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `})]})},Ah=()=>{const{user:e,showToast:t}=he(),[r,n]=x.useState([]),[a,i]=x.useState(!0),[s,o]=x.useState(!1),[c,u]=x.useState(!1),[m,d]=x.useState(""),[p,y]=x.useState(""),[v,w]=x.useState(""),[C,h]=x.useState(""),[f,g]=x.useState("Pizza"),[j,k]=x.useState(null),[b,E]=x.useState(""),[_,D]=x.useState(!0),[O,H]=x.useState(!1),Ee=["Pizza","Burger","Cake","Pasta","Beverage","Dessert"],Re=async()=>{i(!0);try{const S=await fetch("/api/foods");if(S.ok){const L=await S.json();n(L)}}catch(S){console.error("Error fetching foods catalog:",S)}finally{i(!1)}};x.useEffect(()=>{Re()},[]);const Ve=()=>{u(!1),y(""),w(""),h(""),g("Pizza"),k(null),E(""),D(!0),o(!0)},Ua=S=>{u(!0),d(S._id),y(S.name),w(S.description),h(S.price),g(S.category),k(null),E(S.image),D(S.isAvailable),o(!0)},br=async S=>{if(S.preventDefault(),!p||!v||!C||!f){t("Please fill all mandatory fields.","error");return}H(!0);const L=new FormData;L.append("name",p),L.append("description",v),L.append("price",C),L.append("category",f),L.append("isAvailable",_),j?L.append("image",j):b&&L.append("image",b);try{const I=c?`/api/foods/${m}`:"/api/foods",Lt=await fetch(I,{method:c?"PUT":"POST",headers:{Authorization:`Bearer ${e.token}`},body:L}),Ge=await Lt.json();if(!Lt.ok)throw new Error(Ge.message||"Operation failed");t(`Food item successfully ${c?"updated":"added"}!`,"success"),o(!1),Re()}catch(I){t(I.message,"error")}finally{H(!1)}},Er=async(S,L)=>{if(window.confirm(`Are you sure you want to delete "${L}" from the menu?`))try{const I=await fetch(`/api/foods/${S}`,{method:"DELETE",headers:{Authorization:`Bearer ${e.token}`}}),Y=await I.json();if(!I.ok)throw new Error(Y.message||"Failed to remove food item");t(`Removed "${L}" from menu.`,"success"),Re()}catch(I){t(I.message,"error")}},z=S=>new Intl.NumberFormat("en-LK",{style:"currency",currency:"LKR",minimumFractionDigits:2}).format(S);return l.jsxs("div",{className:"admin-page section animate-fade-in",children:[l.jsxs("div",{className:"container",children:[l.jsxs("div",{className:"admin-header mb-5",children:[l.jsxs("div",{className:"header-tabs-flex",children:[l.jsxs("div",{children:[l.jsx("span",{className:"admin-badge",children:"Menu Management"}),l.jsx("h1",{children:"Manage Food Catalog"}),l.jsx("p",{className:"text-muted",children:"Create, edit, and delete food items available on the customer menu"})]}),l.jsxs("button",{onClick:Ve,className:"btn btn-primary btn-add-food",children:[l.jsx(gs,{size:16})," Add New Dish"]})]}),l.jsxs("div",{className:"admin-nav-tabs",children:[l.jsx(Link,{to:"/admin",className:"tab-btn",children:"Dashboard"}),l.jsx(Link,{to:"/admin/foods",className:"tab-btn active",children:"Manage Foods"}),l.jsx(Link,{to:"/admin/orders",className:"tab-btn",children:"Manage Orders"}),l.jsx(Link,{to:"/admin/customers",className:"tab-btn",children:"Manage Customers"}),l.jsx(Link,{to:"/admin/payments",className:"tab-btn",children:"Manage Payments"})]})]}),a?l.jsx("div",{style:{display:"flex",justifyContent:"center",padding:"5rem 0"},children:l.jsx("div",{className:"spinner spinner-lg"})}):r.length>0?l.jsx("div",{className:"table-container animate-fade-in",children:l.jsxs("table",{className:"custom-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"Image"}),l.jsx("th",{children:"Name"}),l.jsx("th",{children:"Category"}),l.jsx("th",{children:"Price"}),l.jsx("th",{children:"Availability"}),l.jsx("th",{style:{textAlignment:"right"},children:"Actions"})]})}),l.jsx("tbody",{children:r.map(S=>l.jsxs("tr",{children:[l.jsx("td",{children:l.jsx("img",{src:S.image,alt:S.name,className:"admin-food-thumb"})}),l.jsx("td",{children:l.jsxs("div",{className:"food-name-cell",children:[l.jsx("strong",{children:S.name}),l.jsxs("span",{className:"desc-sub",children:[S.description.substring(0,50),"..."]})]})}),l.jsx("td",{children:l.jsx("span",{className:"badge badge-primary",children:S.category})}),l.jsx("td",{className:"price-cell",children:z(S.price)}),l.jsx("td",{children:S.isAvailable?l.jsx("span",{className:"badge badge-success",children:"In Stock"}):l.jsx("span",{className:"badge badge-danger",children:"Out of Stock"})}),l.jsx("td",{children:l.jsxs("div",{className:"action-buttons-flex",children:[l.jsx("button",{onClick:()=>Ua(S),className:"btn-action edit",title:"Edit details",children:l.jsx(hh,{size:14})}),l.jsx("button",{onClick:()=>Er(S._id,S.name),className:"btn-action delete",title:"Delete dish",children:l.jsx(ys,{size:14})})]})})]},S._id))})]})}):l.jsxs("div",{className:"empty-catalog text-center glass-card",children:[l.jsx("h3",{children:"No Food Items Available"}),l.jsx("p",{className:"text-muted",children:"Get started by creating your first menu item details."}),l.jsx("button",{onClick:Ve,className:"btn btn-primary btn-sm",children:"Add New Food"})]}),s&&l.jsx("div",{className:"modal-overlay animate-fade-in",children:l.jsxs("div",{className:"modal-content glass-card animate-slide-up",children:[l.jsxs("div",{className:"modal-header",children:[l.jsx("h3",{children:c?"Edit Food Item":"Add New Food Item"}),l.jsx("button",{onClick:()=>o(!1),className:"btn-close-modal",children:l.jsx(yd,{size:20})})]}),l.jsxs("form",{onSubmit:br,className:"modal-form",children:[l.jsxs("div",{className:"form-group",children:[l.jsx("label",{className:"form-label",children:"Dish Name *"}),l.jsx("input",{type:"text",className:"form-input",placeholder:"e.g. Tandoori Chicken Pizza",value:p,onChange:S=>y(S.target.value),required:!0})]}),l.jsxs("div",{className:"grid-2-modal",children:[l.jsxs("div",{className:"form-group",children:[l.jsx("label",{className:"form-label",children:"Price (LKR) *"}),l.jsx("input",{type:"number",step:"0.01",className:"form-input",placeholder:"e.g. 1800.00",value:C,onChange:S=>h(S.target.value),required:!0})]}),l.jsxs("div",{className:"form-group",children:[l.jsx("label",{className:"form-label",children:"Category *"}),l.jsx("select",{className:"form-select",value:f,onChange:S=>g(S.target.value),required:!0,children:Ee.map(S=>l.jsx("option",{value:S,children:S},S))})]})]}),l.jsxs("div",{className:"form-group",children:[l.jsx("label",{className:"form-label",children:"Description *"}),l.jsx("textarea",{className:"form-input text-area",placeholder:"Provide details about size, toppings, crust type, etc...",value:v,onChange:S=>w(S.target.value),rows:3,required:!0})]}),l.jsxs("div",{className:"form-group",children:[l.jsx("label",{className:"form-label",children:"Food Image File"}),l.jsxs("div",{className:"file-upload-wrapper",children:[l.jsxs("label",{className:"file-upload-box",children:[l.jsx("input",{type:"file",onChange:S=>k(S.target.files[0]),accept:"image/*",style:{display:"none"}}),l.jsx(Ch,{size:20,className:"upload-icon"}),l.jsx("span",{children:j?j.name:"Upload New File"})]}),l.jsx("span",{className:"file-or-span",children:"or enter image URL link"}),l.jsx("input",{type:"text",className:"form-input image-url-input",placeholder:"https://images.unsplash.com/...",value:b,onChange:S=>E(S.target.value)})]})]}),l.jsx("div",{className:"form-group checkbox-group",children:l.jsxs("label",{className:"checkbox-label",children:[l.jsx("input",{type:"checkbox",checked:_,onChange:S=>D(S.target.checked)}),l.jsx("span",{children:"Available / In Stock"})]})}),l.jsxs("div",{className:"modal-actions",children:[l.jsx("button",{type:"button",onClick:()=>o(!1),className:"btn btn-ghost",children:"Cancel"}),l.jsx("button",{type:"submit",className:"btn btn-primary",disabled:O,children:O?l.jsx("div",{className:"spinner"}):c?"Update Dish":"Add Dish"})]})]})]})})]}),l.jsx("style",{children:`
        .header-tabs-flex {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 2rem;
        }
        .btn-add-food {
          height: 44px;
        }
        .admin-food-thumb {
          width: 50px;
          height: 50px;
          object-fit: cover;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          background-color: var(--bg-accent);
        }
        .food-name-cell {
          display: flex;
          flex-direction: column;
        }
        .food-name-cell strong {
          color: var(--secondary);
        }
        .desc-sub {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 400;
        }
        .price-cell {
          font-weight: 700;
          color: var(--secondary);
        }
        .action-buttons-flex {
          display: flex;
          gap: 0.5rem;
        }
        .btn-action {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }
        .btn-action.edit {
          background-color: var(--bg-accent);
          color: var(--secondary);
        }
        .btn-action.edit:hover {
          background-color: var(--primary-light);
          color: var(--primary);
        }
        .btn-action.delete {
          background-color: var(--danger-light);
          color: var(--danger);
        }
        .btn-action.delete:hover {
          background-color: var(--danger);
          color: var(--text-light);
        }
        .empty-catalog {
          padding: 4rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        /* Modal dialog layout */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          z-index: 150;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }
        .modal-content {
          width: 100%;
          max-width: 550px;
          background-color: var(--bg-card);
          padding: 2rem;
          max-height: 90vh;
          overflow-y: auto;
        }
        .modal-content:hover {
          transform: none;
        }
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border);
        }
        .btn-close-modal {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition);
        }
        .btn-close-modal:hover {
          color: var(--secondary);
        }
        .grid-2-modal {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .text-area {
          resize: vertical;
          font-family: inherit;
        }
        
        /* File Upload */
        .file-upload-wrapper {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .file-upload-box {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          border: 1px dashed var(--border);
          border-radius: var(--radius-sm);
          cursor: pointer;
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
          transition: var(--transition);
        }
        .file-upload-box:hover {
          border-color: var(--primary);
          color: var(--primary);
          background-color: var(--primary-light);
        }
        .upload-icon {
          color: var(--primary);
        }
        .file-or-span {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 600;
          text-transform: uppercase;
          text-align: center;
        }
        .image-url-input {
          font-size: 0.85rem;
        }

        .checkbox-group {
          margin-top: 1rem;
        }
        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          font-weight: 600;
          color: var(--secondary);
        }
        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }

        @media (max-width: 768px) {
          .header-tabs-flex {
            flex-direction: column;
            align-items: stretch;
            gap: 1.25rem;
          }
          .grid-2-modal {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `})]})},$h=()=>{const{user:e,showToast:t}=he(),[r,n]=x.useState([]),[a,i]=x.useState(!0),[s,o]=x.useState("All"),c=async()=>{i(!0);try{const v=await fetch("/api/orders",{headers:{Authorization:`Bearer ${e.token}`}});if(v.ok){const w=await v.json();n(w)}}catch(v){console.error("Error fetching admin orders list:",v)}finally{i(!1)}};x.useEffect(()=>{c()},[e]);const u=async(v,w,C)=>{try{const h={};w&&(h.status=w),C&&(h.paymentStatus=C);const f=await fetch(`/api/orders/${v}/status`,{method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.token}`},body:JSON.stringify(h)}),g=await f.json();if(!f.ok)throw new Error(g.message||"Failed to update order status");t("Order status updated successfully!","success"),n(j=>j.map(k=>k._id===v?{...k,...h}:k))}catch(h){t(h.message,"error")}},m=v=>new Intl.NumberFormat("en-LK",{style:"currency",currency:"LKR",minimumFractionDigits:2}).format(v),d=v=>{switch(v){case"pending":return"warning";case"preparing":return"primary";case"dispatched":return"primary";case"delivered":return"success";case"cancelled":return"danger";default:return"muted"}},p=s==="All"?r:r.filter(v=>v.status===s.toLowerCase()),y=["All","Pending","Preparing","Dispatched","Delivered","Cancelled"];return l.jsxs("div",{className:"admin-page section animate-fade-in",children:[l.jsxs("div",{className:"container",children:[l.jsxs("div",{className:"admin-header mb-5",children:[l.jsxs("div",{children:[l.jsx("span",{className:"admin-badge",children:"Operations Manager"}),l.jsx("h1",{children:"Manage System Orders"}),l.jsx("p",{className:"text-muted",children:"Monitor orders, process preparation phases, and verify home delivery status"})]}),l.jsxs("div",{className:"admin-nav-tabs",children:[l.jsx(M,{to:"/admin",className:"tab-btn",children:"Dashboard"}),l.jsx(M,{to:"/admin/foods",className:"tab-btn",children:"Manage Foods"}),l.jsx(M,{to:"/admin/orders",className:"tab-btn active",children:"Manage Orders"}),l.jsx(M,{to:"/admin/customers",className:"tab-btn",children:"Manage Customers"}),l.jsx(M,{to:"/admin/payments",className:"tab-btn",children:"Manage Payments"})]})]}),l.jsxs("div",{className:"order-filters-toolbar mb-4",children:[l.jsx("span",{className:"filter-label",children:"Filter by Delivery Status:"}),l.jsx("div",{className:"filter-buttons",children:y.map(v=>l.jsx("button",{onClick:()=>o(v),className:`filter-btn-pill ${s===v?"active":""}`,children:v},v))})]}),a?l.jsx("div",{style:{display:"flex",justifyContent:"center",padding:"5rem 0"},children:l.jsx("div",{className:"spinner spinner-lg"})}):p.length>0?l.jsx("div",{className:"admin-orders-list animate-fade-in",children:p.map(v=>l.jsxs("div",{className:"admin-order-card glass-card mb-4",children:[l.jsxs("div",{className:"card-top-strip",children:[l.jsxs("div",{className:"meta-left",children:[l.jsxs("h3",{children:["Order #",v._id.substring(v._id.length-8).toUpperCase()]}),l.jsx("span",{className:"order-time",children:new Date(v.createdAt).toLocaleString()})]}),l.jsxs("div",{className:"status-dropdowns",children:[l.jsxs("div",{className:"select-wrapper",children:[l.jsx("label",{children:"Delivery Status"}),l.jsxs("select",{value:v.status,onChange:w=>u(v._id,w.target.value,null),className:`status-select ${d(v.status)}`,children:[l.jsx("option",{value:"pending",children:"Pending"}),l.jsx("option",{value:"preparing",children:"Preparing"}),l.jsx("option",{value:"dispatched",children:"Dispatched"}),l.jsx("option",{value:"delivered",children:"Delivered"}),l.jsx("option",{value:"cancelled",children:"Cancelled"})]})]}),l.jsxs("div",{className:"select-wrapper",children:[l.jsx("label",{children:"Payment Status"}),l.jsxs("select",{value:v.paymentStatus,onChange:w=>u(v._id,null,w.target.value),className:`status-select ${v.paymentStatus==="paid"?"success":v.paymentStatus==="unpaid"?"warning":"danger"}`,children:[l.jsx("option",{value:"unpaid",children:"Unpaid"}),l.jsx("option",{value:"paid",children:"Paid"}),l.jsx("option",{value:"failed",children:"Failed"})]})]})]})]}),l.jsxs("div",{className:"card-content-grid",children:[l.jsxs("div",{className:"details-col customer-info",children:[l.jsx("h4",{children:"Customer Details"}),l.jsxs("p",{children:[l.jsx(xs,{size:14})," ",v.user?v.user.name:"Deleted Account"]}),l.jsxs("p",{children:[l.jsx(kn,{size:14})," ",v.user?v.user.email:"N/A"]}),l.jsxs("p",{children:[l.jsx(hs,{size:14})," ",v.deliveryAddress.phone]}),l.jsxs("p",{children:[l.jsx(hn,{size:14})," ",v.deliveryAddress.address,", ",v.deliveryAddress.city]})]}),l.jsxs("div",{className:"details-col order-items",children:[l.jsx("h4",{children:"Items Ordered"}),l.jsx("div",{className:"items-list-summary",children:v.items.map((w,C)=>l.jsxs("div",{className:"item-summary-line",children:[l.jsxs("span",{children:[w.name," ",l.jsxs("strong",{className:"qty",children:["x",w.quantity]})]}),l.jsx("span",{children:m(w.price*w.quantity)})]},C))})]}),l.jsxs("div",{className:"details-col order-bill text-right",children:[l.jsx("h4",{children:"Billing Details"}),l.jsxs("div",{className:"bill-row",children:[l.jsx("span",{children:"Subtotal:"}),l.jsx("span",{children:m(v.totalAmount-(v.totalAmount>2500?0:250))})]}),l.jsxs("div",{className:"bill-row",children:[l.jsx("span",{children:"Delivery Fee:"}),l.jsx("span",{children:v.totalAmount>2500?"FREE":m(250)})]}),l.jsxs("div",{className:"bill-row grand-total",children:[l.jsx("span",{children:"Grand Total:"}),l.jsx("strong",{children:m(v.totalAmount)})]})]})]})]},v._id))}):l.jsxs("div",{className:"no-orders-placeholder text-center glass-card",children:[l.jsx("h3",{children:"No Orders Available"}),l.jsxs("p",{className:"text-muted",children:['There are currently no orders registered matching status "',s,'".']})]})]}),l.jsx("style",{children:`
        .order-filters-toolbar {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          background-color: var(--bg-card);
          padding: 1rem 1.5rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          overflow-x: auto;
        }
        .filter-label {
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--secondary);
          flex-shrink: 0;
        }
        .filter-buttons {
          display: flex;
          gap: 0.5rem;
        }
        .filter-btn-pill {
          background: none;
          border: 1px solid var(--border);
          padding: 0.4rem 1rem;
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition);
        }
        .filter-btn-pill:hover {
          color: var(--secondary);
          border-color: var(--secondary);
        }
        .filter-btn-pill.active {
          background-color: var(--secondary);
          color: var(--text-light);
          border-color: var(--secondary);
        }

        /* Order Cards */
        .admin-order-card {
          padding: 0;
          overflow: hidden;
        }
        .admin-order-card:hover {
          transform: none;
        }
        .card-top-strip {
          background-color: var(--bg-accent);
          padding: 1.5rem 2rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
        }
        .meta-left h3 {
          font-size: 1.1rem;
          color: var(--secondary);
          margin-bottom: 0.15rem;
        }
        .order-time {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 500;
        }
        .status-dropdowns {
          display: flex;
          gap: 1.5rem;
        }
        .select-wrapper {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .select-wrapper label {
          font-size: 0.65rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .status-select {
          padding: 0.4rem 2rem 0.4rem 0.75rem;
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 700;
          border: 1px solid var(--border);
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%231e293b'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2.5' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0.75rem center;
          background-size: 1rem;
          transition: var(--transition);
        }
        
        .status-select.warning { background-color: var(--warning-light); color: var(--warning); border-color: rgba(245, 158, 11, 0.2); }
        .status-select.primary { background-color: var(--primary-light); color: var(--primary); border-color: rgba(255, 107, 74, 0.2); }
        .status-select.success { background-color: var(--success-light); color: var(--success); border-color: rgba(34, 197, 94, 0.2); }
        .status-select.danger { background-color: var(--danger-light); color: var(--danger); border-color: rgba(239, 68, 68, 0.2); }
        
        /* Card Grid Content */
        .card-content-grid {
          padding: 2rem;
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 2rem;
        }
        .details-col h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--secondary);
          margin-bottom: 1rem;
          text-transform: uppercase;
          font-family: 'Outfit', sans-serif;
          letter-spacing: 0.5px;
          border-bottom: 1px solid var(--border);
          padding-bottom: 0.5rem;
        }
        .customer-info p {
          font-size: 0.85rem;
          color: var(--text-main);
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .items-list-summary {
          max-height: 150px;
          overflow-y: auto;
        }
        .item-summary-line {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--text-main);
          margin-bottom: 0.4rem;
        }
        .item-summary-line .qty {
          color: var(--primary);
        }
        
        .order-bill {
          display: flex;
          flex-direction: column;
        }
        .bill-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          margin-bottom: 0.5rem;
          color: var(--text-muted);
        }
        .bill-row.grand-total {
          margin-top: auto;
          font-size: 1rem;
          font-weight: 700;
          color: var(--secondary);
          border-top: 1px solid var(--border);
          padding-top: 0.75rem;
          display: flex;
          align-items: baseline;
          justify-content: space-between;
        }
        .bill-row.grand-total strong {
          color: var(--primary);
          font-size: 1.25rem;
          font-weight: 800;
        }
        
        .no-orders-placeholder {
          padding: 4rem 2rem;
        }
        .text-right {
          text-align: right;
        }

        @media (max-width: 992px) {
          .card-content-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .bill-row.grand-total {
            margin-top: 1rem;
          }
        }
        @media (max-width: 768px) {
          .card-top-strip {
            flex-direction: column;
            align-items: stretch;
            padding: 1.25rem;
            gap: 1.25rem;
          }
          .status-dropdowns {
            justify-content: space-between;
            gap: 0.75rem;
          }
          .card-content-grid {
            padding: 1.25rem;
          }
        }
      `})]})},Uh=()=>{const{user:e}=he(),[t,r]=x.useState([]),[n,a]=x.useState(!0);return x.useEffect(()=>{(async()=>{try{const s=await fetch("/api/admin/customers",{headers:{Authorization:`Bearer ${e.token}`}});if(s.ok){const o=await s.json();r(o)}}catch(s){console.error("Error fetching customers:",s)}finally{a(!1)}})()},[e]),l.jsxs("div",{className:"admin-page section animate-fade-in",children:[l.jsxs("div",{className:"container",children:[l.jsxs("div",{className:"admin-header mb-5",children:[l.jsxs("div",{children:[l.jsxs("span",{className:"admin-badge",children:[l.jsx(vd,{size:12})," Customer Management"]}),l.jsx("h1",{children:"Customer Details"}),l.jsx("p",{className:"text-muted",children:"Review registered customer accounts and contact details"})]}),l.jsxs("div",{className:"admin-nav-tabs",children:[l.jsx(M,{to:"/admin",className:"tab-btn",children:"Dashboard"}),l.jsx(M,{to:"/admin/foods",className:"tab-btn",children:"Manage Foods"}),l.jsx(M,{to:"/admin/orders",className:"tab-btn",children:"Manage Orders"}),l.jsx(M,{to:"/admin/customers",className:"tab-btn active",children:"Manage Customers"}),l.jsx(M,{to:"/admin/payments",className:"tab-btn",children:"Manage Payments"})]})]}),n?l.jsx("div",{style:{display:"flex",justifyContent:"center",padding:"5rem 0"},children:l.jsx("div",{className:"spinner spinner-lg"})}):t.length>0?l.jsx("div",{className:"customers-grid",children:t.map(i=>l.jsxs("div",{className:"customer-card glass-card",children:[l.jsx("div",{className:"customer-avatar",children:i.name.charAt(0).toUpperCase()}),l.jsxs("div",{className:"customer-info",children:[l.jsx("h3",{children:i.name}),l.jsxs("p",{children:[l.jsx(kn,{size:14})," ",i.email]}),l.jsxs("p",{children:[l.jsx(sh,{size:14})," Joined ",new Date(i.createdAt).toLocaleDateString()]}),l.jsxs("p",{children:[l.jsx(vs,{size:14})," Role: ",i.role]})]})]},i._id))}):l.jsxs("div",{className:"empty-state glass-card text-center",children:[l.jsx("h3",{children:"No Customers Found"}),l.jsx("p",{className:"text-muted",children:"There are no customer accounts registered yet."})]})]}),l.jsx("style",{children:`
        .customers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .customer-card {
          padding: 1.5rem;
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }
        .customer-avatar {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          font-weight: 700;
          flex-shrink: 0;
        }
        .customer-info h3 {
          font-size: 1rem;
          margin-bottom: 0.5rem;
        }
        .customer-info p {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 0.35rem;
        }
        .empty-state {
          padding: 4rem 2rem;
        }
      `})]})},Bh=()=>{const{user:e}=he(),[t,r]=x.useState([]),[n,a]=x.useState(!0);x.useEffect(()=>{(async()=>{try{const o=await fetch("/api/payments",{headers:{Authorization:`Bearer ${e.token}`}});if(o.ok){const c=await o.json();r(c)}}catch(o){console.error("Error fetching payments:",o)}finally{a(!1)}})()},[e]);const i=s=>new Intl.NumberFormat("en-LK",{style:"currency",currency:"LKR",minimumFractionDigits:2}).format(s);return l.jsx("div",{className:"admin-page section animate-fade-in",children:l.jsxs("div",{className:"container",children:[l.jsxs("div",{className:"admin-header mb-5",children:[l.jsxs("div",{children:[l.jsxs("span",{className:"admin-badge",children:[l.jsx(md,{size:12})," Payment Management"]}),l.jsx("h1",{children:"Payment Status"}),l.jsx("p",{className:"text-muted",children:"Track customer payment records and transaction outcomes"})]}),l.jsxs("div",{className:"admin-nav-tabs",children:[l.jsx(M,{to:"/admin",className:"tab-btn",children:"Dashboard"}),l.jsx(M,{to:"/admin/foods",className:"tab-btn",children:"Manage Foods"}),l.jsx(M,{to:"/admin/orders",className:"tab-btn",children:"Manage Orders"}),l.jsx(M,{to:"/admin/customers",className:"tab-btn",children:"Manage Customers"}),l.jsx(M,{to:"/admin/payments",className:"tab-btn active",children:"Manage Payments"})]})]}),n?l.jsx("div",{style:{display:"flex",justifyContent:"center",padding:"5rem 0"},children:l.jsx("div",{className:"spinner spinner-lg"})}):t.length>0?l.jsx("div",{className:"table-container",children:l.jsxs("table",{className:"custom-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"Payment ID"}),l.jsx("th",{children:"Order"}),l.jsx("th",{children:"Customer"}),l.jsx("th",{children:"Amount"}),l.jsx("th",{children:"Status"}),l.jsx("th",{children:"Method"})]})}),l.jsx("tbody",{children:t.map(s=>{var o,c,u,m;return l.jsxs("tr",{children:[l.jsxs("td",{className:"monospace-cell",children:["#",s.paymentId]}),l.jsxs("td",{children:["#",((c=(o=s.order)==null?void 0:o._id)==null?void 0:c.slice(-6).toUpperCase())||"N/A"]}),l.jsx("td",{children:((m=(u=s.order)==null?void 0:u.user)==null?void 0:m.name)||"Unknown"}),l.jsx("td",{children:i(s.amount)}),l.jsx("td",{children:s.status==="success"?l.jsxs("span",{className:"badge badge-success",children:[l.jsx(ih,{size:12})," Success"]}):l.jsxs("span",{className:"badge badge-danger",children:[l.jsx(fd,{size:12})," ",s.status]})}),l.jsx("td",{children:s.method||"N/A"})]},s._id)})})]})}):l.jsxs("div",{className:"empty-state glass-card text-center",children:[l.jsx("h3",{children:"No Payment Records"}),l.jsx("p",{className:"text-muted",children:"No payment activity has been recorded yet."})]})]})})},We=({children:e,adminOnly:t=!1})=>{const{user:r,loading:n}=he();return n?l.jsxs("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh",flexDirection:"column",gap:"1rem"},children:[l.jsx("div",{className:"spinner spinner-lg"}),l.jsx("p",{style:{fontFamily:"Outfit, sans-serif",color:"var(--secondary)",fontWeight:600},children:"Loading food engine..."})]}):r?t&&r.role!=="admin"?l.jsx(ui,{to:"/",replace:!0}):e:l.jsx(ui,{to:"/login",replace:!0})},Vh=()=>l.jsxs(Up,{children:[l.jsx(oe,{path:"/",element:l.jsx(zh,{})}),l.jsx(oe,{path:"/menu",element:l.jsx(Ph,{})}),l.jsx(oe,{path:"/login",element:l.jsx(_h,{})}),l.jsx(oe,{path:"/register",element:l.jsx(Lh,{})}),l.jsx(oe,{path:"/cart",element:l.jsx(We,{children:l.jsx(Oh,{})})}),l.jsx(oe,{path:"/checkout",element:l.jsx(We,{children:l.jsx(Rh,{})})}),l.jsx(oe,{path:"/payment-success",element:l.jsx(We,{children:l.jsx(Th,{})})}),l.jsx(oe,{path:"/payment-cancel",element:l.jsx(We,{children:l.jsx(Fh,{})})}),l.jsx(oe,{path:"/orders",element:l.jsx(We,{children:l.jsx(Dh,{})})}),l.jsx(oe,{path:"/admin",element:l.jsx(We,{adminOnly:!0,children:l.jsx(Ih,{})})}),l.jsx(oe,{path:"/admin/foods",element:l.jsx(We,{adminOnly:!0,children:l.jsx(Ah,{})})}),l.jsx(oe,{path:"/admin/orders",element:l.jsx(We,{adminOnly:!0,children:l.jsx($h,{})})}),l.jsx(oe,{path:"/admin/customers",element:l.jsx(We,{adminOnly:!0,children:l.jsx(Uh,{})})}),l.jsx(oe,{path:"/admin/payments",element:l.jsx(We,{adminOnly:!0,children:l.jsx(Bh,{})})}),l.jsx(oe,{path:"*",element:l.jsx(ui,{to:"/",replace:!0})})]}),Hh=()=>{const{user:e,logout:t}=he(),{totalItems:r}=jn(),[n,a]=x.useState(!1),i=Be(),s=Kt(),o=()=>{t(),i("/"),a(!1)},c=u=>s.pathname===u;return l.jsxs("header",{className:"navbar-header",children:[l.jsxs("div",{className:"container header-container",children:[l.jsxs(M,{to:"/",className:"navbar-logo",onClick:()=>a(!1),children:[l.jsx("span",{className:"logo-icon",children:"🍔"}),l.jsxs("span",{className:"logo-text",children:["Gourmet",l.jsx("span",{children:"Express"})]})]}),l.jsxs("nav",{className:"desktop-nav",children:[l.jsx(M,{to:"/",className:`nav-link ${c("/")?"active":""}`,children:"Home"}),l.jsx(M,{to:"/menu",className:`nav-link ${c("/menu")?"active":""}`,children:"Menu"}),e&&e.role==="customer"&&l.jsx(M,{to:"/orders",className:`nav-link ${c("/orders")?"active":""}`,children:"My Orders"}),e&&e.role==="admin"&&l.jsxs(M,{to:"/admin",className:`nav-link admin-indicator ${c("/admin")?"active":""}`,children:[l.jsx(yh,{size:16})," Admin Panel"]})]}),l.jsxs("div",{className:"header-actions",children:[e&&e.role==="customer"&&l.jsx(M,{to:"/cart",className:"cart-btn-link",title:"Shopping Cart",children:l.jsxs("div",{className:"cart-icon-wrapper",children:[l.jsx(xh,{size:22}),r>0&&l.jsx("span",{className:"cart-badge",children:r})]})}),e?l.jsxs("div",{className:"user-profile-menu",children:[l.jsxs("span",{className:"user-greeting",children:[l.jsx(xs,{size:16})," Hi, ",e.name.split(" ")[0]]}),l.jsx("button",{onClick:o,className:"btn-logout",title:"Log Out",children:l.jsx(Ao,{size:18})})]}):l.jsxs("div",{className:"auth-btns",children:[l.jsx(M,{to:"/login",className:"btn btn-ghost btn-sm",children:"Login"}),l.jsx(M,{to:"/register",className:"btn btn-primary btn-sm",children:"Register"})]}),l.jsx("button",{className:"mobile-menu-toggle",onClick:()=>a(!n),children:n?l.jsx(yd,{size:24}):l.jsx(ph,{size:24})})]})]}),n&&l.jsx("div",{className:"mobile-sidebar animate-fade-in",children:l.jsxs("div",{className:"mobile-sidebar-links",children:[l.jsx(M,{to:"/",className:`mobile-nav-link ${c("/")?"active":""}`,onClick:()=>a(!1),children:"Home"}),l.jsx(M,{to:"/menu",className:`mobile-nav-link ${c("/menu")?"active":""}`,onClick:()=>a(!1),children:"Menu"}),e&&e.role==="customer"&&l.jsxs(l.Fragment,{children:[l.jsx(M,{to:"/orders",className:`mobile-nav-link ${c("/orders")?"active":""}`,onClick:()=>a(!1),children:"My Orders"}),l.jsxs(M,{to:"/cart",className:`mobile-nav-link ${c("/cart")?"active":""}`,onClick:()=>a(!1),children:["Shopping Cart (",r,")"]})]}),e&&e.role==="admin"&&l.jsxs(l.Fragment,{children:[l.jsx(M,{to:"/admin",className:`mobile-nav-link ${c("/admin")?"active":""}`,onClick:()=>a(!1),children:"Admin Dashboard"}),l.jsx(M,{to:"/admin/foods",className:"mobile-nav-link",onClick:()=>a(!1),children:"Manage Foods"}),l.jsx(M,{to:"/admin/orders",className:"mobile-nav-link",onClick:()=>a(!1),children:"Manage Orders"}),l.jsx(M,{to:"/admin/customers",className:"mobile-nav-link",onClick:()=>a(!1),children:"Manage Customers"}),l.jsx(M,{to:"/admin/payments",className:"mobile-nav-link",onClick:()=>a(!1),children:"Manage Payments"})]}),e?l.jsxs("button",{onClick:o,className:"btn btn-secondary mobile-logout-btn",children:[l.jsx(Ao,{size:18})," Logout"]}):l.jsxs("div",{className:"mobile-auth-btns",children:[l.jsx(M,{to:"/login",className:"btn btn-outline",onClick:()=>a(!1),children:"Login"}),l.jsx(M,{to:"/register",className:"btn btn-primary",onClick:()=>a(!1),children:"Register"})]})]})}),l.jsx("style",{children:`
        .navbar-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
          box-shadow: var(--shadow-sm);
        }
        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 80px;
        }
        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 800;
          font-size: 1.5rem;
          font-family: 'Outfit', sans-serif;
        }
        .logo-icon {
          font-size: 1.8rem;
        }
        .logo-text {
          color: var(--secondary);
        }
        .logo-text span {
          color: var(--primary);
        }
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .nav-link {
          font-weight: 500;
          color: var(--text-muted);
          transition: var(--transition);
          position: relative;
          padding: 0.5rem 0;
        }
        .nav-link:hover {
          color: var(--secondary);
        }
        .nav-link.active {
          color: var(--primary);
          font-weight: 600;
        }
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background-color: var(--primary);
          border-radius: var(--radius-full);
        }
        .admin-indicator {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          background-color: var(--secondary);
          color: var(--text-light) !important;
          padding: 0.4rem 0.8rem !important;
          border-radius: var(--radius-full);
          font-size: 0.85rem;
        }
        .admin-indicator:hover {
          background-color: var(--secondary-light);
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .cart-btn-link {
          color: var(--secondary);
          transition: var(--transition);
        }
        .cart-btn-link:hover {
          color: var(--primary);
          transform: scale(1.05);
        }
        .cart-icon-wrapper {
          position: relative;
          display: flex;
          padding: 6px;
        }
        .cart-badge {
          position: absolute;
          top: -2px;
          right: -2px;
          background-color: var(--primary);
          color: var(--text-light);
          font-size: 0.7rem;
          font-weight: 700;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--bg-card);
        }
        .user-profile-menu {
          display: flex;
          align-items: center;
          gap: 1rem;
          border-left: 1px solid var(--border);
          padding-left: 1rem;
        }
        .user-greeting {
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--secondary);
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .btn-logout {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition);
          padding: 4px;
        }
        .btn-logout:hover {
          color: var(--danger);
          transform: scale(1.05);
        }
        .btn-sm {
          padding: 0.5rem 1.2rem;
          font-size: 0.875rem;
        }
        .auth-btns {
          display: flex;
          gap: 0.5rem;
        }
        .mobile-menu-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--secondary);
          cursor: pointer;
        }
        
        /* Mobile menu sidebar */
        .mobile-sidebar {
          position: fixed;
          top: 80px;
          left: 0;
          width: 100%;
          height: calc(100vh - 80px);
          background-color: var(--bg-card);
          z-index: 99;
          padding: 2rem;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        }
        .mobile-sidebar-links {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .mobile-nav-link {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--secondary);
          padding-bottom: 0.5rem;
          border-bottom: 1px solid var(--border);
        }
        .mobile-nav-link.active {
          color: var(--primary);
        }
        .mobile-logout-btn {
          margin-top: 2rem;
          width: 100%;
        }
        .mobile-auth-btns {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 1rem;
        }

        @media (max-width: 768px) {
          .desktop-nav, .user-profile-menu, .auth-btns, .cart-btn-link {
            display: none;
          }
          .mobile-menu-toggle {
            display: block;
          }
        }
      `})]})},Wh=()=>l.jsxs("footer",{className:"app-footer",children:[l.jsxs("div",{className:"container footer-grid",children:[l.jsxs("div",{className:"footer-brand",children:[l.jsx("h3",{children:"🍔 Gourmet Express"}),l.jsx("p",{children:"Savor the taste of exceptional dishes prepared by master chefs, delivered straight to your doorstep in minutes."})]}),l.jsxs("div",{className:"footer-links",children:[l.jsx("h4",{children:"Explore"}),l.jsxs("ul",{children:[l.jsx("li",{children:l.jsx("a",{href:"/",children:"Home"})}),l.jsx("li",{children:l.jsx("a",{href:"/menu",children:"Our Menu"})}),l.jsx("li",{children:l.jsx("a",{href:"/cart",children:"Your Cart"})})]})]}),l.jsxs("div",{className:"footer-hours",children:[l.jsx("h4",{children:"Operating Hours"}),l.jsx("p",{children:"Monday - Friday: 8:00 AM - 10:00 PM"}),l.jsx("p",{children:"Saturday - Sunday: 9:00 AM - 11:00 PM"})]}),l.jsxs("div",{className:"footer-contact",children:[l.jsx("h4",{children:"Contact Us"}),l.jsxs("p",{children:[l.jsx(hs,{size:14})," +94 11 234 5678"]}),l.jsxs("p",{children:[l.jsx(kn,{size:14})," support@gourmetexpress.lk"]}),l.jsxs("p",{children:[l.jsx(hn,{size:14})," 123 Galle Road, Colombo 03, Sri Lanka"]})]})]}),l.jsx("div",{className:"footer-bottom",children:l.jsxs("div",{className:"container footer-bottom-flex",children:[l.jsxs("p",{children:["© ",new Date().getFullYear()," Gourmet Express. All rights reserved."]}),l.jsxs("p",{className:"made-with",children:["Made with ",l.jsx(fh,{size:12,className:"heart-icon"})," and powered by 💳 PayHere"]})]})}),l.jsx("style",{children:`
        .app-footer {
          background-color: var(--secondary);
          color: var(--text-light);
          padding: 4rem 0 0 0;
          font-size: 0.9rem;
          margin-top: auto;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1.5fr 1.5fr;
          gap: 3rem;
          padding-bottom: 3rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .footer-brand h3 {
          color: var(--text-light);
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }
        .footer-brand p {
          color: var(--text-muted);
          line-height: 1.6;
        }
        .footer-links h4, .footer-hours h4, .footer-contact h4 {
          color: var(--text-light);
          font-size: 1.1rem;
          margin-bottom: 1.25rem;
          font-family: 'Outfit', sans-serif;
        }
        .footer-links ul {
          list-style: none;
        }
        .footer-links li {
          margin-bottom: 0.75rem;
        }
        .footer-links a {
          color: var(--text-muted);
          transition: var(--transition);
        }
        .footer-links a:hover {
          color: var(--primary);
          padding-left: 4px;
        }
        .footer-hours p, .footer-contact p {
          color: var(--text-muted);
          margin-bottom: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .footer-bottom {
          background-color: hsl(222, 47%, 7%);
          padding: 1.5rem 0;
          color: var(--text-muted);
          font-size: 0.8rem;
        }
        .footer-bottom-flex {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .made-with {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .heart-icon {
          color: var(--danger);
          fill: var(--danger);
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .footer-bottom-flex {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
      `})]});gl.createRoot(document.getElementById("root")).render(l.jsx(Go.StrictMode,{children:l.jsx(Yp,{children:l.jsx(Zp,{children:l.jsx(eh,{children:l.jsxs("div",{className:"app-container",children:[l.jsx(Hh,{}),l.jsx("main",{className:"main-content",children:l.jsx(Vh,{})}),l.jsx(Wh,{})]})})})})}));
