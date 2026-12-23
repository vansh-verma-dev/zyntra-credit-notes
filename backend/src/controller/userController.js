const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const User = require("../models/authModels.js");
const Otp = require("../models/otp.js");
const dotenv = require("dotenv").config();

const generateToken = (user) =>
  jwt.sign({ _id: user._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

const parseIdentifier = (value) => {
  const text = String(value || "").trim().toLowerCase();
  if (/^\d{10}$/.test(text)) return { type: "phone", value: "+91" + text };
  if (/^[^\s@]+@[^\s@]+s/.test(text)) return { type: "email", value: text };
  return null;
};

const fail = (res, status, message) => {
  res.status(status).json({ success: false, message });
}

 


const sendOtp = async (req, res) => {
  try {
    const { identifier, name } = req.body;

    if (typeof name !== "string" || name.trim().length < 2) {
      return res
        .status(400)
        .json({ success: false, message: "Name is required (min 2 letters)" });
    }

    const id = parseIdentifier(identifier);
    if (!id) return fail(res, 400, "Enter a valid mobile number or email");

    const existing = await Otp.findOne({ identifier: id.value });
    if (existing && Date.now() - existing.createdAt.getTime() < 60 * 1000) {
      return fail(res, 429, "try again after 1 minuites");
    };

    const otp = String(crypto.randomInt(100000, 1000000));
    const otpHash = await bcrypt.hash(otp, 10);

    await Otp.deleteMany({ identifier: id.value });

    await Otp.create({
      name: name.trim(),
      identifier: id.value,
      otpHash,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000)
    });

    if (process.env.NODE_ENV === "development") {
      console.log("OTP for", id.value, ":", otp);
    }


    return res.status(200).json({ success: true, message: "OTP sent" });
  } catch (error) {
    console.error(error);
    return fail(res, 500, "OTP not sent");
  }
};


const verifyOtp = async (req, res) => {
  try {
    const { identifier, otp } = req.body;

    const id = parseIdentifier(identifier);
    if (!id || !/^\d{6}$/.test(String(otp))) {
      return fail(res, 400, "Valid mobile/email and 6 digit OTP required");
    }

    const record = await Otp.findOneAndUpdate(
      { identifier: id.value, expiresAt: { $gt: new Date() }, attempts: { $lt: 5 } },
      { $inc: { attempts: 1 } },
      { new: true }
    )

    if (!record) return fail(res, 400, "OTP expired ");


    const isMatch = await bcrypt.compare(String(otp), record.otpHash);
    if (!isMatch) return fail(res, 400, "Wrong OTP");

    const { deletedCount } = await Otp.deleteOne({ _id: record._id });
    if (!deletedCount) return fail(res, 400, "OTP already used");

    let user = await User.findOne({ [id.type]: id.value });
    const isNewUser = !user;

    if (!user) {
      user = new User({ name: record.name, [id.type]: id.value, provider: id.type });
    }
    user.lastLoginAt = new Date();
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Login successful",
      isNewUser,
      token: generateToken(user),
      user: { _id: user._id, name: user.name, phone: user.phone, email: user.email },
    });

  } catch (error) {
    console.error(error);
    return fail(res, 500, "Verification failed");
  }
};

module.exports = { sendOtp, verifyOtp };