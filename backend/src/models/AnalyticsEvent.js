const mongoose = require("mongoose");

const analyticsEventSchema = new mongoose.Schema(
  {
    visitorId: {
      type: String,
      required: true,
      index: true,
    },

    sessionId: {
      type: String,
      required: true,
      index: true,
    },

    type: {
      type: String,
      enum: ["pageview", "session_end"],
      required: true,
      index: true,
    },

    path: {
      type: String,
      required: true,
      trim: true,
    },

    referrer: {
      type: String,
      default: "",
      trim: true,
    },

    duration: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

analyticsEventSchema.index({
  createdAt: -1,
});

analyticsEventSchema.index({
  type: 1,
  createdAt: -1,
});

module.exports = mongoose.model(
  "AnalyticsEvent",
  analyticsEventSchema
);