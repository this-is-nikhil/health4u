import { useState } from "react";

function PatientDashBoard() {
  const [goals, setGoals] = useState({
    steps: 5600,
    sleep: 6.5,
    water: 5,
  });

  const preventiveReminder = "Annual Blood Test — Feb 25, 2025";

  const healthTip =
    "Drink at least 2–3 liters of water daily to maintain kidney health.";

  return (
    <div className="w-screen min-h-screen bg-linear-to-br from-blue-50 via-white to-green-50">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Title */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Patient Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Welcome back! Here's your health overview
          </p>
        </div>

        {/* Goal Progress Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Steps */}
          <div className="bg-white p-5 rounded-xl shadow-sm border flex flex-col">
            <h2 className="font-semibold text-lg mb-2">Steps Taken</h2>
            <p className="text-gray-600">Daily Goal: 10,000</p>
            <p className="text-2xl font-bold mt-3">{goals.steps}</p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
              <div
                className="bg-blue-600 h-3 rounded-full"
                style={{ width: `${(goals.steps / 10000) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Sleep */}
          <div className="bg-white p-5 rounded-xl shadow-sm border flex flex-col">
            <h2 className="font-semibold text-lg mb-2">Sleep Duration</h2>
            <p className="text-gray-600">Goal: 8 hours</p>
            <p className="text-2xl font-bold mt-3">{goals.sleep} hrs</p>

            <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
              <div
                className="bg-green-600 h-3 rounded-full"
                style={{ width: `${(goals.sleep / 8) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Water Intake */}
          <div className="bg-white p-5 rounded-xl shadow-sm border flex flex-col">
            <h2 className="font-semibold text-lg mb-2">Water Intake</h2>
            <p className="text-gray-600">Goal: 8 glasses</p>
            <p className="text-2xl font-bold mt-3">{goals.water} glasses</p>

            <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
              <div
                className="bg-teal-600 h-3 rounded-full"
                style={{ width: `${(goals.water / 8) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Preventive Care Reminder */}
        <div className="bg-yellow-100 border-l-4 border-yellow-500 p-5 rounded mb-6">
          <h2 className="text-lg font-semibold">Preventive Care Reminder</h2>
          <p className="mt-2 text-gray-700">{preventiveReminder}</p>
        </div>

        {/* Health Tip of the Day */}
        <div className="bg-green-100 border-l-4 border-green-600 p-5 rounded">
          <h2 className="text-lg font-semibold">Health Tip of the Day</h2>
          <p className="mt-2 text-gray-700">⭐ {healthTip}</p>
        </div>
      </div>
    </div>
  );
}

export default PatientDashBoard;
