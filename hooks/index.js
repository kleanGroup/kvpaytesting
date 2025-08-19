'use strict';

const { getAllowedDomains } = require('../helpers/allowed-domains');
const { getExcludeRoutes } = require('../helpers/exclude-routes');

async function myOnSendHandler(req, reply, payload) {
    try {
        let data;
        if (typeof payload === 'string') {
            data = JSON.parse(payload);
        } else if (typeof payload === 'object') {
            data = payload;
        }
        const wrappedPayload = { data };
        return JSON.stringify(wrappedPayload);
    } catch (err) {
        console.error('Error parsing response payload:', err);
        return typeof payload === 'string' ? JSON.stringify({ data: payload }) : payload;
    }
}

function onSendHandler(fastify) {
    fastify.addHook('onSend', myOnSendHandler);
}

function onValidateAllowedDomains(fastify) {
    fastify.addHook('preHandler', async ({ headers, routerPath }, reply) => {
        if (getExcludeRoutes().includes(routerPath)) {
            return;
        }
        const origin = headers.origin;
        if (!origin || !getAllowedDomains().includes(origin)) {
            reply.code(403).send({ error: 'Forbidden. The domain is not in the whitelist.' });
        }
    });
}

module.exports = { onSendHandler, onValidateAllowedDomains };