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

      {selectedScanId && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-transparent bg-opacity-40 z-40"
            onClick={() => setSelectedScanId(null)}
          ></div>

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="bg-white w-[90%] max-w-3xl max-h-[90%] overflow-y-auto rounded-lg shadow-xl transform transition-transform duration-300 ease-in-out">
              {/* Modal Header */}
              <div className="flex justify-between items-center px-4 py-3 border-b">
                <h2 className="text-xl font-semibold">Scan Details</h2>
                <button
                  onClick={() => setSelectedScanId(null)}
                  className="text-red-600 hover:text-red-800 text-2xl"
                >
                  ✖
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-4">
                <ScanDetails scanId={selectedScanId} />
              </div>
            </div>
          </div>
        </>
      )}

    </main>
  );
}
