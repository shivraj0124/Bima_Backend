const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    /* ---------- Basic Identity ---------- */
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    mobileNumber: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    /* ---------- Demographics ---------- */
    age: {
      type: Number,
      min: 18,
      max: 100,
    },

    gender: {
      type: String,
      enum: ["MALE", "FEMALE", "OTHER"],
    },

    occupation: {
      type: String,
      enum: [
        "FARMER",
        "STUDENT",
        "LABORER",
        "SELF_EMPLOYED",
        "PRIVATE_JOB",
        "GOVERNMENT_JOB",
        "HOMEMAKER",
        "OTHER",
      ],
    },

    incomeRange: {
      type: String,
      enum: [
        "BELOW_1_LAKH",
        "ONE_TO_THREE_LAKH",
        "THREE_TO_FIVE_LAKH",
        "ABOVE_FIVE_LAKH",
      ],
    },

    location: {
      village: String,
      district: String,
      state: String,
    },

    /* ---------- Language Preference ---------- */
    preferredLanguage: {
      type: String,
      enum: ["en", "hi", "mr"],
      default: "en",
    },

    /* ---------- Survey & Recommendation ---------- */
    hasCompletedSurvey: {
      type: Boolean,
      default: false,
    },

    surveyResponses: {
      primaryConcern: {
        type: String,
        enum: ["HEALTH", "LIFE", "CROP", "ACCIDENT"],
      },
      familySize: Number,
      dependents: Number,
      hasExistingInsurance: Boolean,
    },

    recommendedInsuranceTypes: [
      {
        type: String,
        enum: ["HEALTH", "LIFE", "CROP", "ACCIDENT"],
      },
    ],

    /* ---------- App Usage ---------- */
    lastLoginAt: {
      type: Date,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", UserSchema);
