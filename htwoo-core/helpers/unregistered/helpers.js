"use strict";

// Helpers that no htwoo-core pattern uses, kept out of helpers/hbs so that neither Pattern Lab nor Pattern Dump nor
// the patterns package registers them. A test or a tool that needs one registers this file itself.

module.exports = function (Handlebars) {

  Handlebars.registerHelper('test', function () {
    return 'This is a test helper';
  });

  Handlebars.registerHelper('getJsonContext', function (data, options) {
    // console.debug(data, options)
    return options.fn(JSON.parse(data));
  });

  Handlebars.registerHelper('json', function (context) {
    // console.debug(context)
    return JSON.stringify(context);
  });

  Handlebars.registerHelper('default', function(value, defaultValue) {
    return value != null ? value : defaultValue;
  });

  Handlebars.registerHelper('avatarWithSize', function (size, options) {
    // If this is already an avatar object from iteration, use it
    const baseAvatar = this.mugshot ? this : (this.avatar || {});
    const sizedAvatar = Object.assign({}, baseAvatar, { size: size });
    return options.fn({ avatar: sizedAvatar });
  });

  Handlebars.registerHelper('extendObject', function (baseObject, overrides, options) {
    const extended = Object.assign({}, baseObject, overrides);
    return options.fn(extended);
  });

  Handlebars.registerHelper('repeatWithBase', function (baseData, count, options) {
    let result = '';
    for (let i = 0; i < count; i++) {
      result += options.fn(baseData);
    }
    return result;
  });

  // Helper to apply readonly/disabled states to input showcases
  Handlebars.registerHelper('inputWithState', function(inputType, state, options) {
    const globalInputs = this.input || {};
    const baseInput = globalInputs[inputType] || {};
    
    // Apply state overrides (readonly, disabled, etc.)
    const stateOverrides = state || {};
    const result = {
      ...baseInput,
      ...stateOverrides
    };
    
    return options.fn({ input: result });
  });

  // Helper to apply state to all inputs in a collection
  Handlebars.registerHelper('inputShowcase', function(showcaseType, options) {
    const globalInputs = this.input || {};
    const showcaseStates = this['input-states'] || {};
    
    const result = {};
    
    // Apply showcase states to each input type
    Object.keys(globalInputs).forEach(inputType => {
      const baseInput = globalInputs[inputType];
      const stateOverride = showcaseStates[inputType] || {};
      
      result[inputType] = {
        ...baseInput,
        ...stateOverride
      };
    });
    
    return options.fn({ input: result, 'showcase-type': showcaseType });
  });

};
