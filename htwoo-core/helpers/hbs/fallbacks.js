"use strict";

// Helpers that Pattern Dump has built in and Pattern Lab doesn't. Each one is registered only where the tool
// doesn't already have a helper of that name, so Pattern Dump keeps its own and Pattern Lab gets these.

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
};
