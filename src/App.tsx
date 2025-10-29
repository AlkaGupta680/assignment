 import { FeatureShowcase } from './components/FeatureShowcase';

function App() {
  return (
    <div className="bg-white">
      {/* Section 1 - Empty Scroll Area */}
      <section className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
            Feature Showcase
          </h1>
          <p className="text-xl text-gray-600">Scroll down to explore</p>
          <div className="animate-bounce mt-8">
            <svg
              className="w-6 h-6 mx-auto text-gray-400"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </section>

      {/* Section 2 - Feature Showcase with Sticky Scroll */}
      <FeatureShowcase />

      {/* Section 3 - Empty Scroll Area */}
      <section className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600">Experience all features today</p>
        </div>
      </section>
    </div>
  );
}

export default App;
