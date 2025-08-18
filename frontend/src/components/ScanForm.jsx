import { useState } from "react";
import { CircularProgress, Box, Typography, Paper } from "@mui/material";

export default function ScanForm() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [scanDetails, setScanDetails] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setScanDetails(null);

    try {
      const response = await fetch("http://localhost:5000/api/scans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();
      pollScanStatus(data._id);
      setUrl("");
    } catch (err) {
      alert("Failed to create scan.");
      console.error(err.message);
      setLoading(false);
    }
  };

  const pollScanStatus = (id) => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/scans/${id}`);
        const scan = await res.json();

        if (scan.status === "completed" || scan.status === "failed") {
          clearInterval(interval);
          setLoading(false);
          setScanDetails(scan);
        }
      } catch (err) {
        console.error(err.message);
        clearInterval(interval);
        setLoading(false);
      }
    }, 2000);
  };

  const { results, performance } = scanDetails;

  return (
    <div>
      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          placeholder="Enter website URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="border px-3 py-2 mr-2"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2"
          disabled={loading}
        >
          Start Scan
        </button>
      </form>

      {loading && (
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            p: 3,
            mt: 2,
          }}
        >
          <CircularProgress color="primary" />
          <Typography variant="body1" sx={{ mt: 2 }}>
            Scanning your website...
          </Typography>
        </Paper>
      )}

      {scanDetails && (
        <Paper elevation={3} sx={{ p: 3, mt: 2 }}>
          <Typography variant="h6" gutterBottom>
            Scan Summary
          </Typography>

          <Typography>
            <strong>URL:</strong> {scanDetails.url}
          </Typography>
          <Typography>
            <strong>Status:</strong> {scanDetails.status}
          </Typography>

          {results?.summary && (
            <Box mt={2}>
              <Typography variant="subtitle1">Accessibility Summary</Typography>
              <ul className="list-disc ml-5">
                <li>Accessibility Score: {results.summary.score}</li>
                <li>Violations: {results.summary.violationCount}</li>
                <li>Passed Checks: {results.summary.passCount}</li>
                <li>Incomplete Checks: {results.summary.incompleteCount}</li>
              </ul>
            </Box>
          )}

          {performance && (
            <Box mt={2}>
              <Typography variant="subtitle1">Performance</Typography>
              <ul className="list-disc ml-5">
                <li>Lighthouse Score: {performance.lighthouseScore}</li>
                <li>Scan Duration: {performance.scanDuration} ms</li>
                <li>Page Load Time: {performance.pageLoadTime} ms</li>
              </ul>
            </Box>
          )}
        </Paper>
      )}
    </div>
  );
}
