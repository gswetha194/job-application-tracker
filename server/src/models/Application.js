
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true
    },

    role: {
      type: String,
      required: [true, "Job role is required"],
      trim: true
    },

    status: {
      type: String,
      enum: ["Applied", "Interview", "Offer", "Rejected"],
      default: "Applied"
    },

    jobLink: {
    type: String,
    trim: true,
    validate: {
    validator: function (value) {
      return !value || /^https?:\/\/.+\..+/.test(value);
    },
    message: "Please enter a valid URL"
    }
   }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Application", applicationSchema);
