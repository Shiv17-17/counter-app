import React, { useState } from "react";

export default function CounterApp() {
  const [count, setCount] = useState(0);
  const [savedCounts, setSavedCounts] = useState([]);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count > 0 ? count - 1 : 0);
  const reset = () => setCount(0);
  const save = () => setSavedCounts([...savedCounts, count]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-900">
      <h1 className="text-3xl font-bold mb-4">Counter App</h1>

      <div className="text-5xl font-bold mb-6">{count}</div>

      <div className="flex gap-4 mb-6">
        <button
          onClick={increment}
          className="px-4 py-2 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600"
        >
          Increment
        </button>
        <button
          onClick={decrement}
          className="px-4 py-2 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600"
        >
          Decrement
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-yellow-500 text-white rounded-lg shadow-md hover:bg-yellow-600"
        >
          Reset
        </button>
        <button
          onClick={save}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600"
        >
          Save
        </button>
      </div>

      <div className="w-64 p-4 bg-white rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-2">Saved Counts:</h2>
        {savedCounts.length > 0 ? (
          <ul className="list-disc pl-6">
            {savedCounts.map((val, index) => (
              <li key={index}>{val}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No counts saved yet.</p>
        )}
      </div>
    </div>
  );
}