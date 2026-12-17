"use strict";

module.exports = function (Handlebars) {

  Handlebars.registerHelper('avatar', function(options) {
    // If this context already has avatar properties, use them
    if (this.mugshot || this.size || this.status || this.title) {
      return options.fn(this);
    }
    
    // Otherwise, if there's an avatar property, use that
    if (this.avatar) {
      return options.fn(this.avatar);
    }
    
    // Fallback to a default avatar if nothing is provided
    const defaultAvatar = {
      mugshot: "../../images/mug-shots/astronaut-mugshot-001.jpg",
      size: 32,
      status: "online",
      title: "Online"
    };
    
    return options.fn(defaultAvatar);
  });

  Handlebars.registerHelper('seoTitle', function (value) {

    if (value) {

      let seoJunks = value.split('-');
      let seoTitle = "";

      if (seoJunks.length > 1) {

        let firstEntry = seoJunks.shift();

        let seoTitle = firstEntry.charAt(0).toUpperCase() + firstEntry.slice(1) + ' - ';

        seoJunks.forEach(element => {

          seoTitle += ' ' + element.charAt(0).toUpperCase() + element.slice(1).toLowerCase();

        });

        return seoTitle + " - ";

      }
      // let seoTitle = value.split('-');
      return seoTitle;
    }
  });

  Handlebars.registerHelper('h1Title', function (value) {

    if (value) {

      if (value.indexOf('pages') !== -1) {
        return "";
      }

      let seoJunks = value.split('-');
      let seoTitle = "";

      if (seoJunks.length > 1) {

        let firstEntry = seoJunks.shift();

        let seoTitle = firstEntry.charAt(0).toUpperCase() + firstEntry.slice(1) + ' - ';

        seoJunks.forEach(element => {

          seoTitle += ' ' + element.charAt(0).toUpperCase() + element.slice(1).toLowerCase();

        });

        return `<h1>${seoTitle}</h1>`;

      }
      // let seoTitle = value.split('-');
      return seoTitle;
    }
  });

  Handlebars.registerHelper('seoKeyword', function (value) {

    if (value) {

      let seoJunks = value.split('-');
      let seoTitle = "";

      if (seoJunks.length > 1) {

        let firstEntry = seoJunks.shift();

        let seoTitle = firstEntry.charAt(0).toUpperCase() + firstEntry.slice(1) + ', ';

        seoJunks.forEach(element => {

          seoTitle += element.charAt(0).toUpperCase() + element.slice(1).toLowerCase();

        });

        return seoTitle;

      }
      // let seoTitle = value.split('-');
      return seoTitle;
    }
  });

  Handlebars.registerHelper('seoDescription', function (value) {

    if (value) {

      let seoJunks = value.split('-');

      if (seoJunks.length > 1) {

        let firstEntry = seoJunks.shift();
        let componentType = firstEntry.charAt(0).toUpperCase() + firstEntry.slice(1);

        let componentName = seoJunks.map(element =>
          element.charAt(0).toUpperCase() + element.slice(1).toLowerCase()
        ).join(' ');

        return `${componentName} ${componentType}`;

      }

      return value;
    }
    return '';
  });

  Handlebars.registerHelper('dynamicPartial', function(partialName, context) {

    // console.debug('🤟🤟', partialName, context);
    // console.debug('🤟', Handlebars.partials[partialName]);

    const partial = Handlebars.partials[partialName];
  
    if (!partial) {
      return `Partial "${partialName}" not found.`;
    }
  
    // If the partial is a string, compile it first
    const template = typeof partial === "function" ? partial : Handlebars.compile(partial);
    return new Handlebars.SafeString(template(context));
  });

  // Helper to create splash card with different image and optional overrides
  Handlebars.registerHelper('splashCardWithImage', function(imageIndex, baseSplashCard, rootContext) {
    const imageMap = {
      0: '../../images/card-images/htwoo-gm-001.svg',
      1: '../../images/card-images/htwoo-gm-002.svg',
      2: '../../images/card-images/htwoo-gm-003.svg'
    };
    
    // Get the variant data if it exists
    const variants = rootContext && rootContext['splash-card-variants'] ? rootContext['splash-card-variants'] : [];
    const variant = variants[imageIndex] || {};
    
    // Create the merged card object
    const result = {
      ...baseSplashCard,
      ...variant,
      headerImage: imageMap[imageIndex] || baseSplashCard.headerImage
    };
    
    return result;
  });

};