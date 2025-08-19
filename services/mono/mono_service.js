const axios = require('axios');
const querystring = require('node:querystring');
const schemas = require('./schemas');
const { getDocumentTypes } = require('../../helpers/document_types');
const { classException } = require('../../helpers/throw_functions');
const { isValidPaymentId, verifySignature } = require('../../helpers/mono_const');
class monoApiService {

    constructor(prisma, apiUrl, apiAuth, apiVersion = '/v1/') {
        const apiUrlEnv = process.env.MONO_URL;
        const apiAuthEnv = process.env.MONO_AUTH;
        this.apiUrl = apiUrl || apiUrlEnv;
        this.apiAuth = apiAuth || apiAuthEnv;
        this.apiVersion = apiVersion;
        this.prisma = prisma;
    }

    async create_collection_link(bodyData) {
       
        const valid = schemas.createLinkBodySchema(bodyData);
        if (!valid) {
            throw classException(schemas.createLinkBodySchema.errors, 400);
        }
        
        const options = {
            method: 'POST',
            url: `${this.apiUrl}${this.apiVersion}collection_links`,
            headers: {
                accept: 'application/json',
                'content-type': 'application/json',
                authorization: this.apiAuth
            },
            data: bodyData
        };
       /*  console.log('`${this.apiUrl}${this.apiVersion}collection_links`',`${this.apiUrl}${this.apiVersion}collection_links`)
        console.log('create_collection_link bodyData',bodyData) */
        
        try {
            const response = await axios.request(options);
            const res = response.data;
            let result;
           
           
            if (response.status === 201) {
                result = await this.prisma.Payment.create({
                    data: {
                        payment_id: res.id,
                        external_id: res.external_id,
                        timestamp: res.inserted_at,
                        rawData: res,
                        link: res.link,
                        state: '',
                    }
                });
            } else {
                throw classException(res.errors, response.status);
            }

            return result;
        } catch (error) {
            if (error.code && error.message) {
                throw error;
            }
            throw classException(error, 500);
        }
    }

    async get_collection_links({ page_number = 1, page_size = 10, enabled = 'true', document_type = 'CC', document_number, sort_field = 'inserted_at', sort_type = 'desc' }) {
        if (typeof enabled !== 'string' || (enabled !== 'true' && enabled !== 'false')) {
            throw classException('Invalid enabled value', 400);
        }
        if (!getDocumentTypes.includes(document_type)) {
            throw classException('Invalid document_type', 400);
        }

        let url = `${this.apiUrl}${this.apiVersion}collection_links?` +
            querystring.stringify({
                page_number,
                page_size,
                enabled
            });
        if (document_number) {
            url += `&payer[document][number]=${document_number}&payer[document][type]=${document_type}`;
        }
        // sort
        url += `&sort[field]=${sort_field}&sort[type]=${sort_type}`;

        const options = {
            method: 'GET',
            url,
            headers: {
                accept: 'application/json',
                authorization: this.apiAuth,
            },
        };

        try {
            const response = await axios.request(options);
            return response.data;
        } catch (error) {
            if (error.code && error.message) {
                throw error;
            }
            throw classException(error, 500);
        }
    }

    async get_collection_link_by_id(payment_id) {
        if (!isValidPaymentId(payment_id) || typeof payment_id !== 'string') {
            throw classException('Invalid payment_id value', 400);
        }

        let url = `${this.apiUrl}${this.apiVersion}collection_links/${payment_id}`;
        const options = {
            method: 'GET',
            url,
            headers: {
                accept: 'application/json',
                authorization: this.apiAuth,
            },
        };

        try {
            const response = await axios.request(options);
            const res = response.data;
            if (response.status === 200) {
                this.prisma.Payment.upsert({
                    where: {
                        payment_id: payment_id,
                    },
                    update: {
                        rawData: res,
                    },
                    create: {
                        payment_id: res.id,
                        external_id: res.external_id,
                        timestamp: res.inserted_at,
                        rawData: res,
                        link: res.link,
                        state: '',
                    },
                }).then(() => { });
                return res;
            } else {
                throw classException(res.errors, response.status);
            }
        } catch (error) {
            if (error.code && error.message) {
                throw error;
            }
            throw classException(error, 500);
        }
    }

    async save_collection_link_result(bodyData, monoSignature) {
        if (!bodyData) {
            throw classException('Please provide a valid request body as it cannot be empty.', 400);
        };
        const isSignatureValid = verifySignature(monoSignature, bodyData);
        if (!isSignatureValid) {
            throw classException('The signature is invalid', 400);
        }

        try {
            const getPayment = await this.prisma.Payment.findUnique({
                where: {
                    payment_id: bodyData.event.data.collection_link_id,
                },
            })
            if (!getPayment) {
                throw classException('payment_id cannot be empty.', 400);
            }
            const newPaymentAttempt = {
                paymentId: getPayment.id,
                rawData: bodyData
            };
            this.prisma.paymentAttempts.create({
                data: newPaymentAttempt,
            }).then(() => { });

            this.prisma.Payment.update({
                where: {
                    payment_id: bodyData.event.data.collection_link_id,
                },
                data: {
                    state: bodyData.event.data.state,
                },
            }).then(() => { });

            return { result: "done" };
        } catch (error) {
            if (error.code && error.message) {
                throw error;
            }
            throw classException(error, 500);
        }
    }
}

module.exports = monoApiService;