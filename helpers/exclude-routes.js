function getExcludeRoutes() {
    // Load environment variables
    require('dotenv').config();
  
    // Extract allowed domains from environment variable
    const routes = "/api/v1/link_payment_webhook"
    let excludeRoutes = process.env.APP_EXCLUDE_ROUTES || routes;
    return excludeRoutes.split(',');
  }
  
  module.exports = {
    getExcludeRoutes,
  };