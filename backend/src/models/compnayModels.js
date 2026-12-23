const mongoose = require("mongoose");

const text = { type: String, trim: true, default: "" };

const businessSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    businessName: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    ownerName: text,
    phone: text,
    email: text,
    gstin: { ...text, uppercase: true },
    city: text,
    state: text,
    pincode: text,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Business", businessSchema);