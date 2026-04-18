
export default function Messaging() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* 🔷 Top Header */}
      <div className="bg-gray-700 text-white p-6">
        <h1 className="text-2xl font-bold">Messaging</h1>
        <p className="text-sm text-gray-300 mt-1">
          Connect and collaborate with users
        </p>
      </div>

      {/* 📦 Content */}
      <div className="p-6 grid md:grid-cols-2 gap-6">

        {/* 💬 Recent Messages Card */}
        <div className="bg-white rounded-2xl shadow p-5">

          <h2 className="text-lg font-semibold mb-4">
            Recent Messages
          </h2>

          {/* Message List */}
          <div className="space-y-3">

            {[1, 2, 3].map((msg) => (
              <div
                key={msg}
                className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
              >
                <p className="font-medium">User {msg}</p>
                <p className="text-sm text-gray-500">
                  Hey! I need help with my request...
                </p>
              </div>
            ))}

          </div>
        </div>

        {/* 🚀 Start Conversation Card */}
        <div className="bg-white rounded-2xl shadow p-5">

          <h2 className="text-lg font-semibold mb-4">
            Start Conversation
          </h2>

          <input
            type="text"
            placeholder="Enter user name..."
            className="w-full border p-2 rounded mb-3"
          />

          <textarea
            placeholder="Write your message..."
            className="w-full border p-2 rounded h-32 mb-3"
          />

          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
            Send Message
          </button>

        </div>

      </div>
    </div>
  );
}