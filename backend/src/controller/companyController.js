const Company = require("../models/compnayModels.js");

const FIELDS = ["businessName", "address", "ownerName", "phone", "email", "gstin", "city", "state", "pincode"];

const fail = (res, status, message) =>
  res.status(status).json({ success: false, message });

// create  and Update Compnay
const createCompany = async (req, res) => {
  try {
    const data = {};
    for (const key of FIELDS) {
      if (typeof req.body?.[key] === "string") data[key] = req.body[key].trim();
    }

    if (!data.businessName) return fail(res, 400, "Business name is required");

    const company = await Company.findOneAndUpdate(
      { user: req.userId },
      data,
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    return res.json({ success: true, company });
  } catch (error) {
    console.error(error);
    return fail(res, 500, "Something went wrong");
  }
};

const getCompany = async (req, res) => {
  try {
    const company = await Company.findOne({ user: req.userId });
    return res.json({ success: true, isProfileComplete: Boolean(company), company });
  } catch (error) {
    console.error(error);
    return fail(res, 500, "Something went wrong");
  }
};

module.exports = { createCompany, getCompany };