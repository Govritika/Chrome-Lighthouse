import mongoose from "mongoose";

const scanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      // required: true,
    },
    url: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "running", "completed", "failed"],
      default: "pending",
    },
    scanType: {
      type: String,
      enum: ["single", "sitemap", "batch"],
      default: "single",
    },
    settings: {
      wcagLevel: { type: String, enum: ["A", "AA", "AAA"], default: "AA" },
      includeWarnings: { type: Boolean, default: true },
      tags: [String],
    },
    results: {
      violations: [
        {
          id: String,
          impact: String,
          tags: [String],
          description: String,
          help: String,
          helpUrl: String,
          nodes: [
            {
              html: String,
              target: [String],
              failureSummary: String,
            },
          ],
        },
      ],
      passes: [
        {
          id: String,
          impact: String,
          tags: [String],
          description: String,
          nodes: Number,
        },
      ],
      incomplete: [
        {
          id: String,
          impact: String,
          tags: [String],
          description: String,
          nodes: [
            {
              html: String,
              target: [String],
            },
          ],
        },
      ],
      summary: {
        violationCount: Number,
        passCount: Number,
        incompleteCount: Number,
        score: Number,
      },
    },
    performance: {
      scanDuration: Number,
      pageLoadTime: Number,
      lighthouseScore: Number,
    },
  },
  { timestamps: true }
);

const Scan = mongoose.model("Scan", scanSchema);

export default Scan;
