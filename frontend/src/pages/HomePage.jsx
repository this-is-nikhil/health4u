import { useState } from "react";
import { Link } from "react-router-dom";

function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="w-screen min-h-screen bg-linear-to-br from-blue-50 via-white to-green-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            {/* App Name */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Health4U</h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8 items-center">
              <Link
                to="/"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Home
              </Link>
              <Link
                to="/dashboard"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Dashboard
              </Link>
              <a
                href="#features"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                Features
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                About
              </a>
              <Link
                to="/signup"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition inline-block"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 space-y-2 border-t pt-4">
              <Link
                to="/"
                className="block text-gray-700 hover:text-blue-600 font-medium py-2"
              >
                Home
              </Link>
              <Link
                to="/dashboard"
                className="block text-gray-700 hover:text-blue-600 font-medium py-2"
              >
                Dashboard
              </Link>
              <a
                href="#features"
                className="block text-gray-700 hover:text-blue-600 font-medium py-2"
              >
                Features
              </a>
              <a
                href="#about"
                className="block text-gray-700 hover:text-blue-600 font-medium py-2"
              >
                About
              </a>
              <Link
                to="/signup"
                className="block w-full bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition text-center"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Your Health,{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-green-600">
                  Our Priority
                </span>
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Take control of your wellness journey with Health4U. Track your
                progress, get personalized insights, and achieve your health
                goals.
              </p>
              <div className="flex gap-4">
                <Link
                  to="/signup"
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold text-lg inline-block"
                >
                  Start Your Journey
                </Link>
                <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition font-semibold text-lg">
                  Learn More
                </button>
              </div>
            </div>

            {/* Right Illustration */}
            <div className="flex justify-center">
              <div className="w-80 h-80 bg-linear-to-br from-blue-200 to-green-200 rounded-2xl flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <div className="text-6xl mb-4">💚</div>
                  <p className="text-2xl font-bold text-gray-800">
                    Live Healthy
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div
        id="features"
        className="w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-white bg-opacity-50"
      >
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">
            Powerful Features
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition border border-gray-100">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Track Progress
              </h4>
              <p className="text-gray-600">
                Monitor your wellness goals including steps, sleep, and water
                intake with real-time progress bars.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition border border-gray-100">
              <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🏥</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Preventive Care
              </h4>
              <p className="text-gray-600">
                Get timely reminders for preventive care appointments and
                vaccinations to stay ahead of your health.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition border border-gray-100">
              <div className="w-14 h-14 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⭐</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Daily Tips
              </h4>
              <p className="text-gray-600">
                Receive personalized health tips and recommendations tailored to
                your wellness journey every day.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <h4 className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                10K+
              </h4>
              <p className="text-gray-600 text-lg">Active Users</p>
            </div>
            <div className="text-center">
              <h4 className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                50K+
              </h4>
              <p className="text-gray-600 text-lg">Health Goals Tracked</p>
            </div>
            <div className="text-center">
              <h4 className="text-4xl md:text-5xl font-bold text-yellow-600 mb-2">
                95%
              </h4>
              <p className="text-gray-600 text-lg">User Satisfaction</p>
            </div>
            <div className="text-center">
              <h4 className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">
                24/7
              </h4>
              <p className="text-gray-600 text-lg">Support Available</p>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div
        id="about"
        className="w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-white bg-opacity-50"
      >
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            About Health4U
          </h3>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Health4U is a comprehensive health management platform designed to
            empower individuals to take control of their wellness journey. Our
            mission is to make healthcare management accessible, intuitive, and
            effective for everyone.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            From tracking daily wellness goals to receiving preventive care
            reminders, Health4U provides the tools and insights you need to live
            a healthier, happier life.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-4xl mx-auto bg-linear-to-r from-blue-600 to-green-600 rounded-2xl p-12 text-center text-white shadow-lg">
          <h3 className="text-4xl font-bold mb-4">
            Ready to Transform Your Health?
          </h3>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of users already on their wellness journey with
            Health4U
          </p>
          <Link
            to="/signup"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition font-semibold text-lg inline-block"
          >
            Get Started Free
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full bg-gray-900 text-white px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-6xl mx-auto text-center">
          <p>
            &copy; 2025 Health4U. All rights reserved. | Your Health, Our
            Priority
          </p>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
