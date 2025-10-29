import { ChevronLeft, ChevronRight } from 'lucide-react';
import { features } from '../data/features';
import { useScrollFeatures } from '../hooks/userScrollFeatures.ts';

export const FeatureShowcase = () => {
  const { activeFeature, setActiveFeature, isSticky, sectionRef } = useScrollFeatures(features.length);
  const currentFeature = features[activeFeature];

  const handlePrevious = () => {
    setActiveFeature((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setActiveFeature((prev) => Math.min(prev + 1, features.length - 1));
  };
// this is for section 2  
  return (
   <div
  ref={sectionRef}
  className={`bg-white ${isSticky ? 'sticky top-0' : ''}`}
  style={{ height: `${features.length * 100}vh` }} // 100vh per feature, adjust as needed
>
      <div className="min-h-screen bg-white flex items-center justify-center px-4 md:px-8 lg:px-16">
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16 items-center py-12">
          {/* Left Side - Feature Details */}
          <div className="space-y-6 order-1 lg:order-1">
            <h3 className="text-blue-500 text-lg md:text-xl font-medium">
              Feature No.{activeFeature + 1} -
            </h3>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              {currentFeature.title}
            </h2>

            <div className="space-y-3">
              {currentFeature.description.map((desc, index) => (
                <p key={index} className="text-gray-600 text-base md:text-lg leading-relaxed">
                  • {desc}
                </p>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-4 pt-4">
              <button
                onClick={handlePrevious}
                disabled={activeFeature === 0}
                className={`p-2 rounded-lg transition-all ${
                  activeFeature === 0
                    ? 'text-gray-300 cursor-not-allowed'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                aria-label="Previous feature"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="h-px flex-1 bg-gray-300 relative">
                <div
                  className="absolute left-0 top-0 h-full bg-blue-500 transition-all duration-500"
                  style={{ width: `${((activeFeature + 1) / features.length) * 100}%` }}
                />
              </div>

              <button
                onClick={handleNext}
                disabled={activeFeature === features.length - 1}
                className={`p-2 rounded-lg transition-all ${
                  activeFeature === features.length - 1
                    ? 'text-gray-300 cursor-not-allowed'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                aria-label="Next feature"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Right Side - iphone Mockup and Feature List */}
          <div className="space-y-8 order-2 lg:order-2">
            {/* iPhone Mockup */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 md:w-80 h-[500px] md:h-[600px] bg-black rounded-[3rem] p-3 shadow-2xl">
                  <div className="w-full h-full rounded-[2.5rem] overflow-hidden bg-white">
                    <img
                      src={currentFeature.image}
                      alt={currentFeature.title}
                      className="w-full h-full object-cover transition-opacity duration-500"
                    />
                  </div>
                </div>
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-8 bg-black rounded-b-3xl z-10" />
              </div>
             </div>
             </div>
          <div className="space-y-8 order-3 lg:order-3">
            {/* Feature List */}
            <div className="space-y-2 ">
              <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 ">
                Feature Showcase
              </h4>
              <div className="space-y-1">
                {features.map((feature, index) => (
                  <button
                    key={feature.id}
                    onClick={() => setActiveFeature(index)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all relative ${
                      activeFeature === index
                        ? 'text-gray-900 font-medium'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {activeFeature === index && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-r" />
                    )}
                    <span className="block pl-3">{feature.title}</span>
                  </button>
                ))}
              </div>
            </div>
            </div>  
          </div>
        </div>
     
    </div>
  );
};
