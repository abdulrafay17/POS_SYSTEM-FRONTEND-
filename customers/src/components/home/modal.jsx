// PersonsModal.jsx
import { useState } from "react";

export default function PersonsModal({ onClose, setPersons, persons }) {
  

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white rounded-lg shadow-lg w-80 p-6">
        <h2 className="text-lg font-semibold mb-4">How many persons?</h2>

        <div className="flex items-center justify-center gap-3 mb-6">
          <button
            onClick={() => setPersons((c) => Math.max(1, c - 1))}
            className="h-10 w-10 rounded-full border text-xl"
          >
            −
          </button>

          <span className="text-2xl font-bold">{persons}</span>

          <button
            onClick={() => setPersons((c) => c + 1)}
            className="h-10 w-10 rounded-full border text-xl"
          >
            +
          </button>
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onClose();
            }}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
