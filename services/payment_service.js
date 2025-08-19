const { classException } = require('../helpers/throw_functions');

class paymentService {

  constructor(prisma) {
    this.prisma = prisma;
  }

  async get_payment_by_field_and_value(field, value, skip, take, orderBy) {
    try {
      if (orderBy && orderBy.length) {
        orderBy = JSON.parse(orderBy);
      }

      const [payments, totalCount] = await Promise.all([
        this.prisma.Payment.findMany({
          skip: skip,
          take: take,
          orderBy: orderBy,
          where: { [field]: value },
          include: { paymentAttempts: true },
        }),
        this.prisma.Payment.count({ where: { [field]: value } }),
      ]);
      const currentPage = skip / take + 1;
      const totalPages = Math.ceil(totalCount / take);
      return {
        payments,
        metadata: {
          totalCount: totalCount,
          currentPage: currentPage,
          totalPages: totalPages,
        },
      };
    } catch (error) {
      console.log('error', error);
      if (error.code && error.message) {
        throw error;
      }
      throw classException({ error: 'An error occurred while fetching the data.' }, 500);
    }
  }
}

module.exports = paymentService;