const { storefront } = require('../../lib/storefront');
exports.handler = storefront(require('../../lib/newsletter').createHandlers().challenge);
