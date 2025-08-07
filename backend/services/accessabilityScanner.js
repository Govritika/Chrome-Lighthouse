// services/accessibilityScanner.js
import puppeteer from "puppeteer";
import { AxePuppeteer } from "@axe-core/puppeteer";
import lighthouse from "lighthouse";
import { URL } from "url";
import * as chromeLauncher from "chrome-launcher";

class AccessibilityScanner {
  async scanURL(url, options = {}) {
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    try {
      const page = await browser.newPage();
      await page.setViewport({ width: 1200, height: 800 });

      const startTime = Date.now();
      await page.goto(url, { waitUntil: "networkidle2" });
      const pageLoadTime = Date.now() - startTime;

      // Run axe-core accessibility tests

      const axe = new AxePuppeteer(page);

      if (Array.isArray(options.tags) && options.tags.length > 0) {
        axe.withTags(options.tags);
      } else {
        axe.withTags(["wcag2a", "wcag2aa"]);
      }

      const results = await axe.analyze();

      // Run Lighthouse accessibility audit
      const chrome = await chromeLauncher.launch({
        chromeFlags: ["--headless"]
      });

      const lighthouseResults = await lighthouse(url, {
        port: chrome.port,
        output: "json",
        onlyCategories: ["accessibility"],
        logLevel: "error",
      });

      await chrome.kill();

      return {
        axeResults: this.processAxeResults(results),
        lighthouseScore:
          lighthouseResults.lhr.categories.accessibility.score * 100,
        pageLoadTime,
        scanDuration: Date.now() - startTime,
        status: "completed" // Add status here
      };
    } catch (err) {
      console.error("Scan failed:", err.message);
      return {
        axeResults: null,
        lighthouseScore: null,
        pageLoadTime: null,
        scanDuration: null,
        status: "failed",
        error: err.message
      };
    } finally {
      await browser.close();
    }
  }

  processAxeResults(results) {
    return {
      violations: results.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        tags: v.tags,
        description: v.description,
        help: v.help,
        helpUrl: v.helpUrl,
        nodes: v.nodes.map((n) => ({
          html: n.html,
          target: n.target,
          failureSummary: n.failureSummary,
        })),
      })),
      passes: results.passes.map((p) => ({
        id: p.id,
        impact: p.impact,
        tags: p.tags,
        description: p.description,
        nodes: p.nodes.length,
      })),
      incomplete: results.incomplete.map((i) => ({
        id: i.id,
        impact: i.impact,
        tags: i.tags,
        description: i.description,
        nodes: i.nodes.map((n) => ({
          html: n.html,
          target: n.target,
        })),
      })),
      summary: {
        violationCount: results.violations.length,
        passCount: results.passes.length,
        incompleteCount: results.incomplete.length,
        score: this.calculateAccessibilityScore(results),
      },
    };
  }

  calculateAccessibilityScore(results) {
    const totalTests = results.violations.length + results.passes.length;
    if (totalTests === 0) return 100;

    const weightedScore = (results.passes.length / totalTests) * 100;
    const severityPenalty = results.violations.reduce((penalty, v) => {
      const impactWeights = {
        critical: 10,
        serious: 7,
        moderate: 4,
        minor: 1,
      };
      return penalty + (impactWeights[v.impact] || 1);
    }, 0);

    return Math.max(0, Math.round(weightedScore - severityPenalty));
  }
}

export default AccessibilityScanner;