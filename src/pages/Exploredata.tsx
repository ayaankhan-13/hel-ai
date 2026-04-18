
export default function Explore() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Top Header */}
      <div className="bg-gray-700 text-white p-6">
        <h1 className="text-2xl font-bold">Explore Opportunities</h1>
        <p className="text-sm text-gray-300 mt-1">
          Find people, requests, and collaborate easily
        </p>
      </div>

      <div className="p-6 grid md:grid-cols-4 gap-6">

        {/* LEFT FILTER CARD */}
        <div className="md:col-span-1">
          <div className="bg-white p-5 rounded-2xl shadow h-full">

            <h2 className="text-lg font-semibold mb-4">Filters</h2>

            {/* Category */}
            <div className="mb-4">
              <label className="text-sm font-medium">Category</label>
              <select className="w-full border p-2 rounded mt-1">
                <option>Select category</option>
                <option>Development</option>
                <option>Design</option>
                <option>Marketing</option>
              </select>
            </div>

            {/* Urgency */}
            <div className="mb-4">
              <label className="text-sm font-medium">Urgency</label>
              <select className="w-full border p-2 rounded mt-1">
                <option>Select urgency</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            {/* Skills */}
            <div className="mb-4">
              <label className="text-sm font-medium">Skills</label>
              <input
                type="text"
                placeholder="e.g React, Node"
                className="w-full border p-2 rounded mt-1"
              />
            </div>

            {/* Location */}
            <div className="mb-4">
              <label className="text-sm font-medium">Location</label>
              <input
                type="text"
                placeholder="Enter location"
                className="w-full border p-2 rounded mt-1"
              />
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded mt-2 hover:bg-blue-700">
              Apply Filters
            </button>

          </div>
        </div>

        {/* RIGHT SIDE (CARDS) */}
        <div className="md:col-span-3 space-y-4">

          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="bg-white p-5 rounded-2xl shadow flex items-center justify-between hover:shadow-lg transition"
            >
              <div>
                <h2 className="font-semibold text-lg">User {item}</h2>
                <p className="text-gray-500 text-sm">Karachi, Pakistan</p>
              </div>

              <button className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-black">
                View
              </button>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}