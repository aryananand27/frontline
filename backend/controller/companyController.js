const Company = require('../models/Company');
const getCompanies = async (req, res) => {
  try {
    const { location, industry, search } = req.query;
    let query = {};

    if (location) {
      const locArr = Array.isArray(location) ? location : [location];
      query.location = { $in: locArr };
    }

    if (industry) {
      const indArr = Array.isArray(industry) ? industry : [industry];
      query.industry = { $in: indArr };
    }

    if (search) {
      const searchRegex = { $regex: search, $options: 'i' };
      query.$or = [
        { companyName: searchRegex },
        { industry: searchRegex },
        { location: searchRegex }
      ];
    }

    const companies = await Company.find(query).select('-__v');
    res.json(companies);

  } catch (error) {
    console.error('Get Companies Error:', error);
    res.status(500).json({ error: 'Server Error' });
  }
};

module.exports = { getCompanies };