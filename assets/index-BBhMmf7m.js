(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function NS(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var rd={exports:{}},Ca={},sd={exports:{}},vt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qv;function US(){if(qv)return vt;qv=1;var n=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),x=Symbol.iterator;function g(N){return N===null||typeof N!="object"?null:(N=x&&N[x]||N["@@iterator"],typeof N=="function"?N:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,C={};function _(N,Q,re){this.props=N,this.context=Q,this.refs=C,this.updater=re||E}_.prototype.isReactComponent={},_.prototype.setState=function(N,Q){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,Q,"setState")},_.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function y(){}y.prototype=_.prototype;function U(N,Q,re){this.props=N,this.context=Q,this.refs=C,this.updater=re||E}var F=U.prototype=new y;F.constructor=U,T(F,_.prototype),F.isPureReactComponent=!0;var A=Array.isArray,D=Object.prototype.hasOwnProperty,P={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function M(N,Q,re){var Ce,Te={},ee=null,ge=null;if(Q!=null)for(Ce in Q.ref!==void 0&&(ge=Q.ref),Q.key!==void 0&&(ee=""+Q.key),Q)D.call(Q,Ce)&&!O.hasOwnProperty(Ce)&&(Te[Ce]=Q[Ce]);var pe=arguments.length-2;if(pe===1)Te.children=re;else if(1<pe){for(var Oe=Array(pe),qe=0;qe<pe;qe++)Oe[qe]=arguments[qe+2];Te.children=Oe}if(N&&N.defaultProps)for(Ce in pe=N.defaultProps,pe)Te[Ce]===void 0&&(Te[Ce]=pe[Ce]);return{$$typeof:n,type:N,key:ee,ref:ge,props:Te,_owner:P.current}}function L(N,Q){return{$$typeof:n,type:N.type,key:Q,ref:N.ref,props:N.props,_owner:N._owner}}function V(N){return typeof N=="object"&&N!==null&&N.$$typeof===n}function z(N){var Q={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(re){return Q[re]})}var K=/\/+/g;function q(N,Q){return typeof N=="object"&&N!==null&&N.key!=null?z(""+N.key):Q.toString(36)}function de(N,Q,re,Ce,Te){var ee=typeof N;(ee==="undefined"||ee==="boolean")&&(N=null);var ge=!1;if(N===null)ge=!0;else switch(ee){case"string":case"number":ge=!0;break;case"object":switch(N.$$typeof){case n:case e:ge=!0}}if(ge)return ge=N,Te=Te(ge),N=Ce===""?"."+q(ge,0):Ce,A(Te)?(re="",N!=null&&(re=N.replace(K,"$&/")+"/"),de(Te,Q,re,"",function(qe){return qe})):Te!=null&&(V(Te)&&(Te=L(Te,re+(!Te.key||ge&&ge.key===Te.key?"":(""+Te.key).replace(K,"$&/")+"/")+N)),Q.push(Te)),1;if(ge=0,Ce=Ce===""?".":Ce+":",A(N))for(var pe=0;pe<N.length;pe++){ee=N[pe];var Oe=Ce+q(ee,pe);ge+=de(ee,Q,re,Oe,Te)}else if(Oe=g(N),typeof Oe=="function")for(N=Oe.call(N),pe=0;!(ee=N.next()).done;)ee=ee.value,Oe=Ce+q(ee,pe++),ge+=de(ee,Q,re,Oe,Te);else if(ee==="object")throw Q=String(N),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return ge}function j(N,Q,re){if(N==null)return N;var Ce=[],Te=0;return de(N,Ce,"","",function(ee){return Q.call(re,ee,Te++)}),Ce}function ue(N){if(N._status===-1){var Q=N._result;Q=Q(),Q.then(function(re){(N._status===0||N._status===-1)&&(N._status=1,N._result=re)},function(re){(N._status===0||N._status===-1)&&(N._status=2,N._result=re)}),N._status===-1&&(N._status=0,N._result=Q)}if(N._status===1)return N._result.default;throw N._result}var Z={current:null},X={transition:null},le={ReactCurrentDispatcher:Z,ReactCurrentBatchConfig:X,ReactCurrentOwner:P};function ce(){throw Error("act(...) is not supported in production builds of React.")}return vt.Children={map:j,forEach:function(N,Q,re){j(N,function(){Q.apply(this,arguments)},re)},count:function(N){var Q=0;return j(N,function(){Q++}),Q},toArray:function(N){return j(N,function(Q){return Q})||[]},only:function(N){if(!V(N))throw Error("React.Children.only expected to receive a single React element child.");return N}},vt.Component=_,vt.Fragment=t,vt.Profiler=o,vt.PureComponent=U,vt.StrictMode=s,vt.Suspense=f,vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=le,vt.act=ce,vt.cloneElement=function(N,Q,re){if(N==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+N+".");var Ce=T({},N.props),Te=N.key,ee=N.ref,ge=N._owner;if(Q!=null){if(Q.ref!==void 0&&(ee=Q.ref,ge=P.current),Q.key!==void 0&&(Te=""+Q.key),N.type&&N.type.defaultProps)var pe=N.type.defaultProps;for(Oe in Q)D.call(Q,Oe)&&!O.hasOwnProperty(Oe)&&(Ce[Oe]=Q[Oe]===void 0&&pe!==void 0?pe[Oe]:Q[Oe])}var Oe=arguments.length-2;if(Oe===1)Ce.children=re;else if(1<Oe){pe=Array(Oe);for(var qe=0;qe<Oe;qe++)pe[qe]=arguments[qe+2];Ce.children=pe}return{$$typeof:n,type:N.type,key:Te,ref:ee,props:Ce,_owner:ge}},vt.createContext=function(N){return N={$$typeof:u,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},N.Provider={$$typeof:l,_context:N},N.Consumer=N},vt.createElement=M,vt.createFactory=function(N){var Q=M.bind(null,N);return Q.type=N,Q},vt.createRef=function(){return{current:null}},vt.forwardRef=function(N){return{$$typeof:h,render:N}},vt.isValidElement=V,vt.lazy=function(N){return{$$typeof:v,_payload:{_status:-1,_result:N},_init:ue}},vt.memo=function(N,Q){return{$$typeof:p,type:N,compare:Q===void 0?null:Q}},vt.startTransition=function(N){var Q=X.transition;X.transition={};try{N()}finally{X.transition=Q}},vt.unstable_act=ce,vt.useCallback=function(N,Q){return Z.current.useCallback(N,Q)},vt.useContext=function(N){return Z.current.useContext(N)},vt.useDebugValue=function(){},vt.useDeferredValue=function(N){return Z.current.useDeferredValue(N)},vt.useEffect=function(N,Q){return Z.current.useEffect(N,Q)},vt.useId=function(){return Z.current.useId()},vt.useImperativeHandle=function(N,Q,re){return Z.current.useImperativeHandle(N,Q,re)},vt.useInsertionEffect=function(N,Q){return Z.current.useInsertionEffect(N,Q)},vt.useLayoutEffect=function(N,Q){return Z.current.useLayoutEffect(N,Q)},vt.useMemo=function(N,Q){return Z.current.useMemo(N,Q)},vt.useReducer=function(N,Q,re){return Z.current.useReducer(N,Q,re)},vt.useRef=function(N){return Z.current.useRef(N)},vt.useState=function(N){return Z.current.useState(N)},vt.useSyncExternalStore=function(N,Q,re){return Z.current.useSyncExternalStore(N,Q,re)},vt.useTransition=function(){return Z.current.useTransition()},vt.version="18.3.1",vt}var Zv;function $f(){return Zv||(Zv=1,sd.exports=US()),sd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kv;function OS(){if(Kv)return Ca;Kv=1;var n=$f(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(h,f,p){var v,x={},g=null,E=null;p!==void 0&&(g=""+p),f.key!==void 0&&(g=""+f.key),f.ref!==void 0&&(E=f.ref);for(v in f)s.call(f,v)&&!l.hasOwnProperty(v)&&(x[v]=f[v]);if(h&&h.defaultProps)for(v in f=h.defaultProps,f)x[v]===void 0&&(x[v]=f[v]);return{$$typeof:e,type:h,key:g,ref:E,props:x,_owner:o.current}}return Ca.Fragment=t,Ca.jsx=u,Ca.jsxs=u,Ca}var jv;function FS(){return jv||(jv=1,rd.exports=OS()),rd.exports}var je=FS(),bt=$f();const kS=NS(bt);var _c={},od={exports:{}},Qn={},ad={exports:{}},ld={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qv;function zS(){return Qv||(Qv=1,(function(n){function e(X,le){var ce=X.length;X.push(le);e:for(;0<ce;){var N=ce-1>>>1,Q=X[N];if(0<o(Q,le))X[N]=le,X[ce]=Q,ce=N;else break e}}function t(X){return X.length===0?null:X[0]}function s(X){if(X.length===0)return null;var le=X[0],ce=X.pop();if(ce!==le){X[0]=ce;e:for(var N=0,Q=X.length,re=Q>>>1;N<re;){var Ce=2*(N+1)-1,Te=X[Ce],ee=Ce+1,ge=X[ee];if(0>o(Te,ce))ee<Q&&0>o(ge,Te)?(X[N]=ge,X[ee]=ce,N=ee):(X[N]=Te,X[Ce]=ce,N=Ce);else if(ee<Q&&0>o(ge,ce))X[N]=ge,X[ee]=ce,N=ee;else break e}}return le}function o(X,le){var ce=X.sortIndex-le.sortIndex;return ce!==0?ce:X.id-le.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;n.unstable_now=function(){return l.now()}}else{var u=Date,h=u.now();n.unstable_now=function(){return u.now()-h}}var f=[],p=[],v=1,x=null,g=3,E=!1,T=!1,C=!1,_=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function F(X){for(var le=t(p);le!==null;){if(le.callback===null)s(p);else if(le.startTime<=X)s(p),le.sortIndex=le.expirationTime,e(f,le);else break;le=t(p)}}function A(X){if(C=!1,F(X),!T)if(t(f)!==null)T=!0,ue(D);else{var le=t(p);le!==null&&Z(A,le.startTime-X)}}function D(X,le){T=!1,C&&(C=!1,y(M),M=-1),E=!0;var ce=g;try{for(F(le),x=t(f);x!==null&&(!(x.expirationTime>le)||X&&!z());){var N=x.callback;if(typeof N=="function"){x.callback=null,g=x.priorityLevel;var Q=N(x.expirationTime<=le);le=n.unstable_now(),typeof Q=="function"?x.callback=Q:x===t(f)&&s(f),F(le)}else s(f);x=t(f)}if(x!==null)var re=!0;else{var Ce=t(p);Ce!==null&&Z(A,Ce.startTime-le),re=!1}return re}finally{x=null,g=ce,E=!1}}var P=!1,O=null,M=-1,L=5,V=-1;function z(){return!(n.unstable_now()-V<L)}function K(){if(O!==null){var X=n.unstable_now();V=X;var le=!0;try{le=O(!0,X)}finally{le?q():(P=!1,O=null)}}else P=!1}var q;if(typeof U=="function")q=function(){U(K)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,j=de.port2;de.port1.onmessage=K,q=function(){j.postMessage(null)}}else q=function(){_(K,0)};function ue(X){O=X,P||(P=!0,q())}function Z(X,le){M=_(function(){X(n.unstable_now())},le)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(X){X.callback=null},n.unstable_continueExecution=function(){T||E||(T=!0,ue(D))},n.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<X?Math.floor(1e3/X):5},n.unstable_getCurrentPriorityLevel=function(){return g},n.unstable_getFirstCallbackNode=function(){return t(f)},n.unstable_next=function(X){switch(g){case 1:case 2:case 3:var le=3;break;default:le=g}var ce=g;g=le;try{return X()}finally{g=ce}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(X,le){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var ce=g;g=X;try{return le()}finally{g=ce}},n.unstable_scheduleCallback=function(X,le,ce){var N=n.unstable_now();switch(typeof ce=="object"&&ce!==null?(ce=ce.delay,ce=typeof ce=="number"&&0<ce?N+ce:N):ce=N,X){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=ce+Q,X={id:v++,callback:le,priorityLevel:X,startTime:ce,expirationTime:Q,sortIndex:-1},ce>N?(X.sortIndex=ce,e(p,X),t(f)===null&&X===t(p)&&(C?(y(M),M=-1):C=!0,Z(A,ce-N))):(X.sortIndex=Q,e(f,X),T||E||(T=!0,ue(D))),X},n.unstable_shouldYield=z,n.unstable_wrapCallback=function(X){var le=g;return function(){var ce=g;g=le;try{return X.apply(this,arguments)}finally{g=ce}}}})(ld)),ld}var Jv;function BS(){return Jv||(Jv=1,ad.exports=zS()),ad.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var eg;function HS(){if(eg)return Qn;eg=1;var n=$f(),e=BS();function t(i){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+i,a=1;a<arguments.length;a++)r+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+i+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(i,r){u(i,r),u(i+"Capture",r)}function u(i,r){for(o[i]=r,i=0;i<r.length;i++)s.add(r[i])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},x={};function g(i){return f.call(x,i)?!0:f.call(v,i)?!1:p.test(i)?x[i]=!0:(v[i]=!0,!1)}function E(i,r,a,c){if(a!==null&&a.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function T(i,r,a,c){if(r===null||typeof r>"u"||E(i,r,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function C(i,r,a,c,d,m,w){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=i,this.type=r,this.sanitizeURL=m,this.removeEmptyString=w}var _={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){_[i]=new C(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var r=i[0];_[r]=new C(r,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){_[i]=new C(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){_[i]=new C(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){_[i]=new C(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){_[i]=new C(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){_[i]=new C(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){_[i]=new C(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){_[i]=new C(i,5,!1,i.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function U(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var r=i.replace(y,U);_[r]=new C(r,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var r=i.replace(y,U);_[r]=new C(r,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var r=i.replace(y,U);_[r]=new C(r,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){_[i]=new C(i,1,!1,i.toLowerCase(),null,!1,!1)}),_.xlinkHref=new C("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){_[i]=new C(i,1,!1,i.toLowerCase(),null,!0,!0)});function F(i,r,a,c){var d=_.hasOwnProperty(r)?_[r]:null;(d!==null?d.type!==0:c||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(T(r,a,d,c)&&(a=null),c||d===null?g(r)&&(a===null?i.removeAttribute(r):i.setAttribute(r,""+a)):d.mustUseProperty?i[d.propertyName]=a===null?d.type===3?!1:"":a:(r=d.attributeName,c=d.attributeNamespace,a===null?i.removeAttribute(r):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,c?i.setAttributeNS(c,r,a):i.setAttribute(r,a))))}var A=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,D=Symbol.for("react.element"),P=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),L=Symbol.for("react.profiler"),V=Symbol.for("react.provider"),z=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),de=Symbol.for("react.suspense_list"),j=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),Z=Symbol.for("react.offscreen"),X=Symbol.iterator;function le(i){return i===null||typeof i!="object"?null:(i=X&&i[X]||i["@@iterator"],typeof i=="function"?i:null)}var ce=Object.assign,N;function Q(i){if(N===void 0)try{throw Error()}catch(a){var r=a.stack.trim().match(/\n( *(at )?)/);N=r&&r[1]||""}return`
`+N+i}var re=!1;function Ce(i,r){if(!i||re)return"";re=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(ae){var c=ae}Reflect.construct(i,[],r)}else{try{r.call()}catch(ae){c=ae}i.call(r.prototype)}else{try{throw Error()}catch(ae){c=ae}i()}}catch(ae){if(ae&&c&&typeof ae.stack=="string"){for(var d=ae.stack.split(`
`),m=c.stack.split(`
`),w=d.length-1,I=m.length-1;1<=w&&0<=I&&d[w]!==m[I];)I--;for(;1<=w&&0<=I;w--,I--)if(d[w]!==m[I]){if(w!==1||I!==1)do if(w--,I--,0>I||d[w]!==m[I]){var k=`
`+d[w].replace(" at new "," at ");return i.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",i.displayName)),k}while(1<=w&&0<=I);break}}}finally{re=!1,Error.prepareStackTrace=a}return(i=i?i.displayName||i.name:"")?Q(i):""}function Te(i){switch(i.tag){case 5:return Q(i.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return i=Ce(i.type,!1),i;case 11:return i=Ce(i.type.render,!1),i;case 1:return i=Ce(i.type,!0),i;default:return""}}function ee(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case O:return"Fragment";case P:return"Portal";case L:return"Profiler";case M:return"StrictMode";case q:return"Suspense";case de:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case z:return(i.displayName||"Context")+".Consumer";case V:return(i._context.displayName||"Context")+".Provider";case K:var r=i.render;return i=i.displayName,i||(i=r.displayName||r.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case j:return r=i.displayName||null,r!==null?r:ee(i.type)||"Memo";case ue:r=i._payload,i=i._init;try{return ee(i(r))}catch{}}return null}function ge(i){var r=i.type;switch(i.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=r.render,i=i.displayName||i.name||"",r.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ee(r);case 8:return r===M?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function pe(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function Oe(i){var r=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function qe(i){var r=Oe(i)?"checked":"value",a=Object.getOwnPropertyDescriptor(i.constructor.prototype,r),c=""+i[r];if(!i.hasOwnProperty(r)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,m=a.set;return Object.defineProperty(i,r,{configurable:!0,get:function(){return d.call(this)},set:function(w){c=""+w,m.call(this,w)}}),Object.defineProperty(i,r,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(w){c=""+w},stopTracking:function(){i._valueTracker=null,delete i[r]}}}}function Je(i){i._valueTracker||(i._valueTracker=qe(i))}function Wt(i){if(!i)return!1;var r=i._valueTracker;if(!r)return!0;var a=r.getValue(),c="";return i&&(c=Oe(i)?i.checked?"true":"false":i.value),i=c,i!==a?(r.setValue(i),!0):!1}function dt(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function Rt(i,r){var a=r.checked;return ce({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??i._wrapperState.initialChecked})}function St(i,r){var a=r.defaultValue==null?"":r.defaultValue,c=r.checked!=null?r.checked:r.defaultChecked;a=pe(r.value!=null?r.value:a),i._wrapperState={initialChecked:c,initialValue:a,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function _t(i,r){r=r.checked,r!=null&&F(i,"checked",r,!1)}function Xt(i,r){_t(i,r);var a=pe(r.value),c=r.type;if(a!=null)c==="number"?(a===0&&i.value===""||i.value!=a)&&(i.value=""+a):i.value!==""+a&&(i.value=""+a);else if(c==="submit"||c==="reset"){i.removeAttribute("value");return}r.hasOwnProperty("value")?nn(i,r.type,a):r.hasOwnProperty("defaultValue")&&nn(i,r.type,pe(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(i.defaultChecked=!!r.defaultChecked)}function tn(i,r,a){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var c=r.type;if(!(c!=="submit"&&c!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+i._wrapperState.initialValue,a||r===i.value||(i.value=r),i.defaultValue=r}a=i.name,a!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,a!==""&&(i.name=a)}function nn(i,r,a){(r!=="number"||dt(i.ownerDocument)!==i)&&(a==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+a&&(i.defaultValue=""+a))}var jt=Array.isArray;function Nt(i,r,a,c){if(i=i.options,r){r={};for(var d=0;d<a.length;d++)r["$"+a[d]]=!0;for(a=0;a<i.length;a++)d=r.hasOwnProperty("$"+i[a].value),i[a].selected!==d&&(i[a].selected=d),d&&c&&(i[a].defaultSelected=!0)}else{for(a=""+pe(a),r=null,d=0;d<i.length;d++){if(i[d].value===a){i[d].selected=!0,c&&(i[d].defaultSelected=!0);return}r!==null||i[d].disabled||(r=i[d])}r!==null&&(r.selected=!0)}}function Yt(i,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return ce({},r,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function G(i,r){var a=r.value;if(a==null){if(a=r.children,r=r.defaultValue,a!=null){if(r!=null)throw Error(t(92));if(jt(a)){if(1<a.length)throw Error(t(93));a=a[0]}r=a}r==null&&(r=""),a=r}i._wrapperState={initialValue:pe(a)}}function wn(i,r){var a=pe(r.value),c=pe(r.defaultValue);a!=null&&(a=""+a,a!==i.value&&(i.value=a),r.defaultValue==null&&i.defaultValue!==a&&(i.defaultValue=a)),c!=null&&(i.defaultValue=""+c)}function Ct(i){var r=i.textContent;r===i._wrapperState.initialValue&&r!==""&&r!==null&&(i.value=r)}function R(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function S(i,r){return i==null||i==="http://www.w3.org/1999/xhtml"?R(r):i==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var Y,se=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,a,c,d){MSApp.execUnsafeLocalFunction(function(){return i(r,a,c,d)})}:i})(function(i,r){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=r;else{for(Y=Y||document.createElement("div"),Y.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=Y.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;r.firstChild;)i.appendChild(r.firstChild)}});function he(i,r){if(r){var a=i.firstChild;if(a&&a===i.lastChild&&a.nodeType===3){a.nodeValue=r;return}}i.textContent=r}var Se={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Pe=["Webkit","ms","Moz","O"];Object.keys(Se).forEach(function(i){Pe.forEach(function(r){r=r+i.charAt(0).toUpperCase()+i.substring(1),Se[r]=Se[i]})});function fe(i,r,a){return r==null||typeof r=="boolean"||r===""?"":a||typeof r!="number"||r===0||Se.hasOwnProperty(i)&&Se[i]?(""+r).trim():r+"px"}function ve(i,r){i=i.style;for(var a in r)if(r.hasOwnProperty(a)){var c=a.indexOf("--")===0,d=fe(a,r[a],c);a==="float"&&(a="cssFloat"),c?i.setProperty(a,d):i[a]=d}}var Ie=ce({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ye(i,r){if(r){if(Ie[i]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function De(i,r){if(i.indexOf("-")===-1)return typeof r.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Re=null;function Qe(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var et=null,rt=null,B=null;function Ae(i){if(i=da(i)){if(typeof et!="function")throw Error(t(280));var r=i.stateNode;r&&(r=Dl(r),et(i.stateNode,i.type,r))}}function me(i){rt?B?B.push(i):B=[i]:rt=i}function Le(){if(rt){var i=rt,r=B;if(B=rt=null,Ae(i),r)for(i=0;i<r.length;i++)Ae(r[i])}}function Ne(i,r){return i(r)}function _e(){}var Ge=!1;function He(i,r,a){if(Ge)return i(r,a);Ge=!0;try{return Ne(i,r,a)}finally{Ge=!1,(rt!==null||B!==null)&&(_e(),Le())}}function kt(i,r){var a=i.stateNode;if(a===null)return null;var c=Dl(a);if(c===null)return null;a=c[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(i=i.type,c=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!c;break e;default:i=!1}if(i)return null;if(a&&typeof a!="function")throw Error(t(231,r,typeof a));return a}var Lt=!1;if(h)try{var Pn={};Object.defineProperty(Pn,"passive",{get:function(){Lt=!0}}),window.addEventListener("test",Pn,Pn),window.removeEventListener("test",Pn,Pn)}catch{Lt=!1}function ci(i,r,a,c,d,m,w,I,k){var ae=Array.prototype.slice.call(arguments,3);try{r.apply(a,ae)}catch(ye){this.onError(ye)}}var ds=!1,Gs=null,fs=!1,ps=null,Cu={onError:function(i){ds=!0,Gs=i}};function ml(i,r,a,c,d,m,w,I,k){ds=!1,Gs=null,ci.apply(Cu,arguments)}function vl(i,r,a,c,d,m,w,I,k){if(ml.apply(this,arguments),ds){if(ds){var ae=Gs;ds=!1,Gs=null}else throw Error(t(198));fs||(fs=!0,ps=ae)}}function kn(i){var r=i,a=i;if(i.alternate)for(;r.return;)r=r.return;else{i=r;do r=i,(r.flags&4098)!==0&&(a=r.return),i=r.return;while(i)}return r.tag===3?a:null}function Ws(i){if(i.tag===13){var r=i.memoizedState;if(r===null&&(i=i.alternate,i!==null&&(r=i.memoizedState)),r!==null)return r.dehydrated}return null}function Yo(i){if(kn(i)!==i)throw Error(t(188))}function gl(i){var r=i.alternate;if(!r){if(r=kn(i),r===null)throw Error(t(188));return r!==i?null:i}for(var a=i,c=r;;){var d=a.return;if(d===null)break;var m=d.alternate;if(m===null){if(c=d.return,c!==null){a=c;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===a)return Yo(d),i;if(m===c)return Yo(d),r;m=m.sibling}throw Error(t(188))}if(a.return!==c.return)a=d,c=m;else{for(var w=!1,I=d.child;I;){if(I===a){w=!0,a=d,c=m;break}if(I===c){w=!0,c=d,a=m;break}I=I.sibling}if(!w){for(I=m.child;I;){if(I===a){w=!0,a=m,c=d;break}if(I===c){w=!0,c=m,a=d;break}I=I.sibling}if(!w)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?i:r}function ms(i){return i=gl(i),i!==null?$o(i):null}function $o(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var r=$o(i);if(r!==null)return r;i=i.sibling}return null}var vs=e.unstable_scheduleCallback,qo=e.unstable_cancelCallback,_l=e.unstable_shouldYield,Au=e.unstable_requestPaint,Qt=e.unstable_now,Ru=e.unstable_getCurrentPriorityLevel,Zo=e.unstable_ImmediatePriority,b=e.unstable_UserBlockingPriority,W=e.unstable_NormalPriority,oe=e.unstable_LowPriority,ne=e.unstable_IdlePriority,te=null,be=null;function ze(i){if(be&&typeof be.onCommitFiberRoot=="function")try{be.onCommitFiberRoot(te,i,void 0,(i.current.flags&128)===128)}catch{}}var we=Math.clz32?Math.clz32:ct,We=Math.log,Ke=Math.LN2;function ct(i){return i>>>=0,i===0?32:31-(We(i)/Ke|0)|0}var ut=64,$e=4194304;function Mt(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function zt(i,r){var a=i.pendingLanes;if(a===0)return 0;var c=0,d=i.suspendedLanes,m=i.pingedLanes,w=a&268435455;if(w!==0){var I=w&~d;I!==0?c=Mt(I):(m&=w,m!==0&&(c=Mt(m)))}else w=a&~d,w!==0?c=Mt(w):m!==0&&(c=Mt(m));if(c===0)return 0;if(r!==0&&r!==c&&(r&d)===0&&(d=c&-c,m=r&-r,d>=m||d===16&&(m&4194240)!==0))return r;if((c&4)!==0&&(c|=a&16),r=i.entangledLanes,r!==0)for(i=i.entanglements,r&=c;0<r;)a=31-we(r),d=1<<a,c|=i[a],r&=~d;return c}function $t(i,r){switch(i){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ut(i,r){for(var a=i.suspendedLanes,c=i.pingedLanes,d=i.expirationTimes,m=i.pendingLanes;0<m;){var w=31-we(m),I=1<<w,k=d[w];k===-1?((I&a)===0||(I&c)!==0)&&(d[w]=$t(I,r)):k<=r&&(i.expiredLanes|=I),m&=~I}}function an(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function Fe(){var i=ut;return ut<<=1,(ut&4194240)===0&&(ut=64),i}function Tn(i){for(var r=[],a=0;31>a;a++)r.push(i);return r}function pt(i,r,a){i.pendingLanes|=r,r!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,r=31-we(r),i[r]=a}function Xn(i,r){var a=i.pendingLanes&~r;i.pendingLanes=r,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=r,i.mutableReadLanes&=r,i.entangledLanes&=r,r=i.entanglements;var c=i.eventTimes;for(i=i.expirationTimes;0<a;){var d=31-we(a),m=1<<d;r[d]=0,c[d]=-1,i[d]=-1,a&=~m}}function Yn(i,r){var a=i.entangledLanes|=r;for(i=i.entanglements;a;){var c=31-we(a),d=1<<c;d&r|i[c]&r&&(i[c]|=r),a&=~d}}var mt=0;function sr(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var It,Ht,wi,Ot,Ti,Vi=!1,gs=[],Pr=null,Lr=null,Ir=null,Ko=new Map,jo=new Map,Dr=[],nE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Lp(i,r){switch(i){case"focusin":case"focusout":Pr=null;break;case"dragenter":case"dragleave":Lr=null;break;case"mouseover":case"mouseout":Ir=null;break;case"pointerover":case"pointerout":Ko.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":jo.delete(r.pointerId)}}function Qo(i,r,a,c,d,m){return i===null||i.nativeEvent!==m?(i={blockedOn:r,domEventName:a,eventSystemFlags:c,nativeEvent:m,targetContainers:[d]},r!==null&&(r=da(r),r!==null&&Ht(r)),i):(i.eventSystemFlags|=c,r=i.targetContainers,d!==null&&r.indexOf(d)===-1&&r.push(d),i)}function iE(i,r,a,c,d){switch(r){case"focusin":return Pr=Qo(Pr,i,r,a,c,d),!0;case"dragenter":return Lr=Qo(Lr,i,r,a,c,d),!0;case"mouseover":return Ir=Qo(Ir,i,r,a,c,d),!0;case"pointerover":var m=d.pointerId;return Ko.set(m,Qo(Ko.get(m)||null,i,r,a,c,d)),!0;case"gotpointercapture":return m=d.pointerId,jo.set(m,Qo(jo.get(m)||null,i,r,a,c,d)),!0}return!1}function Ip(i){var r=_s(i.target);if(r!==null){var a=kn(r);if(a!==null){if(r=a.tag,r===13){if(r=Ws(a),r!==null){i.blockedOn=r,Ti(i.priority,function(){wi(a)});return}}else if(r===3&&a.stateNode.current.memoizedState.isDehydrated){i.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}i.blockedOn=null}function xl(i){if(i.blockedOn!==null)return!1;for(var r=i.targetContainers;0<r.length;){var a=Lu(i.domEventName,i.eventSystemFlags,r[0],i.nativeEvent);if(a===null){a=i.nativeEvent;var c=new a.constructor(a.type,a);Re=c,a.target.dispatchEvent(c),Re=null}else return r=da(a),r!==null&&Ht(r),i.blockedOn=a,!1;r.shift()}return!0}function Dp(i,r,a){xl(i)&&a.delete(r)}function rE(){Vi=!1,Pr!==null&&xl(Pr)&&(Pr=null),Lr!==null&&xl(Lr)&&(Lr=null),Ir!==null&&xl(Ir)&&(Ir=null),Ko.forEach(Dp),jo.forEach(Dp)}function Jo(i,r){i.blockedOn===r&&(i.blockedOn=null,Vi||(Vi=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,rE)))}function ea(i){function r(d){return Jo(d,i)}if(0<gs.length){Jo(gs[0],i);for(var a=1;a<gs.length;a++){var c=gs[a];c.blockedOn===i&&(c.blockedOn=null)}}for(Pr!==null&&Jo(Pr,i),Lr!==null&&Jo(Lr,i),Ir!==null&&Jo(Ir,i),Ko.forEach(r),jo.forEach(r),a=0;a<Dr.length;a++)c=Dr[a],c.blockedOn===i&&(c.blockedOn=null);for(;0<Dr.length&&(a=Dr[0],a.blockedOn===null);)Ip(a),a.blockedOn===null&&Dr.shift()}var Xs=A.ReactCurrentBatchConfig,yl=!0;function sE(i,r,a,c){var d=mt,m=Xs.transition;Xs.transition=null;try{mt=1,Pu(i,r,a,c)}finally{mt=d,Xs.transition=m}}function oE(i,r,a,c){var d=mt,m=Xs.transition;Xs.transition=null;try{mt=4,Pu(i,r,a,c)}finally{mt=d,Xs.transition=m}}function Pu(i,r,a,c){if(yl){var d=Lu(i,r,a,c);if(d===null)qu(i,r,c,El,a),Lp(i,c);else if(iE(d,i,r,a,c))c.stopPropagation();else if(Lp(i,c),r&4&&-1<nE.indexOf(i)){for(;d!==null;){var m=da(d);if(m!==null&&It(m),m=Lu(i,r,a,c),m===null&&qu(i,r,c,El,a),m===d)break;d=m}d!==null&&c.stopPropagation()}else qu(i,r,c,null,a)}}var El=null;function Lu(i,r,a,c){if(El=null,i=Qe(c),i=_s(i),i!==null)if(r=kn(i),r===null)i=null;else if(a=r.tag,a===13){if(i=Ws(r),i!==null)return i;i=null}else if(a===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;i=null}else r!==i&&(i=null);return El=i,null}function Np(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ru()){case Zo:return 1;case b:return 4;case W:case oe:return 16;case ne:return 536870912;default:return 16}default:return 16}}var Nr=null,Iu=null,Sl=null;function Up(){if(Sl)return Sl;var i,r=Iu,a=r.length,c,d="value"in Nr?Nr.value:Nr.textContent,m=d.length;for(i=0;i<a&&r[i]===d[i];i++);var w=a-i;for(c=1;c<=w&&r[a-c]===d[m-c];c++);return Sl=d.slice(i,1<c?1-c:void 0)}function Ml(i){var r=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&r===13&&(i=13)):i=r,i===10&&(i=13),32<=i||i===13?i:0}function wl(){return!0}function Op(){return!1}function ni(i){function r(a,c,d,m,w){this._reactName=a,this._targetInst=d,this.type=c,this.nativeEvent=m,this.target=w,this.currentTarget=null;for(var I in i)i.hasOwnProperty(I)&&(a=i[I],this[I]=a?a(m):m[I]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?wl:Op,this.isPropagationStopped=Op,this}return ce(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),r}var Ys={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Du=ni(Ys),ta=ce({},Ys,{view:0,detail:0}),aE=ni(ta),Nu,Uu,na,Tl=ce({},ta,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fu,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==na&&(na&&i.type==="mousemove"?(Nu=i.screenX-na.screenX,Uu=i.screenY-na.screenY):Uu=Nu=0,na=i),Nu)},movementY:function(i){return"movementY"in i?i.movementY:Uu}}),Fp=ni(Tl),lE=ce({},Tl,{dataTransfer:0}),cE=ni(lE),uE=ce({},ta,{relatedTarget:0}),Ou=ni(uE),hE=ce({},Ys,{animationName:0,elapsedTime:0,pseudoElement:0}),dE=ni(hE),fE=ce({},Ys,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),pE=ni(fE),mE=ce({},Ys,{data:0}),kp=ni(mE),vE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_E={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xE(i){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(i):(i=_E[i])?!!r[i]:!1}function Fu(){return xE}var yE=ce({},ta,{key:function(i){if(i.key){var r=vE[i.key]||i.key;if(r!=="Unidentified")return r}return i.type==="keypress"?(i=Ml(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?gE[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fu,charCode:function(i){return i.type==="keypress"?Ml(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?Ml(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),EE=ni(yE),SE=ce({},Tl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zp=ni(SE),ME=ce({},ta,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fu}),wE=ni(ME),TE=ce({},Ys,{propertyName:0,elapsedTime:0,pseudoElement:0}),bE=ni(TE),CE=ce({},Tl,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),AE=ni(CE),RE=[9,13,27,32],ku=h&&"CompositionEvent"in window,ia=null;h&&"documentMode"in document&&(ia=document.documentMode);var PE=h&&"TextEvent"in window&&!ia,Bp=h&&(!ku||ia&&8<ia&&11>=ia),Hp=" ",Vp=!1;function Gp(i,r){switch(i){case"keyup":return RE.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wp(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var $s=!1;function LE(i,r){switch(i){case"compositionend":return Wp(r);case"keypress":return r.which!==32?null:(Vp=!0,Hp);case"textInput":return i=r.data,i===Hp&&Vp?null:i;default:return null}}function IE(i,r){if($s)return i==="compositionend"||!ku&&Gp(i,r)?(i=Up(),Sl=Iu=Nr=null,$s=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Bp&&r.locale!=="ko"?null:r.data;default:return null}}var DE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xp(i){var r=i&&i.nodeName&&i.nodeName.toLowerCase();return r==="input"?!!DE[i.type]:r==="textarea"}function Yp(i,r,a,c){me(c),r=Pl(r,"onChange"),0<r.length&&(a=new Du("onChange","change",null,a,c),i.push({event:a,listeners:r}))}var ra=null,sa=null;function NE(i){um(i,0)}function bl(i){var r=Qs(i);if(Wt(r))return i}function UE(i,r){if(i==="change")return r}var $p=!1;if(h){var zu;if(h){var Bu="oninput"in document;if(!Bu){var qp=document.createElement("div");qp.setAttribute("oninput","return;"),Bu=typeof qp.oninput=="function"}zu=Bu}else zu=!1;$p=zu&&(!document.documentMode||9<document.documentMode)}function Zp(){ra&&(ra.detachEvent("onpropertychange",Kp),sa=ra=null)}function Kp(i){if(i.propertyName==="value"&&bl(sa)){var r=[];Yp(r,sa,i,Qe(i)),He(NE,r)}}function OE(i,r,a){i==="focusin"?(Zp(),ra=r,sa=a,ra.attachEvent("onpropertychange",Kp)):i==="focusout"&&Zp()}function FE(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return bl(sa)}function kE(i,r){if(i==="click")return bl(r)}function zE(i,r){if(i==="input"||i==="change")return bl(r)}function BE(i,r){return i===r&&(i!==0||1/i===1/r)||i!==i&&r!==r}var bi=typeof Object.is=="function"?Object.is:BE;function oa(i,r){if(bi(i,r))return!0;if(typeof i!="object"||i===null||typeof r!="object"||r===null)return!1;var a=Object.keys(i),c=Object.keys(r);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var d=a[c];if(!f.call(r,d)||!bi(i[d],r[d]))return!1}return!0}function jp(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function Qp(i,r){var a=jp(i);i=0;for(var c;a;){if(a.nodeType===3){if(c=i+a.textContent.length,i<=r&&c>=r)return{node:a,offset:r-i};i=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=jp(a)}}function Jp(i,r){return i&&r?i===r?!0:i&&i.nodeType===3?!1:r&&r.nodeType===3?Jp(i,r.parentNode):"contains"in i?i.contains(r):i.compareDocumentPosition?!!(i.compareDocumentPosition(r)&16):!1:!1}function em(){for(var i=window,r=dt();r instanceof i.HTMLIFrameElement;){try{var a=typeof r.contentWindow.location.href=="string"}catch{a=!1}if(a)i=r.contentWindow;else break;r=dt(i.document)}return r}function Hu(i){var r=i&&i.nodeName&&i.nodeName.toLowerCase();return r&&(r==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||r==="textarea"||i.contentEditable==="true")}function HE(i){var r=em(),a=i.focusedElem,c=i.selectionRange;if(r!==a&&a&&a.ownerDocument&&Jp(a.ownerDocument.documentElement,a)){if(c!==null&&Hu(a)){if(r=c.start,i=c.end,i===void 0&&(i=r),"selectionStart"in a)a.selectionStart=r,a.selectionEnd=Math.min(i,a.value.length);else if(i=(r=a.ownerDocument||document)&&r.defaultView||window,i.getSelection){i=i.getSelection();var d=a.textContent.length,m=Math.min(c.start,d);c=c.end===void 0?m:Math.min(c.end,d),!i.extend&&m>c&&(d=c,c=m,m=d),d=Qp(a,m);var w=Qp(a,c);d&&w&&(i.rangeCount!==1||i.anchorNode!==d.node||i.anchorOffset!==d.offset||i.focusNode!==w.node||i.focusOffset!==w.offset)&&(r=r.createRange(),r.setStart(d.node,d.offset),i.removeAllRanges(),m>c?(i.addRange(r),i.extend(w.node,w.offset)):(r.setEnd(w.node,w.offset),i.addRange(r)))}}for(r=[],i=a;i=i.parentNode;)i.nodeType===1&&r.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<r.length;a++)i=r[a],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var VE=h&&"documentMode"in document&&11>=document.documentMode,qs=null,Vu=null,aa=null,Gu=!1;function tm(i,r,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Gu||qs==null||qs!==dt(c)||(c=qs,"selectionStart"in c&&Hu(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),aa&&oa(aa,c)||(aa=c,c=Pl(Vu,"onSelect"),0<c.length&&(r=new Du("onSelect","select",null,r,a),i.push({event:r,listeners:c}),r.target=qs)))}function Cl(i,r){var a={};return a[i.toLowerCase()]=r.toLowerCase(),a["Webkit"+i]="webkit"+r,a["Moz"+i]="moz"+r,a}var Zs={animationend:Cl("Animation","AnimationEnd"),animationiteration:Cl("Animation","AnimationIteration"),animationstart:Cl("Animation","AnimationStart"),transitionend:Cl("Transition","TransitionEnd")},Wu={},nm={};h&&(nm=document.createElement("div").style,"AnimationEvent"in window||(delete Zs.animationend.animation,delete Zs.animationiteration.animation,delete Zs.animationstart.animation),"TransitionEvent"in window||delete Zs.transitionend.transition);function Al(i){if(Wu[i])return Wu[i];if(!Zs[i])return i;var r=Zs[i],a;for(a in r)if(r.hasOwnProperty(a)&&a in nm)return Wu[i]=r[a];return i}var im=Al("animationend"),rm=Al("animationiteration"),sm=Al("animationstart"),om=Al("transitionend"),am=new Map,lm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ur(i,r){am.set(i,r),l(r,[i])}for(var Xu=0;Xu<lm.length;Xu++){var Yu=lm[Xu],GE=Yu.toLowerCase(),WE=Yu[0].toUpperCase()+Yu.slice(1);Ur(GE,"on"+WE)}Ur(im,"onAnimationEnd"),Ur(rm,"onAnimationIteration"),Ur(sm,"onAnimationStart"),Ur("dblclick","onDoubleClick"),Ur("focusin","onFocus"),Ur("focusout","onBlur"),Ur(om,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var la="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),XE=new Set("cancel close invalid load scroll toggle".split(" ").concat(la));function cm(i,r,a){var c=i.type||"unknown-event";i.currentTarget=a,vl(c,r,void 0,i),i.currentTarget=null}function um(i,r){r=(r&4)!==0;for(var a=0;a<i.length;a++){var c=i[a],d=c.event;c=c.listeners;e:{var m=void 0;if(r)for(var w=c.length-1;0<=w;w--){var I=c[w],k=I.instance,ae=I.currentTarget;if(I=I.listener,k!==m&&d.isPropagationStopped())break e;cm(d,I,ae),m=k}else for(w=0;w<c.length;w++){if(I=c[w],k=I.instance,ae=I.currentTarget,I=I.listener,k!==m&&d.isPropagationStopped())break e;cm(d,I,ae),m=k}}}if(fs)throw i=ps,fs=!1,ps=null,i}function Vt(i,r){var a=r[eh];a===void 0&&(a=r[eh]=new Set);var c=i+"__bubble";a.has(c)||(hm(r,i,2,!1),a.add(c))}function $u(i,r,a){var c=0;r&&(c|=4),hm(a,i,c,r)}var Rl="_reactListening"+Math.random().toString(36).slice(2);function ca(i){if(!i[Rl]){i[Rl]=!0,s.forEach(function(a){a!=="selectionchange"&&(XE.has(a)||$u(a,!1,i),$u(a,!0,i))});var r=i.nodeType===9?i:i.ownerDocument;r===null||r[Rl]||(r[Rl]=!0,$u("selectionchange",!1,r))}}function hm(i,r,a,c){switch(Np(r)){case 1:var d=sE;break;case 4:d=oE;break;default:d=Pu}a=d.bind(null,r,a,i),d=void 0,!Lt||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(d=!0),c?d!==void 0?i.addEventListener(r,a,{capture:!0,passive:d}):i.addEventListener(r,a,!0):d!==void 0?i.addEventListener(r,a,{passive:d}):i.addEventListener(r,a,!1)}function qu(i,r,a,c,d){var m=c;if((r&1)===0&&(r&2)===0&&c!==null)e:for(;;){if(c===null)return;var w=c.tag;if(w===3||w===4){var I=c.stateNode.containerInfo;if(I===d||I.nodeType===8&&I.parentNode===d)break;if(w===4)for(w=c.return;w!==null;){var k=w.tag;if((k===3||k===4)&&(k=w.stateNode.containerInfo,k===d||k.nodeType===8&&k.parentNode===d))return;w=w.return}for(;I!==null;){if(w=_s(I),w===null)return;if(k=w.tag,k===5||k===6){c=m=w;continue e}I=I.parentNode}}c=c.return}He(function(){var ae=m,ye=Qe(a),Ee=[];e:{var xe=am.get(i);if(xe!==void 0){var ke=Du,Ve=i;switch(i){case"keypress":if(Ml(a)===0)break e;case"keydown":case"keyup":ke=EE;break;case"focusin":Ve="focus",ke=Ou;break;case"focusout":Ve="blur",ke=Ou;break;case"beforeblur":case"afterblur":ke=Ou;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ke=Fp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ke=cE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ke=wE;break;case im:case rm:case sm:ke=dE;break;case om:ke=bE;break;case"scroll":ke=aE;break;case"wheel":ke=AE;break;case"copy":case"cut":case"paste":ke=pE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ke=zp}var Xe=(r&4)!==0,on=!Xe&&i==="scroll",J=Xe?xe!==null?xe+"Capture":null:xe;Xe=[];for(var H=ae,ie;H!==null;){ie=H;var Me=ie.stateNode;if(ie.tag===5&&Me!==null&&(ie=Me,J!==null&&(Me=kt(H,J),Me!=null&&Xe.push(ua(H,Me,ie)))),on)break;H=H.return}0<Xe.length&&(xe=new ke(xe,Ve,null,a,ye),Ee.push({event:xe,listeners:Xe}))}}if((r&7)===0){e:{if(xe=i==="mouseover"||i==="pointerover",ke=i==="mouseout"||i==="pointerout",xe&&a!==Re&&(Ve=a.relatedTarget||a.fromElement)&&(_s(Ve)||Ve[or]))break e;if((ke||xe)&&(xe=ye.window===ye?ye:(xe=ye.ownerDocument)?xe.defaultView||xe.parentWindow:window,ke?(Ve=a.relatedTarget||a.toElement,ke=ae,Ve=Ve?_s(Ve):null,Ve!==null&&(on=kn(Ve),Ve!==on||Ve.tag!==5&&Ve.tag!==6)&&(Ve=null)):(ke=null,Ve=ae),ke!==Ve)){if(Xe=Fp,Me="onMouseLeave",J="onMouseEnter",H="mouse",(i==="pointerout"||i==="pointerover")&&(Xe=zp,Me="onPointerLeave",J="onPointerEnter",H="pointer"),on=ke==null?xe:Qs(ke),ie=Ve==null?xe:Qs(Ve),xe=new Xe(Me,H+"leave",ke,a,ye),xe.target=on,xe.relatedTarget=ie,Me=null,_s(ye)===ae&&(Xe=new Xe(J,H+"enter",Ve,a,ye),Xe.target=ie,Xe.relatedTarget=on,Me=Xe),on=Me,ke&&Ve)t:{for(Xe=ke,J=Ve,H=0,ie=Xe;ie;ie=Ks(ie))H++;for(ie=0,Me=J;Me;Me=Ks(Me))ie++;for(;0<H-ie;)Xe=Ks(Xe),H--;for(;0<ie-H;)J=Ks(J),ie--;for(;H--;){if(Xe===J||J!==null&&Xe===J.alternate)break t;Xe=Ks(Xe),J=Ks(J)}Xe=null}else Xe=null;ke!==null&&dm(Ee,xe,ke,Xe,!1),Ve!==null&&on!==null&&dm(Ee,on,Ve,Xe,!0)}}e:{if(xe=ae?Qs(ae):window,ke=xe.nodeName&&xe.nodeName.toLowerCase(),ke==="select"||ke==="input"&&xe.type==="file")var Ze=UE;else if(Xp(xe))if($p)Ze=zE;else{Ze=FE;var tt=OE}else(ke=xe.nodeName)&&ke.toLowerCase()==="input"&&(xe.type==="checkbox"||xe.type==="radio")&&(Ze=kE);if(Ze&&(Ze=Ze(i,ae))){Yp(Ee,Ze,a,ye);break e}tt&&tt(i,xe,ae),i==="focusout"&&(tt=xe._wrapperState)&&tt.controlled&&xe.type==="number"&&nn(xe,"number",xe.value)}switch(tt=ae?Qs(ae):window,i){case"focusin":(Xp(tt)||tt.contentEditable==="true")&&(qs=tt,Vu=ae,aa=null);break;case"focusout":aa=Vu=qs=null;break;case"mousedown":Gu=!0;break;case"contextmenu":case"mouseup":case"dragend":Gu=!1,tm(Ee,a,ye);break;case"selectionchange":if(VE)break;case"keydown":case"keyup":tm(Ee,a,ye)}var nt;if(ku)e:{switch(i){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else $s?Gp(i,a)&&(at="onCompositionEnd"):i==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&(Bp&&a.locale!=="ko"&&($s||at!=="onCompositionStart"?at==="onCompositionEnd"&&$s&&(nt=Up()):(Nr=ye,Iu="value"in Nr?Nr.value:Nr.textContent,$s=!0)),tt=Pl(ae,at),0<tt.length&&(at=new kp(at,i,null,a,ye),Ee.push({event:at,listeners:tt}),nt?at.data=nt:(nt=Wp(a),nt!==null&&(at.data=nt)))),(nt=PE?LE(i,a):IE(i,a))&&(ae=Pl(ae,"onBeforeInput"),0<ae.length&&(ye=new kp("onBeforeInput","beforeinput",null,a,ye),Ee.push({event:ye,listeners:ae}),ye.data=nt))}um(Ee,r)})}function ua(i,r,a){return{instance:i,listener:r,currentTarget:a}}function Pl(i,r){for(var a=r+"Capture",c=[];i!==null;){var d=i,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=kt(i,a),m!=null&&c.unshift(ua(i,m,d)),m=kt(i,r),m!=null&&c.push(ua(i,m,d))),i=i.return}return c}function Ks(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function dm(i,r,a,c,d){for(var m=r._reactName,w=[];a!==null&&a!==c;){var I=a,k=I.alternate,ae=I.stateNode;if(k!==null&&k===c)break;I.tag===5&&ae!==null&&(I=ae,d?(k=kt(a,m),k!=null&&w.unshift(ua(a,k,I))):d||(k=kt(a,m),k!=null&&w.push(ua(a,k,I)))),a=a.return}w.length!==0&&i.push({event:r,listeners:w})}var YE=/\r\n?/g,$E=/\u0000|\uFFFD/g;function fm(i){return(typeof i=="string"?i:""+i).replace(YE,`
`).replace($E,"")}function Ll(i,r,a){if(r=fm(r),fm(i)!==r&&a)throw Error(t(425))}function Il(){}var Zu=null,Ku=null;function ju(i,r){return i==="textarea"||i==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var Qu=typeof setTimeout=="function"?setTimeout:void 0,qE=typeof clearTimeout=="function"?clearTimeout:void 0,pm=typeof Promise=="function"?Promise:void 0,ZE=typeof queueMicrotask=="function"?queueMicrotask:typeof pm<"u"?function(i){return pm.resolve(null).then(i).catch(KE)}:Qu;function KE(i){setTimeout(function(){throw i})}function Ju(i,r){var a=r,c=0;do{var d=a.nextSibling;if(i.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(c===0){i.removeChild(d),ea(r);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=d}while(a);ea(r)}function Or(i){for(;i!=null;i=i.nextSibling){var r=i.nodeType;if(r===1||r===3)break;if(r===8){if(r=i.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return i}function mm(i){i=i.previousSibling;for(var r=0;i;){if(i.nodeType===8){var a=i.data;if(a==="$"||a==="$!"||a==="$?"){if(r===0)return i;r--}else a==="/$"&&r++}i=i.previousSibling}return null}var js=Math.random().toString(36).slice(2),Gi="__reactFiber$"+js,ha="__reactProps$"+js,or="__reactContainer$"+js,eh="__reactEvents$"+js,jE="__reactListeners$"+js,QE="__reactHandles$"+js;function _s(i){var r=i[Gi];if(r)return r;for(var a=i.parentNode;a;){if(r=a[or]||a[Gi]){if(a=r.alternate,r.child!==null||a!==null&&a.child!==null)for(i=mm(i);i!==null;){if(a=i[Gi])return a;i=mm(i)}return r}i=a,a=i.parentNode}return null}function da(i){return i=i[Gi]||i[or],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function Qs(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function Dl(i){return i[ha]||null}var th=[],Js=-1;function Fr(i){return{current:i}}function Gt(i){0>Js||(i.current=th[Js],th[Js]=null,Js--)}function Bt(i,r){Js++,th[Js]=i.current,i.current=r}var kr={},Ln=Fr(kr),$n=Fr(!1),xs=kr;function eo(i,r){var a=i.type.contextTypes;if(!a)return kr;var c=i.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===r)return c.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in a)d[m]=r[m];return c&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=r,i.__reactInternalMemoizedMaskedChildContext=d),d}function qn(i){return i=i.childContextTypes,i!=null}function Nl(){Gt($n),Gt(Ln)}function vm(i,r,a){if(Ln.current!==kr)throw Error(t(168));Bt(Ln,r),Bt($n,a)}function gm(i,r,a){var c=i.stateNode;if(r=r.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var d in c)if(!(d in r))throw Error(t(108,ge(i)||"Unknown",d));return ce({},a,c)}function Ul(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||kr,xs=Ln.current,Bt(Ln,i),Bt($n,$n.current),!0}function _m(i,r,a){var c=i.stateNode;if(!c)throw Error(t(169));a?(i=gm(i,r,xs),c.__reactInternalMemoizedMergedChildContext=i,Gt($n),Gt(Ln),Bt(Ln,i)):Gt($n),Bt($n,a)}var ar=null,Ol=!1,nh=!1;function xm(i){ar===null?ar=[i]:ar.push(i)}function JE(i){Ol=!0,xm(i)}function zr(){if(!nh&&ar!==null){nh=!0;var i=0,r=mt;try{var a=ar;for(mt=1;i<a.length;i++){var c=a[i];do c=c(!0);while(c!==null)}ar=null,Ol=!1}catch(d){throw ar!==null&&(ar=ar.slice(i+1)),vs(Zo,zr),d}finally{mt=r,nh=!1}}return null}var to=[],no=0,Fl=null,kl=0,ui=[],hi=0,ys=null,lr=1,cr="";function Es(i,r){to[no++]=kl,to[no++]=Fl,Fl=i,kl=r}function ym(i,r,a){ui[hi++]=lr,ui[hi++]=cr,ui[hi++]=ys,ys=i;var c=lr;i=cr;var d=32-we(c)-1;c&=~(1<<d),a+=1;var m=32-we(r)+d;if(30<m){var w=d-d%5;m=(c&(1<<w)-1).toString(32),c>>=w,d-=w,lr=1<<32-we(r)+d|a<<d|c,cr=m+i}else lr=1<<m|a<<d|c,cr=i}function ih(i){i.return!==null&&(Es(i,1),ym(i,1,0))}function rh(i){for(;i===Fl;)Fl=to[--no],to[no]=null,kl=to[--no],to[no]=null;for(;i===ys;)ys=ui[--hi],ui[hi]=null,cr=ui[--hi],ui[hi]=null,lr=ui[--hi],ui[hi]=null}var ii=null,ri=null,qt=!1,Ci=null;function Em(i,r){var a=mi(5,null,null,0);a.elementType="DELETED",a.stateNode=r,a.return=i,r=i.deletions,r===null?(i.deletions=[a],i.flags|=16):r.push(a)}function Sm(i,r){switch(i.tag){case 5:var a=i.type;return r=r.nodeType!==1||a.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(i.stateNode=r,ii=i,ri=Or(r.firstChild),!0):!1;case 6:return r=i.pendingProps===""||r.nodeType!==3?null:r,r!==null?(i.stateNode=r,ii=i,ri=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(a=ys!==null?{id:lr,overflow:cr}:null,i.memoizedState={dehydrated:r,treeContext:a,retryLane:1073741824},a=mi(18,null,null,0),a.stateNode=r,a.return=i,i.child=a,ii=i,ri=null,!0):!1;default:return!1}}function sh(i){return(i.mode&1)!==0&&(i.flags&128)===0}function oh(i){if(qt){var r=ri;if(r){var a=r;if(!Sm(i,r)){if(sh(i))throw Error(t(418));r=Or(a.nextSibling);var c=ii;r&&Sm(i,r)?Em(c,a):(i.flags=i.flags&-4097|2,qt=!1,ii=i)}}else{if(sh(i))throw Error(t(418));i.flags=i.flags&-4097|2,qt=!1,ii=i}}}function Mm(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;ii=i}function zl(i){if(i!==ii)return!1;if(!qt)return Mm(i),qt=!0,!1;var r;if((r=i.tag!==3)&&!(r=i.tag!==5)&&(r=i.type,r=r!=="head"&&r!=="body"&&!ju(i.type,i.memoizedProps)),r&&(r=ri)){if(sh(i))throw wm(),Error(t(418));for(;r;)Em(i,r),r=Or(r.nextSibling)}if(Mm(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,r=0;i;){if(i.nodeType===8){var a=i.data;if(a==="/$"){if(r===0){ri=Or(i.nextSibling);break e}r--}else a!=="$"&&a!=="$!"&&a!=="$?"||r++}i=i.nextSibling}ri=null}}else ri=ii?Or(i.stateNode.nextSibling):null;return!0}function wm(){for(var i=ri;i;)i=Or(i.nextSibling)}function io(){ri=ii=null,qt=!1}function ah(i){Ci===null?Ci=[i]:Ci.push(i)}var eS=A.ReactCurrentBatchConfig;function fa(i,r,a){if(i=a.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,i));var d=c,m=""+i;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===m?r.ref:(r=function(w){var I=d.refs;w===null?delete I[m]:I[m]=w},r._stringRef=m,r)}if(typeof i!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,i))}return i}function Bl(i,r){throw i=Object.prototype.toString.call(r),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":i))}function Tm(i){var r=i._init;return r(i._payload)}function bm(i){function r(J,H){if(i){var ie=J.deletions;ie===null?(J.deletions=[H],J.flags|=16):ie.push(H)}}function a(J,H){if(!i)return null;for(;H!==null;)r(J,H),H=H.sibling;return null}function c(J,H){for(J=new Map;H!==null;)H.key!==null?J.set(H.key,H):J.set(H.index,H),H=H.sibling;return J}function d(J,H){return J=$r(J,H),J.index=0,J.sibling=null,J}function m(J,H,ie){return J.index=ie,i?(ie=J.alternate,ie!==null?(ie=ie.index,ie<H?(J.flags|=2,H):ie):(J.flags|=2,H)):(J.flags|=1048576,H)}function w(J){return i&&J.alternate===null&&(J.flags|=2),J}function I(J,H,ie,Me){return H===null||H.tag!==6?(H=Qh(ie,J.mode,Me),H.return=J,H):(H=d(H,ie),H.return=J,H)}function k(J,H,ie,Me){var Ze=ie.type;return Ze===O?ye(J,H,ie.props.children,Me,ie.key):H!==null&&(H.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ue&&Tm(Ze)===H.type)?(Me=d(H,ie.props),Me.ref=fa(J,H,ie),Me.return=J,Me):(Me=uc(ie.type,ie.key,ie.props,null,J.mode,Me),Me.ref=fa(J,H,ie),Me.return=J,Me)}function ae(J,H,ie,Me){return H===null||H.tag!==4||H.stateNode.containerInfo!==ie.containerInfo||H.stateNode.implementation!==ie.implementation?(H=Jh(ie,J.mode,Me),H.return=J,H):(H=d(H,ie.children||[]),H.return=J,H)}function ye(J,H,ie,Me,Ze){return H===null||H.tag!==7?(H=Rs(ie,J.mode,Me,Ze),H.return=J,H):(H=d(H,ie),H.return=J,H)}function Ee(J,H,ie){if(typeof H=="string"&&H!==""||typeof H=="number")return H=Qh(""+H,J.mode,ie),H.return=J,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case D:return ie=uc(H.type,H.key,H.props,null,J.mode,ie),ie.ref=fa(J,null,H),ie.return=J,ie;case P:return H=Jh(H,J.mode,ie),H.return=J,H;case ue:var Me=H._init;return Ee(J,Me(H._payload),ie)}if(jt(H)||le(H))return H=Rs(H,J.mode,ie,null),H.return=J,H;Bl(J,H)}return null}function xe(J,H,ie,Me){var Ze=H!==null?H.key:null;if(typeof ie=="string"&&ie!==""||typeof ie=="number")return Ze!==null?null:I(J,H,""+ie,Me);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case D:return ie.key===Ze?k(J,H,ie,Me):null;case P:return ie.key===Ze?ae(J,H,ie,Me):null;case ue:return Ze=ie._init,xe(J,H,Ze(ie._payload),Me)}if(jt(ie)||le(ie))return Ze!==null?null:ye(J,H,ie,Me,null);Bl(J,ie)}return null}function ke(J,H,ie,Me,Ze){if(typeof Me=="string"&&Me!==""||typeof Me=="number")return J=J.get(ie)||null,I(H,J,""+Me,Ze);if(typeof Me=="object"&&Me!==null){switch(Me.$$typeof){case D:return J=J.get(Me.key===null?ie:Me.key)||null,k(H,J,Me,Ze);case P:return J=J.get(Me.key===null?ie:Me.key)||null,ae(H,J,Me,Ze);case ue:var tt=Me._init;return ke(J,H,ie,tt(Me._payload),Ze)}if(jt(Me)||le(Me))return J=J.get(ie)||null,ye(H,J,Me,Ze,null);Bl(H,Me)}return null}function Ve(J,H,ie,Me){for(var Ze=null,tt=null,nt=H,at=H=0,_n=null;nt!==null&&at<ie.length;at++){nt.index>at?(_n=nt,nt=null):_n=nt.sibling;var At=xe(J,nt,ie[at],Me);if(At===null){nt===null&&(nt=_n);break}i&&nt&&At.alternate===null&&r(J,nt),H=m(At,H,at),tt===null?Ze=At:tt.sibling=At,tt=At,nt=_n}if(at===ie.length)return a(J,nt),qt&&Es(J,at),Ze;if(nt===null){for(;at<ie.length;at++)nt=Ee(J,ie[at],Me),nt!==null&&(H=m(nt,H,at),tt===null?Ze=nt:tt.sibling=nt,tt=nt);return qt&&Es(J,at),Ze}for(nt=c(J,nt);at<ie.length;at++)_n=ke(nt,J,at,ie[at],Me),_n!==null&&(i&&_n.alternate!==null&&nt.delete(_n.key===null?at:_n.key),H=m(_n,H,at),tt===null?Ze=_n:tt.sibling=_n,tt=_n);return i&&nt.forEach(function(qr){return r(J,qr)}),qt&&Es(J,at),Ze}function Xe(J,H,ie,Me){var Ze=le(ie);if(typeof Ze!="function")throw Error(t(150));if(ie=Ze.call(ie),ie==null)throw Error(t(151));for(var tt=Ze=null,nt=H,at=H=0,_n=null,At=ie.next();nt!==null&&!At.done;at++,At=ie.next()){nt.index>at?(_n=nt,nt=null):_n=nt.sibling;var qr=xe(J,nt,At.value,Me);if(qr===null){nt===null&&(nt=_n);break}i&&nt&&qr.alternate===null&&r(J,nt),H=m(qr,H,at),tt===null?Ze=qr:tt.sibling=qr,tt=qr,nt=_n}if(At.done)return a(J,nt),qt&&Es(J,at),Ze;if(nt===null){for(;!At.done;at++,At=ie.next())At=Ee(J,At.value,Me),At!==null&&(H=m(At,H,at),tt===null?Ze=At:tt.sibling=At,tt=At);return qt&&Es(J,at),Ze}for(nt=c(J,nt);!At.done;at++,At=ie.next())At=ke(nt,J,at,At.value,Me),At!==null&&(i&&At.alternate!==null&&nt.delete(At.key===null?at:At.key),H=m(At,H,at),tt===null?Ze=At:tt.sibling=At,tt=At);return i&&nt.forEach(function(DS){return r(J,DS)}),qt&&Es(J,at),Ze}function on(J,H,ie,Me){if(typeof ie=="object"&&ie!==null&&ie.type===O&&ie.key===null&&(ie=ie.props.children),typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case D:e:{for(var Ze=ie.key,tt=H;tt!==null;){if(tt.key===Ze){if(Ze=ie.type,Ze===O){if(tt.tag===7){a(J,tt.sibling),H=d(tt,ie.props.children),H.return=J,J=H;break e}}else if(tt.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ue&&Tm(Ze)===tt.type){a(J,tt.sibling),H=d(tt,ie.props),H.ref=fa(J,tt,ie),H.return=J,J=H;break e}a(J,tt);break}else r(J,tt);tt=tt.sibling}ie.type===O?(H=Rs(ie.props.children,J.mode,Me,ie.key),H.return=J,J=H):(Me=uc(ie.type,ie.key,ie.props,null,J.mode,Me),Me.ref=fa(J,H,ie),Me.return=J,J=Me)}return w(J);case P:e:{for(tt=ie.key;H!==null;){if(H.key===tt)if(H.tag===4&&H.stateNode.containerInfo===ie.containerInfo&&H.stateNode.implementation===ie.implementation){a(J,H.sibling),H=d(H,ie.children||[]),H.return=J,J=H;break e}else{a(J,H);break}else r(J,H);H=H.sibling}H=Jh(ie,J.mode,Me),H.return=J,J=H}return w(J);case ue:return tt=ie._init,on(J,H,tt(ie._payload),Me)}if(jt(ie))return Ve(J,H,ie,Me);if(le(ie))return Xe(J,H,ie,Me);Bl(J,ie)}return typeof ie=="string"&&ie!==""||typeof ie=="number"?(ie=""+ie,H!==null&&H.tag===6?(a(J,H.sibling),H=d(H,ie),H.return=J,J=H):(a(J,H),H=Qh(ie,J.mode,Me),H.return=J,J=H),w(J)):a(J,H)}return on}var ro=bm(!0),Cm=bm(!1),Hl=Fr(null),Vl=null,so=null,lh=null;function ch(){lh=so=Vl=null}function uh(i){var r=Hl.current;Gt(Hl),i._currentValue=r}function hh(i,r,a){for(;i!==null;){var c=i.alternate;if((i.childLanes&r)!==r?(i.childLanes|=r,c!==null&&(c.childLanes|=r)):c!==null&&(c.childLanes&r)!==r&&(c.childLanes|=r),i===a)break;i=i.return}}function oo(i,r){Vl=i,lh=so=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&r)!==0&&(Zn=!0),i.firstContext=null)}function di(i){var r=i._currentValue;if(lh!==i)if(i={context:i,memoizedValue:r,next:null},so===null){if(Vl===null)throw Error(t(308));so=i,Vl.dependencies={lanes:0,firstContext:i}}else so=so.next=i;return r}var Ss=null;function dh(i){Ss===null?Ss=[i]:Ss.push(i)}function Am(i,r,a,c){var d=r.interleaved;return d===null?(a.next=a,dh(r)):(a.next=d.next,d.next=a),r.interleaved=a,ur(i,c)}function ur(i,r){i.lanes|=r;var a=i.alternate;for(a!==null&&(a.lanes|=r),a=i,i=i.return;i!==null;)i.childLanes|=r,a=i.alternate,a!==null&&(a.childLanes|=r),a=i,i=i.return;return a.tag===3?a.stateNode:null}var Br=!1;function fh(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Rm(i,r){i=i.updateQueue,r.updateQueue===i&&(r.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function hr(i,r){return{eventTime:i,lane:r,tag:0,payload:null,callback:null,next:null}}function Hr(i,r,a){var c=i.updateQueue;if(c===null)return null;if(c=c.shared,(Tt&2)!==0){var d=c.pending;return d===null?r.next=r:(r.next=d.next,d.next=r),c.pending=r,ur(i,a)}return d=c.interleaved,d===null?(r.next=r,dh(c)):(r.next=d.next,d.next=r),c.interleaved=r,ur(i,a)}function Gl(i,r,a){if(r=r.updateQueue,r!==null&&(r=r.shared,(a&4194240)!==0)){var c=r.lanes;c&=i.pendingLanes,a|=c,r.lanes=a,Yn(i,a)}}function Pm(i,r){var a=i.updateQueue,c=i.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var d=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var w={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?d=m=w:m=m.next=w,a=a.next}while(a!==null);m===null?d=m=r:m=m.next=r}else d=m=r;a={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:c.shared,effects:c.effects},i.updateQueue=a;return}i=a.lastBaseUpdate,i===null?a.firstBaseUpdate=r:i.next=r,a.lastBaseUpdate=r}function Wl(i,r,a,c){var d=i.updateQueue;Br=!1;var m=d.firstBaseUpdate,w=d.lastBaseUpdate,I=d.shared.pending;if(I!==null){d.shared.pending=null;var k=I,ae=k.next;k.next=null,w===null?m=ae:w.next=ae,w=k;var ye=i.alternate;ye!==null&&(ye=ye.updateQueue,I=ye.lastBaseUpdate,I!==w&&(I===null?ye.firstBaseUpdate=ae:I.next=ae,ye.lastBaseUpdate=k))}if(m!==null){var Ee=d.baseState;w=0,ye=ae=k=null,I=m;do{var xe=I.lane,ke=I.eventTime;if((c&xe)===xe){ye!==null&&(ye=ye.next={eventTime:ke,lane:0,tag:I.tag,payload:I.payload,callback:I.callback,next:null});e:{var Ve=i,Xe=I;switch(xe=r,ke=a,Xe.tag){case 1:if(Ve=Xe.payload,typeof Ve=="function"){Ee=Ve.call(ke,Ee,xe);break e}Ee=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=Xe.payload,xe=typeof Ve=="function"?Ve.call(ke,Ee,xe):Ve,xe==null)break e;Ee=ce({},Ee,xe);break e;case 2:Br=!0}}I.callback!==null&&I.lane!==0&&(i.flags|=64,xe=d.effects,xe===null?d.effects=[I]:xe.push(I))}else ke={eventTime:ke,lane:xe,tag:I.tag,payload:I.payload,callback:I.callback,next:null},ye===null?(ae=ye=ke,k=Ee):ye=ye.next=ke,w|=xe;if(I=I.next,I===null){if(I=d.shared.pending,I===null)break;xe=I,I=xe.next,xe.next=null,d.lastBaseUpdate=xe,d.shared.pending=null}}while(!0);if(ye===null&&(k=Ee),d.baseState=k,d.firstBaseUpdate=ae,d.lastBaseUpdate=ye,r=d.shared.interleaved,r!==null){d=r;do w|=d.lane,d=d.next;while(d!==r)}else m===null&&(d.shared.lanes=0);Ts|=w,i.lanes=w,i.memoizedState=Ee}}function Lm(i,r,a){if(i=r.effects,r.effects=null,i!==null)for(r=0;r<i.length;r++){var c=i[r],d=c.callback;if(d!==null){if(c.callback=null,c=a,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var pa={},Wi=Fr(pa),ma=Fr(pa),va=Fr(pa);function Ms(i){if(i===pa)throw Error(t(174));return i}function ph(i,r){switch(Bt(va,r),Bt(ma,i),Bt(Wi,pa),i=r.nodeType,i){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:S(null,"");break;default:i=i===8?r.parentNode:r,r=i.namespaceURI||null,i=i.tagName,r=S(r,i)}Gt(Wi),Bt(Wi,r)}function ao(){Gt(Wi),Gt(ma),Gt(va)}function Im(i){Ms(va.current);var r=Ms(Wi.current),a=S(r,i.type);r!==a&&(Bt(ma,i),Bt(Wi,a))}function mh(i){ma.current===i&&(Gt(Wi),Gt(ma))}var Jt=Fr(0);function Xl(i){for(var r=i;r!==null;){if(r.tag===13){var a=r.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break;for(;r.sibling===null;){if(r.return===null||r.return===i)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var vh=[];function gh(){for(var i=0;i<vh.length;i++)vh[i]._workInProgressVersionPrimary=null;vh.length=0}var Yl=A.ReactCurrentDispatcher,_h=A.ReactCurrentBatchConfig,ws=0,en=null,hn=null,vn=null,$l=!1,ga=!1,_a=0,tS=0;function In(){throw Error(t(321))}function xh(i,r){if(r===null)return!1;for(var a=0;a<r.length&&a<i.length;a++)if(!bi(i[a],r[a]))return!1;return!0}function yh(i,r,a,c,d,m){if(ws=m,en=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,Yl.current=i===null||i.memoizedState===null?sS:oS,i=a(c,d),ga){m=0;do{if(ga=!1,_a=0,25<=m)throw Error(t(301));m+=1,vn=hn=null,r.updateQueue=null,Yl.current=aS,i=a(c,d)}while(ga)}if(Yl.current=Kl,r=hn!==null&&hn.next!==null,ws=0,vn=hn=en=null,$l=!1,r)throw Error(t(300));return i}function Eh(){var i=_a!==0;return _a=0,i}function Xi(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?en.memoizedState=vn=i:vn=vn.next=i,vn}function fi(){if(hn===null){var i=en.alternate;i=i!==null?i.memoizedState:null}else i=hn.next;var r=vn===null?en.memoizedState:vn.next;if(r!==null)vn=r,hn=i;else{if(i===null)throw Error(t(310));hn=i,i={memoizedState:hn.memoizedState,baseState:hn.baseState,baseQueue:hn.baseQueue,queue:hn.queue,next:null},vn===null?en.memoizedState=vn=i:vn=vn.next=i}return vn}function xa(i,r){return typeof r=="function"?r(i):r}function Sh(i){var r=fi(),a=r.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var c=hn,d=c.baseQueue,m=a.pending;if(m!==null){if(d!==null){var w=d.next;d.next=m.next,m.next=w}c.baseQueue=d=m,a.pending=null}if(d!==null){m=d.next,c=c.baseState;var I=w=null,k=null,ae=m;do{var ye=ae.lane;if((ws&ye)===ye)k!==null&&(k=k.next={lane:0,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null}),c=ae.hasEagerState?ae.eagerState:i(c,ae.action);else{var Ee={lane:ye,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null};k===null?(I=k=Ee,w=c):k=k.next=Ee,en.lanes|=ye,Ts|=ye}ae=ae.next}while(ae!==null&&ae!==m);k===null?w=c:k.next=I,bi(c,r.memoizedState)||(Zn=!0),r.memoizedState=c,r.baseState=w,r.baseQueue=k,a.lastRenderedState=c}if(i=a.interleaved,i!==null){d=i;do m=d.lane,en.lanes|=m,Ts|=m,d=d.next;while(d!==i)}else d===null&&(a.lanes=0);return[r.memoizedState,a.dispatch]}function Mh(i){var r=fi(),a=r.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var c=a.dispatch,d=a.pending,m=r.memoizedState;if(d!==null){a.pending=null;var w=d=d.next;do m=i(m,w.action),w=w.next;while(w!==d);bi(m,r.memoizedState)||(Zn=!0),r.memoizedState=m,r.baseQueue===null&&(r.baseState=m),a.lastRenderedState=m}return[m,c]}function Dm(){}function Nm(i,r){var a=en,c=fi(),d=r(),m=!bi(c.memoizedState,d);if(m&&(c.memoizedState=d,Zn=!0),c=c.queue,wh(Fm.bind(null,a,c,i),[i]),c.getSnapshot!==r||m||vn!==null&&vn.memoizedState.tag&1){if(a.flags|=2048,ya(9,Om.bind(null,a,c,d,r),void 0,null),gn===null)throw Error(t(349));(ws&30)!==0||Um(a,r,d)}return d}function Um(i,r,a){i.flags|=16384,i={getSnapshot:r,value:a},r=en.updateQueue,r===null?(r={lastEffect:null,stores:null},en.updateQueue=r,r.stores=[i]):(a=r.stores,a===null?r.stores=[i]:a.push(i))}function Om(i,r,a,c){r.value=a,r.getSnapshot=c,km(r)&&zm(i)}function Fm(i,r,a){return a(function(){km(r)&&zm(i)})}function km(i){var r=i.getSnapshot;i=i.value;try{var a=r();return!bi(i,a)}catch{return!0}}function zm(i){var r=ur(i,1);r!==null&&Li(r,i,1,-1)}function Bm(i){var r=Xi();return typeof i=="function"&&(i=i()),r.memoizedState=r.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:i},r.queue=i,i=i.dispatch=rS.bind(null,en,i),[r.memoizedState,i]}function ya(i,r,a,c){return i={tag:i,create:r,destroy:a,deps:c,next:null},r=en.updateQueue,r===null?(r={lastEffect:null,stores:null},en.updateQueue=r,r.lastEffect=i.next=i):(a=r.lastEffect,a===null?r.lastEffect=i.next=i:(c=a.next,a.next=i,i.next=c,r.lastEffect=i)),i}function Hm(){return fi().memoizedState}function ql(i,r,a,c){var d=Xi();en.flags|=i,d.memoizedState=ya(1|r,a,void 0,c===void 0?null:c)}function Zl(i,r,a,c){var d=fi();c=c===void 0?null:c;var m=void 0;if(hn!==null){var w=hn.memoizedState;if(m=w.destroy,c!==null&&xh(c,w.deps)){d.memoizedState=ya(r,a,m,c);return}}en.flags|=i,d.memoizedState=ya(1|r,a,m,c)}function Vm(i,r){return ql(8390656,8,i,r)}function wh(i,r){return Zl(2048,8,i,r)}function Gm(i,r){return Zl(4,2,i,r)}function Wm(i,r){return Zl(4,4,i,r)}function Xm(i,r){if(typeof r=="function")return i=i(),r(i),function(){r(null)};if(r!=null)return i=i(),r.current=i,function(){r.current=null}}function Ym(i,r,a){return a=a!=null?a.concat([i]):null,Zl(4,4,Xm.bind(null,r,i),a)}function Th(){}function $m(i,r){var a=fi();r=r===void 0?null:r;var c=a.memoizedState;return c!==null&&r!==null&&xh(r,c[1])?c[0]:(a.memoizedState=[i,r],i)}function qm(i,r){var a=fi();r=r===void 0?null:r;var c=a.memoizedState;return c!==null&&r!==null&&xh(r,c[1])?c[0]:(i=i(),a.memoizedState=[i,r],i)}function Zm(i,r,a){return(ws&21)===0?(i.baseState&&(i.baseState=!1,Zn=!0),i.memoizedState=a):(bi(a,r)||(a=Fe(),en.lanes|=a,Ts|=a,i.baseState=!0),r)}function nS(i,r){var a=mt;mt=a!==0&&4>a?a:4,i(!0);var c=_h.transition;_h.transition={};try{i(!1),r()}finally{mt=a,_h.transition=c}}function Km(){return fi().memoizedState}function iS(i,r,a){var c=Xr(i);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},jm(i))Qm(r,a);else if(a=Am(i,r,a,c),a!==null){var d=Bn();Li(a,i,c,d),Jm(a,r,c)}}function rS(i,r,a){var c=Xr(i),d={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(jm(i))Qm(r,d);else{var m=i.alternate;if(i.lanes===0&&(m===null||m.lanes===0)&&(m=r.lastRenderedReducer,m!==null))try{var w=r.lastRenderedState,I=m(w,a);if(d.hasEagerState=!0,d.eagerState=I,bi(I,w)){var k=r.interleaved;k===null?(d.next=d,dh(r)):(d.next=k.next,k.next=d),r.interleaved=d;return}}catch{}finally{}a=Am(i,r,d,c),a!==null&&(d=Bn(),Li(a,i,c,d),Jm(a,r,c))}}function jm(i){var r=i.alternate;return i===en||r!==null&&r===en}function Qm(i,r){ga=$l=!0;var a=i.pending;a===null?r.next=r:(r.next=a.next,a.next=r),i.pending=r}function Jm(i,r,a){if((a&4194240)!==0){var c=r.lanes;c&=i.pendingLanes,a|=c,r.lanes=a,Yn(i,a)}}var Kl={readContext:di,useCallback:In,useContext:In,useEffect:In,useImperativeHandle:In,useInsertionEffect:In,useLayoutEffect:In,useMemo:In,useReducer:In,useRef:In,useState:In,useDebugValue:In,useDeferredValue:In,useTransition:In,useMutableSource:In,useSyncExternalStore:In,useId:In,unstable_isNewReconciler:!1},sS={readContext:di,useCallback:function(i,r){return Xi().memoizedState=[i,r===void 0?null:r],i},useContext:di,useEffect:Vm,useImperativeHandle:function(i,r,a){return a=a!=null?a.concat([i]):null,ql(4194308,4,Xm.bind(null,r,i),a)},useLayoutEffect:function(i,r){return ql(4194308,4,i,r)},useInsertionEffect:function(i,r){return ql(4,2,i,r)},useMemo:function(i,r){var a=Xi();return r=r===void 0?null:r,i=i(),a.memoizedState=[i,r],i},useReducer:function(i,r,a){var c=Xi();return r=a!==void 0?a(r):r,c.memoizedState=c.baseState=r,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:r},c.queue=i,i=i.dispatch=iS.bind(null,en,i),[c.memoizedState,i]},useRef:function(i){var r=Xi();return i={current:i},r.memoizedState=i},useState:Bm,useDebugValue:Th,useDeferredValue:function(i){return Xi().memoizedState=i},useTransition:function(){var i=Bm(!1),r=i[0];return i=nS.bind(null,i[1]),Xi().memoizedState=i,[r,i]},useMutableSource:function(){},useSyncExternalStore:function(i,r,a){var c=en,d=Xi();if(qt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=r(),gn===null)throw Error(t(349));(ws&30)!==0||Um(c,r,a)}d.memoizedState=a;var m={value:a,getSnapshot:r};return d.queue=m,Vm(Fm.bind(null,c,m,i),[i]),c.flags|=2048,ya(9,Om.bind(null,c,m,a,r),void 0,null),a},useId:function(){var i=Xi(),r=gn.identifierPrefix;if(qt){var a=cr,c=lr;a=(c&~(1<<32-we(c)-1)).toString(32)+a,r=":"+r+"R"+a,a=_a++,0<a&&(r+="H"+a.toString(32)),r+=":"}else a=tS++,r=":"+r+"r"+a.toString(32)+":";return i.memoizedState=r},unstable_isNewReconciler:!1},oS={readContext:di,useCallback:$m,useContext:di,useEffect:wh,useImperativeHandle:Ym,useInsertionEffect:Gm,useLayoutEffect:Wm,useMemo:qm,useReducer:Sh,useRef:Hm,useState:function(){return Sh(xa)},useDebugValue:Th,useDeferredValue:function(i){var r=fi();return Zm(r,hn.memoizedState,i)},useTransition:function(){var i=Sh(xa)[0],r=fi().memoizedState;return[i,r]},useMutableSource:Dm,useSyncExternalStore:Nm,useId:Km,unstable_isNewReconciler:!1},aS={readContext:di,useCallback:$m,useContext:di,useEffect:wh,useImperativeHandle:Ym,useInsertionEffect:Gm,useLayoutEffect:Wm,useMemo:qm,useReducer:Mh,useRef:Hm,useState:function(){return Mh(xa)},useDebugValue:Th,useDeferredValue:function(i){var r=fi();return hn===null?r.memoizedState=i:Zm(r,hn.memoizedState,i)},useTransition:function(){var i=Mh(xa)[0],r=fi().memoizedState;return[i,r]},useMutableSource:Dm,useSyncExternalStore:Nm,useId:Km,unstable_isNewReconciler:!1};function Ai(i,r){if(i&&i.defaultProps){r=ce({},r),i=i.defaultProps;for(var a in i)r[a]===void 0&&(r[a]=i[a]);return r}return r}function bh(i,r,a,c){r=i.memoizedState,a=a(c,r),a=a==null?r:ce({},r,a),i.memoizedState=a,i.lanes===0&&(i.updateQueue.baseState=a)}var jl={isMounted:function(i){return(i=i._reactInternals)?kn(i)===i:!1},enqueueSetState:function(i,r,a){i=i._reactInternals;var c=Bn(),d=Xr(i),m=hr(c,d);m.payload=r,a!=null&&(m.callback=a),r=Hr(i,m,d),r!==null&&(Li(r,i,d,c),Gl(r,i,d))},enqueueReplaceState:function(i,r,a){i=i._reactInternals;var c=Bn(),d=Xr(i),m=hr(c,d);m.tag=1,m.payload=r,a!=null&&(m.callback=a),r=Hr(i,m,d),r!==null&&(Li(r,i,d,c),Gl(r,i,d))},enqueueForceUpdate:function(i,r){i=i._reactInternals;var a=Bn(),c=Xr(i),d=hr(a,c);d.tag=2,r!=null&&(d.callback=r),r=Hr(i,d,c),r!==null&&(Li(r,i,c,a),Gl(r,i,c))}};function ev(i,r,a,c,d,m,w){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(c,m,w):r.prototype&&r.prototype.isPureReactComponent?!oa(a,c)||!oa(d,m):!0}function tv(i,r,a){var c=!1,d=kr,m=r.contextType;return typeof m=="object"&&m!==null?m=di(m):(d=qn(r)?xs:Ln.current,c=r.contextTypes,m=(c=c!=null)?eo(i,d):kr),r=new r(a,m),i.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=jl,i.stateNode=r,r._reactInternals=i,c&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=d,i.__reactInternalMemoizedMaskedChildContext=m),r}function nv(i,r,a,c){i=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(a,c),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(a,c),r.state!==i&&jl.enqueueReplaceState(r,r.state,null)}function Ch(i,r,a,c){var d=i.stateNode;d.props=a,d.state=i.memoizedState,d.refs={},fh(i);var m=r.contextType;typeof m=="object"&&m!==null?d.context=di(m):(m=qn(r)?xs:Ln.current,d.context=eo(i,m)),d.state=i.memoizedState,m=r.getDerivedStateFromProps,typeof m=="function"&&(bh(i,r,m,a),d.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(r=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),r!==d.state&&jl.enqueueReplaceState(d,d.state,null),Wl(i,a,d,c),d.state=i.memoizedState),typeof d.componentDidMount=="function"&&(i.flags|=4194308)}function lo(i,r){try{var a="",c=r;do a+=Te(c),c=c.return;while(c);var d=a}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:i,source:r,stack:d,digest:null}}function Ah(i,r,a){return{value:i,source:null,stack:a??null,digest:r??null}}function Rh(i,r){try{console.error(r.value)}catch(a){setTimeout(function(){throw a})}}var lS=typeof WeakMap=="function"?WeakMap:Map;function iv(i,r,a){a=hr(-1,a),a.tag=3,a.payload={element:null};var c=r.value;return a.callback=function(){rc||(rc=!0,Wh=c),Rh(i,r)},a}function rv(i,r,a){a=hr(-1,a),a.tag=3;var c=i.type.getDerivedStateFromError;if(typeof c=="function"){var d=r.value;a.payload=function(){return c(d)},a.callback=function(){Rh(i,r)}}var m=i.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){Rh(i,r),typeof c!="function"&&(Gr===null?Gr=new Set([this]):Gr.add(this));var w=r.stack;this.componentDidCatch(r.value,{componentStack:w!==null?w:""})}),a}function sv(i,r,a){var c=i.pingCache;if(c===null){c=i.pingCache=new lS;var d=new Set;c.set(r,d)}else d=c.get(r),d===void 0&&(d=new Set,c.set(r,d));d.has(a)||(d.add(a),i=SS.bind(null,i,r,a),r.then(i,i))}function ov(i){do{var r;if((r=i.tag===13)&&(r=i.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return i;i=i.return}while(i!==null);return null}function av(i,r,a,c,d){return(i.mode&1)===0?(i===r?i.flags|=65536:(i.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(r=hr(-1,1),r.tag=2,Hr(a,r,1))),a.lanes|=1),i):(i.flags|=65536,i.lanes=d,i)}var cS=A.ReactCurrentOwner,Zn=!1;function zn(i,r,a,c){r.child=i===null?Cm(r,null,a,c):ro(r,i.child,a,c)}function lv(i,r,a,c,d){a=a.render;var m=r.ref;return oo(r,d),c=yh(i,r,a,c,m,d),a=Eh(),i!==null&&!Zn?(r.updateQueue=i.updateQueue,r.flags&=-2053,i.lanes&=~d,dr(i,r,d)):(qt&&a&&ih(r),r.flags|=1,zn(i,r,c,d),r.child)}function cv(i,r,a,c,d){if(i===null){var m=a.type;return typeof m=="function"&&!jh(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(r.tag=15,r.type=m,uv(i,r,m,c,d)):(i=uc(a.type,null,c,r,r.mode,d),i.ref=r.ref,i.return=r,r.child=i)}if(m=i.child,(i.lanes&d)===0){var w=m.memoizedProps;if(a=a.compare,a=a!==null?a:oa,a(w,c)&&i.ref===r.ref)return dr(i,r,d)}return r.flags|=1,i=$r(m,c),i.ref=r.ref,i.return=r,r.child=i}function uv(i,r,a,c,d){if(i!==null){var m=i.memoizedProps;if(oa(m,c)&&i.ref===r.ref)if(Zn=!1,r.pendingProps=c=m,(i.lanes&d)!==0)(i.flags&131072)!==0&&(Zn=!0);else return r.lanes=i.lanes,dr(i,r,d)}return Ph(i,r,a,c,d)}function hv(i,r,a){var c=r.pendingProps,d=c.children,m=i!==null?i.memoizedState:null;if(c.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Bt(uo,si),si|=a;else{if((a&1073741824)===0)return i=m!==null?m.baseLanes|a:a,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:i,cachePool:null,transitions:null},r.updateQueue=null,Bt(uo,si),si|=i,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:a,Bt(uo,si),si|=c}else m!==null?(c=m.baseLanes|a,r.memoizedState=null):c=a,Bt(uo,si),si|=c;return zn(i,r,d,a),r.child}function dv(i,r){var a=r.ref;(i===null&&a!==null||i!==null&&i.ref!==a)&&(r.flags|=512,r.flags|=2097152)}function Ph(i,r,a,c,d){var m=qn(a)?xs:Ln.current;return m=eo(r,m),oo(r,d),a=yh(i,r,a,c,m,d),c=Eh(),i!==null&&!Zn?(r.updateQueue=i.updateQueue,r.flags&=-2053,i.lanes&=~d,dr(i,r,d)):(qt&&c&&ih(r),r.flags|=1,zn(i,r,a,d),r.child)}function fv(i,r,a,c,d){if(qn(a)){var m=!0;Ul(r)}else m=!1;if(oo(r,d),r.stateNode===null)Jl(i,r),tv(r,a,c),Ch(r,a,c,d),c=!0;else if(i===null){var w=r.stateNode,I=r.memoizedProps;w.props=I;var k=w.context,ae=a.contextType;typeof ae=="object"&&ae!==null?ae=di(ae):(ae=qn(a)?xs:Ln.current,ae=eo(r,ae));var ye=a.getDerivedStateFromProps,Ee=typeof ye=="function"||typeof w.getSnapshotBeforeUpdate=="function";Ee||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(I!==c||k!==ae)&&nv(r,w,c,ae),Br=!1;var xe=r.memoizedState;w.state=xe,Wl(r,c,w,d),k=r.memoizedState,I!==c||xe!==k||$n.current||Br?(typeof ye=="function"&&(bh(r,a,ye,c),k=r.memoizedState),(I=Br||ev(r,a,I,c,xe,k,ae))?(Ee||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(r.flags|=4194308)):(typeof w.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=c,r.memoizedState=k),w.props=c,w.state=k,w.context=ae,c=I):(typeof w.componentDidMount=="function"&&(r.flags|=4194308),c=!1)}else{w=r.stateNode,Rm(i,r),I=r.memoizedProps,ae=r.type===r.elementType?I:Ai(r.type,I),w.props=ae,Ee=r.pendingProps,xe=w.context,k=a.contextType,typeof k=="object"&&k!==null?k=di(k):(k=qn(a)?xs:Ln.current,k=eo(r,k));var ke=a.getDerivedStateFromProps;(ye=typeof ke=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(I!==Ee||xe!==k)&&nv(r,w,c,k),Br=!1,xe=r.memoizedState,w.state=xe,Wl(r,c,w,d);var Ve=r.memoizedState;I!==Ee||xe!==Ve||$n.current||Br?(typeof ke=="function"&&(bh(r,a,ke,c),Ve=r.memoizedState),(ae=Br||ev(r,a,ae,c,xe,Ve,k)||!1)?(ye||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(c,Ve,k),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(c,Ve,k)),typeof w.componentDidUpdate=="function"&&(r.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof w.componentDidUpdate!="function"||I===i.memoizedProps&&xe===i.memoizedState||(r.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||I===i.memoizedProps&&xe===i.memoizedState||(r.flags|=1024),r.memoizedProps=c,r.memoizedState=Ve),w.props=c,w.state=Ve,w.context=k,c=ae):(typeof w.componentDidUpdate!="function"||I===i.memoizedProps&&xe===i.memoizedState||(r.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||I===i.memoizedProps&&xe===i.memoizedState||(r.flags|=1024),c=!1)}return Lh(i,r,a,c,m,d)}function Lh(i,r,a,c,d,m){dv(i,r);var w=(r.flags&128)!==0;if(!c&&!w)return d&&_m(r,a,!1),dr(i,r,m);c=r.stateNode,cS.current=r;var I=w&&typeof a.getDerivedStateFromError!="function"?null:c.render();return r.flags|=1,i!==null&&w?(r.child=ro(r,i.child,null,m),r.child=ro(r,null,I,m)):zn(i,r,I,m),r.memoizedState=c.state,d&&_m(r,a,!0),r.child}function pv(i){var r=i.stateNode;r.pendingContext?vm(i,r.pendingContext,r.pendingContext!==r.context):r.context&&vm(i,r.context,!1),ph(i,r.containerInfo)}function mv(i,r,a,c,d){return io(),ah(d),r.flags|=256,zn(i,r,a,c),r.child}var Ih={dehydrated:null,treeContext:null,retryLane:0};function Dh(i){return{baseLanes:i,cachePool:null,transitions:null}}function vv(i,r,a){var c=r.pendingProps,d=Jt.current,m=!1,w=(r.flags&128)!==0,I;if((I=w)||(I=i!==null&&i.memoizedState===null?!1:(d&2)!==0),I?(m=!0,r.flags&=-129):(i===null||i.memoizedState!==null)&&(d|=1),Bt(Jt,d&1),i===null)return oh(r),i=r.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((r.mode&1)===0?r.lanes=1:i.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(w=c.children,i=c.fallback,m?(c=r.mode,m=r.child,w={mode:"hidden",children:w},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=w):m=hc(w,c,0,null),i=Rs(i,c,a,null),m.return=r,i.return=r,m.sibling=i,r.child=m,r.child.memoizedState=Dh(a),r.memoizedState=Ih,i):Nh(r,w));if(d=i.memoizedState,d!==null&&(I=d.dehydrated,I!==null))return uS(i,r,w,c,I,d,a);if(m){m=c.fallback,w=r.mode,d=i.child,I=d.sibling;var k={mode:"hidden",children:c.children};return(w&1)===0&&r.child!==d?(c=r.child,c.childLanes=0,c.pendingProps=k,r.deletions=null):(c=$r(d,k),c.subtreeFlags=d.subtreeFlags&14680064),I!==null?m=$r(I,m):(m=Rs(m,w,a,null),m.flags|=2),m.return=r,c.return=r,c.sibling=m,r.child=c,c=m,m=r.child,w=i.child.memoizedState,w=w===null?Dh(a):{baseLanes:w.baseLanes|a,cachePool:null,transitions:w.transitions},m.memoizedState=w,m.childLanes=i.childLanes&~a,r.memoizedState=Ih,c}return m=i.child,i=m.sibling,c=$r(m,{mode:"visible",children:c.children}),(r.mode&1)===0&&(c.lanes=a),c.return=r,c.sibling=null,i!==null&&(a=r.deletions,a===null?(r.deletions=[i],r.flags|=16):a.push(i)),r.child=c,r.memoizedState=null,c}function Nh(i,r){return r=hc({mode:"visible",children:r},i.mode,0,null),r.return=i,i.child=r}function Ql(i,r,a,c){return c!==null&&ah(c),ro(r,i.child,null,a),i=Nh(r,r.pendingProps.children),i.flags|=2,r.memoizedState=null,i}function uS(i,r,a,c,d,m,w){if(a)return r.flags&256?(r.flags&=-257,c=Ah(Error(t(422))),Ql(i,r,w,c)):r.memoizedState!==null?(r.child=i.child,r.flags|=128,null):(m=c.fallback,d=r.mode,c=hc({mode:"visible",children:c.children},d,0,null),m=Rs(m,d,w,null),m.flags|=2,c.return=r,m.return=r,c.sibling=m,r.child=c,(r.mode&1)!==0&&ro(r,i.child,null,w),r.child.memoizedState=Dh(w),r.memoizedState=Ih,m);if((r.mode&1)===0)return Ql(i,r,w,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var I=c.dgst;return c=I,m=Error(t(419)),c=Ah(m,c,void 0),Ql(i,r,w,c)}if(I=(w&i.childLanes)!==0,Zn||I){if(c=gn,c!==null){switch(w&-w){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|w))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,ur(i,d),Li(c,i,d,-1))}return Kh(),c=Ah(Error(t(421))),Ql(i,r,w,c)}return d.data==="$?"?(r.flags|=128,r.child=i.child,r=MS.bind(null,i),d._reactRetry=r,null):(i=m.treeContext,ri=Or(d.nextSibling),ii=r,qt=!0,Ci=null,i!==null&&(ui[hi++]=lr,ui[hi++]=cr,ui[hi++]=ys,lr=i.id,cr=i.overflow,ys=r),r=Nh(r,c.children),r.flags|=4096,r)}function gv(i,r,a){i.lanes|=r;var c=i.alternate;c!==null&&(c.lanes|=r),hh(i.return,r,a)}function Uh(i,r,a,c,d){var m=i.memoizedState;m===null?i.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:d}:(m.isBackwards=r,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=a,m.tailMode=d)}function _v(i,r,a){var c=r.pendingProps,d=c.revealOrder,m=c.tail;if(zn(i,r,c.children,a),c=Jt.current,(c&2)!==0)c=c&1|2,r.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=r.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&gv(i,a,r);else if(i.tag===19)gv(i,a,r);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break e;for(;i.sibling===null;){if(i.return===null||i.return===r)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}c&=1}if(Bt(Jt,c),(r.mode&1)===0)r.memoizedState=null;else switch(d){case"forwards":for(a=r.child,d=null;a!==null;)i=a.alternate,i!==null&&Xl(i)===null&&(d=a),a=a.sibling;a=d,a===null?(d=r.child,r.child=null):(d=a.sibling,a.sibling=null),Uh(r,!1,d,a,m);break;case"backwards":for(a=null,d=r.child,r.child=null;d!==null;){if(i=d.alternate,i!==null&&Xl(i)===null){r.child=d;break}i=d.sibling,d.sibling=a,a=d,d=i}Uh(r,!0,a,null,m);break;case"together":Uh(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Jl(i,r){(r.mode&1)===0&&i!==null&&(i.alternate=null,r.alternate=null,r.flags|=2)}function dr(i,r,a){if(i!==null&&(r.dependencies=i.dependencies),Ts|=r.lanes,(a&r.childLanes)===0)return null;if(i!==null&&r.child!==i.child)throw Error(t(153));if(r.child!==null){for(i=r.child,a=$r(i,i.pendingProps),r.child=a,a.return=r;i.sibling!==null;)i=i.sibling,a=a.sibling=$r(i,i.pendingProps),a.return=r;a.sibling=null}return r.child}function hS(i,r,a){switch(r.tag){case 3:pv(r),io();break;case 5:Im(r);break;case 1:qn(r.type)&&Ul(r);break;case 4:ph(r,r.stateNode.containerInfo);break;case 10:var c=r.type._context,d=r.memoizedProps.value;Bt(Hl,c._currentValue),c._currentValue=d;break;case 13:if(c=r.memoizedState,c!==null)return c.dehydrated!==null?(Bt(Jt,Jt.current&1),r.flags|=128,null):(a&r.child.childLanes)!==0?vv(i,r,a):(Bt(Jt,Jt.current&1),i=dr(i,r,a),i!==null?i.sibling:null);Bt(Jt,Jt.current&1);break;case 19:if(c=(a&r.childLanes)!==0,(i.flags&128)!==0){if(c)return _v(i,r,a);r.flags|=128}if(d=r.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Bt(Jt,Jt.current),c)break;return null;case 22:case 23:return r.lanes=0,hv(i,r,a)}return dr(i,r,a)}var xv,Oh,yv,Ev;xv=function(i,r){for(var a=r.child;a!==null;){if(a.tag===5||a.tag===6)i.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===r)break;for(;a.sibling===null;){if(a.return===null||a.return===r)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Oh=function(){},yv=function(i,r,a,c){var d=i.memoizedProps;if(d!==c){i=r.stateNode,Ms(Wi.current);var m=null;switch(a){case"input":d=Rt(i,d),c=Rt(i,c),m=[];break;case"select":d=ce({},d,{value:void 0}),c=ce({},c,{value:void 0}),m=[];break;case"textarea":d=Yt(i,d),c=Yt(i,c),m=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(i.onclick=Il)}Ye(a,c);var w;a=null;for(ae in d)if(!c.hasOwnProperty(ae)&&d.hasOwnProperty(ae)&&d[ae]!=null)if(ae==="style"){var I=d[ae];for(w in I)I.hasOwnProperty(w)&&(a||(a={}),a[w]="")}else ae!=="dangerouslySetInnerHTML"&&ae!=="children"&&ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&ae!=="autoFocus"&&(o.hasOwnProperty(ae)?m||(m=[]):(m=m||[]).push(ae,null));for(ae in c){var k=c[ae];if(I=d!=null?d[ae]:void 0,c.hasOwnProperty(ae)&&k!==I&&(k!=null||I!=null))if(ae==="style")if(I){for(w in I)!I.hasOwnProperty(w)||k&&k.hasOwnProperty(w)||(a||(a={}),a[w]="");for(w in k)k.hasOwnProperty(w)&&I[w]!==k[w]&&(a||(a={}),a[w]=k[w])}else a||(m||(m=[]),m.push(ae,a)),a=k;else ae==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,I=I?I.__html:void 0,k!=null&&I!==k&&(m=m||[]).push(ae,k)):ae==="children"?typeof k!="string"&&typeof k!="number"||(m=m||[]).push(ae,""+k):ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&(o.hasOwnProperty(ae)?(k!=null&&ae==="onScroll"&&Vt("scroll",i),m||I===k||(m=[])):(m=m||[]).push(ae,k))}a&&(m=m||[]).push("style",a);var ae=m;(r.updateQueue=ae)&&(r.flags|=4)}},Ev=function(i,r,a,c){a!==c&&(r.flags|=4)};function Ea(i,r){if(!qt)switch(i.tailMode){case"hidden":r=i.tail;for(var a=null;r!==null;)r.alternate!==null&&(a=r),r=r.sibling;a===null?i.tail=null:a.sibling=null;break;case"collapsed":a=i.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?r||i.tail===null?i.tail=null:i.tail.sibling=null:c.sibling=null}}function Dn(i){var r=i.alternate!==null&&i.alternate.child===i.child,a=0,c=0;if(r)for(var d=i.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=i,d=d.sibling;else for(d=i.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=i,d=d.sibling;return i.subtreeFlags|=c,i.childLanes=a,r}function dS(i,r,a){var c=r.pendingProps;switch(rh(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Dn(r),null;case 1:return qn(r.type)&&Nl(),Dn(r),null;case 3:return c=r.stateNode,ao(),Gt($n),Gt(Ln),gh(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(i===null||i.child===null)&&(zl(r)?r.flags|=4:i===null||i.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,Ci!==null&&($h(Ci),Ci=null))),Oh(i,r),Dn(r),null;case 5:mh(r);var d=Ms(va.current);if(a=r.type,i!==null&&r.stateNode!=null)yv(i,r,a,c,d),i.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!c){if(r.stateNode===null)throw Error(t(166));return Dn(r),null}if(i=Ms(Wi.current),zl(r)){c=r.stateNode,a=r.type;var m=r.memoizedProps;switch(c[Gi]=r,c[ha]=m,i=(r.mode&1)!==0,a){case"dialog":Vt("cancel",c),Vt("close",c);break;case"iframe":case"object":case"embed":Vt("load",c);break;case"video":case"audio":for(d=0;d<la.length;d++)Vt(la[d],c);break;case"source":Vt("error",c);break;case"img":case"image":case"link":Vt("error",c),Vt("load",c);break;case"details":Vt("toggle",c);break;case"input":St(c,m),Vt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Vt("invalid",c);break;case"textarea":G(c,m),Vt("invalid",c)}Ye(a,m),d=null;for(var w in m)if(m.hasOwnProperty(w)){var I=m[w];w==="children"?typeof I=="string"?c.textContent!==I&&(m.suppressHydrationWarning!==!0&&Ll(c.textContent,I,i),d=["children",I]):typeof I=="number"&&c.textContent!==""+I&&(m.suppressHydrationWarning!==!0&&Ll(c.textContent,I,i),d=["children",""+I]):o.hasOwnProperty(w)&&I!=null&&w==="onScroll"&&Vt("scroll",c)}switch(a){case"input":Je(c),tn(c,m,!0);break;case"textarea":Je(c),Ct(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=Il)}c=d,r.updateQueue=c,c!==null&&(r.flags|=4)}else{w=d.nodeType===9?d:d.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=R(a)),i==="http://www.w3.org/1999/xhtml"?a==="script"?(i=w.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof c.is=="string"?i=w.createElement(a,{is:c.is}):(i=w.createElement(a),a==="select"&&(w=i,c.multiple?w.multiple=!0:c.size&&(w.size=c.size))):i=w.createElementNS(i,a),i[Gi]=r,i[ha]=c,xv(i,r,!1,!1),r.stateNode=i;e:{switch(w=De(a,c),a){case"dialog":Vt("cancel",i),Vt("close",i),d=c;break;case"iframe":case"object":case"embed":Vt("load",i),d=c;break;case"video":case"audio":for(d=0;d<la.length;d++)Vt(la[d],i);d=c;break;case"source":Vt("error",i),d=c;break;case"img":case"image":case"link":Vt("error",i),Vt("load",i),d=c;break;case"details":Vt("toggle",i),d=c;break;case"input":St(i,c),d=Rt(i,c),Vt("invalid",i);break;case"option":d=c;break;case"select":i._wrapperState={wasMultiple:!!c.multiple},d=ce({},c,{value:void 0}),Vt("invalid",i);break;case"textarea":G(i,c),d=Yt(i,c),Vt("invalid",i);break;default:d=c}Ye(a,d),I=d;for(m in I)if(I.hasOwnProperty(m)){var k=I[m];m==="style"?ve(i,k):m==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,k!=null&&se(i,k)):m==="children"?typeof k=="string"?(a!=="textarea"||k!=="")&&he(i,k):typeof k=="number"&&he(i,""+k):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?k!=null&&m==="onScroll"&&Vt("scroll",i):k!=null&&F(i,m,k,w))}switch(a){case"input":Je(i),tn(i,c,!1);break;case"textarea":Je(i),Ct(i);break;case"option":c.value!=null&&i.setAttribute("value",""+pe(c.value));break;case"select":i.multiple=!!c.multiple,m=c.value,m!=null?Nt(i,!!c.multiple,m,!1):c.defaultValue!=null&&Nt(i,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(i.onclick=Il)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Dn(r),null;case 6:if(i&&r.stateNode!=null)Ev(i,r,i.memoizedProps,c);else{if(typeof c!="string"&&r.stateNode===null)throw Error(t(166));if(a=Ms(va.current),Ms(Wi.current),zl(r)){if(c=r.stateNode,a=r.memoizedProps,c[Gi]=r,(m=c.nodeValue!==a)&&(i=ii,i!==null))switch(i.tag){case 3:Ll(c.nodeValue,a,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&Ll(c.nodeValue,a,(i.mode&1)!==0)}m&&(r.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Gi]=r,r.stateNode=c}return Dn(r),null;case 13:if(Gt(Jt),c=r.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(qt&&ri!==null&&(r.mode&1)!==0&&(r.flags&128)===0)wm(),io(),r.flags|=98560,m=!1;else if(m=zl(r),c!==null&&c.dehydrated!==null){if(i===null){if(!m)throw Error(t(318));if(m=r.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Gi]=r}else io(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Dn(r),m=!1}else Ci!==null&&($h(Ci),Ci=null),m=!0;if(!m)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=a,r):(c=c!==null,c!==(i!==null&&i.memoizedState!==null)&&c&&(r.child.flags|=8192,(r.mode&1)!==0&&(i===null||(Jt.current&1)!==0?dn===0&&(dn=3):Kh())),r.updateQueue!==null&&(r.flags|=4),Dn(r),null);case 4:return ao(),Oh(i,r),i===null&&ca(r.stateNode.containerInfo),Dn(r),null;case 10:return uh(r.type._context),Dn(r),null;case 17:return qn(r.type)&&Nl(),Dn(r),null;case 19:if(Gt(Jt),m=r.memoizedState,m===null)return Dn(r),null;if(c=(r.flags&128)!==0,w=m.rendering,w===null)if(c)Ea(m,!1);else{if(dn!==0||i!==null&&(i.flags&128)!==0)for(i=r.child;i!==null;){if(w=Xl(i),w!==null){for(r.flags|=128,Ea(m,!1),c=w.updateQueue,c!==null&&(r.updateQueue=c,r.flags|=4),r.subtreeFlags=0,c=a,a=r.child;a!==null;)m=a,i=c,m.flags&=14680066,w=m.alternate,w===null?(m.childLanes=0,m.lanes=i,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=w.childLanes,m.lanes=w.lanes,m.child=w.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=w.memoizedProps,m.memoizedState=w.memoizedState,m.updateQueue=w.updateQueue,m.type=w.type,i=w.dependencies,m.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),a=a.sibling;return Bt(Jt,Jt.current&1|2),r.child}i=i.sibling}m.tail!==null&&Qt()>ho&&(r.flags|=128,c=!0,Ea(m,!1),r.lanes=4194304)}else{if(!c)if(i=Xl(w),i!==null){if(r.flags|=128,c=!0,a=i.updateQueue,a!==null&&(r.updateQueue=a,r.flags|=4),Ea(m,!0),m.tail===null&&m.tailMode==="hidden"&&!w.alternate&&!qt)return Dn(r),null}else 2*Qt()-m.renderingStartTime>ho&&a!==1073741824&&(r.flags|=128,c=!0,Ea(m,!1),r.lanes=4194304);m.isBackwards?(w.sibling=r.child,r.child=w):(a=m.last,a!==null?a.sibling=w:r.child=w,m.last=w)}return m.tail!==null?(r=m.tail,m.rendering=r,m.tail=r.sibling,m.renderingStartTime=Qt(),r.sibling=null,a=Jt.current,Bt(Jt,c?a&1|2:a&1),r):(Dn(r),null);case 22:case 23:return Zh(),c=r.memoizedState!==null,i!==null&&i.memoizedState!==null!==c&&(r.flags|=8192),c&&(r.mode&1)!==0?(si&1073741824)!==0&&(Dn(r),r.subtreeFlags&6&&(r.flags|=8192)):Dn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function fS(i,r){switch(rh(r),r.tag){case 1:return qn(r.type)&&Nl(),i=r.flags,i&65536?(r.flags=i&-65537|128,r):null;case 3:return ao(),Gt($n),Gt(Ln),gh(),i=r.flags,(i&65536)!==0&&(i&128)===0?(r.flags=i&-65537|128,r):null;case 5:return mh(r),null;case 13:if(Gt(Jt),i=r.memoizedState,i!==null&&i.dehydrated!==null){if(r.alternate===null)throw Error(t(340));io()}return i=r.flags,i&65536?(r.flags=i&-65537|128,r):null;case 19:return Gt(Jt),null;case 4:return ao(),null;case 10:return uh(r.type._context),null;case 22:case 23:return Zh(),null;case 24:return null;default:return null}}var ec=!1,Nn=!1,pS=typeof WeakSet=="function"?WeakSet:Set,Be=null;function co(i,r){var a=i.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){rn(i,r,c)}else a.current=null}function Fh(i,r,a){try{a()}catch(c){rn(i,r,c)}}var Sv=!1;function mS(i,r){if(Zu=yl,i=em(),Hu(i)){if("selectionStart"in i)var a={start:i.selectionStart,end:i.selectionEnd};else e:{a=(a=i.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var d=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var w=0,I=-1,k=-1,ae=0,ye=0,Ee=i,xe=null;t:for(;;){for(var ke;Ee!==a||d!==0&&Ee.nodeType!==3||(I=w+d),Ee!==m||c!==0&&Ee.nodeType!==3||(k=w+c),Ee.nodeType===3&&(w+=Ee.nodeValue.length),(ke=Ee.firstChild)!==null;)xe=Ee,Ee=ke;for(;;){if(Ee===i)break t;if(xe===a&&++ae===d&&(I=w),xe===m&&++ye===c&&(k=w),(ke=Ee.nextSibling)!==null)break;Ee=xe,xe=Ee.parentNode}Ee=ke}a=I===-1||k===-1?null:{start:I,end:k}}else a=null}a=a||{start:0,end:0}}else a=null;for(Ku={focusedElem:i,selectionRange:a},yl=!1,Be=r;Be!==null;)if(r=Be,i=r.child,(r.subtreeFlags&1028)!==0&&i!==null)i.return=r,Be=i;else for(;Be!==null;){r=Be;try{var Ve=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(Ve!==null){var Xe=Ve.memoizedProps,on=Ve.memoizedState,J=r.stateNode,H=J.getSnapshotBeforeUpdate(r.elementType===r.type?Xe:Ai(r.type,Xe),on);J.__reactInternalSnapshotBeforeUpdate=H}break;case 3:var ie=r.stateNode.containerInfo;ie.nodeType===1?ie.textContent="":ie.nodeType===9&&ie.documentElement&&ie.removeChild(ie.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Me){rn(r,r.return,Me)}if(i=r.sibling,i!==null){i.return=r.return,Be=i;break}Be=r.return}return Ve=Sv,Sv=!1,Ve}function Sa(i,r,a){var c=r.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&i)===i){var m=d.destroy;d.destroy=void 0,m!==void 0&&Fh(r,a,m)}d=d.next}while(d!==c)}}function tc(i,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&i)===i){var c=a.create;a.destroy=c()}a=a.next}while(a!==r)}}function kh(i){var r=i.ref;if(r!==null){var a=i.stateNode;switch(i.tag){case 5:i=a;break;default:i=a}typeof r=="function"?r(i):r.current=i}}function Mv(i){var r=i.alternate;r!==null&&(i.alternate=null,Mv(r)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(r=i.stateNode,r!==null&&(delete r[Gi],delete r[ha],delete r[eh],delete r[jE],delete r[QE])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function wv(i){return i.tag===5||i.tag===3||i.tag===4}function Tv(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||wv(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function zh(i,r,a){var c=i.tag;if(c===5||c===6)i=i.stateNode,r?a.nodeType===8?a.parentNode.insertBefore(i,r):a.insertBefore(i,r):(a.nodeType===8?(r=a.parentNode,r.insertBefore(i,a)):(r=a,r.appendChild(i)),a=a._reactRootContainer,a!=null||r.onclick!==null||(r.onclick=Il));else if(c!==4&&(i=i.child,i!==null))for(zh(i,r,a),i=i.sibling;i!==null;)zh(i,r,a),i=i.sibling}function Bh(i,r,a){var c=i.tag;if(c===5||c===6)i=i.stateNode,r?a.insertBefore(i,r):a.appendChild(i);else if(c!==4&&(i=i.child,i!==null))for(Bh(i,r,a),i=i.sibling;i!==null;)Bh(i,r,a),i=i.sibling}var bn=null,Ri=!1;function Vr(i,r,a){for(a=a.child;a!==null;)bv(i,r,a),a=a.sibling}function bv(i,r,a){if(be&&typeof be.onCommitFiberUnmount=="function")try{be.onCommitFiberUnmount(te,a)}catch{}switch(a.tag){case 5:Nn||co(a,r);case 6:var c=bn,d=Ri;bn=null,Vr(i,r,a),bn=c,Ri=d,bn!==null&&(Ri?(i=bn,a=a.stateNode,i.nodeType===8?i.parentNode.removeChild(a):i.removeChild(a)):bn.removeChild(a.stateNode));break;case 18:bn!==null&&(Ri?(i=bn,a=a.stateNode,i.nodeType===8?Ju(i.parentNode,a):i.nodeType===1&&Ju(i,a),ea(i)):Ju(bn,a.stateNode));break;case 4:c=bn,d=Ri,bn=a.stateNode.containerInfo,Ri=!0,Vr(i,r,a),bn=c,Ri=d;break;case 0:case 11:case 14:case 15:if(!Nn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var m=d,w=m.destroy;m=m.tag,w!==void 0&&((m&2)!==0||(m&4)!==0)&&Fh(a,r,w),d=d.next}while(d!==c)}Vr(i,r,a);break;case 1:if(!Nn&&(co(a,r),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(I){rn(a,r,I)}Vr(i,r,a);break;case 21:Vr(i,r,a);break;case 22:a.mode&1?(Nn=(c=Nn)||a.memoizedState!==null,Vr(i,r,a),Nn=c):Vr(i,r,a);break;default:Vr(i,r,a)}}function Cv(i){var r=i.updateQueue;if(r!==null){i.updateQueue=null;var a=i.stateNode;a===null&&(a=i.stateNode=new pS),r.forEach(function(c){var d=wS.bind(null,i,c);a.has(c)||(a.add(c),c.then(d,d))})}}function Pi(i,r){var a=r.deletions;if(a!==null)for(var c=0;c<a.length;c++){var d=a[c];try{var m=i,w=r,I=w;e:for(;I!==null;){switch(I.tag){case 5:bn=I.stateNode,Ri=!1;break e;case 3:bn=I.stateNode.containerInfo,Ri=!0;break e;case 4:bn=I.stateNode.containerInfo,Ri=!0;break e}I=I.return}if(bn===null)throw Error(t(160));bv(m,w,d),bn=null,Ri=!1;var k=d.alternate;k!==null&&(k.return=null),d.return=null}catch(ae){rn(d,r,ae)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)Av(r,i),r=r.sibling}function Av(i,r){var a=i.alternate,c=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(Pi(r,i),Yi(i),c&4){try{Sa(3,i,i.return),tc(3,i)}catch(Xe){rn(i,i.return,Xe)}try{Sa(5,i,i.return)}catch(Xe){rn(i,i.return,Xe)}}break;case 1:Pi(r,i),Yi(i),c&512&&a!==null&&co(a,a.return);break;case 5:if(Pi(r,i),Yi(i),c&512&&a!==null&&co(a,a.return),i.flags&32){var d=i.stateNode;try{he(d,"")}catch(Xe){rn(i,i.return,Xe)}}if(c&4&&(d=i.stateNode,d!=null)){var m=i.memoizedProps,w=a!==null?a.memoizedProps:m,I=i.type,k=i.updateQueue;if(i.updateQueue=null,k!==null)try{I==="input"&&m.type==="radio"&&m.name!=null&&_t(d,m),De(I,w);var ae=De(I,m);for(w=0;w<k.length;w+=2){var ye=k[w],Ee=k[w+1];ye==="style"?ve(d,Ee):ye==="dangerouslySetInnerHTML"?se(d,Ee):ye==="children"?he(d,Ee):F(d,ye,Ee,ae)}switch(I){case"input":Xt(d,m);break;case"textarea":wn(d,m);break;case"select":var xe=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var ke=m.value;ke!=null?Nt(d,!!m.multiple,ke,!1):xe!==!!m.multiple&&(m.defaultValue!=null?Nt(d,!!m.multiple,m.defaultValue,!0):Nt(d,!!m.multiple,m.multiple?[]:"",!1))}d[ha]=m}catch(Xe){rn(i,i.return,Xe)}}break;case 6:if(Pi(r,i),Yi(i),c&4){if(i.stateNode===null)throw Error(t(162));d=i.stateNode,m=i.memoizedProps;try{d.nodeValue=m}catch(Xe){rn(i,i.return,Xe)}}break;case 3:if(Pi(r,i),Yi(i),c&4&&a!==null&&a.memoizedState.isDehydrated)try{ea(r.containerInfo)}catch(Xe){rn(i,i.return,Xe)}break;case 4:Pi(r,i),Yi(i);break;case 13:Pi(r,i),Yi(i),d=i.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(Gh=Qt())),c&4&&Cv(i);break;case 22:if(ye=a!==null&&a.memoizedState!==null,i.mode&1?(Nn=(ae=Nn)||ye,Pi(r,i),Nn=ae):Pi(r,i),Yi(i),c&8192){if(ae=i.memoizedState!==null,(i.stateNode.isHidden=ae)&&!ye&&(i.mode&1)!==0)for(Be=i,ye=i.child;ye!==null;){for(Ee=Be=ye;Be!==null;){switch(xe=Be,ke=xe.child,xe.tag){case 0:case 11:case 14:case 15:Sa(4,xe,xe.return);break;case 1:co(xe,xe.return);var Ve=xe.stateNode;if(typeof Ve.componentWillUnmount=="function"){c=xe,a=xe.return;try{r=c,Ve.props=r.memoizedProps,Ve.state=r.memoizedState,Ve.componentWillUnmount()}catch(Xe){rn(c,a,Xe)}}break;case 5:co(xe,xe.return);break;case 22:if(xe.memoizedState!==null){Lv(Ee);continue}}ke!==null?(ke.return=xe,Be=ke):Lv(Ee)}ye=ye.sibling}e:for(ye=null,Ee=i;;){if(Ee.tag===5){if(ye===null){ye=Ee;try{d=Ee.stateNode,ae?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(I=Ee.stateNode,k=Ee.memoizedProps.style,w=k!=null&&k.hasOwnProperty("display")?k.display:null,I.style.display=fe("display",w))}catch(Xe){rn(i,i.return,Xe)}}}else if(Ee.tag===6){if(ye===null)try{Ee.stateNode.nodeValue=ae?"":Ee.memoizedProps}catch(Xe){rn(i,i.return,Xe)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===i)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===i)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===i)break e;ye===Ee&&(ye=null),Ee=Ee.return}ye===Ee&&(ye=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:Pi(r,i),Yi(i),c&4&&Cv(i);break;case 21:break;default:Pi(r,i),Yi(i)}}function Yi(i){var r=i.flags;if(r&2){try{e:{for(var a=i.return;a!==null;){if(wv(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(he(d,""),c.flags&=-33);var m=Tv(i);Bh(i,m,d);break;case 3:case 4:var w=c.stateNode.containerInfo,I=Tv(i);zh(i,I,w);break;default:throw Error(t(161))}}catch(k){rn(i,i.return,k)}i.flags&=-3}r&4096&&(i.flags&=-4097)}function vS(i,r,a){Be=i,Rv(i)}function Rv(i,r,a){for(var c=(i.mode&1)!==0;Be!==null;){var d=Be,m=d.child;if(d.tag===22&&c){var w=d.memoizedState!==null||ec;if(!w){var I=d.alternate,k=I!==null&&I.memoizedState!==null||Nn;I=ec;var ae=Nn;if(ec=w,(Nn=k)&&!ae)for(Be=d;Be!==null;)w=Be,k=w.child,w.tag===22&&w.memoizedState!==null?Iv(d):k!==null?(k.return=w,Be=k):Iv(d);for(;m!==null;)Be=m,Rv(m),m=m.sibling;Be=d,ec=I,Nn=ae}Pv(i)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,Be=m):Pv(i)}}function Pv(i){for(;Be!==null;){var r=Be;if((r.flags&8772)!==0){var a=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:Nn||tc(5,r);break;case 1:var c=r.stateNode;if(r.flags&4&&!Nn)if(a===null)c.componentDidMount();else{var d=r.elementType===r.type?a.memoizedProps:Ai(r.type,a.memoizedProps);c.componentDidUpdate(d,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=r.updateQueue;m!==null&&Lm(r,m,c);break;case 3:var w=r.updateQueue;if(w!==null){if(a=null,r.child!==null)switch(r.child.tag){case 5:a=r.child.stateNode;break;case 1:a=r.child.stateNode}Lm(r,w,a)}break;case 5:var I=r.stateNode;if(a===null&&r.flags&4){a=I;var k=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":k.autoFocus&&a.focus();break;case"img":k.src&&(a.src=k.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var ae=r.alternate;if(ae!==null){var ye=ae.memoizedState;if(ye!==null){var Ee=ye.dehydrated;Ee!==null&&ea(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Nn||r.flags&512&&kh(r)}catch(xe){rn(r,r.return,xe)}}if(r===i){Be=null;break}if(a=r.sibling,a!==null){a.return=r.return,Be=a;break}Be=r.return}}function Lv(i){for(;Be!==null;){var r=Be;if(r===i){Be=null;break}var a=r.sibling;if(a!==null){a.return=r.return,Be=a;break}Be=r.return}}function Iv(i){for(;Be!==null;){var r=Be;try{switch(r.tag){case 0:case 11:case 15:var a=r.return;try{tc(4,r)}catch(k){rn(r,a,k)}break;case 1:var c=r.stateNode;if(typeof c.componentDidMount=="function"){var d=r.return;try{c.componentDidMount()}catch(k){rn(r,d,k)}}var m=r.return;try{kh(r)}catch(k){rn(r,m,k)}break;case 5:var w=r.return;try{kh(r)}catch(k){rn(r,w,k)}}}catch(k){rn(r,r.return,k)}if(r===i){Be=null;break}var I=r.sibling;if(I!==null){I.return=r.return,Be=I;break}Be=r.return}}var gS=Math.ceil,nc=A.ReactCurrentDispatcher,Hh=A.ReactCurrentOwner,pi=A.ReactCurrentBatchConfig,Tt=0,gn=null,ln=null,Cn=0,si=0,uo=Fr(0),dn=0,Ma=null,Ts=0,ic=0,Vh=0,wa=null,Kn=null,Gh=0,ho=1/0,fr=null,rc=!1,Wh=null,Gr=null,sc=!1,Wr=null,oc=0,Ta=0,Xh=null,ac=-1,lc=0;function Bn(){return(Tt&6)!==0?Qt():ac!==-1?ac:ac=Qt()}function Xr(i){return(i.mode&1)===0?1:(Tt&2)!==0&&Cn!==0?Cn&-Cn:eS.transition!==null?(lc===0&&(lc=Fe()),lc):(i=mt,i!==0||(i=window.event,i=i===void 0?16:Np(i.type)),i)}function Li(i,r,a,c){if(50<Ta)throw Ta=0,Xh=null,Error(t(185));pt(i,a,c),((Tt&2)===0||i!==gn)&&(i===gn&&((Tt&2)===0&&(ic|=a),dn===4&&Yr(i,Cn)),jn(i,c),a===1&&Tt===0&&(r.mode&1)===0&&(ho=Qt()+500,Ol&&zr()))}function jn(i,r){var a=i.callbackNode;Ut(i,r);var c=zt(i,i===gn?Cn:0);if(c===0)a!==null&&qo(a),i.callbackNode=null,i.callbackPriority=0;else if(r=c&-c,i.callbackPriority!==r){if(a!=null&&qo(a),r===1)i.tag===0?JE(Nv.bind(null,i)):xm(Nv.bind(null,i)),ZE(function(){(Tt&6)===0&&zr()}),a=null;else{switch(sr(c)){case 1:a=Zo;break;case 4:a=b;break;case 16:a=W;break;case 536870912:a=ne;break;default:a=W}a=Vv(a,Dv.bind(null,i))}i.callbackPriority=r,i.callbackNode=a}}function Dv(i,r){if(ac=-1,lc=0,(Tt&6)!==0)throw Error(t(327));var a=i.callbackNode;if(fo()&&i.callbackNode!==a)return null;var c=zt(i,i===gn?Cn:0);if(c===0)return null;if((c&30)!==0||(c&i.expiredLanes)!==0||r)r=cc(i,c);else{r=c;var d=Tt;Tt|=2;var m=Ov();(gn!==i||Cn!==r)&&(fr=null,ho=Qt()+500,Cs(i,r));do try{yS();break}catch(I){Uv(i,I)}while(!0);ch(),nc.current=m,Tt=d,ln!==null?r=0:(gn=null,Cn=0,r=dn)}if(r!==0){if(r===2&&(d=an(i),d!==0&&(c=d,r=Yh(i,d))),r===1)throw a=Ma,Cs(i,0),Yr(i,c),jn(i,Qt()),a;if(r===6)Yr(i,c);else{if(d=i.current.alternate,(c&30)===0&&!_S(d)&&(r=cc(i,c),r===2&&(m=an(i),m!==0&&(c=m,r=Yh(i,m))),r===1))throw a=Ma,Cs(i,0),Yr(i,c),jn(i,Qt()),a;switch(i.finishedWork=d,i.finishedLanes=c,r){case 0:case 1:throw Error(t(345));case 2:As(i,Kn,fr);break;case 3:if(Yr(i,c),(c&130023424)===c&&(r=Gh+500-Qt(),10<r)){if(zt(i,0)!==0)break;if(d=i.suspendedLanes,(d&c)!==c){Bn(),i.pingedLanes|=i.suspendedLanes&d;break}i.timeoutHandle=Qu(As.bind(null,i,Kn,fr),r);break}As(i,Kn,fr);break;case 4:if(Yr(i,c),(c&4194240)===c)break;for(r=i.eventTimes,d=-1;0<c;){var w=31-we(c);m=1<<w,w=r[w],w>d&&(d=w),c&=~m}if(c=d,c=Qt()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*gS(c/1960))-c,10<c){i.timeoutHandle=Qu(As.bind(null,i,Kn,fr),c);break}As(i,Kn,fr);break;case 5:As(i,Kn,fr);break;default:throw Error(t(329))}}}return jn(i,Qt()),i.callbackNode===a?Dv.bind(null,i):null}function Yh(i,r){var a=wa;return i.current.memoizedState.isDehydrated&&(Cs(i,r).flags|=256),i=cc(i,r),i!==2&&(r=Kn,Kn=a,r!==null&&$h(r)),i}function $h(i){Kn===null?Kn=i:Kn.push.apply(Kn,i)}function _S(i){for(var r=i;;){if(r.flags&16384){var a=r.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var d=a[c],m=d.getSnapshot;d=d.value;try{if(!bi(m(),d))return!1}catch{return!1}}}if(a=r.child,r.subtreeFlags&16384&&a!==null)a.return=r,r=a;else{if(r===i)break;for(;r.sibling===null;){if(r.return===null||r.return===i)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Yr(i,r){for(r&=~Vh,r&=~ic,i.suspendedLanes|=r,i.pingedLanes&=~r,i=i.expirationTimes;0<r;){var a=31-we(r),c=1<<a;i[a]=-1,r&=~c}}function Nv(i){if((Tt&6)!==0)throw Error(t(327));fo();var r=zt(i,0);if((r&1)===0)return jn(i,Qt()),null;var a=cc(i,r);if(i.tag!==0&&a===2){var c=an(i);c!==0&&(r=c,a=Yh(i,c))}if(a===1)throw a=Ma,Cs(i,0),Yr(i,r),jn(i,Qt()),a;if(a===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=r,As(i,Kn,fr),jn(i,Qt()),null}function qh(i,r){var a=Tt;Tt|=1;try{return i(r)}finally{Tt=a,Tt===0&&(ho=Qt()+500,Ol&&zr())}}function bs(i){Wr!==null&&Wr.tag===0&&(Tt&6)===0&&fo();var r=Tt;Tt|=1;var a=pi.transition,c=mt;try{if(pi.transition=null,mt=1,i)return i()}finally{mt=c,pi.transition=a,Tt=r,(Tt&6)===0&&zr()}}function Zh(){si=uo.current,Gt(uo)}function Cs(i,r){i.finishedWork=null,i.finishedLanes=0;var a=i.timeoutHandle;if(a!==-1&&(i.timeoutHandle=-1,qE(a)),ln!==null)for(a=ln.return;a!==null;){var c=a;switch(rh(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Nl();break;case 3:ao(),Gt($n),Gt(Ln),gh();break;case 5:mh(c);break;case 4:ao();break;case 13:Gt(Jt);break;case 19:Gt(Jt);break;case 10:uh(c.type._context);break;case 22:case 23:Zh()}a=a.return}if(gn=i,ln=i=$r(i.current,null),Cn=si=r,dn=0,Ma=null,Vh=ic=Ts=0,Kn=wa=null,Ss!==null){for(r=0;r<Ss.length;r++)if(a=Ss[r],c=a.interleaved,c!==null){a.interleaved=null;var d=c.next,m=a.pending;if(m!==null){var w=m.next;m.next=d,c.next=w}a.pending=c}Ss=null}return i}function Uv(i,r){do{var a=ln;try{if(ch(),Yl.current=Kl,$l){for(var c=en.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}$l=!1}if(ws=0,vn=hn=en=null,ga=!1,_a=0,Hh.current=null,a===null||a.return===null){dn=1,Ma=r,ln=null;break}e:{var m=i,w=a.return,I=a,k=r;if(r=Cn,I.flags|=32768,k!==null&&typeof k=="object"&&typeof k.then=="function"){var ae=k,ye=I,Ee=ye.tag;if((ye.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var xe=ye.alternate;xe?(ye.updateQueue=xe.updateQueue,ye.memoizedState=xe.memoizedState,ye.lanes=xe.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var ke=ov(w);if(ke!==null){ke.flags&=-257,av(ke,w,I,m,r),ke.mode&1&&sv(m,ae,r),r=ke,k=ae;var Ve=r.updateQueue;if(Ve===null){var Xe=new Set;Xe.add(k),r.updateQueue=Xe}else Ve.add(k);break e}else{if((r&1)===0){sv(m,ae,r),Kh();break e}k=Error(t(426))}}else if(qt&&I.mode&1){var on=ov(w);if(on!==null){(on.flags&65536)===0&&(on.flags|=256),av(on,w,I,m,r),ah(lo(k,I));break e}}m=k=lo(k,I),dn!==4&&(dn=2),wa===null?wa=[m]:wa.push(m),m=w;do{switch(m.tag){case 3:m.flags|=65536,r&=-r,m.lanes|=r;var J=iv(m,k,r);Pm(m,J);break e;case 1:I=k;var H=m.type,ie=m.stateNode;if((m.flags&128)===0&&(typeof H.getDerivedStateFromError=="function"||ie!==null&&typeof ie.componentDidCatch=="function"&&(Gr===null||!Gr.has(ie)))){m.flags|=65536,r&=-r,m.lanes|=r;var Me=rv(m,I,r);Pm(m,Me);break e}}m=m.return}while(m!==null)}kv(a)}catch(Ze){r=Ze,ln===a&&a!==null&&(ln=a=a.return);continue}break}while(!0)}function Ov(){var i=nc.current;return nc.current=Kl,i===null?Kl:i}function Kh(){(dn===0||dn===3||dn===2)&&(dn=4),gn===null||(Ts&268435455)===0&&(ic&268435455)===0||Yr(gn,Cn)}function cc(i,r){var a=Tt;Tt|=2;var c=Ov();(gn!==i||Cn!==r)&&(fr=null,Cs(i,r));do try{xS();break}catch(d){Uv(i,d)}while(!0);if(ch(),Tt=a,nc.current=c,ln!==null)throw Error(t(261));return gn=null,Cn=0,dn}function xS(){for(;ln!==null;)Fv(ln)}function yS(){for(;ln!==null&&!_l();)Fv(ln)}function Fv(i){var r=Hv(i.alternate,i,si);i.memoizedProps=i.pendingProps,r===null?kv(i):ln=r,Hh.current=null}function kv(i){var r=i;do{var a=r.alternate;if(i=r.return,(r.flags&32768)===0){if(a=dS(a,r,si),a!==null){ln=a;return}}else{if(a=fS(a,r),a!==null){a.flags&=32767,ln=a;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{dn=6,ln=null;return}}if(r=r.sibling,r!==null){ln=r;return}ln=r=i}while(r!==null);dn===0&&(dn=5)}function As(i,r,a){var c=mt,d=pi.transition;try{pi.transition=null,mt=1,ES(i,r,a,c)}finally{pi.transition=d,mt=c}return null}function ES(i,r,a,c){do fo();while(Wr!==null);if((Tt&6)!==0)throw Error(t(327));a=i.finishedWork;var d=i.finishedLanes;if(a===null)return null;if(i.finishedWork=null,i.finishedLanes=0,a===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var m=a.lanes|a.childLanes;if(Xn(i,m),i===gn&&(ln=gn=null,Cn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||sc||(sc=!0,Vv(W,function(){return fo(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=pi.transition,pi.transition=null;var w=mt;mt=1;var I=Tt;Tt|=4,Hh.current=null,mS(i,a),Av(a,i),HE(Ku),yl=!!Zu,Ku=Zu=null,i.current=a,vS(a),Au(),Tt=I,mt=w,pi.transition=m}else i.current=a;if(sc&&(sc=!1,Wr=i,oc=d),m=i.pendingLanes,m===0&&(Gr=null),ze(a.stateNode),jn(i,Qt()),r!==null)for(c=i.onRecoverableError,a=0;a<r.length;a++)d=r[a],c(d.value,{componentStack:d.stack,digest:d.digest});if(rc)throw rc=!1,i=Wh,Wh=null,i;return(oc&1)!==0&&i.tag!==0&&fo(),m=i.pendingLanes,(m&1)!==0?i===Xh?Ta++:(Ta=0,Xh=i):Ta=0,zr(),null}function fo(){if(Wr!==null){var i=sr(oc),r=pi.transition,a=mt;try{if(pi.transition=null,mt=16>i?16:i,Wr===null)var c=!1;else{if(i=Wr,Wr=null,oc=0,(Tt&6)!==0)throw Error(t(331));var d=Tt;for(Tt|=4,Be=i.current;Be!==null;){var m=Be,w=m.child;if((Be.flags&16)!==0){var I=m.deletions;if(I!==null){for(var k=0;k<I.length;k++){var ae=I[k];for(Be=ae;Be!==null;){var ye=Be;switch(ye.tag){case 0:case 11:case 15:Sa(8,ye,m)}var Ee=ye.child;if(Ee!==null)Ee.return=ye,Be=Ee;else for(;Be!==null;){ye=Be;var xe=ye.sibling,ke=ye.return;if(Mv(ye),ye===ae){Be=null;break}if(xe!==null){xe.return=ke,Be=xe;break}Be=ke}}}var Ve=m.alternate;if(Ve!==null){var Xe=Ve.child;if(Xe!==null){Ve.child=null;do{var on=Xe.sibling;Xe.sibling=null,Xe=on}while(Xe!==null)}}Be=m}}if((m.subtreeFlags&2064)!==0&&w!==null)w.return=m,Be=w;else e:for(;Be!==null;){if(m=Be,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Sa(9,m,m.return)}var J=m.sibling;if(J!==null){J.return=m.return,Be=J;break e}Be=m.return}}var H=i.current;for(Be=H;Be!==null;){w=Be;var ie=w.child;if((w.subtreeFlags&2064)!==0&&ie!==null)ie.return=w,Be=ie;else e:for(w=H;Be!==null;){if(I=Be,(I.flags&2048)!==0)try{switch(I.tag){case 0:case 11:case 15:tc(9,I)}}catch(Ze){rn(I,I.return,Ze)}if(I===w){Be=null;break e}var Me=I.sibling;if(Me!==null){Me.return=I.return,Be=Me;break e}Be=I.return}}if(Tt=d,zr(),be&&typeof be.onPostCommitFiberRoot=="function")try{be.onPostCommitFiberRoot(te,i)}catch{}c=!0}return c}finally{mt=a,pi.transition=r}}return!1}function zv(i,r,a){r=lo(a,r),r=iv(i,r,1),i=Hr(i,r,1),r=Bn(),i!==null&&(pt(i,1,r),jn(i,r))}function rn(i,r,a){if(i.tag===3)zv(i,i,a);else for(;r!==null;){if(r.tag===3){zv(r,i,a);break}else if(r.tag===1){var c=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Gr===null||!Gr.has(c))){i=lo(a,i),i=rv(r,i,1),r=Hr(r,i,1),i=Bn(),r!==null&&(pt(r,1,i),jn(r,i));break}}r=r.return}}function SS(i,r,a){var c=i.pingCache;c!==null&&c.delete(r),r=Bn(),i.pingedLanes|=i.suspendedLanes&a,gn===i&&(Cn&a)===a&&(dn===4||dn===3&&(Cn&130023424)===Cn&&500>Qt()-Gh?Cs(i,0):Vh|=a),jn(i,r)}function Bv(i,r){r===0&&((i.mode&1)===0?r=1:(r=$e,$e<<=1,($e&130023424)===0&&($e=4194304)));var a=Bn();i=ur(i,r),i!==null&&(pt(i,r,a),jn(i,a))}function MS(i){var r=i.memoizedState,a=0;r!==null&&(a=r.retryLane),Bv(i,a)}function wS(i,r){var a=0;switch(i.tag){case 13:var c=i.stateNode,d=i.memoizedState;d!==null&&(a=d.retryLane);break;case 19:c=i.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(r),Bv(i,a)}var Hv;Hv=function(i,r,a){if(i!==null)if(i.memoizedProps!==r.pendingProps||$n.current)Zn=!0;else{if((i.lanes&a)===0&&(r.flags&128)===0)return Zn=!1,hS(i,r,a);Zn=(i.flags&131072)!==0}else Zn=!1,qt&&(r.flags&1048576)!==0&&ym(r,kl,r.index);switch(r.lanes=0,r.tag){case 2:var c=r.type;Jl(i,r),i=r.pendingProps;var d=eo(r,Ln.current);oo(r,a),d=yh(null,r,c,i,d,a);var m=Eh();return r.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,qn(c)?(m=!0,Ul(r)):m=!1,r.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,fh(r),d.updater=jl,r.stateNode=d,d._reactInternals=r,Ch(r,c,i,a),r=Lh(null,r,c,!0,m,a)):(r.tag=0,qt&&m&&ih(r),zn(null,r,d,a),r=r.child),r;case 16:c=r.elementType;e:{switch(Jl(i,r),i=r.pendingProps,d=c._init,c=d(c._payload),r.type=c,d=r.tag=bS(c),i=Ai(c,i),d){case 0:r=Ph(null,r,c,i,a);break e;case 1:r=fv(null,r,c,i,a);break e;case 11:r=lv(null,r,c,i,a);break e;case 14:r=cv(null,r,c,Ai(c.type,i),a);break e}throw Error(t(306,c,""))}return r;case 0:return c=r.type,d=r.pendingProps,d=r.elementType===c?d:Ai(c,d),Ph(i,r,c,d,a);case 1:return c=r.type,d=r.pendingProps,d=r.elementType===c?d:Ai(c,d),fv(i,r,c,d,a);case 3:e:{if(pv(r),i===null)throw Error(t(387));c=r.pendingProps,m=r.memoizedState,d=m.element,Rm(i,r),Wl(r,c,null,a);var w=r.memoizedState;if(c=w.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},r.updateQueue.baseState=m,r.memoizedState=m,r.flags&256){d=lo(Error(t(423)),r),r=mv(i,r,c,a,d);break e}else if(c!==d){d=lo(Error(t(424)),r),r=mv(i,r,c,a,d);break e}else for(ri=Or(r.stateNode.containerInfo.firstChild),ii=r,qt=!0,Ci=null,a=Cm(r,null,c,a),r.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(io(),c===d){r=dr(i,r,a);break e}zn(i,r,c,a)}r=r.child}return r;case 5:return Im(r),i===null&&oh(r),c=r.type,d=r.pendingProps,m=i!==null?i.memoizedProps:null,w=d.children,ju(c,d)?w=null:m!==null&&ju(c,m)&&(r.flags|=32),dv(i,r),zn(i,r,w,a),r.child;case 6:return i===null&&oh(r),null;case 13:return vv(i,r,a);case 4:return ph(r,r.stateNode.containerInfo),c=r.pendingProps,i===null?r.child=ro(r,null,c,a):zn(i,r,c,a),r.child;case 11:return c=r.type,d=r.pendingProps,d=r.elementType===c?d:Ai(c,d),lv(i,r,c,d,a);case 7:return zn(i,r,r.pendingProps,a),r.child;case 8:return zn(i,r,r.pendingProps.children,a),r.child;case 12:return zn(i,r,r.pendingProps.children,a),r.child;case 10:e:{if(c=r.type._context,d=r.pendingProps,m=r.memoizedProps,w=d.value,Bt(Hl,c._currentValue),c._currentValue=w,m!==null)if(bi(m.value,w)){if(m.children===d.children&&!$n.current){r=dr(i,r,a);break e}}else for(m=r.child,m!==null&&(m.return=r);m!==null;){var I=m.dependencies;if(I!==null){w=m.child;for(var k=I.firstContext;k!==null;){if(k.context===c){if(m.tag===1){k=hr(-1,a&-a),k.tag=2;var ae=m.updateQueue;if(ae!==null){ae=ae.shared;var ye=ae.pending;ye===null?k.next=k:(k.next=ye.next,ye.next=k),ae.pending=k}}m.lanes|=a,k=m.alternate,k!==null&&(k.lanes|=a),hh(m.return,a,r),I.lanes|=a;break}k=k.next}}else if(m.tag===10)w=m.type===r.type?null:m.child;else if(m.tag===18){if(w=m.return,w===null)throw Error(t(341));w.lanes|=a,I=w.alternate,I!==null&&(I.lanes|=a),hh(w,a,r),w=m.sibling}else w=m.child;if(w!==null)w.return=m;else for(w=m;w!==null;){if(w===r){w=null;break}if(m=w.sibling,m!==null){m.return=w.return,w=m;break}w=w.return}m=w}zn(i,r,d.children,a),r=r.child}return r;case 9:return d=r.type,c=r.pendingProps.children,oo(r,a),d=di(d),c=c(d),r.flags|=1,zn(i,r,c,a),r.child;case 14:return c=r.type,d=Ai(c,r.pendingProps),d=Ai(c.type,d),cv(i,r,c,d,a);case 15:return uv(i,r,r.type,r.pendingProps,a);case 17:return c=r.type,d=r.pendingProps,d=r.elementType===c?d:Ai(c,d),Jl(i,r),r.tag=1,qn(c)?(i=!0,Ul(r)):i=!1,oo(r,a),tv(r,c,d),Ch(r,c,d,a),Lh(null,r,c,!0,i,a);case 19:return _v(i,r,a);case 22:return hv(i,r,a)}throw Error(t(156,r.tag))};function Vv(i,r){return vs(i,r)}function TS(i,r,a,c){this.tag=i,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(i,r,a,c){return new TS(i,r,a,c)}function jh(i){return i=i.prototype,!(!i||!i.isReactComponent)}function bS(i){if(typeof i=="function")return jh(i)?1:0;if(i!=null){if(i=i.$$typeof,i===K)return 11;if(i===j)return 14}return 2}function $r(i,r){var a=i.alternate;return a===null?(a=mi(i.tag,r,i.key,i.mode),a.elementType=i.elementType,a.type=i.type,a.stateNode=i.stateNode,a.alternate=i,i.alternate=a):(a.pendingProps=r,a.type=i.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=i.flags&14680064,a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,r=i.dependencies,a.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},a.sibling=i.sibling,a.index=i.index,a.ref=i.ref,a}function uc(i,r,a,c,d,m){var w=2;if(c=i,typeof i=="function")jh(i)&&(w=1);else if(typeof i=="string")w=5;else e:switch(i){case O:return Rs(a.children,d,m,r);case M:w=8,d|=8;break;case L:return i=mi(12,a,r,d|2),i.elementType=L,i.lanes=m,i;case q:return i=mi(13,a,r,d),i.elementType=q,i.lanes=m,i;case de:return i=mi(19,a,r,d),i.elementType=de,i.lanes=m,i;case Z:return hc(a,d,m,r);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case V:w=10;break e;case z:w=9;break e;case K:w=11;break e;case j:w=14;break e;case ue:w=16,c=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return r=mi(w,a,r,d),r.elementType=i,r.type=c,r.lanes=m,r}function Rs(i,r,a,c){return i=mi(7,i,c,r),i.lanes=a,i}function hc(i,r,a,c){return i=mi(22,i,c,r),i.elementType=Z,i.lanes=a,i.stateNode={isHidden:!1},i}function Qh(i,r,a){return i=mi(6,i,null,r),i.lanes=a,i}function Jh(i,r,a){return r=mi(4,i.children!==null?i.children:[],i.key,r),r.lanes=a,r.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},r}function CS(i,r,a,c,d){this.tag=r,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Tn(0),this.expirationTimes=Tn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tn(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function ed(i,r,a,c,d,m,w,I,k){return i=new CS(i,r,a,I,k),r===1?(r=1,m===!0&&(r|=8)):r=0,m=mi(3,null,null,r),i.current=m,m.stateNode=i,m.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},fh(m),i}function AS(i,r,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:P,key:c==null?null:""+c,children:i,containerInfo:r,implementation:a}}function Gv(i){if(!i)return kr;i=i._reactInternals;e:{if(kn(i)!==i||i.tag!==1)throw Error(t(170));var r=i;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(qn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(i.tag===1){var a=i.type;if(qn(a))return gm(i,a,r)}return r}function Wv(i,r,a,c,d,m,w,I,k){return i=ed(a,c,!0,i,d,m,w,I,k),i.context=Gv(null),a=i.current,c=Bn(),d=Xr(a),m=hr(c,d),m.callback=r??null,Hr(a,m,d),i.current.lanes=d,pt(i,d,c),jn(i,c),i}function dc(i,r,a,c){var d=r.current,m=Bn(),w=Xr(d);return a=Gv(a),r.context===null?r.context=a:r.pendingContext=a,r=hr(m,w),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Hr(d,r,w),i!==null&&(Li(i,d,w,m),Gl(i,d,w)),w}function fc(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function Xv(i,r){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var a=i.retryLane;i.retryLane=a!==0&&a<r?a:r}}function td(i,r){Xv(i,r),(i=i.alternate)&&Xv(i,r)}function RS(){return null}var Yv=typeof reportError=="function"?reportError:function(i){console.error(i)};function nd(i){this._internalRoot=i}pc.prototype.render=nd.prototype.render=function(i){var r=this._internalRoot;if(r===null)throw Error(t(409));dc(i,r,null,null)},pc.prototype.unmount=nd.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var r=i.containerInfo;bs(function(){dc(null,i,null,null)}),r[or]=null}};function pc(i){this._internalRoot=i}pc.prototype.unstable_scheduleHydration=function(i){if(i){var r=Ot();i={blockedOn:null,target:i,priority:r};for(var a=0;a<Dr.length&&r!==0&&r<Dr[a].priority;a++);Dr.splice(a,0,i),a===0&&Ip(i)}};function id(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function mc(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function $v(){}function PS(i,r,a,c,d){if(d){if(typeof c=="function"){var m=c;c=function(){var ae=fc(w);m.call(ae)}}var w=Wv(r,c,i,0,null,!1,!1,"",$v);return i._reactRootContainer=w,i[or]=w.current,ca(i.nodeType===8?i.parentNode:i),bs(),w}for(;d=i.lastChild;)i.removeChild(d);if(typeof c=="function"){var I=c;c=function(){var ae=fc(k);I.call(ae)}}var k=ed(i,0,!1,null,null,!1,!1,"",$v);return i._reactRootContainer=k,i[or]=k.current,ca(i.nodeType===8?i.parentNode:i),bs(function(){dc(r,k,a,c)}),k}function vc(i,r,a,c,d){var m=a._reactRootContainer;if(m){var w=m;if(typeof d=="function"){var I=d;d=function(){var k=fc(w);I.call(k)}}dc(r,w,i,d)}else w=PS(a,r,i,d,c);return fc(w)}It=function(i){switch(i.tag){case 3:var r=i.stateNode;if(r.current.memoizedState.isDehydrated){var a=Mt(r.pendingLanes);a!==0&&(Yn(r,a|1),jn(r,Qt()),(Tt&6)===0&&(ho=Qt()+500,zr()))}break;case 13:bs(function(){var c=ur(i,1);if(c!==null){var d=Bn();Li(c,i,1,d)}}),td(i,1)}},Ht=function(i){if(i.tag===13){var r=ur(i,134217728);if(r!==null){var a=Bn();Li(r,i,134217728,a)}td(i,134217728)}},wi=function(i){if(i.tag===13){var r=Xr(i),a=ur(i,r);if(a!==null){var c=Bn();Li(a,i,r,c)}td(i,r)}},Ot=function(){return mt},Ti=function(i,r){var a=mt;try{return mt=i,r()}finally{mt=a}},et=function(i,r,a){switch(r){case"input":if(Xt(i,a),r=a.name,a.type==="radio"&&r!=null){for(a=i;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<a.length;r++){var c=a[r];if(c!==i&&c.form===i.form){var d=Dl(c);if(!d)throw Error(t(90));Wt(c),Xt(c,d)}}}break;case"textarea":wn(i,a);break;case"select":r=a.value,r!=null&&Nt(i,!!a.multiple,r,!1)}},Ne=qh,_e=bs;var LS={usingClientEntryPoint:!1,Events:[da,Qs,Dl,me,Le,qh]},ba={findFiberByHostInstance:_s,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},IS={bundleType:ba.bundleType,version:ba.version,rendererPackageName:ba.rendererPackageName,rendererConfig:ba.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=ms(i),i===null?null:i.stateNode},findFiberByHostInstance:ba.findFiberByHostInstance||RS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var gc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gc.isDisabled&&gc.supportsFiber)try{te=gc.inject(IS),be=gc}catch{}}return Qn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=LS,Qn.createPortal=function(i,r){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!id(r))throw Error(t(200));return AS(i,r,null,a)},Qn.createRoot=function(i,r){if(!id(i))throw Error(t(299));var a=!1,c="",d=Yv;return r!=null&&(r.unstable_strictMode===!0&&(a=!0),r.identifierPrefix!==void 0&&(c=r.identifierPrefix),r.onRecoverableError!==void 0&&(d=r.onRecoverableError)),r=ed(i,1,!1,null,null,a,!1,c,d),i[or]=r.current,ca(i.nodeType===8?i.parentNode:i),new nd(r)},Qn.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var r=i._reactInternals;if(r===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=ms(r),i=i===null?null:i.stateNode,i},Qn.flushSync=function(i){return bs(i)},Qn.hydrate=function(i,r,a){if(!mc(r))throw Error(t(200));return vc(null,i,r,!0,a)},Qn.hydrateRoot=function(i,r,a){if(!id(i))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,d=!1,m="",w=Yv;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),r=Wv(r,null,i,1,a??null,d,!1,m,w),i[or]=r.current,ca(i),c)for(i=0;i<c.length;i++)a=c[i],d=a._getVersion,d=d(a._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[a,d]:r.mutableSourceEagerHydrationData.push(a,d);return new pc(r)},Qn.render=function(i,r,a){if(!mc(r))throw Error(t(200));return vc(null,i,r,!1,a)},Qn.unmountComponentAtNode=function(i){if(!mc(i))throw Error(t(40));return i._reactRootContainer?(bs(function(){vc(null,null,i,!1,function(){i._reactRootContainer=null,i[or]=null})}),!0):!1},Qn.unstable_batchedUpdates=qh,Qn.unstable_renderSubtreeIntoContainer=function(i,r,a,c){if(!mc(a))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return vc(i,r,a,!1,c)},Qn.version="18.3.1-next-f1338f8080-20240426",Qn}var tg;function VS(){if(tg)return od.exports;tg=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),od.exports=HS(),od.exports}var ng;function GS(){if(ng)return _c;ng=1;var n=VS();return _c.createRoot=n.createRoot,_c.hydrateRoot=n.hydrateRoot,_c}var WS=GS();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qf="185",XS=0,ig=1,YS=2,Xc=1,$S=2,Oa=3,us=0,Jn=1,yr=2,Sr=0,Do=1,rg=2,sg=3,og=4,qS=5,Us=100,ZS=101,KS=102,jS=103,QS=104,JS=200,eM=201,tM=202,nM=203,Vd=204,Gd=205,iM=206,rM=207,sM=208,oM=209,aM=210,lM=211,cM=212,uM=213,hM=214,Wd=0,Xd=1,Yd=2,ko=3,$d=4,qd=5,Zd=6,Kd=7,S0=0,dM=1,fM=2,tr=0,Zf=1,M0=2,w0=3,T0=4,b0=5,C0=6,A0=7,R0=300,zs=301,zo=302,cd=303,ud=304,fu=306,jd=1e3,Er=1001,Qd=1002,Rn=1003,pM=1004,xc=1005,fn=1006,hd=1007,rs=1008,yi=1009,P0=1010,L0=1011,Ja=1012,Kf=1013,ir=1014,Qi=1015,br=1016,jf=1017,Qf=1018,el=1020,I0=35902,D0=35899,N0=1021,U0=1022,Fi=1023,Cr=1026,Fs=1027,O0=1028,Jf=1029,Bs=1030,ep=1031,tp=1033,Yc=33776,$c=33777,qc=33778,Zc=33779,Jd=35840,ef=35841,tf=35842,nf=35843,rf=36196,sf=37492,of=37496,af=37488,lf=37489,eu=37490,cf=37491,uf=37808,hf=37809,df=37810,ff=37811,pf=37812,mf=37813,vf=37814,gf=37815,_f=37816,xf=37817,yf=37818,Ef=37819,Sf=37820,Mf=37821,wf=36492,Tf=36494,bf=36495,Cf=36283,Af=36284,tu=36285,Rf=36286,mM=3200,ag=0,vM=1,ns="",_i="srgb",tl="srgb-linear",nu="linear",Ft="srgb",po=7680,lg=519,gM=512,_M=513,xM=514,np=515,yM=516,EM=517,ip=518,SM=519,cg=35044,ug="300 es",Ji=2e3,iu=2001;function MM(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function nl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wM(){const n=nl("canvas");return n.style.display="block",n}const hg={};function dg(...n){const e="THREE."+n.shift();console.log(e,...n)}function F0(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function st(...n){n=F0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function wt(...n){n=F0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function No(...n){const e=n.join(" ");e in hg||(hg[e]=!0,st(...n))}function TM(n,e,t){return new Promise(function(s,o){function l(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}const bM={[Wd]:Xd,[Yd]:Zd,[$d]:Kd,[ko]:qd,[Xd]:Wd,[Zd]:Yd,[Kd]:$d,[qd]:ko};class Hs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){const s=this._listeners;if(s===void 0)return;const o=s[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const s=t[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fg=1234567;const za=Math.PI/180,il=180/Math.PI;function Go(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[s&255]+Un[s>>8&255]+Un[s>>16&255]+Un[s>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function rp(n,e){return(n%e+e)%e}function CM(n,e,t,s,o){return s+(n-e)*(o-s)/(t-e)}function AM(n,e,t){return n!==e?(t-n)/(e-n):0}function Ba(n,e,t){return(1-t)*n+t*e}function RM(n,e,t,s){return Ba(n,e,1-Math.exp(-t*s))}function PM(n,e=1){return e-Math.abs(rp(n,e*2)-e)}function LM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function IM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function DM(n,e){return n+Math.floor(Math.random()*(e-n+1))}function NM(n,e){return n+Math.random()*(e-n)}function UM(n){return n*(.5-Math.random())}function OM(n){n!==void 0&&(fg=n);let e=fg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function FM(n){return n*za}function kM(n){return n*il}function zM(n){return(n&n-1)===0&&n!==0}function BM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function HM(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function VM(n,e,t,s,o){const l=Math.cos,u=Math.sin,h=l(t/2),f=u(t/2),p=l((e+s)/2),v=u((e+s)/2),x=l((e-s)/2),g=u((e-s)/2),E=l((s-e)/2),T=u((s-e)/2);switch(o){case"XYX":n.set(h*v,f*x,f*g,h*p);break;case"YZY":n.set(f*g,h*v,f*x,h*p);break;case"ZXZ":n.set(f*x,f*g,h*v,h*p);break;case"XZX":n.set(h*v,f*T,f*E,h*p);break;case"YXY":n.set(f*E,h*v,f*T,h*p);break;case"ZYZ":n.set(f*T,f*E,h*v,h*p);break;default:st("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Ro(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const gt={DEG2RAD:za,RAD2DEG:il,generateUUID:Go,clamp:yt,euclideanModulo:rp,mapLinear:CM,inverseLerp:AM,lerp:Ba,damp:RM,pingpong:PM,smoothstep:LM,smootherstep:IM,randInt:DM,randFloat:NM,randFloatSpread:UM,seededRandom:OM,degToRad:FM,radToDeg:kM,isPowerOfTwo:zM,ceilPowerOfTwo:BM,floorPowerOfTwo:HM,setQuaternionFromProperEuler:VM,normalize:Hn,denormalize:Ro},bp=class bp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(yt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*s-u*o+e.x,this.y=l*o+u*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bp.prototype.isVector2=!0;let Et=bp;class Hi{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,u,h){let f=s[o+0],p=s[o+1],v=s[o+2],x=s[o+3],g=l[u+0],E=l[u+1],T=l[u+2],C=l[u+3];if(x!==C||f!==g||p!==E||v!==T){let _=f*g+p*E+v*T+x*C;_<0&&(g=-g,E=-E,T=-T,C=-C,_=-_);let y=1-h;if(_<.9995){const U=Math.acos(_),F=Math.sin(U);y=Math.sin(y*U)/F,h=Math.sin(h*U)/F,f=f*y+g*h,p=p*y+E*h,v=v*y+T*h,x=x*y+C*h}else{f=f*y+g*h,p=p*y+E*h,v=v*y+T*h,x=x*y+C*h;const U=1/Math.sqrt(f*f+p*p+v*v+x*x);f*=U,p*=U,v*=U,x*=U}}e[t]=f,e[t+1]=p,e[t+2]=v,e[t+3]=x}static multiplyQuaternionsFlat(e,t,s,o,l,u){const h=s[o],f=s[o+1],p=s[o+2],v=s[o+3],x=l[u],g=l[u+1],E=l[u+2],T=l[u+3];return e[t]=h*T+v*x+f*E-p*g,e[t+1]=f*T+v*g+p*x-h*E,e[t+2]=p*T+v*E+h*g-f*x,e[t+3]=v*T-h*x-f*g-p*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,o=e._y,l=e._z,u=e._order,h=Math.cos,f=Math.sin,p=h(s/2),v=h(o/2),x=h(l/2),g=f(s/2),E=f(o/2),T=f(l/2);switch(u){case"XYZ":this._x=g*v*x+p*E*T,this._y=p*E*x-g*v*T,this._z=p*v*T+g*E*x,this._w=p*v*x-g*E*T;break;case"YXZ":this._x=g*v*x+p*E*T,this._y=p*E*x-g*v*T,this._z=p*v*T-g*E*x,this._w=p*v*x+g*E*T;break;case"ZXY":this._x=g*v*x-p*E*T,this._y=p*E*x+g*v*T,this._z=p*v*T+g*E*x,this._w=p*v*x-g*E*T;break;case"ZYX":this._x=g*v*x-p*E*T,this._y=p*E*x+g*v*T,this._z=p*v*T-g*E*x,this._w=p*v*x+g*E*T;break;case"YZX":this._x=g*v*x+p*E*T,this._y=p*E*x+g*v*T,this._z=p*v*T-g*E*x,this._w=p*v*x-g*E*T;break;case"XZY":this._x=g*v*x-p*E*T,this._y=p*E*x-g*v*T,this._z=p*v*T+g*E*x,this._w=p*v*x+g*E*T;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],o=t[4],l=t[8],u=t[1],h=t[5],f=t[9],p=t[2],v=t[6],x=t[10],g=s+h+x;if(g>0){const E=.5/Math.sqrt(g+1);this._w=.25/E,this._x=(v-f)*E,this._y=(l-p)*E,this._z=(u-o)*E}else if(s>h&&s>x){const E=2*Math.sqrt(1+s-h-x);this._w=(v-f)/E,this._x=.25*E,this._y=(o+u)/E,this._z=(l+p)/E}else if(h>x){const E=2*Math.sqrt(1+h-s-x);this._w=(l-p)/E,this._x=(o+u)/E,this._y=.25*E,this._z=(f+v)/E}else{const E=2*Math.sqrt(1+x-s-h);this._w=(u-o)/E,this._x=(l+p)/E,this._y=(f+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,o=e._y,l=e._z,u=e._w,h=t._x,f=t._y,p=t._z,v=t._w;return this._x=s*v+u*h+o*p-l*f,this._y=o*v+u*f+l*h-s*p,this._z=l*v+u*p+s*f-o*h,this._w=u*v-s*h-o*f-l*p,this._onChangeCallback(),this}slerp(e,t){let s=e._x,o=e._y,l=e._z,u=e._w,h=this.dot(e);h<0&&(s=-s,o=-o,l=-l,u=-u,h=-h);let f=1-t;if(h<.9995){const p=Math.acos(h),v=Math.sin(p);f=Math.sin(f*p)/v,t=Math.sin(t*p)/v,this._x=this._x*f+s*t,this._y=this._y*f+o*t,this._z=this._z*f+l*t,this._w=this._w*f+u*t,this._onChangeCallback()}else this._x=this._x*f+s*t,this._y=this._y*f+o*t,this._z=this._z*f+l*t,this._w=this._w*f+u*t,this.normalize();return this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Cp=class Cp{constructor(e=0,t=0,s=0){this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,s=this.y,o=this.z,l=e.x,u=e.y,h=e.z,f=e.w,p=2*(u*o-h*s),v=2*(h*t-l*o),x=2*(l*s-u*t);return this.x=t+f*p+u*x-h*v,this.y=s+f*v+h*p-l*x,this.z=o+f*x+l*v-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,o=e.y,l=e.z,u=t.x,h=t.y,f=t.z;return this.x=o*f-l*h,this.y=l*u-s*f,this.z=s*h-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return dd.copy(this).projectOnVector(e),this.sub(dd)}reflect(e){return this.sub(dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(yt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cp.prototype.isVector3=!0;let $=Cp;const dd=new $,pg=new Hi,Ap=class Ap{constructor(e,t,s,o,l,u,h,f,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,h,f,p)}set(e,t,s,o,l,u,h,f,p){const v=this.elements;return v[0]=e,v[1]=o,v[2]=h,v[3]=t,v[4]=l,v[5]=f,v[6]=s,v[7]=u,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],h=s[3],f=s[6],p=s[1],v=s[4],x=s[7],g=s[2],E=s[5],T=s[8],C=o[0],_=o[3],y=o[6],U=o[1],F=o[4],A=o[7],D=o[2],P=o[5],O=o[8];return l[0]=u*C+h*U+f*D,l[3]=u*_+h*F+f*P,l[6]=u*y+h*A+f*O,l[1]=p*C+v*U+x*D,l[4]=p*_+v*F+x*P,l[7]=p*y+v*A+x*O,l[2]=g*C+E*U+T*D,l[5]=g*_+E*F+T*P,l[8]=g*y+E*A+T*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],p=e[7],v=e[8];return t*u*v-t*h*p-s*l*v+s*h*f+o*l*p-o*u*f}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],p=e[7],v=e[8],x=v*u-h*p,g=h*f-v*l,E=p*l-u*f,T=t*x+s*g+o*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=x*C,e[1]=(o*p-v*s)*C,e[2]=(h*s-o*u)*C,e[3]=g*C,e[4]=(v*t-o*f)*C,e[5]=(o*l-h*t)*C,e[6]=E*C,e[7]=(s*f-p*t)*C,e[8]=(u*t-s*l)*C,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,u,h){const f=Math.cos(l),p=Math.sin(l);return this.set(s*f,s*p,-s*(f*u+p*h)+u+e,-o*p,o*f,-o*(-p*u+f*h)+h+t,0,0,1),this}scale(e,t){return No("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fd.makeScale(e,t)),this}rotate(e){return No("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fd.makeRotation(-e)),this}translate(e,t){return No("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ap.prototype.isMatrix3=!0;let ht=Ap;const fd=new ht,mg=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vg=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function GM(){const n={enabled:!0,workingColorSpace:tl,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Ft&&(o.r=Mr(o.r),o.g=Mr(o.g),o.b=Mr(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ft&&(o.r=Uo(o.r),o.g=Uo(o.g),o.b=Uo(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ns?nu:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[l].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,l){return No("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,l)},toWorkingColorSpace:function(o,l){return No("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,l)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return n.define({[tl]:{primaries:e,whitePoint:s,transfer:nu,toXYZ:mg,fromXYZ:vg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:e,whitePoint:s,transfer:Ft,toXYZ:mg,fromXYZ:vg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),n}const xt=GM();function Mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let mo;class WM{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{mo===void 0&&(mo=nl("canvas")),mo.width=e.width,mo.height=e.height;const o=mo.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),s=mo}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=nl("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=Mr(l[u]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(Mr(t[s]/255)*255):t[s]=Mr(t[s]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let XM=0;class sp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:XM++}),this.uuid=Go(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,h=o.length;u<h;u++)o[u].isDataTexture?l.push(pd(o[u].image)):l.push(pd(o[u]))}else l=pd(o);s.url=l}return t||(e.images[this.uuid]=s),s}}function pd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?WM.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}let YM=0;const md=new $;class Mn extends Hs{constructor(e=Mn.DEFAULT_IMAGE,t=Mn.DEFAULT_MAPPING,s=Er,o=Er,l=fn,u=rs,h=Fi,f=yi,p=Mn.DEFAULT_ANISOTROPY,v=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:YM++}),this.uuid=Go(),this.name="",this.source=new sp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=f,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(md).x}get height(){return this.source.getSize(md).y}get depth(){return this.source.getSize(md).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const s=e[t];if(s===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&s&&o.isVector2&&s.isVector2||o&&s&&o.isVector3&&s.isVector3||o&&s&&o.isMatrix3&&s.isMatrix3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==R0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jd:e.x=e.x-Math.floor(e.x);break;case Er:e.x=e.x<0?0:1;break;case Qd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jd:e.y=e.y-Math.floor(e.y);break;case Er:e.y=e.y<0?0:1;break;case Qd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=R0;Mn.DEFAULT_ANISOTROPY=1;const Rp=class Rp{constructor(e=0,t=0,s=0,o=1){this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*s+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*s+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*s+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*s+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l;const f=e.elements,p=f[0],v=f[4],x=f[8],g=f[1],E=f[5],T=f[9],C=f[2],_=f[6],y=f[10];if(Math.abs(v-g)<.01&&Math.abs(x-C)<.01&&Math.abs(T-_)<.01){if(Math.abs(v+g)<.1&&Math.abs(x+C)<.1&&Math.abs(T+_)<.1&&Math.abs(p+E+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const F=(p+1)/2,A=(E+1)/2,D=(y+1)/2,P=(v+g)/4,O=(x+C)/4,M=(T+_)/4;return F>A&&F>D?F<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(F),o=P/s,l=O/s):A>D?A<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(A),s=P/o,l=M/o):D<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(D),s=O/l,o=M/l),this.set(s,o,l,t),this}let U=Math.sqrt((_-T)*(_-T)+(x-C)*(x-C)+(g-v)*(g-v));return Math.abs(U)<.001&&(U=1),this.x=(_-T)/U,this.y=(x-C)/U,this.z=(g-v)/U,this.w=Math.acos((p+E+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rp.prototype.isVector4=!0;let sn=Rp;class $M extends Hs{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];const o={width:e,height:t,depth:s.depth},l=new Mn(o),u=s.count;for(let h=0;h<u;h++)this.textures[h]=l.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=s,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new sp(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends $M{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class k0 extends Mn{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qM extends Mn{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const du=class du{constructor(e,t,s,o,l,u,h,f,p,v,x,g,E,T,C,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,h,f,p,v,x,g,E,T,C,_)}set(e,t,s,o,l,u,h,f,p,v,x,g,E,T,C,_){const y=this.elements;return y[0]=e,y[4]=t,y[8]=s,y[12]=o,y[1]=l,y[5]=u,y[9]=h,y[13]=f,y[2]=p,y[6]=v,y[10]=x,y[14]=g,y[3]=E,y[7]=T,y[11]=C,y[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new du().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,s=e.elements,o=1/vo.setFromMatrixColumn(e,0).length(),l=1/vo.setFromMatrixColumn(e,1).length(),u=1/vo.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*u,t[9]=s[9]*u,t[10]=s[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,o=e.y,l=e.z,u=Math.cos(s),h=Math.sin(s),f=Math.cos(o),p=Math.sin(o),v=Math.cos(l),x=Math.sin(l);if(e.order==="XYZ"){const g=u*v,E=u*x,T=h*v,C=h*x;t[0]=f*v,t[4]=-f*x,t[8]=p,t[1]=E+T*p,t[5]=g-C*p,t[9]=-h*f,t[2]=C-g*p,t[6]=T+E*p,t[10]=u*f}else if(e.order==="YXZ"){const g=f*v,E=f*x,T=p*v,C=p*x;t[0]=g+C*h,t[4]=T*h-E,t[8]=u*p,t[1]=u*x,t[5]=u*v,t[9]=-h,t[2]=E*h-T,t[6]=C+g*h,t[10]=u*f}else if(e.order==="ZXY"){const g=f*v,E=f*x,T=p*v,C=p*x;t[0]=g-C*h,t[4]=-u*x,t[8]=T+E*h,t[1]=E+T*h,t[5]=u*v,t[9]=C-g*h,t[2]=-u*p,t[6]=h,t[10]=u*f}else if(e.order==="ZYX"){const g=u*v,E=u*x,T=h*v,C=h*x;t[0]=f*v,t[4]=T*p-E,t[8]=g*p+C,t[1]=f*x,t[5]=C*p+g,t[9]=E*p-T,t[2]=-p,t[6]=h*f,t[10]=u*f}else if(e.order==="YZX"){const g=u*f,E=u*p,T=h*f,C=h*p;t[0]=f*v,t[4]=C-g*x,t[8]=T*x+E,t[1]=x,t[5]=u*v,t[9]=-h*v,t[2]=-p*v,t[6]=E*x+T,t[10]=g-C*x}else if(e.order==="XZY"){const g=u*f,E=u*p,T=h*f,C=h*p;t[0]=f*v,t[4]=-x,t[8]=p*v,t[1]=g*x+C,t[5]=u*v,t[9]=E*x-T,t[2]=T*x-E,t[6]=h*v,t[10]=C*x+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ZM,e,KM)}lookAt(e,t,s){const o=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Zr.crossVectors(s,oi),Zr.lengthSq()===0&&(Math.abs(s.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Zr.crossVectors(s,oi)),Zr.normalize(),yc.crossVectors(oi,Zr),o[0]=Zr.x,o[4]=yc.x,o[8]=oi.x,o[1]=Zr.y,o[5]=yc.y,o[9]=oi.y,o[2]=Zr.z,o[6]=yc.z,o[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],h=s[4],f=s[8],p=s[12],v=s[1],x=s[5],g=s[9],E=s[13],T=s[2],C=s[6],_=s[10],y=s[14],U=s[3],F=s[7],A=s[11],D=s[15],P=o[0],O=o[4],M=o[8],L=o[12],V=o[1],z=o[5],K=o[9],q=o[13],de=o[2],j=o[6],ue=o[10],Z=o[14],X=o[3],le=o[7],ce=o[11],N=o[15];return l[0]=u*P+h*V+f*de+p*X,l[4]=u*O+h*z+f*j+p*le,l[8]=u*M+h*K+f*ue+p*ce,l[12]=u*L+h*q+f*Z+p*N,l[1]=v*P+x*V+g*de+E*X,l[5]=v*O+x*z+g*j+E*le,l[9]=v*M+x*K+g*ue+E*ce,l[13]=v*L+x*q+g*Z+E*N,l[2]=T*P+C*V+_*de+y*X,l[6]=T*O+C*z+_*j+y*le,l[10]=T*M+C*K+_*ue+y*ce,l[14]=T*L+C*q+_*Z+y*N,l[3]=U*P+F*V+A*de+D*X,l[7]=U*O+F*z+A*j+D*le,l[11]=U*M+F*K+A*ue+D*ce,l[15]=U*L+F*q+A*Z+D*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],u=e[1],h=e[5],f=e[9],p=e[13],v=e[2],x=e[6],g=e[10],E=e[14],T=e[3],C=e[7],_=e[11],y=e[15],U=f*E-p*g,F=h*E-p*x,A=h*g-f*x,D=u*E-p*v,P=u*g-f*v,O=u*x-h*v;return t*(C*U-_*F+y*A)-s*(T*U-_*D+y*P)+o*(T*F-C*D+y*O)-l*(T*A-C*P+_*O)}determinantAffine(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[1],u=e[5],h=e[9],f=e[2],p=e[6],v=e[10];return t*(u*v-h*p)-s*(l*v-h*f)+o*(l*p-u*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],p=e[7],v=e[8],x=e[9],g=e[10],E=e[11],T=e[12],C=e[13],_=e[14],y=e[15],U=t*h-s*u,F=t*f-o*u,A=t*p-l*u,D=s*f-o*h,P=s*p-l*h,O=o*p-l*f,M=v*C-x*T,L=v*_-g*T,V=v*y-E*T,z=x*_-g*C,K=x*y-E*C,q=g*y-E*_,de=U*q-F*K+A*z+D*V-P*L+O*M;if(de===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/de;return e[0]=(h*q-f*K+p*z)*j,e[1]=(o*K-s*q-l*z)*j,e[2]=(C*O-_*P+y*D)*j,e[3]=(g*P-x*O-E*D)*j,e[4]=(f*V-u*q-p*L)*j,e[5]=(t*q-o*V+l*L)*j,e[6]=(_*A-T*O-y*F)*j,e[7]=(v*O-g*A+E*F)*j,e[8]=(u*K-h*V+p*M)*j,e[9]=(s*V-t*K-l*M)*j,e[10]=(T*P-C*A+y*U)*j,e[11]=(x*A-v*P-E*U)*j,e[12]=(h*L-u*z-f*M)*j,e[13]=(t*z-s*L+o*M)*j,e[14]=(C*F-T*D-_*U)*j,e[15]=(v*D-x*F+g*U)*j,this}scale(e){const t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),o=Math.sin(t),l=1-s,u=e.x,h=e.y,f=e.z,p=l*u,v=l*h;return this.set(p*u+s,p*h-o*f,p*f+o*h,0,p*h+o*f,v*h+s,v*f-o*u,0,p*f-o*h,v*f+o*u,l*f*f+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,u){return this.set(1,s,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){const o=this.elements,l=t._x,u=t._y,h=t._z,f=t._w,p=l+l,v=u+u,x=h+h,g=l*p,E=l*v,T=l*x,C=u*v,_=u*x,y=h*x,U=f*p,F=f*v,A=f*x,D=s.x,P=s.y,O=s.z;return o[0]=(1-(C+y))*D,o[1]=(E+A)*D,o[2]=(T-F)*D,o[3]=0,o[4]=(E-A)*P,o[5]=(1-(g+y))*P,o[6]=(_+U)*P,o[7]=0,o[8]=(T+F)*O,o[9]=(_-U)*O,o[10]=(1-(g+C))*O,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return s.set(1,1,1),t.identity(),this;let u=vo.set(o[0],o[1],o[2]).length();const h=vo.set(o[4],o[5],o[6]).length(),f=vo.set(o[8],o[9],o[10]).length();l<0&&(u=-u),Ii.copy(this);const p=1/u,v=1/h,x=1/f;return Ii.elements[0]*=p,Ii.elements[1]*=p,Ii.elements[2]*=p,Ii.elements[4]*=v,Ii.elements[5]*=v,Ii.elements[6]*=v,Ii.elements[8]*=x,Ii.elements[9]*=x,Ii.elements[10]*=x,t.setFromRotationMatrix(Ii),s.x=u,s.y=h,s.z=f,this}makePerspective(e,t,s,o,l,u,h=Ji,f=!1){const p=this.elements,v=2*l/(t-e),x=2*l/(s-o),g=(t+e)/(t-e),E=(s+o)/(s-o);let T,C;if(f)T=l/(u-l),C=u*l/(u-l);else if(h===Ji)T=-(u+l)/(u-l),C=-2*u*l/(u-l);else if(h===iu)T=-u/(u-l),C=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=x,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,s,o,l,u,h=Ji,f=!1){const p=this.elements,v=2/(t-e),x=2/(s-o),g=-(t+e)/(t-e),E=-(s+o)/(s-o);let T,C;if(f)T=1/(u-l),C=u/(u-l);else if(h===Ji)T=-2/(u-l),C=-(u+l)/(u-l);else if(h===iu)T=-1/(u-l),C=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=x,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=T,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}};du.prototype.isMatrix4=!0;let Kt=du;const vo=new $,Ii=new Kt,ZM=new $(0,0,0),KM=new $(1,1,1),Zr=new $,yc=new $,oi=new $,gg=new Kt,_g=new Hi;class Ar{constructor(e=0,t=0,s=0,o=Ar.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const o=e.elements,l=o[0],u=o[4],h=o[8],f=o[1],p=o[5],v=o[9],x=o[2],g=o[6],E=o[10];switch(t){case"XYZ":this._y=Math.asin(yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-x,l),this._z=0);break;case"ZXY":this._x=Math.asin(yt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-x,E),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-yt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(g,E),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-x,l)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(h,l)):(this._x=Math.atan2(-v,E),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return gg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gg,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _g.setFromEuler(this),this.setFromQuaternion(_g,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ar.DEFAULT_ORDER="XYZ";class op{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jM=0;const xg=new $,go=new Hi,pr=new Kt,Ec=new $,Aa=new $,QM=new $,JM=new Hi,yg=new $(1,0,0),Eg=new $(0,1,0),Sg=new $(0,0,1),Mg={type:"added"},ew={type:"removed"},_o={type:"childadded",child:null},vd={type:"childremoved",child:null};class Wn extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=Go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wn.DEFAULT_UP.clone();const e=new $,t=new Ar,s=new Hi,o=new $(1,1,1);function l(){s.setFromEuler(t,!1)}function u(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ht}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new op,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.multiply(go),this}rotateOnWorldAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.premultiply(go),this}rotateX(e){return this.rotateOnAxis(yg,e)}rotateY(e){return this.rotateOnAxis(Eg,e)}rotateZ(e){return this.rotateOnAxis(Sg,e)}translateOnAxis(e,t){return xg.copy(e).applyQuaternion(this.quaternion),this.position.add(xg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yg,e)}translateY(e){return this.translateOnAxis(Eg,e)}translateZ(e){return this.translateOnAxis(Sg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Ec.copy(e):Ec.set(e,t,s);const o=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(Aa,Ec,this.up):pr.lookAt(Ec,Aa,this.up),this.quaternion.setFromRotationMatrix(pr),o&&(pr.extractRotation(o.matrixWorld),go.setFromRotationMatrix(pr),this.quaternion.premultiply(go.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mg),_o.child=e,this.dispatchEvent(_o),_o.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ew),vd.child=e,this.dispatchEvent(vd),vd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mg),_o.child=e,this.dispatchEvent(_o),_o.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){const u=this.children[s].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,QM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,JM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,s=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*s-l[8]*o,l[13]+=s-l[1]*t-l[5]*s-l[9]*o,l[14]+=o-l[2]*t-l[6]*s-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t,s=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),t===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0,s)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),this.static!==!1&&(o.static=this.static),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const f=h.shapes;if(Array.isArray(f))for(let p=0,v=f.length;p<v;p++){const x=f[p];l(e.shapes,x)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let f=0,p=this.material.length;f<p;f++)h.push(l(e.materials,this.material[f]));o.material=h}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const f=this.animations[h];o.animations.push(l(e.animations,f))}}if(t){const h=u(e.geometries),f=u(e.materials),p=u(e.textures),v=u(e.images),x=u(e.shapes),g=u(e.skeletons),E=u(e.animations),T=u(e.nodes);h.length>0&&(s.geometries=h),f.length>0&&(s.materials=f),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),x.length>0&&(s.shapes=x),g.length>0&&(s.skeletons=g),E.length>0&&(s.animations=E),T.length>0&&(s.nodes=T)}return s.object=o,s;function u(h){const f=[];for(const p in h){const v=h[p];delete v.metadata,f.push(v)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}}Wn.DEFAULT_UP=new $(0,1,0);Wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ks extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tw={type:"move"};class gd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ks,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ks,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ks,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,u=null;const h=this._targetRay,f=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const C of e.hand.values()){const _=t.getJointPose(C,s),y=this._getHandJoint(p,C);_!==null&&(y.matrix.fromArray(_.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=_.radius),y.visible=_!==null}const v=p.joints["index-finger-tip"],x=p.joints["thumb-tip"],g=v.position.distanceTo(x.position),E=.02,T=.005;p.inputState.pinching&&g>E+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&g<=E-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(tw)))}return h!==null&&(h.visible=o!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new ks;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kr={h:0,s:0,l:0},Sc={h:0,s:0,l:0};function _d(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Pt{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,s,o=xt.workingColorSpace){return this.r=e,this.g=t,this.b=s,xt.colorSpaceToWorking(this,o),this}setHSL(e,t,s,o=xt.workingColorSpace){if(e=rp(e,1),t=yt(t,0,1),s=yt(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,u=2*s-l;this.r=_d(u,l,e+1/3),this.g=_d(u,l,e),this.b=_d(u,l,e-1/3)}return xt.colorSpaceToWorking(this,o),this}setStyle(e,t=_i){function s(l){l!==void 0&&parseFloat(l)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],h=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_i){const s=z0[e.toLowerCase()];return s!==void 0?this.setHex(s,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}copyLinearToSRGB(e){return this.r=Uo(e.r),this.g=Uo(e.g),this.b=Uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return xt.workingToColorSpace(On.copy(this),e),Math.round(yt(On.r*255,0,255))*65536+Math.round(yt(On.g*255,0,255))*256+Math.round(yt(On.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(On.copy(this),t);const s=On.r,o=On.g,l=On.b,u=Math.max(s,o,l),h=Math.min(s,o,l);let f,p;const v=(h+u)/2;if(h===u)f=0,p=0;else{const x=u-h;switch(p=v<=.5?x/(u+h):x/(2-u-h),u){case s:f=(o-l)/x+(o<l?6:0);break;case o:f=(l-s)/x+2;break;case l:f=(s-o)/x+4;break}f/=6}return e.h=f,e.s=p,e.l=v,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=_i){xt.workingToColorSpace(On.copy(this),e);const t=On.r,s=On.g,o=On.b;return e!==_i?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,t,s){return this.getHSL(Kr),this.setHSL(Kr.h+e,Kr.s+t,Kr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Kr),e.getHSL(Sc);const s=Ba(Kr.h,Sc.h,t),o=Ba(Kr.s,Sc.s,t),l=Ba(Kr.l,Sc.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Pt;Pt.NAMES=z0;class Pf extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ar,this.environmentIntensity=1,this.environmentRotation=new Ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Di=new $,mr=new $,xd=new $,vr=new $,xo=new $,yo=new $,wg=new $,yd=new $,Ed=new $,Sd=new $,Md=new sn,wd=new sn,Td=new sn;class Oi{constructor(e=new $,t=new $,s=new $){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),Di.subVectors(e,t),o.cross(Di);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){Di.subVectors(o,t),mr.subVectors(s,t),xd.subVectors(e,t);const u=Di.dot(Di),h=Di.dot(mr),f=Di.dot(xd),p=mr.dot(mr),v=mr.dot(xd),x=u*p-h*h;if(x===0)return l.set(0,0,0),null;const g=1/x,E=(p*f-h*v)*g,T=(u*v-h*f)*g;return l.set(1-E-T,T,E)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,vr)===null?!1:vr.x>=0&&vr.y>=0&&vr.x+vr.y<=1}static getInterpolation(e,t,s,o,l,u,h,f){return this.getBarycoord(e,t,s,o,vr)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,vr.x),f.addScaledVector(u,vr.y),f.addScaledVector(h,vr.z),f)}static getInterpolatedAttribute(e,t,s,o,l,u){return Md.setScalar(0),wd.setScalar(0),Td.setScalar(0),Md.fromBufferAttribute(e,t),wd.fromBufferAttribute(e,s),Td.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Md,l.x),u.addScaledVector(wd,l.y),u.addScaledVector(Td,l.z),u}static isFrontFacing(e,t,s,o){return Di.subVectors(s,t),mr.subVectors(e,t),Di.cross(mr).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Di.cross(mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Oi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return Oi.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return Oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,o=this.b,l=this.c;let u,h;xo.subVectors(o,s),yo.subVectors(l,s),yd.subVectors(e,s);const f=xo.dot(yd),p=yo.dot(yd);if(f<=0&&p<=0)return t.copy(s);Ed.subVectors(e,o);const v=xo.dot(Ed),x=yo.dot(Ed);if(v>=0&&x<=v)return t.copy(o);const g=f*x-v*p;if(g<=0&&f>=0&&v<=0)return u=f/(f-v),t.copy(s).addScaledVector(xo,u);Sd.subVectors(e,l);const E=xo.dot(Sd),T=yo.dot(Sd);if(T>=0&&E<=T)return t.copy(l);const C=E*p-f*T;if(C<=0&&p>=0&&T<=0)return h=p/(p-T),t.copy(s).addScaledVector(yo,h);const _=v*T-E*x;if(_<=0&&x-v>=0&&E-T>=0)return wg.subVectors(l,o),h=(x-v)/(x-v+(E-T)),t.copy(o).addScaledVector(wg,h);const y=1/(_+C+g);return u=C*y,h=g*y,t.copy(s).addScaledVector(xo,u).addScaledVector(yo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Wo{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,h=l.count;u<h;u++)e.isMesh===!0?e.getVertexPosition(u,Ni):Ni.fromBufferAttribute(l,u),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Mc.copy(s.boundingBox)),Mc.applyMatrix4(e.matrixWorld),this.union(Mc)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ra),wc.subVectors(this.max,Ra),Eo.subVectors(e.a,Ra),So.subVectors(e.b,Ra),Mo.subVectors(e.c,Ra),jr.subVectors(So,Eo),Qr.subVectors(Mo,So),Ps.subVectors(Eo,Mo);let t=[0,-jr.z,jr.y,0,-Qr.z,Qr.y,0,-Ps.z,Ps.y,jr.z,0,-jr.x,Qr.z,0,-Qr.x,Ps.z,0,-Ps.x,-jr.y,jr.x,0,-Qr.y,Qr.x,0,-Ps.y,Ps.x,0];return!bd(t,Eo,So,Mo,wc)||(t=[1,0,0,0,1,0,0,0,1],!bd(t,Eo,So,Mo,wc))?!1:(Tc.crossVectors(jr,Qr),t=[Tc.x,Tc.y,Tc.z],bd(t,Eo,So,Mo,wc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gr=[new $,new $,new $,new $,new $,new $,new $,new $],Ni=new $,Mc=new Wo,Eo=new $,So=new $,Mo=new $,jr=new $,Qr=new $,Ps=new $,Ra=new $,wc=new $,Tc=new $,Ls=new $;function bd(n,e,t,s,o){for(let l=0,u=n.length-3;l<=u;l+=3){Ls.fromArray(n,l);const h=o.x*Math.abs(Ls.x)+o.y*Math.abs(Ls.y)+o.z*Math.abs(Ls.z),f=e.dot(Ls),p=t.dot(Ls),v=s.dot(Ls);if(Math.max(-Math.max(f,p,v),Math.min(f,p,v))>h)return!1}return!0}const cn=new $,bc=new Et;let nw=0;class nr extends Hs{constructor(e,t,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=cg,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix3(e),this.setXY(t,bc.x,bc.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=Ro(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Hn(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ro(t,this.array)),t}setX(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ro(t,this.array)),t}setY(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ro(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ro(t,this.array)),t}setW(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),s=Hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),s=Hn(s,this.array),o=Hn(o,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),s=Hn(s,this.array),o=Hn(o,this.array),l=Hn(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cg&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class B0 extends nr{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class H0 extends nr{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class Ei extends nr{constructor(e,t,s){super(new Float32Array(e),t,s)}}const iw=new Wo,Pa=new $,Cd=new $;class ap{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):iw.setFromPoints(e).getCenter(s);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);const t=Pa.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(Pa,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(Cd)),this.expandByPoint(Pa.copy(e.center).sub(Cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let rw=0;const vi=new Kt,Ad=new Wn,wo=new $,ai=new Wo,La=new Wo,xn=new $;class rr extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rw++}),this.uuid=Go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(MM(e)?H0:B0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new ht().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,s){return vi.makeTranslation(e,t,s),this.applyMatrix4(vi),this}scale(e,t,s){return vi.makeScale(e,t,s),this.applyMatrix4(vi),this}lookAt(e){return Ad.lookAt(e),Ad.updateMatrix(),this.applyMatrix4(Ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];s.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Ei(s,3))}else{const s=Math.min(e.length,t.count);for(let o=0;o<s;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];ai.setFromBufferAttribute(l),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ap);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const s=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const h=t[l];La.setFromBufferAttribute(h),this.morphTargetsRelative?(xn.addVectors(ai.min,La.min),ai.expandByPoint(xn),xn.addVectors(ai.max,La.max),ai.expandByPoint(xn)):(ai.expandByPoint(La.min),ai.expandByPoint(La.max))}ai.getCenter(s);let o=0;for(let l=0,u=e.count;l<u;l++)xn.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(xn));if(t)for(let l=0,u=t.length;l<u;l++){const h=t[l],f=this.morphTargetsRelative;for(let p=0,v=h.count;p<v;p++)xn.fromBufferAttribute(h,p),f&&(wo.fromBufferAttribute(e,p),xn.add(wo)),o=Math.max(o,s.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==s.count)&&(u=new nr(new Float32Array(4*s.count),4),this.setAttribute("tangent",u));const h=[],f=[];for(let M=0;M<s.count;M++)h[M]=new $,f[M]=new $;const p=new $,v=new $,x=new $,g=new Et,E=new Et,T=new Et,C=new $,_=new $;function y(M,L,V){p.fromBufferAttribute(s,M),v.fromBufferAttribute(s,L),x.fromBufferAttribute(s,V),g.fromBufferAttribute(l,M),E.fromBufferAttribute(l,L),T.fromBufferAttribute(l,V),v.sub(p),x.sub(p),E.sub(g),T.sub(g);const z=1/(E.x*T.y-T.x*E.y);isFinite(z)&&(C.copy(v).multiplyScalar(T.y).addScaledVector(x,-E.y).multiplyScalar(z),_.copy(x).multiplyScalar(E.x).addScaledVector(v,-T.x).multiplyScalar(z),h[M].add(C),h[L].add(C),h[V].add(C),f[M].add(_),f[L].add(_),f[V].add(_))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let M=0,L=U.length;M<L;++M){const V=U[M],z=V.start,K=V.count;for(let q=z,de=z+K;q<de;q+=3)y(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const F=new $,A=new $,D=new $,P=new $;function O(M){D.fromBufferAttribute(o,M),P.copy(D);const L=h[M];F.copy(L),F.sub(D.multiplyScalar(D.dot(L))).normalize(),A.crossVectors(P,L);const z=A.dot(f[M])<0?-1:1;u.setXYZW(M,F.x,F.y,F.z,z)}for(let M=0,L=U.length;M<L;++M){const V=U[M],z=V.start,K=V.count;for(let q=z,de=z+K;q<de;q+=3)O(e.getX(q+0)),O(e.getX(q+1)),O(e.getX(q+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==t.count)s=new nr(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let g=0,E=s.count;g<E;g++)s.setXYZ(g,0,0,0);const o=new $,l=new $,u=new $,h=new $,f=new $,p=new $,v=new $,x=new $;if(e)for(let g=0,E=e.count;g<E;g+=3){const T=e.getX(g+0),C=e.getX(g+1),_=e.getX(g+2);o.fromBufferAttribute(t,T),l.fromBufferAttribute(t,C),u.fromBufferAttribute(t,_),v.subVectors(u,l),x.subVectors(o,l),v.cross(x),h.fromBufferAttribute(s,T),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,_),h.add(v),f.add(v),p.add(v),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(C,f.x,f.y,f.z),s.setXYZ(_,p.x,p.y,p.z)}else for(let g=0,E=t.count;g<E;g+=3)o.fromBufferAttribute(t,g+0),l.fromBufferAttribute(t,g+1),u.fromBufferAttribute(t,g+2),v.subVectors(u,l),x.subVectors(o,l),v.cross(x),s.setXYZ(g+0,v.x,v.y,v.z),s.setXYZ(g+1,v.x,v.y,v.z),s.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(h,f){const p=h.array,v=h.itemSize,x=h.normalized,g=new p.constructor(f.length*v);let E=0,T=0;for(let C=0,_=f.length;C<_;C++){h.isInterleavedBufferAttribute?E=f[C]*h.data.stride+h.offset:E=f[C]*v;for(let y=0;y<v;y++)g[T++]=p[E++]}return new nr(g,v,x)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rr,s=this.index.array,o=this.attributes;for(const h in o){const f=o[h],p=e(f,s);t.setAttribute(h,p)}const l=this.morphAttributes;for(const h in l){const f=[],p=l[h];for(let v=0,x=p.length;v<x;v++){const g=p[v],E=e(g,s);f.push(E)}t.morphAttributes[h]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,f=u.length;h<f;h++){const p=u[h];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const f in s){const p=s[f];e.data.attributes[f]=p.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],v=[];for(let x=0,g=p.length;x<g;x++){const E=p[x];v.push(E.toJSON(e.data))}v.length>0&&(o[f]=v,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const o=e.attributes;for(const p in o){const v=o[p];this.setAttribute(p,v.clone(t))}const l=e.morphAttributes;for(const p in l){const v=[],x=l[p];for(let g=0,E=x.length;g<E;g++)v.push(x[g].clone(t));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,v=u.length;p<v;p++){const x=u[p];this.addGroup(x.start,x.count,x.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let sw=0;class pu extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sw++}),this.uuid=Go(),this.name="",this.type="Material",this.blending=Do,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vd,this.blendDst=Gd,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector2&&s&&s.isVector2||o&&o.isEuler&&s&&s.isEuler||o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Do&&(s.blending=this.blending),this.side!==us&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Vd&&(s.blendSrc=this.blendSrc),this.blendDst!==Gd&&(s.blendDst=this.blendDst),this.blendEquation!==Us&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ko&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lg&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==po&&(s.stencilFail=this.stencilFail),this.stencilZFail!==po&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==po&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.allowOverride===!1&&(s.allowOverride=!1),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const u=[];for(const h in l){const f=l[h];delete f.metadata,u.push(f)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(s.textures=l),u.length>0&&(s.images=u)}return s}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Et().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const _r=new $,Rd=new $,Cc=new $,Jr=new $,Pd=new $,Ac=new $,Ld=new $;class V0{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_r.copy(this.origin).addScaledVector(this.direction,t),_r.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){Rd.copy(e).add(t).multiplyScalar(.5),Cc.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(Rd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Cc),h=Jr.dot(this.direction),f=-Jr.dot(Cc),p=Jr.lengthSq(),v=Math.abs(1-u*u);let x,g,E,T;if(v>0)if(x=u*f-h,g=u*h-f,T=l*v,x>=0)if(g>=-T)if(g<=T){const C=1/v;x*=C,g*=C,E=x*(x+u*g+2*h)+g*(u*x+g+2*f)+p}else g=l,x=Math.max(0,-(u*g+h)),E=-x*x+g*(g+2*f)+p;else g=-l,x=Math.max(0,-(u*g+h)),E=-x*x+g*(g+2*f)+p;else g<=-T?(x=Math.max(0,-(-u*l+h)),g=x>0?-l:Math.min(Math.max(-l,-f),l),E=-x*x+g*(g+2*f)+p):g<=T?(x=0,g=Math.min(Math.max(-l,-f),l),E=g*(g+2*f)+p):(x=Math.max(0,-(u*l+h)),g=x>0?l:Math.min(Math.max(-l,-f),l),E=-x*x+g*(g+2*f)+p);else g=u>0?-l:l,x=Math.max(0,-(u*g+h)),E=-x*x+g*(g+2*f)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,x),o&&o.copy(Rd).addScaledVector(Cc,g),E}intersectSphere(e,t){_r.subVectors(e.center,this.origin);const s=_r.dot(this.direction),o=_r.dot(_r)-s*s,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),h=s-u,f=s+u;return f<0?null:h<0?this.at(f,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,u,h,f;const p=1/this.direction.x,v=1/this.direction.y,x=1/this.direction.z,g=this.origin;return p>=0?(s=(e.min.x-g.x)*p,o=(e.max.x-g.x)*p):(s=(e.max.x-g.x)*p,o=(e.min.x-g.x)*p),v>=0?(l=(e.min.y-g.y)*v,u=(e.max.y-g.y)*v):(l=(e.max.y-g.y)*v,u=(e.min.y-g.y)*v),s>u||l>o||((l>s||isNaN(s))&&(s=l),(u<o||isNaN(o))&&(o=u),x>=0?(h=(e.min.z-g.z)*x,f=(e.max.z-g.z)*x):(h=(e.max.z-g.z)*x,f=(e.min.z-g.z)*x),s>f||h>o)||((h>s||s!==s)&&(s=h),(f<o||o!==o)&&(o=f),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,_r)!==null}intersectTriangle(e,t,s,o,l){Pd.subVectors(t,e),Ac.subVectors(s,e),Ld.crossVectors(Pd,Ac);let u=this.direction.dot(Ld),h;if(u>0){if(o)return null;h=1}else if(u<0)h=-1,u=-u;else return null;Jr.subVectors(this.origin,e);const f=h*this.direction.dot(Ac.crossVectors(Jr,Ac));if(f<0)return null;const p=h*this.direction.dot(Pd.cross(Jr));if(p<0||f+p>u)return null;const v=-h*Jr.dot(Ld);return v<0?null:this.at(v/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class al extends pu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ar,this.combine=S0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tg=new Kt,Is=new V0,Rc=new ap,bg=new $,Pc=new $,Lc=new $,Ic=new $,Id=new $,Dc=new $,Cg=new $,Nc=new $;class ti extends Wn{constructor(e=new rr,t=new al){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}getVertexPosition(e,t){const s=this.geometry,o=s.attributes.position,l=s.morphAttributes.position,u=s.morphTargetsRelative;t.fromBufferAttribute(o,e);const h=this.morphTargetInfluences;if(l&&h){Dc.set(0,0,0);for(let f=0,p=l.length;f<p;f++){const v=h[f],x=l[f];v!==0&&(Id.fromBufferAttribute(x,e),u?Dc.addScaledVector(Id,v):Dc.addScaledVector(Id.sub(t),v))}t.add(Dc)}return t}raycast(e,t){const s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Rc.copy(s.boundingSphere),Rc.applyMatrix4(l),Is.copy(e.ray).recast(e.near),!(Rc.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Rc,bg)===null||Is.origin.distanceToSquared(bg)>(e.far-e.near)**2))&&(Tg.copy(l).invert(),Is.copy(e.ray).applyMatrix4(Tg),!(s.boundingBox!==null&&Is.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,s){let o;const l=this.geometry,u=this.material,h=l.index,f=l.attributes.position,p=l.attributes.uv,v=l.attributes.uv1,x=l.attributes.normal,g=l.groups,E=l.drawRange;if(h!==null)if(Array.isArray(u))for(let T=0,C=g.length;T<C;T++){const _=g[T],y=u[_.materialIndex],U=Math.max(_.start,E.start),F=Math.min(h.count,Math.min(_.start+_.count,E.start+E.count));for(let A=U,D=F;A<D;A+=3){const P=h.getX(A),O=h.getX(A+1),M=h.getX(A+2);o=Uc(this,y,e,s,p,v,x,P,O,M),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const T=Math.max(0,E.start),C=Math.min(h.count,E.start+E.count);for(let _=T,y=C;_<y;_+=3){const U=h.getX(_),F=h.getX(_+1),A=h.getX(_+2);o=Uc(this,u,e,s,p,v,x,U,F,A),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(u))for(let T=0,C=g.length;T<C;T++){const _=g[T],y=u[_.materialIndex],U=Math.max(_.start,E.start),F=Math.min(f.count,Math.min(_.start+_.count,E.start+E.count));for(let A=U,D=F;A<D;A+=3){const P=A,O=A+1,M=A+2;o=Uc(this,y,e,s,p,v,x,P,O,M),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const T=Math.max(0,E.start),C=Math.min(f.count,E.start+E.count);for(let _=T,y=C;_<y;_+=3){const U=_,F=_+1,A=_+2;o=Uc(this,u,e,s,p,v,x,U,F,A),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}}}function ow(n,e,t,s,o,l,u,h){let f;if(e.side===Jn?f=s.intersectTriangle(u,l,o,!0,h):f=s.intersectTriangle(o,l,u,e.side===us,h),f===null)return null;Nc.copy(h),Nc.applyMatrix4(n.matrixWorld);const p=t.ray.origin.distanceTo(Nc);return p<t.near||p>t.far?null:{distance:p,point:Nc.clone(),object:n}}function Uc(n,e,t,s,o,l,u,h,f,p){n.getVertexPosition(h,Pc),n.getVertexPosition(f,Lc),n.getVertexPosition(p,Ic);const v=ow(n,e,t,s,Pc,Lc,Ic,Cg);if(v){const x=new $;Oi.getBarycoord(Cg,Pc,Lc,Ic,x),o&&(v.uv=Oi.getInterpolatedAttribute(o,h,f,p,x,new Et)),l&&(v.uv1=Oi.getInterpolatedAttribute(l,h,f,p,x,new Et)),u&&(v.normal=Oi.getInterpolatedAttribute(u,h,f,p,x,new $),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const g={a:h,b:f,c:p,normal:new $,materialIndex:0};Oi.getNormal(Pc,Lc,Ic,g.normal),v.face=g,v.barycoord=x}return v}class aw extends Mn{constructor(e=null,t=1,s=1,o,l,u,h,f,p=Rn,v=Rn,x,g){super(null,u,h,f,p,v,o,l,x,g),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Dd=new $,lw=new $,cw=new ht;class Ns{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const o=Dd.subVectors(s,t).cross(lw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,s=!0){const o=e.delta(Dd),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return s===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||cw.getNormalMatrix(e),o=this.coplanarPoint(Dd).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ds=new ap,uw=new Et(.5,.5),Oc=new $;class lp{constructor(e=new Ns,t=new Ns,s=new Ns,o=new Ns,l=new Ns,u=new Ns){this.planes=[e,t,s,o,l,u]}set(e,t,s,o,l,u){const h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(s),h[3].copy(o),h[4].copy(l),h[5].copy(u),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Ji,s=!1){const o=this.planes,l=e.elements,u=l[0],h=l[1],f=l[2],p=l[3],v=l[4],x=l[5],g=l[6],E=l[7],T=l[8],C=l[9],_=l[10],y=l[11],U=l[12],F=l[13],A=l[14],D=l[15];if(o[0].setComponents(p-u,E-v,y-T,D-U).normalize(),o[1].setComponents(p+u,E+v,y+T,D+U).normalize(),o[2].setComponents(p+h,E+x,y+C,D+F).normalize(),o[3].setComponents(p-h,E-x,y-C,D-F).normalize(),s)o[4].setComponents(f,g,_,A).normalize(),o[5].setComponents(p-f,E-g,y-_,D-A).normalize();else if(o[4].setComponents(p-f,E-g,y-_,D-A).normalize(),t===Ji)o[5].setComponents(p+f,E+g,y+_,D+A).normalize();else if(t===iu)o[5].setComponents(f,g,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);const t=uw.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){const t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const o=t[s];if(Oc.x=o.normal.x>0?e.max.x:e.min.x,Oc.y=o.normal.y>0?e.max.y:e.min.y,Oc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Oc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hw extends Mn{constructor(e,t,s,o,l=fn,u=fn,h,f,p){super(e,t,s,o,l,u,h,f,p),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const v=this;function x(){v.needsUpdate=!0,v._requestVideoFrameCallbackId=e.requestVideoFrameCallback(x)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(x))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class G0 extends Mn{constructor(e=[],t=zs,s,o,l,u,h,f,p,v){super(e,t,s,o,l,u,h,f,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bo extends Mn{constructor(e,t,s=ir,o,l,u,h=Rn,f=Rn,p,v=Cr,x=1){if(v!==Cr&&v!==Fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:x};super(g,o,l,u,h,f,v,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class dw extends Bo{constructor(e,t=ir,s=zs,o,l,u=Rn,h=Rn,f,p=Cr){const v={width:e,height:e,depth:1},x=[v,v,v,v,v,v];super(e,e,t,s,o,l,u,h,f,p),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class W0 extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ll extends rr{constructor(e=1,t=1,s=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:u};const h=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const f=[],p=[],v=[],x=[];let g=0,E=0;T("z","y","x",-1,-1,s,t,e,u,l,0),T("z","y","x",1,-1,s,t,-e,u,l,1),T("x","z","y",1,1,e,s,t,o,u,2),T("x","z","y",1,-1,e,s,-t,o,u,3),T("x","y","z",1,-1,e,t,s,o,l,4),T("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(f),this.setAttribute("position",new Ei(p,3)),this.setAttribute("normal",new Ei(v,3)),this.setAttribute("uv",new Ei(x,2));function T(C,_,y,U,F,A,D,P,O,M,L){const V=A/O,z=D/M,K=A/2,q=D/2,de=P/2,j=O+1,ue=M+1;let Z=0,X=0;const le=new $;for(let ce=0;ce<ue;ce++){const N=ce*z-q;for(let Q=0;Q<j;Q++){const re=Q*V-K;le[C]=re*U,le[_]=N*F,le[y]=de,p.push(le.x,le.y,le.z),le[C]=0,le[_]=0,le[y]=P>0?1:-1,v.push(le.x,le.y,le.z),x.push(Q/O),x.push(1-ce/M),Z+=1}}for(let ce=0;ce<M;ce++)for(let N=0;N<O;N++){const Q=g+N+j*ce,re=g+N+j*(ce+1),Ce=g+(N+1)+j*(ce+1),Te=g+(N+1)+j*ce;f.push(Q,re,Te),f.push(re,Ce,Te),X+=6}h.addGroup(E,X,L),E+=X,g+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class cl extends rr{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};const l=e/2,u=t/2,h=Math.floor(s),f=Math.floor(o),p=h+1,v=f+1,x=e/h,g=t/f,E=[],T=[],C=[],_=[];for(let y=0;y<v;y++){const U=y*g-u;for(let F=0;F<p;F++){const A=F*x-l;T.push(A,-U,0),C.push(0,0,1),_.push(F/h),_.push(1-y/f)}}for(let y=0;y<f;y++)for(let U=0;U<h;U++){const F=U+p*y,A=U+p*(y+1),D=U+1+p*(y+1),P=U+1+p*y;E.push(F,A,P),E.push(A,D,P)}this.setIndex(E),this.setAttribute("position",new Ei(T,3)),this.setAttribute("normal",new Ei(C,3)),this.setAttribute("uv",new Ei(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ho extends rr{constructor(e=1,t=32,s=16,o=0,l=Math.PI*2,u=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:o,phiLength:l,thetaStart:u,thetaLength:h},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));const f=Math.min(u+h,Math.PI);let p=0;const v=[],x=new $,g=new $,E=[],T=[],C=[],_=[];for(let y=0;y<=s;y++){const U=[],F=y/s,A=u+F*h,D=e*Math.cos(A),P=Math.sqrt(e*e-D*D);let O=0;y===0&&u===0?O=.5/t:y===s&&f===Math.PI&&(O=-.5/t);for(let M=0;M<=t;M++){const L=M/t,V=o+L*l;x.x=-P*Math.cos(V),x.y=D,x.z=P*Math.sin(V),T.push(x.x,x.y,x.z),g.copy(x).normalize(),C.push(g.x,g.y,g.z),_.push(L+O,1-F),U.push(p++)}v.push(U)}for(let y=0;y<s;y++)for(let U=0;U<t;U++){const F=v[y][U+1],A=v[y][U],D=v[y+1][U],P=v[y+1][U+1];(y!==0||u>0)&&E.push(F,A,P),(y!==s-1||f<Math.PI)&&E.push(A,D,P)}this.setIndex(E),this.setAttribute("position",new Ei(T,3)),this.setAttribute("normal",new Ei(C,3)),this.setAttribute("uv",new Ei(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Vo(n){const e={};for(const t in n){e[t]={};for(const s in n[t]){const o=n[t][s];if(Ag(o))o.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone();else if(Array.isArray(o))if(Ag(o[0])){const l=[];for(let u=0,h=o.length;u<h;u++)l[u]=o[u].clone();e[t][s]=l}else e[t][s]=o.slice();else e[t][s]=o}}return e}function Vn(n){const e={};for(let t=0;t<n.length;t++){const s=Vo(n[t]);for(const o in s)e[o]=s[o]}return e}function Ag(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function fw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function X0(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const pw={clone:Vo,merge:Vn};var mw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Si extends pu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mw,this.fragmentShader=vw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vo(e.uniforms),this.uniformsGroups=fw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const s in e.uniforms){const o=e.uniforms[s];switch(this.uniforms[s]={},o.type){case"t":this.uniforms[s].value=t[o.value]||null;break;case"c":this.uniforms[s].value=new Pt().setHex(o.value);break;case"v2":this.uniforms[s].value=new Et().fromArray(o.value);break;case"v3":this.uniforms[s].value=new $().fromArray(o.value);break;case"v4":this.uniforms[s].value=new sn().fromArray(o.value);break;case"m3":this.uniforms[s].value=new ht().fromArray(o.value);break;case"m4":this.uniforms[s].value=new Kt().fromArray(o.value);break;default:this.uniforms[s].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gw extends Si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _w extends pu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xw extends pu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const os={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Rg(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Rg(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Rg(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class yw{constructor(e,t,s){const o=this;let l=!1,u=0,h=0,f;const p=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=s,this._abortController=null,this.itemStart=function(v){h++,l===!1&&o.onStart!==void 0&&o.onStart(v,u,h),l=!0},this.itemEnd=function(v){u++,o.onProgress!==void 0&&o.onProgress(v,u,h),u===h&&(l=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(v){o.onError!==void 0&&o.onError(v)},this.resolveURL=function(v){return v=v.normalize("NFC"),f?f(v):v},this.setURLModifier=function(v){return f=v,this},this.addHandler=function(v,x){return p.push(v,x),this},this.removeHandler=function(v){const x=p.indexOf(v);return x!==-1&&p.splice(x,2),this},this.getHandler=function(v){for(let x=0,g=p.length;x<g;x+=2){const E=p[x],T=p[x+1];if(E.global&&(E.lastIndex=0),E.test(v))return T}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ew=new yw;let cp=class{constructor(e){this.manager=e!==void 0?e:Ew,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const s=this;return new Promise(function(o,l){s.load(e,o,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};cp.DEFAULT_MATERIAL_NAME="__DEFAULT";const xr={};class Sw extends Error{constructor(e,t){super(e),this.response=t}}class Mw extends cp{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,s,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=os.get(`file:${e}`);if(l!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(l),this.manager.itemEnd(e)},0);return}if(xr[e]!==void 0){xr[e].push({onLoad:t,onProgress:s,onError:o});return}xr[e]=[],xr[e].push({onLoad:t,onProgress:s,onError:o});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),h=this.mimeType,f=this.responseType;fetch(u).then(p=>{if(p.status===200||p.status===0){if(p.status===0&&st("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||p.body===void 0||p.body.getReader===void 0)return p;const v=xr[e],x=p.body.getReader(),g=p.headers.get("X-File-Size")||p.headers.get("Content-Length"),E=g?parseInt(g):0,T=E!==0;let C=0;const _=new ReadableStream({start(y){U();function U(){x.read().then(({done:F,value:A})=>{if(F)y.close();else{C+=A.byteLength;const D=new ProgressEvent("progress",{lengthComputable:T,loaded:C,total:E});for(let P=0,O=v.length;P<O;P++){const M=v[P];M.onProgress&&M.onProgress(D)}y.enqueue(A),U()}},F=>{y.error(F)})}}});return new Response(_)}else throw new Sw(`fetch for "${p.url}" responded with ${p.status}: ${p.statusText}`,p)}).then(p=>{switch(f){case"arraybuffer":return p.arrayBuffer();case"blob":return p.blob();case"document":return p.text().then(v=>new DOMParser().parseFromString(v,h));case"json":return p.json();default:if(h==="")return p.text();{const x=/charset="?([^;"\s]*)"?/i.exec(h),g=x&&x[1]?x[1].toLowerCase():void 0,E=new TextDecoder(g);return p.arrayBuffer().then(T=>E.decode(T))}}}).then(p=>{os.add(`file:${e}`,p);const v=xr[e];delete xr[e];for(let x=0,g=v.length;x<g;x++){const E=v[x];E.onLoad&&E.onLoad(p)}}).catch(p=>{const v=xr[e];if(v===void 0)throw this.manager.itemError(e),p;delete xr[e];for(let x=0,g=v.length;x<g;x++){const E=v[x];E.onError&&E.onError(p)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const To=new WeakMap;class ww extends cp{constructor(e){super(e)}load(e,t,s,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=this,u=os.get(`image:${e}`);if(u!==void 0){if(u.complete===!0)l.manager.itemStart(e),setTimeout(function(){t&&t(u),l.manager.itemEnd(e)},0);else{let x=To.get(u);x===void 0&&(x=[],To.set(u,x)),x.push({onLoad:t,onError:o})}return u}const h=nl("img");function f(){v(),t&&t(this);const x=To.get(this)||[];for(let g=0;g<x.length;g++){const E=x[g];E.onLoad&&E.onLoad(this)}To.delete(this),l.manager.itemEnd(e)}function p(x){v(),o&&o(x),os.remove(`image:${e}`);const g=To.get(this)||[];for(let E=0;E<g.length;E++){const T=g[E];T.onError&&T.onError(x)}To.delete(this),l.manager.itemError(e),l.manager.itemEnd(e)}function v(){h.removeEventListener("load",f,!1),h.removeEventListener("error",p,!1)}return h.addEventListener("load",f,!1),h.addEventListener("error",p,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),os.add(`image:${e}`,h),l.manager.itemStart(e),h.src=e,h}}const Fc=new $,kc=new Hi,$i=new $;class Y0 extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fc,kc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,kc,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,s=!1){super.updateWorldMatrix(e,t,s),this.matrixWorld.decompose(Fc,kc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,kc,$i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const es=new $,Pg=new Et,Lg=new Et;class xi extends Y0{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=il*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return il*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Pg,Lg),t.subVectors(Lg,Pg)}setViewOffset(e,t,s,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(za*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/f,t-=u.offsetY*s/p,o*=u.width/f,s*=u.height/p}const h=this.filmOffset;h!==0&&(l+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class $0 extends Y0{constructor(e=-1,t=1,s=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,u=s+e,h=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,h-=v*this.view.offsetY,f=h-v*this.view.height}this.projectionMatrix.makeOrthographic(l,u,h,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const bo=-90,Co=1;class Tw extends Wn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new xi(bo,Co,e,t);o.layers=this.layers,this.add(o);const l=new xi(bo,Co,e,t);l.layers=this.layers,this.add(l);const u=new xi(bo,Co,e,t);u.layers=this.layers,this.add(u);const h=new xi(bo,Co,e,t);h.layers=this.layers,this.add(h);const f=new xi(bo,Co,e,t);f.layers=this.layers,this.add(f);const p=new xi(bo,Co,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,o,l,u,h,f]=t;for(const p of t)this.remove(p);if(e===Ji)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===iu)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,h,f,p,v]=this.children,x=e.getRenderTarget(),g=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(s,0,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(s,1,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(s,2,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(s,3,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(s,4,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),s.texture.generateMipmaps=C,e.setRenderTarget(s,5,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,v),e.setRenderTarget(x,g,E),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class bw extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Ig=new Kt;class Cw{constructor(e,t,s=0,o=1/0){this.ray=new V0(e,t),this.near=s,this.far=o,this.camera=null,this.layers=new op,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):wt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ig.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ig),this}intersectObject(e,t=!0,s=[]){return Lf(e,this,s,t),s.sort(Dg),s}intersectObjects(e,t=!0,s=[]){for(let o=0,l=e.length;o<l;o++)Lf(e[o],this,s,t);return s.sort(Dg),s}}function Dg(n,e){return n.distance-e.distance}function Lf(n,e,t,s){let o=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(o=!1),o===!0&&s===!0){const l=n.children;for(let u=0,h=l.length;u<h;u++)Lf(l[u],e,t,!0)}}const Pp=class Pp{constructor(e,t,s,o){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,s,o)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let s=0;s<4;s++)this.elements[s]=e[s+t];return this}set(e,t,s,o){const l=this.elements;return l[0]=e,l[2]=t,l[1]=s,l[3]=o,this}};Pp.prototype.isMatrix2=!0;let Ng=Pp;function Ug(n,e,t,s){const o=Aw(s);switch(t){case N0:return n*e;case O0:return n*e/o.components*o.byteLength;case Jf:return n*e/o.components*o.byteLength;case Bs:return n*e*2/o.components*o.byteLength;case ep:return n*e*2/o.components*o.byteLength;case U0:return n*e*3/o.components*o.byteLength;case Fi:return n*e*4/o.components*o.byteLength;case tp:return n*e*4/o.components*o.byteLength;case Yc:case $c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qc:case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ef:case nf:return Math.max(n,16)*Math.max(e,8)/4;case Jd:case tf:return Math.max(n,8)*Math.max(e,8)/2;case rf:case sf:case af:case lf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case of:case eu:case cf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case df:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ff:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case pf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case mf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _f:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ef:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Mf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wf:case Tf:case bf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cf:case Af:return Math.ceil(n/4)*Math.ceil(e/4)*8;case tu:case Rf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Aw(n){switch(n){case yi:case P0:return{byteLength:1,components:1};case Ja:case L0:case br:return{byteLength:2,components:1};case jf:case Qf:return{byteLength:2,components:4};case ir:case Kf:case Qi:return{byteLength:4,components:1};case I0:case D0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qf}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function q0(){let n=null,e=!1,t=null,s=null;function o(l,u){t(l,u),s=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(s=n.requestAnimationFrame(o),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){n=l}}}function Rw(n){const e=new WeakMap;function t(h,f){const p=h.array,v=h.usage,x=p.byteLength,g=n.createBuffer();n.bindBuffer(f,g),n.bufferData(f,p,v),h.onUploadCallback();let E;if(p instanceof Float32Array)E=n.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=n.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?E=n.HALF_FLOAT:E=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=n.SHORT;else if(p instanceof Uint32Array)E=n.UNSIGNED_INT;else if(p instanceof Int32Array)E=n.INT;else if(p instanceof Int8Array)E=n.BYTE;else if(p instanceof Uint8Array)E=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:x}}function s(h,f,p){const v=f.array,x=f.updateRanges;if(n.bindBuffer(p,h),x.length===0)n.bufferSubData(p,0,v);else{x.sort((E,T)=>E.start-T.start);let g=0;for(let E=1;E<x.length;E++){const T=x[g],C=x[E];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++g,x[g]=C)}x.length=g+1;for(let E=0,T=x.length;E<T;E++){const C=x[E];n.bufferSubData(p,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}f.clearUpdateRanges()}f.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);const f=e.get(h);f&&(n.deleteBuffer(f.buffer),e.delete(h))}function u(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,t(h,f));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,h,f),p.version=h.version}}return{get:o,remove:l,update:u}}var Pw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lw=`#ifdef USE_ALPHAHASH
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
#endif`,Iw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ow=`#ifdef USE_AOMAP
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
#endif`,Fw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kw=`#ifdef USE_BATCHING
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
#endif`,zw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gw=`#ifdef USE_IRIDESCENCE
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
#endif`,Ww=`#ifdef USE_BUMPMAP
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
#endif`,Xw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$w=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jw=`#define PI 3.141592653589793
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
} // validated`,e1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,t1=`vec3 transformedNormal = objectNormal;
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
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o1="gl_FragColor = linearToOutputTexel( gl_FragColor );",a1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g1=`#ifdef USE_GRADIENTMAP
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
}`,_1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,S1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,M1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,A1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,R1=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,P1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,L1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I1=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,D1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B1=`#if defined( USE_POINTS_UV )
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
#endif`,H1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`#ifdef USE_MORPHTARGETS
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
#endif`,$1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J1=`#ifdef USE_NORMALMAP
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
#endif`,eT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,fT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,pT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,mT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,vT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gT=`#ifdef USE_SKINNING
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
#endif`,_T=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xT=`#ifdef USE_SKINNING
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
#endif`,yT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ET=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ST=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,MT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wT=`#ifdef USE_TRANSMISSION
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
#endif`,TT=`#ifdef USE_TRANSMISSION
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
#endif`,bT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const PT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LT=`uniform sampler2D t2D;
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
}`,IT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OT=`#include <common>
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
}`,FT=`#if DEPTH_PACKING == 3200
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
}`,kT=`#define DISTANCE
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
}`,zT=`#define DISTANCE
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
}`,BT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VT=`uniform float scale;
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
}`,GT=`uniform vec3 diffuse;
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
}`,WT=`#include <common>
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
}`,XT=`uniform vec3 diffuse;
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
}`,YT=`#define LAMBERT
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
}`,$T=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,qT=`#define MATCAP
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
}`,ZT=`#define MATCAP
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
}`,KT=`#define NORMAL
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
}`,jT=`#define NORMAL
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
}`,QT=`#define PHONG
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
}`,JT=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,eb=`#define STANDARD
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
}`,tb=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,nb=`#define TOON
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
}`,ib=`#define TOON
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
}`,rb=`uniform float size;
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
}`,sb=`uniform vec3 diffuse;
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
}`,ob=`#include <common>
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
}`,ab=`uniform vec3 color;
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
}`,lb=`uniform float rotation;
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
}`,cb=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Pw,alphahash_pars_fragment:Lw,alphamap_fragment:Iw,alphamap_pars_fragment:Dw,alphatest_fragment:Nw,alphatest_pars_fragment:Uw,aomap_fragment:Ow,aomap_pars_fragment:Fw,batching_pars_vertex:kw,batching_vertex:zw,begin_vertex:Bw,beginnormal_vertex:Hw,bsdfs:Vw,iridescence_fragment:Gw,bumpmap_pars_fragment:Ww,clipping_planes_fragment:Xw,clipping_planes_pars_fragment:Yw,clipping_planes_pars_vertex:$w,clipping_planes_vertex:qw,color_fragment:Zw,color_pars_fragment:Kw,color_pars_vertex:jw,color_vertex:Qw,common:Jw,cube_uv_reflection_fragment:e1,defaultnormal_vertex:t1,displacementmap_pars_vertex:n1,displacementmap_vertex:i1,emissivemap_fragment:r1,emissivemap_pars_fragment:s1,colorspace_fragment:o1,colorspace_pars_fragment:a1,envmap_fragment:l1,envmap_common_pars_fragment:c1,envmap_pars_fragment:u1,envmap_pars_vertex:h1,envmap_physical_pars_fragment:S1,envmap_vertex:d1,fog_vertex:f1,fog_pars_vertex:p1,fog_fragment:m1,fog_pars_fragment:v1,gradientmap_pars_fragment:g1,lightmap_pars_fragment:_1,lights_lambert_fragment:x1,lights_lambert_pars_fragment:y1,lights_pars_begin:E1,lights_toon_fragment:M1,lights_toon_pars_fragment:w1,lights_phong_fragment:T1,lights_phong_pars_fragment:b1,lights_physical_fragment:C1,lights_physical_pars_fragment:A1,lights_fragment_begin:R1,lights_fragment_maps:P1,lights_fragment_end:L1,lightprobes_pars_fragment:I1,logdepthbuf_fragment:D1,logdepthbuf_pars_fragment:N1,logdepthbuf_pars_vertex:U1,logdepthbuf_vertex:O1,map_fragment:F1,map_pars_fragment:k1,map_particle_fragment:z1,map_particle_pars_fragment:B1,metalnessmap_fragment:H1,metalnessmap_pars_fragment:V1,morphinstance_vertex:G1,morphcolor_vertex:W1,morphnormal_vertex:X1,morphtarget_pars_vertex:Y1,morphtarget_vertex:$1,normal_fragment_begin:q1,normal_fragment_maps:Z1,normal_pars_fragment:K1,normal_pars_vertex:j1,normal_vertex:Q1,normalmap_pars_fragment:J1,clearcoat_normal_fragment_begin:eT,clearcoat_normal_fragment_maps:tT,clearcoat_pars_fragment:nT,iridescence_pars_fragment:iT,opaque_fragment:rT,packing:sT,premultiplied_alpha_fragment:oT,project_vertex:aT,dithering_fragment:lT,dithering_pars_fragment:cT,roughnessmap_fragment:uT,roughnessmap_pars_fragment:hT,shadowmap_pars_fragment:dT,shadowmap_pars_vertex:fT,shadowmap_vertex:pT,shadowmask_pars_fragment:mT,skinbase_vertex:vT,skinning_pars_vertex:gT,skinning_vertex:_T,skinnormal_vertex:xT,specularmap_fragment:yT,specularmap_pars_fragment:ET,tonemapping_fragment:ST,tonemapping_pars_fragment:MT,transmission_fragment:wT,transmission_pars_fragment:TT,uv_pars_fragment:bT,uv_pars_vertex:CT,uv_vertex:AT,worldpos_vertex:RT,background_vert:PT,background_frag:LT,backgroundCube_vert:IT,backgroundCube_frag:DT,cube_vert:NT,cube_frag:UT,depth_vert:OT,depth_frag:FT,distance_vert:kT,distance_frag:zT,equirect_vert:BT,equirect_frag:HT,linedashed_vert:VT,linedashed_frag:GT,meshbasic_vert:WT,meshbasic_frag:XT,meshlambert_vert:YT,meshlambert_frag:$T,meshmatcap_vert:qT,meshmatcap_frag:ZT,meshnormal_vert:KT,meshnormal_frag:jT,meshphong_vert:QT,meshphong_frag:JT,meshphysical_vert:eb,meshphysical_frag:tb,meshtoon_vert:nb,meshtoon_frag:ib,points_vert:rb,points_frag:sb,shadow_vert:ob,shadow_frag:ab,sprite_vert:lb,sprite_frag:cb},Ue={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new $},probesMax:{value:new $},probesResolution:{value:new $}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},ji={basic:{uniforms:Vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Vn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Vn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Pt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Vn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Vn([Ue.points,Ue.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Vn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Vn([Ue.common,Ue.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Vn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Vn([Ue.sprite,Ue.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Vn([Ue.common,Ue.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Vn([Ue.lights,Ue.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};ji.physical={uniforms:Vn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const zc={r:0,b:0,g:0},ub=new Kt,Z0=new ht;Z0.set(-1,0,0,0,1,0,0,0,1);function hb(n,e,t,s,o,l){const u=new Pt(0);let h=o===!0?0:1,f,p,v=null,x=0,g=null;function E(U){let F=U.isScene===!0?U.background:null;if(F&&F.isTexture){const A=U.backgroundBlurriness>0;F=e.get(F,A)}return F}function T(U){let F=!1;const A=E(U);A===null?_(u,h):A&&A.isColor&&(_(A,1),F=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?t.buffers.color.setClear(0,0,0,1,l):D==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(n.autoClear||F)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function C(U,F){const A=E(F);A&&(A.isCubeTexture||A.mapping===fu)?(p===void 0&&(p=new ti(new ll(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Vo(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(D,P,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=A,p.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(ub.makeRotationFromEuler(F.backgroundRotation)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Z0),p.material.toneMapped=xt.getTransfer(A.colorSpace)!==Ft,(v!==A||x!==A.version||g!==n.toneMapping)&&(p.material.needsUpdate=!0,v=A,x=A.version,g=n.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null)):A&&A.isTexture&&(f===void 0&&(f=new ti(new cl(2,2),new Si({name:"BackgroundMaterial",uniforms:Vo(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=A,f.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,f.material.toneMapped=xt.getTransfer(A.colorSpace)!==Ft,A.matrixAutoUpdate===!0&&A.updateMatrix(),f.material.uniforms.uvTransform.value.copy(A.matrix),(v!==A||x!==A.version||g!==n.toneMapping)&&(f.material.needsUpdate=!0,v=A,x=A.version,g=n.toneMapping),f.layers.enableAll(),U.unshift(f,f.geometry,f.material,0,0,null))}function _(U,F){U.getRGB(zc,X0(n)),t.buffers.color.setClear(zc.r,zc.g,zc.b,F,l)}function y(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return u},setClearColor:function(U,F=1){u.set(U),h=F,_(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(U){h=U,_(u,h)},render:T,addToRenderList:C,dispose:y}}function db(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),s={},o=g(null);let l=o,u=!1;function h(z,K,q,de,j){let ue=!1;const Z=x(z,de,q,K);l!==Z&&(l=Z,p(l.object)),ue=E(z,de,q,j),ue&&T(z,de,q,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(ue||u)&&(u=!1,A(z,K,q,de),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function f(){return n.createVertexArray()}function p(z){return n.bindVertexArray(z)}function v(z){return n.deleteVertexArray(z)}function x(z,K,q,de){const j=de.wireframe===!0;let ue=s[K.id];ue===void 0&&(ue={},s[K.id]=ue);const Z=z.isInstancedMesh===!0?z.id:0;let X=ue[Z];X===void 0&&(X={},ue[Z]=X);let le=X[q.id];le===void 0&&(le={},X[q.id]=le);let ce=le[j];return ce===void 0&&(ce=g(f()),le[j]=ce),ce}function g(z){const K=[],q=[],de=[];for(let j=0;j<t;j++)K[j]=0,q[j]=0,de[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:q,attributeDivisors:de,object:z,attributes:{},index:null}}function E(z,K,q,de){const j=l.attributes,ue=K.attributes;let Z=0;const X=q.getAttributes();for(const le in X)if(X[le].location>=0){const N=j[le];let Q=ue[le];if(Q===void 0&&(le==="instanceMatrix"&&z.instanceMatrix&&(Q=z.instanceMatrix),le==="instanceColor"&&z.instanceColor&&(Q=z.instanceColor)),N===void 0||N.attribute!==Q||Q&&N.data!==Q.data)return!0;Z++}return l.attributesNum!==Z||l.index!==de}function T(z,K,q,de){const j={},ue=K.attributes;let Z=0;const X=q.getAttributes();for(const le in X)if(X[le].location>=0){let N=ue[le];N===void 0&&(le==="instanceMatrix"&&z.instanceMatrix&&(N=z.instanceMatrix),le==="instanceColor"&&z.instanceColor&&(N=z.instanceColor));const Q={};Q.attribute=N,N&&N.data&&(Q.data=N.data),j[le]=Q,Z++}l.attributes=j,l.attributesNum=Z,l.index=de}function C(){const z=l.newAttributes;for(let K=0,q=z.length;K<q;K++)z[K]=0}function _(z){y(z,0)}function y(z,K){const q=l.newAttributes,de=l.enabledAttributes,j=l.attributeDivisors;q[z]=1,de[z]===0&&(n.enableVertexAttribArray(z),de[z]=1),j[z]!==K&&(n.vertexAttribDivisor(z,K),j[z]=K)}function U(){const z=l.newAttributes,K=l.enabledAttributes;for(let q=0,de=K.length;q<de;q++)K[q]!==z[q]&&(n.disableVertexAttribArray(q),K[q]=0)}function F(z,K,q,de,j,ue,Z){Z===!0?n.vertexAttribIPointer(z,K,q,j,ue):n.vertexAttribPointer(z,K,q,de,j,ue)}function A(z,K,q,de){C();const j=de.attributes,ue=q.getAttributes(),Z=K.defaultAttributeValues;for(const X in ue){const le=ue[X];if(le.location>=0){let ce=j[X];if(ce===void 0&&(X==="instanceMatrix"&&z.instanceMatrix&&(ce=z.instanceMatrix),X==="instanceColor"&&z.instanceColor&&(ce=z.instanceColor)),ce!==void 0){const N=ce.normalized,Q=ce.itemSize,re=e.get(ce);if(re===void 0)continue;const Ce=re.buffer,Te=re.type,ee=re.bytesPerElement,ge=Te===n.INT||Te===n.UNSIGNED_INT||ce.gpuType===Kf;if(ce.isInterleavedBufferAttribute){const pe=ce.data,Oe=pe.stride,qe=ce.offset;if(pe.isInstancedInterleavedBuffer){for(let Je=0;Je<le.locationSize;Je++)y(le.location+Je,pe.meshPerAttribute);z.isInstancedMesh!==!0&&de._maxInstanceCount===void 0&&(de._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Je=0;Je<le.locationSize;Je++)_(le.location+Je);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let Je=0;Je<le.locationSize;Je++)F(le.location+Je,Q/le.locationSize,Te,N,Oe*ee,(qe+Q/le.locationSize*Je)*ee,ge)}else{if(ce.isInstancedBufferAttribute){for(let pe=0;pe<le.locationSize;pe++)y(le.location+pe,ce.meshPerAttribute);z.isInstancedMesh!==!0&&de._maxInstanceCount===void 0&&(de._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let pe=0;pe<le.locationSize;pe++)_(le.location+pe);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let pe=0;pe<le.locationSize;pe++)F(le.location+pe,Q/le.locationSize,Te,N,Q*ee,Q/le.locationSize*pe*ee,ge)}}else if(Z!==void 0){const N=Z[X];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(le.location,N);break;case 3:n.vertexAttrib3fv(le.location,N);break;case 4:n.vertexAttrib4fv(le.location,N);break;default:n.vertexAttrib1fv(le.location,N)}}}}U()}function D(){L();for(const z in s){const K=s[z];for(const q in K){const de=K[q];for(const j in de){const ue=de[j];for(const Z in ue)v(ue[Z].object),delete ue[Z];delete de[j]}}delete s[z]}}function P(z){if(s[z.id]===void 0)return;const K=s[z.id];for(const q in K){const de=K[q];for(const j in de){const ue=de[j];for(const Z in ue)v(ue[Z].object),delete ue[Z];delete de[j]}}delete s[z.id]}function O(z){for(const K in s){const q=s[K];for(const de in q){const j=q[de];if(j[z.id]===void 0)continue;const ue=j[z.id];for(const Z in ue)v(ue[Z].object),delete ue[Z];delete j[z.id]}}}function M(z){for(const K in s){const q=s[K],de=z.isInstancedMesh===!0?z.id:0,j=q[de];if(j!==void 0){for(const ue in j){const Z=j[ue];for(const X in Z)v(Z[X].object),delete Z[X];delete j[ue]}delete q[de],Object.keys(q).length===0&&delete s[K]}}}function L(){V(),u=!0,l!==o&&(l=o,p(l.object))}function V(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:L,resetDefaultState:V,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfObject:M,releaseStatesOfProgram:O,initAttributes:C,enableAttribute:_,disableUnusedAttributes:U}}function fb(n,e,t){let s;function o(f){s=f}function l(f,p){n.drawArrays(s,f,p),t.update(p,s,1)}function u(f,p,v){v!==0&&(n.drawArraysInstanced(s,f,p,v),t.update(p,s,v))}function h(f,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,f,0,p,0,v);let g=0;for(let E=0;E<v;E++)g+=p[E];t.update(g,s,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function pb(n,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(O){return!(O!==Fi&&s.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(O){const M=O===br&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==yi&&s.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Qi&&!M)}function f(O){if(O==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const v=f(p);v!==p&&(st("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const x=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&g===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const E=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),U=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),F=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:x,reversedDepthBuffer:g,maxTextures:E,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:U,maxVaryings:F,maxFragmentUniforms:A,maxSamples:D,samples:P}}function mb(n){const e=this;let t=null,s=0,o=!1,l=!1;const u=new Ns,h=new ht,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(x,g){const E=x.length!==0||g||s!==0||o;return o=g,s=x.length,E},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,g){t=v(x,g,0)},this.setState=function(x,g,E){const T=x.clippingPlanes,C=x.clipIntersection,_=x.clipShadows,y=n.get(x);if(!o||T===null||T.length===0||l&&!_)l?v(null):p();else{const U=l?0:s,F=U*4;let A=y.clippingState||null;f.value=A,A=v(T,g,F,E);for(let D=0;D!==F;++D)A[D]=t[D];y.clippingState=A,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=U}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(x,g,E,T){const C=x!==null?x.length:0;let _=null;if(C!==0){if(_=f.value,T!==!0||_===null){const y=E+C*4,U=g.matrixWorldInverse;h.getNormalMatrix(U),(_===null||_.length<y)&&(_=new Float32Array(y));for(let F=0,A=E;F!==C;++F,A+=4)u.copy(x[F]).applyMatrix4(U,h),u.normal.toArray(_,A),_[A+3]=u.constant}f.value=_,f.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,_}}const ss=4,Og=[.125,.215,.35,.446,.526,.582],Os=20,vb=256,Ia=new $0,Fg=new Pt;let Nd=null,Ud=0,Od=0,Fd=!1;const gb=new $;class kg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,s=.1,o=100,l={}){const{size:u=256,position:h=gb}=l;Nd=this._renderer.getRenderTarget(),Ud=this._renderer.getActiveCubeFace(),Od=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,s,o,f,h),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Nd,Ud,Od),this._renderer.xr.enabled=Fd,e.scissorTest=!1,Ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zs||e.mapping===zo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nd=this._renderer.getRenderTarget(),Ud=this._renderer.getActiveCubeFace(),Od=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:br,format:Fi,colorSpace:tl,depthBuffer:!1},o=zg(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zg(e,t,s);const{_lodMax:l}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=_b(l)),this._blurMaterial=yb(l,e,t),this._ggxMaterial=xb(l,e,t)}return o}_compileMaterial(e){const t=new ti(new rr,e);this._renderer.compile(t,Ia)}_sceneToCubeUV(e,t,s,o,l){const f=new xi(90,1,t,s),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],x=this._renderer,g=x.autoClear,E=x.toneMapping;x.getClearColor(Fg),x.toneMapping=tr,x.autoClear=!1,x.state.buffers.depth.getReversed()&&(x.setRenderTarget(o),x.clearDepth(),x.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ti(new ll,new al({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,_=C.material;let y=!1;const U=e.background;U?U.isColor&&(_.color.copy(U),e.background=null,y=!0):(_.color.copy(Fg),y=!0);for(let F=0;F<6;F++){const A=F%3;A===0?(f.up.set(0,p[F],0),f.position.set(l.x,l.y,l.z),f.lookAt(l.x+v[F],l.y,l.z)):A===1?(f.up.set(0,0,p[F]),f.position.set(l.x,l.y,l.z),f.lookAt(l.x,l.y+v[F],l.z)):(f.up.set(0,p[F],0),f.position.set(l.x,l.y,l.z),f.lookAt(l.x,l.y,l.z+v[F]));const D=this._cubeSize;Ao(o,A*D,F>2?D:0,D,D),x.setRenderTarget(o),y&&x.render(C,f),x.render(e,f)}x.toneMapping=E,x.autoClear=g,e.background=U}_textureToCubeUV(e,t){const s=this._renderer,o=e.mapping===zs||e.mapping===zo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bg());const l=o?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=l;const h=l.uniforms;h.envMap.value=e;const f=this._cubeSize;Ao(t,0,0,3*f,2*f),s.setRenderTarget(t),s.render(u,Ia)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const o=this._lodMeshes.length;for(let l=1;l<o;l++)this._applyGGXFilter(e,l-1,l);t.autoClear=s}_applyGGXFilter(e,t,s){const o=this._renderer,l=this._pingPongRenderTarget,u=this._ggxMaterial,h=this._lodMeshes[s];h.material=u;const f=u.uniforms,p=s/(this._lodMeshes.length-1),v=t/(this._lodMeshes.length-1),x=Math.sqrt(p*p-v*v),g=0+p*1.25,E=x*g,{_lodMax:T}=this,C=this._sizeLods[s],_=3*C*(s>T-ss?s-T+ss:0),y=4*(this._cubeSize-C);f.envMap.value=e.texture,f.roughness.value=E,f.mipInt.value=T-t,Ao(l,_,y,3*C,2*C),o.setRenderTarget(l),o.render(h,Ia),f.envMap.value=l.texture,f.roughness.value=0,f.mipInt.value=T-s,Ao(e,_,y,3*C,2*C),o.setRenderTarget(e),o.render(h,Ia)}_blur(e,t,s,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,s,o,"latitudinal",l),this._halfBlur(u,e,s,s,o,"longitudinal",l)}_halfBlur(e,t,s,o,l,u,h){const f=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&wt("blur direction must be either latitudinal or longitudinal!");const v=3,x=this._lodMeshes[o];x.material=p;const g=p.uniforms,E=this._sizeLods[s]-1,T=isFinite(l)?Math.PI/(2*E):2*Math.PI/(2*Os-1),C=l/T,_=isFinite(l)?1+Math.floor(v*C):Os;_>Os&&st(`sigmaRadians, ${l}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Os}`);const y=[];let U=0;for(let O=0;O<Os;++O){const M=O/C,L=Math.exp(-M*M/2);y.push(L),O===0?U+=L:O<_&&(U+=2*L)}for(let O=0;O<y.length;O++)y[O]=y[O]/U;g.envMap.value=e.texture,g.samples.value=_,g.weights.value=y,g.latitudinal.value=u==="latitudinal",h&&(g.poleAxis.value=h);const{_lodMax:F}=this;g.dTheta.value=T,g.mipInt.value=F-s;const A=this._sizeLods[o],D=3*A*(o>F-ss?o-F+ss:0),P=4*(this._cubeSize-A);Ao(t,D,P,3*A,2*A),f.setRenderTarget(t),f.render(x,Ia)}}function _b(n){const e=[],t=[],s=[];let o=n;const l=n-ss+1+Og.length;for(let u=0;u<l;u++){const h=Math.pow(2,o);e.push(h);let f=1/h;u>n-ss?f=Og[u-n+ss-1]:u===0&&(f=0),t.push(f);const p=1/(h-2),v=-p,x=1+p,g=[v,v,x,v,x,x,v,v,x,x,v,x],E=6,T=6,C=3,_=2,y=1,U=new Float32Array(C*T*E),F=new Float32Array(_*T*E),A=new Float32Array(y*T*E);for(let P=0;P<E;P++){const O=P%3*2/3-1,M=P>2?0:-1,L=[O,M,0,O+2/3,M,0,O+2/3,M+1,0,O,M,0,O+2/3,M+1,0,O,M+1,0];U.set(L,C*T*P),F.set(g,_*T*P);const V=[P,P,P,P,P,P];A.set(V,y*T*P)}const D=new rr;D.setAttribute("position",new nr(U,C)),D.setAttribute("uv",new nr(F,_)),D.setAttribute("faceIndex",new nr(A,y)),s.push(new ti(D,null)),o>ss&&o--}return{lodMeshes:s,sizeLods:e,sigmas:t}}function zg(n,e,t){const s=new ki(n,e,t);return s.texture.mapping=fu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Ao(n,e,t,s,o){n.viewport.set(e,t,s,o),n.scissor.set(e,t,s,o)}function xb(n,e,t){return new Si({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:mu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function yb(n,e,t){const s=new Float32Array(Os),o=new $(0,1,0);return new Si({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function Bg(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function Hg(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function mu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class K0 extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new G0(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new ll(5,5,5),l=new Si({name:"CubemapFromEquirect",uniforms:Vo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Jn,blending:Sr});l.uniforms.tEquirect.value=t;const u=new ti(o,l),h=t.minFilter;return t.minFilter===rs&&(t.minFilter=fn),new Tw(1,10,this).update(e,u),t.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,s=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,s,o);e.setRenderTarget(l)}}function Eb(n){let e=new WeakMap,t=new WeakMap,s=null;function o(g,E=!1){return g==null?null:E?u(g):l(g)}function l(g){if(g&&g.isTexture){const E=g.mapping;if(E===cd||E===ud)if(e.has(g)){const T=e.get(g).texture;return h(T,g.mapping)}else{const T=g.image;if(T&&T.height>0){const C=new K0(T.height);return C.fromEquirectangularTexture(n,g),e.set(g,C),g.addEventListener("dispose",p),h(C.texture,g.mapping)}else return null}}return g}function u(g){if(g&&g.isTexture){const E=g.mapping,T=E===cd||E===ud,C=E===zs||E===zo;if(T||C){let _=t.get(g);const y=_!==void 0?_.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==y)return s===null&&(s=new kg(n)),_=T?s.fromEquirectangular(g,_):s.fromCubemap(g,_),_.texture.pmremVersion=g.pmremVersion,t.set(g,_),_.texture;if(_!==void 0)return _.texture;{const U=g.image;return T&&U&&U.height>0||C&&U&&f(U)?(s===null&&(s=new kg(n)),_=T?s.fromEquirectangular(g):s.fromCubemap(g),_.texture.pmremVersion=g.pmremVersion,t.set(g,_),g.addEventListener("dispose",v),_.texture):null}}}return g}function h(g,E){return E===cd?g.mapping=zs:E===ud&&(g.mapping=zo),g}function f(g){let E=0;const T=6;for(let C=0;C<T;C++)g[C]!==void 0&&E++;return E===T}function p(g){const E=g.target;E.removeEventListener("dispose",p);const T=e.get(E);T!==void 0&&(e.delete(E),T.dispose())}function v(g){const E=g.target;E.removeEventListener("dispose",v);const T=t.get(E);T!==void 0&&(t.delete(E),T.dispose())}function x(){e=new WeakMap,t=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:o,dispose:x}}function Sb(n){const e={};function t(s){if(e[s]!==void 0)return e[s];const o=n.getExtension(s);return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const o=t(s);return o===null&&No("WebGLRenderer: "+s+" extension not supported."),o}}}function Mb(n,e,t,s){const o={},l=new WeakMap;function u(x){const g=x.target;g.index!==null&&e.remove(g.index);for(const T in g.attributes)e.remove(g.attributes[T]);g.removeEventListener("dispose",u),delete o[g.id];const E=l.get(g);E&&(e.remove(E),l.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function h(x,g){return o[g.id]===!0||(g.addEventListener("dispose",u),o[g.id]=!0,t.memory.geometries++),g}function f(x){const g=x.attributes;for(const E in g)e.update(g[E],n.ARRAY_BUFFER)}function p(x){const g=[],E=x.index,T=x.attributes.position;let C=0;if(T===void 0)return;if(E!==null){const U=E.array;C=E.version;for(let F=0,A=U.length;F<A;F+=3){const D=U[F+0],P=U[F+1],O=U[F+2];g.push(D,P,P,O,O,D)}}else{const U=T.array;C=T.version;for(let F=0,A=U.length/3-1;F<A;F+=3){const D=F+0,P=F+1,O=F+2;g.push(D,P,P,O,O,D)}}const _=new(T.count>=65535?H0:B0)(g,1);_.version=C;const y=l.get(x);y&&e.remove(y),l.set(x,_)}function v(x){const g=l.get(x);if(g){const E=x.index;E!==null&&g.version<E.version&&p(x)}else p(x);return l.get(x)}return{get:h,update:f,getWireframeAttribute:v}}function wb(n,e,t){let s;function o(x){s=x}let l,u;function h(x){l=x.type,u=x.bytesPerElement}function f(x,g){n.drawElements(s,g,l,x*u),t.update(g,s,1)}function p(x,g,E){E!==0&&(n.drawElementsInstanced(s,g,l,x*u,E),t.update(g,s,E))}function v(x,g,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,g,0,l,x,0,E);let C=0;for(let _=0;_<E;_++)C+=g[_];t.update(C,s,1)}this.setMode=o,this.setIndex=h,this.render=f,this.renderInstances=p,this.renderMultiDraw=v}function Tb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,u,h){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=h*(l/3);break;case n.LINES:t.lines+=h*(l/2);break;case n.LINE_STRIP:t.lines+=h*(l-1);break;case n.LINE_LOOP:t.lines+=h*l;break;case n.POINTS:t.points+=h*l;break;default:wt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function bb(n,e,t){const s=new WeakMap,o=new sn;function l(u,h,f){const p=u.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=v!==void 0?v.length:0;let g=s.get(h);if(g===void 0||g.count!==x){let V=function(){M.dispose(),s.delete(h),h.removeEventListener("dispose",V)};var E=V;g!==void 0&&g.texture.dispose();const T=h.morphAttributes.position!==void 0,C=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],U=h.morphAttributes.normal||[],F=h.morphAttributes.color||[];let A=0;T===!0&&(A=1),C===!0&&(A=2),_===!0&&(A=3);let D=h.attributes.position.count*A,P=1;D>e.maxTextureSize&&(P=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const O=new Float32Array(D*P*4*x),M=new k0(O,D,P,x);M.type=Qi,M.needsUpdate=!0;const L=A*4;for(let z=0;z<x;z++){const K=y[z],q=U[z],de=F[z],j=D*P*4*z;for(let ue=0;ue<K.count;ue++){const Z=ue*L;T===!0&&(o.fromBufferAttribute(K,ue),O[j+Z+0]=o.x,O[j+Z+1]=o.y,O[j+Z+2]=o.z,O[j+Z+3]=0),C===!0&&(o.fromBufferAttribute(q,ue),O[j+Z+4]=o.x,O[j+Z+5]=o.y,O[j+Z+6]=o.z,O[j+Z+7]=0),_===!0&&(o.fromBufferAttribute(de,ue),O[j+Z+8]=o.x,O[j+Z+9]=o.y,O[j+Z+10]=o.z,O[j+Z+11]=de.itemSize===4?o.w:1)}}g={count:x,texture:M,size:new Et(D,P)},s.set(h,g),h.addEventListener("dispose",V)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let T=0;for(let _=0;_<p.length;_++)T+=p[_];const C=h.morphTargetsRelative?1:1-T;f.getUniforms().setValue(n,"morphTargetBaseInfluence",C),f.getUniforms().setValue(n,"morphTargetInfluences",p)}f.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:l}}function Cb(n,e,t,s,o){let l=new WeakMap;function u(p){const v=o.render.frame,x=p.geometry,g=e.get(p,x);if(l.get(g)!==v&&(e.update(g),l.set(g,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",f)===!1&&p.addEventListener("dispose",f),l.get(p)!==v&&(t.update(p.instanceMatrix,n.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,n.ARRAY_BUFFER),l.set(p,v))),p.isSkinnedMesh){const E=p.skeleton;l.get(E)!==v&&(E.update(),l.set(E,v))}return g}function h(){l=new WeakMap}function f(p){const v=p.target;v.removeEventListener("dispose",f),s.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:u,dispose:h}}const Ab={[Zf]:"LINEAR_TONE_MAPPING",[M0]:"REINHARD_TONE_MAPPING",[w0]:"CINEON_TONE_MAPPING",[T0]:"ACES_FILMIC_TONE_MAPPING",[C0]:"AGX_TONE_MAPPING",[A0]:"NEUTRAL_TONE_MAPPING",[b0]:"CUSTOM_TONE_MAPPING"};function Rb(n,e,t,s,o,l){const u=new ki(e,t,{type:n,depthBuffer:o,stencilBuffer:l,samples:s?4:0,depthTexture:o?new Bo(e,t):void 0}),h=new ki(e,t,{type:br,depthBuffer:!1,stencilBuffer:!1}),f=new rr;f.setAttribute("position",new Ei([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ei([0,2,0,0,2,0],2));const p=new gw({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new ti(f,p),x=new $0(-1,1,1,-1,0,1);let g=null,E=null,T=!1,C,_=null,y=[],U=!1;this.setSize=function(F,A){u.setSize(F,A),h.setSize(F,A);for(let D=0;D<y.length;D++){const P=y[D];P.setSize&&P.setSize(F,A)}},this.setEffects=function(F){y=F,U=y.length>0&&y[0].isRenderPass===!0;const A=u.width,D=u.height;for(let P=0;P<y.length;P++){const O=y[P];O.setSize&&O.setSize(A,D)}},this.begin=function(F,A){if(T||F.toneMapping===tr&&y.length===0)return!1;if(_=A,A!==null){const D=A.width,P=A.height;(u.width!==D||u.height!==P)&&this.setSize(D,P)}return U===!1&&F.setRenderTarget(u),C=F.toneMapping,F.toneMapping=tr,!0},this.hasRenderPass=function(){return U},this.end=function(F,A){F.toneMapping=C,T=!0;let D=u,P=h;for(let O=0;O<y.length;O++){const M=y[O];if(M.enabled!==!1&&(M.render(F,P,D,A),M.needsSwap!==!1)){const L=D;D=P,P=L}}if(g!==F.outputColorSpace||E!==F.toneMapping){g=F.outputColorSpace,E=F.toneMapping,p.defines={},xt.getTransfer(g)===Ft&&(p.defines.SRGB_TRANSFER="");const O=Ab[E];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=D.texture,F.setRenderTarget(_),F.render(v,x),_=null,T=!1},this.isCompositing=function(){return T},this.dispose=function(){u.depthTexture&&u.depthTexture.dispose(),u.dispose(),h.dispose(),f.dispose(),p.dispose()}}const j0=new Mn,If=new Bo(1,1),Q0=new k0,J0=new qM,e_=new G0,Vg=[],Gg=[],Wg=new Float32Array(16),Xg=new Float32Array(9),Yg=new Float32Array(4);function Xo(n,e,t){const s=n[0];if(s<=0||s>0)return n;const o=e*t;let l=Vg[o];if(l===void 0&&(l=new Float32Array(o),Vg[o]=l),e!==0){s.toArray(l,0);for(let u=1,h=0;u!==e;++u)h+=t,n[u].toArray(l,h)}return l}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,s=n.length;t<s;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,s=e.length;t<s;t++)n[t]=e[t]}function vu(n,e){let t=Gg[e];t===void 0&&(t=new Int32Array(e),Gg[e]=t);for(let s=0;s!==e;++s)t[s]=n.allocateTextureUnit();return t}function Pb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function Ib(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function Db(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function Nb(n,e){const t=this.cache,s=e.elements;if(s===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,s))return;Yg.set(s),n.uniformMatrix2fv(this.addr,!1,Yg),mn(t,s)}}function Ub(n,e){const t=this.cache,s=e.elements;if(s===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,s))return;Xg.set(s),n.uniformMatrix3fv(this.addr,!1,Xg),mn(t,s)}}function Ob(n,e){const t=this.cache,s=e.elements;if(s===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,s))return;Wg.set(s),n.uniformMatrix4fv(this.addr,!1,Wg),mn(t,s)}}function Fb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function kb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function zb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function Bb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function Hb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function Gb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function Wb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function Xb(n,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o);let l;this.type===n.SAMPLER_2D_SHADOW?(If.compareFunction=t.isReversedDepthBuffer()?ip:np,l=If):l=j0,t.setTexture2D(e||l,o)}function Yb(n,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||J0,o)}function $b(n,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o),t.setTextureCube(e||e_,o)}function qb(n,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(n.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||Q0,o)}function Zb(n){switch(n){case 5126:return Pb;case 35664:return Lb;case 35665:return Ib;case 35666:return Db;case 35674:return Nb;case 35675:return Ub;case 35676:return Ob;case 5124:case 35670:return Fb;case 35667:case 35671:return kb;case 35668:case 35672:return zb;case 35669:case 35673:return Bb;case 5125:return Hb;case 36294:return Vb;case 36295:return Gb;case 36296:return Wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return qb}}function Kb(n,e){n.uniform1fv(this.addr,e)}function jb(n,e){const t=Xo(e,this.size,2);n.uniform2fv(this.addr,t)}function Qb(n,e){const t=Xo(e,this.size,3);n.uniform3fv(this.addr,t)}function Jb(n,e){const t=Xo(e,this.size,4);n.uniform4fv(this.addr,t)}function eC(n,e){const t=Xo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function tC(n,e){const t=Xo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function nC(n,e){const t=Xo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function iC(n,e){n.uniform1iv(this.addr,e)}function rC(n,e){n.uniform2iv(this.addr,e)}function sC(n,e){n.uniform3iv(this.addr,e)}function oC(n,e){n.uniform4iv(this.addr,e)}function aC(n,e){n.uniform1uiv(this.addr,e)}function lC(n,e){n.uniform2uiv(this.addr,e)}function cC(n,e){n.uniform3uiv(this.addr,e)}function uC(n,e){n.uniform4uiv(this.addr,e)}function hC(n,e,t){const s=this.cache,o=e.length,l=vu(t,o);pn(s,l)||(n.uniform1iv(this.addr,l),mn(s,l));let u;this.type===n.SAMPLER_2D_SHADOW?u=If:u=j0;for(let h=0;h!==o;++h)t.setTexture2D(e[h]||u,l[h])}function dC(n,e,t){const s=this.cache,o=e.length,l=vu(t,o);pn(s,l)||(n.uniform1iv(this.addr,l),mn(s,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||J0,l[u])}function fC(n,e,t){const s=this.cache,o=e.length,l=vu(t,o);pn(s,l)||(n.uniform1iv(this.addr,l),mn(s,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||e_,l[u])}function pC(n,e,t){const s=this.cache,o=e.length,l=vu(t,o);pn(s,l)||(n.uniform1iv(this.addr,l),mn(s,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Q0,l[u])}function mC(n){switch(n){case 5126:return Kb;case 35664:return jb;case 35665:return Qb;case 35666:return Jb;case 35674:return eC;case 35675:return tC;case 35676:return nC;case 5124:case 35670:return iC;case 35667:case 35671:return rC;case 35668:case 35672:return sC;case 35669:case 35673:return oC;case 5125:return aC;case 36294:return lC;case 36295:return cC;case 36296:return uC;case 35678:case 36198:case 36298:case 36306:case 35682:return hC;case 35679:case 36299:case 36307:return dC;case 35680:case 36300:case 36308:case 36293:return fC;case 36289:case 36303:case 36311:case 36292:return pC}}class vC{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=Zb(t.type)}}class gC{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mC(t.type)}}class _C{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const h=o[l];h.setValue(e,t[h.id],s)}}}const kd=/(\w+)(\])?(\[|\.)?/g;function $g(n,e){n.seq.push(e),n.map[e.id]=e}function xC(n,e,t){const s=n.name,o=s.length;for(kd.lastIndex=0;;){const l=kd.exec(s),u=kd.lastIndex;let h=l[1];const f=l[2]==="]",p=l[3];if(f&&(h=h|0),p===void 0||p==="["&&u+2===o){$g(t,p===void 0?new vC(h,n,e):new gC(h,n,e));break}else{let x=t.map[h];x===void 0&&(x=new _C(h),$g(t,x)),t=x}}}class Kc{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const h=e.getActiveUniform(t,u),f=e.getUniformLocation(t,h.name);xC(h,f,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,s,o){const l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){const o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,u=t.length;l!==u;++l){const h=t[l],f=s[h.id];f.needsUpdate!==!1&&h.setValue(e,f.value,o)}}static seqWithValue(e,t){const s=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&s.push(u)}return s}}function qg(n,e,t){const s=n.createShader(e);return n.shaderSource(s,t),n.compileShader(s),s}const yC=37297;let EC=0;function SC(n,e){const t=n.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const h=u+1;s.push(`${h===e?">":" "} ${h}: ${t[u]}`)}return s.join(`
`)}const Zg=new ht;function MC(n){xt._getMatrix(Zg,xt.workingColorSpace,n);const e=`mat3( ${Zg.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case nu:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kg(n,e,t){const s=n.getShaderParameter(e,n.COMPILE_STATUS),l=(n.getShaderInfoLog(e)||"").trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const h=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+SC(n.getShaderSource(e),h)}else return l}function wC(n,e){const t=MC(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const TC={[Zf]:"Linear",[M0]:"Reinhard",[w0]:"Cineon",[T0]:"ACESFilmic",[C0]:"AgX",[A0]:"Neutral",[b0]:"Custom"};function bC(n,e){const t=TC[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bc=new $;function CC(){xt.getLuminanceCoefficients(Bc);const n=Bc.x.toFixed(4),e=Bc.y.toFixed(4),t=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AC(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function RC(n){const e=[];for(const t in n){const s=n[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function PC(n,e){const t={},s=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const l=n.getActiveAttrib(e,o),u=l.name;let h=1;l.type===n.FLOAT_MAT2&&(h=2),l.type===n.FLOAT_MAT3&&(h=3),l.type===n.FLOAT_MAT4&&(h=4),t[u]={type:l.type,location:n.getAttribLocation(e,u),locationSize:h}}return t}function Fa(n){return n!==""}function jg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const LC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Df(n){return n.replace(LC,DC)}const IC=new Map;function DC(n,e){let t=ft[e];if(t===void 0){const s=IC.get(e);if(s!==void 0)t=ft[s],st('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Df(t)}const NC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jg(n){return n.replace(NC,UC)}function UC(n,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function e0(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const OC={[Xc]:"SHADOWMAP_TYPE_PCF",[Oa]:"SHADOWMAP_TYPE_VSM"};function FC(n){return OC[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const kC={[zs]:"ENVMAP_TYPE_CUBE",[zo]:"ENVMAP_TYPE_CUBE",[fu]:"ENVMAP_TYPE_CUBE_UV"};function zC(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":kC[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const BC={[zo]:"ENVMAP_MODE_REFRACTION"};function HC(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":BC[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const VC={[S0]:"ENVMAP_BLENDING_MULTIPLY",[dM]:"ENVMAP_BLENDING_MIX",[fM]:"ENVMAP_BLENDING_ADD"};function GC(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":VC[n.combine]||"ENVMAP_BLENDING_NONE"}function WC(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function XC(n,e,t,s){const o=n.getContext(),l=t.defines;let u=t.vertexShader,h=t.fragmentShader;const f=FC(t),p=zC(t),v=HC(t),x=GC(t),g=WC(t),E=AC(t),T=RC(l),C=o.createProgram();let _,y,U=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Fa).join(`
`),_.length>0&&(_+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Fa).join(`
`),y.length>0&&(y+=`
`)):(_=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),y=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",t.envMap?"#define "+x:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tr?"#define TONE_MAPPING":"",t.toneMapping!==tr?ft.tonemapping_pars_fragment:"",t.toneMapping!==tr?bC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,wC("linearToOutputTexel",t.outputColorSpace),CC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),u=Df(u),u=jg(u,t),u=Qg(u,t),h=Df(h),h=jg(h,t),h=Qg(h,t),u=Jg(u),h=Jg(h),t.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,_=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,y=["#define varying in",t.glslVersion===ug?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ug?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const F=U+_+u,A=U+y+h,D=qg(o,o.VERTEX_SHADER,F),P=qg(o,o.FRAGMENT_SHADER,A);o.attachShader(C,D),o.attachShader(C,P),t.index0AttributeName!==void 0?o.bindAttribLocation(C,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(C,0,"position"),o.linkProgram(C);function O(z){if(n.debug.checkShaderErrors){const K=o.getProgramInfoLog(C)||"",q=o.getShaderInfoLog(D)||"",de=o.getShaderInfoLog(P)||"",j=K.trim(),ue=q.trim(),Z=de.trim();let X=!0,le=!0;if(o.getProgramParameter(C,o.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,C,D,P);else{const ce=Kg(o,D,"vertex"),N=Kg(o,P,"fragment");wt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(C,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+j+`
`+ce+`
`+N)}else j!==""?st("WebGLProgram: Program Info Log:",j):(ue===""||Z==="")&&(le=!1);le&&(z.diagnostics={runnable:X,programLog:j,vertexShader:{log:ue,prefix:_},fragmentShader:{log:Z,prefix:y}})}o.deleteShader(D),o.deleteShader(P),M=new Kc(o,C),L=PC(o,C)}let M;this.getUniforms=function(){return M===void 0&&O(this),M};let L;this.getAttributes=function(){return L===void 0&&O(this),L};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=o.getProgramParameter(C,yC)),V},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(C),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=EC++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=D,this.fragmentShader=P,this}let YC=0;class $C{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,s){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new qC(e),t.set(e,s)),s}}class qC{constructor(e){this.id=YC++,this.code=e,this.usedTimes=0}}function ZC(n){return n===Bs||n===eu||n===tu}function KC(n,e,t,s,o,l){const u=new op,h=new $C,f=new Set,p=[],v=new Map,x=s.logarithmicDepthBuffer;let g=s.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(M){return f.add(M),M===0?"uv":`uv${M}`}function C(M,L,V,z,K,q){const de=z.fog,j=K.geometry,ue=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,Z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,X=e.get(M.envMap||ue,Z),le=X&&X.mapping===fu?X.image.height:null,ce=E[M.type];M.precision!==null&&(g=s.getMaxPrecision(M.precision),g!==M.precision&&st("WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));const N=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Q=N!==void 0?N.length:0;let re=0;j.morphAttributes.position!==void 0&&(re=1),j.morphAttributes.normal!==void 0&&(re=2),j.morphAttributes.color!==void 0&&(re=3);let Ce,Te,ee,ge;if(ce){const He=ji[ce];Ce=He.vertexShader,Te=He.fragmentShader}else{Ce=M.vertexShader,Te=M.fragmentShader;const He=h.getVertexShaderStage(M),kt=h.getFragmentShaderStage(M);h.update(M,He,kt),ee=He.id,ge=kt.id}const pe=n.getRenderTarget(),Oe=n.state.buffers.depth.getReversed(),qe=K.isInstancedMesh===!0,Je=K.isBatchedMesh===!0,Wt=!!M.map,dt=!!M.matcap,Rt=!!X,St=!!M.aoMap,_t=!!M.lightMap,Xt=!!M.bumpMap&&M.wireframe===!1,tn=!!M.normalMap,nn=!!M.displacementMap,jt=!!M.emissiveMap,Nt=!!M.metalnessMap,Yt=!!M.roughnessMap,G=M.anisotropy>0,wn=M.clearcoat>0,Ct=M.dispersion>0,R=M.iridescence>0,S=M.sheen>0,Y=M.transmission>0,se=G&&!!M.anisotropyMap,he=wn&&!!M.clearcoatMap,Se=wn&&!!M.clearcoatNormalMap,Pe=wn&&!!M.clearcoatRoughnessMap,fe=R&&!!M.iridescenceMap,ve=R&&!!M.iridescenceThicknessMap,Ie=S&&!!M.sheenColorMap,Ye=S&&!!M.sheenRoughnessMap,De=!!M.specularMap,Re=!!M.specularColorMap,Qe=!!M.specularIntensityMap,et=Y&&!!M.transmissionMap,rt=Y&&!!M.thicknessMap,B=!!M.gradientMap,Ae=!!M.alphaMap,me=M.alphaTest>0,Le=!!M.alphaHash,Ne=!!M.extensions;let _e=tr;M.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(_e=n.toneMapping);const Ge={shaderID:ce,shaderType:M.type,shaderName:M.name,vertexShader:Ce,fragmentShader:Te,defines:M.defines,customVertexShaderID:ee,customFragmentShaderID:ge,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:Je,batchingColor:Je&&K._colorsTexture!==null,instancing:qe,instancingColor:qe&&K.instanceColor!==null,instancingMorph:qe&&K.morphTexture!==null,outputColorSpace:pe===null?n.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Wt,matcap:dt,envMap:Rt,envMapMode:Rt&&X.mapping,envMapCubeUVHeight:le,aoMap:St,lightMap:_t,bumpMap:Xt,normalMap:tn,displacementMap:nn,emissiveMap:jt,normalMapObjectSpace:tn&&M.normalMapType===vM,normalMapTangentSpace:tn&&M.normalMapType===ag,packedNormalMap:tn&&M.normalMapType===ag&&ZC(M.normalMap.format),metalnessMap:Nt,roughnessMap:Yt,anisotropy:G,anisotropyMap:se,clearcoat:wn,clearcoatMap:he,clearcoatNormalMap:Se,clearcoatRoughnessMap:Pe,dispersion:Ct,iridescence:R,iridescenceMap:fe,iridescenceThicknessMap:ve,sheen:S,sheenColorMap:Ie,sheenRoughnessMap:Ye,specularMap:De,specularColorMap:Re,specularIntensityMap:Qe,transmission:Y,transmissionMap:et,thicknessMap:rt,gradientMap:B,opaque:M.transparent===!1&&M.blending===Do&&M.alphaToCoverage===!1,alphaMap:Ae,alphaTest:me,alphaHash:Le,combine:M.combine,mapUv:Wt&&T(M.map.channel),aoMapUv:St&&T(M.aoMap.channel),lightMapUv:_t&&T(M.lightMap.channel),bumpMapUv:Xt&&T(M.bumpMap.channel),normalMapUv:tn&&T(M.normalMap.channel),displacementMapUv:nn&&T(M.displacementMap.channel),emissiveMapUv:jt&&T(M.emissiveMap.channel),metalnessMapUv:Nt&&T(M.metalnessMap.channel),roughnessMapUv:Yt&&T(M.roughnessMap.channel),anisotropyMapUv:se&&T(M.anisotropyMap.channel),clearcoatMapUv:he&&T(M.clearcoatMap.channel),clearcoatNormalMapUv:Se&&T(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&T(M.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&T(M.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&T(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&T(M.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&T(M.sheenRoughnessMap.channel),specularMapUv:De&&T(M.specularMap.channel),specularColorMapUv:Re&&T(M.specularColorMap.channel),specularIntensityMapUv:Qe&&T(M.specularIntensityMap.channel),transmissionMapUv:et&&T(M.transmissionMap.channel),thicknessMapUv:rt&&T(M.thicknessMap.channel),alphaMapUv:Ae&&T(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(tn||G),vertexNormals:!!j.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!j.attributes.uv&&(Wt||Ae),fog:!!de,useFog:M.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||j.attributes.normal===void 0&&tn===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:Oe,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:re,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&V.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:Wt&&M.map.isVideoTexture===!0&&xt.getTransfer(M.map.colorSpace)===Ft,decodeVideoTextureEmissive:jt&&M.emissiveMap.isVideoTexture===!0&&xt.getTransfer(M.emissiveMap.colorSpace)===Ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===yr,flipSided:M.side===Jn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ne&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&M.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ge.vertexUv1s=f.has(1),Ge.vertexUv2s=f.has(2),Ge.vertexUv3s=f.has(3),f.clear(),Ge}function _(M){const L=[];if(M.shaderID?L.push(M.shaderID):(L.push(M.customVertexShaderID),L.push(M.customFragmentShaderID)),M.defines!==void 0)for(const V in M.defines)L.push(V),L.push(M.defines[V]);return M.isRawShaderMaterial===!1&&(y(L,M),U(L,M),L.push(n.outputColorSpace)),L.push(M.customProgramCacheKey),L.join()}function y(M,L){M.push(L.precision),M.push(L.outputColorSpace),M.push(L.envMapMode),M.push(L.envMapCubeUVHeight),M.push(L.mapUv),M.push(L.alphaMapUv),M.push(L.lightMapUv),M.push(L.aoMapUv),M.push(L.bumpMapUv),M.push(L.normalMapUv),M.push(L.displacementMapUv),M.push(L.emissiveMapUv),M.push(L.metalnessMapUv),M.push(L.roughnessMapUv),M.push(L.anisotropyMapUv),M.push(L.clearcoatMapUv),M.push(L.clearcoatNormalMapUv),M.push(L.clearcoatRoughnessMapUv),M.push(L.iridescenceMapUv),M.push(L.iridescenceThicknessMapUv),M.push(L.sheenColorMapUv),M.push(L.sheenRoughnessMapUv),M.push(L.specularMapUv),M.push(L.specularColorMapUv),M.push(L.specularIntensityMapUv),M.push(L.transmissionMapUv),M.push(L.thicknessMapUv),M.push(L.combine),M.push(L.fogExp2),M.push(L.sizeAttenuation),M.push(L.morphTargetsCount),M.push(L.morphAttributeCount),M.push(L.numDirLights),M.push(L.numPointLights),M.push(L.numSpotLights),M.push(L.numSpotLightMaps),M.push(L.numHemiLights),M.push(L.numRectAreaLights),M.push(L.numDirLightShadows),M.push(L.numPointLightShadows),M.push(L.numSpotLightShadows),M.push(L.numSpotLightShadowsWithMaps),M.push(L.numLightProbes),M.push(L.shadowMapType),M.push(L.toneMapping),M.push(L.numClippingPlanes),M.push(L.numClipIntersection),M.push(L.depthPacking)}function U(M,L){u.disableAll(),L.instancing&&u.enable(0),L.instancingColor&&u.enable(1),L.instancingMorph&&u.enable(2),L.matcap&&u.enable(3),L.envMap&&u.enable(4),L.normalMapObjectSpace&&u.enable(5),L.normalMapTangentSpace&&u.enable(6),L.clearcoat&&u.enable(7),L.iridescence&&u.enable(8),L.alphaTest&&u.enable(9),L.vertexColors&&u.enable(10),L.vertexAlphas&&u.enable(11),L.vertexUv1s&&u.enable(12),L.vertexUv2s&&u.enable(13),L.vertexUv3s&&u.enable(14),L.vertexTangents&&u.enable(15),L.anisotropy&&u.enable(16),L.alphaHash&&u.enable(17),L.batching&&u.enable(18),L.dispersion&&u.enable(19),L.batchingColor&&u.enable(20),L.gradientMap&&u.enable(21),L.packedNormalMap&&u.enable(22),L.vertexNormals&&u.enable(23),M.push(u.mask),u.disableAll(),L.fog&&u.enable(0),L.useFog&&u.enable(1),L.flatShading&&u.enable(2),L.logarithmicDepthBuffer&&u.enable(3),L.reversedDepthBuffer&&u.enable(4),L.skinning&&u.enable(5),L.morphTargets&&u.enable(6),L.morphNormals&&u.enable(7),L.morphColors&&u.enable(8),L.premultipliedAlpha&&u.enable(9),L.shadowMapEnabled&&u.enable(10),L.doubleSided&&u.enable(11),L.flipSided&&u.enable(12),L.useDepthPacking&&u.enable(13),L.dithering&&u.enable(14),L.transmission&&u.enable(15),L.sheen&&u.enable(16),L.opaque&&u.enable(17),L.pointsUvs&&u.enable(18),L.decodeVideoTexture&&u.enable(19),L.decodeVideoTextureEmissive&&u.enable(20),L.alphaToCoverage&&u.enable(21),L.numLightProbeGrids>0&&u.enable(22),L.hasPositionAttribute&&u.enable(23),M.push(u.mask)}function F(M){const L=E[M.type];let V;if(L){const z=ji[L];V=pw.clone(z.uniforms)}else V=M.uniforms;return V}function A(M,L){let V=v.get(L);return V!==void 0?++V.usedTimes:(V=new XC(n,L,M,o),p.push(V),v.set(L,V)),V}function D(M){if(--M.usedTimes===0){const L=p.indexOf(M);p[L]=p[p.length-1],p.pop(),v.delete(M.cacheKey),M.destroy()}}function P(M){h.remove(M)}function O(){h.dispose()}return{getParameters:C,getProgramCacheKey:_,getUniforms:F,acquireProgram:A,releaseProgram:D,releaseShaderCache:P,programs:p,dispose:O}}function jC(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let h=n.get(u);return h===void 0&&(h={},n.set(u,h)),h}function s(u){n.delete(u)}function o(u,h,f){n.get(u)[h]=f}function l(){n=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function QC(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function t0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function n0(){const n=[];let e=0;const t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function u(g){let E=0;return g.isInstancedMesh&&(E+=2),g.isSkinnedMesh&&(E+=1),E}function h(g,E,T,C,_,y){let U=n[e];return U===void 0?(U={id:g.id,object:g,geometry:E,material:T,materialVariant:u(g),groupOrder:C,renderOrder:g.renderOrder,z:_,group:y},n[e]=U):(U.id=g.id,U.object=g,U.geometry=E,U.material=T,U.materialVariant=u(g),U.groupOrder=C,U.renderOrder=g.renderOrder,U.z=_,U.group=y),e++,U}function f(g,E,T,C,_,y){const U=h(g,E,T,C,_,y);T.transmission>0?s.push(U):T.transparent===!0?o.push(U):t.push(U)}function p(g,E,T,C,_,y){const U=h(g,E,T,C,_,y);T.transmission>0?s.unshift(U):T.transparent===!0?o.unshift(U):t.unshift(U)}function v(g,E,T){t.length>1&&t.sort(g||QC),s.length>1&&s.sort(E||t0),o.length>1&&o.sort(E||t0),T&&(t.reverse(),s.reverse(),o.reverse())}function x(){for(let g=e,E=n.length;g<E;g++){const T=n[g];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:f,unshift:p,finish:x,sort:v}}function JC(){let n=new WeakMap;function e(s,o){const l=n.get(s);let u;return l===void 0?(u=new n0,n.set(s,[u])):o>=l.length?(u=new n0,l.push(u)):u=l[o],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function eA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new Pt};break;case"SpotLight":t={position:new $,direction:new $,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":t={color:new Pt,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function tA(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let nA=0;function iA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rA(n){const e=new eA,t=tA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new $);const o=new $,l=new Kt,u=new Kt;function h(p){let v=0,x=0,g=0;for(let L=0;L<9;L++)s.probe[L].set(0,0,0);let E=0,T=0,C=0,_=0,y=0,U=0,F=0,A=0,D=0,P=0,O=0;p.sort(iA);for(let L=0,V=p.length;L<V;L++){const z=p[L],K=z.color,q=z.intensity,de=z.distance;let j=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Bs?j=z.shadow.map.texture:j=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)v+=K.r*q,x+=K.g*q,g+=K.b*q;else if(z.isLightProbe){for(let ue=0;ue<9;ue++)s.probe[ue].addScaledVector(z.sh.coefficients[ue],q);O++}else if(z.isDirectionalLight){const ue=e.get(z);if(ue.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const Z=z.shadow,X=t.get(z);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,s.directionalShadow[E]=X,s.directionalShadowMap[E]=j,s.directionalShadowMatrix[E]=z.shadow.matrix,U++}s.directional[E]=ue,E++}else if(z.isSpotLight){const ue=e.get(z);ue.position.setFromMatrixPosition(z.matrixWorld),ue.color.copy(K).multiplyScalar(q),ue.distance=de,ue.coneCos=Math.cos(z.angle),ue.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ue.decay=z.decay,s.spot[C]=ue;const Z=z.shadow;if(z.map&&(s.spotLightMap[D]=z.map,D++,Z.updateMatrices(z),z.castShadow&&P++),s.spotLightMatrix[C]=Z.matrix,z.castShadow){const X=t.get(z);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,s.spotShadow[C]=X,s.spotShadowMap[C]=j,A++}C++}else if(z.isRectAreaLight){const ue=e.get(z);ue.color.copy(K).multiplyScalar(q),ue.halfWidth.set(z.width*.5,0,0),ue.halfHeight.set(0,z.height*.5,0),s.rectArea[_]=ue,_++}else if(z.isPointLight){const ue=e.get(z);if(ue.color.copy(z.color).multiplyScalar(z.intensity),ue.distance=z.distance,ue.decay=z.decay,z.castShadow){const Z=z.shadow,X=t.get(z);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,X.shadowCameraNear=Z.camera.near,X.shadowCameraFar=Z.camera.far,s.pointShadow[T]=X,s.pointShadowMap[T]=j,s.pointShadowMatrix[T]=z.shadow.matrix,F++}s.point[T]=ue,T++}else if(z.isHemisphereLight){const ue=e.get(z);ue.skyColor.copy(z.color).multiplyScalar(q),ue.groundColor.copy(z.groundColor).multiplyScalar(q),s.hemi[y]=ue,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ue.LTC_FLOAT_1,s.rectAreaLTC2=Ue.LTC_FLOAT_2):(s.rectAreaLTC1=Ue.LTC_HALF_1,s.rectAreaLTC2=Ue.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=x,s.ambient[2]=g;const M=s.hash;(M.directionalLength!==E||M.pointLength!==T||M.spotLength!==C||M.rectAreaLength!==_||M.hemiLength!==y||M.numDirectionalShadows!==U||M.numPointShadows!==F||M.numSpotShadows!==A||M.numSpotMaps!==D||M.numLightProbes!==O)&&(s.directional.length=E,s.spot.length=C,s.rectArea.length=_,s.point.length=T,s.hemi.length=y,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=F,s.pointShadowMap.length=F,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=F,s.spotLightMatrix.length=A+D-P,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=O,M.directionalLength=E,M.pointLength=T,M.spotLength=C,M.rectAreaLength=_,M.hemiLength=y,M.numDirectionalShadows=U,M.numPointShadows=F,M.numSpotShadows=A,M.numSpotMaps=D,M.numLightProbes=O,s.version=nA++)}function f(p,v){let x=0,g=0,E=0,T=0,C=0;const _=v.matrixWorldInverse;for(let y=0,U=p.length;y<U;y++){const F=p[y];if(F.isDirectionalLight){const A=s.directional[x];A.direction.setFromMatrixPosition(F.matrixWorld),o.setFromMatrixPosition(F.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(_),x++}else if(F.isSpotLight){const A=s.spot[E];A.position.setFromMatrixPosition(F.matrixWorld),A.position.applyMatrix4(_),A.direction.setFromMatrixPosition(F.matrixWorld),o.setFromMatrixPosition(F.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(_),E++}else if(F.isRectAreaLight){const A=s.rectArea[T];A.position.setFromMatrixPosition(F.matrixWorld),A.position.applyMatrix4(_),u.identity(),l.copy(F.matrixWorld),l.premultiply(_),u.extractRotation(l),A.halfWidth.set(F.width*.5,0,0),A.halfHeight.set(0,F.height*.5,0),A.halfWidth.applyMatrix4(u),A.halfHeight.applyMatrix4(u),T++}else if(F.isPointLight){const A=s.point[g];A.position.setFromMatrixPosition(F.matrixWorld),A.position.applyMatrix4(_),g++}else if(F.isHemisphereLight){const A=s.hemi[C];A.direction.setFromMatrixPosition(F.matrixWorld),A.direction.transformDirection(_),C++}}}return{setup:h,setupView:f,state:s}}function i0(n){const e=new rA(n),t=[],s=[],o=[];function l(g){x.camera=g,t.length=0,s.length=0,o.length=0}function u(g){t.push(g)}function h(g){s.push(g)}function f(g){o.push(g)}function p(){e.setup(t)}function v(g){e.setupView(t,g)}const x={lightsArray:t,shadowsArray:s,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:x,setupLights:p,setupLightsView:v,pushLight:u,pushShadow:h,pushLightProbeGrid:f}}function sA(n){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let h;return u===void 0?(h=new i0(n),e.set(o,[h])):l>=u.length?(h=new i0(n),u.push(h)):h=u[l],h}function s(){e=new WeakMap}return{get:t,dispose:s}}const oA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aA=`uniform sampler2D shadow_pass;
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
}`,lA=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],cA=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],r0=new Kt,Da=new $,zd=new $;function uA(n,e,t){let s=new lp;const o=new Et,l=new Et,u=new sn,h=new _w,f=new xw,p={},v=t.maxTextureSize,x={[us]:Jn,[Jn]:us,[yr]:yr},g=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:oA,fragmentShader:aA}),E=g.clone();E.defines.HORIZONTAL_PASS=1;const T=new rr;T.setAttribute("position",new nr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new ti(T,g),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xc;let y=this.type;this.render=function(P,O,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||P.length===0)return;this.type===$S&&(st("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Xc);const L=n.getRenderTarget(),V=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),K=n.state;K.setBlending(Sr),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const q=y!==this.type;q&&O.traverse(function(de){de.material&&(Array.isArray(de.material)?de.material.forEach(j=>j.needsUpdate=!0):de.material.needsUpdate=!0)});for(let de=0,j=P.length;de<j;de++){const ue=P[de],Z=ue.shadow;if(Z===void 0){st("WebGLShadowMap:",ue,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;o.copy(Z.mapSize);const X=Z.getFrameExtents();o.multiply(X),l.copy(Z.mapSize),(o.x>v||o.y>v)&&(o.x>v&&(l.x=Math.floor(v/X.x),o.x=l.x*X.x,Z.mapSize.x=l.x),o.y>v&&(l.y=Math.floor(v/X.y),o.y=l.y*X.y,Z.mapSize.y=l.y));const le=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=le,Z.map===null||q===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Oa){if(ue.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new ki(o.x,o.y,{format:Bs,type:br,minFilter:fn,magFilter:fn,generateMipmaps:!1}),Z.map.texture.name=ue.name+".shadowMap",Z.map.depthTexture=new Bo(o.x,o.y,Qi),Z.map.depthTexture.name=ue.name+".shadowMapDepth",Z.map.depthTexture.format=Cr,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Rn,Z.map.depthTexture.magFilter=Rn}else ue.isPointLight?(Z.map=new K0(o.x),Z.map.depthTexture=new dw(o.x,ir)):(Z.map=new ki(o.x,o.y),Z.map.depthTexture=new Bo(o.x,o.y,ir)),Z.map.depthTexture.name=ue.name+".shadowMap",Z.map.depthTexture.format=Cr,this.type===Xc?(Z.map.depthTexture.compareFunction=le?ip:np,Z.map.depthTexture.minFilter=fn,Z.map.depthTexture.magFilter=fn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Rn,Z.map.depthTexture.magFilter=Rn);Z.camera.updateProjectionMatrix()}const ce=Z.map.isWebGLCubeRenderTarget?6:1;for(let N=0;N<ce;N++){if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,N),n.clear();else{N===0&&(n.setRenderTarget(Z.map),n.clear());const Q=Z.getViewport(N);u.set(l.x*Q.x,l.y*Q.y,l.x*Q.z,l.y*Q.w),K.viewport(u)}if(ue.isPointLight){const Q=Z.camera,re=Z.matrix,Ce=ue.distance||Q.far;Ce!==Q.far&&(Q.far=Ce,Q.updateProjectionMatrix()),Da.setFromMatrixPosition(ue.matrixWorld),Q.position.copy(Da),zd.copy(Q.position),zd.add(lA[N]),Q.up.copy(cA[N]),Q.lookAt(zd),Q.updateMatrixWorld(),re.makeTranslation(-Da.x,-Da.y,-Da.z),r0.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(r0,Q.coordinateSystem,Q.reversedDepth)}else Z.updateMatrices(ue);s=Z.getFrustum(),A(O,M,Z.camera,ue,this.type)}Z.isPointLightShadow!==!0&&this.type===Oa&&U(Z,M),Z.needsUpdate=!1}y=this.type,_.needsUpdate=!1,n.setRenderTarget(L,V,z)};function U(P,O){const M=e.update(C);g.defines.VSM_SAMPLES!==P.blurSamples&&(g.defines.VSM_SAMPLES=P.blurSamples,E.defines.VSM_SAMPLES=P.blurSamples,g.needsUpdate=!0,E.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new ki(o.x,o.y,{format:Bs,type:br})),g.uniforms.shadow_pass.value=P.map.depthTexture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(O,null,M,g,C,null),E.uniforms.shadow_pass.value=P.mapPass.texture,E.uniforms.resolution.value=P.mapSize,E.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(O,null,M,E,C,null)}function F(P,O,M,L){let V=null;const z=M.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(z!==void 0)V=z;else if(V=M.isPointLight===!0?f:h,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const K=V.uuid,q=O.uuid;let de=p[K];de===void 0&&(de={},p[K]=de);let j=de[q];j===void 0&&(j=V.clone(),de[q]=j,O.addEventListener("dispose",D)),V=j}if(V.visible=O.visible,V.wireframe=O.wireframe,L===Oa?V.side=O.shadowSide!==null?O.shadowSide:O.side:V.side=O.shadowSide!==null?O.shadowSide:x[O.side],V.alphaMap=O.alphaMap,V.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,V.map=O.map,V.clipShadows=O.clipShadows,V.clippingPlanes=O.clippingPlanes,V.clipIntersection=O.clipIntersection,V.displacementMap=O.displacementMap,V.displacementScale=O.displacementScale,V.displacementBias=O.displacementBias,V.wireframeLinewidth=O.wireframeLinewidth,V.linewidth=O.linewidth,M.isPointLight===!0&&V.isMeshDistanceMaterial===!0){const K=n.properties.get(V);K.light=M}return V}function A(P,O,M,L,V){if(P.visible===!1)return;if(P.layers.test(O.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&V===Oa)&&(!P.frustumCulled||s.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,P.matrixWorld);const q=e.update(P),de=P.material;if(Array.isArray(de)){const j=q.groups;for(let ue=0,Z=j.length;ue<Z;ue++){const X=j[ue],le=de[X.materialIndex];if(le&&le.visible){const ce=F(P,le,L,V);P.onBeforeShadow(n,P,O,M,q,ce,X),n.renderBufferDirect(M,null,q,ce,P,X),P.onAfterShadow(n,P,O,M,q,ce,X)}}}else if(de.visible){const j=F(P,de,L,V);P.onBeforeShadow(n,P,O,M,q,j,null),n.renderBufferDirect(M,null,q,j,P,null),P.onAfterShadow(n,P,O,M,q,j,null)}}const K=P.children;for(let q=0,de=K.length;q<de;q++)A(K[q],O,M,L,V)}function D(P){P.target.removeEventListener("dispose",D);for(const M in p){const L=p[M],V=P.target.uuid;V in L&&(L[V].dispose(),delete L[V])}}}function hA(n,e){function t(){let B=!1;const Ae=new sn;let me=null;const Le=new sn(0,0,0,0);return{setMask:function(Ne){me!==Ne&&!B&&(n.colorMask(Ne,Ne,Ne,Ne),me=Ne)},setLocked:function(Ne){B=Ne},setClear:function(Ne,_e,Ge,He,kt){kt===!0&&(Ne*=He,_e*=He,Ge*=He),Ae.set(Ne,_e,Ge,He),Le.equals(Ae)===!1&&(n.clearColor(Ne,_e,Ge,He),Le.copy(Ae))},reset:function(){B=!1,me=null,Le.set(-1,0,0,0)}}}function s(){let B=!1,Ae=!1,me=null,Le=null,Ne=null;return{setReversed:function(_e){if(Ae!==_e){const Ge=e.get("EXT_clip_control");_e?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Ae=_e;const He=Ne;Ne=null,this.setClear(He)}},getReversed:function(){return Ae},setTest:function(_e){_e?pe(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(_e){me!==_e&&!B&&(n.depthMask(_e),me=_e)},setFunc:function(_e){if(Ae&&(_e=bM[_e]),Le!==_e){switch(_e){case Wd:n.depthFunc(n.NEVER);break;case Xd:n.depthFunc(n.ALWAYS);break;case Yd:n.depthFunc(n.LESS);break;case ko:n.depthFunc(n.LEQUAL);break;case $d:n.depthFunc(n.EQUAL);break;case qd:n.depthFunc(n.GEQUAL);break;case Zd:n.depthFunc(n.GREATER);break;case Kd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=_e}},setLocked:function(_e){B=_e},setClear:function(_e){Ne!==_e&&(Ne=_e,Ae&&(_e=1-_e),n.clearDepth(_e))},reset:function(){B=!1,me=null,Le=null,Ne=null,Ae=!1}}}function o(){let B=!1,Ae=null,me=null,Le=null,Ne=null,_e=null,Ge=null,He=null,kt=null;return{setTest:function(Lt){B||(Lt?pe(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(Lt){Ae!==Lt&&!B&&(n.stencilMask(Lt),Ae=Lt)},setFunc:function(Lt,Pn,ci){(me!==Lt||Le!==Pn||Ne!==ci)&&(n.stencilFunc(Lt,Pn,ci),me=Lt,Le=Pn,Ne=ci)},setOp:function(Lt,Pn,ci){(_e!==Lt||Ge!==Pn||He!==ci)&&(n.stencilOp(Lt,Pn,ci),_e=Lt,Ge=Pn,He=ci)},setLocked:function(Lt){B=Lt},setClear:function(Lt){kt!==Lt&&(n.clearStencil(Lt),kt=Lt)},reset:function(){B=!1,Ae=null,me=null,Le=null,Ne=null,_e=null,Ge=null,He=null,kt=null}}}const l=new t,u=new s,h=new o,f=new WeakMap,p=new WeakMap;let v={},x={},g={},E=new WeakMap,T=[],C=null,_=!1,y=null,U=null,F=null,A=null,D=null,P=null,O=null,M=new Pt(0,0,0),L=0,V=!1,z=null,K=null,q=null,de=null,j=null;const ue=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,X=0;const le=n.getParameter(n.VERSION);le.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(le)[1]),Z=X>=1):le.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),Z=X>=2);let ce=null,N={};const Q=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),Ce=new sn().fromArray(Q),Te=new sn().fromArray(re);function ee(B,Ae,me,Le){const Ne=new Uint8Array(4),_e=n.createTexture();n.bindTexture(B,_e),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<me;Ge++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Ae,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(Ae+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return _e}const ge={};ge[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),ge[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ge[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),h.setClear(0),pe(n.DEPTH_TEST),u.setFunc(ko),Xt(!1),tn(ig),pe(n.CULL_FACE),St(Sr);function pe(B){v[B]!==!0&&(n.enable(B),v[B]=!0)}function Oe(B){v[B]!==!1&&(n.disable(B),v[B]=!1)}function qe(B,Ae){return g[B]!==Ae?(n.bindFramebuffer(B,Ae),g[B]=Ae,B===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=Ae),B===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Je(B,Ae){let me=T,Le=!1;if(B){me=E.get(Ae),me===void 0&&(me=[],E.set(Ae,me));const Ne=B.textures;if(me.length!==Ne.length||me[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,Ge=Ne.length;_e<Ge;_e++)me[_e]=n.COLOR_ATTACHMENT0+_e;me.length=Ne.length,Le=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Le=!0);Le&&n.drawBuffers(me)}function Wt(B){return C!==B?(n.useProgram(B),C=B,!0):!1}const dt={[Us]:n.FUNC_ADD,[ZS]:n.FUNC_SUBTRACT,[KS]:n.FUNC_REVERSE_SUBTRACT};dt[jS]=n.MIN,dt[QS]=n.MAX;const Rt={[JS]:n.ZERO,[eM]:n.ONE,[tM]:n.SRC_COLOR,[Vd]:n.SRC_ALPHA,[aM]:n.SRC_ALPHA_SATURATE,[sM]:n.DST_COLOR,[iM]:n.DST_ALPHA,[nM]:n.ONE_MINUS_SRC_COLOR,[Gd]:n.ONE_MINUS_SRC_ALPHA,[oM]:n.ONE_MINUS_DST_COLOR,[rM]:n.ONE_MINUS_DST_ALPHA,[lM]:n.CONSTANT_COLOR,[cM]:n.ONE_MINUS_CONSTANT_COLOR,[uM]:n.CONSTANT_ALPHA,[hM]:n.ONE_MINUS_CONSTANT_ALPHA};function St(B,Ae,me,Le,Ne,_e,Ge,He,kt,Lt){if(B===Sr){_===!0&&(Oe(n.BLEND),_=!1);return}if(_===!1&&(pe(n.BLEND),_=!0),B!==qS){if(B!==y||Lt!==V){if((U!==Us||D!==Us)&&(n.blendEquation(n.FUNC_ADD),U=Us,D=Us),Lt)switch(B){case Do:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rg:n.blendFunc(n.ONE,n.ONE);break;case sg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case og:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:wt("WebGLState: Invalid blending: ",B);break}else switch(B){case Do:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rg:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case sg:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case og:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",B);break}F=null,A=null,P=null,O=null,M.set(0,0,0),L=0,y=B,V=Lt}return}Ne=Ne||Ae,_e=_e||me,Ge=Ge||Le,(Ae!==U||Ne!==D)&&(n.blendEquationSeparate(dt[Ae],dt[Ne]),U=Ae,D=Ne),(me!==F||Le!==A||_e!==P||Ge!==O)&&(n.blendFuncSeparate(Rt[me],Rt[Le],Rt[_e],Rt[Ge]),F=me,A=Le,P=_e,O=Ge),(He.equals(M)===!1||kt!==L)&&(n.blendColor(He.r,He.g,He.b,kt),M.copy(He),L=kt),y=B,V=!1}function _t(B,Ae){B.side===yr?Oe(n.CULL_FACE):pe(n.CULL_FACE);let me=B.side===Jn;Ae&&(me=!me),Xt(me),B.blending===Do&&B.transparent===!1?St(Sr):St(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),u.setFunc(B.depthFunc),u.setTest(B.depthTest),u.setMask(B.depthWrite),l.setMask(B.colorWrite);const Le=B.stencilWrite;h.setTest(Le),Le&&(h.setMask(B.stencilWriteMask),h.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),h.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),jt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(B){z!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),z=B)}function tn(B){B!==XS?(pe(n.CULL_FACE),B!==K&&(B===ig?n.cullFace(n.BACK):B===YS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),K=B}function nn(B){B!==q&&(Z&&n.lineWidth(B),q=B)}function jt(B,Ae,me){B?(pe(n.POLYGON_OFFSET_FILL),(de!==Ae||j!==me)&&(de=Ae,j=me,u.getReversed()&&(Ae=-Ae),n.polygonOffset(Ae,me))):Oe(n.POLYGON_OFFSET_FILL)}function Nt(B){B?pe(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function Yt(B){B===void 0&&(B=n.TEXTURE0+ue-1),ce!==B&&(n.activeTexture(B),ce=B)}function G(B,Ae,me){me===void 0&&(ce===null?me=n.TEXTURE0+ue-1:me=ce);let Le=N[me];Le===void 0&&(Le={type:void 0,texture:void 0},N[me]=Le),(Le.type!==B||Le.texture!==Ae)&&(ce!==me&&(n.activeTexture(me),ce=me),n.bindTexture(B,Ae||ge[B]),Le.type=B,Le.texture=Ae)}function wn(){const B=N[ce];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(B){wt("WebGLState:",B)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(B){wt("WebGLState:",B)}}function S(){try{n.texSubImage2D(...arguments)}catch(B){wt("WebGLState:",B)}}function Y(){try{n.texSubImage3D(...arguments)}catch(B){wt("WebGLState:",B)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(B){wt("WebGLState:",B)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(B){wt("WebGLState:",B)}}function Se(){try{n.texStorage2D(...arguments)}catch(B){wt("WebGLState:",B)}}function Pe(){try{n.texStorage3D(...arguments)}catch(B){wt("WebGLState:",B)}}function fe(){try{n.texImage2D(...arguments)}catch(B){wt("WebGLState:",B)}}function ve(){try{n.texImage3D(...arguments)}catch(B){wt("WebGLState:",B)}}function Ie(B){return x[B]!==void 0?x[B]:n.getParameter(B)}function Ye(B,Ae){x[B]!==Ae&&(n.pixelStorei(B,Ae),x[B]=Ae)}function De(B){Ce.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Ce.copy(B))}function Re(B){Te.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Te.copy(B))}function Qe(B,Ae){let me=p.get(Ae);me===void 0&&(me=new WeakMap,p.set(Ae,me));let Le=me.get(B);Le===void 0&&(Le=n.getUniformBlockIndex(Ae,B.name),me.set(B,Le))}function et(B,Ae){const Le=p.get(Ae).get(B);f.get(Ae)!==Le&&(n.uniformBlockBinding(Ae,Le,B.__bindingPointIndex),f.set(Ae,Le))}function rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),u.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),v={},x={},ce=null,N={},g={},E=new WeakMap,T=[],C=null,_=!1,y=null,U=null,F=null,A=null,D=null,P=null,O=null,M=new Pt(0,0,0),L=0,V=!1,z=null,K=null,q=null,de=null,j=null,Ce.set(0,0,n.canvas.width,n.canvas.height),Te.set(0,0,n.canvas.width,n.canvas.height),l.reset(),u.reset(),h.reset()}return{buffers:{color:l,depth:u,stencil:h},enable:pe,disable:Oe,bindFramebuffer:qe,drawBuffers:Je,useProgram:Wt,setBlending:St,setMaterial:_t,setFlipSided:Xt,setCullFace:tn,setLineWidth:nn,setPolygonOffset:jt,setScissorTest:Nt,activeTexture:Yt,bindTexture:G,unbindTexture:wn,compressedTexImage2D:Ct,compressedTexImage3D:R,texImage2D:fe,texImage3D:ve,pixelStorei:Ye,getParameter:Ie,updateUBOMapping:Qe,uniformBlockBinding:et,texStorage2D:Se,texStorage3D:Pe,texSubImage2D:S,texSubImage3D:Y,compressedTexSubImage2D:se,compressedTexSubImage3D:he,scissor:De,viewport:Re,reset:rt}}function dA(n,e,t,s,o,l,u){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Et,v=new WeakMap,x=new Set;let g;const E=new WeakMap;let T=!1;try{T=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function C(R,S){return T?new OffscreenCanvas(R,S):nl("canvas")}function _(R,S,Y){let se=1;const he=Ct(R);if((he.width>Y||he.height>Y)&&(se=Y/Math.max(he.width,he.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Se=Math.floor(se*he.width),Pe=Math.floor(se*he.height);g===void 0&&(g=C(Se,Pe));const fe=S?C(Se,Pe):g;return fe.width=Se,fe.height=Pe,fe.getContext("2d").drawImage(R,0,0,Se,Pe),st("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Se+"x"+Pe+")."),fe}else return"data"in R&&st("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),R;return R}function y(R){return R.generateMipmaps}function U(R){n.generateMipmap(R)}function F(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(R,S,Y,se,he,Se=!1){if(R!==null){if(n[R]!==void 0)return n[R];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Pe;se&&(Pe=e.get("EXT_texture_norm16"),Pe||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=S;if(S===n.RED&&(Y===n.FLOAT&&(fe=n.R32F),Y===n.HALF_FLOAT&&(fe=n.R16F),Y===n.UNSIGNED_BYTE&&(fe=n.R8),Y===n.UNSIGNED_SHORT&&Pe&&(fe=Pe.R16_EXT),Y===n.SHORT&&Pe&&(fe=Pe.R16_SNORM_EXT)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(fe=n.R8UI),Y===n.UNSIGNED_SHORT&&(fe=n.R16UI),Y===n.UNSIGNED_INT&&(fe=n.R32UI),Y===n.BYTE&&(fe=n.R8I),Y===n.SHORT&&(fe=n.R16I),Y===n.INT&&(fe=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(fe=n.RG32F),Y===n.HALF_FLOAT&&(fe=n.RG16F),Y===n.UNSIGNED_BYTE&&(fe=n.RG8),Y===n.UNSIGNED_SHORT&&Pe&&(fe=Pe.RG16_EXT),Y===n.SHORT&&Pe&&(fe=Pe.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(fe=n.RG8UI),Y===n.UNSIGNED_SHORT&&(fe=n.RG16UI),Y===n.UNSIGNED_INT&&(fe=n.RG32UI),Y===n.BYTE&&(fe=n.RG8I),Y===n.SHORT&&(fe=n.RG16I),Y===n.INT&&(fe=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),Y===n.UNSIGNED_INT&&(fe=n.RGB32UI),Y===n.BYTE&&(fe=n.RGB8I),Y===n.SHORT&&(fe=n.RGB16I),Y===n.INT&&(fe=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),Y===n.UNSIGNED_INT&&(fe=n.RGBA32UI),Y===n.BYTE&&(fe=n.RGBA8I),Y===n.SHORT&&(fe=n.RGBA16I),Y===n.INT&&(fe=n.RGBA32I)),S===n.RGB&&(Y===n.UNSIGNED_SHORT&&Pe&&(fe=Pe.RGB16_EXT),Y===n.SHORT&&Pe&&(fe=Pe.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),S===n.RGBA){const ve=Se?nu:xt.getTransfer(he);Y===n.FLOAT&&(fe=n.RGBA32F),Y===n.HALF_FLOAT&&(fe=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(fe=ve===Ft?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Pe&&(fe=Pe.RGBA16_EXT),Y===n.SHORT&&Pe&&(fe=Pe.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function D(R,S){let Y;return R?S===null||S===ir||S===el?Y=n.DEPTH24_STENCIL8:S===Qi?Y=n.DEPTH32F_STENCIL8:S===Ja&&(Y=n.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ir||S===el?Y=n.DEPTH_COMPONENT24:S===Qi?Y=n.DEPTH_COMPONENT32F:S===Ja&&(Y=n.DEPTH_COMPONENT16),Y}function P(R,S){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==Rn&&R.minFilter!==fn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function O(R){const S=R.target;S.removeEventListener("dispose",O),L(S),S.isVideoTexture&&v.delete(S),S.isHTMLTexture&&x.delete(S)}function M(R){const S=R.target;S.removeEventListener("dispose",M),z(S)}function L(R){const S=s.get(R);if(S.__webglInit===void 0)return;const Y=R.source,se=E.get(Y);if(se){const he=se[S.__cacheKey];he.usedTimes--,he.usedTimes===0&&V(R),Object.keys(se).length===0&&E.delete(Y)}s.remove(R)}function V(R){const S=s.get(R);n.deleteTexture(S.__webglTexture);const Y=R.source,se=E.get(Y);delete se[S.__cacheKey],u.memory.textures--}function z(R){const S=s.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),s.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(S.__webglFramebuffer[se]))for(let he=0;he<S.__webglFramebuffer[se].length;he++)n.deleteFramebuffer(S.__webglFramebuffer[se][he]);else n.deleteFramebuffer(S.__webglFramebuffer[se]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[se])}else{if(Array.isArray(S.__webglFramebuffer))for(let se=0;se<S.__webglFramebuffer.length;se++)n.deleteFramebuffer(S.__webglFramebuffer[se]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let se=0;se<S.__webglColorRenderbuffer.length;se++)S.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[se]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Y=R.textures;for(let se=0,he=Y.length;se<he;se++){const Se=s.get(Y[se]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),u.memory.textures--),s.remove(Y[se])}s.remove(R)}let K=0;function q(){K=0}function de(){return K}function j(R){K=R}function ue(){const R=K;return R>=o.maxTextures&&st("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+o.maxTextures),K+=1,R}function Z(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function X(R,S){const Y=s.get(R);if(R.isVideoTexture&&G(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){const se=R.image;if(se===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(Y,R,S);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function le(R,S){const Y=s.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){Oe(Y,R,S);return}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function ce(R,S){const Y=s.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){Oe(Y,R,S);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function N(R,S){const Y=s.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&Y.__version!==R.version){qe(Y,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}const Q={[jd]:n.REPEAT,[Er]:n.CLAMP_TO_EDGE,[Qd]:n.MIRRORED_REPEAT},re={[Rn]:n.NEAREST,[pM]:n.NEAREST_MIPMAP_NEAREST,[xc]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[hd]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},Ce={[gM]:n.NEVER,[SM]:n.ALWAYS,[_M]:n.LESS,[np]:n.LEQUAL,[xM]:n.EQUAL,[ip]:n.GEQUAL,[yM]:n.GREATER,[EM]:n.NOTEQUAL};function Te(R,S){if(S.type===Qi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===fn||S.magFilter===hd||S.magFilter===xc||S.magFilter===rs||S.minFilter===fn||S.minFilter===hd||S.minFilter===xc||S.minFilter===rs)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Q[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Q[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Q[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,re[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,re[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ce[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Rn||S.minFilter!==xc&&S.minFilter!==rs||S.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||s.get(S).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,o.getMaxAnisotropy())),s.get(S).__currentAnisotropy=S.anisotropy}}}function ee(R,S){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",O));const se=S.source;let he=E.get(se);he===void 0&&(he={},E.set(se,he));const Se=Z(S);if(Se!==R.__cacheKey){he[Se]===void 0&&(he[Se]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,Y=!0),he[Se].usedTimes++;const Pe=he[R.__cacheKey];Pe!==void 0&&(he[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&V(S)),R.__cacheKey=Se,R.__webglTexture=he[Se].texture}return Y}function ge(R,S,Y){return Math.floor(Math.floor(R/Y)/S)}function pe(R,S,Y,se){const Se=R.updateRanges;if(Se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Y,se,S.data);else{Se.sort((Ye,De)=>Ye.start-De.start);let Pe=0;for(let Ye=1;Ye<Se.length;Ye++){const De=Se[Pe],Re=Se[Ye],Qe=De.start+De.count,et=ge(Re.start,S.width,4),rt=ge(De.start,S.width,4);Re.start<=Qe+1&&et===rt&&ge(Re.start+Re.count-1,S.width,4)===et?De.count=Math.max(De.count,Re.start+Re.count-De.start):(++Pe,Se[Pe]=Re)}Se.length=Pe+1;const fe=t.getParameter(n.UNPACK_ROW_LENGTH),ve=t.getParameter(n.UNPACK_SKIP_PIXELS),Ie=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Ye=0,De=Se.length;Ye<De;Ye++){const Re=Se[Ye],Qe=Math.floor(Re.start/4),et=Math.ceil(Re.count/4),rt=Qe%S.width,B=Math.floor(Qe/S.width),Ae=et,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),t.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,rt,B,Ae,me,Y,se,S.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function Oe(R,S,Y){let se=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(se=n.TEXTURE_3D);const he=ee(R,S),Se=S.source;t.bindTexture(se,R.__webglTexture,n.TEXTURE0+Y);const Pe=s.get(Se);if(Se.version!==Pe.__version||he===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const me=xt.getPrimaries(xt.workingColorSpace),Le=S.colorSpace===ns?null:xt.getPrimaries(S.colorSpace),Ne=S.colorSpace===ns||me===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let ve=_(S.image,!1,o.maxTextureSize);ve=wn(S,ve);const Ie=l.convert(S.format,S.colorSpace),Ye=l.convert(S.type);let De=A(S.internalFormat,Ie,Ye,S.normalized,S.colorSpace,S.isVideoTexture);Te(se,S);let Re;const Qe=S.mipmaps,et=S.isVideoTexture!==!0,rt=Pe.__version===void 0||he===!0,B=Se.dataReady,Ae=P(S,ve);if(S.isDepthTexture)De=D(S.format===Fs,S.type),rt&&(et?t.texStorage2D(n.TEXTURE_2D,1,De,ve.width,ve.height):t.texImage2D(n.TEXTURE_2D,0,De,ve.width,ve.height,0,Ie,Ye,null));else if(S.isDataTexture)if(Qe.length>0){et&&rt&&t.texStorage2D(n.TEXTURE_2D,Ae,De,Qe[0].width,Qe[0].height);for(let me=0,Le=Qe.length;me<Le;me++)Re=Qe[me],et?B&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Re.width,Re.height,Ie,Ye,Re.data):t.texImage2D(n.TEXTURE_2D,me,De,Re.width,Re.height,0,Ie,Ye,Re.data);S.generateMipmaps=!1}else et?(rt&&t.texStorage2D(n.TEXTURE_2D,Ae,De,ve.width,ve.height),B&&pe(S,ve,Ie,Ye)):t.texImage2D(n.TEXTURE_2D,0,De,ve.width,ve.height,0,Ie,Ye,ve.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){et&&rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,De,Qe[0].width,Qe[0].height,ve.depth);for(let me=0,Le=Qe.length;me<Le;me++)if(Re=Qe[me],S.format!==Fi)if(Ie!==null)if(et){if(B)if(S.layerUpdates.size>0){const Ne=Ug(Re.width,Re.height,S.format,S.type);for(const _e of S.layerUpdates){const Ge=Re.data.subarray(_e*Ne/Re.data.BYTES_PER_ELEMENT,(_e+1)*Ne/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,_e,Re.width,Re.height,1,Ie,Ge)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Re.width,Re.height,ve.depth,Ie,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,De,Re.width,Re.height,ve.depth,0,Re.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Re.width,Re.height,ve.depth,Ie,Ye,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,De,Re.width,Re.height,ve.depth,0,Ie,Ye,Re.data)}else{et&&rt&&t.texStorage2D(n.TEXTURE_2D,Ae,De,Qe[0].width,Qe[0].height);for(let me=0,Le=Qe.length;me<Le;me++)Re=Qe[me],S.format!==Fi?Ie!==null?et?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,Re.width,Re.height,Ie,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,me,De,Re.width,Re.height,0,Re.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?B&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Re.width,Re.height,Ie,Ye,Re.data):t.texImage2D(n.TEXTURE_2D,me,De,Re.width,Re.height,0,Ie,Ye,Re.data)}else if(S.isDataArrayTexture)if(et){if(rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,De,ve.width,ve.height,ve.depth),B)if(S.layerUpdates.size>0){const me=Ug(ve.width,ve.height,S.format,S.type);for(const Le of S.layerUpdates){const Ne=ve.data.subarray(Le*me/ve.data.BYTES_PER_ELEMENT,(Le+1)*me/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Le,ve.width,ve.height,1,Ie,Ye,Ne)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ie,Ye,ve.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,ve.width,ve.height,ve.depth,0,Ie,Ye,ve.data);else if(S.isData3DTexture)et?(rt&&t.texStorage3D(n.TEXTURE_3D,Ae,De,ve.width,ve.height,ve.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ie,Ye,ve.data)):t.texImage3D(n.TEXTURE_3D,0,De,ve.width,ve.height,ve.depth,0,Ie,Ye,ve.data);else if(S.isFramebufferTexture){if(rt)if(et)t.texStorage2D(n.TEXTURE_2D,Ae,De,ve.width,ve.height);else{let me=ve.width,Le=ve.height;for(let Ne=0;Ne<Ae;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,De,me,Le,0,Ie,Ye,null),me>>=1,Le>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){const me=n.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),ve.parentNode!==me){me.appendChild(ve),x.add(S),me.onpaint=Le=>{const Ne=Le.changedElements;for(const _e of x)Ne.includes(_e.image)&&(_e.needsUpdate=!0)},me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ve);else{const Ne=n.RGBA,_e=n.RGBA,Ge=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ne,_e,Ge,ve)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Qe.length>0){if(et&&rt){const me=Ct(Qe[0]);t.texStorage2D(n.TEXTURE_2D,Ae,De,me.width,me.height)}for(let me=0,Le=Qe.length;me<Le;me++)Re=Qe[me],et?B&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ie,Ye,Re):t.texImage2D(n.TEXTURE_2D,me,De,Ie,Ye,Re);S.generateMipmaps=!1}else if(et){if(rt){const me=Ct(ve);t.texStorage2D(n.TEXTURE_2D,Ae,De,me.width,me.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ie,Ye,ve)}else t.texImage2D(n.TEXTURE_2D,0,De,Ie,Ye,ve);y(S)&&U(se),Pe.__version=Se.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function qe(R,S,Y){if(S.image.length!==6)return;const se=ee(R,S),he=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Y);const Se=s.get(he);if(he.version!==Se.__version||se===!0){t.activeTexture(n.TEXTURE0+Y);const Pe=xt.getPrimaries(xt.workingColorSpace),fe=S.colorSpace===ns?null:xt.getPrimaries(S.colorSpace),ve=S.colorSpace===ns||Pe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Ie=S.isCompressedTexture||S.image[0].isCompressedTexture,Ye=S.image[0]&&S.image[0].isDataTexture,De=[];for(let _e=0;_e<6;_e++)!Ie&&!Ye?De[_e]=_(S.image[_e],!0,o.maxCubemapSize):De[_e]=Ye?S.image[_e].image:S.image[_e],De[_e]=wn(S,De[_e]);const Re=De[0],Qe=l.convert(S.format,S.colorSpace),et=l.convert(S.type),rt=A(S.internalFormat,Qe,et,S.normalized,S.colorSpace),B=S.isVideoTexture!==!0,Ae=Se.__version===void 0||se===!0,me=he.dataReady;let Le=P(S,Re);Te(n.TEXTURE_CUBE_MAP,S);let Ne;if(Ie){B&&Ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,rt,Re.width,Re.height);for(let _e=0;_e<6;_e++){Ne=De[_e].mipmaps;for(let Ge=0;Ge<Ne.length;Ge++){const He=Ne[Ge];S.format!==Fi?Qe!==null?B?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,0,0,He.width,He.height,Qe,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,rt,He.width,He.height,0,He.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,0,0,He.width,He.height,Qe,et,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,rt,He.width,He.height,0,Qe,et,He.data)}}}else{if(Ne=S.mipmaps,B&&Ae){Ne.length>0&&Le++;const _e=Ct(De[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,rt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ye){B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,De[_e].width,De[_e].height,Qe,et,De[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,rt,De[_e].width,De[_e].height,0,Qe,et,De[_e].data);for(let Ge=0;Ge<Ne.length;Ge++){const kt=Ne[Ge].image[_e].image;B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,0,0,kt.width,kt.height,Qe,et,kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,rt,kt.width,kt.height,0,Qe,et,kt.data)}}else{B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Qe,et,De[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,rt,Qe,et,De[_e]);for(let Ge=0;Ge<Ne.length;Ge++){const He=Ne[Ge];B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,0,0,Qe,et,He.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,rt,Qe,et,He.image[_e])}}}y(S)&&U(n.TEXTURE_CUBE_MAP),Se.__version=he.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Je(R,S,Y,se,he,Se){const Pe=l.convert(Y.format,Y.colorSpace),fe=l.convert(Y.type),ve=A(Y.internalFormat,Pe,fe,Y.normalized,Y.colorSpace),Ie=s.get(S),Ye=s.get(Y);if(Ye.__renderTarget=S,!Ie.__hasExternalTextures){const De=Math.max(1,S.width>>Se),Re=Math.max(1,S.height>>Se);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Se,ve,De,Re,S.depth,0,Pe,fe,null):t.texImage2D(he,Se,ve,De,Re,0,Pe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Yt(S)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,he,Ye.__webglTexture,0,Nt(S)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,he,Ye.__webglTexture,Se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(R,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){const se=S.depthTexture,he=se&&se.isDepthTexture?se.type:null,Se=D(S.stencilBuffer,he),Pe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Yt(S)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(S),Se,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(S),Se,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Se,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,R)}else{const se=S.textures;for(let he=0;he<se.length;he++){const Se=se[he],Pe=l.convert(Se.format,Se.colorSpace),fe=l.convert(Se.type),ve=A(Se.internalFormat,Pe,fe,Se.normalized,Se.colorSpace);Yt(S)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(S),ve,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(S),ve,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ve,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(R,S,Y){const se=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=s.get(S.depthTexture);if(he.__renderTarget=S,(!he.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),se){if(he.__webglInit===void 0&&(he.__webglInit=!0,S.depthTexture.addEventListener("dispose",O)),he.__webglTexture===void 0){he.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Te(n.TEXTURE_CUBE_MAP,S.depthTexture);const Ie=l.convert(S.depthTexture.format),Ye=l.convert(S.depthTexture.type);let De;S.depthTexture.format===Cr?De=n.DEPTH_COMPONENT24:S.depthTexture.format===Fs&&(De=n.DEPTH24_STENCIL8);for(let Re=0;Re<6;Re++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,De,S.width,S.height,0,Ie,Ye,null)}}else X(S.depthTexture,0);const Se=he.__webglTexture,Pe=Nt(S),fe=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,ve=S.depthTexture.format===Fs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Cr)Yt(S)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,fe,Se,0,Pe):n.framebufferTexture2D(n.FRAMEBUFFER,ve,fe,Se,0);else if(S.depthTexture.format===Fs)Yt(S)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,fe,Se,0,Pe):n.framebufferTexture2D(n.FRAMEBUFFER,ve,fe,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(R){const S=s.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const se=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),se){const he=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",he)};se.addEventListener("dispose",he),S.__depthDisposeCallback=he}S.__boundDepthTexture=se}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let se=0;se<6;se++)dt(S.__webglFramebuffer[se],R,se);else{const se=R.texture.mipmaps;se&&se.length>0?dt(S.__webglFramebuffer[0],R,0):dt(S.__webglFramebuffer,R,0)}else if(Y){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=n.createRenderbuffer(),Wt(S.__webglDepthbuffer[se],R,!1);else{const he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=S.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Se)}}else{const se=R.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Wt(S.__webglDepthbuffer,R,!1);else{const he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Se)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function St(R,S,Y){const se=s.get(R);S!==void 0&&Je(se.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Rt(R)}function _t(R){const S=R.texture,Y=s.get(R),se=s.get(S);R.addEventListener("dispose",M);const he=R.textures,Se=R.isWebGLCubeRenderTarget===!0,Pe=he.length>1;if(Pe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=S.version,u.memory.textures++),Se){Y.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[fe]=[];for(let ve=0;ve<S.mipmaps.length;ve++)Y.__webglFramebuffer[fe][ve]=n.createFramebuffer()}else Y.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)Y.__webglFramebuffer[fe]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let fe=0,ve=he.length;fe<ve;fe++){const Ie=s.get(he[fe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),u.memory.textures++)}if(R.samples>0&&Yt(R)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let fe=0;fe<he.length;fe++){const ve=he[fe];Y.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[fe]);const Ie=l.convert(ve.format,ve.colorSpace),Ye=l.convert(ve.type),De=A(ve.internalFormat,Ie,Ye,ve.normalized,ve.colorSpace,R.isXRRenderTarget===!0),Re=Nt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,De,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,Y.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Wt(Y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Se){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Te(n.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)Je(Y.__webglFramebuffer[fe][ve],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ve);else Je(Y.__webglFramebuffer[fe],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);y(S)&&U(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let fe=0,ve=he.length;fe<ve;fe++){const Ie=he[fe],Ye=s.get(Ie);let De=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(De=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(De,Ye.__webglTexture),Te(De,Ie),Je(Y.__webglFramebuffer,R,Ie,n.COLOR_ATTACHMENT0+fe,De,0),y(Ie)&&U(De)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,se.__webglTexture),Te(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)Je(Y.__webglFramebuffer[ve],R,S,n.COLOR_ATTACHMENT0,fe,ve);else Je(Y.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,fe,0);y(S)&&U(fe),t.unbindTexture()}R.depthBuffer&&Rt(R)}function Xt(R){const S=R.textures;for(let Y=0,se=S.length;Y<se;Y++){const he=S[Y];if(y(he)){const Se=F(R),Pe=s.get(he).__webglTexture;t.bindTexture(Se,Pe),U(Se),t.unbindTexture()}}}const tn=[],nn=[];function jt(R){if(R.samples>0){if(Yt(R)===!1){const S=R.textures,Y=R.width,se=R.height;let he=n.COLOR_BUFFER_BIT;const Se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=s.get(R),fe=S.length>1;if(fe)for(let Ie=0;Ie<S.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const ve=R.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ie=0;Ie<S.length;Ie++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const Ye=s.get(S[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ye,0)}n.blitFramebuffer(0,0,Y,se,0,0,Y,se,he,n.NEAREST),f===!0&&(tn.length=0,nn.length=0,tn.push(n.COLOR_ATTACHMENT0+Ie),R.depthBuffer&&R.resolveDepthBuffer===!1&&(tn.push(Se),nn.push(Se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,nn)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Ie=0;Ie<S.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);const Ye=s.get(S[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,Ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&f){const S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Nt(R){return Math.min(o.maxSamples,R.samples)}function Yt(R){const S=s.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function G(R){const S=u.render.frame;v.get(R)!==S&&(v.set(R,S),R.update())}function wn(R,S){const Y=R.colorSpace,se=R.format,he=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==tl&&Y!==ns&&(xt.getTransfer(Y)===Ft?(se!==Fi||he!==yi)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",Y)),S}function Ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(p.width=R.naturalWidth||R.width,p.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(p.width=R.displayWidth,p.height=R.displayHeight):(p.width=R.width,p.height=R.height),p}this.allocateTextureUnit=ue,this.resetTextureUnits=q,this.getTextureUnits=de,this.setTextureUnits=j,this.setTexture2D=X,this.setTexture2DArray=le,this.setTexture3D=ce,this.setTextureCube=N,this.rebindTextures=St,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=Yt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function fA(n,e){function t(s,o=ns){let l;const u=xt.getTransfer(o);if(s===yi)return n.UNSIGNED_BYTE;if(s===jf)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Qf)return n.UNSIGNED_SHORT_5_5_5_1;if(s===I0)return n.UNSIGNED_INT_5_9_9_9_REV;if(s===D0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(s===P0)return n.BYTE;if(s===L0)return n.SHORT;if(s===Ja)return n.UNSIGNED_SHORT;if(s===Kf)return n.INT;if(s===ir)return n.UNSIGNED_INT;if(s===Qi)return n.FLOAT;if(s===br)return n.HALF_FLOAT;if(s===N0)return n.ALPHA;if(s===U0)return n.RGB;if(s===Fi)return n.RGBA;if(s===Cr)return n.DEPTH_COMPONENT;if(s===Fs)return n.DEPTH_STENCIL;if(s===O0)return n.RED;if(s===Jf)return n.RED_INTEGER;if(s===Bs)return n.RG;if(s===ep)return n.RG_INTEGER;if(s===tp)return n.RGBA_INTEGER;if(s===Yc||s===$c||s===qc||s===Zc)if(u===Ft)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===Yc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===$c)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===qc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Zc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===Yc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===$c)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===qc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Zc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Jd||s===ef||s===tf||s===nf)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===Jd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===ef)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===tf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===nf)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===rf||s===sf||s===of||s===af||s===lf||s===eu||s===cf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===rf||s===sf)return u===Ft?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===of)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(s===af)return l.COMPRESSED_R11_EAC;if(s===lf)return l.COMPRESSED_SIGNED_R11_EAC;if(s===eu)return l.COMPRESSED_RG11_EAC;if(s===cf)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===uf||s===hf||s===df||s===ff||s===pf||s===mf||s===vf||s===gf||s===_f||s===xf||s===yf||s===Ef||s===Sf||s===Mf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===uf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===hf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===df)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===ff)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===pf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===mf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===vf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===gf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===_f)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===xf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===yf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ef)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Sf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Mf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===wf||s===Tf||s===bf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===wf)return u===Ft?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Tf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===bf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Cf||s===Af||s===tu||s===Rf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===Cf)return l.COMPRESSED_RED_RGTC1_EXT;if(s===Af)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===tu)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Rf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===el?n.UNSIGNED_INT_24_8:n[s]!==void 0?n[s]:null}return{convert:t}}const pA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mA=`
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

}`;class vA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const s=new W0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new Si({vertexShader:pA,fragmentShader:mA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ti(new cl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gA extends Hs{constructor(e,t){super();const s=this;let o=null,l=1,u=null,h="local-floor",f=1,p=null,v=null,x=null,g=null,E=null,T=null;const C=typeof XRWebGLBinding<"u",_=new vA,y={},U=t.getContextAttributes();let F=null,A=null;const D=[],P=[],O=new Et;let M=null;const L=new xi;L.viewport=new sn;const V=new xi;V.viewport=new sn;const z=[L,V],K=new bw;let q=null,de=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ge=D[ee];return ge===void 0&&(ge=new gd,D[ee]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ee){let ge=D[ee];return ge===void 0&&(ge=new gd,D[ee]=ge),ge.getGripSpace()},this.getHand=function(ee){let ge=D[ee];return ge===void 0&&(ge=new gd,D[ee]=ge),ge.getHandSpace()};function j(ee){const ge=P.indexOf(ee.inputSource);if(ge===-1)return;const pe=D[ge];pe!==void 0&&(pe.update(ee.inputSource,ee.frame,p||u),pe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function ue(){o.removeEventListener("select",j),o.removeEventListener("selectstart",j),o.removeEventListener("selectend",j),o.removeEventListener("squeeze",j),o.removeEventListener("squeezestart",j),o.removeEventListener("squeezeend",j),o.removeEventListener("end",ue),o.removeEventListener("inputsourceschange",Z);for(let ee=0;ee<D.length;ee++){const ge=P[ee];ge!==null&&(P[ee]=null,D[ee].disconnect(ge))}q=null,de=null,_.reset();for(const ee in y)delete y[ee];e.setRenderTarget(F),E=null,g=null,x=null,o=null,A=null,Te.stop(),s.isPresenting=!1,e.setPixelRatio(M),e.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){l=ee,s.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){h=ee,s.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(ee){p=ee},this.getBaseLayer=function(){return g!==null?g:E},this.getBinding=function(){return x===null&&C&&(x=new XRWebGLBinding(o,t)),x},this.getFrame=function(){return T},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(F=e.getRenderTarget(),o.addEventListener("select",j),o.addEventListener("selectstart",j),o.addEventListener("selectend",j),o.addEventListener("squeeze",j),o.addEventListener("squeezestart",j),o.addEventListener("squeezeend",j),o.addEventListener("end",ue),o.addEventListener("inputsourceschange",Z),U.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(O),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Oe=null,qe=null;U.depth&&(qe=U.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=U.stencil?Fs:Cr,Oe=U.stencil?el:ir);const Je={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:l};x=this.getBinding(),g=x.createProjectionLayer(Je),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),A=new ki(g.textureWidth,g.textureHeight,{format:Fi,type:yi,depthTexture:new Bo(g.textureWidth,g.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const pe={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:l};E=new XRWebGLLayer(o,t,pe),o.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),A=new ki(E.framebufferWidth,E.framebufferHeight,{format:Fi,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(f),p=null,u=await o.requestReferenceSpace(h),Te.setContext(o),Te.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(ee){for(let ge=0;ge<ee.removed.length;ge++){const pe=ee.removed[ge],Oe=P.indexOf(pe);Oe>=0&&(P[Oe]=null,D[Oe].disconnect(pe))}for(let ge=0;ge<ee.added.length;ge++){const pe=ee.added[ge];let Oe=P.indexOf(pe);if(Oe===-1){for(let Je=0;Je<D.length;Je++)if(Je>=P.length){P.push(pe),Oe=Je;break}else if(P[Je]===null){P[Je]=pe,Oe=Je;break}if(Oe===-1)break}const qe=D[Oe];qe&&qe.connect(pe)}}const X=new $,le=new $;function ce(ee,ge,pe){X.setFromMatrixPosition(ge.matrixWorld),le.setFromMatrixPosition(pe.matrixWorld);const Oe=X.distanceTo(le),qe=ge.projectionMatrix.elements,Je=pe.projectionMatrix.elements,Wt=qe[14]/(qe[10]-1),dt=qe[14]/(qe[10]+1),Rt=(qe[9]+1)/qe[5],St=(qe[9]-1)/qe[5],_t=(qe[8]-1)/qe[0],Xt=(Je[8]+1)/Je[0],tn=Wt*_t,nn=Wt*Xt,jt=Oe/(-_t+Xt),Nt=jt*-_t;if(ge.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Nt),ee.translateZ(jt),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),qe[10]===-1)ee.projectionMatrix.copy(ge.projectionMatrix),ee.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{const Yt=Wt+jt,G=dt+jt,wn=tn-Nt,Ct=nn+(Oe-Nt),R=Rt*dt/G*Yt,S=St*dt/G*Yt;ee.projectionMatrix.makePerspective(wn,Ct,R,S,Yt,G),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function N(ee,ge){ge===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ge.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let ge=ee.near,pe=ee.far;_.texture!==null&&(_.depthNear>0&&(ge=_.depthNear),_.depthFar>0&&(pe=_.depthFar)),K.near=V.near=L.near=ge,K.far=V.far=L.far=pe,(q!==K.near||de!==K.far)&&(o.updateRenderState({depthNear:K.near,depthFar:K.far}),q=K.near,de=K.far),K.layers.mask=ee.layers.mask|6,L.layers.mask=K.layers.mask&-5,V.layers.mask=K.layers.mask&-3;const Oe=ee.parent,qe=K.cameras;N(K,Oe);for(let Je=0;Je<qe.length;Je++)N(qe[Je],Oe);qe.length===2?ce(K,L,V):K.projectionMatrix.copy(L.projectionMatrix),Q(ee,K,Oe)};function Q(ee,ge,pe){pe===null?ee.matrix.copy(ge.matrixWorld):(ee.matrix.copy(pe.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ge.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ge.projectionMatrix),ee.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=il*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(g===null&&E===null))return f},this.setFoveation=function(ee){f=ee,g!==null&&(g.fixedFoveation=ee),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=ee)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(K)},this.getCameraTexture=function(ee){return y[ee]};let re=null;function Ce(ee,ge){if(v=ge.getViewerPose(p||u),T=ge,v!==null){const pe=v.views;E!==null&&(e.setRenderTargetFramebuffer(A,E.framebuffer),e.setRenderTarget(A));let Oe=!1;pe.length!==K.cameras.length&&(K.cameras.length=0,Oe=!0);for(let dt=0;dt<pe.length;dt++){const Rt=pe[dt];let St=null;if(E!==null)St=E.getViewport(Rt);else{const Xt=x.getViewSubImage(g,Rt);St=Xt.viewport,dt===0&&(e.setRenderTargetTextures(A,Xt.colorTexture,Xt.depthStencilTexture),e.setRenderTarget(A))}let _t=z[dt];_t===void 0&&(_t=new xi,_t.layers.enable(dt),_t.viewport=new sn,z[dt]=_t),_t.matrix.fromArray(Rt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(Rt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(St.x,St.y,St.width,St.height),dt===0&&(K.matrix.copy(_t.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Oe===!0&&K.cameras.push(_t)}const qe=o.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&C){x=s.getBinding();const dt=x.getDepthInformation(pe[0]);dt&&dt.isValid&&dt.texture&&_.init(dt,o.renderState)}if(qe&&qe.includes("camera-access")&&C){e.state.unbindTexture(),x=s.getBinding();for(let dt=0;dt<pe.length;dt++){const Rt=pe[dt].camera;if(Rt){let St=y[Rt];St||(St=new W0,y[Rt]=St);const _t=x.getCameraImage(Rt);St.sourceTexture=_t}}}}for(let pe=0;pe<D.length;pe++){const Oe=P[pe],qe=D[pe];Oe!==null&&qe!==void 0&&qe.update(Oe,ge,p||u)}re&&re(ee,ge),ge.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ge}),T=null}const Te=new q0;Te.setAnimationLoop(Ce),this.setAnimationLoop=function(ee){re=ee},this.dispose=function(){}}}const _A=new Kt,t_=new ht;t_.set(-1,0,0,0,1,0,0,0,1);function xA(n,e){function t(_,y){_.matrixAutoUpdate===!0&&_.updateMatrix(),y.value.copy(_.matrix)}function s(_,y){y.color.getRGB(_.fogColor.value,X0(n)),y.isFog?(_.fogNear.value=y.near,_.fogFar.value=y.far):y.isFogExp2&&(_.fogDensity.value=y.density)}function o(_,y,U,F,A){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?l(_,y):y.isMeshLambertMaterial?(l(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(l(_,y),x(_,y)):y.isMeshPhongMaterial?(l(_,y),v(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(l(_,y),g(_,y),y.isMeshPhysicalMaterial&&E(_,y,A)):y.isMeshMatcapMaterial?(l(_,y),T(_,y)):y.isMeshDepthMaterial?l(_,y):y.isMeshDistanceMaterial?(l(_,y),C(_,y)):y.isMeshNormalMaterial?l(_,y):y.isLineBasicMaterial?(u(_,y),y.isLineDashedMaterial&&h(_,y)):y.isPointsMaterial?f(_,y,U,F):y.isSpriteMaterial?p(_,y):y.isShadowMaterial?(_.color.value.copy(y.color),_.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(_,y){_.opacity.value=y.opacity,y.color&&_.diffuse.value.copy(y.color),y.emissive&&_.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(_.map.value=y.map,t(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.bumpMap&&(_.bumpMap.value=y.bumpMap,t(y.bumpMap,_.bumpMapTransform),_.bumpScale.value=y.bumpScale,y.side===Jn&&(_.bumpScale.value*=-1)),y.normalMap&&(_.normalMap.value=y.normalMap,t(y.normalMap,_.normalMapTransform),_.normalScale.value.copy(y.normalScale),y.side===Jn&&_.normalScale.value.negate()),y.displacementMap&&(_.displacementMap.value=y.displacementMap,t(y.displacementMap,_.displacementMapTransform),_.displacementScale.value=y.displacementScale,_.displacementBias.value=y.displacementBias),y.emissiveMap&&(_.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,_.emissiveMapTransform)),y.specularMap&&(_.specularMap.value=y.specularMap,t(y.specularMap,_.specularMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest);const U=e.get(y),F=U.envMap,A=U.envMapRotation;F&&(_.envMap.value=F,_.envMapRotation.value.setFromMatrix4(_A.makeRotationFromEuler(A)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(t_),_.reflectivity.value=y.reflectivity,_.ior.value=y.ior,_.refractionRatio.value=y.refractionRatio),y.lightMap&&(_.lightMap.value=y.lightMap,_.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,_.lightMapTransform)),y.aoMap&&(_.aoMap.value=y.aoMap,_.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,_.aoMapTransform))}function u(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,y.map&&(_.map.value=y.map,t(y.map,_.mapTransform))}function h(_,y){_.dashSize.value=y.dashSize,_.totalSize.value=y.dashSize+y.gapSize,_.scale.value=y.scale}function f(_,y,U,F){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.size.value=y.size*U,_.scale.value=F*.5,y.map&&(_.map.value=y.map,t(y.map,_.uvTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function p(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.rotation.value=y.rotation,y.map&&(_.map.value=y.map,t(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,t(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function v(_,y){_.specular.value.copy(y.specular),_.shininess.value=Math.max(y.shininess,1e-4)}function x(_,y){y.gradientMap&&(_.gradientMap.value=y.gradientMap)}function g(_,y){_.metalness.value=y.metalness,y.metalnessMap&&(_.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,_.metalnessMapTransform)),_.roughness.value=y.roughness,y.roughnessMap&&(_.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,_.roughnessMapTransform)),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)}function E(_,y,U){_.ior.value=y.ior,y.sheen>0&&(_.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),_.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(_.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,_.sheenColorMapTransform)),y.sheenRoughnessMap&&(_.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,_.sheenRoughnessMapTransform))),y.clearcoat>0&&(_.clearcoat.value=y.clearcoat,_.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(_.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,_.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(_.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Jn&&_.clearcoatNormalScale.value.negate())),y.dispersion>0&&(_.dispersion.value=y.dispersion),y.iridescence>0&&(_.iridescence.value=y.iridescence,_.iridescenceIOR.value=y.iridescenceIOR,_.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(_.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,_.iridescenceMapTransform)),y.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),y.transmission>0&&(_.transmission.value=y.transmission,_.transmissionSamplerMap.value=U.texture,_.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(_.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,_.transmissionMapTransform)),_.thickness.value=y.thickness,y.thicknessMap&&(_.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=y.attenuationDistance,_.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(_.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(_.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=y.specularIntensity,_.specularColor.value.copy(y.specularColor),y.specularColorMap&&(_.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,_.specularColorMapTransform)),y.specularIntensityMap&&(_.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,_.specularIntensityMapTransform))}function T(_,y){y.matcap&&(_.matcap.value=y.matcap)}function C(_,y){const U=e.get(y).light;_.referencePosition.value.setFromMatrixPosition(U.matrixWorld),_.nearDistance.value=U.shadow.camera.near,_.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function yA(n,e,t,s){let o={},l={},u=[];const h=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function f(A,D){const P=D.program;s.uniformBlockBinding(A,P)}function p(A,D){let P=o[A.id];P===void 0&&(_(A),P=v(A),o[A.id]=P,A.addEventListener("dispose",U));const O=D.program;s.updateUBOMapping(A,O);const M=e.render.frame;l[A.id]!==M&&(g(A),l[A.id]=M)}function v(A){const D=x();A.__bindingPointIndex=D;const P=n.createBuffer(),O=A.__size,M=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,O,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,D,P),P}function x(){for(let A=0;A<h;A++)if(u.indexOf(A)===-1)return u.push(A),A;return wt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){const D=o[A.id],P=A.uniforms,O=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,D);for(let M=0,L=P.length;M<L;M++){const V=P[M];if(Array.isArray(V))for(let z=0,K=V.length;z<K;z++)E(V[z],M,z,O);else E(V,M,0,O)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function E(A,D,P,O){if(C(A,D,P,O)===!0){const M=A.__offset,L=A.value;if(Array.isArray(L)){let V=0;for(let z=0;z<L.length;z++){const K=L[z],q=y(K);T(K,A.__data,V),typeof K!="number"&&typeof K!="boolean"&&!K.isMatrix3&&!ArrayBuffer.isView(K)&&(V+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else T(L,A.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,A.__data)}}function T(A,D,P){typeof A=="number"||typeof A=="boolean"?D[0]=A:A.isMatrix3?(D[0]=A.elements[0],D[1]=A.elements[1],D[2]=A.elements[2],D[3]=0,D[4]=A.elements[3],D[5]=A.elements[4],D[6]=A.elements[5],D[7]=0,D[8]=A.elements[6],D[9]=A.elements[7],D[10]=A.elements[8],D[11]=0):ArrayBuffer.isView(A)?D.set(new A.constructor(A.buffer,A.byteOffset,D.length)):A.toArray(D,P)}function C(A,D,P,O){const M=A.value,L=D+"_"+P;if(O[L]===void 0)return typeof M=="number"||typeof M=="boolean"?O[L]=M:ArrayBuffer.isView(M)?O[L]=M.slice():O[L]=M.clone(),!0;{const V=O[L];if(typeof M=="number"||typeof M=="boolean"){if(V!==M)return O[L]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(V.equals(M)===!1)return V.copy(M),!0}}return!1}function _(A){const D=A.uniforms;let P=0;const O=16;for(let L=0,V=D.length;L<V;L++){const z=Array.isArray(D[L])?D[L]:[D[L]];for(let K=0,q=z.length;K<q;K++){const de=z[K],j=Array.isArray(de.value)?de.value:[de.value];for(let ue=0,Z=j.length;ue<Z;ue++){const X=j[ue],le=y(X),ce=P%O,N=ce%le.boundary,Q=ce+N;P+=N,Q!==0&&O-Q<le.storage&&(P+=O-Q),de.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),de.__offset=P,P+=le.storage}}}const M=P%O;return M>0&&(P+=O-M),A.__size=P,A.__cache={},this}function y(A){const D={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(D.boundary=4,D.storage=4):A.isVector2?(D.boundary=8,D.storage=8):A.isVector3||A.isColor?(D.boundary=16,D.storage=12):A.isVector4?(D.boundary=16,D.storage=16):A.isMatrix3?(D.boundary=48,D.storage=48):A.isMatrix4?(D.boundary=64,D.storage=64):A.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(D.boundary=16,D.storage=A.byteLength):st("WebGLRenderer: Unsupported uniform value type.",A),D}function U(A){const D=A.target;D.removeEventListener("dispose",U);const P=u.indexOf(D.__bindingPointIndex);u.splice(P,1),n.deleteBuffer(o[D.id]),delete o[D.id],delete l[D.id]}function F(){for(const A in o)n.deleteBuffer(o[A]);u=[],o={},l={}}return{bind:f,update:p,dispose:F}}const EA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let qi=null;function SA(){return qi===null&&(qi=new aw(EA,16,16,Bs,br),qi.name="DFG_LUT",qi.minFilter=fn,qi.magFilter=fn,qi.wrapS=Er,qi.wrapT=Er,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}class MA{constructor(e={}){const{canvas:t=wM(),context:s=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:g=!1,outputBufferType:E=yi}=e;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=u;const C=E,_=new Set([tp,ep,Jf]),y=new Set([yi,ir,Ja,el,jf,Qf]),U=new Uint32Array(4),F=new Int32Array(4),A=new $;let D=null,P=null;const O=[],M=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const V=this;let z=!1,K=null,q=null,de=null,j=null;this._outputColorSpace=_i;let ue=0,Z=0,X=null,le=-1,ce=null;const N=new sn,Q=new sn;let re=null;const Ce=new Pt(0);let Te=0,ee=t.width,ge=t.height,pe=1,Oe=null,qe=null;const Je=new sn(0,0,ee,ge),Wt=new sn(0,0,ee,ge);let dt=!1;const Rt=new lp;let St=!1,_t=!1;const Xt=new Kt,tn=new $,nn=new sn,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function Yt(){return X===null?pe:1}let G=s;function wn(b,W){return t.getContext(b,W)}try{const b={alpha:!0,depth:o,stencil:l,antialias:h,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qf}`),t.addEventListener("webglcontextlost",kt,!1),t.addEventListener("webglcontextrestored",Lt,!1),t.addEventListener("webglcontextcreationerror",Pn,!1),G===null){const W="webgl2";if(G=wn(W,b),G===null)throw wn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(b){throw wt("WebGLRenderer: "+b.message),b}let Ct,R,S,Y,se,he,Se,Pe,fe,ve,Ie,Ye,De,Re,Qe,et,rt,B,Ae,me,Le,Ne,_e;function Ge(){Ct=new Sb(G),Ct.init(),Le=new fA(G,Ct),R=new pb(G,Ct,e,Le),S=new hA(G,Ct),R.reversedDepthBuffer&&g&&S.buffers.depth.setReversed(!0),q=G.createFramebuffer(),de=G.createFramebuffer(),j=G.createFramebuffer(),Y=new Tb(G),se=new jC,he=new dA(G,Ct,S,se,R,Le,Y),Se=new Eb(V),Pe=new Rw(G),Ne=new db(G,Pe),fe=new Mb(G,Pe,Y,Ne),ve=new Cb(G,fe,Pe,Ne,Y),B=new bb(G,R,he),Qe=new mb(se),Ie=new KC(V,Se,Ct,R,Ne,Qe),Ye=new xA(V,se),De=new JC,Re=new sA(Ct),rt=new hb(V,Se,S,ve,T,f),et=new uA(V,ve,R),_e=new yA(G,Y,R,S),Ae=new fb(G,Ct,Y),me=new wb(G,Ct,Y),Y.programs=Ie.programs,V.capabilities=R,V.extensions=Ct,V.properties=se,V.renderLists=De,V.shadowMap=et,V.state=S,V.info=Y}Ge(),C!==yi&&(L=new Rb(C,t.width,t.height,h,o,l));const He=new gA(V,G);this.xr=He,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const b=Ct.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ct.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(b){b!==void 0&&(pe=b,this.setSize(ee,ge,!1))},this.getSize=function(b){return b.set(ee,ge)},this.setSize=function(b,W,oe=!0){if(He.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=b,ge=W,t.width=Math.floor(b*pe),t.height=Math.floor(W*pe),oe===!0&&(t.style.width=b+"px",t.style.height=W+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(ee*pe,ge*pe).floor()},this.setDrawingBufferSize=function(b,W,oe){ee=b,ge=W,pe=oe,t.width=Math.floor(b*oe),t.height=Math.floor(W*oe),this.setViewport(0,0,b,W)},this.setEffects=function(b){if(C===yi){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let W=0;W<b.length;W++)if(b[W].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(N)},this.getViewport=function(b){return b.copy(Je)},this.setViewport=function(b,W,oe,ne){b.isVector4?Je.set(b.x,b.y,b.z,b.w):Je.set(b,W,oe,ne),S.viewport(N.copy(Je).multiplyScalar(pe).round())},this.getScissor=function(b){return b.copy(Wt)},this.setScissor=function(b,W,oe,ne){b.isVector4?Wt.set(b.x,b.y,b.z,b.w):Wt.set(b,W,oe,ne),S.scissor(Q.copy(Wt).multiplyScalar(pe).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(b){S.setScissorTest(dt=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){qe=b},this.getClearColor=function(b){return b.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(b=!0,W=!0,oe=!0){let ne=0;if(b){let te=!1;if(X!==null){const be=X.texture.format;te=_.has(be)}if(te){const be=X.texture.type,ze=y.has(be),we=rt.getClearColor(),We=rt.getClearAlpha(),Ke=we.r,ct=we.g,ut=we.b;ze?(U[0]=Ke,U[1]=ct,U[2]=ut,U[3]=We,G.clearBufferuiv(G.COLOR,0,U)):(F[0]=Ke,F[1]=ct,F[2]=ut,F[3]=We,G.clearBufferiv(G.COLOR,0,F))}else ne|=G.COLOR_BUFFER_BIT}W&&(ne|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ne|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&G.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),K=b},this.dispose=function(){t.removeEventListener("webglcontextlost",kt,!1),t.removeEventListener("webglcontextrestored",Lt,!1),t.removeEventListener("webglcontextcreationerror",Pn,!1),rt.dispose(),De.dispose(),Re.dispose(),se.dispose(),Se.dispose(),ve.dispose(),Ne.dispose(),_e.dispose(),Ie.dispose(),He.dispose(),He.removeEventListener("sessionstart",ml),He.removeEventListener("sessionend",vl),kn.stop()};function kt(b){b.preventDefault(),dg("WebGLRenderer: Context Lost."),z=!0}function Lt(){dg("WebGLRenderer: Context Restored."),z=!1;const b=Y.autoReset,W=et.enabled,oe=et.autoUpdate,ne=et.needsUpdate,te=et.type;Ge(),Y.autoReset=b,et.enabled=W,et.autoUpdate=oe,et.needsUpdate=ne,et.type=te}function Pn(b){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ci(b){const W=b.target;W.removeEventListener("dispose",ci),ds(W)}function ds(b){Gs(b),se.remove(b)}function Gs(b){const W=se.get(b).programs;W!==void 0&&(W.forEach(function(oe){Ie.releaseProgram(oe)}),b.isShaderMaterial&&Ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,oe,ne,te,be){W===null&&(W=jt);const ze=te.isMesh&&te.matrixWorld.determinantAffine()<0,we=Qt(b,W,oe,ne,te);S.setMaterial(ne,ze);let We=oe.index,Ke=1;if(ne.wireframe===!0){if(We=fe.getWireframeAttribute(oe),We===void 0)return;Ke=2}const ct=oe.drawRange,ut=oe.attributes.position;let $e=ct.start*Ke,Mt=(ct.start+ct.count)*Ke;be!==null&&($e=Math.max($e,be.start*Ke),Mt=Math.min(Mt,(be.start+be.count)*Ke)),We!==null?($e=Math.max($e,0),Mt=Math.min(Mt,We.count)):ut!=null&&($e=Math.max($e,0),Mt=Math.min(Mt,ut.count));const zt=Mt-$e;if(zt<0||zt===1/0)return;Ne.setup(te,ne,we,oe,We);let $t,Ut=Ae;if(We!==null&&($t=Pe.get(We),Ut=me,Ut.setIndex($t)),te.isMesh)ne.wireframe===!0?(S.setLineWidth(ne.wireframeLinewidth*Yt()),Ut.setMode(G.LINES)):Ut.setMode(G.TRIANGLES);else if(te.isLine){let an=ne.linewidth;an===void 0&&(an=1),S.setLineWidth(an*Yt()),te.isLineSegments?Ut.setMode(G.LINES):te.isLineLoop?Ut.setMode(G.LINE_LOOP):Ut.setMode(G.LINE_STRIP)}else te.isPoints?Ut.setMode(G.POINTS):te.isSprite&&Ut.setMode(G.TRIANGLES);if(te.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))Ut.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const an=te._multiDrawStarts,Fe=te._multiDrawCounts,Tn=te._multiDrawCount,pt=We?Pe.get(We).bytesPerElement:1,Xn=se.get(ne).currentProgram.getUniforms();for(let Yn=0;Yn<Tn;Yn++)Xn.setValue(G,"_gl_DrawID",Yn),Ut.render(an[Yn]/pt,Fe[Yn])}else if(te.isInstancedMesh)Ut.renderInstances($e,zt,te.count);else if(oe.isInstancedBufferGeometry){const an=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Fe=Math.min(oe.instanceCount,an);Ut.renderInstances($e,zt,Fe)}else Ut.render($e,zt)};function fs(b,W,oe){b.transparent===!0&&b.side===yr&&b.forceSinglePass===!1?(b.side=Jn,b.needsUpdate=!0,vs(b,W,oe),b.side=us,b.needsUpdate=!0,vs(b,W,oe),b.side=yr):vs(b,W,oe)}this.compile=function(b,W,oe=null){oe===null&&(oe=b),P=Re.get(oe),P.init(W),M.push(P),oe.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(P.pushLight(te),te.castShadow&&P.pushShadow(te))}),b!==oe&&b.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(P.pushLight(te),te.castShadow&&P.pushShadow(te))}),P.setupLights();const ne=new Set;return b.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const be=te.material;if(be)if(Array.isArray(be))for(let ze=0;ze<be.length;ze++){const we=be[ze];fs(we,oe,te),ne.add(we)}else fs(be,oe,te),ne.add(be)}),P=M.pop(),ne},this.compileAsync=function(b,W,oe=null){const ne=this.compile(b,W,oe);return new Promise(te=>{function be(){if(ne.forEach(function(ze){se.get(ze).currentProgram.isReady()&&ne.delete(ze)}),ne.size===0){te(b);return}setTimeout(be,10)}Ct.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let ps=null;function Cu(b){ps&&ps(b)}function ml(){kn.stop()}function vl(){kn.start()}const kn=new q0;kn.setAnimationLoop(Cu),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(b){ps=b,He.setAnimationLoop(b),b===null?kn.stop():kn.start()},He.addEventListener("sessionstart",ml),He.addEventListener("sessionend",vl),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;K!==null&&K.renderStart(b,W);const oe=He.enabled===!0&&He.isPresenting===!0,ne=L!==null&&(X===null||oe)&&L.begin(V,X);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(He.cameraAutoUpdate===!0&&He.updateCamera(W),W=He.getCamera()),b.isScene===!0&&b.onBeforeRender(V,b,W,X),P=Re.get(b,M.length),P.init(W),P.state.textureUnits=he.getTextureUnits(),M.push(P),Xt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Rt.setFromProjectionMatrix(Xt,Ji,W.reversedDepth),_t=this.localClippingEnabled,St=Qe.init(this.clippingPlanes,_t),D=De.get(b,O.length),D.init(),O.push(D),He.enabled===!0&&He.isPresenting===!0){const ze=V.xr.getDepthSensingMesh();ze!==null&&Ws(ze,W,-1/0,V.sortObjects)}Ws(b,W,0,V.sortObjects),D.finish(),V.sortObjects===!0&&D.sort(Oe,qe,W.reversedDepth),Nt=He.enabled===!1||He.isPresenting===!1||He.hasDepthSensing()===!1,Nt&&rt.addToRenderList(D,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),St===!0&&Qe.beginShadows();const te=P.state.shadowsArray;if(et.render(te,b,W),St===!0&&Qe.endShadows(),(ne&&L.hasRenderPass())===!1){const ze=D.opaque,we=D.transmissive;if(P.setupLights(),W.isArrayCamera){const We=W.cameras;if(we.length>0)for(let Ke=0,ct=We.length;Ke<ct;Ke++){const ut=We[Ke];gl(ze,we,b,ut)}Nt&&rt.render(b);for(let Ke=0,ct=We.length;Ke<ct;Ke++){const ut=We[Ke];Yo(D,b,ut,ut.viewport)}}else we.length>0&&gl(ze,we,b,W),Nt&&rt.render(b),Yo(D,b,W)}X!==null&&Z===0&&(he.updateMultisampleRenderTarget(X),he.updateRenderTargetMipmap(X)),ne&&L.end(V),b.isScene===!0&&b.onAfterRender(V,b,W),Ne.resetDefaultState(),le=-1,ce=null,M.pop(),M.length>0?(P=M[M.length-1],he.setTextureUnits(P.state.textureUnits),St===!0&&Qe.setGlobalState(V.clippingPlanes,P.state.camera)):P=null,O.pop(),O.length>0?D=O[O.length-1]:D=null,K!==null&&K.renderEnd()};function Ws(b,W,oe,ne){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)oe=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLightProbeGrid)P.pushLightProbeGrid(b);else if(b.isLight)P.pushLight(b),b.castShadow&&P.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Rt.intersectsSprite(b)){ne&&nn.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Xt);const ze=ve.update(b),we=b.material;we.visible&&D.push(b,ze,we,oe,nn.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Rt.intersectsObject(b))){const ze=ve.update(b),we=b.material;if(ne&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),nn.copy(b.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),nn.copy(ze.boundingSphere.center)),nn.applyMatrix4(b.matrixWorld).applyMatrix4(Xt)),Array.isArray(we)){const We=ze.groups;for(let Ke=0,ct=We.length;Ke<ct;Ke++){const ut=We[Ke],$e=we[ut.materialIndex];$e&&$e.visible&&D.push(b,ze,$e,oe,nn.z,ut)}}else we.visible&&D.push(b,ze,we,oe,nn.z,null)}}const be=b.children;for(let ze=0,we=be.length;ze<we;ze++)Ws(be[ze],W,oe,ne)}function Yo(b,W,oe,ne){const{opaque:te,transmissive:be,transparent:ze}=b;P.setupLightsView(oe),St===!0&&Qe.setGlobalState(V.clippingPlanes,oe),ne&&S.viewport(N.copy(ne)),te.length>0&&ms(te,W,oe),be.length>0&&ms(be,W,oe),ze.length>0&&ms(ze,W,oe),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function gl(b,W,oe,ne){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[ne.id]===void 0){const $e=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[ne.id]=new ki(1,1,{generateMipmaps:!0,type:$e?br:yi,minFilter:rs,samples:Math.max(4,R.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace})}const be=P.state.transmissionRenderTarget[ne.id],ze=ne.viewport||N;be.setSize(ze.z*V.transmissionResolutionScale,ze.w*V.transmissionResolutionScale);const we=V.getRenderTarget(),We=V.getActiveCubeFace(),Ke=V.getActiveMipmapLevel();V.setRenderTarget(be),V.getClearColor(Ce),Te=V.getClearAlpha(),Te<1&&V.setClearColor(16777215,.5),V.clear(),Nt&&rt.render(oe);const ct=V.toneMapping;V.toneMapping=tr;const ut=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),P.setupLightsView(ne),St===!0&&Qe.setGlobalState(V.clippingPlanes,ne),ms(b,oe,ne),he.updateMultisampleRenderTarget(be),he.updateRenderTargetMipmap(be),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Mt=0,zt=W.length;Mt<zt;Mt++){const $t=W[Mt],{object:Ut,geometry:an,material:Fe,group:Tn}=$t;if(Fe.side===yr&&Ut.layers.test(ne.layers)){const pt=Fe.side;Fe.side=Jn,Fe.needsUpdate=!0,$o(Ut,oe,ne,an,Fe,Tn),Fe.side=pt,Fe.needsUpdate=!0,$e=!0}}$e===!0&&(he.updateMultisampleRenderTarget(be),he.updateRenderTargetMipmap(be))}V.setRenderTarget(we,We,Ke),V.setClearColor(Ce,Te),ut!==void 0&&(ne.viewport=ut),V.toneMapping=ct}function ms(b,W,oe){const ne=W.isScene===!0?W.overrideMaterial:null;for(let te=0,be=b.length;te<be;te++){const ze=b[te],{object:we,geometry:We,group:Ke}=ze;let ct=ze.material;ct.allowOverride===!0&&ne!==null&&(ct=ne),we.layers.test(oe.layers)&&$o(we,W,oe,We,ct,Ke)}}function $o(b,W,oe,ne,te,be){b.onBeforeRender(V,W,oe,ne,te,be),b.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),te.onBeforeRender(V,W,oe,ne,b,be),te.transparent===!0&&te.side===yr&&te.forceSinglePass===!1?(te.side=Jn,te.needsUpdate=!0,V.renderBufferDirect(oe,W,ne,te,b,be),te.side=us,te.needsUpdate=!0,V.renderBufferDirect(oe,W,ne,te,b,be),te.side=yr):V.renderBufferDirect(oe,W,ne,te,b,be),b.onAfterRender(V,W,oe,ne,te,be)}function vs(b,W,oe){W.isScene!==!0&&(W=jt);const ne=se.get(b),te=P.state.lights,be=P.state.shadowsArray,ze=te.state.version,we=Ie.getParameters(b,te.state,be,W,oe,P.state.lightProbeGridArray),We=Ie.getProgramCacheKey(we);let Ke=ne.programs;ne.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?W.environment:null,ne.fog=W.fog;const ct=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ne.envMap=Se.get(b.envMap||ne.environment,ct),ne.envMapRotation=ne.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,Ke===void 0&&(b.addEventListener("dispose",ci),Ke=new Map,ne.programs=Ke);let ut=Ke.get(We);if(ut!==void 0){if(ne.currentProgram===ut&&ne.lightsStateVersion===ze)return _l(b,we),ut}else we.uniforms=Ie.getUniforms(b),K!==null&&b.isNodeMaterial&&K.build(b,oe,we),b.onBeforeCompile(we,V),ut=Ie.acquireProgram(we,We),Ke.set(We,ut),ne.uniforms=we.uniforms;const $e=ne.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&($e.clippingPlanes=Qe.uniform),_l(b,we),ne.needsLights=Zo(b),ne.lightsStateVersion=ze,ne.needsLights&&($e.ambientLightColor.value=te.state.ambient,$e.lightProbe.value=te.state.probe,$e.directionalLights.value=te.state.directional,$e.directionalLightShadows.value=te.state.directionalShadow,$e.spotLights.value=te.state.spot,$e.spotLightShadows.value=te.state.spotShadow,$e.rectAreaLights.value=te.state.rectArea,$e.ltc_1.value=te.state.rectAreaLTC1,$e.ltc_2.value=te.state.rectAreaLTC2,$e.pointLights.value=te.state.point,$e.pointLightShadows.value=te.state.pointShadow,$e.hemisphereLights.value=te.state.hemi,$e.directionalShadowMatrix.value=te.state.directionalShadowMatrix,$e.spotLightMatrix.value=te.state.spotLightMatrix,$e.spotLightMap.value=te.state.spotLightMap,$e.pointShadowMatrix.value=te.state.pointShadowMatrix),ne.lightProbeGrid=P.state.lightProbeGridArray.length>0,ne.currentProgram=ut,ne.uniformsList=null,ut}function qo(b){if(b.uniformsList===null){const W=b.currentProgram.getUniforms();b.uniformsList=Kc.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function _l(b,W){const oe=se.get(b);oe.outputColorSpace=W.outputColorSpace,oe.batching=W.batching,oe.batchingColor=W.batchingColor,oe.instancing=W.instancing,oe.instancingColor=W.instancingColor,oe.instancingMorph=W.instancingMorph,oe.skinning=W.skinning,oe.morphTargets=W.morphTargets,oe.morphNormals=W.morphNormals,oe.morphColors=W.morphColors,oe.morphTargetsCount=W.morphTargetsCount,oe.numClippingPlanes=W.numClippingPlanes,oe.numIntersection=W.numClipIntersection,oe.vertexAlphas=W.vertexAlphas,oe.vertexTangents=W.vertexTangents,oe.toneMapping=W.toneMapping}function Au(b,W){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;A.setFromMatrixPosition(W.matrixWorld);for(let oe=0,ne=b.length;oe<ne;oe++){const te=b[oe];if(te.texture!==null&&te.boundingBox.containsPoint(A))return te}return null}function Qt(b,W,oe,ne,te){W.isScene!==!0&&(W=jt),he.resetTextureUnits();const be=W.fog,ze=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?W.environment:null,we=X===null?V.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:xt.workingColorSpace,We=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ke=Se.get(ne.envMap||ze,We),ct=ne.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ut=!!oe.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),$e=!!oe.morphAttributes.position,Mt=!!oe.morphAttributes.normal,zt=!!oe.morphAttributes.color;let $t=tr;ne.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&($t=V.toneMapping);const Ut=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,an=Ut!==void 0?Ut.length:0,Fe=se.get(ne),Tn=P.state.lights;if(St===!0&&(_t===!0||b!==ce)){const Ot=b===ce&&ne.id===le;Qe.setState(ne,b,Ot)}let pt=!1;ne.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Tn.state.version||Fe.outputColorSpace!==we||te.isBatchedMesh&&Fe.batching===!1||!te.isBatchedMesh&&Fe.batching===!0||te.isBatchedMesh&&Fe.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&Fe.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&Fe.instancing===!1||!te.isInstancedMesh&&Fe.instancing===!0||te.isSkinnedMesh&&Fe.skinning===!1||!te.isSkinnedMesh&&Fe.skinning===!0||te.isInstancedMesh&&Fe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Fe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Fe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Fe.instancingMorph===!1&&te.morphTexture!==null||Fe.envMap!==Ke||ne.fog===!0&&Fe.fog!==be||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Qe.numPlanes||Fe.numIntersection!==Qe.numIntersection)||Fe.vertexAlphas!==ct||Fe.vertexTangents!==ut||Fe.morphTargets!==$e||Fe.morphNormals!==Mt||Fe.morphColors!==zt||Fe.toneMapping!==$t||Fe.morphTargetsCount!==an||!!Fe.lightProbeGrid!=P.state.lightProbeGridArray.length>0)&&(pt=!0):(pt=!0,Fe.__version=ne.version);let Xn=Fe.currentProgram;pt===!0&&(Xn=vs(ne,W,te),K&&ne.isNodeMaterial&&K.onUpdateProgram(ne,Xn,Fe));let Yn=!1,mt=!1,sr=!1;const It=Xn.getUniforms(),Ht=Fe.uniforms;if(S.useProgram(Xn.program)&&(Yn=!0,mt=!0,sr=!0),ne.id!==le&&(le=ne.id,mt=!0),Fe.needsLights){const Ot=Au(P.state.lightProbeGridArray,te);Fe.lightProbeGrid!==Ot&&(Fe.lightProbeGrid=Ot,mt=!0)}if(Yn||ce!==b){S.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),It.setValue(G,"projectionMatrix",b.projectionMatrix),It.setValue(G,"viewMatrix",b.matrixWorldInverse);const Ti=It.map.cameraPosition;Ti!==void 0&&Ti.setValue(G,tn.setFromMatrixPosition(b.matrixWorld)),R.logarithmicDepthBuffer&&It.setValue(G,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&It.setValue(G,"isOrthographic",b.isOrthographicCamera===!0),ce!==b&&(ce=b,mt=!0,sr=!0)}if(Fe.needsLights&&(Tn.state.directionalShadowMap.length>0&&It.setValue(G,"directionalShadowMap",Tn.state.directionalShadowMap,he),Tn.state.spotShadowMap.length>0&&It.setValue(G,"spotShadowMap",Tn.state.spotShadowMap,he),Tn.state.pointShadowMap.length>0&&It.setValue(G,"pointShadowMap",Tn.state.pointShadowMap,he)),te.isSkinnedMesh){It.setOptional(G,te,"bindMatrix"),It.setOptional(G,te,"bindMatrixInverse");const Ot=te.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),It.setValue(G,"boneTexture",Ot.boneTexture,he))}te.isBatchedMesh&&(It.setOptional(G,te,"batchingTexture"),It.setValue(G,"batchingTexture",te._matricesTexture,he),It.setOptional(G,te,"batchingIdTexture"),It.setValue(G,"batchingIdTexture",te._indirectTexture,he),It.setOptional(G,te,"batchingColorTexture"),te._colorsTexture!==null&&It.setValue(G,"batchingColorTexture",te._colorsTexture,he));const wi=oe.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&B.update(te,oe,Xn),(mt||Fe.receiveShadow!==te.receiveShadow)&&(Fe.receiveShadow=te.receiveShadow,It.setValue(G,"receiveShadow",te.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&W.environment!==null&&(Ht.envMapIntensity.value=W.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=SA()),mt){if(It.setValue(G,"toneMappingExposure",V.toneMappingExposure),Fe.needsLights&&Ru(Ht,sr),be&&ne.fog===!0&&Ye.refreshFogUniforms(Ht,be),Ye.refreshMaterialUniforms(Ht,ne,pe,ge,P.state.transmissionRenderTarget[b.id]),Fe.needsLights&&Fe.lightProbeGrid){const Ot=Fe.lightProbeGrid;Ht.probesSH.value=Ot.texture,Ht.probesMin.value.copy(Ot.boundingBox.min),Ht.probesMax.value.copy(Ot.boundingBox.max),Ht.probesResolution.value.copy(Ot.resolution)}Kc.upload(G,qo(Fe),Ht,he)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Kc.upload(G,qo(Fe),Ht,he),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&It.setValue(G,"center",te.center),It.setValue(G,"modelViewMatrix",te.modelViewMatrix),It.setValue(G,"normalMatrix",te.normalMatrix),It.setValue(G,"modelMatrix",te.matrixWorld),ne.uniformsGroups!==void 0){const Ot=ne.uniformsGroups;for(let Ti=0,Vi=Ot.length;Ti<Vi;Ti++){const gs=Ot[Ti];_e.update(gs,Xn),_e.bind(gs,Xn)}}return Xn}function Ru(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function Zo(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(b,W,oe){const ne=se.get(b);ne.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),se.get(b.texture).__webglTexture=W,se.get(b.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:oe,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,W){const oe=se.get(b);oe.__webglFramebuffer=W,oe.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(b,W=0,oe=0){X=b,ue=W,Z=oe;let ne=null,te=!1,be=!1;if(b){const we=se.get(b);if(we.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(G.FRAMEBUFFER,we.__webglFramebuffer),N.copy(b.viewport),Q.copy(b.scissor),re=b.scissorTest,S.viewport(N),S.scissor(Q),S.setScissorTest(re),le=-1;return}else if(we.__webglFramebuffer===void 0)he.setupRenderTarget(b);else if(we.__hasExternalTextures)he.rebindTextures(b,se.get(b.texture).__webglTexture,se.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ct=b.depthTexture;if(we.__boundDepthTexture!==ct){if(ct!==null&&se.has(ct)&&(b.width!==ct.image.width||b.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(b)}}const We=b.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(be=!0);const Ke=se.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ke[W])?ne=Ke[W][oe]:ne=Ke[W],te=!0):b.samples>0&&he.useMultisampledRTT(b)===!1?ne=se.get(b).__webglMultisampledFramebuffer:Array.isArray(Ke)?ne=Ke[oe]:ne=Ke,N.copy(b.viewport),Q.copy(b.scissor),re=b.scissorTest}else N.copy(Je).multiplyScalar(pe).floor(),Q.copy(Wt).multiplyScalar(pe).floor(),re=dt;if(oe!==0&&(ne=q),S.bindFramebuffer(G.FRAMEBUFFER,ne)&&S.drawBuffers(b,ne),S.viewport(N),S.scissor(Q),S.setScissorTest(re),te){const we=se.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,we.__webglTexture,oe)}else if(be){const we=W;for(let We=0;We<b.textures.length;We++){const Ke=se.get(b.textures[We]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+We,Ke.__webglTexture,oe,we)}}else if(b!==null&&oe!==0){const we=se.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,we.__webglTexture,oe)}le=-1},this.readRenderTargetPixels=function(b,W,oe,ne,te,be,ze,we=0){if(!(b&&b.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ze!==void 0&&(We=We[ze]),We){S.bindFramebuffer(G.FRAMEBUFFER,We);try{const Ke=b.textures[we],ct=Ke.format,ut=Ke.type;if(b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+we),!R.textureFormatReadable(ct)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!R.textureTypeReadable(ut)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-ne&&oe>=0&&oe<=b.height-te&&G.readPixels(W,oe,ne,te,Le.convert(ct),Le.convert(ut),be)}finally{const Ke=X!==null?se.get(X).__webglFramebuffer:null;S.bindFramebuffer(G.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(b,W,oe,ne,te,be,ze,we=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ze!==void 0&&(We=We[ze]),We)if(W>=0&&W<=b.width-ne&&oe>=0&&oe<=b.height-te){S.bindFramebuffer(G.FRAMEBUFFER,We);const Ke=b.textures[we],ct=Ke.format,ut=Ke.type;if(b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+we),!R.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!R.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,$e),G.bufferData(G.PIXEL_PACK_BUFFER,be.byteLength,G.STREAM_READ),G.readPixels(W,oe,ne,te,Le.convert(ct),Le.convert(ut),0);const Mt=X!==null?se.get(X).__webglFramebuffer:null;S.bindFramebuffer(G.FRAMEBUFFER,Mt);const zt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await TM(G,zt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,$e),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,be),G.deleteBuffer($e),G.deleteSync(zt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,W=null,oe=0){const ne=Math.pow(2,-oe),te=Math.floor(b.image.width*ne),be=Math.floor(b.image.height*ne),ze=W!==null?W.x:0,we=W!==null?W.y:0;he.setTexture2D(b,0),G.copyTexSubImage2D(G.TEXTURE_2D,oe,0,0,ze,we,te,be),S.unbindTexture()},this.copyTextureToTexture=function(b,W,oe=null,ne=null,te=0,be=0){let ze,we,We,Ke,ct,ut,$e,Mt,zt;const $t=b.isCompressedTexture?b.mipmaps[be]:b.image;if(oe!==null)ze=oe.max.x-oe.min.x,we=oe.max.y-oe.min.y,We=oe.isBox3?oe.max.z-oe.min.z:1,Ke=oe.min.x,ct=oe.min.y,ut=oe.isBox3?oe.min.z:0;else{const Ht=Math.pow(2,-te);ze=Math.floor($t.width*Ht),we=Math.floor($t.height*Ht),b.isDataArrayTexture?We=$t.depth:b.isData3DTexture?We=Math.floor($t.depth*Ht):We=1,Ke=0,ct=0,ut=0}ne!==null?($e=ne.x,Mt=ne.y,zt=ne.z):($e=0,Mt=0,zt=0);const Ut=Le.convert(W.format),an=Le.convert(W.type);let Fe;W.isData3DTexture?(he.setTexture3D(W,0),Fe=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(he.setTexture2DArray(W,0),Fe=G.TEXTURE_2D_ARRAY):(he.setTexture2D(W,0),Fe=G.TEXTURE_2D),S.activeTexture(G.TEXTURE0),S.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),S.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),S.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);const Tn=S.getParameter(G.UNPACK_ROW_LENGTH),pt=S.getParameter(G.UNPACK_IMAGE_HEIGHT),Xn=S.getParameter(G.UNPACK_SKIP_PIXELS),Yn=S.getParameter(G.UNPACK_SKIP_ROWS),mt=S.getParameter(G.UNPACK_SKIP_IMAGES);S.pixelStorei(G.UNPACK_ROW_LENGTH,$t.width),S.pixelStorei(G.UNPACK_IMAGE_HEIGHT,$t.height),S.pixelStorei(G.UNPACK_SKIP_PIXELS,Ke),S.pixelStorei(G.UNPACK_SKIP_ROWS,ct),S.pixelStorei(G.UNPACK_SKIP_IMAGES,ut);const sr=b.isDataArrayTexture||b.isData3DTexture,It=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){const Ht=se.get(b),wi=se.get(W),Ot=se.get(Ht.__renderTarget),Ti=se.get(wi.__renderTarget);S.bindFramebuffer(G.READ_FRAMEBUFFER,Ot.__webglFramebuffer),S.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ti.__webglFramebuffer);for(let Vi=0;Vi<We;Vi++)sr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,se.get(b).__webglTexture,te,ut+Vi),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,se.get(W).__webglTexture,be,zt+Vi)),G.blitFramebuffer(Ke,ct,ze,we,$e,Mt,ze,we,G.DEPTH_BUFFER_BIT,G.NEAREST);S.bindFramebuffer(G.READ_FRAMEBUFFER,null),S.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(te!==0||b.isRenderTargetTexture||se.has(b)){const Ht=se.get(b),wi=se.get(W);S.bindFramebuffer(G.READ_FRAMEBUFFER,de),S.bindFramebuffer(G.DRAW_FRAMEBUFFER,j);for(let Ot=0;Ot<We;Ot++)sr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ht.__webglTexture,te,ut+Ot):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ht.__webglTexture,te),It?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,wi.__webglTexture,be,zt+Ot):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,wi.__webglTexture,be),te!==0?G.blitFramebuffer(Ke,ct,ze,we,$e,Mt,ze,we,G.COLOR_BUFFER_BIT,G.NEAREST):It?G.copyTexSubImage3D(Fe,be,$e,Mt,zt+Ot,Ke,ct,ze,we):G.copyTexSubImage2D(Fe,be,$e,Mt,Ke,ct,ze,we);S.bindFramebuffer(G.READ_FRAMEBUFFER,null),S.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else It?b.isDataTexture||b.isData3DTexture?G.texSubImage3D(Fe,be,$e,Mt,zt,ze,we,We,Ut,an,$t.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(Fe,be,$e,Mt,zt,ze,we,We,Ut,$t.data):G.texSubImage3D(Fe,be,$e,Mt,zt,ze,we,We,Ut,an,$t):b.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,be,$e,Mt,ze,we,Ut,an,$t.data):b.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,be,$e,Mt,$t.width,$t.height,Ut,$t.data):G.texSubImage2D(G.TEXTURE_2D,be,$e,Mt,ze,we,Ut,an,$t);S.pixelStorei(G.UNPACK_ROW_LENGTH,Tn),S.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pt),S.pixelStorei(G.UNPACK_SKIP_PIXELS,Xn),S.pixelStorei(G.UNPACK_SKIP_ROWS,Yn),S.pixelStorei(G.UNPACK_SKIP_IMAGES,mt),be===0&&W.generateMipmaps&&G.generateMipmap(Fe),S.unbindTexture()},this.initRenderTarget=function(b){se.get(b).__webglFramebuffer===void 0&&he.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?he.setTextureCube(b,0):b.isData3DTexture?he.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?he.setTexture2DArray(b,0):he.setTexture2D(b,0),S.unbindTexture()},this.resetState=function(){ue=0,Z=0,X=null,S.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}/*!
 * Photo Sphere Viewer 5.15.1
 * @copyright 2014-2015 Jérémy Heleine
 * @copyright 2015-2026 Damien "Mistic" Sorel
 * @licence MIT (https://opensource.org/licenses/MIT)
 */var wA=Object.defineProperty,up=(n,e)=>{for(var t in e)wA(n,t,{get:e[t],enumerable:!0})},rl={};up(rl,{ACTIONS:()=>a_,ANIMATION_MIN_DURATION:()=>Nf,CAPTURE_EVENTS_CLASS:()=>ul,CTRLZOOM_TIMEOUT:()=>o_,DBLCLICK_DELAY:()=>i_,EASINGS:()=>jc,ICONS:()=>zi,IDS:()=>An,KEY_CODES:()=>yn,LONGTOUCH_DELAY:()=>r_,MOVE_THRESHOLD:()=>n_,SPHERE_RADIUS:()=>wr,TWOFINGERSOVERLAY_DELAY:()=>s_,VIEWER_DATA:()=>hs});var TA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="40 40 432 432"><g transform="rotate(0, 256, 256)"><path fill="currentColor" d="M425.23 210.55H227.39a5 5 0 01-3.53-8.53l56.56-56.57a45.5 45.5 0 000-64.28 45.15 45.15 0 00-32.13-13.3 45.15 45.15 0 00-32.14 13.3L41.32 256l174.83 174.83a45.15 45.15 0 0032.14 13.3 45.15 45.15 0 0032.13-13.3 45.5 45.5 0 000-64.28l-56.57-56.57a5 5 0 013.54-8.53h197.84c25.06 0 45.45-20.39 45.45-45.45s-20.4-45.45-45.45-45.45z"/></g><!-- Created by Flatart from the Noun Project --></svg>
`,bA='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="currentColor" transform=" translate(50, 50) rotate(45)"><rect x="-5" y="-65" width="10" height="130"/><rect x="-65" y="-5" width="130" height="10"/></g></svg>',CA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M83.3 35.6h-17V3H32.2v32.6H16.6l33.6 32.7 33-32.7z"/><path fill="currentColor" d="M83.3 64.2v16.3H16.6V64.2H-.1v32.6H100V64.2H83.3z"/><!--Created by Michael Zenaty from the Noun Project--></svg>
`,AA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M100 40H87.1V18.8h-21V6H100zM100 93.2H66V80.3h21.1v-21H100zM34 93.2H0v-34h12.9v21.1h21zM12.9 40H0V6h34v12.9H12.8z"/><!--Created by Garrett Knoll from the Noun Project--></svg>
`,RA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M66 7h13v21h21v13H66zM66 60.3h34v12.9H79v21H66zM0 60.3h34v34H21V73.1H0zM21 7h13v34H0V28h21z"/><!--Created by Garrett Knoll from the Noun Project--></svg>
`,PA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="currentColor" d="M28.3 26.1c-1 2.6-1.9 4.8-2.6 7-2.5 7.4-5 14.7-7.2 22-1.3 4.4.5 7.2 4.3 7.8 1.3.2 2.8.2 4.2-.1 8.2-2 11.9-8.6 15.7-15.2l-2.2 2a18.8 18.8 0 0 1-7.4 5.2 2 2 0 0 1-1.6-.2c-.2-.1 0-1 0-1.4l.8-1.8L41.9 28c.5-1.4.9-3 .7-4.4-.2-2.6-3-4.4-6.3-4.4-8.8.2-15 4.5-19.5 11.8-.2.3-.2.6-.3 1.3 3.7-2.8 6.8-6.1 11.8-6.2z"/><circle fill="currentColor" cx="39.3" cy="9.2" r="8.2"/><!--Created by Arafat Uddin from the Noun Project--></svg>
`,LA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 10 80 80"><g fill="currentColor"><circle r="10" cx="20" cy="20"/><circle r="10" cx="50" cy="20"/><circle r="10" cx="80" cy="20"/><circle r="10" cx="20" cy="50"/><circle r="10" cx="50" cy="50"/><circle r="10" cx="80" cy="50"/><circle r="10" cx="20" cy="80"/><circle r="10" cx="50" cy="80"/><circle r="10" cx="80" cy="80"/></g><!-- Created by Richard Kunák from the Noun Project--></svg>
`,IA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="currentColor" d="M14.043 12.22a7.738 7.738 0 1 0-1.823 1.822l4.985 4.985c.503.504 1.32.504 1.822 0a1.285 1.285 0 0 0 0-1.822l-4.984-4.985zm-6.305 1.043a5.527 5.527 0 1 1 0-11.053 5.527 5.527 0 0 1 0 11.053z"/><path fill="currentColor" d="M8.728 4.009H6.744v2.737H4.006V8.73h2.738v2.736h1.984V8.73h2.737V6.746H8.728z"/><!--Created by Ryan Canning from the Noun Project--></svg>
`,DA=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="currentColor" d="M14.043 12.22a7.738 7.738 0 1 0-1.823 1.822l4.985 4.985c.503.504 1.32.504 1.822 0a1.285 1.285 0 0 0 0-1.822l-4.984-4.985zm-6.305 1.043a5.527 5.527 0 1 1 0-11.053 5.527 5.527 0 0 1 0 11.053z"/><path fill="currentColor" d="M4.006 6.746h7.459V8.73H4.006z"/><!--Created by Ryan Canning from the Noun Project--></svg>
`,Nf=500,n_=4,i_=300,r_=500,s_=100,o_=2e3,wr=10,hs="photoSphereViewer",ul="psv--capture-event",a_=(n=>(n.ROTATE_UP="ROTATE_UP",n.ROTATE_DOWN="ROTATE_DOWN",n.ROTATE_RIGHT="ROTATE_RIGHT",n.ROTATE_LEFT="ROTATE_LEFT",n.ZOOM_IN="ZOOM_IN",n.ZOOM_OUT="ZOOM_OUT",n))(a_||{}),An={MENU:"menu",TWO_FINGERS:"twoFingers",CTRL_ZOOM:"ctrlZoom",ERROR:"error",DESCRIPTION:"description"},yn={Enter:"Enter",Control:"Control",Escape:"Escape",Space:" ",PageUp:"PageUp",PageDown:"PageDown",ArrowLeft:"ArrowLeft",ArrowUp:"ArrowUp",ArrowRight:"ArrowRight",ArrowDown:"ArrowDown",Delete:"Delete",Plus:"+",Minus:"-"},zi={arrow:TA,close:bA,download:CA,fullscreenIn:AA,fullscreenOut:RA,info:PA,menu:LA,zoomIn:IA,zoomOut:DA},jc={linear:n=>n,inQuad:n=>n*n,outQuad:n=>n*(2-n),inOutQuad:n=>n<.5?2*n*n:-1+(4-2*n)*n,inCubic:n=>n*n*n,outCubic:n=>--n*n*n+1,inOutCubic:n=>n<.5?4*n*n*n:(n-1)*(2*n-2)*(2*n-2)+1,inQuart:n=>n*n*n*n,outQuart:n=>1- --n*n*n*n,inOutQuart:n=>n<.5?8*n*n*n*n:1-8*--n*n*n*n,inQuint:n=>n*n*n*n*n,outQuint:n=>1+--n*n*n*n*n,inOutQuint:n=>n<.5?16*n*n*n*n*n:1+16*--n*n*n*n*n,inSine:n=>1-Math.cos(n*(Math.PI/2)),outSine:n=>Math.sin(n*(Math.PI/2)),inOutSine:n=>.5-.5*Math.cos(Math.PI*n),inExpo:n=>Math.pow(2,10*(n-1)),outExpo:n=>1-Math.pow(2,-10*n),inOutExpo:n=>(n=n*2-1)<0?.5*Math.pow(2,10*n):1-.5*Math.pow(2,-10*n),inCirc:n=>1-Math.sqrt(1-n*n),outCirc:n=>Math.sqrt(1-(n-1)*(n-1)),inOutCirc:n=>(n*=2)<1?.5-.5*Math.sqrt(1-n*n):.5+.5*Math.sqrt(1-(n-=2)*n)},lt={};up(lt,{Animation:()=>lu,Dynamic:()=>ka,MultiDynamic:()=>L_,PressHandler:()=>Eu,Slider:()=>D_,SliderDirection:()=>I_,addClasses:()=>hp,angle:()=>c_,applyEulerInverse:()=>zf,checkClosedShadowDom:()=>A_,checkStylesheet:()=>C_,checkVersion:()=>gp,cleanCssPosition:()=>T_,clone:()=>_u,createSizedTexture:()=>P_,createTexture:()=>kf,cssPositionIsOrdered:()=>vp,dasherize:()=>kA,deepEqual:()=>S_,deepmerge:()=>y_,distance:()=>l_,exitFullscreen:()=>__,firstNonNull:()=>Ki,getAbortError:()=>Of,getAngle:()=>h_,getClosest:()=>f_,getConfigParser:()=>yu,getElement:()=>d_,getEventTarget:()=>ru,getMatchingTarget:()=>p_,getPosition:()=>m_,getShortestArc:()=>u_,getStyleProperty:()=>er,getTouchData:()=>Uf,getXMPValue:()=>li,greatArcDistance:()=>UA,hasParent:()=>FA,invertResolvableBoolean:()=>xu,isAbortError:()=>w_,isEmpty:()=>E_,isExtendedPosition:()=>mp,isFullscreenEnabled:()=>v_,isNil:()=>En,isPlainObject:()=>fp,keyPressMatch:()=>dp,logWarn:()=>Sn,mergePanoData:()=>R_,parseAngle:()=>is,parsePoint:()=>zA,parseSpeed:()=>b_,removeClasses:()=>OA,requestFullscreen:()=>g_,resolveBoolean:()=>pp,speedToDuration:()=>Ff,sum:()=>NA,throttle:()=>x_,toggleClass:()=>gu,wrap:()=>Ha});function Ha(n,e){let t=n%e;return t<0&&(t+=e),t}function NA(n){return n.reduce((e,t)=>e+t,0)}function l_(n,e){return Math.sqrt(Math.pow(n.x-e.x,2)+Math.pow(n.y-e.y,2))}function c_(n,e){return Math.atan2(e.y-n.y,e.x-n.x)}function u_(n,e){return[0,Math.PI*2,-Math.PI*2].reduce((s,o)=>{const l=e-n+o;return Math.abs(l)<Math.abs(s)?l:s},1/0)}function h_(n,e){return Math.acos(Math.cos(n.pitch)*Math.cos(e.pitch)*Math.cos(n.yaw-e.yaw)+Math.sin(n.pitch)*Math.sin(e.pitch))}function UA([n,e],[t,s]){n-t>Math.PI?n-=2*Math.PI:n-t<-Math.PI&&(n+=2*Math.PI);const o=(t-n)*Math.cos((e+s)/2),l=s-e;return Math.sqrt(o*o+l*l)}function d_(n){return typeof n=="string"?n.match(/^[a-z]/i)?document.getElementById(n):document.querySelector(n):n}function gu(n,e,t){t===void 0?n.classList.toggle(e):t?n.classList.add(e):t||n.classList.remove(e)}function hp(n,e){n.classList.add(...e.split(" ").filter(t=>!!t))}function OA(n,e){n.classList.remove(...e.split(" ").filter(t=>!!t))}function FA(n,e){let t=n;do{if(t===e)return!0;t=t.parentElement}while(t);return!1}function f_(n,e){if(!(n!=null&&n.matches))return null;let t=n;do{if(t.matches(e))return t;t=t.parentElement}while(t);return null}function ru(n){return(n==null?void 0:n.composedPath()[0])||null}function p_(n,e){return n?n.composedPath().find(t=>!(t instanceof HTMLElement)&&!(t instanceof SVGElement)?!1:t.matches(e)):null}function m_(n){let e=0,t=0,s=n;for(;s;)e+=s.offsetLeft-s.scrollLeft+s.clientLeft,t+=s.offsetTop-s.scrollTop+s.clientTop,s=s.offsetParent;return e-=window.scrollX,t-=window.scrollY,{x:e,y:t}}function er(n,e){return window.getComputedStyle(n).getPropertyValue(e)}function Uf(n){if(n.touches.length<2)return null;const e={x:n.touches[0].clientX,y:n.touches[0].clientY},t={x:n.touches[1].clientX,y:n.touches[1].clientY};return{distance:l_(e,t),angle:c_(e,t),center:{x:(e.x+t.x)/2,y:(e.y+t.y)/2}}}var su;function v_(n,e=!1){return e?n===su:document.fullscreenElement===n}function g_(n,e=!1){e?(su=n,n.classList.add("psv-fullscreen-emulation"),document.dispatchEvent(new Event("fullscreenchange"))):n.requestFullscreen()}function __(n=!1){n?(su.classList.remove("psv-fullscreen-emulation"),su=null,document.dispatchEvent(new Event("fullscreenchange"))):document.exitFullscreen()}function dp(n,e){let t,s=!1,o=!1,l=!1,u=!1;return e==="+"?t=e:e.split("+").forEach(h=>{switch(h){case"Shift":s=!0;break;case"Ctrl":o=!0;break;case"Alt":l=!0;break;case"Meta":u=!0;break;case"Space":t=" ";break;case"Plus":t="+";break;case"Minus":t="-";break;default:t=h;break}}),s===n.shiftKey&&o===n.ctrlKey&&l===n.altKey&&u===n.metaKey&&t===n.key}function kA(n){return n.replace(/[A-Z](?:(?=[^A-Z])|[A-Z]*(?=[A-Z][^A-Z]|$))/g,(e,t)=>(t>0?"-":"")+e.toLowerCase())}function x_(n,e){let t=!1;return function(...s){t||(t=!0,setTimeout(()=>{n.apply(this,s),t=!1},e))}}function fp(n){if(typeof n!="object"||n===null||Object.prototype.toString.call(n)!=="[object Object]")return!1;if(Object.getPrototypeOf(n)===null)return!0;let e=n;for(;Object.getPrototypeOf(e)!==null;)e=Object.getPrototypeOf(e);return Object.getPrototypeOf(n)===e}function y_(n,e){const t=e;return(function s(o,l){return Array.isArray(l)?(!o||!Array.isArray(o)?o=[]:o.length=0,l.forEach((u,h)=>{o[h]=s(null,u)})):typeof l=="object"?((!o||Array.isArray(o))&&(o={}),Object.keys(l).forEach(u=>{u!=="__proto__"&&(typeof l[u]!="object"||!l[u]||!fp(l[u])?o[u]=l[u]:l[u]!==t&&(o[u]?s(o[u],l[u]):o[u]=s(null,l[u])))})):o=l,o})(n,e)}function _u(n){return y_(null,n)}function E_(n){return!n||Object.keys(n).length===0&&n.constructor===Object}function En(n){return n==null}function Ki(...n){for(const e of n)if(!En(e))return e;return null}function S_(n,e){if(n===e)return!0;if(s0(n)&&s0(e)){if(Object.keys(n).length!==Object.keys(e).length)return!1;for(const t of Object.keys(n))if(!S_(n[t],e[t]))return!1;return!0}else return!1}function s0(n){return typeof n=="object"&&n!==null}var ot=class M_ extends Error{constructor(e,t){var s;super(t&&t instanceof Error?`${e}: ${t.message}`:e),this.name="PSVError",(s=Error.captureStackTrace)==null||s.call(Error,this,M_)}};function pp(n,e){fp(n)?(e(n.initial,!0),n.promise.then(t=>e(t,!1))):e(n,!0)}function xu(n){return{initial:!n.initial,promise:n.promise.then(e=>!e)}}function Of(){const n=new Error("Loading was aborted.");return n.name="AbortError",n}function w_(n){return(n==null?void 0:n.name)==="AbortError"}function Sn(n){console.warn(`PhotoSphereViewer: ${n}`)}function mp(n){return!n||Array.isArray(n)?!1:[["textureX","textureY"],["yaw","pitch"]].some(([e,t])=>n[e]!==void 0&&n[t]!==void 0)}function li(n,e,t=!0){let s=n.match("<GPano:"+e+">(.*)</GPano:"+e+">");if(s!==null){const o=t?parseInt(s[1],10):parseFloat(s[1]);return isNaN(o)?null:o}if(s=n.match("GPano:"+e+'="(.*?)"'),s!==null){const o=t?parseInt(s[1],10):parseFloat(s[1]);return isNaN(o)?null:o}return null}var o0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},ou=["left","center","right"],au=["top","center","bottom"],a0=[...ou,...au],gi="center";function zA(n){if(!n)return{x:.5,y:.5};if(typeof n=="object")return n;let e=n.toLocaleLowerCase().split(" ").slice(0,2);e.length===1&&(o0[e[0]]?e=[e[0],gi]:e=[e[0],e[0]]);const t=e[1]!=="left"&&e[1]!=="right"&&e[0]!=="top"&&e[0]!=="bottom";e=e.map(o=>o0[o]||o),t||e.reverse();const s=e.join(" ").match(/^([0-9.]+)% ([0-9.]+)%$/);return s?{x:parseFloat(s[1])/100,y:parseFloat(s[2])/100}:{x:.5,y:.5}}function T_(n,{allowCenter:e,cssOrder:t}={allowCenter:!0,cssOrder:!0}){return n?(typeof n=="string"&&(n=n.split(" ")),n.length===1&&(n[0]===gi?n=[gi,gi]:ou.indexOf(n[0])!==-1?n=[gi,n[0]]:au.indexOf(n[0])!==-1&&(n=[n[0],gi])),n.length!==2||a0.indexOf(n[0])===-1||a0.indexOf(n[1])===-1?(Sn(`Unparsable position ${n}`),null):!e&&n[0]===gi&&n[1]===gi?(Sn("Invalid position center center"),null):(t&&!vp(n)&&(n=[n[1],n[0]]),n[1]===gi&&ou.indexOf(n[0])!==-1&&(n=[gi,n[0]]),n[0]===gi&&au.indexOf(n[1])!==-1&&(n=[n[1],gi]),n)):null}function vp(n){return au.indexOf(n[0])!==-1&&ou.indexOf(n[1])!==-1}function b_(n){let e;if(typeof n=="string"){const t=n.toString().trim();let s=parseFloat(t.replace(/^(-?[0-9]+(?:\.[0-9]*)?).*$/,"$1"));const o=t.replace(/^-?[0-9]+(?:\.[0-9]*)?(.*)$/,"$1").trim();switch(o.match(/(pm|per minute)$/)&&(s/=60),o){case"dpm":case"degrees per minute":case"dps":case"degrees per second":e=gt.degToRad(s);break;case"rdpm":case"radians per minute":case"rdps":case"radians per second":e=s;break;case"rpm":case"revolutions per minute":case"rps":case"revolutions per second":e=s*Math.PI*2;break;default:throw new ot(`Unknown speed unit "${o}"`)}}else e=n;return e}function Ff(n,e){if(typeof n!="number"){const t=b_(n);return e/Math.abs(t)*1e3}else return Math.abs(n)}function is(n,e=!1,t=e){let s;if(typeof n=="string"){const o=n.toLowerCase().trim().match(/^(-?[0-9]+(?:\.[0-9]*)?)(.*)$/);if(!o)throw new ot(`Unknown angle "${n}"`);const l=parseFloat(o[1]),u=o[2];if(u)switch(u){case"deg":case"degs":s=gt.degToRad(l);break;case"rad":case"rads":s=l;break;default:throw new ot(`Unknown angle unit "${u}"`)}else s=l}else if(typeof n=="number"&&!isNaN(n))s=n;else throw new ot(`Unknown angle "${n}"`);return s=Ha(e?s+Math.PI:s,Math.PI*2),e?gt.clamp(s-Math.PI,-Math.PI/(t?2:1),Math.PI/(t?2:1)):s}function yu(n,e){const t=function(s){const o=_u({...n,...s}),l={};for(let[u,h]of Object.entries(o)){if(e&&u in e)h=e[u](h,{rawConfig:o,defValue:n[u]});else if(!(u in n)){Sn(`Unknown option ${u}`);continue}l[u]=h}return l};return t.defaults=n,t.parsers=e||{},t}function C_(n,e){er(n,`--psv-${e}-loaded`)!=="true"&&console.error(`PhotoSphereViewer: stylesheet "@photo-sphere-viewer/${e}/index.css" is not loaded`)}function gp(n,e,t){e&&e!==t&&console.error(`PhotoSphereViewer: @photo-sphere-viewer/${n} is in version ${e} but @photo-sphere-viewer/core is in version ${t}`)}function A_(n){do{if(n instanceof ShadowRoot&&n.mode==="closed"){console.error("PhotoSphereViewer: closed shadow DOM detected, the viewer might not work as expected");return}n=n.parentNode}while(n)}function R_(n,e,t,s){const o={isEquirectangular:!0,fullWidth:Ki(t==null?void 0:t.fullWidth,s==null?void 0:s.fullWidth),fullHeight:Ki(t==null?void 0:t.fullHeight,s==null?void 0:s.fullHeight),croppedWidth:Ki(t==null?void 0:t.croppedWidth,s==null?void 0:s.croppedWidth,n),croppedHeight:Ki(t==null?void 0:t.croppedHeight,s==null?void 0:s.croppedHeight,e),croppedX:Ki(t==null?void 0:t.croppedX,s==null?void 0:s.croppedX),croppedY:Ki(t==null?void 0:t.croppedY,s==null?void 0:s.croppedY),poseHeading:Ki(t==null?void 0:t.poseHeading,s==null?void 0:s.poseHeading,0),posePitch:Ki(t==null?void 0:t.posePitch,s==null?void 0:s.posePitch,0),poseRoll:Ki(t==null?void 0:t.poseRoll,s==null?void 0:s.poseRoll,0),initialHeading:s==null?void 0:s.initialHeading,initialPitch:s==null?void 0:s.initialPitch,initialFov:s==null?void 0:s.initialFov};if(o.croppedWidth!==n){const l=n/o.croppedWidth;["fullWidth","fullHeight","croppedWidth","croppedHeight","croppedX","croppedY"].forEach(u=>{o[u]&&(o[u]=Math.round(o[u]*l))})}return!o.fullWidth&&!o.fullHeight&&(o.fullWidth=Math.max(o.croppedWidth,o.croppedHeight*2),o.fullHeight=Math.round(o.fullWidth/2)),o.fullWidth||(o.fullWidth=o.fullHeight*2),o.fullHeight||(o.fullHeight=Math.round(o.fullWidth/2)),o.croppedX===null&&(o.croppedX=Math.round((o.fullWidth-n)/2)),o.croppedY===null&&(o.croppedY=Math.round((o.fullHeight-e)/2)),Math.abs(o.fullWidth-o.fullHeight*2)>1&&(Sn("Invalid panoData, fullWidth should be twice fullHeight"),o.fullHeight=Math.round(o.fullWidth/2)),o.croppedX+o.croppedWidth>o.fullWidth&&(Sn("Invalid panoData, croppedX + croppedWidth > fullWidth"),o.croppedX=o.fullWidth-o.croppedWidth),o.croppedY+o.croppedHeight>o.fullHeight&&(Sn("Invalid panoData, croppedY + croppedHeight > fullHeight"),o.croppedY=o.fullHeight-o.croppedHeight),o.croppedX<0&&(Sn("Invalid panoData, croppedX < 0"),o.croppedX=0),o.croppedY<0&&(Sn("Invalid panoData, croppedY < 0"),o.croppedY=0),o}var Na=`${hs}_touchSupport`,Gn={loaded:!1,pixelRatio:1,isWebGLSupported:!1,maxTextureWidth:0,isTouchEnabled:null,__maxCanvasWidth:null,isIphone:!1,get maxCanvasWidth(){return this.__maxCanvasWidth===null&&(this.__maxCanvasWidth=VA(this.maxTextureWidth)),this.__maxCanvasWidth},load(){if(!this.loaded){const n=BA();this.pixelRatio=window.devicePixelRatio||1,this.isWebGLSupported=!!n,this.maxTextureWidth=n?n.getParameter(n.MAX_TEXTURE_SIZE):0,this.isTouchEnabled=HA(),this.isIphone=/iPhone/i.test(navigator.userAgent),this.loaded=!0}if(!Gn.isWebGLSupported)throw new ot("WebGL 2 is not supported.");if(Gn.maxTextureWidth===0)throw new ot("Unable to detect system capabilities")}};function BA(){try{return document.createElement("canvas").getContext("webgl2")}catch{return null}}function HA(){let n="ontouchstart"in window||navigator.maxTouchPoints>0;Na in localStorage&&(n=localStorage[Na]==="true");const e=new Promise(t=>{const s=()=>{window.removeEventListener("mousedown",o),window.removeEventListener("touchstart",l),clearTimeout(h)},o=()=>{s(),localStorage[Na]=!1,t(!1)},l=()=>{s(),localStorage[Na]=!0,t(!0)},u=()=>{s(),localStorage[Na]=n,t(n)};window.addEventListener("mousedown",o,!1),window.addEventListener("touchstart",l,!1);const h=setTimeout(u,1e4)});return{initial:n,promise:e}}function VA(n){let e=n,t=!1;const s=document.createElement("canvas"),o=s.getContext("2d");for(s.width=1,s.height=1;e>1024&&!t;){const l=document.createElement("canvas"),u=l.getContext("2d");l.width=e,l.height=e/2;try{u.fillStyle="white",u.fillRect(e-1,e/2-1,1,1),o.drawImage(l,e-1,e/2-1,1,1,0,0,1,1),o.getImageData(0,0,1,1).data[0]>0&&(t=!0)}catch{}l.width=0,l.height=0,t||(e/=2)}if(t)return e;throw new ot("Unable to detect system capabilities")}function kf(n,e=!1){const t=new Mn(n);return t.needsUpdate=!0,t.minFilter=e?rs:fn,t.generateMipmaps=e,t.anisotropy=e?2:1,t}function P_(n,e){if(e||n.width>Gn.maxTextureWidth){const t=Math.min(1,Gn.maxCanvasWidth/n.width),s=new OffscreenCanvas(Math.floor(n.width*t),Math.floor(n.height*t)),o=s.getContext("2d");return e&&(o.filter=`blur(${s.width/e.factor}px)`),o.drawImage(n,0,0,s.width,s.height),kf(s)}return kf(n)}var l0=new Hi;function zf(n,e){l0.setFromEuler(e).invert(),n.applyQuaternion(l0)}var lu=class{constructor(n){this.easing=jc.linear,this.callbacks=[],this.resolved=!1,this.cancelled=!1,this.options=n,n?(n.easing&&(this.easing=typeof n.easing=="function"?n.easing:jc[n.easing]||jc.linear),this.delayTimeout=setTimeout(()=>{this.delayTimeout=void 0,this.animationFrame=window.requestAnimationFrame(e=>this.__run(e))},n.delay||0)):this.resolved=!0}__run(n){if(this.cancelled)return;this.start||(this.start=n);const e=(n-this.start)/this.options.duration,t={};if(e<1){for(const[s,o]of Object.entries(this.options.properties))if(o){const l=o.start+(o.end-o.start)*this.easing(e);t[s]=l}this.options.onTick(t,e),this.animationFrame=window.requestAnimationFrame(s=>this.__run(s))}else{for(const[s,o]of Object.entries(this.options.properties))o&&(t[s]=o.end);this.options.onTick(t,1),this.__resolve(!0),this.animationFrame=void 0}}__resolve(n){n?this.resolved=!0:this.cancelled=!0,this.callbacks.forEach(e=>e(n)),this.callbacks.length=0}then(n){return this.resolved||this.cancelled?Promise.resolve(this.resolved).then(n):new Promise(e=>{this.callbacks.push(e)}).then(n)}cancel(){!this.cancelled&&!this.resolved&&(this.__resolve(!1),this.delayTimeout&&(window.clearTimeout(this.delayTimeout),this.delayTimeout=void 0),this.animationFrame&&(window.cancelAnimationFrame(this.animationFrame),this.animationFrame=void 0))}},ka=class{constructor(n,e){if(this.fn=n,this.mode=0,this.speed=0,this.speedMult=0,this.currentSpeed=0,this.target=0,this.__current=0,this.min=e.min,this.max=e.max,this.wrap=e.wrap,this.current=e.defaultValue,this.wrap&&this.min!==0)throw new ot("invalid config");this.fn&&this.fn(this.current)}get current(){return this.__current}set current(n){this.__current=n}setSpeed(n){this.speed=n}goto(n,e=1){this.mode=2,this.target=this.wrap?Ha(n,this.max):gt.clamp(n,this.min,this.max),this.speedMult=e}step(n,e=1){e===0?this.setValue(this.current+n):(this.mode!==2&&(this.target=this.current),this.goto(this.target+n,e))}roll(n=!1,e=1){this.mode=1,this.target=n?-1/0:1/0,this.speedMult=e}stop(){this.mode=0}setValue(n){return this.target=this.wrap?Ha(n,this.max):gt.clamp(n,this.min,this.max),this.mode=0,this.currentSpeed=0,this.target!==this.current?(this.current=this.target,this.fn&&this.fn(this.current),!0):!1}update(n){if(this.mode===2){this.wrap&&Math.abs(this.target-this.current)>this.max/2&&(this.current=this.current<this.target?this.current+this.max:this.current-this.max);const s=this.currentSpeed*this.currentSpeed/(this.speed*this.speedMult*4);Math.abs(this.target-this.current)<=s&&(this.mode=0)}let e=this.mode===0?0:this.speed*this.speedMult;this.target<this.current&&(e=-e),this.currentSpeed<e?this.currentSpeed=Math.min(e,this.currentSpeed+n/1e3*this.speed*this.speedMult*2):this.currentSpeed>e&&(this.currentSpeed=Math.max(e,this.currentSpeed-n/1e3*this.speed*this.speedMult*2));let t=null;return this.current>this.target&&this.currentSpeed?t=Math.max(this.target,this.current+this.currentSpeed*n/1e3):this.current<this.target&&this.currentSpeed&&(t=Math.min(this.target,this.current+this.currentSpeed*n/1e3)),t!==null&&(t=this.wrap?Ha(t,this.max):gt.clamp(t,this.min,this.max),t!==this.current)?(this.current=t,this.fn&&this.fn(this.current),!0):!1}},L_=class{constructor(n,e){this.fn=n,this.dynamics=e,this.fn&&this.fn(this.current)}get current(){return Object.entries(this.dynamics).reduce((n,[e,t])=>(n[e]=t.current,n),{})}setSpeed(n){for(const e of Object.values(this.dynamics))e.setSpeed(n)}goto(n,e=1){for(const[t,s]of Object.entries(n))this.dynamics[t].goto(s,e)}step(n,e=1){if(e===0)this.setValue(Object.keys(n).reduce((t,s)=>(t[s]=n[s]+this.dynamics[s].current,t),{}));else for(const[t,s]of Object.entries(n))this.dynamics[t].step(s,e)}roll(n,e=1){for(const[t,s]of Object.entries(n))this.dynamics[t].roll(s,e)}stop(){for(const n of Object.values(this.dynamics))n.stop()}setValue(n){let e=!1;for(const[t,s]of Object.entries(n))e=this.dynamics[t].setValue(s)||e;return e&&this.fn&&this.fn(this.current),e}update(n){let e=!1;for(const t of Object.values(this.dynamics))e=t.update(n)||e;return e&&this.fn&&this.fn(this.current),e}},Eu=class{constructor(n=200){this.delay=n,this.time=0,this.delay=n}get pending(){return this.time!==0}down(n){this.timeout&&(clearTimeout(this.timeout),this.timeout=void 0),this.time=new Date().getTime(),this.data=n}up(n){if(!this.time)return;Date.now()-this.time<this.delay?this.timeout=setTimeout(()=>{n(this.data),this.timeout=void 0,this.time=0,this.data=void 0},this.delay):(n(this.data),this.time=0,this.data=void 0)}},I_=(n=>(n.VERTICAL="VERTICAL",n.HORIZONTAL="HORIZONTAL",n))(I_||{}),D_=class{constructor(n,e,t){this.container=n,this.direction=e,this.listener=t,this.mousedown=!1,this.mouseover=!1,this.container.addEventListener("click",this),this.container.addEventListener("mousedown",this),this.container.addEventListener("mouseenter",this),this.container.addEventListener("mouseleave",this),this.container.addEventListener("touchstart",this),this.container.addEventListener("mousemove",this,!0),this.container.addEventListener("touchmove",this,!0),window.addEventListener("mouseup",this),window.addEventListener("touchend",this)}get isVertical(){return this.direction==="VERTICAL"}get isHorizontal(){return this.direction==="HORIZONTAL"}destroy(){window.removeEventListener("mouseup",this),window.removeEventListener("touchend",this)}handleEvent(n){switch(n.type){case"click":n.stopPropagation();break;case"mousedown":this.__onMouseDown(n);break;case"mouseenter":this.__onMouseEnter(n);break;case"mouseleave":this.__onMouseLeave(n);break;case"touchstart":this.__onTouchStart(n);break;case"mousemove":this.__onMouseMove(n);break;case"touchmove":this.__onTouchMove(n);break;case"mouseup":this.__onMouseUp(n);break;case"touchend":this.__onTouchEnd(n);break}}__onMouseDown(n){this.mousedown=!0,this.__update(n.clientX,n.clientY,!0)}__onMouseEnter(n){this.mouseover=!0,this.__update(n.clientX,n.clientY,!0)}__onTouchStart(n){this.mouseover=!0,this.mousedown=!0;const e=n.changedTouches[0];this.__update(e.clientX,e.clientY,!0)}__onMouseMove(n){(this.mousedown||this.mouseover)&&(n.stopPropagation(),this.__update(n.clientX,n.clientY,!0))}__onTouchMove(n){if(this.mousedown||this.mouseover){n.stopPropagation();const e=n.changedTouches[0];this.__update(e.clientX,e.clientY,!0)}}__onMouseUp(n){this.mousedown&&(this.mousedown=!1,this.__update(n.clientX,n.clientY,!1))}__onMouseLeave(n){this.mouseover&&(this.mouseover=!1,this.__update(n.clientX,n.clientY,!0))}__onTouchEnd(n){if(this.mousedown){this.mouseover=!1,this.mousedown=!1;const e=n.changedTouches[0];this.__update(e.clientX,e.clientY,!1)}}__update(n,e,t){const s=this.container.getBoundingClientRect();let o;this.isVertical?o=gt.clamp((s.bottom-e)/s.height,0,1):o=gt.clamp((n-s.left)/s.width,0,1),this.listener({value:o,click:!t,mousedown:this.mousedown,mouseover:this.mouseover,cursor:{clientX:n,clientY:e}})}},it={};up(it,{BeforeAnimateEvent:()=>xp,BeforeRenderEvent:()=>Va,BeforeRotateEvent:()=>H_,ClickEvent:()=>W_,ConfigChangedEvent:()=>ei,DoubleClickEvent:()=>Z_,FullscreenEvent:()=>Ga,HideNotificationEvent:()=>Wa,HideOverlayEvent:()=>nx,HidePanelEvent:()=>as,HideTooltipEvent:()=>ax,KeypressEvent:()=>ls,LoadProgressEvent:()=>dx,ObjectEnterEvent:()=>jx,ObjectEvent:()=>Su,ObjectHoverEvent:()=>ny,ObjectLeaveEvent:()=>Bf,PanoramaErrorEvent:()=>yx,PanoramaLoadEvent:()=>mx,PanoramaLoadedEvent:()=>Oo,PositionUpdatedEvent:()=>Xa,ReadyEvent:()=>$a,RenderEvent:()=>Ix,RollUpdatedEvent:()=>Ya,ShowNotificationEvent:()=>qa,ShowOverlayEvent:()=>Fx,ShowPanelEvent:()=>cs,ShowTooltipEvent:()=>Vx,SizeUpdatedEvent:()=>Za,StopAllEvent:()=>Ka,TransitionDoneEvent:()=>Mx,ViewerEvent:()=>Dt,ZoomUpdatedEvent:()=>Tr});var _p=class extends Event{constructor(n,e=!1){super(n,{cancelable:e})}},N_=class extends EventTarget{dispatchEvent(n){return super.dispatchEvent(n)}addEventListener(n,e,t){super.addEventListener(n,e,t)}removeEventListener(n,e,t){super.removeEventListener(n,e,t)}},Dt=class extends _p{},U_=class O_ extends Dt{constructor(e,t){super(O_.type,!0),this.position=e,this.zoomLevel=t}};U_.type="before-animate";var xp=U_,F_=class k_ extends Dt{constructor(e,t){super(k_.type),this.timestamp=e,this.elapsed=t}};F_.type="before-render";var Va=F_,z_=class B_ extends Dt{constructor(e){super(B_.type,!0),this.position=e}};z_.type="before-rotate";var H_=z_,V_=class G_ extends Dt{constructor(e){super(G_.type),this.data=e}};V_.type="click";var W_=V_,X_=class Y_ extends Dt{constructor(e){super(Y_.type),this.options=e}containsOptions(...e){return e.some(t=>this.options.includes(t))}};X_.type="config-changed";var ei=X_,$_=class q_ extends Dt{constructor(e){super(q_.type),this.data=e}};$_.type="dblclick";var Z_=$_,K_=class j_ extends Dt{constructor(e){super(j_.type),this.fullscreenEnabled=e}};K_.type="fullscreen";var Ga=K_,Q_=class J_ extends Dt{constructor(e){super(J_.type),this.notificationId=e}};Q_.type="hide-notification";var Wa=Q_,ex=class tx extends Dt{constructor(e){super(tx.type),this.overlayId=e}};ex.type="hide-overlay";var nx=ex,ix=class rx extends Dt{constructor(e){super(rx.type),this.panelId=e}};ix.type="hide-panel";var as=ix,sx=class ox extends Dt{constructor(e){super(ox.type),this.tooltipData=e}};sx.type="hide-tooltip";var ax=sx,lx=class cx extends Dt{constructor(e,t){super(cx.type,!0),this.key=e,this.originalEvent=t}matches(e){return dp(this.originalEvent,e)}};lx.type="key-press";var ls=lx,ux=class hx extends Dt{constructor(e){super(hx.type),this.progress=e}};ux.type="load-progress";var dx=ux,fx=class px extends Dt{constructor(e){super(px.type),this.panorama=e}};fx.type="panorama-load";var mx=fx,vx=class gx extends Dt{constructor(e){super(gx.type),this.data=e}};vx.type="panorama-loaded";var Oo=vx,_x=class xx extends Dt{constructor(e,t){super(xx.type),this.panorama=e,this.error=t}};_x.type="panorama-error";var yx=_x,Ex=class Sx extends Dt{constructor(e){super(Sx.type),this.completed=e}};Ex.type="transition-done";var Mx=Ex,wx=class Tx extends Dt{constructor(e){super(Tx.type),this.position=e}};wx.type="position-updated";var Xa=wx,bx=class Cx extends Dt{constructor(e){super(Cx.type),this.roll=e}};bx.type="roll-updated";var Ya=bx,Ax=class Rx extends Dt{constructor(){super(Rx.type)}};Ax.type="ready";var $a=Ax,Px=class Lx extends Dt{constructor(){super(Lx.type)}};Px.type="render";var Ix=Px,Dx=class Nx extends Dt{constructor(e){super(Nx.type),this.notificationId=e}};Dx.type="show-notification";var qa=Dx,Ux=class Ox extends Dt{constructor(e){super(Ox.type),this.overlayId=e}};Ux.type="show-overlay";var Fx=Ux,kx=class zx extends Dt{constructor(e){super(zx.type),this.panelId=e}};kx.type="show-panel";var cs=kx,Bx=class Hx extends Dt{constructor(e,t){super(Hx.type),this.tooltip=e,this.tooltipData=t}};Bx.type="show-tooltip";var Vx=Bx,Gx=class Wx extends Dt{constructor(e){super(Wx.type),this.size=e}};Gx.type="size-updated";var Za=Gx,Xx=class Yx extends Dt{constructor(){super(Yx.type)}};Xx.type="stop-all";var Ka=Xx,$x=class qx extends Dt{constructor(e){super(qx.type),this.zoomLevel=e}};$x.type="zoom-updated";var Tr=$x,Su=class extends Dt{constructor(n,e,t,s,o){super(n),this.originalEvent=e,this.object=t,this.viewerPoint=s,this.userDataKey=o}},Zx=class Kx extends Su{constructor(e,t,s,o){super(Kx.type,e,t,s,o)}};Zx.type="enter-object";var jx=Zx,Qx=class Jx extends Su{constructor(e,t,s,o){super(Jx.type,e,t,s,o)}};Qx.type="leave-object";var Bf=Qx,ey=class ty extends Su{constructor(e,t,s,o){super(ty.type,e,t,s,o)}};ey.type="hover-object";var ny=ey,yp=class{constructor(n){this.viewer=n}init(){}destroy(){}supportsTransition(n){return!1}supportsPreload(n){return!1}textureCoordsToSphericalCoords(n,e){throw new ot("Current adapter does not support texture coordinates.")}sphericalCoordsToTextureCoords(n,e){throw new ot("Current adapter does not support texture coordinates.")}};yp.supportsDownload=!1;function c0(n){if(n){for(const[,e]of[["_",n],...Object.entries(n)])if(e.prototype instanceof yp)return gp(e.id,e.VERSION,"5.15.1"),e}return null}var GA=`varying vec3 vLocalPos;
varying vec3 vLocalCam;
uniform sampler2D map;
uniform float opacity;
uniform vec2 uvOffset;
uniform vec2 uvScale;
uniform float radius;

const float PI = 3.1415926535897932384626433832795;

// Analytic edge antialiasing across one screen-space pixel at the
// cropped-region boundary on a single axis (replaces the MSAA the standard
// adapter gets by rendering triangles).
float edgeAlpha(float coord, float width) {
    float dist = min(coord, 1.0 - coord);
    return clamp(dist / width + 0.5, 0.0, 1.0);
}

// Screen-space derivative (fwidth) of a coordinate that wraps in [0, 1], such
// as longitude at the antimeridian. A naive fwidth() spikes to ~1.0 across the
// seam. Removing the integer jump keeps the result sub-pixel. Assumes the
// per-pixel change stays well under 0.5, so only the wrap rounds to a non-zero
// integer (safe unless a pixel spans ~180deg of longitude).
float fwidthWrapped(float coord) {
    float dx = dFdx(coord); dx -= floor(dx + 0.5);
    float dy = dFdy(coord); dy -= floor(dy + 0.5);
    return abs(dx) + abs(dy);
}

void main() {
    // Ray-cast the true sphere from the camera through the (interpolated, on
    // the polygon chord) position, and use the exit-point direction for
    // sampling. This makes the result independent of mesh tessellation even
    // when the camera is offset from the sphere center (e.g. fisheye config).
    // Inputs are already in the panorama's local frame (see vertex shader), so
    // the exit direction is too and needs no further rotation.
    vec3 rayDir = vLocalPos - vLocalCam;
    float a = dot(rayDir, rayDir);
    float b = dot(vLocalCam, rayDir);
    float c = dot(vLocalCam, vLocalCam) - radius * radius;
    float t = (-b + sqrt(max(b * b - a * c, 0.0))) / a;
    vec3 dir = (vLocalCam + t * rayDir) / radius;

    float u = atan(-dir.x, dir.z) / (2.0 * PI) + 0.5;
    float v = asin(clamp(dir.y, -1.0, 1.0)) / PI + 0.5;
    vec2 uv = (vec2(u, v) - uvOffset) / uvScale;

    float alpha = 1.0;
    // \`u\` wraps at the antimeridian, so derive its width safely.
    if (uvScale.x < 1.0) alpha = min(alpha, edgeAlpha(uv.x, fwidthWrapped(u) / uvScale.x));
    if (uvScale.y < 1.0) alpha = min(alpha, edgeAlpha(uv.y, fwidth(uv.y)));
    if (alpha <= 0.0) discard;

    gl_FragColor = texture2D(map, uv);
    gl_FragColor.a *= opacity * alpha;
}
`,WA=`// Ray-cast inputs in the panorama's local frame, so sphereCorrection and pose
// (both folded into modelMatrix) apply to the sampled direction without
// per-fragment work.
varying vec3 vLocalPos;
varying vec3 vLocalCam;

void main() {
    vLocalPos = position;

    // mat3(modelMatrix) is a pure rotation, so its inverse is its transpose:
    // \`cameraPosition * M == transpose(M) * cameraPosition\`.
    vLocalCam = cameraPosition * mat3(modelMatrix);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,XA=yu({shader:!1,resolution:64,useXmpData:!0},{resolution:n=>{if(!n||!gt.isPowerOfTwo(n))throw new ot("EquirectangularAdapter resolution must be power of two.");return n}}),Mu=class iy extends yp{static withConfig(e){return[iy,e]}constructor(e,t){super(e),this.config=XA(t),this.SPHERE_SEGMENTS=this.config.resolution,this.SPHERE_HORIZONTAL_SEGMENTS=this.SPHERE_SEGMENTS/2}supportsTransition(){return!0}supportsPreload(){return!0}textureCoordsToSphericalCoords(e,t){if(En(e.textureX)||En(e.textureY))throw new ot("Texture position is missing 'textureX' or 'textureY'");const s=(e.textureX+t.croppedX)/t.fullWidth*Math.PI*2,o=(e.textureY+t.croppedY)/t.fullHeight*Math.PI;return{yaw:s>=Math.PI?s-Math.PI:s+Math.PI,pitch:Math.PI/2-o}}sphericalCoordsToTextureCoords(e,t){const s=e.yaw/Math.PI/2*t.fullWidth,o=e.pitch/Math.PI*t.fullHeight;let l=Math.round(e.yaw<Math.PI?s+t.fullWidth/2:s-t.fullWidth/2)-t.croppedX,u=Math.round(t.fullHeight/2-o)-t.croppedY;return(l<0||l>t.croppedWidth||u<0||u>t.croppedHeight)&&(l=u=void 0),{textureX:l,textureY:u}}async loadTexture(e,t=!0,s,o=this.config.useXmpData){if(typeof e!="string"&&(typeof e!="object"||!e.path))return Promise.reject(new ot("Invalid panorama url, are you using the right adapter?"));let l;typeof e=="string"?l={path:e,data:s}:l={data:s,...e};const u=await this.viewer.textureLoader.loadFile(l.path,t?x=>this.viewer.textureLoader.dispatchProgress(x):null,l.path),h=o?await this.loadXMP(u):null,f=await this.viewer.textureLoader.blobToImage(u);typeof l.data=="function"&&(l.data=l.data(f,h));const p=R_(f.width,f.height,l.data,h),v=P_(f,l.blur?{factor:2048}:null);return{panorama:e,texture:v,panoData:p,cacheKey:l.path}}async loadXMP(e){const t=await this.loadBlobAsString(e),s=t.indexOf("<x:xmpmeta");if(s===-1)return null;const o=t.indexOf("</x:xmpmeta>",s);if(o===-1)return null;const l=t.substring(s,o);return l.includes("GPano:")?{fullWidth:li(l,"FullPanoWidthPixels"),fullHeight:li(l,"FullPanoHeightPixels"),croppedWidth:li(l,"CroppedAreaImageWidthPixels"),croppedHeight:li(l,"CroppedAreaImageHeightPixels"),croppedX:li(l,"CroppedAreaLeftPixels"),croppedY:li(l,"CroppedAreaTopPixels"),poseHeading:li(l,"PoseHeadingDegrees",!1),posePitch:li(l,"PosePitchDegrees",!1),poseRoll:li(l,"PoseRollDegrees",!1),initialHeading:li(l,"InitialViewHeadingDegrees",!1),initialPitch:li(l,"InitialViewPitchDegrees",!1),initialFov:li(l,"InitialHorizontalFOVDegrees",!1)}:null}loadBlobAsString(e){return new Promise((t,s)=>{const o=new FileReader;o.onload=()=>t(o.result),o.onerror=s,o.readAsText(e)})}createMesh(e){if(this.config.shader){const t=new Ho(wr,32,16).scale(-1,1,1),s={map:{value:null},opacity:{value:1},radius:{value:wr},uvOffset:{value:new Et(e.croppedX/e.fullWidth,(e.fullHeight-e.croppedY-e.croppedHeight)/e.fullHeight)},uvScale:{value:new Et(e.croppedWidth/e.fullWidth,e.croppedHeight/e.fullHeight)}},o=new Si({uniforms:s,vertexShader:WA,fragmentShader:GA,depthTest:!1,depthWrite:!1,transparent:!0});return new ti(t,o)}else{const t=e.croppedX/e.fullWidth*2*Math.PI,s=e.croppedWidth/e.fullWidth*2*Math.PI,o=e.croppedY/e.fullHeight*Math.PI,l=e.croppedHeight/e.fullHeight*Math.PI,u=new Ho(wr,Math.round(this.SPHERE_SEGMENTS/(2*Math.PI)*s),Math.round(this.SPHERE_HORIZONTAL_SEGMENTS/Math.PI*l),-Math.PI/2+t,s,o,l).scale(-1,1,1),h=new al({depthTest:!1,depthWrite:!1});return new ti(u,h)}}setTexture(e,t){this.config.shader?e.material.uniforms.map.value=t.texture:e.material.map=t.texture}setTextureOpacity(e,t){this.config.shader?e.material.uniforms.opacity.value=t:(e.material.opacity=t,e.material.transparent=t<1)}disposeTexture({texture:e}){e.dispose()}disposeMesh(e){e.geometry.dispose(),e.material.dispose()}};Mu.id="equirectangular";Mu.VERSION="5.15.1";Mu.supportsDownload=!0;var ry=Mu,sy=class oy extends ry{static withConfig(e){return[oy,e]}constructor(e,t){super(e,{resolution:(t==null?void 0:t.resolution)??64,useXmpData:!1}),Sn('"DualFisheyeAdapter" must be imported from "@photo-sphere-viewer/dual-fisheye-adapter" package')}async loadTexture(e,t){const s=await super.loadTexture(e,t,null,!1);return s.panoData=null,s}createMesh(){const e=new Ho(wr,this.SPHERE_SEGMENTS,this.SPHERE_HORIZONTAL_SEGMENTS).scale(-1,1,1).toNonIndexed(),t=e.getAttribute("uv"),s=e.getAttribute("normal");for(let l=0;l<t.count;l++)for(let u=0;u<3;u++){const h=l*3+u,f=s.getX(h),p=s.getY(h),v=s.getZ(h),x=.947;if(l<t.count/6){const g=f===0&&v===0?1:Math.acos(p)/Math.sqrt(f*f+v*v)*(2/Math.PI);t.setXY(h,f*(x/4)*g+1/4,v*(x/2)*g+1/2)}else{const g=f===0&&v===0?1:Math.acos(-p)/Math.sqrt(f*f+v*v)*(2/Math.PI);t.setXY(h,-f*(x/4)*g+3/4,v*(x/2)*g+1/2)}}e.rotateX(-Math.PI/2),e.rotateY(Math.PI);const o=new al({depthTest:!1,depthWrite:!1});return new ti(e,o)}};sy.id="dual-fisheye";sy.VERSION="5.15.1";var Vs=class ay{constructor(e,t){this.parent=e,this.children=[],this.state={visible:!0},this.viewer=e instanceof ay?e.viewer:e,this.container=document.createElement(t.tagName??"div"),this.container.className=t.className||"",this.parent.children.push(this),this.parent.container.appendChild(this.container)}destroy(){this.parent.container.removeChild(this.container);const e=this.parent.children.indexOf(this);e!==-1&&this.parent.children.splice(e,1),this.children.slice().forEach(t=>t.destroy()),this.children.length=0}toggle(e=!this.isVisible()){e?this.show():this.hide()}hide(e){this.container.style.display="none",this.state.visible=!1}show(e){this.container.style.display="",this.state.visible=!0}isVisible(){return this.state.visible}},YA=yu({id:null,tagName:null,className:null,title:null,hoverScale:!1,collapsable:!1,tabbable:!0,icon:null,iconActive:null}),Fn=class extends Vs{constructor(n,e){super(n,{tagName:e.tagName,className:`psv-button ${e.hoverScale?"psv-button--hover-scale":""} ${e.className||""}`}),this.state={visible:!0,enabled:!0,supported:!0,collapsed:!1,active:!1,width:0},this.config=YA(e),e.id||(this.config.id=this.constructor.id),e.icon&&this.__setIcon(e.icon),this.state.width=this.container.offsetWidth,this.config.title?this.container.title=this.viewer.config.lang[this.config.title]??this.config.title:this.id&&this.id in this.viewer.config.lang&&(this.container.title=this.viewer.config.lang[this.id]),e.tabbable&&(this.container.tabIndex=0),this.container.addEventListener("click",t=>{this.state.enabled&&this.onClick(),t.stopPropagation()}),this.container.addEventListener("keydown",t=>{t.key===yn.Enter&&this.state.enabled&&(this.onClick(),t.stopPropagation())})}get id(){return this.config.id}get title(){return this.container.title}get content(){return this.container.innerHTML}get width(){return this.state.width}get collapsable(){return this.config.collapsable}show(n=!0){this.isVisible()||(this.state.visible=!0,this.state.collapsed||(this.container.style.display=""),n&&this.viewer.navbar.autoSize())}hide(n=!0){this.isVisible()&&(this.state.visible=!1,this.container.style.display="none",n&&this.viewer.navbar.autoSize())}checkSupported(){pp(this.isSupported(),(n,e)=>{this.state&&(this.state.supported=n,e?n||this.hide():this.toggle(n))})}autoSize(){}isSupported(){return!0}toggleActive(n=!this.state.active){n!==this.state.active&&(this.state.active=n,gu(this.container,"psv-button--active",this.state.active),this.config.iconActive&&this.__setIcon(this.state.active?this.config.iconActive:this.config.icon))}disable(){this.container.classList.add("psv-button--disabled"),this.state.enabled=!1}enable(){this.container.classList.remove("psv-button--disabled"),this.state.enabled=!0}collapse(){this.state.collapsed=!0,this.container.style.display="none"}uncollapse(){this.state.collapsed=!1,this.state.visible&&(this.container.style.display="")}__setIcon(n){this.container.innerHTML=n,hp(this.container.querySelector("svg"),"psv-button-svg")}},$A=class extends Fn{constructor(n,e){var t,s;super(n,{id:e.id??`psvButton-${Math.random().toString(36).substring(2)}`,className:`psv-custom-button ${e.className||""}`,hoverScale:!1,collapsable:e.collapsable!==!1,tabbable:e.tabbable!==!1,title:e.title}),this.customOnClick=e.onClick,e.content&&(typeof e.content=="string"?this.container.innerHTML=e.content:(this.container.classList.add("psv-custom-button--no-padding"),e.content.style.height="100%",(s=(t=e.content).attachViewer)==null||s.call(t,this.viewer),this.container.appendChild(e.content))),this.state.width=this.container.offsetWidth,e.disabled&&this.disable(),e.visible===!1&&this.hide()}onClick(){var n;(n=this.customOnClick)==null||n.call(this,this.viewer)}},sl=class extends Fn{constructor(n){super(n,{className:"psv-description-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:zi.info}),this.mode=0,this.viewer.addEventListener(Wa.type,this),this.viewer.addEventListener(qa.type,this),this.viewer.addEventListener(as.type,this),this.viewer.addEventListener(cs.type,this),this.viewer.addEventListener(ei.type,this)}destroy(){this.viewer.removeEventListener(Wa.type,this),this.viewer.removeEventListener(qa.type,this),this.viewer.removeEventListener(as.type,this),this.viewer.removeEventListener(cs.type,this),this.viewer.removeEventListener(ei.type,this),super.destroy()}handleEvent(n){if(n instanceof ei){n.containsOptions("description")&&this.autoSize(!0);return}if(!this.mode)return;let e=!1;n instanceof Wa?e=this.mode===1:n instanceof qa?e=this.mode===1&&n.notificationId!==An.DESCRIPTION:n instanceof as?e=this.mode===2:n instanceof cs&&(e=this.mode===2&&n.panelId!==An.DESCRIPTION),e&&(this.toggleActive(!1),this.mode=0)}onClick(){this.mode?this.__close():this.__open()}hide(n){super.hide(n),this.mode&&this.__close()}autoSize(n=!1){if(n){const e=this.viewer.navbar.getButton("caption",!1),t=e&&!e.isVisible(),s=!!this.viewer.config.description;t||s?this.show(!1):this.hide(!1)}}__close(){switch(this.mode){case 1:this.viewer.notification.hide(An.DESCRIPTION);break;case 2:this.viewer.panel.hide(An.DESCRIPTION);break}}__open(){this.toggleActive(!0),this.viewer.config.description?(this.mode=2,this.viewer.panel.show({id:An.DESCRIPTION,content:`${this.viewer.config.caption?`<p>${this.viewer.config.caption}</p>`:""}${this.viewer.config.description}`})):(this.mode=1,this.viewer.notification.show({id:An.DESCRIPTION,content:this.viewer.config.caption}))}};sl.id="description";var ly=class extends Fn{constructor(n){super(n,{tagName:"a",className:"psv-download-button",hoverScale:!0,collapsable:!0,tabbable:!0,icon:zi.download}),this.viewer.addEventListener(ei.type,this),this.viewer.addEventListener(Oo.type,this)}destroy(){this.viewer.removeEventListener(ei.type,this),this.viewer.removeEventListener(Oo.type,this),super.destroy()}handleEvent(n){n instanceof ei?(n.containsOptions("downloadUrl")&&this.checkSupported(),n.containsOptions("downloadUrl","downloadName")&&this.__update()):n instanceof Oo&&this.__update()}onClick(){}checkSupported(){this.viewer.adapter.constructor.supportsDownload||this.viewer.config.downloadUrl?this.show():this.hide()}__update(){const n=this.container;n.href=this.viewer.config.downloadUrl||this.viewer.config.panorama,n.target="_blank",n.href.startsWith("data:")&&!this.viewer.config.downloadName?n.download="panorama."+n.href.substring(0,n.href.indexOf(";")).split("/").pop():n.download=this.viewer.config.downloadName||n.href.split("/").pop()}};ly.id="download";var cy=class extends Fn{constructor(n){super(n,{className:"psv-fullscreen-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:zi.fullscreenIn,iconActive:zi.fullscreenOut}),this.viewer.addEventListener(Ga.type,this)}destroy(){this.viewer.removeEventListener(Ga.type,this),super.destroy()}handleEvent(n){n instanceof Ga&&this.toggleActive(n.fullscreenEnabled)}onClick(){this.viewer.toggleFullscreen()}};cy.id="fullscreen";var qA="psvButton",ZA=(n,e)=>`
<div class="psv-panel-menu psv-panel-menu--stripped">
  <h1 class="psv-panel-menu-title">${zi.menu} ${e}</h1>
  <ul class="psv-panel-menu-list">
    ${n.map(t=>`
    <li data-psv-button="${t.id}" class="psv-panel-menu-item" tabindex="0">
      <span class="psv-panel-menu-item-icon">${t.content}</span>
      <span class="psv-panel-menu-item-label">${t.title}</span>
    </li>
    `).join("")}
  </ul>
</div>
`,Qc=class extends Fn{constructor(n){super(n,{className:"psv-menu-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:zi.menu}),this.viewer.addEventListener(cs.type,this),this.viewer.addEventListener(as.type,this),super.hide()}destroy(){this.viewer.removeEventListener(cs.type,this),this.viewer.removeEventListener(as.type,this),super.destroy()}handleEvent(n){n instanceof cs?this.toggleActive(n.panelId===An.MENU):n instanceof as&&this.toggleActive(!1)}onClick(){this.state.active?this.__hideMenu():this.__showMenu()}hide(n){super.hide(n),this.__hideMenu()}show(n){super.show(n),this.state.active&&this.__showMenu()}__showMenu(){this.viewer.panel.show({id:An.MENU,content:ZA(this.viewer.navbar.collapsed,this.viewer.config.lang.menu),noMargin:!0,clickHandler:n=>{const e=n?f_(n,".psv-panel-menu-item"):void 0,t=e?e.dataset[qA]:void 0;t&&(this.viewer.navbar.getButton(t).onClick(),this.__hideMenu())}})}__hideMenu(){this.viewer.panel.hide(An.MENU)}};Qc.id="menu";function KA(n){let e;switch(n){case 0:e=90;break;case 1:e=-90;break;case 3:e=180;break;default:e=0;break}return zi.arrow.replace("rotate(0",`rotate(${e}`)}var hl=class extends Fn{constructor(n,e){super(n,{className:"psv-move-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:KA(e)}),this.direction=e,this.handler=new Eu,this.container.addEventListener("mousedown",this),this.container.addEventListener("keydown",this),this.container.addEventListener("keyup",this),this.viewer.container.addEventListener("mouseup",this),this.viewer.container.addEventListener("touchend",this)}destroy(){this.__onMouseUp(),this.viewer.container.removeEventListener("mouseup",this),this.viewer.container.removeEventListener("touchend",this),super.destroy()}handleEvent(n){switch(n.type){case"mousedown":this.__onMouseDown();break;case"mouseup":this.__onMouseUp();break;case"touchend":this.__onMouseUp();break;case"keydown":n.key===yn.Enter&&this.__onMouseDown();break;case"keyup":n.key===yn.Enter&&this.__onMouseUp();break}}onClick(){}isSupported(){return xu(Gn.isTouchEnabled)}__onMouseDown(){if(!this.state.enabled)return;const n={};switch(this.direction){case 0:n.pitch=!1;break;case 1:n.pitch=!0;break;case 3:n.yaw=!1;break;default:n.yaw=!0;break}this.viewer.stopAll(),this.viewer.dynamics.position.roll(n),this.handler.down()}__onMouseUp(){this.state.enabled&&this.handler.up(()=>{this.viewer.dynamics.position.stop(),this.viewer.resetIdleTimer()})}};hl.groupId="move";var uy=class extends hl{constructor(n){super(n,1)}};uy.id="moveDown";var hy=class extends hl{constructor(n){super(n,2)}};hy.id="moveLeft";var dy=class extends hl{constructor(n){super(n,3)}};dy.id="moveRight";var fy=class extends hl{constructor(n){super(n,0)}};fy.id="moveUp";var Ep=class extends Fn{constructor(n,e,t){super(n,{className:"psv-zoom-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:e}),this.direction=t,this.handler=new Eu,this.container.addEventListener("mousedown",this),this.container.addEventListener("keydown",this),this.container.addEventListener("keyup",this),this.viewer.container.addEventListener("mouseup",this),this.viewer.container.addEventListener("touchend",this)}destroy(){this.__onMouseUp(),this.viewer.container.removeEventListener("mouseup",this),this.viewer.container.removeEventListener("touchend",this),super.destroy()}handleEvent(n){switch(n.type){case"mousedown":this.__onMouseDown();break;case"mouseup":this.__onMouseUp();break;case"touchend":this.__onMouseUp();break;case"keydown":n.key===yn.Enter&&this.__onMouseDown();break;case"keyup":n.key===yn.Enter&&this.__onMouseUp();break}}onClick(){}isSupported(){return xu(Gn.isTouchEnabled)}__onMouseDown(){this.state.enabled&&(this.viewer.dynamics.zoom.roll(this.direction===1),this.handler.down())}__onMouseUp(){this.state.enabled&&this.handler.up(()=>this.viewer.dynamics.zoom.stop())}};Ep.groupId="zoom";var py=class extends Ep{constructor(n){super(n,zi.zoomIn,0)}};py.id="zoomIn";var my=class extends Ep{constructor(n){super(n,zi.zoomOut,1)}};my.id="zoomOut";var Sp=class extends Fn{constructor(n){super(n,{className:"psv-zoom-range",hoverScale:!1,collapsable:!1,tabbable:!1}),this.zoomRange=document.createElement("div"),this.zoomRange.className="psv-zoom-range-line",this.container.appendChild(this.zoomRange),this.zoomValue=document.createElement("div"),this.zoomValue.className="psv-zoom-range-handle",this.zoomRange.appendChild(this.zoomValue),this.slider=new D_(this.container,"HORIZONTAL",e=>this.__onSliderUpdate(e)),this.mediaMinWidth=parseInt(er(this.container,"max-width"),10),this.viewer.addEventListener(Tr.type,this),this.viewer.state.ready?this.__moveZoomValue(this.viewer.getZoomLevel()):this.viewer.addEventListener($a.type,this)}destroy(){this.slider.destroy(),this.viewer.removeEventListener(Tr.type,this),this.viewer.removeEventListener($a.type,this),super.destroy()}handleEvent(n){n instanceof Tr?this.__moveZoomValue(n.zoomLevel):n instanceof $a&&this.__moveZoomValue(this.viewer.getZoomLevel())}onClick(){}isSupported(){return xu(Gn.isTouchEnabled)}autoSize(){this.state.supported&&(this.viewer.state.size.width<=this.mediaMinWidth&&this.state.visible?this.hide(!1):this.viewer.state.size.width>this.mediaMinWidth&&!this.state.visible&&this.show(!1))}__moveZoomValue(n){this.zoomValue.style.left=n/100*this.zoomRange.offsetWidth-this.zoomValue.offsetWidth/2+"px"}__onSliderUpdate(n){n.mousedown&&this.viewer.zoom(n.value*100)}};Sp.id="zoomRange";Sp.groupId="zoom";var vy=class extends N_{constructor(n){super(),this.viewer=n}init(){}destroy(){}},Mp=class extends vy{constructor(n,e){super(n),this.config=this.constructor.configParser(e)}setOption(n,e){this.setOptions({[n]:e})}setOptions(n){const e={...this.config,...n},t=this.constructor,s=t.configParser,o=t.readonlyOptions,l=t.id;for(let[u,h]of Object.entries(n)){if(!(u in s.defaults)){Sn(`${l}: Unknown option "${u}"`);continue}if(o.includes(u)){Sn(`${l}: Option "${u}" cannot be updated`);continue}u in s.parsers&&(h=s.parsers[u](h,{rawConfig:e,defValue:s.defaults[u]})),this.config[u]=h}}};Mp.readonlyOptions=[];function Hf(n){if(n){for(const[,e]of[["_",n],...Object.entries(n)])if(e.prototype instanceof vy)return gp(e.id,e.VERSION,"5.15.1"),e}return null}var Bi={panorama:null,container:null,adapter:[ry,null],plugins:[],caption:null,description:null,downloadUrl:null,downloadName:null,loadingImg:null,loadingTxt:"",size:null,fisheye:0,minFov:30,maxFov:90,defaultZoomLvl:50,defaultYaw:0,defaultPitch:0,sphereCorrection:null,moveSpeed:1,zoomSpeed:1,moveInertia:.8,mousewheel:!0,mousemove:!0,mousewheelCtrlKey:!1,touchmoveTwoFingers:!1,panoData:null,requestHeaders:null,canvasBackground:"#000",defaultTransition:{speed:1500,rotation:!0,effect:"fade"},rendererParameters:{alpha:!0,antialias:!0},withCredentials:()=>!1,navbar:["zoom","move","download","description","caption","fullscreen"],lang:{zoom:"Zoom",zoomOut:"Zoom out",zoomIn:"Zoom in",moveUp:"Move up",moveDown:"Move down",moveLeft:"Move left",moveRight:"Move right",description:"Description",download:"Download",fullscreen:"Fullscreen",loading:"Loading...",menu:"Menu",close:"Close",twoFingers:"Use two fingers to navigate",ctrlZoom:"Use ctrl + scroll to zoom the image",loadError:"The panorama cannot be loaded",webglError:"Your browser does not seem to support WebGL"},keyboard:"fullscreen",keyboardActions:{[yn.ArrowUp]:"ROTATE_UP",[yn.ArrowDown]:"ROTATE_DOWN",[yn.ArrowRight]:"ROTATE_RIGHT",[yn.ArrowLeft]:"ROTATE_LEFT",[yn.PageUp]:"ZOOM_IN",[yn.PageDown]:"ZOOM_OUT",[yn.Plus]:"ZOOM_IN",[yn.Minus]:"ZOOM_OUT"}},u0={panorama:"Use setPanorama method to change the panorama",panoData:"Use setPanorama method to change the panorama",container:"Cannot change viewer container",adapter:"Cannot change adapter",plugins:"Cannot change plugins"},Vf={container:n=>{if(!n)throw new ot("No value given for container.");return n},adapter:(n,{defValue:e})=>{if(n?Array.isArray(n)?n=[c0(n[0]),n[1]]:n=[c0(n),null]:n=e,!n[0])throw new ot("An undefined value was given for adapter.");if(!n[0].id)throw new ot("Adapter has no id.");return n},defaultYaw:n=>is(n),defaultPitch:n=>is(n,!0),defaultZoomLvl:n=>gt.clamp(n,0,100),minFov:(n,{rawConfig:e})=>(e.maxFov<n&&(Sn("maxFov cannot be lower than minFov"),n=e.maxFov),gt.clamp(n,1,179)),maxFov:(n,{rawConfig:e})=>(n<e.minFov&&(n=e.minFov),gt.clamp(n,1,179)),moveInertia:(n,{defValue:e})=>n===!0?e:n===!1?0:n,lang:n=>({...Bi.lang,...n}),fisheye:n=>n===!0?1:n===!1?0:gt.clamp(n,0,2),requestHeaders:n=>n&&typeof n=="object"?()=>n:typeof n=="function"?n:null,withCredentials:n=>typeof n=="boolean"?()=>n:typeof n=="function"?n:()=>!1,defaultTransition:(n,{defValue:e})=>n===null||n.speed===0?null:{...e,...n},rendererParameters:(n,{defValue:e})=>({...n,...e}),plugins:n=>n.map((e,t)=>{if(Array.isArray(e)?e=[Hf(e[0]),e[1]]:e=[Hf(e),null],!e[0])throw new ot(`An undefined value was given for plugin ${t}.`);if(!e[0].id)throw new ot(`Plugin ${t} has no id.`);return e}),navbar:n=>n===!1?null:n===!0?_u(Bi.navbar):typeof n=="string"?n.split(/[ ,]/):n},jA=yu(Bi,Vf),Io=class extends Fn{constructor(n){super(n,{className:"psv-caption",hoverScale:!1,collapsable:!1,tabbable:!0}),this.contentWidth=0,this.state.width=0,this.contentElt=document.createElement("div"),this.contentElt.className="psv-caption-content",this.container.appendChild(this.contentElt),this.setCaption(this.viewer.config.caption)}hide(){this.contentElt.style.display="none",this.state.visible=!1}show(){this.contentElt.style.display="",this.state.visible=!0}onClick(){}setCaption(n){this.show(),this.contentElt.innerHTML=n??"",this.contentElt.innerHTML?this.contentWidth=this.contentElt.offsetWidth:this.contentWidth=0,this.autoSize()}autoSize(){this.toggle(this.container.offsetWidth>=this.contentWidth),this.__refreshButton()}__refreshButton(){var n;(n=this.viewer.navbar.getButton(sl.id,!1))==null||n.autoSize(!0)}};Io.id="caption";var Gf={},cu={};function wu(n,e){if(!n.id)throw new ot("Button id is required");if(Gf[n.id]=n,n.groupId&&(cu[n.groupId]=cu[n.groupId]||[]).push(n),e){const t=Bi.navbar;switch(e){case"start":t.unshift(n.id);break;case"end":t.push(n.id);break;default:{const[s,o]=e.split(":"),l=t.indexOf(s);if(!s||!o||l===-1)throw new ot(`Invalid defaultPosition ${e}`);t.splice(l+(o==="right"?1:0),0,n.id)}}}}[my,Sp,py,sl,Io,ly,cy,hy,dy,fy,uy].forEach(n=>wu(n));var QA=class extends Vs{constructor(n){super(n,{className:`psv-navbar ${ul}`}),this.collapsed=[],this.state.visible=!1}show(){this.viewer.container.classList.add("psv--has-navbar"),this.container.classList.add("psv-navbar--open"),this.state.visible=!0}hide(){this.viewer.container.classList.remove("psv--has-navbar"),this.container.classList.remove("psv-navbar--open"),this.state.visible=!1}setButtons(n){this.children.slice().forEach(e=>e.destroy()),this.children.length=0,n.indexOf(Io.id)!==-1&&n.indexOf(sl.id)===-1&&n.splice(n.indexOf(Io.id),0,sl.id),n.forEach(e=>{typeof e=="object"?new $A(this,e):Gf[e]?new Gf[e](this):cu[e]?cu[e].forEach(t=>{new t(this)}):Sn(`Unknown button ${e}`)}),new Qc(this),this.children.forEach(e=>{e instanceof Fn&&e.checkSupported()}),this.autoSize()}setCaption(n){this.children.some(e=>e instanceof Io?(e.setCaption(n),!0):!1)}getButton(n,e=!0){const t=this.children.find(s=>s instanceof Fn&&s.id===n);return!t&&e&&Sn(`button "${n}" not found in the navbar`),t}focusButton(n){var e,t;this.isVisible()&&((t=((e=this.getButton(n,!1))==null?void 0:e.container)||this.container.firstElementChild)==null||t.focus())}autoSize(){var s;this.children.forEach(o=>{o instanceof Fn&&o.autoSize()});const n=this.container.offsetWidth;let e=0;const t=[];this.children.forEach(o=>{o.isVisible()&&o instanceof Fn&&(e+=o.width,o.collapsable&&t.push(o))}),e!==0&&(n<e&&t.length>0?(t.forEach(o=>o.collapse()),this.collapsed=t,this.getButton(Qc.id).show(!1)):n>=e&&this.collapsed.length>0&&(this.collapsed.forEach(o=>o.uncollapse()),this.collapsed=[],this.getButton(Qc.id).hide(!1)),(s=this.getButton(Io.id,!1))==null||s.autoSize())}};os.enabled=!1;var Po={enabled:!0,maxItems:10,ttl:600,items:{},purgeInterval:null,init(){os.enabled&&(Sn("ThreeJS cache should be disabled"),os.enabled=!1),!this.purgeInterval&&this.enabled&&(this.purgeInterval=setInterval(()=>this.purge(),60*1e3))},add(n,e,t){this.enabled&&e&&(this.items[e]=this.items[e]??{files:{},lastAccess:null},this.items[e].files[n]=t,this.items[e].lastAccess=Date.now())},get(n,e){if(this.enabled&&e&&this.items[e])return this.items[e].lastAccess=Date.now(),this.items[e].files[n]},remove(n,e){this.enabled&&e&&this.items[e]&&(delete this.items[e].files[n],Object.keys(this.items[e].files).length===0&&delete this.items[e])},purge(){Object.entries(this.items).sort(([,n],[,e])=>e.lastAccess-n.lastAccess).forEach(([n,{lastAccess:e}],t)=>{t>0&&(Date.now()-e>=this.ttl*1e3||t>=this.maxItems)&&delete this.items[n]})}},JA=class extends Vs{constructor(n){super(n,{className:"psv-loader-container"}),this.loader=document.createElement("div"),this.loader.className="psv-loader",this.container.appendChild(this.loader),this.size=this.loader.offsetWidth,this.canvas=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.canvas.setAttribute("class","psv-loader-canvas"),this.canvas.setAttribute("viewBox",`0 0 ${this.size} ${this.size}`),this.loader.appendChild(this.canvas),this.textColor=er(this.loader,"color"),this.color=er(this.canvas,"color"),this.border=parseInt(er(this.loader,"--psv-loader-border"),10),this.thickness=parseInt(er(this.loader,"--psv-loader-tickness"),10);const e=this.size/2;this.canvas.innerHTML=`
            <circle cx="${e}" cy="${e}" r="${e}" fill="${this.color}"/>
            <path d="" fill="none" stroke="${this.textColor}" stroke-width="${this.thickness}" stroke-linecap="round"/>
        `,this.viewer.addEventListener(ei.type,this),this.__updateContent(),this.hide()}destroy(){this.viewer.removeEventListener(ei.type,this),super.destroy()}handleEvent(n){n instanceof ei&&n.containsOptions("loadingImg","loadingTxt","lang")&&this.__updateContent()}setProgress(n){this.container.classList.remove("psv-loader--undefined");const e=gt.clamp(n,0,99.999)/100*Math.PI*2,t=this.size/2,s=t,o=this.thickness/2+this.border,l=(this.size-this.thickness)/2-this.border,u=Math.sin(e)*l+t,h=-Math.cos(e)*l+t,f=n>50?"1":"0";this.canvas.querySelector("path").setAttributeNS(null,"d",`M ${s} ${o} A ${l} ${l} 0 ${f} 1 ${u} ${h}`)}showUndefined(){this.show(),this.setProgress(25),this.container.classList.add("psv-loader--undefined")}__updateContent(){const n=this.loader.querySelector(".psv-loader-image, .psv-loader-text");n&&this.loader.removeChild(n);let e;if(this.viewer.config.loadingImg?(e=document.createElement("img"),e.className="psv-loader-image",e.src=this.viewer.config.loadingImg):this.viewer.config.loadingTxt!==null&&(e=document.createElement("div"),e.className="psv-loader-text",e.innerHTML=this.viewer.config.loadingTxt||this.viewer.config.lang.loading),e){const t=Math.round(Math.sqrt(2*Math.pow(this.size/2-this.thickness/2-this.border,2)));e.style.maxWidth=t+"px",e.style.maxHeight=t+"px",this.loader.appendChild(e)}}},eR=class extends Vs{constructor(n){super(n,{className:"psv-notification"}),this.state={visible:!1,contentId:null,timeout:null},this.content=document.createElement("div"),this.content.className="psv-notification-content",this.container.appendChild(this.content),this.content.addEventListener("click",()=>this.hide())}isVisible(n){return this.state.visible&&(!n||!this.state.contentId||this.state.contentId===n)}toggle(){throw new ot("Notification cannot be toggled")}show(n){this.state.timeout&&(clearTimeout(this.state.timeout),this.state.timeout=null),typeof n=="string"&&(n={content:n}),this.state.contentId=n.id||null,this.content.innerHTML=n.content,this.container.classList.add("psv-notification--visible"),this.state.visible=!0,this.viewer.dispatchEvent(new qa(this.state.contentId)),n.timeout&&(this.state.timeout=setTimeout(()=>this.hide(this.state.contentId),n.timeout))}hide(n){if(this.isVisible(n)){const e=this.state.contentId;this.container.classList.remove("psv-notification--visible"),this.state.visible=!1,this.state.contentId=null,this.viewer.dispatchEvent(new Wa(e))}}},tR=class extends Vs{constructor(n){super(n,{className:`psv-overlay ${ul}`}),this.state={visible:!1,contentId:null,dismissible:!0},this.image=document.createElement("div"),this.image.className="psv-overlay-image",this.container.appendChild(this.image),this.title=document.createElement("div"),this.title.className="psv-overlay-title",this.container.appendChild(this.title),this.text=document.createElement("div"),this.text.className="psv-overlay-text",this.container.appendChild(this.text),this.container.addEventListener("click",this),this.viewer.addEventListener(ls.type,this),super.hide()}destroy(){this.viewer.removeEventListener(ls.type,this),super.destroy()}handleEvent(n){n.type==="click"?this.isVisible()&&this.state.dismissible&&(this.hide(),n.stopPropagation()):n instanceof ls&&this.isVisible()&&this.state.dismissible&&n.matches(yn.Escape)&&(this.hide(),n.preventDefault())}isVisible(n){return this.state.visible&&(!n||!this.state.contentId||this.state.contentId===n)}toggle(){throw new ot("Overlay cannot be toggled")}show(n){typeof n=="string"&&(n={title:n}),this.state.contentId=n.id||null,this.state.dismissible=n.dismissible!==!1,this.image.innerHTML=n.image||"",this.title.innerHTML=n.title||"",this.text.innerHTML=n.text||"",super.show(),this.viewer.dispatchEvent(new Fx(this.state.contentId))}hide(n){if(this.isVisible(n)){const e=this.state.contentId;super.hide(),this.state.contentId=null,this.viewer.dispatchEvent(new nx(e))}}},nR=200,Bd="psv-panel-content--no-interaction",iR=class extends Vs{constructor(n){super(n,{className:`psv-panel ${ul}`}),this.state={visible:!1,contentId:null,mouseX:0,mouseY:0,mousedown:!1,clickHandler:null,keyHandler:null,width:{}};const e=document.createElement("div");e.className="psv-panel-resizer",this.container.appendChild(e);const t=document.createElement("div");t.className="psv-panel-close-button",t.innerHTML=zi.close,t.title=n.config.lang.close,this.container.appendChild(t),this.content=document.createElement("div"),this.content.className="psv-panel-content",this.container.appendChild(this.content),t.addEventListener("click",()=>this.hide()),e.addEventListener("mousedown",this),e.addEventListener("touchstart",this),this.viewer.container.addEventListener("mouseup",this),this.viewer.container.addEventListener("touchend",this),this.viewer.container.addEventListener("mousemove",this),this.viewer.container.addEventListener("touchmove",this),this.viewer.addEventListener(ls.type,this)}destroy(){this.viewer.removeEventListener(ls.type,this),this.viewer.container.removeEventListener("mousemove",this),this.viewer.container.removeEventListener("touchmove",this),this.viewer.container.removeEventListener("mouseup",this),this.viewer.container.removeEventListener("touchend",this),super.destroy()}handleEvent(n){switch(n.type){case"mousedown":this.__onMouseDown(n);break;case"touchstart":this.__onTouchStart(n);break;case"mousemove":this.__onMouseMove(n);break;case"touchmove":this.__onTouchMove(n);break;case"mouseup":this.__onMouseUp(n);break;case"touchend":this.__onTouchEnd(n);break;case ls.type:this.__onKeyPress(n);break}}isVisible(n){return this.state.visible&&(!n||!this.state.contentId||this.state.contentId===n)}toggle(){throw new ot("Panel cannot be toggled")}show(n){typeof n=="string"&&(n={content:n});const e=this.isVisible(n.id);this.state.contentId=n.id||null,this.state.visible=!0,this.state.clickHandler&&(this.content.removeEventListener("click",this.state.clickHandler),this.content.removeEventListener("keydown",this.state.keyHandler),this.state.clickHandler=null,this.state.keyHandler=null),n.id&&this.state.width[n.id]?this.container.style.width=this.state.width[n.id]:n.width?this.container.style.width=n.width:this.container.style.width=null,this.content.innerHTML=n.content,this.content.scrollTop=0,this.container.classList.add("psv-panel--open"),gu(this.content,"psv-panel-content--no-margin",n.noMargin===!0),n.clickHandler&&(this.state.clickHandler=t=>{n.clickHandler(ru(t))},this.state.keyHandler=t=>{t.key===yn.Enter&&n.clickHandler(ru(t))},this.content.addEventListener("click",this.state.clickHandler),this.content.addEventListener("keydown",this.state.keyHandler),e||setTimeout(()=>{var t;(t=this.content.querySelector("a,button,[tabindex]"))==null||t.focus()},300)),this.viewer.dispatchEvent(new cs(this.state.contentId))}hide(n){if(this.isVisible(n)){const e=this.state.contentId;this.state.visible=!1,this.state.contentId=null,this.content.innerHTML=null,this.container.classList.remove("psv-panel--open"),this.state.clickHandler&&(this.content.removeEventListener("click",this.state.clickHandler),this.content.removeEventListener("keydown",this.state.keyHandler),this.state.clickHandler=null,this.state.keyHandler=null),this.viewer.dispatchEvent(new as(e))}}__onMouseDown(n){n.stopPropagation(),this.__startResize(n.clientX,n.clientY)}__onTouchStart(n){if(n.stopPropagation(),n.touches.length===1){const e=n.touches[0];this.__startResize(e.clientX,e.clientY)}}__onMouseUp(n){this.state.mousedown&&(n.stopPropagation(),this.state.mousedown=!1,this.content.classList.remove(Bd))}__onTouchEnd(n){this.state.mousedown&&(n.stopPropagation(),n.touches.length===0&&(this.state.mousedown=!1,this.content.classList.remove(Bd)))}__onMouseMove(n){this.state.mousedown&&(n.stopPropagation(),this.__resize(n.clientX,n.clientY))}__onTouchMove(n){if(this.state.mousedown){const e=n.touches[0];this.__resize(e.clientX,e.clientY)}}__onKeyPress(n){this.isVisible()&&n.matches(yn.Escape)&&(this.hide(),n.preventDefault())}__startResize(n,e){this.state.mouseX=n,this.state.mouseY=e,this.state.mousedown=!0,this.content.classList.add(Bd)}__resize(n,e){const t=n,s=e,o=Math.max(nR,this.container.offsetWidth-(t-this.state.mouseX))+"px";this.state.contentId&&(this.state.width[this.state.contentId]=o),this.container.style.width=o,this.state.mouseX=t,this.state.mouseY=s}},rR=class extends Vs{constructor(n,e){super(n,{className:"psv-tooltip"}),this.state={visible:!0,arrow:0,border:0,state:0,width:0,height:0,pos:"",config:null,data:null,hideTimeout:null},this.content=document.createElement("div"),this.content.className="psv-tooltip-content",this.container.appendChild(this.content),this.arrow=document.createElement("div"),this.arrow.className="psv-tooltip-arrow",this.container.appendChild(this.arrow),this.container.addEventListener("transitionend",this),this.container.addEventListener("touchdown",t=>t.stopPropagation()),this.container.addEventListener("mousedown",t=>t.stopPropagation()),this.container.style.top="-1000px",this.container.style.left="-1000px",this.show(e)}handleEvent(n){n.type==="transitionend"&&this.__onTransitionEnd(n)}destroy(){clearTimeout(this.state.hideTimeout),delete this.state.data,super.destroy()}toggle(){throw new ot("Tooltip cannot be toggled")}show(n){if(this.state.state!==0)throw new ot("Initialized tooltip cannot be re-initialized");n.className&&hp(this.container,n.className),n.style&&Object.assign(this.container.style,n.style),this.state.state=3,this.update(n.content,n),this.state.data=n.data,this.state.state=1,this.viewer.dispatchEvent(new Vx(this,this.state.data)),this.__waitImages()}update(n,e){this.content.innerHTML=n;const t=this.container.getBoundingClientRect();this.state.width=t.right-t.left,this.state.height=t.bottom-t.top,this.state.arrow=parseInt(er(this.arrow,"border-top-width"),10),this.state.border=parseInt(er(this.container,"border-top-left-radius"),10),this.move(e??this.state.config),this.__waitImages()}move(n){var h;if(this.state.state!==1&&this.state.state!==3)throw new ot("Uninitialized tooltip cannot be moved");n.box=n.box??((h=this.state.config)==null?void 0:h.box)??{width:0,height:0},this.state.config=n;const e=this.container,t=this.arrow,s={posClass:T_(n.position,{allowCenter:!1,cssOrder:!1})||["top","center"],width:this.state.width,height:this.state.height,top:0,left:0,arrowTop:0,arrowLeft:0};this.__computeTooltipPosition(s,n);let o=null,l=null;if(s.top<0?o="bottom":s.top+s.height>this.viewer.state.size.height&&(o="top"),s.left<0?l="right":s.left+s.width>this.viewer.state.size.width&&(l="left"),l||o){const f=vp(s.posClass);o&&(s.posClass[f?0:1]=o),l&&(s.posClass[f?1:0]=l),this.__computeTooltipPosition(s,n)}e.style.top=s.top+"px",e.style.left=s.left+"px",t.style.top=s.arrowTop+"px",t.style.left=s.arrowLeft+"px";const u=s.posClass.join("-");u!==this.state.pos&&(e.classList.remove(`psv-tooltip--${this.state.pos}`),this.state.pos=u,e.classList.add(`psv-tooltip--${this.state.pos}`))}hide(){this.container.classList.remove("psv-tooltip--visible"),this.state.state=2,this.viewer.dispatchEvent(new ax(this.state.data));const n=parseFloat(er(this.container,"transition-duration"));this.state.hideTimeout=setTimeout(()=>{this.destroy()},n*2)}__onTransitionEnd(n){if(n.propertyName==="transform")switch(this.state.state){case 1:this.container.classList.add("psv-tooltip--visible"),this.state.state=3;break;case 2:this.state.state=0,this.destroy();break}}__computeTooltipPosition(n,e){const t=this.state.arrow,s=e.top,o=n.height,l=e.left,u=n.width,h=t+this.state.border,f=e.box.width/2+t*2,p=e.box.height/2+t*2;switch(n.posClass.join("-")){case"top-left":n.top=s-p-o,n.left=l+h-u,n.arrowTop=o,n.arrowLeft=u-h-t;break;case"top-center":n.top=s-p-o,n.left=l-u/2,n.arrowTop=o,n.arrowLeft=u/2-t;break;case"top-right":n.top=s-p-o,n.left=l-h,n.arrowTop=o,n.arrowLeft=t;break;case"bottom-left":n.top=s+p,n.left=l+h-u,n.arrowTop=-t*2,n.arrowLeft=u-h-t;break;case"bottom-center":n.top=s+p,n.left=l-u/2,n.arrowTop=-t*2,n.arrowLeft=u/2-t;break;case"bottom-right":n.top=s+p,n.left=l-h,n.arrowTop=-t*2,n.arrowLeft=t;break;case"left-top":n.top=s+h-o,n.left=l-f-u,n.arrowTop=o-h-t,n.arrowLeft=u;break;case"center-left":n.top=s-o/2,n.left=l-f-u,n.arrowTop=o/2-t,n.arrowLeft=u;break;case"left-bottom":n.top=s-h,n.left=l-f-u,n.arrowTop=t,n.arrowLeft=u;break;case"right-top":n.top=s+h-o,n.left=l+f,n.arrowTop=o-h-t,n.arrowLeft=-t*2;break;case"center-right":n.top=s-o/2,n.left=l+f,n.arrowTop=o/2-t,n.arrowLeft=-t*2;break;case"right-bottom":n.top=s-h,n.left=l+f,n.arrowTop=t,n.arrowLeft=-t*2;break}}__waitImages(){const n=this.content.querySelectorAll("img");if(n.length>0){const e=[];n.forEach(t=>{t.complete||e.push(new Promise(s=>{t.onload=s,t.onerror=s}))}),e.length&&Promise.all(e).then(()=>{if(this.state.state===1||this.state.state===3){const t=this.container.getBoundingClientRect();this.state.width=t.right-t.left,this.state.height=t.bottom-t.top,this.move(this.state.config)}})}}},sR=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="15 15 70 70"><path fill="currentColor" d="M50,16.2c-18.6,0-33.8,15.1-33.8,33.8S31.4,83.7,50,83.7S83.8,68.6,83.8,50S68.6,16.2,50,16.2z M50,80.2c-16.7,0-30.2-13.6-30.2-30.2S33.3,19.7,50,19.7S80.3,33.3,80.3,50S66.7,80.2,50,80.2z"/><rect fill="currentColor" x="48" y="31.7" width="4" height="28"/><rect fill="currentColor" x="48" y="63.2" width="4" height="5"/><!--Created by Shastry from the Noun Project--></svg>
`,dl=class{constructor(n){this.viewer=n,this.config=n.config,this.state=n.state}destroy(){}},Ui=new $,Hc=new Ar(0,0,0,"ZXY"),oR=class extends dl{constructor(n){super(n)}fovToZoomLevel(n){const e=Math.round((n-this.config.minFov)/(this.config.maxFov-this.config.minFov)*100);return gt.clamp(e-2*(e-50),0,100)}zoomLevelToFov(n){return this.config.maxFov+n/100*(this.config.minFov-this.config.maxFov)}vFovToHFov(n){return gt.radToDeg(2*Math.atan(Math.tan(gt.degToRad(n)/2)*this.state.aspect))}hFovToVFov(n){return gt.radToDeg(2*Math.atan(Math.tan(gt.degToRad(n)/2)/this.state.aspect))}getAnimationProperties(n,e,t){const s=!En(e),o=!En(t),l={};let u=null;if(s){const h=this.viewer.getPosition(),f=u_(h.yaw,e.yaw);l.yaw={start:h.yaw,end:h.yaw+f},l.pitch={start:h.pitch,end:e.pitch},u=Ff(n,h_(h,e))}if(o){const h=this.viewer.getZoomLevel(),f=Math.abs(t-h);l.zoom={start:h,end:t},u===null&&(u=Ff(n,Math.PI/4*f/100))}return u===null?typeof n=="number"?u=n:u=Nf:u=Math.max(Nf,u),{duration:u,properties:l}}getTransitionOptions(n){let e;const t=this.config.defaultTransition??Bi.defaultTransition;return n.transition===!1||n.transition===null?e=null:n.transition===!0?e={...t}:typeof n.transition=="object"?e={...t,...n.transition}:e=this.config.defaultTransition,e}textureCoordsToSphericalCoords(n){var t;if(!((t=this.state.textureData)!=null&&t.panoData))throw new ot("Current adapter does not support texture coordinates or no texture has been loaded");const e=this.viewer.adapter.textureCoordsToSphericalCoords(n,this.state.textureData.panoData);return!Hc.equals(this.viewer.renderer.panoramaPose)||!Hc.equals(this.viewer.renderer.sphereCorrection)?(this.sphericalCoordsToVector3(e,Ui),Ui.applyEuler(this.viewer.renderer.panoramaPose),Ui.applyEuler(this.viewer.renderer.sphereCorrection),this.vector3ToSphericalCoords(Ui)):e}sphericalCoordsToTextureCoords(n){var e;if(!((e=this.state.textureData)!=null&&e.panoData))throw new ot("Current adapter does not support texture coordinates or no texture has been loaded");return(!Hc.equals(this.viewer.renderer.panoramaPose)||!Hc.equals(this.viewer.renderer.sphereCorrection))&&(this.sphericalCoordsToVector3(n,Ui),zf(Ui,this.viewer.renderer.sphereCorrection),zf(Ui,this.viewer.renderer.panoramaPose),n=this.vector3ToSphericalCoords(Ui)),this.viewer.adapter.sphericalCoordsToTextureCoords(n,this.state.textureData.panoData)}sphericalCoordsToVector3(n,e,t=wr){return e||(e=new $),e.x=t*-Math.cos(n.pitch)*Math.sin(n.yaw),e.y=t*Math.sin(n.pitch),e.z=t*Math.cos(n.pitch)*Math.cos(n.yaw),e}vector3ToSphericalCoords(n){const e=Math.acos(n.y/Math.sqrt(n.x*n.x+n.y*n.y+n.z*n.z)),t=Math.atan2(n.x,n.z);return{yaw:t<0?-t:Math.PI*2-t,pitch:Math.PI/2-e}}viewerCoordsToVector3(n){const e=this.viewer.renderer.getIntersections(n).filter(t=>t.object.userData[hs]);return e.length?e[0].point:null}viewerCoordsToSphericalCoords(n){const e=this.viewerCoordsToVector3(n);return e?this.vector3ToSphericalCoords(e):null}vector3ToViewerCoords(n){const e=n.clone();return e.project(this.viewer.renderer.camera),{x:Math.round((e.x+1)/2*this.state.size.width),y:Math.round((1-e.y)/2*this.state.size.height)}}sphericalCoordsToViewerCoords(n){return this.sphericalCoordsToVector3(n,Ui),this.vector3ToViewerCoords(Ui)}isPointVisible(n){let e,t;if(n instanceof $)e=n,t=this.vector3ToViewerCoords(n);else if(mp(n))e=this.sphericalCoordsToVector3(n,Ui),t=this.vector3ToViewerCoords(e);else return!1;return e.dot(this.viewer.state.direction)>0&&t.x>=0&&t.x<=this.viewer.state.size.width&&t.y>=0&&t.y<=this.viewer.state.size.height}cleanPosition(n){if("yaw"in n||"pitch"in n){if(!("yaw"in n)||!("pitch"in n))throw new ot("Position is missing 'yaw' or 'pitch'");return{yaw:is(n.yaw),pitch:is(n.pitch,!0)}}else return this.textureCoordsToSphericalCoords(n)}cleanSphereCorrection(n){return{pan:is((n==null?void 0:n.pan)||0),tilt:is((n==null?void 0:n.tilt)||0,!0),roll:is((n==null?void 0:n.roll)||0,!0,!1)}}cleanPanoramaPose(n){return{pan:gt.degToRad((n==null?void 0:n.poseHeading)||0),tilt:gt.degToRad((n==null?void 0:n.posePitch)||0),roll:gt.degToRad((n==null?void 0:n.poseRoll)||0)}}cleanPanoramaOptions(n,e){return e!=null&&e.isEquirectangular&&(En(n.zoom)&&!En(e.initialFov)&&(n={...n,zoom:this.fovToZoomLevel(this.hFovToVFov(e.initialFov))}),En(n.position)&&!En(e.initialHeading)&&!En(e.initialPitch)&&(n={...n,position:{yaw:gt.degToRad(e.initialHeading),pitch:gt.degToRad(e.initialPitch)}})),n}},aR=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M33.38 33.2a1.96 1.96 0 0 0 1.5-3.23 10.61 10.61 0 0 1 7.18-17.51c.7-.06 1.31-.49 1.61-1.12a13.02 13.02 0 0 1 11.74-7.43c7.14 0 12.96 5.8 12.96 12.9 0 3.07-1.1 6.05-3.1 8.38-.7.82-.61 2.05.21 2.76.83.7 2.07.6 2.78-.22a16.77 16.77 0 0 0 4.04-10.91C72.3 7.54 64.72 0 55.4 0a16.98 16.98 0 0 0-14.79 8.7 14.6 14.6 0 0 0-12.23 14.36c0 3.46 1.25 6.82 3.5 9.45.4.45.94.69 1.5.69m45.74 43.55a22.13 22.13 0 0 1-5.23 12.4c-4 4.55-9.53 6.86-16.42 6.86-12.6 0-20.1-10.8-20.17-10.91a1.82 1.82 0 0 0-.08-.1c-5.3-6.83-14.55-23.82-17.27-28.87-.05-.1 0-.21.02-.23a6.3 6.3 0 0 1 8.24 1.85l9.38 12.59a1.97 1.97 0 0 0 3.54-1.17V25.34a4 4 0 0 1 1.19-2.87 3.32 3.32 0 0 1 2.4-.95c1.88.05 3.4 1.82 3.4 3.94v24.32a1.96 1.96 0 0 0 3.93 0v-33.1a3.5 3.5 0 0 1 7 0v35.39a1.96 1.96 0 0 0 3.93 0v-.44c.05-2.05 1.6-3.7 3.49-3.7 1.93 0 3.5 1.7 3.5 3.82v5.63c0 .24.04.48.13.71l.1.26a1.97 1.97 0 0 0 3.76-.37c.33-1.78 1.77-3.07 3.43-3.07 1.9 0 3.45 1.67 3.5 3.74l-1.77 18.1zM77.39 51c-1.25 0-2.45.32-3.5.9v-.15c0-4.27-3.33-7.74-7.42-7.74-1.26 0-2.45.33-3.5.9V16.69a7.42 7.42 0 0 0-14.85 0v1.86a7 7 0 0 0-3.28-.94 7.21 7.21 0 0 0-5.26 2.07 7.92 7.92 0 0 0-2.38 5.67v37.9l-5.83-7.82a10.2 10.2 0 0 0-13.35-2.92 4.1 4.1 0 0 0-1.53 5.48C20 64.52 28.74 80.45 34.07 87.34c.72 1.04 9.02 12.59 23.4 12.59 7.96 0 14.66-2.84 19.38-8.2a26.06 26.06 0 0 0 6.18-14.6l1.78-18.2v-.2c0-4.26-3.32-7.73-7.42-7.73z"/><!--Created by AomAm from the Noun Project--></svg>
`,lR=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 17 79 79"><path fill="currentColor" d="M38.1 29.27c-.24 0-.44.2-.44.45v10.7a.45.45 0 00.9 0v-10.7c0-.25-.2-.45-.45-.45zm10.2 26.66a11.54 11.54 0 01-8.48-6.14.45.45 0 10-.8.41 12.45 12.45 0 009.22 6.62.45.45 0 00.07-.9zm24.55-13.08a23.04 23.04 0 00-22.56-23v7.07l-.01.05a2.83 2.83 0 012.39 2.78v14.03l.09-.02h8.84v-9.22a.45.45 0 11.9 0v9.22h10.35v-.9zm0 27.33V44.66H62.5c-.02 2.01-.52 4-1.47 5.76a.45.45 0 01-.61.18.45.45 0 01-.19-.61 11.54 11.54 0 001.36-5.33h-8.83l-.1-.01a2.83 2.83 0 01-2.83 2.84h-.04-.04a2.83 2.83 0 01-2.83-2.83v-14.9a2.82 2.82 0 012.47-2.8v-7.11a23.04 23.04 0 00-22.57 23v.91h14.72V29.88a8.2 8.2 0 015.02-7.57c.22-.1.5.01.59.24.1.23-.01.5-.24.6a7.3 7.3 0 00-4.47 6.73v13.88h3.9a.45.45 0 110 .9h-3.9v.15a7.32 7.32 0 0011.23 6.17.45.45 0 01.49.76 8.22 8.22 0 01-12.62-6.93v-.15H26.82v25.52a23.04 23.04 0 0023.01 23.01 23.04 23.04 0 0023.02-23.01zm1.8-27.33v27.33A24.85 24.85 0 0149.84 95a24.85 24.85 0 01-24.82-24.82V42.85a24.85 24.85 0 0124.82-24.82 24.85 24.85 0 0124.83 24.82zM57.98 29.88v9.36a.45.45 0 11-.9 0v-9.36a7.28 7.28 0 00-3.4-6.17.45.45 0 01.49-.76 8.18 8.18 0 013.8 6.93z"/><!-- Created by Icon Island from the Noun Project --></svg>
`,Tu=class gy{constructor(){this.$=gy.IDLE}is(...e){return e.some(t=>this.$&t)}set(e){this.$=e}add(e){this.$|=e}remove(e){this.$&=~e}};Tu.IDLE=0;Tu.CLICK=1;Tu.MOVING=2;var un=Tu,cR=class extends dl{constructor(n){super(n),this.data={startMouseX:0,startMouseY:0,mouseX:0,mouseY:0,pinchDist:0,moveDelta:{yaw:0,pitch:0,zoom:0},accumulatorFactor:0,ctrlKeyDown:!1,dblclickData:null,dblclickTimeout:null,longtouchTimeout:null,twofingersTimeout:null,ctrlZoomTimeout:null},this.step=new un,this.keyHandler=new Eu,this.resizeObserver=new ResizeObserver(x_(()=>this.viewer.autoSize(),50)),this.moveThreshold=n_*Gn.pixelRatio}init(){window.addEventListener("keydown",this,{passive:!1}),window.addEventListener("keyup",this),this.viewer.container.addEventListener("mousedown",this),window.addEventListener("mousemove",this,{passive:!1}),window.addEventListener("mouseup",this),this.viewer.container.addEventListener("touchstart",this,{passive:!1}),window.addEventListener("touchmove",this,{passive:!1}),window.addEventListener("touchend",this,{passive:!1}),this.viewer.container.addEventListener("wheel",this,{passive:!1}),document.addEventListener("fullscreenchange",this),this.resizeObserver.observe(this.viewer.container),this.viewer.addEventListener(Va.type,this),this.viewer.addEventListener(Ka.type,this)}destroy(){window.removeEventListener("keydown",this),window.removeEventListener("keyup",this),this.viewer.container.removeEventListener("mousedown",this),window.removeEventListener("mousemove",this),window.removeEventListener("mouseup",this),this.viewer.container.removeEventListener("touchstart",this),window.removeEventListener("touchmove",this),window.removeEventListener("touchend",this),this.viewer.container.removeEventListener("wheel",this),document.removeEventListener("fullscreenchange",this),this.resizeObserver.disconnect(),this.viewer.removeEventListener(Va.type,this),this.viewer.removeEventListener(Ka.type,this),clearTimeout(this.data.dblclickTimeout),clearTimeout(this.data.longtouchTimeout),clearTimeout(this.data.twofingersTimeout),clearTimeout(this.data.ctrlZoomTimeout),super.destroy()}handleEvent(n){switch(n.type){case"keydown":this.__onKeyDown(n);break;case"keyup":this.__onKeyUp();break;case"mousemove":this.__onMouseMove(n);break;case"mouseup":this.__onMouseUp(n);break;case"touchmove":this.__onTouchMove(n);break;case"touchend":this.__onTouchEnd(n);break;case"fullscreenchange":this.__onFullscreenChange();break;case Va.type:this.__applyMoveDelta();break;case Ka.type:this.__clearMoveDelta();break}if(!p_(n,"."+ul))switch(n.type){case"mousedown":this.__onMouseDown(n);break;case"touchstart":this.__onTouchStart(n);break;case"wheel":this.__onMouseWheel(n);break}}__onKeyDown(n){if(this.config.mousewheelCtrlKey&&(this.data.ctrlKeyDown=n.key===yn.Control,this.data.ctrlKeyDown&&(clearTimeout(this.data.ctrlZoomTimeout),this.viewer.overlay.hide(An.CTRL_ZOOM))),!!this.viewer.dispatchEvent(new ls(n.key,n))&&!(!this.state.keyboardEnabled||!this.config.keyboardActions||this.keyHandler.pending)){for(const[e,t]of Object.entries(this.config.keyboardActions))if(dp(n,e)){if(typeof t=="function")t(this.viewer,n);else{switch(t!=="ZOOM_IN"&&t!=="ZOOM_OUT"&&this.viewer.stopAll(),t){case"ROTATE_UP":this.viewer.dynamics.position.roll({pitch:!1});break;case"ROTATE_DOWN":this.viewer.dynamics.position.roll({pitch:!0});break;case"ROTATE_RIGHT":this.viewer.dynamics.position.roll({yaw:!1});break;case"ROTATE_LEFT":this.viewer.dynamics.position.roll({yaw:!0});break;case"ZOOM_IN":this.viewer.dynamics.zoom.roll(!1);break;case"ZOOM_OUT":this.viewer.dynamics.zoom.roll(!0);break}this.keyHandler.down(t)}n.preventDefault();return}}}__onKeyUp(){this.data.ctrlKeyDown=!1,this.state.keyboardEnabled&&this.keyHandler.up(n=>{n==="ZOOM_IN"||n==="ZOOM_OUT"?this.viewer.dynamics.zoom.stop():(this.viewer.dynamics.position.stop(),this.viewer.resetIdleTimer())})}__onMouseDown(n){this.step.add(un.CLICK),this.data.startMouseX=n.clientX,this.data.startMouseY=n.clientY,this.config.mousemove&&n.preventDefault()}__onMouseUp(n){this.step.is(un.CLICK,un.MOVING)&&this.__stopMove(n.clientX,n.clientY,n,n.button===2)}__onMouseMove(n){this.config.mousemove&&this.step.is(un.CLICK,un.MOVING)&&(n.preventDefault(),this.__doMove(n.clientX,n.clientY)),this.__handleObjectsEvents(n)}__onTouchStart(n){n.touches.length===1?(this.step.add(un.CLICK),this.data.startMouseX=n.touches[0].clientX,this.data.startMouseY=n.touches[0].clientY,this.data.longtouchTimeout||(this.data.longtouchTimeout=setTimeout(()=>{const e=n.touches[0];this.__stopMove(e.clientX,e.clientY,n,!0),this.data.longtouchTimeout=null},r_))):n.touches.length===2&&(this.step.set(un.IDLE),this.__cancelLongTouch(),this.config.mousemove&&(this.__cancelTwoFingersOverlay(),this.__startMoveZoom(n),n.preventDefault()))}__onTouchEnd(n){if(this.__cancelLongTouch(),this.step.is(un.CLICK,un.MOVING)){if(n.preventDefault(),this.__cancelTwoFingersOverlay(),n.touches.length===1)this.__stopMove(this.data.mouseX,this.data.mouseY);else if(n.touches.length===0){const e=n.changedTouches[0];this.__stopMove(e.clientX,e.clientY,n)}}}__onTouchMove(n){if(this.__cancelLongTouch(),!!this.config.mousemove)if(n.touches.length===1){if(this.config.touchmoveTwoFingers)this.step.is(un.CLICK)&&!this.data.twofingersTimeout&&(this.data.twofingersTimeout=setTimeout(()=>{this.viewer.overlay.show({id:An.TWO_FINGERS,image:aR,title:this.config.lang.twoFingers})},s_));else if(this.step.is(un.CLICK,un.MOVING)){n.preventDefault();const e=n.touches[0];this.__doMove(e.clientX,e.clientY)}}else this.__doMoveZoom(n),this.__cancelTwoFingersOverlay()}__cancelLongTouch(){this.data.longtouchTimeout&&(clearTimeout(this.data.longtouchTimeout),this.data.longtouchTimeout=null)}__cancelTwoFingersOverlay(){this.config.touchmoveTwoFingers&&(this.data.twofingersTimeout&&(clearTimeout(this.data.twofingersTimeout),this.data.twofingersTimeout=null),this.viewer.overlay.hide(An.TWO_FINGERS))}__onMouseWheel(n){if(!this.config.mousewheel||!n.deltaY)return;if(this.config.mousewheelCtrlKey&&!this.data.ctrlKeyDown){this.viewer.overlay.show({id:An.CTRL_ZOOM,image:lR,title:this.config.lang.ctrlZoom}),clearTimeout(this.data.ctrlZoomTimeout),this.data.ctrlZoomTimeout=setTimeout(()=>this.viewer.overlay.hide(An.CTRL_ZOOM),o_);return}n.preventDefault(),n.stopPropagation();const e=n.deltaY/Math.abs(n.deltaY)*5*this.config.zoomSpeed;e!==0&&this.viewer.dynamics.zoom.step(-e,5)}__onFullscreenChange(){const n=this.viewer.isFullscreenEnabled();this.config.keyboard==="fullscreen"&&(n?this.viewer.startKeyboardControl():this.viewer.stopKeyboardControl()),this.viewer.dispatchEvent(new Ga(n))}__resetMove(){this.step.set(un.IDLE),this.data.mouseX=0,this.data.mouseY=0,this.data.startMouseX=0,this.data.startMouseY=0}__startMoveZoom(n){this.viewer.stopAll(),this.__resetMove();const e=Uf(n);this.step.set(un.MOVING),this.data.accumulatorFactor=this.config.moveInertia,{distance:this.data.pinchDist,center:{x:this.data.mouseX,y:this.data.mouseY}}=e}__stopMove(n,e,t,s=!1){this.step.is(un.CLICK)&&!this.__moveThresholdReached(n,e)&&this.__doClick(n,e,t,s),this.config.moveInertia&&(this.data.accumulatorFactor=Math.pow(this.config.moveInertia,.5)),this.__resetMove(),this.viewer.resetIdleTimer()}__doClick(n,e,t,s=!1){const o=this.viewer.container.getBoundingClientRect(),l=n-o.left,u=e-o.top,h=this.viewer.renderer.getIntersections({x:l,y:u}),f=h.find(p=>p.object.userData[hs]);if(f){const p=this.viewer.dataHelper.vector3ToSphericalCoords(f.point),v={rightclick:s,originalEvent:t,target:ru(t),clientX:n,clientY:e,viewerX:l,viewerY:u,yaw:p.yaw,pitch:p.pitch,objects:h.map(x=>x.object).filter(x=>!x.userData[hs])};try{const x=this.viewer.dataHelper.sphericalCoordsToTextureCoords(v);Object.assign(v,x)}catch{}this.data.dblclickTimeout?(Math.abs(this.data.dblclickData.clientX-v.clientX)<this.moveThreshold&&Math.abs(this.data.dblclickData.clientY-v.clientY)<this.moveThreshold&&this.viewer.dispatchEvent(new Z_(this.data.dblclickData)),clearTimeout(this.data.dblclickTimeout),this.data.dblclickTimeout=null,this.data.dblclickData=null):(this.viewer.dispatchEvent(new W_(v)),this.data.dblclickData=_u(v),this.data.dblclickTimeout=setTimeout(()=>{this.data.dblclickTimeout=null,this.data.dblclickData=null},i_))}}__handleObjectsEvents(n){if(!E_(this.state.objectsObservers)&&n.composedPath().includes(this.viewer.container)){const e=m_(this.viewer.container),t={x:n.clientX-e.x,y:n.clientY-e.y},s=this.viewer.renderer.getIntersections(t),o=(l,u,h)=>{this.viewer.dispatchEvent(new h(n,l,t,u))};for(const[l,u]of Object.entries(this.state.objectsObservers)){const h=s.find(f=>f.object.userData[l]);h?(u&&h.object!==u&&(o(u,l,Bf),this.state.objectsObservers[l]=null),u?o(h.object,l,ny):(this.state.objectsObservers[l]=h.object,o(h.object,l,jx))):u&&(o(u,l,Bf),this.state.objectsObservers[l]=null)}}}__doMove(n,e){if(this.step.is(un.CLICK)&&this.__moveThresholdReached(n,e))this.viewer.stopAll(),this.__resetMove(),this.step.set(un.MOVING),this.data.mouseX=n,this.data.mouseY=e,this.data.accumulatorFactor=this.config.moveInertia;else if(this.step.is(un.MOVING)){const t=(n-this.data.mouseX)*Math.cos(this.state.roll)-(e-this.data.mouseY)*Math.sin(this.state.roll),s=(e-this.data.mouseY)*Math.cos(this.state.roll)+(n-this.data.mouseX)*Math.sin(this.state.roll),o={yaw:this.config.moveSpeed*(t/this.state.size.width)*gt.degToRad(this.state.hFov),pitch:this.config.moveSpeed*(s/this.state.size.height)*gt.degToRad(this.state.vFov)};this.data.moveDelta.yaw+=o.yaw,this.data.moveDelta.pitch+=o.pitch,this.data.mouseX=n,this.data.mouseY=e}}__moveThresholdReached(n,e){return Math.abs(n-this.data.startMouseX)>=this.moveThreshold||Math.abs(e-this.data.startMouseY)>=this.moveThreshold}__doMoveZoom(n){if(this.step.is(un.MOVING)){n.preventDefault();const e=Uf(n);this.__doMove(e.center.x,e.center.y),this.data.moveDelta.zoom+=this.config.zoomSpeed*((e.distance-this.data.pinchDist)/Gn.pixelRatio),this.data.pinchDist=e.distance}}__applyMoveDelta(){if(Math.abs(this.data.moveDelta.yaw)>0||Math.abs(this.data.moveDelta.pitch)>0){const e=this.viewer.getPosition();this.viewer.rotate({yaw:e.yaw-this.data.moveDelta.yaw*(1-this.config.moveInertia),pitch:e.pitch+this.data.moveDelta.pitch*(1-this.config.moveInertia)}),this.data.moveDelta.yaw*=this.data.accumulatorFactor,this.data.moveDelta.pitch*=this.data.accumulatorFactor,Math.abs(this.data.moveDelta.yaw)<=.001&&(this.data.moveDelta.yaw=0),Math.abs(this.data.moveDelta.pitch)<=.001&&(this.data.moveDelta.pitch=0)}if(Math.abs(this.data.moveDelta.zoom)>0){const e=this.viewer.getZoomLevel();this.viewer.zoom(e+this.data.moveDelta.zoom*(1-this.config.moveInertia)),this.data.moveDelta.zoom*=this.config.moveInertia,Math.abs(this.data.moveDelta.zoom)<=.001&&(this.data.moveDelta.zoom=0)}}__clearMoveDelta(){this.data.moveDelta.yaw=0,this.data.moveDelta.pitch=0,this.data.moveDelta.zoom=0}};xt.enabled=!1;var Vc=new Et,h0=new Kt,d0=new Wo,uR=class extends dl{constructor(n){super(n),this.frustumNeedsUpdate=!0,this.renderer=new MA(this.config.rendererParameters),this.renderer.setPixelRatio(Gn.pixelRatio),this.renderer.outputColorSpace=tl,this.renderer.toneMapping=Zf,this.renderer.domElement.className="psv-canvas",this.renderer.domElement.style.background=this.config.canvasBackground,this.scene=new Pf,this.camera=new xi(50,16/9,.1,2*wr),this.camera.matrixAutoUpdate=!1;const e=new ti(new Ho(wr).scale(-1,1,1),new al({opacity:0,transparent:!0,depthTest:!1,depthWrite:!1}));e.userData={[hs]:!0},this.scene.add(e),this.raycaster=new Cw,this.frustum=new lp,this.container=document.createElement("div"),this.container.className="psv-canvas-container",this.container.appendChild(this.renderer.domElement),this.viewer.container.appendChild(this.container),this.container.addEventListener("contextmenu",t=>t.preventDefault()),this.viewer.addEventListener(Za.type,this),this.viewer.addEventListener(Tr.type,this),this.viewer.addEventListener(Xa.type,this),this.viewer.addEventListener(Ya.type,this),this.viewer.addEventListener(ei.type,this),this.hide()}get panoramaPose(){return this.mesh.rotation}get sphereCorrection(){return this.meshContainer.rotation}init(){this.show(),this.renderer.setAnimationLoop(n=>this.__renderLoop(n))}destroy(){this.renderer.setAnimationLoop(null),this.cleanScene(this.scene),this.renderer.dispose(),this.viewer.container.removeChild(this.container),this.viewer.removeEventListener(Za.type,this),this.viewer.removeEventListener(Tr.type,this),this.viewer.removeEventListener(Xa.type,this),this.viewer.removeEventListener(Ya.type,this),this.viewer.removeEventListener(ei.type,this),super.destroy()}handleEvent(n){switch(n.type){case Za.type:this.__onSizeUpdated();break;case Tr.type:this.__onZoomUpdated();break;case Xa.type:this.__onPositionUpdated();break;case Ya.type:this.__onPositionUpdated();break;case ei.type:n.containsOptions("fisheye")&&this.__onPositionUpdated(),n.containsOptions("canvasBackground")&&(this.renderer.domElement.style.background=this.config.canvasBackground);break}}hide(){this.container.style.opacity="0"}show(){this.container.style.opacity="1"}setCustomRenderer(n){n?this.customRenderer=n(this.renderer):this.customRenderer=null,this.viewer.needsUpdate()}__onSizeUpdated(){this.renderer.setSize(this.state.size.width,this.state.size.height),this.camera.aspect=this.state.aspect,this.camera.updateProjectionMatrix(),this.viewer.needsUpdate(),this.frustumNeedsUpdate=!0}__onZoomUpdated(){this.camera.fov=this.state.vFov,this.camera.updateProjectionMatrix(),this.viewer.needsUpdate(),this.frustumNeedsUpdate=!0}__onPositionUpdated(){this.camera.position.set(0,0,0),this.camera.lookAt(this.state.direction),this.config.fisheye&&this.camera.position.copy(this.state.direction).multiplyScalar(this.config.fisheye/2).negate(),this.camera.rotateZ(-this.state.roll),this.camera.updateMatrix(),this.camera.updateMatrixWorld(),this.viewer.needsUpdate(),this.frustumNeedsUpdate=!0}__renderLoop(n){const e=this.timestamp?n-this.timestamp:0;this.timestamp=n,this.viewer.dispatchEvent(new Va(n,e)),this.viewer.dynamics.update(e),(this.state.needsUpdate||this.state.continuousUpdateCount>0)&&(this.state.needsUpdate=!1,(this.customRenderer||this.renderer).render(this.scene,this.camera),this.viewer.dispatchEvent(new Ix))}setTexture(n){this.meshContainer||(this.meshContainer=new ks,this.scene.add(this.meshContainer)),this.state.textureData&&this.viewer.adapter.disposeTexture(this.state.textureData),this.mesh&&(this.meshContainer.remove(this.mesh),this.viewer.adapter.disposeMesh(this.mesh)),this.mesh=this.viewer.adapter.createMesh(n.panoData),this.viewer.adapter.setTexture(this.mesh,n,!1),this.meshContainer.add(this.mesh),this.state.textureData=n,this.viewer.needsUpdate()}setPanoramaPose(n,e=this.mesh){const t=this.viewer.dataHelper.cleanPanoramaPose(n);e.rotation.set(-t.tilt,-t.pan,t.roll,"YXZ")}setSphereCorrection(n,e=this.meshContainer){const t=this.viewer.dataHelper.cleanSphereCorrection(n);e.rotation.set(t.tilt,t.pan,t.roll,"YXZ")}transition(n,e,t){const s=t.effect==="fade"||t.rotation,o=!En(e.position),l=!En(e.zoom),u=new xp(o?this.viewer.dataHelper.cleanPosition(e.position):void 0,e.zoom);this.viewer.dispatchEvent(u);const h=new ks,f=this.viewer.adapter.createMesh(n.panoData);if(this.viewer.adapter.setTexture(f,n,!0),this.viewer.adapter.setTextureOpacity(f,0),this.setPanoramaPose(n.panoData,f),this.setSphereCorrection(e.sphereCorrection,h),o&&!t.rotation){const E=this.viewer.getPosition(),T=new $(0,1,0);h.rotateOnWorldAxis(T,u.position.yaw-E.yaw);const C=new $(0,1,0).cross(this.camera.getWorldDirection(new $)).normalize();h.rotateOnWorldAxis(C,u.position.pitch-E.pitch)}h.add(f),this.scene.add(h);const p=new ki;this.renderer.setRenderTarget(p),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),p.dispose();const{duration:v,properties:x}=this.viewer.dataHelper.getAnimationProperties(t.speed,t.rotation?u.position:null,s?u.zoomLevel:null),g=new lu({properties:{...x,opacity:{start:0,end:1}},duration:v,easing:"inOutCubic",onTick:E=>{switch(t.effect){case"fade":this.viewer.adapter.setTextureOpacity(f,E.opacity);break;case"black":case"white":E.opacity<.5?this.renderer.toneMappingExposure=t.effect==="black"?gt.mapLinear(E.opacity,0,.5,1,0):gt.mapLinear(E.opacity,0,.5,1,5):(this.renderer.toneMappingExposure=t.effect==="black"?gt.mapLinear(E.opacity,.5,1,0,1):gt.mapLinear(E.opacity,.5,1,5,1),this.mesh.visible=!1,this.viewer.adapter.setTextureOpacity(f,1),l&&!s&&this.viewer.dynamics.zoom.setValue(u.zoomLevel));break}o&&t.rotation&&this.viewer.dynamics.position.setValue({yaw:E.yaw,pitch:E.pitch}),l&&s&&this.viewer.dynamics.zoom.setValue(E.zoom),this.viewer.needsUpdate()}});return g.then(E=>{h.remove(f),this.scene.remove(h),E?(this.viewer.adapter.disposeTexture(this.state.textureData),this.meshContainer.remove(this.mesh),this.viewer.adapter.disposeMesh(this.mesh),this.mesh=f,this.meshContainer.add(f),this.state.textureData=n,this.setPanoramaPose(n.panoData),this.setSphereCorrection(e.sphereCorrection),o&&!t.rotation&&this.viewer.rotate(e.position)):(this.viewer.adapter.disposeTexture(n),this.viewer.adapter.disposeMesh(f))}),g}getIntersections(n){var t;Vc.x=2*n.x/this.state.size.width-1,Vc.y=-2*n.y/this.state.size.height+1,this.raycaster.setFromCamera(Vc,this.camera);const e=this.raycaster.intersectObjects(this.scene.children,!0).filter(s=>s.object.visible).filter(s=>s.object.isMesh&&!!s.object.userData);return(t=this.customRenderer)!=null&&t.getIntersections&&e.push(...this.customRenderer.getIntersections(this.raycaster,Vc)),e}isObjectVisible(n){if(!n)return!1;if(this.frustumNeedsUpdate&&(h0.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.frustum.setFromProjectionMatrix(h0),this.frustumNeedsUpdate=!1),n.isVector3)return this.frustum.containsPoint(n);if(n.isMesh&&n.geometry){const e=n;return e.geometry.boundingBox||e.geometry.computeBoundingBox(),d0.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld),this.frustum.intersectsBox(d0)}else return n.isObject3D?this.frustum.intersectsObject(n):!1}addObject(n){this.scene.add(n)}removeObject(n){this.scene.remove(n)}cleanScene(n){const e=t=>{var s;(s=t.map)==null||s.dispose(),t.uniforms&&Object.values(t.uniforms).forEach(o=>{var l,u;(u=(l=o.value)==null?void 0:l.dispose)==null||u.call(l)}),t.dispose()};n.traverse(t=>{var s,o;(s=t.geometry)==null||s.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(l=>{e(l)}):e(t.material)),t instanceof Pf||(o=t.dispose)==null||o.call(t),t!==n&&this.cleanScene(t)})}},hR=class extends ww{constructor(){super(...arguments),this._abortController=new AbortController}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}load(n,e,t,s){const o=this._abortController.signal,l=super.load(n,f=>{h(),e(f)},t,f=>{if(h(),o.aborted){const p=new Error;p.name="AbortError",p.message="The operation was aborted.",s(p)}else s(f)});function u(){l.src=""}function h(){o.removeEventListener("abort",u,!1)}return o.addEventListener("abort",u,!1),l}},dR=class extends dl{constructor(n){super(n),this.fileLoader=new Mw,this.fileLoader.setResponseType("blob"),this.imageLoader=new hR}destroy(){this.abortLoading(),super.destroy()}abortLoading(){var n,e;(e=(n=this.fileLoader).abort)==null||e.call(n),this.imageLoader.abort()}loadFile(n,e,t){const s=Po.get(n,t);if(s){if(s instanceof Blob)return e==null||e(100),Promise.resolve(s);Po.remove(n,t)}this.config.requestHeaders&&this.fileLoader.setRequestHeader(this.config.requestHeaders(n)),this.fileLoader.setWithCredentials(this.config.withCredentials(n));let o=0;return e==null||e(o),this.fileLoader.loadAsync(n,l=>{if(l.lengthComputable){const u=l.loaded/l.total*100;u>o&&(o=u,e==null||e(o))}}).then(l=>(o=100,e==null||e(o),Po.add(n,t,l),l))}loadImage(n,e,t){const s=Po.get(n,t);return s?(e==null||e(100),s instanceof Blob?this.blobToImage(s):Promise.resolve(s)):!e&&!this.config.requestHeaders?(this.imageLoader.setWithCredentials(this.config.withCredentials(n)),this.imageLoader.loadAsync(n).then(o=>(Po.add(n,t,o),o))):this.loadFile(n,e,t).then(o=>this.blobToImage(o))}blobToImage(n){return new Promise((e,t)=>{const s=document.createElement("img");s.onload=()=>{URL.revokeObjectURL(s.src),e(s)},s.onerror=t,s.src=URL.createObjectURL(n)})}preloadPanorama(n){return this.viewer.adapter.supportsPreload(n)?this.viewer.adapter.loadTexture(n,!1):Promise.reject(new ot("Current adapter does not support preload"))}dispatchProgress(n){this.viewer.loader.setProgress(n),this.viewer.dispatchEvent(new dx(Math.round(n)))}},fR=class extends dl{constructor(n){super(n),this.zoom=new ka(e=>{this.viewer.state.vFov=this.viewer.dataHelper.zoomLevelToFov(e),this.viewer.state.hFov=this.viewer.dataHelper.vFovToHFov(this.viewer.state.vFov),this.viewer.dispatchEvent(new Tr(e))},{defaultValue:this.viewer.config.defaultZoomLvl,min:0,max:100,wrap:!1}),this.position=new L_(e=>{this.viewer.dataHelper.sphericalCoordsToVector3(e,this.viewer.state.direction),this.viewer.dispatchEvent(new Xa(e))},{yaw:new ka(null,{defaultValue:this.config.defaultYaw,min:0,max:2*Math.PI,wrap:!0}),pitch:new ka(null,{defaultValue:this.config.defaultPitch,min:-Math.PI/2,max:Math.PI/2,wrap:!1})}),this.roll=new ka(e=>{this.viewer.state.roll=e,this.viewer.dispatchEvent(new Ya(e))},{defaultValue:0,min:-Math.PI,max:Math.PI,wrap:!1}),this.updateSpeeds()}updateSpeeds(){this.zoom.setSpeed(this.config.zoomSpeed*50),this.position.setSpeed(gt.degToRad(this.config.moveSpeed*50)),this.roll.setSpeed(gt.degToRad(this.config.moveSpeed*50))}update(n){this.zoom.update(n),this.position.update(n),this.roll.update(n)}},pR=class{constructor(){this.ready=!1,this.needsUpdate=!1,this.continuousUpdateCount=0,this.keyboardEnabled=!1,this.direction=new $(0,0,wr),this.roll=0,this.vFov=60,this.hFov=60,this.aspect=1,this.animation=null,this.transitionAnimation=null,this.loadingPromise=null,this.idleTime=-1,this.objectsObservers={},this.size={width:0,height:0}}},mR=class extends N_{constructor(n){var e,t,s;if(super(),this.plugins={},this.children=[],this.parent=d_(n.container),!this.parent)throw new ot('"container" element not found.');this.parent[hs]=this,this.container=document.createElement("div"),this.container.classList.add("psv-container"),this.parent.appendChild(this.container),A_(this.parent),C_(this.container,"core"),this.state=new pR,this.config=jA(n),this.__setSize(this.config.size),this.overlay=new tR(this);try{Gn.load()}catch(o){console.error(o),this.showError(this.config.lang.webglError);return}Po.init(),this.adapter=new this.config.adapter[0](this,this.config.adapter[1]),this.renderer=new uR(this),this.textureLoader=new dR(this),this.eventsHandler=new cR(this),this.dataHelper=new oR(this),this.dynamics=new fR(this),(t=(e=this.adapter).init)==null||t.call(e),this.loader=new JA(this),this.navbar=new QA(this),this.panel=new iR(this),this.notification=new eR(this),this.autoSize(),this.setCursor(null),pp(Gn.isTouchEnabled,o=>{gu(this.container,"psv--is-touch",o)}),this.config.plugins.forEach(([o,l])=>{this.plugins[o.id]=new o(this,l)});for(const o of Object.values(this.plugins))(s=o.init)==null||s.call(o);this.config.navbar&&this.navbar.setButtons(this.config.navbar),this.state.loadingPromise||(this.config.panorama?this.setPanorama(this.config.panorama,{sphereCorrection:this.config.sphereCorrection,panoData:this.config.panoData}):this.loader.show())}destroy(){var n,e,t,s,o,l;this.stopAll(),this.stopKeyboardControl(),this.exitFullscreen();for(const[u,h]of Object.entries(this.plugins))h.destroy(),delete this.plugins[u];this.children.slice().forEach(u=>u.destroy()),this.children.length=0,(n=this.eventsHandler)==null||n.destroy(),(e=this.renderer)==null||e.destroy(),(t=this.textureLoader)==null||t.destroy(),(s=this.dataHelper)==null||s.destroy(),(o=this.adapter)==null||o.destroy(),(l=this.dynamics)==null||l.destroy(),this.parent.removeChild(this.container),delete this.parent[hs]}init(){this.eventsHandler.init(),this.renderer.init(),this.config.navbar&&this.navbar.show(),this.config.keyboard==="always"&&this.startKeyboardControl(),this.resetIdleTimer(),this.state.ready=!0,this.dispatchEvent(new $a)}resetIdleTimer(){this.state.idleTime=performance.now()}disableIdleTimer(){this.state.idleTime=-1}getPlugin(n){if(typeof n=="string")return this.plugins[n];{const e=Hf(n);return e?this.plugins[e.id]:null}}getPosition(){return this.dataHelper.cleanPosition(this.dynamics.position.current)}getZoomLevel(){return this.dynamics.zoom.current}getSize(){return{...this.state.size}}isFullscreenEnabled(){return v_(this.parent,Gn.isIphone)}needsUpdate(){this.state.needsUpdate=!0}needsContinuousUpdate(n){n?this.state.continuousUpdateCount++:this.state.continuousUpdateCount>0&&this.state.continuousUpdateCount--}autoSize(){(this.container.clientWidth!==this.state.size.width||this.container.clientHeight!==this.state.size.height)&&(this.state.size.width=Math.round(this.container.clientWidth),this.state.size.height=Math.round(this.container.clientHeight),this.state.aspect=this.state.size.width/this.state.size.height,this.state.hFov=this.dataHelper.vFovToHFov(this.state.vFov),this.dispatchEvent(new Za(this.getSize())),this.navbar.autoSize())}setPanorama(n,e={}){var l;this.textureLoader.abortLoading(),(l=this.state.transitionAnimation)==null||l.cancel();const t=this.dataHelper.getTransitionOptions(e);e.showLoader===void 0&&(e.showLoader=!0),e.caption===void 0&&(e.caption=this.config.caption),e.description===void 0&&(e.description=this.config.description),!e.panoData&&typeof this.config.panoData=="function"&&(e.panoData=this.config.panoData),e.sphereCorrection===void 0&&(e.sphereCorrection=this.config.sphereCorrection),this.hideError(),this.resetIdleTimer(),this.config.panorama=n,this.config.caption=e.caption,this.config.description=e.description,this.config.sphereCorrection=e.sphereCorrection,(typeof this.config.panoData!="function"||typeof e.panoData=="function")&&(this.config.panoData=e.panoData);const s=u=>{if(w_(u))return!1;if(this.loader.hide(),this.state.loadingPromise=null,u)throw this.navbar.setCaption(null),this.showError(this.config.lang.loadError),console.error(u),this.dispatchEvent(new yx(n,u)),u;return this.navbar.setCaption(this.config.caption),!0};this.navbar.setCaption(`<em>${this.config.lang.loading}</em>`),(e.showLoader||!this.state.ready)&&this.loader.show(),this.dispatchEvent(new mx(n));const o=this.adapter.loadTexture(this.config.panorama,!0,e.panoData).then(u=>{if(u.panorama!==this.config.panorama)throw this.adapter.disposeTexture(u),Of();const h=this.dataHelper.cleanPanoramaOptions(e,u.panoData);return(!En(h.zoom)||!En(h.position))&&this.stopAll(),{textureData:u,cleanOptions:h}});return!t||!this.state.ready||!this.adapter.supportsTransition(this.config.panorama)?this.state.loadingPromise=o.then(({textureData:u,cleanOptions:h})=>{this.renderer.show(),this.renderer.setTexture(u),this.renderer.setPanoramaPose(u.panoData),this.renderer.setSphereCorrection(e.sphereCorrection),this.state.ready||this.init(),this.dispatchEvent(new Oo(u)),En(h.zoom)||this.zoom(h.zoom),En(h.position)||this.rotate(h.position)}).then(()=>s(),u=>s(u)):this.state.loadingPromise=o.then(({textureData:u,cleanOptions:h})=>(this.loader.hide(),this.dispatchEvent(new Oo(u)),this.state.transitionAnimation=this.renderer.transition(u,h,t),this.state.transitionAnimation)).then(u=>{if(this.state.transitionAnimation=null,this.dispatchEvent(new Mx(u)),!u)throw Of()}).then(()=>s(),u=>s(u)),this.state.loadingPromise}setOptions(n){const e={...this.config,...n};for(let[t,s]of Object.entries(n)){if(!(t in Bi)){Sn(`Unknown option ${t}`);continue}if(t in u0){Sn(u0[t]);continue}switch(t in Vf&&(s=Vf[t](s,{rawConfig:e,defValue:Bi[t]})),this.config[t]=s,t){case"mousemove":this.state.cursorOverride||this.setCursor(null);break;case"caption":this.navbar.setCaption(this.config.caption);break;case"size":this.resize(this.config.size);break;case"sphereCorrection":this.renderer.setSphereCorrection(this.config.sphereCorrection);break;case"navbar":case"lang":this.navbar.setButtons(this.config.navbar);break;case"moveSpeed":case"zoomSpeed":this.dynamics.updateSpeeds();break;case"minFov":case"maxFov":this.dynamics.zoom.setValue(this.dataHelper.fovToZoomLevel(this.state.vFov)),this.dispatchEvent(new Tr(this.getZoomLevel()));break;case"keyboard":this.config.keyboard==="always"?this.startKeyboardControl():this.stopKeyboardControl();break}}this.needsUpdate(),this.dispatchEvent(new ei(Object.keys(n)))}setOption(n,e){this.setOptions({[n]:e})}showError(n){this.overlay.show({id:An.ERROR,image:sR,title:n,dismissible:!1})}hideError(){this.overlay.hide(An.ERROR)}rotate(n){const e=new H_(this.dataHelper.cleanPosition(n));this.dispatchEvent(e),!e.defaultPrevented&&this.dynamics.position.setValue(e.position)}zoom(n){this.dynamics.zoom.setValue(n)}zoomIn(n=1){this.dynamics.zoom.step(n)}zoomOut(n=1){this.dynamics.zoom.step(-n)}animate(n){const e=mp(n),t=!En(n.zoom),s=new xp(e?this.dataHelper.cleanPosition(n):void 0,n.zoom);if(this.dispatchEvent(s),s.defaultPrevented)return;this.stopAll();const{duration:o,properties:l}=this.dataHelper.getAnimationProperties(n.speed,s.position,s.zoomLevel);return o?(this.state.animation=new lu({properties:l,duration:o,easing:n.easing||"inOutSine",onTick:u=>{e&&this.dynamics.position.setValue({yaw:u.yaw,pitch:u.pitch}),t&&this.dynamics.zoom.setValue(u.zoom)}}),this.state.animation.then(()=>{this.state.animation=null,this.resetIdleTimer()}),this.state.animation):(e&&this.rotate(s.position),t&&this.zoom(s.zoomLevel),new lu(null))}stopAnimation(){return this.state.animation?(this.state.animation.cancel(),this.state.animation):Promise.resolve()}resize(n){this.__setSize(n),this.autoSize()}__setSize(n){["width","height"].forEach(e=>{n!=null&&n[e]&&(/^[0-9.]+$/.test(n[e])&&(n[e]+="px"),this.parent.style[e]=n[e])})}enterFullscreen(){this.isFullscreenEnabled()||g_(this.parent,Gn.isIphone)}exitFullscreen(){this.isFullscreenEnabled()&&__(Gn.isIphone)}toggleFullscreen(){this.isFullscreenEnabled()?this.exitFullscreen():this.enterFullscreen()}startKeyboardControl(){this.state.keyboardEnabled=!0}stopKeyboardControl(){this.state.keyboardEnabled=!1}createTooltip(n){return new rR(this,n)}setCursor(n){this.state.cursorOverride=n,n?this.container.style.cursor=n:this.container.style.cursor=this.config.mousemove?"move":"default"}observeObjects(n){this.state.objectsObservers[n]||(this.state.objectsObservers[n]=null)}unobserveObjects(n){delete this.state.objectsObservers[n]}stopAll(){return this.dispatchEvent(new Ka),this.disableIdleTimer(),this.stopAnimation()}};/*!
 * Photo Sphere Viewer / Gyroscope Plugin 5.15.1
 * @copyright 2015-2026 Damien "Mistic" Sorel
 * @licence MIT (https://opensource.org/licenses/MIT)
 */var vR=Object.defineProperty,gR=(n,e)=>{for(var t in e)vR(n,t,{get:e[t],enumerable:!0})},_R='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M50 0a50 50 0 1 0 0 100A50 50 0 0 0 50 0zm0 88.81a38.86 38.86 0 0 1-38.81-38.8 38.86 38.86 0 0 1 38.8-38.82A38.86 38.86 0 0 1 88.82 50 38.87 38.87 0 0 1 50 88.81z"/><path fill="currentColor" d="M72.07 25.9L40.25 41.06 27.92 74.12l31.82-15.18v-.01l12.32-33.03zM57.84 54.4L44.9 42.58l21.1-10.06-8.17 21.9z"/><!--Created by iconoci from the Noun Project--></svg>',xR={};gR(xR,{GyroscopeUpdatedEvent:()=>Fo});var _y=class xy extends _p{constructor(e){super(xy.type),this.gyroscopeEnabled=e}};_y.type="gyroscope-updated";var Fo=_y,wp=class extends Fn{constructor(n){super(n,{className:"psv-gyroscope-button",icon:_R,hoverScale:!0,collapsable:!0,tabbable:!0}),this.plugin=this.viewer.getPlugin("gyroscope"),this.plugin&&this.plugin.addEventListener(Fo.type,this)}destroy(){this.plugin&&this.plugin.removeEventListener(Fo.type,this),super.destroy()}isSupported(){return this.plugin?{initial:!1,promise:this.plugin.isSupported()}:!1}handleEvent(n){n instanceof Fo&&this.toggleActive(n.gyroscopeEnabled)}onClick(){this.plugin.toggle()}};wp.id="gyroscope";var yR=new $(0,0,1),f0=new Ar,ER=new Hi,SR=new Hi(-Math.sqrt(.5),0,0,Math.sqrt(.5)),MR=class{constructor(n,e){window.isSecureContext===!1&&console.error("THREE.DeviceOrientationControls: DeviceOrientationEvent is only available in secure contexts (https)");const t=this,s=1e-6,o=new Hi;let l=!1;this.object=n,this.object.rotation.reorder("YXZ"),this.enabled=!0,this.deviceOrientation={},this.screenOrientation=0,this.alphaOffset=0;const u=function(v){t.deviceOrientation=v},h=function(v){l&&(window.removeEventListener("deviceorientation",u),l=!1),t.deviceOrientation=v},f=function(){t.screenOrientation=window.orientation||0},p=function(v,x,g,E,T){f0.set(g,x,-E,"YXZ"),v.setFromEuler(f0),v.multiply(SR),v.multiply(ER.setFromAxisAngle(yR,-T))};this.connect=function(){f(),window.DeviceOrientationEvent!==void 0&&typeof window.DeviceOrientationEvent.requestPermission=="function"?window.DeviceOrientationEvent.requestPermission().then(function(v){v==="granted"&&(window.addEventListener("orientationchange",f),window.addEventListener("deviceorientation",u),e&&(window.addEventListener("deviceorientationabsolute",h),l=!0))}).catch(function(v){console.error("THREE.DeviceOrientationControls: Unable to use DeviceOrientation API:",v)}):(window.addEventListener("orientationchange",f),window.addEventListener("deviceorientation",u),e&&(window.addEventListener("deviceorientationabsolute",h),l=!0)),t.enabled=!0},this.disconnect=function(){window.removeEventListener("orientationchange",f),window.removeEventListener("deviceorientation",u),window.removeEventListener("deviceorientationabsolute",h),l=!1,t.enabled=!1},this.update=function(){if(t.enabled===!1)return!1;const v=t.deviceOrientation;if(v){if(!v.alpha&&!v.beta&&!v.gamma)return!1;const x=v.alpha?gt.degToRad(v.alpha)+t.alphaOffset:0,g=v.beta?gt.degToRad(v.beta):0,E=v.gamma?gt.degToRad(v.gamma):0,T=t.screenOrientation?gt.degToRad(t.screenOrientation):0;return p(t.object.quaternion,x,g,E,T),8*(1-o.dot(t.object.quaternion))>s&&o.copy(t.object.quaternion),!0}return!1},this.dispose=function(){t.disconnect()},this.connect()}},wR=lt.getConfigParser({touchmove:!0,roll:!0,absolutePosition:!1,moveMode:"smooth"},{moveMode(n,{defValue:e}){return n!=="smooth"&&n!=="fast"?(lt.logWarn("GyroscopePlugin: invalid moveMode"),e):n}}),Gc=new $,fl=class yy extends Mp{constructor(e,t){super(e,t),this.state={isSupported:this.__checkSupport(),alphaOffset:0,enabled:!1,config_moveInertia:Bi.moveInertia,moveMode:this.config.moveMode}}static withConfig(e){return[yy,e]}init(){super.init(),this.viewer.addEventListener(it.StopAllEvent.type,this),this.viewer.addEventListener(it.BeforeRotateEvent.type,this),this.viewer.addEventListener(it.BeforeRenderEvent.type,this)}destroy(){var e;this.viewer.removeEventListener(it.StopAllEvent.type,this),this.viewer.removeEventListener(it.BeforeRotateEvent.type,this),this.viewer.removeEventListener(it.BeforeRenderEvent.type,this),this.stop(),(e=this.controls)==null||e.disconnect(),delete this.controls,super.destroy()}handleEvent(e){e instanceof it.StopAllEvent?this.stop():e instanceof it.BeforeRenderEvent?this.__onBeforeRender():e instanceof it.BeforeRotateEvent&&this.__onBeforeRotate(e)}isSupported(){return this.state.isSupported}isEnabled(){return this.state.enabled}start(e=this.config.moveMode){return this.state.isSupported.then(t=>t?this.__requestPermission():(lt.logWarn("gyroscope not available"),Promise.reject())).then(t=>t?Promise.resolve():(lt.logWarn("gyroscope not allowed"),Promise.reject())).then(()=>{this.viewer.stopAll(),this.state.moveMode=e,this.state.config_moveInertia=this.viewer.config.moveInertia,this.viewer.config.moveInertia=0,this.controls||(this.controls=new MR(new Wn,this.config.absolutePosition)),this.controls.alphaOffset=0,this.state.alphaOffset=this.config.absolutePosition?0:null,this.state.enabled=!0,this.dispatchEvent(new Fo(!0))})}stop(){this.isEnabled()&&(this.state.enabled=!1,this.viewer.config.moveInertia=this.state.config_moveInertia,this.config.roll&&this.viewer.dynamics.roll.goto(0,30),this.dispatchEvent(new Fo(!1)),this.viewer.resetIdleTimer())}toggle(){this.isEnabled()?this.stop():this.start()}__onBeforeRender(){if(!this.isEnabled()||!this.controls.deviceOrientation)return;const e=this.viewer.getPosition();if(this.state.alphaOffset===null){if(this.controls.update()){this.controls.object.getWorldDirection(Gc);const t=this.viewer.dataHelper.vector3ToSphericalCoords(Gc);this.state.alphaOffset=t.yaw-e.yaw}}else if(this.controls.alphaOffset=this.state.alphaOffset,this.controls.update()){this.controls.object.getWorldDirection(Gc);const t=this.viewer.dataHelper.vector3ToSphericalCoords(Gc),s={yaw:t.yaw,pitch:-t.pitch},o=this.state.moveMode==="smooth"?3:10;this.viewer.dynamics.position.goto(s,lt.getAngle(e,s)<.01?1:o),this.config.roll&&this.viewer.dynamics.roll.goto(-this.controls.object.rotation.z,this.state.moveMode==="smooth"?10:30)}}__onBeforeRotate(e){this.isEnabled()&&(e.preventDefault(),this.config.touchmove&&(this.state.alphaOffset-=e.position.yaw-this.viewer.getPosition().pitch))}__checkSupport(){return"DeviceOrientationEvent"in window&&typeof DeviceOrientationEvent.requestPermission=="function"?Promise.resolve(!0):"DeviceOrientationEvent"in window?new Promise(e=>{const t=s=>{e(!!s&&!lt.isNil(s.alpha)&&!isNaN(s.alpha)),window.removeEventListener("deviceorientation",t)};window.addEventListener("deviceorientation",t,!1),setTimeout(t,1e4)}):Promise.resolve(!1)}__requestPermission(){return typeof DeviceOrientationEvent.requestPermission=="function"?DeviceOrientationEvent.requestPermission().then(e=>e==="granted").catch(()=>!1):Promise.resolve(!0)}};fl.id="gyroscope";fl.VERSION="5.15.1";fl.configParser=wR;fl.readonlyOptions=["absolutePosition"];var p0=fl;Bi.lang[wp.id]="Gyroscope";wu(wp,"caption:right");/*!
 * Photo Sphere Viewer / Markers Plugin 5.15.1
 * @copyright 2015-2026 Damien "Mistic" Sorel
 * @licence MIT (https://opensource.org/licenses/MIT)
 */var TR=Object.defineProperty,bR=(n,e)=>{for(var t in e)TR(n,t,{get:e[t],enumerable:!0})},CR={};bR(CR,{EnterMarkerEvent:()=>Ly,GotoMarkerDoneEvent:()=>Wf,HideMarkersEvent:()=>ja,LeaveMarkerEvent:()=>Ay,MarkerVisibilityEvent:()=>My,MarkersPluginEvent:()=>Mi,RenderMarkersListEvent:()=>Ky,SelectMarkerEvent:()=>Ny,SelectMarkerListEvent:()=>Fy,SetMarkersEvent:()=>Xy,ShowMarkersEvent:()=>Qa,UnselectMarkerEvent:()=>By});var Mi=class extends _p{},Ey=class Sy extends Mi{constructor(e,t){super(Sy.type),this.marker=e,this.visible=t}};Ey.type="marker-visibility";var My=Ey,wy=class Ty extends Mi{constructor(e){super(Ty.type),this.marker=e}};wy.type="goto-marker-done";var Wf=wy,by=class Cy extends Mi{constructor(e){super(Cy.type),this.marker=e}};by.type="leave-marker";var Ay=by,Ry=class Py extends Mi{constructor(e){super(Py.type),this.marker=e}};Ry.type="enter-marker";var Ly=Ry,Iy=class Dy extends Mi{constructor(e,t,s){super(Dy.type),this.marker=e,this.doubleClick=t,this.rightClick=s}};Iy.type="select-marker";var Ny=Iy,Uy=class Oy extends Mi{constructor(e){super(Oy.type),this.marker=e}};Uy.type="select-marker-list";var Fy=Uy,ky=class zy extends Mi{constructor(e){super(zy.type),this.marker=e}};ky.type="unselect-marker";var By=ky,Hy=class Vy extends Mi{constructor(){super(Vy.type)}};Hy.type="hide-markers";var ja=Hy,Gy=class Wy extends Mi{constructor(e){super(Wy.type),this.markers=e}};Gy.type="set-markers";var Xy=Gy,Yy=class $y extends Mi{constructor(){super($y.type)}};Yy.type="show-markers";var Qa=Yy,qy=class Zy extends Mi{constructor(e){super(Zy.type),this.markers=e}};qy.type="render-markers-list";var Ky=qy,AR=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 9 81 81"><path fill="currentColor" d="M50.5 90S22.9 51.9 22.9 36.6 35.2 9 50.5 9s27.6 12.4 27.6 27.6S50.5 90 50.5 90zm0-66.3c-6.1 0-11 4.9-11 11s4.9 11 11 11 11-4.9 11-11-4.9-11-11-11z"/><!--Created by Rohith M S from the Noun Project--></svg>
`,ol=class extends Fn{constructor(n){super(n,{className:"psv-markers-button",icon:AR,hoverScale:!0,collapsable:!0,tabbable:!0}),this.plugin=this.viewer.getPlugin("markers"),this.plugin&&(this.plugin.addEventListener(Qa.type,this),this.plugin.addEventListener(ja.type,this),this.toggleActive(!0))}destroy(){this.plugin&&(this.plugin.removeEventListener(Qa.type,this),this.plugin.removeEventListener(ja.type,this)),super.destroy()}isSupported(){return!!this.plugin}handleEvent(n){n instanceof Qa?this.toggleActive(!0):n instanceof ja&&this.toggleActive(!1)}onClick(){this.plugin.toggleAllMarkers()}};ol.id="markers";var jy=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="9 9 81 81"><path fill="currentColor" d="M37.5 90S9.9 51.9 9.9 36.6 22.2 9 37.5 9s27.6 12.4 27.6 27.6S37.5 90 37.5 90zm0-66.3c-6.1 0-11 4.9-11 11s4.9 11 11 11 11-4.9 11-11-4.9-11-11-11zM86.7 55H70c-1.8 0-3.3-1.5-3.3-3.3s1.5-3.3 3.3-3.3h16.7c1.8 0 3.3 1.5 3.3 3.3S88.5 55 86.7 55zm0-25h-15a3.3 3.3 0 0 1-3.3-3.3c0-1.8 1.5-3.3 3.3-3.3h15c1.8 0 3.3 1.5 3.3 3.3 0 1.8-1.5 3.3-3.3 3.3zM56.5 73h30c1.8 0 3.3 1.5 3.3 3.3 0 1.8-1.5 3.3-3.3 3.3h-30a3.3 3.3 0 0 1-3.3-3.3 3.2 3.2 0 0 1 3.3-3.3z"/><!--Created by Rohith M S from the Noun Project--></svg>
`,uu="http://www.w3.org/2000/svg",Zt="psvMarker",RR=lt.dasherize(Zt),Ua="marker",Lo="markersList",Xf={amount:2,duration:100,easing:"linear"},PR=(n,e)=>`
<div class="psv-panel-menu psv-panel-menu--stripped">
    <h1 class="psv-panel-menu-title">${jy} ${e}</h1>
    <ul class="psv-panel-menu-list">
    ${n.map(t=>`
        <li data-${RR}="${t.id}" class="psv-panel-menu-item" tabindex="0">
          ${t.type==="image"?`<span class="psv-panel-menu-item-icon"><img src="${t.definition}"/></span>`:""}
          <span class="psv-panel-menu-item-label">${t.getListContent()}</span>
        </li>
    `).join("")}
    </ul>
</div>
`,bu=class extends Fn{constructor(n){super(n,{className:" psv-markers-list-button",icon:jy,hoverScale:!0,collapsable:!0,tabbable:!0}),this.plugin=this.viewer.getPlugin("markers"),this.plugin&&(this.viewer.addEventListener(it.ShowPanelEvent.type,this),this.viewer.addEventListener(it.HidePanelEvent.type,this))}destroy(){this.viewer.removeEventListener(it.ShowPanelEvent.type,this),this.viewer.removeEventListener(it.HidePanelEvent.type,this),super.destroy()}isSupported(){return!!this.plugin}handleEvent(n){n instanceof it.ShowPanelEvent?this.toggleActive(n.panelId===Lo):n instanceof it.HidePanelEvent&&this.toggleActive(!1)}onClick(){this.plugin.toggleMarkersList()}};bu.id="markersList";var m0=new $,LR=new Hi,v0=new $,IR=class extends Wn{constructor(n=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=n,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(n,e){return super.copy(n,e),this.element=n.element.cloneNode(!0),this}},Zi=new Kt,DR=new Kt,NR=class{constructor(n={}){const e=this;let t,s,o,l;const u={camera:{style:""},objects:new WeakMap},h=n.element!==void 0?n.element:document.createElement("div");h.style.overflow="hidden",this.domElement=h;const f=document.createElement("div");f.style.transformOrigin="0 0",f.style.pointerEvents="none",h.appendChild(f);const p=document.createElement("div");p.style.transformStyle="preserve-3d",f.appendChild(p),this.getSize=function(){return{width:t,height:s}},this.render=function(C,_){const y=_.projectionMatrix.elements[5]*l;_.view&&_.view.enabled?(f.style.transform=`translate( ${-_.view.offsetX*(t/_.view.width)}px, ${-_.view.offsetY*(s/_.view.height)}px )`,f.style.transform+=`scale( ${_.view.fullWidth/_.view.width}, ${_.view.fullHeight/_.view.height} )`):f.style.transform="",C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld();let U,F;_.isOrthographicCamera&&(U=-(_.right+_.left)/2,F=(_.top+_.bottom)/2);const A=_.view&&_.view.enabled?_.view.height/_.view.fullHeight:1,D=_.isOrthographicCamera?`scale( ${A} )scale(`+y+")translate("+v(U)+"px,"+v(F)+"px)"+x(_.matrixWorldInverse):`scale( ${A} )translateZ(`+y+"px)"+x(_.matrixWorldInverse),O=(_.isPerspectiveCamera?"perspective("+y+"px) ":"")+D+"translate("+o+"px,"+l+"px)";u.camera.style!==O&&(p.style.transform=O,u.camera.style=O),T(C,C,_)},this.setSize=function(C,_){t=C,s=_,o=t/2,l=s/2,h.style.width=C+"px",h.style.height=_+"px",f.style.width=C+"px",f.style.height=_+"px",p.style.width=C+"px",p.style.height=_+"px"};function v(C){return Math.abs(C)<1e-10?0:C}function x(C){const _=C.elements;return"matrix3d("+v(_[0])+","+v(-_[1])+","+v(_[2])+","+v(_[3])+","+v(_[4])+","+v(-_[5])+","+v(_[6])+","+v(_[7])+","+v(_[8])+","+v(-_[9])+","+v(_[10])+","+v(_[11])+","+v(_[12])+","+v(-_[13])+","+v(_[14])+","+v(_[15])+")"}function g(C){const _=C.elements;return"translate(-50%,-50%)"+("matrix3d("+v(_[0])+","+v(_[1])+","+v(_[2])+","+v(_[3])+","+v(-_[4])+","+v(-_[5])+","+v(-_[6])+","+v(-_[7])+","+v(_[8])+","+v(_[9])+","+v(_[10])+","+v(_[11])+","+v(_[12])+","+v(_[13])+","+v(_[14])+","+v(_[15])+")")}function E(C){C.isCSS3DObject&&(C.element.style.display="none");for(let _=0,y=C.children.length;_<y;_++)E(C.children[_])}function T(C,_,y,U){if(C.visible===!1){E(C);return}if(C.isCSS3DObject){const F=C.layers.test(y.layers)===!0,A=C.element;if(A.style.display=F===!0?"":"none",F===!0){C.onBeforeRender(e,_,y);let D;C.isCSS3DSprite?(Zi.copy(y.matrixWorldInverse),Zi.transpose(),C.rotation2D!==0&&Zi.multiply(DR.makeRotationZ(C.rotation2D)),C.matrixWorld.decompose(m0,LR,v0),Zi.setPosition(m0),Zi.scale(v0),Zi.elements[3]=0,Zi.elements[7]=0,Zi.elements[11]=0,Zi.elements[15]=1,D=g(Zi)):D=g(C.matrixWorld);const P=u.objects.get(C);if(P===void 0||P.style!==D){A.style.transform=D;const O={style:D};u.objects.set(C,O)}A.parentNode!==p&&p.appendChild(A),C.onAfterRender(e,_,y)}}for(let F=0,A=C.children.length;F<A;F++)T(C.children[F],_,y)}}},UR=class{constructor(n){this.viewer=n,this.element=document.createElement("div"),this.element.className="psv-markers-css3d-container",this.renderer=new NR({element:this.element}),this.scene=new Pf,this.intersectionObserver=new IntersectionObserver(e=>{e.forEach(t=>{const s=t.target[Zt];s.config.visible&&(s.viewportIntersection=t.isIntersecting)})},{root:this.element}),n.addEventListener(it.ReadyEvent.type,this,{once:!0}),n.addEventListener(it.SizeUpdatedEvent.type,this),n.addEventListener(it.RenderEvent.type,this)}handleEvent(n){switch(n.type){case it.ReadyEvent.type:case it.SizeUpdatedEvent.type:this.updateSize();break;case it.RenderEvent.type:this.render();break}}destroy(){this.viewer.removeEventListener(it.ReadyEvent.type,this),this.viewer.removeEventListener(it.SizeUpdatedEvent.type,this),this.viewer.removeEventListener(it.RenderEvent.type,this),this.intersectionObserver.disconnect()}updateSize(){const n=this.viewer.getSize();this.renderer.setSize(n.width,n.height)}render(){this.renderer.render(this.scene,this.viewer.renderer.camera)}addObject(n){this.scene.add(n.threeElement),this.intersectionObserver.observe(n.domElement)}removeObject(n){this.scene.remove(n.threeElement),this.intersectionObserver.unobserve(n.domElement)}},Jc=(n=>(n.image="image",n.html="html",n.element="element",n.imageLayer="imageLayer",n.videoLayer="videoLayer",n.elementLayer="elementLayer",n.polygon="polygon",n.polygonPixels="polygonPixels",n.polyline="polyline",n.polylinePixels="polylinePixels",n.square="square",n.rect="rect",n.circle="circle",n.ellipse="ellipse",n.path="path",n))(Jc||{});function Yf(n,e=!1){const t=[];if(Object.keys(Jc).forEach(s=>{n[s]&&t.push(s)}),t.length===0&&!e)throw new ot(`missing marker content, either ${Object.keys(Jc).join(", ")}`);if(t.length>1)throw new ot(`multiple marker content, either ${Object.keys(Jc).join(", ")}`);return t[0]}var Qy=class{constructor(n,e,t){if(this.viewer=n,this.plugin=e,this.state={anchor:null,visible:!1,staticTooltip:!1,position:null,position2D:null,positions3D:null,size:null},!t.id)throw new ot("missing marker id");this.type=Yf(t),this.createElement(),this.update(t)}get id(){return this.config.id}get data(){return this.config.data}get domElement(){return null}get threeElement(){return null}get video(){return null}destroy(){delete this.viewer,delete this.plugin,delete this.element,this.hideTooltip()}is3d(){return!1}isNormal(){return!1}isPoly(){return!1}isSvg(){return!1}isCss3d(){return!1}update(n){const e=Yf(n,!0);if(e!==void 0&&e!==this.type)throw new ot(`cannot change marker ${n.id} type`);if(this.config=lt.deepmerge(this.config,n),typeof this.config.tooltip=="string"&&(this.config.tooltip={content:this.config.tooltip}),this.config.tooltip&&!this.config.tooltip.trigger&&(this.config.tooltip.trigger="hover"),lt.isNil(this.config.visible)&&(this.config.visible=!0),lt.isNil(this.config.zIndex)&&(this.config.zIndex=1),lt.isNil(this.config.opacity)&&(this.config.opacity=1),this.config.rotation){const t=this.config.rotation;typeof t=="object"?this.config.rotation={yaw:t.yaw?lt.parseAngle(t.yaw,!0,!1):0,pitch:t.pitch?lt.parseAngle(t.pitch,!0,!1):0,roll:t.roll?lt.parseAngle(t.roll,!0,!1):0}:this.config.rotation={yaw:0,pitch:0,roll:lt.parseAngle(t,!0,!1)}}else this.config.rotation={yaw:0,pitch:0,roll:0};this.state.anchor=lt.parsePoint(this.config.anchor)}getListContent(){var n;return this.config.listContent?this.config.listContent:(n=this.config.tooltip)!=null&&n.content?this.config.tooltip.content:this.config.html?this.config.html:this.id}showTooltip(n,e,t=!1){var s;if(this.state.visible&&((s=this.config.tooltip)!=null&&s.content)&&this.state.position2D){const o={...this.config.tooltip,style:{pointerEvents:this.state.staticTooltip?"auto":"none"},data:this,top:0,left:0};if(this.isPoly()||this.is3d()||this.isCss3d())if(n||e){const l=lt.getPosition(this.viewer.container);o.top=e-l.y+10,o.left=n-l.x,o.box={width:20,height:20}}else o.top=this.state.position2D.y,o.left=this.state.position2D.x;else{const l=this.viewer.dataHelper.vector3ToViewerCoords(this.state.positions3D[0]);let u=this.state.size.width,h=this.state.size.height;this.config.hoverScale&&!this.state.staticTooltip&&(u*=this.config.hoverScale.amount,h*=this.config.hoverScale.amount),o.top=l.y-h*this.state.anchor.y+h/2,o.left=l.x-u*this.state.anchor.x+u/2,o.box={width:u,height:h}}this.tooltip?t?this.tooltip.update(this.config.tooltip.content,o):this.tooltip.move(o):this.tooltip=this.viewer.createTooltip(o)}}hideTooltip(){this.tooltip&&(this.tooltip.hide(),this.tooltip=null)}},Tp=class extends Qy{get domElement(){return this.element}constructor(n,e,t){super(n,e,t)}afterCreateElement(){this.element[Zt]=this}destroy(){delete this.element[Zt],super.destroy()}update(n){super.update(n);const e=this.domElement;e.id=`psv-marker-${this.config.id}`,e.setAttribute("class","psv-marker"),this.state.visible&&e.classList.add("psv-marker--visible"),this.config.tooltip&&e.classList.add("psv-marker--has-tooltip"),this.config.content&&e.classList.add("psv-marker--has-content"),this.config.className&&lt.addClasses(e,this.config.className),e.style.opacity=`${this.config.opacity}`,e.style.zIndex=`${30+this.config.zIndex}`,this.config.style&&Object.assign(e.style,this.config.style)}},hu=class extends Tp{constructor(n,e,t){super(n,e,t)}afterCreateElement(){super.afterCreateElement(),this.domElement.addEventListener("transitionend",()=>{this.domElement.style.transition=""})}render({viewerPosition:n,zoomLevel:e,hoveringMarker:t}){this.__updateSize();const s=this.viewer.dataHelper.vector3ToViewerCoords(this.state.positions3D[0]);return s.x-=this.state.size.width*this.state.anchor.x,s.y-=this.state.size.height*this.state.anchor.y,this.state.positions3D[0].dot(this.viewer.state.direction)>0&&s.x+this.state.size.width>=0&&s.x-this.state.size.width<=this.viewer.state.size.width&&s.y+this.state.size.height>=0&&s.y-this.state.size.height<=this.viewer.state.size.height?(this.domElement.style.translate=`${s.x}px ${s.y}px 0px`,this.applyScale({zoomLevel:e,viewerPosition:n,mouseover:this===t}),s):null}update(n){if(super.update(n),!lt.isExtendedPosition(this.config.position))throw new ot(`missing marker ${this.id} position`);try{this.state.position=this.viewer.dataHelper.cleanPosition(this.config.position)}catch(t){throw new ot(`invalid marker ${this.id} position`,t)}this.state.positions3D=[this.viewer.dataHelper.sphericalCoordsToVector3(this.state.position)];const e=this.domElement;e.classList.add("psv-marker--normal"),this.config.scale&&Array.isArray(this.config.scale)&&(this.config.scale={zoom:this.config.scale}),typeof this.config.hoverScale=="boolean"?this.config.hoverScale=this.config.hoverScale?this.plugin.config.defaultHoverScale||Xf:null:typeof this.config.hoverScale=="number"?this.config.hoverScale={amount:this.config.hoverScale}:this.config.hoverScale||(this.config.hoverScale=this.plugin.config.defaultHoverScale),this.config.hoverScale&&(this.config.hoverScale={...this.plugin.config.defaultHoverScale,...this.config.hoverScale}),e.style.rotate=this.config.rotation.roll!==0?gt.radToDeg(this.config.rotation.roll)+"deg":null,e.style.transformOrigin=`${this.state.anchor.x*100}% ${this.state.anchor.y*100}%`}__updateSize(){if(!this.needsUpdateSize)return;const n=this.domElement,e=!this.state.visible||!this.state.size;if(e&&n.classList.add("psv-marker--transparent"),this.isSvg()){const t=n.firstElementChild.getBoundingClientRect();this.state.size={width:t.width,height:t.height}}else this.state.size={width:n.offsetWidth,height:n.offsetHeight};e&&n.classList.remove("psv-marker--transparent"),this.isSvg()&&(n.style.width=this.state.size.width+"px",n.style.height=this.state.size.height+"px"),this.type!=="element"&&(this.needsUpdateSize=!1)}applyScale({zoomLevel:n,viewerPosition:e,mouseover:t}){t!==null&&this.config.hoverScale&&(this.domElement.style.transition=`scale ${this.config.hoverScale.duration}ms ${this.config.hoverScale.easing}`);let s=1;if(typeof this.config.scale=="function")s=this.config.scale(n,e);else if(this.config.scale){if(Array.isArray(this.config.scale.zoom)){const[o,l]=this.config.scale.zoom;s*=o+(l-o)*rl.EASINGS.inQuad(n/100)}if(Array.isArray(this.config.scale.yaw)){const[o,l]=this.config.scale.yaw,u=gt.degToRad(this.viewer.state.hFov)/2,h=Math.abs(lt.getShortestArc(this.state.position.yaw,e.yaw));s*=l+(o-l)*rl.EASINGS.outQuad(Math.max(0,(u-h)/u))}}t&&this.config.hoverScale&&(s*=this.config.hoverScale.amount),this.domElement.style.scale=`${s}`}},OR=`// https://www.8thwall.com/playground/chromakey-threejs

uniform sampler2D map;
uniform float alpha;
uniform bool keying;
uniform vec3 color;
uniform float similarity;
uniform float smoothness;
uniform float spill;

varying vec2 vUv;

vec2 RGBtoUV(vec3 rgb) {
    return vec2(
        rgb.r * -0.169 + rgb.g * -0.331 + rgb.b *  0.5    + 0.5,
        rgb.r *  0.5   + rgb.g * -0.419 + rgb.b * -0.081  + 0.5
    );
}

void main(void) {
    gl_FragColor = texture2D(map, vUv);

    if (keying) {
        float chromaDist = distance(RGBtoUV(gl_FragColor.rgb), RGBtoUV(color));

        float baseMask = chromaDist - similarity;
        float fullMask = pow(clamp(baseMask / smoothness, 0., 1.), 1.5);
        gl_FragColor.a *= fullMask * alpha;

        float spillVal = pow(clamp(baseMask / spill, 0., 1.), 1.5);
        float desat = clamp(gl_FragColor.r * 0.2126 + gl_FragColor.g * 0.7152 + gl_FragColor.b * 0.0722, 0., 1.);
        gl_FragColor.rgb = mix(vec3(desat, desat, desat), gl_FragColor.rgb, spillVal);
    } else {
        gl_FragColor.a *= alpha;
    }
}
`,FR=`varying vec2 vUv;
uniform vec2 repeat;
uniform vec2 offset;

void main() {
    vUv = uv * repeat + offset;
    gl_Position = projectionMatrix *  modelViewMatrix * vec4( position, 1.0 );
}
`,kR=class extends Si{get map(){return this.uniforms.map.value}set map(n){this.uniforms.map.value=n}set alpha(n){this.uniforms.alpha.value=n}get offset(){return this.uniforms.offset.value}get repeat(){return this.uniforms.repeat.value}set chromaKey(n){this.uniforms.keying.value=(n==null?void 0:n.enabled)===!0,n!=null&&n.enabled&&(typeof n.color=="object"&&"r"in n.color?this.uniforms.color.value.set(n.color.r/255,n.color.g/255,n.color.b/255):this.uniforms.color.value.set(n.color??65280),this.uniforms.similarity.value=n.similarity??.2,this.uniforms.smoothness.value=n.smoothness??.2)}constructor(n){super({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{map:{value:n==null?void 0:n.map},repeat:{value:new Et(1,1)},offset:{value:new Et(0,0)},alpha:{value:(n==null?void 0:n.alpha)??1},keying:{value:!1},color:{value:new Pt(65280)},similarity:{value:.2},smoothness:{value:.2},spill:{value:.1}},vertexShader:FR,fragmentShader:OR}),this.chromaKey=n==null?void 0:n.chromaKey}};function zR({src:n,withCredentials:e,muted:t,autoplay:s}){const o=document.createElement("video");return o.crossOrigin=e?"use-credentials":"anonymous",o.loop=!0,o.playsInline=!0,o.autoplay=s,o.muted=t,o.preload="metadata",n instanceof MediaStream?o.srcObject=n:o.src=n,o}function BR(n,e,t){const[s,o]=n,[l,u]=e,h=lt.greatArcDistance(n,e),f=Math.sin((1-t)*h)/Math.sin(h),p=Math.sin(t*h)/Math.sin(h),v=f*Math.cos(o)*Math.cos(s)+p*Math.cos(u)*Math.cos(l),x=f*Math.cos(o)*Math.sin(s)+p*Math.cos(u)*Math.sin(l),g=f*Math.sin(o)+p*Math.sin(u);return[Math.atan2(x,v),Math.atan2(g,Math.sqrt(v*v+x*x))]}function HR(n){const e=[n[0]];let t=0;for(let s=1;s<n.length;s++){const o=n[s-1][0]-n[s][0];o>Math.PI?t+=1:o<-Math.PI&&(t-=1),e.push([n[s][0]+t*2*Math.PI,n[s][1]])}return e}function Jy(n){return n.reduce((e,t)=>e.add(t),new $).normalize()}function VR(n){const e=HR(n);let t=0;const s=[];for(let l=0;l<e.length-1;l++){const u=lt.greatArcDistance(e[l],e[l+1])*rl.SPHERE_RADIUS;s.push(u),t+=u}let o=0;for(let l=0;l<e.length-1;l++){if(o+s[l]>t/2){const u=(t/2-o)/s[l];return BR(e[l],e[l+1],u)}o+=s[l]}return e[Math.round(e.length/2)]}var Wc=new $,g0=new $,Hd=new $,_0=new $,x0=new $,y0=new $;function GR(n,e,t){Wc.copy(t).normalize(),g0.crossVectors(n,e).normalize(),Hd.crossVectors(g0,n).normalize(),_0.copy(n).multiplyScalar(-Wc.dot(Hd)),x0.copy(Hd).multiplyScalar(Wc.dot(n));const s=new $().addVectors(_0,x0).normalize();return y0.crossVectors(s,Wc),s.applyAxisAngle(y0,.01).multiplyScalar(rl.SPHERE_RADIUS)}var WR=class extends Qy{get threeElement(){return this.element}get threeMesh(){return this.threeElement.children[0]}get video(){return this.type==="videoLayer"?this.threeMesh.material.map.image:null}constructor(n,e,t){super(n,e,t)}is3d(){return!0}createElement(){const n=new kR({alpha:0}),e=new cl(1,1),t=new ti(e,n);t.userData={[Zt]:this},Object.defineProperty(t,"visible",{enumerable:!0,get:function(){return this.userData[Zt].config.visible},set:function(s){this.userData[Zt].config.visible=s}}),this.element=new ks().add(t),this.type==="videoLayer"&&this.viewer.needsContinuousUpdate(!0)}destroy(){delete this.threeMesh.userData[Zt],this.type==="videoLayer"&&(this.video.pause(),this.viewer.needsContinuousUpdate(!1)),super.destroy()}render(){return this.viewer.renderer.isObjectVisible(this.threeMesh)?this.viewer.dataHelper.sphericalCoordsToViewerCoords(this.state.position):null}update(n){var o,l,u;super.update(n);const e=this.threeMesh,t=e.parent,s=e.material;if(lt.isExtendedPosition(this.config.position)){try{this.state.position=this.viewer.dataHelper.cleanPosition(this.config.position)}catch(f){throw new ot(`invalid marker ${this.id} position`,f)}if(!this.config.size)throw new ot(`missing marker ${this.id} size`);this.state.size=this.config.size,e.scale.set(this.config.size.width/100,this.config.size.height/100,1),e.position.set(e.scale.x*(.5-this.state.anchor.x),e.scale.y*(this.state.anchor.y-.5),0),e.rotation.set(0,0,0),this.viewer.dataHelper.sphericalCoordsToVector3(this.state.position,t.position),t.lookAt(0,t.position.y,0),e.rotateY(-this.config.rotation.yaw),e.rotateX(-this.config.rotation.pitch),e.rotateZ(-this.config.rotation.roll);const h=e.geometry.getAttribute("position");this.state.positions3D=[0,1,3,2].map(f=>{const p=new $;return p.fromBufferAttribute(h,f),e.localToWorld(p)})}else{if(((o=this.config.position)==null?void 0:o.length)!==4)throw new ot(`missing marker ${this.id} position`);let h;try{h=this.config.position.map(x=>this.viewer.dataHelper.cleanPosition(x))}catch(x){throw new ot(`invalid marker ${this.id} position`,x)}const f=h.map(x=>this.viewer.dataHelper.sphericalCoordsToVector3(x)),p=Jy(f);this.state.position=this.viewer.dataHelper.vector3ToSphericalCoords(p),this.state.positions3D=f;const v=e.geometry.getAttribute("position");[f[0],f[1],f[3],f[2]].forEach((x,g)=>{v.setX(g,x.x),v.setY(g,x.y),v.setZ(g,x.z)}),v.needsUpdate=!0,this.__setTextureWrap(s)}switch(this.type){case"videoLayer":if(this.definition!==this.config.videoLayer){(l=s.map)==null||l.dispose();const h=zR({src:this.config.videoLayer,withCredentials:this.viewer.config.withCredentials(this.config.videoLayer),muted:!0,autoplay:this.config.autoplay??!0}),f=new hw(h);s.map=f,s.alpha=0,h.addEventListener("loadedmetadata",()=>{this.viewer&&(s.alpha=this.config.opacity,lt.isExtendedPosition(this.config.position)||(e.material.userData[Zt]={width:h.videoWidth,height:h.videoHeight},this.__setTextureWrap(s)))},{once:!0}),h.autoplay&&h.play(),this.definition=this.config.videoLayer}else s.alpha=this.config.opacity;break;case"imageLayer":if(this.definition!==this.config.imageLayer){(u=s.map)==null||u.dispose();const h=new Mn;s.map=h,s.alpha=0,this.viewer.textureLoader.loadImage(this.config.imageLayer).then(f=>{this.viewer&&(lt.isExtendedPosition(this.config.position)||(e.material.userData[Zt]={width:f.width,height:f.height},this.__setTextureWrap(s)),h.image=f,h.anisotropy=4,h.needsUpdate=!0,s.alpha=this.config.opacity,this.viewer.needsUpdate())}),this.definition=this.config.imageLayer}else s.alpha=this.config.opacity;break}s.chromaKey=this.config.chromaKey,e.renderOrder=1e3+this.config.zIndex,e.geometry.boundingBox=null}__setTextureWrap(n){const e=n.userData[Zt];if(!e||!e.height||!e.width){n.repeat.set(1,1),n.offset.set(0,0);return}const t=this.config.position.map(x=>this.viewer.dataHelper.cleanPosition(x)),s=lt.greatArcDistance([t[0].yaw,t[0].pitch],[t[1].yaw,t[1].pitch]),o=lt.greatArcDistance([t[3].yaw,t[3].pitch],[t[2].yaw,t[2].pitch]),l=lt.greatArcDistance([t[1].yaw,t[1].pitch],[t[2].yaw,t[2].pitch]),u=lt.greatArcDistance([t[0].yaw,t[0].pitch],[t[3].yaw,t[3].pitch]),h=(s+o)/(l+u),f=e.width/e.height;let p=0,v=0;h<f?p=f-h:v=1/f-1/h,n.repeat.set(1-p,1-v),n.offset.set(p/2,v/2)}},XR=class extends Tp{constructor(n,e,t){super(n,e,t),this.viewportIntersection=!1}get threeElement(){return this.object}isCss3d(){return!0}createElement(){this.element=document.createElement("div"),this.object=new IR(this.element),this.object.userData={[Zt]:this},Object.defineProperty(this.object,"visible",{enumerable:!0,get:function(){return this.userData[Zt].config.visible},set:function(n){this.userData[Zt].config.visible=n}}),this.afterCreateElement()}destroy(){delete this.object.userData[Zt],delete this.object,super.destroy()}render({viewerPosition:n,zoomLevel:e}){var o,l;const t=this.domElement;if(this.state.size={width:t.offsetWidth,height:t.offsetHeight},this.state.positions3D[0].dot(this.viewer.state.direction)>0&&this.viewportIntersection){const u=this.viewer.dataHelper.sphericalCoordsToViewerCoords(this.state.position);return(l=(o=this.config.elementLayer).updateMarker)==null||l.call(o,{marker:this,position:u,viewerPosition:n,zoomLevel:e,viewerSize:this.viewer.state.size}),u}else return null}update(n){if(super.update(n),!lt.isExtendedPosition(this.config.position))throw new ot(`missing marker ${this.id} position`);try{this.state.position=this.viewer.dataHelper.cleanPosition(this.config.position)}catch(s){throw new ot(`invalid marker ${this.id} position`,s)}this.state.positions3D=[this.viewer.dataHelper.sphericalCoordsToVector3(this.state.position)];const e=this.threeElement,t=this.domElement;t.classList.add("psv-marker--css3d"),t.childNodes.forEach(s=>s.remove()),t.appendChild(this.config.elementLayer),this.config.elementLayer.style.display="block",e.position.copy(this.state.positions3D[0]).multiplyScalar(100),e.lookAt(0,this.state.positions3D[0].y*100,0),e.rotateY(-this.config.rotation.yaw),e.rotateX(-this.config.rotation.pitch),e.rotateZ(-this.config.rotation.roll)}},YR=class extends hu{constructor(n,e,t){super(n,e,t)}isNormal(){return!0}createElement(){this.element=document.createElement("div"),this.afterCreateElement()}render(n){var t,s;const e=super.render(n);return e&&this.type==="element"&&((s=(t=this.config.element).updateMarker)==null||s.call(t,{marker:this,position:e,viewerPosition:n.viewerPosition,zoomLevel:n.zoomLevel,viewerSize:this.viewer.state.size})),e}update(n){super.update(n);const e=this.domElement;if(this.config.image&&!this.config.size)throw new ot(`missing marker ${this.id} size`);switch(this.config.size?(this.needsUpdateSize=!1,this.state.size=this.config.size,e.style.width=this.config.size.width+"px",e.style.height=this.config.size.height+"px"):this.needsUpdateSize=!0,this.type){case"image":this.definition=this.config.image,e.style.backgroundImage=`url("${this.config.image}")`;break;case"html":this.definition=this.config.html,e.innerHTML=this.config.html;break;case"element":this.definition!==this.config.element&&(this.definition=this.config.element,e.childNodes.forEach(t=>t.remove()),e.appendChild(this.config.element),this.config.element.style.display="block");break}}},$R=class extends Tp{constructor(n,e,t){super(n,e,t)}createElement(){this.element=document.createElementNS(uu,"path"),this.element[Zt]=this}isPoly(){return!0}get isPixels(){return this.type==="polygonPixels"||this.type==="polylinePixels"}get isPolygon(){return this.type==="polygon"||this.type==="polygonPixels"}get isPolyline(){return this.type==="polyline"||this.type==="polylinePixels"}get coords(){return this.definition}render(){const n=this.__getAllPolyPositions();if(n[0].length>(this.isPolygon?2:1)){const t=this.viewer.dataHelper.sphericalCoordsToViewerCoords(this.state.position),s=n.filter(o=>o.length>0).map(o=>{let l="M";return l+=o.map(u=>`${u.x-t.x},${u.y-t.y}`).join("L"),this.isPolygon&&(l+="Z"),l}).join(" ");return this.domElement.setAttributeNS(null,"d",s),this.domElement.setAttributeNS(null,"transform",`translate(${t.x} ${t.y})`),t}else return null}update(n){super.update(n);const e=this.domElement;e.classList.add("psv-marker--poly"),this.config.svgStyle?(Object.entries(this.config.svgStyle).forEach(([t,s])=>{e.setAttributeNS(null,lt.dasherize(t),s)}),this.isPolyline&&!this.config.svgStyle.fill&&e.setAttributeNS(null,"fill","none")):this.isPolygon?e.setAttributeNS(null,"fill","rgba(0,0,0,0.5)"):this.isPolyline&&(e.setAttributeNS(null,"fill","none"),e.setAttributeNS(null,"stroke","rgb(0,0,0)"));try{let t=this.config[this.type];if(!Array.isArray(t[0])&&typeof t[0]!="object")for(let s=0;s<t.length;s++)t.splice(s,2,[t[s],t[s+1]]);if(!Array.isArray(t[0][0])&&typeof t[0][0]!="object"&&(t=[t]),this.isPolyline&&t.length>1)throw new ot("polylines cannot have holes");this.isPixels?this.definition=t.map(s=>s.map(o=>{let l;return lt.isExtendedPosition(o)?l=this.viewer.dataHelper.cleanPosition(o):l=this.viewer.dataHelper.textureCoordsToSphericalCoords({textureX:o[0],textureY:o[1]}),[l.yaw,l.pitch]})):this.definition=t.map(s=>s.map(o=>{let l;return lt.isExtendedPosition(o)?l=this.viewer.dataHelper.cleanPosition(o):l=this.viewer.dataHelper.cleanPosition({yaw:o[0],pitch:o[1]}),[l.yaw,l.pitch]}))}catch(t){throw new ot(`invalid marker ${this.id} position`,t)}if(this.positions3D=this.coords.map(t=>t.map(s=>this.viewer.dataHelper.sphericalCoordsToVector3({yaw:s[0],pitch:s[1]}))),this.isPolygon){const t=Jy(this.positions3D[0]);this.state.position=this.viewer.dataHelper.vector3ToSphericalCoords(t)}else{const t=VR(this.coords[0]);this.state.position={yaw:t[0],pitch:t[1]}}this.state.positions3D=this.positions3D[0]}__getAllPolyPositions(){return this.positions3D.map(n=>this.__getPolyPositions(n))}__getPolyPositions(n){const e=n.length,t=n.map(o=>({vector:o,visible:o.dot(this.viewer.state.direction)>0})),s=[];return t.forEach((o,l)=>{o.visible||[l===0?t[e-1]:t[l-1],l===e-1?t[0]:t[l+1]].forEach(h=>{h.visible&&s.push({visible:h.vector,invisible:o.vector,index:l})})}),s.reverse().forEach(o=>{t.splice(o.index,0,{vector:GR(o.visible,o.invisible,this.viewer.state.direction),visible:!0})}),t.filter(o=>o.visible).map(o=>this.viewer.dataHelper.vector3ToViewerCoords(o.vector))}},qR=class extends hu{get svgElement(){return this.domElement.firstElementChild}constructor(n,e,t){super(n,e,t)}isSvg(){return!0}createElement(){const n=this.type==="square"?"rect":this.type,e=document.createElementNS(uu,n);this.element=document.createElementNS(uu,"svg"),this.element.appendChild(e),this.afterCreateElement()}update(n){super.update(n);const e=this.svgElement;switch(this.needsUpdateSize=!0,this.type){case"square":this.definition={x:0,y:0,width:this.config.square,height:this.config.square};break;case"rect":Array.isArray(this.config.rect)?this.definition={x:0,y:0,width:this.config.rect[0],height:this.config.rect[1]}:this.definition={x:0,y:0,width:this.config.rect.width,height:this.config.rect.height};break;case"circle":this.definition={cx:this.config.circle,cy:this.config.circle,r:this.config.circle};break;case"ellipse":Array.isArray(this.config.ellipse)?this.definition={cx:this.config.ellipse[0],cy:this.config.ellipse[1],rx:this.config.ellipse[0],ry:this.config.ellipse[1]}:this.definition={cx:this.config.ellipse.rx,cy:this.config.ellipse.ry,rx:this.config.ellipse.rx,ry:this.config.ellipse.ry};break;case"path":this.definition={d:this.config.path};break}Object.entries(this.definition).forEach(([t,s])=>{e.setAttributeNS(null,t,s)}),this.config.svgStyle?Object.entries(this.config.svgStyle).forEach(([t,s])=>{e.setAttributeNS(null,lt.dasherize(t),s)}):e.setAttributeNS(null,"fill","rgba(0,0,0,0.5)")}},ZR=lt.getConfigParser({clickEventOnMarker:!1,gotoMarkerSpeed:"8rpm",markers:null,defaultHoverScale:null},{defaultHoverScale(n){return n?(n===!0&&(n=Xf),typeof n=="number"&&(n={amount:n}),{...Xf,...n}):null}});function KR(n){switch(Yf(n,!1)){case"image":case"html":case"element":return YR;case"imageLayer":case"videoLayer":return WR;case"elementLayer":return XR;case"polygon":case"polyline":case"polygonPixels":case"polylinePixels":return $R;case"square":case"rect":case"circle":case"ellipse":case"path":return qR;default:throw new ot("invalid marker type")}}var pl=class eE extends Mp{constructor(e,t){super(e,t),this.markers={},this.state={allVisible:!0,showAllTooltips:!1,currentMarker:null,hoveringMarker:null,needsReRender:!1,lastClientX:null,lastClientY:null},this.container=document.createElement("div"),this.container.className="psv-markers",this.viewer.container.appendChild(this.container),this.container.addEventListener("contextmenu",s=>s.preventDefault()),this.svgContainer=document.createElementNS(uu,"svg"),this.svgContainer.setAttribute("class","psv-markers-svg-container"),this.container.appendChild(this.svgContainer),this.css3DContainer=new UR(e),this.container.appendChild(this.css3DContainer.element),this.container.addEventListener("mouseenter",this,!0),this.container.addEventListener("mouseleave",this,!0),this.container.addEventListener("mousemove",this,!0)}static withConfig(e){return[eE,e]}init(){super.init(),lt.checkStylesheet(this.viewer.container,"markers-plugin"),this.viewer.addEventListener(it.ClickEvent.type,this),this.viewer.addEventListener(it.DoubleClickEvent.type,this),this.viewer.addEventListener(it.RenderEvent.type,this),this.viewer.addEventListener(it.ConfigChangedEvent.type,this),this.viewer.addEventListener(it.ObjectEnterEvent.type,this),this.viewer.addEventListener(it.ObjectHoverEvent.type,this),this.viewer.addEventListener(it.ObjectLeaveEvent.type,this),this.viewer.addEventListener(it.ReadyEvent.type,this,{once:!0})}destroy(){this.clearMarkers(!1),this.viewer.unobserveObjects(Zt),this.viewer.removeEventListener(it.ClickEvent.type,this),this.viewer.removeEventListener(it.DoubleClickEvent.type,this),this.viewer.removeEventListener(it.RenderEvent.type,this),this.viewer.removeEventListener(it.ObjectEnterEvent.type,this),this.viewer.removeEventListener(it.ObjectHoverEvent.type,this),this.viewer.removeEventListener(it.ObjectLeaveEvent.type,this),this.viewer.removeEventListener(it.ReadyEvent.type,this),this.css3DContainer.destroy(),this.viewer.container.removeChild(this.container),super.destroy()}handleEvent(e){var t;switch(e.type){case it.ReadyEvent.type:this.config.markers&&(this.setMarkers(this.config.markers),delete this.config.markers);break;case it.RenderEvent.type:this.renderMarkers();break;case it.ClickEvent.type:this.__onClick(e,!1);break;case it.DoubleClickEvent.type:this.__onClick(e,!0);break;case it.ObjectEnterEvent.type:case it.ObjectLeaveEvent.type:case it.ObjectHoverEvent.type:if(e.userDataKey===Zt){const s=e.originalEvent,o=e.object.userData[Zt];switch(e.type){case it.ObjectEnterEvent.type:(t=o.config.style)!=null&&t.cursor?this.viewer.setCursor(o.config.style.cursor):(o.config.tooltip||o.config.content)&&this.viewer.setCursor("pointer"),this.__onEnterMarker(s,o);break;case it.ObjectLeaveEvent.type:this.viewer.setCursor(null),this.__onLeaveMarker(o);break;case it.ObjectHoverEvent.type:this.__onHoverMarker(s,o);break}}break;case"mouseenter":{const s=this.__getTargetMarker(lt.getEventTarget(e));this.__onEnterMarker(e,s);break}case"mouseleave":{const s=this.__getTargetMarker(lt.getEventTarget(e));this.__onLeaveMarker(s);break}case"mousemove":{const s=this.__getTargetMarker(lt.getEventTarget(e),!0);this.__onHoverMarker(e,s);break}}}toggleAllMarkers(){this.state.allVisible?this.hideAllMarkers():this.showAllMarkers()}showAllMarkers(){this.state.allVisible=!0,Object.values(this.markers).forEach(e=>{e.config.visible=!0}),this.renderMarkers(),this.dispatchEvent(new Qa)}hideAllMarkers(){this.state.allVisible=!1,Object.values(this.markers).forEach(e=>{e.config.visible=!1}),this.renderMarkers(),this.dispatchEvent(new ja)}toggleAllTooltips(){this.state.showAllTooltips?this.hideAllTooltips():this.showAllTooltips()}showAllTooltips(){this.state.showAllTooltips=!0,Object.values(this.markers).forEach(e=>{e.state.staticTooltip=!0,e.showTooltip()})}hideAllTooltips(){this.state.showAllTooltips=!1,Object.values(this.markers).forEach(e=>{e.state.staticTooltip=!1,e.hideTooltip()})}getNbMarkers(){return Object.keys(this.markers).length}getMarkers(){return Object.values(this.markers)}addMarker(e,t=!0){if(this.markers[e.id])throw new ot(`marker "${e.id}" already exists`);const s=new(KR(e))(this.viewer,this,e);s.isPoly()?this.svgContainer.appendChild(s.domElement):s.isCss3d()?this.css3DContainer.addObject(s):s.is3d()?this.viewer.renderer.addObject(s.threeElement):this.container.appendChild(s.domElement),this.markers[s.id]=s,this.state.showAllTooltips&&(s.state.staticTooltip=!0),t&&this.__afterChangeMarkers()}getMarker(e){const t=typeof e=="object"?e.id:e;if(!this.markers[t])throw new ot(`cannot find marker "${t}"`);return this.markers[t]}getCurrentMarker(){return this.state.currentMarker}updateMarker(e,t=!0){var o;const s=this.getMarker(e.id);s.update(e),t&&(this.__afterChangeMarkers(),(s===this.state.hoveringMarker&&((o=s.config.tooltip)==null?void 0:o.trigger)==="hover"||s.state.staticTooltip)&&s.showTooltip(this.state.lastClientX,this.state.lastClientY,!0))}removeMarker(e,t=!0){const s=this.getMarker(e);s.isPoly()?this.svgContainer.removeChild(s.domElement):s.isCss3d()?this.css3DContainer.removeObject(s):s.is3d()?this.viewer.renderer.removeObject(s.threeElement):this.container.removeChild(s.domElement),this.state.hoveringMarker===s&&(this.state.hoveringMarker=null),this.state.currentMarker===s&&(this.state.currentMarker=null),s.destroy(),delete this.markers[s.id],t&&this.__afterChangeMarkers()}removeMarkers(e,t=!0){e.forEach(s=>this.removeMarker(s,!1)),t&&this.__afterChangeMarkers()}setMarkers(e,t=!0){this.clearMarkers(!1),e==null||e.forEach(s=>{this.addMarker(s,!1)}),t&&this.__afterChangeMarkers()}clearMarkers(e=!0){Object.keys(this.markers).forEach(t=>{this.removeMarker(t,!1)}),e&&this.__afterChangeMarkers()}gotoMarker(e,t=this.config.gotoMarkerSpeed){const s=this.getMarker(e);return t?this.viewer.animate({...s.state.position,zoom:s.config.zoomLvl,speed:t}).then(()=>{this.dispatchEvent(new Wf(s))}):(this.viewer.rotate(s.state.position),lt.isNil(s.config.zoomLvl)||this.viewer.zoom(s.config.zoomLvl),this.dispatchEvent(new Wf(s)),Promise.resolve())}hideMarker(e){this.toggleMarker(e,!1)}showMarker(e){this.toggleMarker(e,!0)}showMarkerTooltip(e){const t=this.getMarker(e);t.state.staticTooltip=!0,t.showTooltip()}hideMarkerTooltip(e){const t=this.getMarker(e);t.state.staticTooltip=!1,t.hideTooltip()}toggleMarker(e,t){const s=this.getMarker(e);s.config.visible=lt.isNil(t)?!s.config.visible:t,this.renderMarkers()}showMarkerPanel(e){const t=this.getMarker(e);t.config.content?this.viewer.panel.show({id:Ua,content:t.config.content}):this.hideMarkerPanel()}hideMarkerPanel(){this.viewer.panel.hide(Ua)}toggleMarkersList(){this.viewer.panel.isVisible(Lo)?this.hideMarkersList():this.showMarkersList()}showMarkersList(){let e=[];Object.values(this.markers).forEach(s=>{s.config.visible&&!s.config.hideList&&e.push(s)});const t=new Ky(e);this.dispatchEvent(t),e=t.markers,this.viewer.panel.show({id:Lo,content:PR(e,this.viewer.config.lang[ol.id]),noMargin:!0,clickHandler:s=>{const o=lt.getClosest(s,".psv-panel-menu-item"),l=o?o.dataset[Zt]:void 0;if(l){const u=this.getMarker(l);this.dispatchEvent(new Fy(u)),this.gotoMarker(u.id),this.hideMarkersList()}}})}hideMarkersList(){this.viewer.panel.hide(Lo)}renderMarkers(){if(this.state.needsReRender){this.state.needsReRender=!1;return}const e=this.viewer.getZoomLevel(),t=this.viewer.getPosition(),s=this.state.hoveringMarker;Object.values(this.markers).forEach(o=>{let l=o.config.visible,u=null;l&&(u=o.render({viewerPosition:t,zoomLevel:e,hoveringMarker:s}),l=!!u);const h=o.state.visible!==l;o.state.visible=l,o.state.position2D=u,o.domElement&&lt.toggleClass(o.domElement,"psv-marker--visible",l),l?o.state.staticTooltip?o.showTooltip():o!==this.state.hoveringMarker&&o.hideTooltip():o.hideTooltip(),h&&(this.dispatchEvent(new My(o,l)),(o.is3d()||o.isCss3d())&&(this.state.needsReRender=!0))}),this.state.needsReRender&&this.viewer.needsUpdate()}__getTargetMarker(e,t=!1){if(e instanceof Node){const s=t?lt.getClosest(e,".psv-marker"):e;return s?s[Zt]:void 0}else return Array.isArray(e)?e.map(s=>s.userData[Zt]).filter(s=>!!s).sort((s,o)=>o.config.zIndex-s.config.zIndex)[0]:null}__onEnterMarker(e,t){var s;t&&(this.state.hoveringMarker=t,this.state.lastClientX=e.clientX,this.state.lastClientY=e.clientY,this.dispatchEvent(new Ly(t)),t instanceof hu&&t.applyScale({zoomLevel:this.viewer.getZoomLevel(),viewerPosition:this.viewer.getPosition(),mouseover:!0}),!t.state.staticTooltip&&((s=t.config.tooltip)==null?void 0:s.trigger)==="hover"&&t.showTooltip(e.clientX,e.clientY))}__onLeaveMarker(e){var t;e&&(this.dispatchEvent(new Ay(e)),e instanceof hu&&e.applyScale({zoomLevel:this.viewer.getZoomLevel(),viewerPosition:this.viewer.getPosition(),mouseover:!1}),this.state.hoveringMarker=null,!e.state.staticTooltip&&((t=e.config.tooltip)==null?void 0:t.trigger)==="hover"?e.hideTooltip():e.state.staticTooltip&&e.showTooltip())}__onHoverMarker(e,t){var s;t&&(this.state.lastClientX=e.clientX,this.state.lastClientY=e.clientY,(t.isPoly()||t.is3d()||t.isCss3d())&&((s=t.config.tooltip)==null?void 0:s.trigger)==="hover"&&t.showTooltip(e.clientX,e.clientY))}__onClick(e,t){var u,h;const s=this.__getTargetMarker(e.data.objects),l=this.__getTargetMarker(e.data.target,!0)||s;this.state.currentMarker&&this.state.currentMarker!==l&&(this.dispatchEvent(new By(this.state.currentMarker)),this.viewer.panel.hide(Ua),!this.state.showAllTooltips&&((u=this.state.currentMarker.config.tooltip)==null?void 0:u.trigger)==="click"&&this.hideMarkerTooltip(this.state.currentMarker.id),this.state.currentMarker=null),l&&(this.state.currentMarker=l,this.dispatchEvent(new Ny(l,t,e.data.rightclick)),this.config.clickEventOnMarker?e.data.marker=l:e.stopImmediatePropagation(),this.markers[l.id]&&!e.data.rightclick&&(((h=l.config.tooltip)==null?void 0:h.trigger)==="click"?l.tooltip?this.hideMarkerTooltip(l.id):this.showMarkerTooltip(l.id):this.showMarkerPanel(l.id)))}__afterChangeMarkers(){this.__refreshUi(),this.__checkObjectsObserver(),this.viewer.needsUpdate(),this.dispatchEvent(new Xy(this.getMarkers()))}__refreshUi(){var t,s;const e=Object.values(this.markers).filter(o=>!o.config.hideList).length;e===0?(this.viewer.panel.hide(Ua),this.viewer.panel.hide(Lo)):this.viewer.panel.isVisible(Lo)?this.showMarkersList():this.viewer.panel.isVisible(Ua)&&(this.state.currentMarker?this.showMarkerPanel(this.state.currentMarker.id):this.viewer.panel.hide()),(t=this.viewer.navbar.getButton(ol.id,!1))==null||t.toggle(e>0),(s=this.viewer.navbar.getButton(bu.id,!1))==null||s.toggle(e>0)}__checkObjectsObserver(){Object.values(this.markers).some(t=>t.is3d())?this.viewer.observeObjects(Zt):this.viewer.unobserveObjects(Zt)}};pl.id="markers";pl.VERSION="5.15.1";pl.configParser=ZR;pl.readonlyOptions=["markers"];var E0=pl;Bi.lang[ol.id]="Markers";Bi.lang[bu.id]="Markers list";wu(ol,"caption:left");wu(bu,"caption:left");/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jR=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),tE=(...n)=>n.filter((e,t,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var QR={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JR=bt.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:s,className:o="",children:l,iconNode:u,...h},f)=>bt.createElement("svg",{ref:f,...QR,width:e,height:e,stroke:n,strokeWidth:s?Number(t)*24/Number(e):t,className:tE("lucide",o),...h},[...u.map(([p,v])=>bt.createElement(p,v)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rr=(n,e)=>{const t=bt.forwardRef(({className:s,...o},l)=>bt.createElement(JR,{ref:l,iconNode:e,className:tE(`lucide-${jR(n)}`,s),...o}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e3=Rr("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t3=Rr("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n3=Rr("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i3=Rr("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r3=Rr("MessageCircle",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s3=Rr("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o3=Rr("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a3=Rr("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l3=Rr("Share2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]);function c3(n){if(n!=null&&n.logoText)return String(n.logoText).trim().slice(0,4).toUpperCase();const e=String((n==null?void 0:n.clientName)||"").trim().split(/\s+/).filter(Boolean);return e.every(s=>/^[A-Za-z0-9]+$/.test(s))&&e.length>=2?`${e[0][0]}${e[1][0]}`.toUpperCase():"360°"}function ts(n){return Number(n||0)*Math.PI/180}function u3(){const n=bt.useRef(null),e=bt.useRef(null),t=bt.useRef(null),s=bt.useRef(null),o=bt.useRef(null),l=bt.useRef(null),[u,h]=bt.useState(null),[f,p]=bt.useState(""),[v,x]=bt.useState(""),[g,E]=bt.useState(""),[T,C]=bt.useState(!0),[_,y]=bt.useState(""),[U,F]=bt.useState(!1),[A,D]=bt.useState(!1),[P,O]=bt.useState(""),[M,L]=bt.useState(!1),V=bt.useCallback(re=>{O(re),l.current&&clearTimeout(l.current),l.current=setTimeout(()=>O(""),2600)},[]);bt.useEffect(()=>{fetch("./catalog.json",{cache:"no-store"}).then(re=>{if(!re.ok)throw new Error(`HTTP ${re.status}`);return re.json()}).then(re=>{if(!re.rooms||re.rooms.length===0)throw new Error("لا توجد غرف متاحة للعرض حالياً.");document.title=`${re.clientName} — معاينة ورق الحائط 360°`;const Ce=document.documentElement;re.brandColor&&Ce.style.setProperty("--brand",re.brandColor),re.secondaryColor&&Ce.style.setProperty("--secondary",re.secondaryColor);const Te=new URLSearchParams(window.location.search),ee=Te.get("room"),ge=Te.get("design"),pe=re.rooms.find(qe=>qe.id===ee)||re.rooms[0],Oe=pe.designs.find(qe=>qe.code.toLowerCase()===String(ge||"").toLowerCase())||pe.designs[0];h(re),x(pe.id),E(Oe.code)}).catch(re=>{p(`تعذّر تحميل بيانات العرض: ${re.message}`)})},[]);const z=!!(u&&u.rooms.length>=2),K=!!(u&&u.whatsappEnabled&&u.whatsappNumber),q=bt.useMemo(()=>u?u.rooms.find(re=>re.id===v)||u.rooms[0]:null,[u,v]),de=bt.useMemo(()=>q?q.designs.find(re=>re.code===g)||q.designs[0]:null,[q,g]),j=bt.useMemo(()=>{if(!q)return[];const re=_.trim().toLowerCase();return re?q.designs.filter(Ce=>Ce.code.toLowerCase().includes(re)||String(Ce.label||"").toLowerCase().includes(re)):q.designs},[q,_]);bt.useEffect(()=>{if(!u||!q||!de)return;const re=new URL(window.location.href);z?re.searchParams.set("room",q.id):re.searchParams.delete("room"),re.searchParams.set("design",de.code),window.history.replaceState({},"",re.toString())},[u,q,de,z]);const ue=bt.useCallback(re=>{const Ce=s.current;Ce&&(Ce.clearMarkers(),!(!z||!re||!Array.isArray(re.hotspots))&&re.hotspots.forEach((Te,ee)=>{if(!Te.targetRoomId)return;const ge=u==null?void 0:u.rooms.find(pe=>pe.id===Te.targetRoomId);ge&&Ce.addMarker({id:`hotspot-${ee}-${Te.targetRoomId}`,position:{yaw:ts(Te.yaw),pitch:ts(Te.pitch)},html:`<div class="room-hotspot">← ${Te.label||ge.nameAr}</div>`,anchor:"center center",data:{targetRoomId:Te.targetRoomId}})}))},[u,z]);bt.useEffect(()=>{if(!u||!q||!de||!n.current||e.current)return;const re=new mR({container:n.current,panorama:de.panorama,defaultYaw:ts(q.defaultYaw),defaultPitch:ts(q.defaultPitch),defaultZoomLvl:q.defaultZoom??35,minFov:30,maxFov:95,touchmoveTwoFingers:!1,mousewheelCtrlKey:!1,navbar:!1,plugins:[[p0,{absolutePosition:!1,moveMode:"smooth"}],[E0,{markers:[]}]]}),Ce=re.getPlugin(p0),Te=re.getPlugin(E0);return re.addEventListener("ready",()=>{L(!0),o.current=q.id,ue(q)}),Te.addEventListener("select-marker",({marker:ee})=>{var pe;const ge=(pe=ee==null?void 0:ee.data)==null?void 0:pe.targetRoomId;ge&&x(ge)}),e.current=re,t.current=Ce,s.current=Te,()=>{re.destroy(),e.current=null,t.current=null,s.current=null,o.current=null}},[u]),bt.useEffect(()=>{const re=e.current;if(!re||!M||!q||!de)return;const Ce=o.current===q.id,Te=de.panorama;if(Ce){const ee=re.getPosition(),ge=re.getZoomLevel();re.setPanorama(Te,{position:{yaw:ee.yaw,pitch:ee.pitch},zoom:ge,transition:{effect:"fade",speed:600},showLoader:!1})}else o.current=q.id,re.setPanorama(Te,{position:{yaw:ts(q.defaultYaw),pitch:ts(q.defaultPitch)},zoom:q.defaultZoom??35,transition:{effect:"fade",speed:700},showLoader:!1}).then(()=>ue(q))},[q,de,M,ue]),bt.useEffect(()=>{const re=()=>D(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",re),()=>document.removeEventListener("fullscreenchange",re)},[]);const Z=re=>{if(!u||re===v)return;const Ce=u.rooms.find(ee=>ee.id===re);if(!Ce)return;x(re);const Te=Ce.designs.find(ee=>ee.code.toLowerCase()===g.toLowerCase());E(Te?Te.code:Ce.designs[0].code)},X=()=>{const re=e.current;!re||!q||re.animate({yaw:ts(q.defaultYaw),pitch:ts(q.defaultPitch),zoom:q.defaultZoom??25,speed:650})},le=async()=>{const re=t.current;if(re){if(U){re.stop(),F(!1),V("تم إيقاف وضع الجيروسكوب");return}try{if(typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function"&&await DeviceOrientationEvent.requestPermission()!=="granted"){V("يرجى السماح بالوصول لحساس الحركة لتفعيل الجيروسكوب");return}if(!await re.isSupported()){V("الجيروسكوب متاح على أجهزة الجوال فقط");return}await re.start(),F(!0),V("تم تفعيل الجيروسكوب — حرّك جهازك للتجول")}catch{V("تعذّر تفعيل الجيروسكوب على هذا الجهاز")}}},ce=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{V("وضع ملء الشاشة غير مدعوم هنا")}},N=async()=>{const re=window.location.href;try{await navigator.clipboard.writeText(re),V("تم نسخ رابط التصميم المباشر")}catch{V("يمكنك نسخ الرابط مباشرة من شريط العنوان")}},Q=bt.useMemo(()=>{if(!K||!q||!de)return"";const re=u.whatsappNumber.replace(/[^\d]/g,""),Ce=`مرحباً، أرغب بالاستفسار عن ورق الحائط:
• الغرفة: ${q.nameAr}
• كود التصميم: ${de.code}
• الرابط المباشر: ${window.location.href}`;return`https://wa.me/${re}?text=${encodeURIComponent(Ce)}`},[K,u,q,de]);return f?je.jsxs("div",{className:"state-overlay",children:[je.jsx("h2",{style:{fontSize:20,fontWeight:800},children:"تعذّر تشغيل العرض التفاعلي"}),je.jsx("p",{style:{color:"var(--text-muted)",maxWidth:420},children:f})]}):je.jsxs("div",{className:"app-shell",children:[je.jsx("div",{ref:n,className:"viewer-canvas"}),(!u||!M)&&je.jsxs("div",{className:"state-overlay",children:[je.jsx("div",{className:"spinner"}),je.jsx("div",{style:{fontSize:16,fontWeight:700},children:u?`جارٍ تحميل عرض ${u.clientName} 360°...`:"جارٍ تجهيز الكتالوج..."})]}),u&&q&&de&&je.jsxs(je.Fragment,{children:[je.jsxs("header",{className:"top-bar",children:[je.jsxs("div",{className:"brand-card glass",children:[je.jsx("div",{className:"brand-badge","aria-hidden":"true",children:c3(u)}),je.jsxs("div",{className:"brand-meta",children:[je.jsx("div",{className:"brand-title",children:u.clientName}),je.jsxs("div",{className:"brand-subtitle",children:[je.jsx("span",{className:"brand-dot"}),je.jsx("span",{children:q.nameAr}),je.jsx("span",{children:"•"}),je.jsx("span",{children:de.code})]})]})]}),z&&je.jsx("nav",{className:"room-switcher glass","aria-label":"تبديل الغرف",children:u.rooms.map(re=>je.jsx("button",{type:"button",className:`room-pill ${re.id===q.id?"active":""}`,onClick:()=>Z(re.id),children:re.nameAr},re.id))}),je.jsxs("div",{className:"actions-cluster",children:[je.jsx("button",{type:"button",className:`icon-btn ${U?"active":""}`,onClick:le,title:"تفعيل الجيروسكوب","aria-label":"تفعيل الجيروسكوب",children:je.jsx(n3,{size:19})}),je.jsx("button",{type:"button",className:"icon-btn",onClick:X,title:"العودة للحائط الرئيسي","aria-label":"العودة للحائط الرئيسي",children:je.jsx(o3,{size:18})}),je.jsx("button",{type:"button",className:"icon-btn",onClick:N,title:"نسخ الرابط المباشر","aria-label":"نسخ الرابط المباشر",children:je.jsx(l3,{size:18})}),je.jsx("button",{type:"button",className:"icon-btn",onClick:ce,title:A?"إنهاء ملء الشاشة":"ملء الشاشة","aria-label":A?"إنهاء ملء الشاشة":"ملء الشاشة",children:A?je.jsx(s3,{size:18}):je.jsx(i3,{size:18})})]})]}),P&&je.jsx("div",{className:"toast",children:P}),je.jsxs("section",{className:"drawer-wrapper","aria-label":"كتالوج التصاميم",children:[je.jsxs("div",{className:"drawer-toolbar",children:[je.jsxs("button",{type:"button",className:"drawer-toggle glass",onClick:()=>C(re=>!re),children:[T?je.jsx(e3,{size:17}):je.jsx(t3,{size:17}),je.jsx("span",{children:"كتالوج التصاميم"}),je.jsx("span",{className:"count-pill",children:q.designs.length})]}),K&&je.jsxs("a",{href:Q,target:"_blank",rel:"noopener noreferrer",className:"whatsapp-btn",children:[je.jsx(r3,{size:17}),je.jsx("span",{children:"اطلب عبر واتساب"})]})]}),T&&je.jsxs("div",{className:"catalog-panel glass",children:[je.jsxs("div",{className:"catalog-header",children:[je.jsxs("div",{className:"active-design-info",children:[je.jsx("span",{className:"code-chip",children:de.code}),je.jsxs("span",{className:"active-design-detail",children:[u.panelSizeMeters?`مقاس اللوح: ${u.panelSizeMeters.width} × ${u.panelSizeMeters.height} م`:q.nameAr,q.wallDimensions?` • عرض الحائط: ${q.wallDimensions.totalWidth} م`:""]})]}),q.designs.length>1&&je.jsxs("div",{className:"search-box",children:[je.jsx(a3,{size:15,className:"search-icon"}),je.jsx("input",{type:"text",className:"search-input",placeholder:"ابحث بكود التصميم...",value:_,onChange:re=>y(re.target.value)})]})]}),je.jsx("div",{className:"thumbs-strip",children:j.length>0?j.map(re=>{const Ce=re.code===de.code;return je.jsxs("button",{type:"button",className:`thumb-card ${Ce?"active":""}`,onClick:()=>E(re.code),children:[je.jsx("div",{className:"thumb-img-wrap",children:je.jsx("img",{src:re.thumbnail,alt:re.label||re.code,className:"thumb-img",loading:"lazy"})}),je.jsx("span",{className:"thumb-code",children:re.code})]},re.code)}):je.jsxs("div",{className:"empty-state",children:["لا توجد نتائج مطابقة لـ «",_,"»"]})})]})]})]})]})}WS.createRoot(document.getElementById("root")).render(je.jsx(kS.StrictMode,{children:je.jsx(u3,{})}));
