"use strict";

// Helpers that Pattern Dump has built in and Pattern Lab doesn't. Each one is registered only where the tool
// doesn't already have a helper of that name, so Pattern Dump keeps its own and Pattern Lab gets these, which
// behave as htwoo's helpers always did there.

let lastId = ``;
let lastIdClean = -1;

module.exports = function (Handlebars) {
  const fallback = (name, fn) => {
    if (!Handlebars.helpers[name]) Handlebars.registerHelper(name, fn);
  };

  // {{id "name"}}: the id a label and its control share. Pattern Lab renders every include in one context, so the
  // name alone is the id; Pattern Dump gives each placed component its own.
  fallback('id', function (...args) {
    args.pop();
    if (args.length === 0) return this && Object.hasOwn(this, 'id') ? this.id : undefined;
    return String(args[0]);
  });

  fallback('getId', function (value) {
    lastId = `${value}-${Math.floor(Math.random(100) * 100)}`;
    lastIdClean = parseInt(lastId.split('-').pop());
    return lastId;
  });
  fallback('getLastId', function () {
    return lastId;
  });
  fallback('getLastNumericId', function () {
    return lastIdClean;
  });

  fallback('eq', function (a, b) {
    return a === b;
  });
  fallback('lt', function (a, b) {
    return a < b;
  });
  fallback('isdefined', function (value) {
    return value !== undefined;
  });
  fallback('defaultValue', function (value, defaultValue) {
    return value != null ? value : defaultValue;
  });
  fallback('ifCond', function (v1, operator, v2, options) {
    switch (operator) {
      case '&&':
        return (v1 && v2) ? options.fn(this) : options.inverse(this);
      case '||':
        return (v1 || v2) ? options.fn(this) : options.inverse(this);
      default:
        return options.inverse(this);
    }
  });
};
