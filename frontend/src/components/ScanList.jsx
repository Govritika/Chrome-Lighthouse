
// import { useEffect, useState } from "react";
// import {
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";


// const COLORS = ["#00C49F", "#FF8042", "#0088FE", "#FFBB28"];

// export default function ScanList({ onSelectScan }) {
//   const [scans, setScans] = useState([]);
//   const [status, setStatus] = useState("");
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);

//   const statusData = scans.reduce((acc, scan) => {
//     acc[scan.status] = (acc[scan.status] || 0) + 1;
//     return acc;
//   }, {});
//   const chartData = Object.keys(statusData).map((key) => ({
//     name: key,
//     value: statusData[key],
//   }));

//   useEffect(() => {
//     const fetchScans = async () => {
//       try {
//         const res = await fetch(`http://localhost:5000/api/scans`);
//         const data = await res.json();
//         setScans(data.scans || []);
//         setTotalPages(data.totalPages || 1);
//       } catch (error) {
//         console.error("Error fetching scans:", error);
//       }
//     };
//     fetchScans();
//   }, [page, status]);

//   return (
//     <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-8">
//       {/* Chart Section */}
//       <div className="p-4 border rounded-lg shadow bg-white">
//         <h2 className="text-lg font-semibold mb-4">Scan Status Overview</h2>
//         <ResponsiveContainer width="100%" height={250}>
//           <PieChart>
//             <Pie
//               data={chartData}
//               dataKey="value"
//               nameKey="name"
//               cx="50%"
//               cy="50%"
//               outerRadius={80}
//               fill="#8884d8"
//               label
//             >
//               {chartData.map((entry, index) => (
//                 <Cell
//                   key={`cell-${index}`}
//                   fill={COLORS[index % COLORS.length]}
//                 />
//               ))}
//             </Pie>
//             <Tooltip />
//             <Legend />
//           </PieChart>
//         </ResponsiveContainer>
//       </div>

//       {/* List Section */}
//       <div className="p-4 border rounded-lg shadow bg-white">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-lg font-semibold">Scan List</h2>
//           <select
//             value={status}
//             onChange={(e) => setStatus(e.target.value)}
//             className="border px-2 py-1 rounded"
//           >
//             <option value="">All</option>
//             <option value="pending">Pending</option>
//             <option value="running">Running</option>
//             <option value="completed">Completed</option>
//             <option value="failed">Failed</option>
//           </select>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full table-auto border-collapse">
//             <thead>
//               <tr className="bg-gray-100 text-sm text-gray-700">
//                 <th className="px-4 py-2 text-left">S.No</th>
//                 <th className="px-4 py-2 text-left">URL</th>
//                 <th className="px-4 py-2 text-left">Status</th>
//                 <th className="px-4 py-2 text-left">Created At</th>
//               </tr>
//             </thead>
//             <tbody>
//               {scans.map((scan, index) => (
//                 <tr
//                   key={scan._id}
//                   onClick={() => onSelectScan(scan._id)}
//                   className="hover:bg-gray-50 cursor-pointer border-t"
//                 >
//                   <td className="px-4 py-2">{index + 1}</td>
//                   <td className="px-4 py-2 text-blue-600 underline break-all">
//                     {scan.url}
//                   </td>
//                   <td className="px-4 py-2 capitalize">{scan.status}</td>
//                   <td className="px-4 py-2 text-sm text-gray-500">
//                     {new Date(scan.createdAt).toLocaleString()}
//                   </td>
//                 </tr>
//               ))}
//               {scans.length === 0 && (
//                 <tr>
//                   <td colSpan="4" className="text-center py-6 text-gray-400">
//                     No scans available.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         <div className="mt-4 flex justify-between items-center text-sm">
//           <button
//             onClick={() => setPage((p) => Math.max(p - 1, 1))}
//             disabled={page === 1}
//             className="px-4 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
//           >
//             ⬅️ Previous
//           </button>
//           <span>
//             Page {page} of {totalPages}
//           </span>
//           <button
//             onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
//             disabled={page === totalPages}
//             className="px-4 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
//           >
//             Next ➡️
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#00C49F", "#FF8042", "#0088FE", "#FFBB28"];

export default function ScanList({ onSelectScan }) {
  const [scans, setScans] = useState([]);
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchScans = async () => {
    try {
      const query = new URLSearchParams();
      if (status) query.append("status", status);
      query.append("page", page);

      const res = await fetch(`http://localhost:5000/api/scans?${query}`);
      const data = await res.json();

      setScans(data.scans || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error("Error fetching scans:", error);
    }
  };

  useEffect(() => {
    fetchScans();
  }, [page, status]);

  const statusData = scans.reduce((acc, scan) => {
    acc[scan.status] = (acc[scan.status] || 0) + 1;
    return acc;
  }, {});
  const chartData = Object.entries(statusData).map(([key, value]) => ({
    name: key,
    value,
  }));

  return (
    <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Chart Section */}
      <div className="p-4 border rounded-lg shadow bg-white">
        <h2 className="text-lg font-semibold mb-4">Scan Status Overview</h2>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {chartData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Table Section */}
      <div className="p-4 border rounded-lg shadow bg-white">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Scan List</h2>
          <select
            value={status}
            onChange={(e) => {
              setPage(1); // Reset to page 1 on filter change
              setStatus(e.target.value);
            }}
            className="border px-2 py-1 rounded"
          >
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="running">Running</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100 text-sm text-gray-700">
                <th className="px-4 py-2 text-left">S.No</th>
                <th className="px-4 py-2 text-left">URL</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Lighthouse Score</th>
                <th className="px-4 py-2 text-left">Created At</th>
              </tr>
            </thead>
            <tbody>
              {scans.length > 0 ? (
                scans.map((scan, index) => (
                  <tr
                    key={scan._id}
                    onClick={() => onSelectScan(scan._id)}
                    className="hover:bg-gray-50 cursor-pointer border-t"
                  >
                    <td className="px-4 py-2 text-gray-500 text-xs">
                      {(page - 1) * 10 + index + 1}
                    </td>
                    <td className="px-4 py-2 text-blue-600 text-xs underline break-words">
                      {scan.url}
                    </td>
                    <td className="px-4 py-2 capitalize text-xs text-gray-500">
                      {scan.status}
                    </td>
                    <td className="px-4 py-2 capitalize text-xs text-gray-500">
                      {scan.performance?.lighthouseScore || 0}
                    </td>
                    <td className="px-4 py-2 text-xs text-gray-500">
                      {new Date(scan.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-gray-400">
                    No scans available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-4 flex justify-between items-center text-sm">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-4 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            ⬅️ Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className="px-4 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            Next ➡️
          </button>
        </div>
      </div>
    </div>
  );
}
