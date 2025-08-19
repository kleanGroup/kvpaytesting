require('dotenv').config();
const crypto = require('crypto');

const isValidPaymentId = (paymentId) => {
  const regex = /^[A-Za-z]{3,6}_[\w-]{22}$/;
  return regex.test(paymentId);
};

const SIGNATURE_PREFIX = 'v1=';
const HASH_FUNCTION = 'sha256';

function verifySignature(signature, rawPayload, toleranceInMinutes = 60) {
  if (!signature || !rawPayload) {
    return false
  }

  const secret = process.env.MONO_WHSEC;
  const [timestampHeader, signatureHeader] = signature.split(',');
  const timestamp = parseInt(timestampHeader.replace('t=', ''), 10);
  const expectedSignature = signatureHeader.replace(SIGNATURE_PREFIX, '');
  const signedPayload = `${timestamp}.${JSON.stringify(rawPayload)}`;
  const expectedHmac = crypto
    .createHmac(HASH_FUNCTION, secret)
    .update(signedPayload)
    .digest('hex');

  if (expectedSignature !== expectedHmac) {
    return false
  }

  const now = Math.floor(Date.now() / 1000);
  const toleranceInSeconds = toleranceInMinutes * 60;
  const timestampDiff = Math.abs(now - timestamp);

  if (timestampDiff > toleranceInSeconds) {
    return false
  }

  return true;
}




module.exports = {
  isValidPaymentId,
  verifySignature
};