import { useEffect, useState } from "react";

export default function ScanDetails({ scanId }) {
  const [scan, setScan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!scanId) return;

    const fetchScan = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`http://localhost:5000/api/scans/${scanId}`);
        if (!res.ok) throw new Error("Failed to fetch scan details");
        const data = await res.json();
        setScan(data);
      } catch (err) {
        console.error("Error fetching scan:", err);
        setError("Unable to fetch scan details.");
      } finally {
        setLoading(false);
      }
    };

    fetchScan();
  }, [scanId]);

  if (!scanId)
    return (
      <p className="italic text-gray-500">Select a scan to view details.</p>
    );
  if (loading)
    return <p className="italic text-gray-500">Loading scan details...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!scan) return null;

  return (
    <div className="mt-4 border p-3 text-gray-500">
      <h2 className="text-lg font-semibold mb-2">Scan Details</h2>
      <p>
        <strong>URL:</strong> {scan.url}
      </p>
      <p>
        <strong>Status:</strong> {scan.status}
      </p>
      <p>
        <strong>Created At:</strong> {new Date(scan.createdAt).toLocaleString()}
      </p>

      {scan.status === "completed" && scan.results && (
        <>
          <h3 className="mt-4 font-medium">Accessibility Issues:</h3>
          <pre className="bg-gray-100 p-2 overflow-x-auto text-sm">
            {JSON.stringify(scan.results.violations, null, 2)}
          </pre>

          <h3 className="mt-4 font-medium">Performance:</h3>
          <ul>
            <li>Scan Duration: {scan.performance?.scanDuration || "N/A"}s</li>
            <li>Page Load Time: {scan.performance?.pageLoadTime || "N/A"}s</li>
            <li>
              Lighthouse Score: {scan.performance?.lighthouseScore || "N/A"}
            </li>
          </ul>
        </>
      )}

      {scan.status === "failed" && (
        <p className="text-red-600 mt-2">Scan failed: {scan.error}</p>
      )}
      
    </div>
  );
}
