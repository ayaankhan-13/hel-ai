
const stats = [
  {
    title: "Total Members",
    value: 1240,
    icon: "👥",
    color: "from-blue-500 to-indigo-500",
  },
  {
    title: "Total Requests",
    value: 320,
    icon: "📩",
    color: "from-yellow-400 to-orange-500",
  },
  {
    title: "Solved Requests",
    value: 210,
    icon: "✅",
    color: "from-green-400 to-emerald-500",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Dashboard Overview
      </h1>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl shadow-lg text-white bg-gradient-to-r ${item.color} transform hover:scale-105 transition duration-300`}
          >
            <div className="text-4xl">{item.icon}</div>
            <h2 className="mt-4 text-lg font-medium">{item.title}</h2>
            <p className="text-3xl font-bold mt-2">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Extra Section */}
      <div className="mt-10 bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Activity Overview
        </h2>

        <div className="flex justify-between text-gray-600">
          <span>Progress</span>
          <span>65%</span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
          <div className="bg-green-500 h-3 rounded-full w-[65%]"></div>
        </div>
      </div>
    </div>
  );
}