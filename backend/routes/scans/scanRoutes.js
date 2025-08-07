// routes/scans/scanRoutes.js
import express from "express";
import Scan from "../../models/Scan.js";
import AccessibilityScanner from "../../services/accessabilityScanner.js";

const router = express.Router();

async function scanBackground(scanId) {
  try {
    const scan = await Scan.findById(scanId);
    scan.status = "running";
    await scan.save();

    const scanner = new AccessibilityScanner();
    const results = await scanner.scanURL(scan.url, scan.settings);

    scan.results = results.axeResults;
    scan.performance = {
      scanDuration: results.scanDuration,
      pageLoadTime: results.pageLoadTime,
      lighthouseScore: results.lighthouseScore,
    };
    scan.status = "completed";

    await scan.save();
  } catch (error) {
    await Scan.findByIdAndUpdate(scanId, {
      status: "failed",
      error: error.message,
    });
  }
}

// POST /api/scans - Create new scan
router.post("/", async (req, res) => {
  try {
    const { url, settings } = req.body;

    const scan = new Scan({
      // userId: req.user?.id,
      url,
      settings: settings || {},
      status: "pending",
    });

    await scan.save();
    scanBackground(scan._id);

    res.status(201).json(scan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/scans - Get user's scans
router.get("/", async (req, res) => {
  try {
    const { page = 1, limit = 30, status } = req.query;
    const query = {};

    if (req.user?.id) query.userId = req.user.id;
    if (status) query.status = status;

    const scans = await Scan.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Scan.countDocuments(query);

    res.json({
      scans,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/scans/:id - Get specific scan
router.get("/:id", async (req, res) => {
  try {
    const query = { _id: req.params.id };
    if (req.user?.id) query.userId = req.user.id;

    const scan = await Scan.findOne(query);

    if (!scan) {
      return res.status(404).json({ error: "Scan not found" });
    }

    res.json(scan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
