function getAllowedDomains() {
    // Load environment variables
    require('dotenv').config();
  
    // Extract allowed domains from environment variable
    let allowedDomains = process.env.APP_ALLOWED_DOMAINS; // Required
    allowedDomains = allowedDomains.split(',').map(domain => {
      if (!domain.match(/^https?:\/\//)) {
        domain = "http://" + domain;
      }
      return domain;
    });
    return allowedDomains;
  }
  
  module.exports = {
    getAllowedDomains,
  };