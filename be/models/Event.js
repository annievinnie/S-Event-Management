const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: { 
    type: String, 
    enum: ["Music", "Tech", "Sports", "Food", "Other"], 
    default: "Other" 
  },
  date: { type: Date, required: true },
  venue: { type: String, required: true },
  price: { type: Number, default: 0 },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.models.Event || mongoose.model("Event", eventSchema);
