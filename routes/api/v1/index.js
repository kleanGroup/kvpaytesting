'use strict'

require('dotenv').config();
const monoApiService = require('../../../services/mono/mono_service');
const paymentService = require('../../../services/payment_service');

module.exports = async function (fastify, opts) {
  var monoSvc = new monoApiService(fastify.prisma);
  var paymentSvc = new paymentService(fastify.prisma);
  // webhooks
  fastify.post('/link_payment_webhook', async (request, reply) => {
    try {
      const monoSignature = request.headers['mono-signature'];
      const data = await monoSvc.save_collection_link_result(request.body, monoSignature);
      reply.status(200).send(data);
    } catch (error) {
      request.log.error(error.message);
      reply.status(error.code).send(error.message);
    }
  });
  
  fastify.get('/collection_links/:paymentId?', {
    onRequest: [fastify.authenticate]
  }, async (request, reply) => {
    try {
      const { paymentId } = request.params;
      const data = paymentId ? await monoSvc.get_collection_link_by_id(paymentId) : await monoSvc.get_collection_links(request.query);
      reply.status(200).send(data);
    } catch (error) {
      request.log.error(error.message);
      reply.status(error.code).send(error.message);
    }
  });

  fastify.post('/create_collection_link', {
    onRequest: [fastify.authenticate]
  }, async (request, reply) => {
    try {
      const data = await monoSvc.create_collection_link(request.body);
      reply.status(201).send(data);
    } catch (error) {
      request.log.error(error.message);
      reply.status(error.code).send(error.message);
    }
  });

  fastify.get('/payment/:field/:value', {
    onRequest: [fastify.authenticate]
  }, async (request, reply) => {
    try {
      let { field, value, skip = 0, take = 10, orderBy = { id: 'asc' } } = request.query;
      skip = parseInt(skip, 10);
      take = parseInt(take, 10);
      const data = await paymentSvc.get_payment_by_field_and_value(field, value, skip, take, orderBy);
      reply.status(200).send(data);
    } catch (error) {
      request.log.error(error.message);
      reply.status(error.code).send(error.message);
    }
  });
}
