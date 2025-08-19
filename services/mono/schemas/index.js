const createLinkBodySchema = require('./create_link_body');
const Ajv = require('ajv');
const addFormats = require("ajv-formats");

const ajv = new Ajv({ allErrors: true, allowDate: true, timestamp: "string", parseDate: true });
addFormats(ajv);

const schemas = {
    createLinkBodySchema: createLinkBodySchema(ajv)
};

module.exports = schemas;