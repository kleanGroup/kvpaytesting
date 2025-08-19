const axios = require('axios');
const monoApiService = require('./mono_service');

describe('monoApiService', () => {
  let apiUrl;
  let apiAuth;
  let apiVersion;
  let service;

  jest.mock('axios');

  beforeEach(() => {
    prismaMock = {
      Payment: {
        create: jest.fn(),
        update: jest.fn(),
      },
    };
    apiUrl = 'https://api.sandbox.cuentamono.com';
    apiAuth = 'Bearer sandbox_123abc';
    apiVersion = '/v1/';
    service = new monoApiService(prismaMock, apiUrl, apiAuth, apiVersion);
  });

  afterEach(() => {
    jest.resetAllMocks();
  });


  describe('create_collection_link', () => {
    test('should create a new payment and return the result', async () => {
      const bodyData = {
        account_id: "acc_3HtVw7qYRt6hgt7eNpjkAb",
        amount: { "amount": 10000, "currency": "COP" },
        amount_validation: "free",
        expires_at: "2023-06-01T01:00:00Z",
        external_id: "abcd_37979c4d-9a6b-40de-b258-42e62f7ee4f1",
        payer: {
          document_number: "string",
          document_type: "CC",
          email: "someone@gmail.com",
          name: "string",
          note: { "editable": false, "required": false, "value": "string" },
          phone: "+573000000000"
        },
        redirect_url: "https://github.com/Danimaxpd/",
        reference: { "editable": false, "required": false, "value": "string" },
        usage_type: "single_use"
      };
      const res = {
        status: 201,
        data: {
          id: "6458606ab1268298f1d065c7",
          payment_id: "clink_04qXANeJHbJfyMQyr2hPl7",
          external_id: "abcd_37979c4d-9a6b-40de-b258-42e62f7ee4f1",
          timestamp: "2023-05-08T02:37:29.721648Z",
          rawData: {
            account_id: "acc_3HtVw7qYRt6hgt7eNpjkAb",
            amount: {
              amount: 10000,
              currency: "COP"
            },
            amount_validation: "free",
            enabled: true,
            expires_at: "2023-06-01T01:00:00.000000Z",
            external_id: "abcd_37979c4d-9a6b-40de-b258-42e62f7ee4f1",
            id: "clink_04qXANeJHbJfyMQyr2hPl7",
            inserted_at: "2023-05-08T02:37:29.721648Z",
            link: "https://mi.sandbox.cuentamono.com/collections/clink_04qXANeJHbJfyMQyr2hPl7",
            payer: {
              document_number: "string",
              document_type: "CC",
              email: "someone@gmail.com",
              name: "string",
              note: {
                editable: false,
                required: false,
                value: "string"
              },
              phone: "+573000000000"
            },
            redirect_url: "https://github.com/Danimaxpd/",
            reference: {
              editable: false,
              required: false,
              value: "string"
            },
            successful_payments: 0,
            updated_at: "2023-05-08T02:37:29.721648Z",
            usage_type: "single_use"
          },
          link: "https://mi.sandbox.cuentamono.com/collections/clink_04qXANeJHbJfyMQyr2hPl7",
          state: "",
          createdAt: "2023-05-08T02:37:29.912Z",
          updatedAt: "2023-05-08T02:37:29.912Z"
        }
      };
      axios.request = jest.fn();
      axios.request.mockResolvedValueOnce(res);

      prismaMock.Payment.create = jest.fn().mockResolvedValue(res);

      const result = await service.create_collection_link(bodyData, axios);

      expect(axios.request).toHaveBeenCalledWith(expect.objectContaining({
        method: 'POST',
        url: `${apiUrl}${apiVersion}collection_links`,
        headers: expect.objectContaining({
          accept: 'application/json',
          'content-type': 'application/json',
          authorization: apiAuth
        }),
        data: bodyData,
      }));
      expect(prismaMock.Payment.create).toHaveBeenCalledWith(expect.objectContaining({
        data:
        {
          payment_id: res.data.id,
          external_id: res.data.external_id,
          timestamp: res.data.inserted_at,
          rawData: res.data,
          link: res.data.link,
          state: '',
        }
      }));
      expect(result).toEqual(res);
    });

    test('should throw an error if the schema validation fails', async () => {
      const bodyData = {
        // invalid data
      };
      const axios = {
        request: jest.fn(),
      };
      const err = new Error('Invalid schema');
      err.statusCode = 400;
      err.errors = [{ message: 'Invalid schema' }];
      expect.assertions(1);
      try {
        await service.create_collection_link(bodyData, axios);
      } catch (e) {
        expect(e).toMatchInlineSnapshot(`
{
  "code": 400,
  "message": {
    "message": [
      {
        "instancePath": "",
        "keyword": "required",
        "message": "must have required property 'account_id'",
        "params": {
          "missingProperty": "account_id",
        },
        "schemaPath": "#/required",
      },
      {
        "instancePath": "",
        "keyword": "required",
        "message": "must have required property 'amount'",
        "params": {
          "missingProperty": "amount",
        },
        "schemaPath": "#/required",
      },
      {
        "instancePath": "",
        "keyword": "required",
        "message": "must have required property 'amount_validation'",
        "params": {
          "missingProperty": "amount_validation",
        },
        "schemaPath": "#/required",
      },
      {
        "instancePath": "",
        "keyword": "required",
        "message": "must have required property 'expires_at'",
        "params": {
          "missingProperty": "expires_at",
        },
        "schemaPath": "#/required",
      },
      {
        "instancePath": "",
        "keyword": "required",
        "message": "must have required property 'external_id'",
        "params": {
          "missingProperty": "external_id",
        },
        "schemaPath": "#/required",
      },
      {
        "instancePath": "",
        "keyword": "required",
        "message": "must have required property 'redirect_url'",
        "params": {
          "missingProperty": "redirect_url",
        },
        "schemaPath": "#/required",
      },
      {
        "instancePath": "",
        "keyword": "required",
        "message": "must have required property 'reference'",
        "params": {
          "missingProperty": "reference",
        },
        "schemaPath": "#/required",
      },
      {
        "instancePath": "",
        "keyword": "required",
        "message": "must have required property 'usage_type'",
        "params": {
          "missingProperty": "usage_type",
        },
        "schemaPath": "#/required",
      },
    ],
  },
}
`);
      }
    });
  });
});
