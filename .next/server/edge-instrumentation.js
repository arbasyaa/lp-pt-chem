// runtime can't be in strict mode because a global variable is assign and maybe created.
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(self["webpackChunk_N_E"] = self["webpackChunk_N_E"] || []).push([["instrumentation"],{

/***/ "(instrument)/./instrumentation.ts":
/*!****************************!*\
  !*** ./instrumentation.ts ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   register: () => (/* binding */ register)\n/* harmony export */ });\nasync function register() {\n    const globalWithStorage = globalThis;\n    const storage = globalWithStorage.localStorage;\n    if (storage && typeof storage.getItem !== \"function\") {\n        try {\n            delete globalWithStorage.localStorage;\n        } catch  {\n            globalWithStorage.localStorage = undefined;\n        }\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGluc3RydW1lbnQpLy4vaW5zdHJ1bWVudGF0aW9uLnRzIiwibWFwcGluZ3MiOiI7Ozs7QUFBTyxlQUFlQTtJQUNwQixNQUFNQyxvQkFBb0JDO0lBQzFCLE1BQU1DLFVBQVVGLGtCQUFrQkcsWUFBWTtJQUU5QyxJQUFJRCxXQUFXLE9BQU9BLFFBQVFFLE9BQU8sS0FBSyxZQUFZO1FBQ3BELElBQUk7WUFDRixPQUFPSixrQkFBa0JHLFlBQVk7UUFDdkMsRUFBRSxPQUFNO1lBQ05ILGtCQUFrQkcsWUFBWSxHQUFHRTtRQUNuQztJQUNGO0FBQ0YiLCJzb3VyY2VzIjpbIi9ob21lL2FyYmFzeWEvQ29kZS9scC1wdGNoZW0vcm9vdC9pbnN0cnVtZW50YXRpb24udHMiXSwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJlZ2lzdGVyKCkge1xuICBjb25zdCBnbG9iYWxXaXRoU3RvcmFnZSA9IGdsb2JhbFRoaXMgYXMgYW55O1xuICBjb25zdCBzdG9yYWdlID0gZ2xvYmFsV2l0aFN0b3JhZ2UubG9jYWxTdG9yYWdlIGFzIHsgZ2V0SXRlbT86IHVua25vd24gfSB8IHVuZGVmaW5lZDtcblxuICBpZiAoc3RvcmFnZSAmJiB0eXBlb2Ygc3RvcmFnZS5nZXRJdGVtICE9PSBcImZ1bmN0aW9uXCIpIHtcbiAgICB0cnkge1xuICAgICAgZGVsZXRlIGdsb2JhbFdpdGhTdG9yYWdlLmxvY2FsU3RvcmFnZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGdsb2JhbFdpdGhTdG9yYWdlLmxvY2FsU3RvcmFnZSA9IHVuZGVmaW5lZDtcbiAgICB9XG4gIH1cbn1cbiJdLCJuYW1lcyI6WyJyZWdpc3RlciIsImdsb2JhbFdpdGhTdG9yYWdlIiwiZ2xvYmFsVGhpcyIsInN0b3JhZ2UiLCJsb2NhbFN0b3JhZ2UiLCJnZXRJdGVtIiwidW5kZWZpbmVkIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(instrument)/./instrumentation.ts\n");

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ var __webpack_exports__ = (__webpack_exec__("(instrument)/./instrumentation.ts"));
/******/ (_ENTRIES = typeof _ENTRIES === "undefined" ? {} : _ENTRIES).middleware_instrumentation = __webpack_exports__;
/******/ }
]);