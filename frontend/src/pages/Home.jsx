// import { useState } from "react";
// import ScanForm from "../components/ScanForm";
// import ScanList from "../components/ScanList";
// import ScanDetails from "../components/ScanDetails";

// export default function Home() {
//   const [selectedScanId, setSelectedScanId] = useState(null);

//   return (
//     <div className="p-6 max-w-4xl mx-auto">
//       <h1 className="text-2xl font-bold mb-4">Accessibility Scanner</h1>
//       <ScanForm onScanCreated={(scan) => setSelectedScanId(scan._id)} />
//       <ScanList onSelectScan={setSelectedScanId} />
//       <ScanDetails scanId={selectedScanId} />
//     </div>
//   );
// }


import { useState } from "react";
import ScanForm from "../components/ScanForm";
import ScanList from "../components/ScanList";
import ScanDetails from "../components/ScanDetails";

export default function Home() {
  const [selectedScanId, setSelectedScanId] = useState(null);

  return (
    <main>
      <header>
        <h1>Accessibility Scanner</h1>
      </header>

      <section>
        <ScanForm onScanCreated={(scan) => setSelectedScanId(scan._id)} />
      </section>

      <section>
        <ScanList onSelectScan={setSelectedScanId} />
      </section>

      {/* <section>
        <ScanDetails scanId={selectedScanId} />
      </section> */}

      {selectedScanId && (
        <div className="fixed inset-x-0 top-15 h-[80%] w-[80%] mx-auto bg-white shadow-lg border-b border-gray-200 z-50 transform transition-transform duration-100 ease-out translate-y-0 overflow-y-auto">
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="text-xl font-bold">Scan Details</h2>
            <button
              onClick={() => setSelectedScanId(null)}
              className="text-red-600 hover:text-red-800 text-lg"
            >
              ✖
            </button>
          </div>
          <div className="p-4">
            <ScanDetails scanId={selectedScanId} />
          </div>
        </div>
      )}
    </main>
  );
}
