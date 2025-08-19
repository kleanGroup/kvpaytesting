function createLinkBodySchema(ajv) {
  ajv.addSchema(
    {
      $id: 'amountSchema',
      type: 'object',
      properties: {
        amount: { type: 'number' },
        currency: { type: 'string' },
      },
      required: ['amount', 'currency'],
    },
    'amountSchema'
  );
  
  ajv.addSchema(
    {
      $id: 'amountObjectSchema',
      type: 'object',
      properties: {
        amount: { $ref: 'amountSchema#/properties/amount' },
        currency: { $ref: 'amountSchema#/properties/currency' },
      },
      required: ['amount', 'currency'],
    },
    'amountObjectSchema'
  );
  
  const schema = {
    $id: 'dataSchema',
    type: 'object',
    properties: {
      account_id: { type: 'string' },
      amount: { $ref: 'amountObjectSchema#' },
      amount_validation: { type: 'string' },
      expires_at: {
        type: 'string', format: 'date-time',
      },
      external_id: { type: 'string' },
      payer: {
        type: 'object',
        properties: {
          document_number: { type: 'string' },
          document_type: { type: 'string' },
          email: { type: 'string' },
          name: { type: 'string' },
          note: {
            type: 'object',
            properties: {
              editable: { type: 'boolean' },
              required: { type: 'boolean' },
              value: { type: 'string' },
            },
            required: ['editable', 'required', 'value'],
          },
          phone: { type: 'string' },
        },
        required: [
          'document_number',
          'document_type',
          'email',
          'name',
          'note',
          'phone',
        ],
      },
      redirect_url: { type: 'string' },
      reference: {
        type: 'object',
        properties: {
          editable: { type: 'boolean' },
          required: { type: 'boolean' },
          value: { type: 'string' },
        },
        required: ['editable', 'required', 'value'],
      },
      usage_type: { type: 'string' },
    },
    required: [
      'account_id',
      'amount',
      'amount_validation',
      'expires_at',
      'external_id',
      'redirect_url',
      'reference',
      'usage_type',
    ],
  };
  
  return ajv.compile(schema);
}

module.exports = createLinkBodySchema;