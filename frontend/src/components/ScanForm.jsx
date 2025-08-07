import { useState } from "react";

export default function ScanForm({ onScanCreated }) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/scans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const contentType = response.headers.get("content-type");

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server error: ${response.status} - ${errorText}`);
      }

      if (contentType && contentType.includes("application/json")) {
        const data = await response.json();
        onScanCreated(data);
      } else {
        throw new Error("Response is not JSON");
      }

      setUrl("");
    } catch (err) {
      alert("Failed to create scan.");
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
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
        {loading ? "Creating..." : "Create Scan"}
      </button>
    </form>
  );
}


