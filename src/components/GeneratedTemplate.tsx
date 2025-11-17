import { motion } from "motion/react";
import { Button } from "./ui/button";
import { ArrowLeft, Download, Code2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface GeneratedTemplateProps {
  businessName: string;
  businessType: string;
  designSpec: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    heroTitle: string;
    heroSubtitle: string;
    sections: string[];
    features: string[];
  };
  onBack: () => void;
}

export function GeneratedTemplate({ 
  businessName, 
  businessType, 
  designSpec,
  onBack 
}: GeneratedTemplateProps) {
  
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header 
        className="sticky top-0 z-50 backdrop-blur-lg border-b"
        style={{ 
          backgroundColor: `${designSpec.primaryColor}10`,
          borderColor: `${designSpec.primaryColor}30`
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                style={{ backgroundColor: designSpec.primaryColor }}
              >
                <span className="text-white text-xl">
                  {businessName.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h1 className="text-2xl">{businessName}</h1>
                <p className="text-sm text-gray-600">{businessType}</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              {designSpec.sections.slice(0, 4).map((section, idx) => (
                <a
                  key={idx}
                  href={`#${section.toLowerCase()}`}
                  className="text-gray-700 hover:text-gray-900 transition-colors"
                >
                  {section}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="relative py-24 px-6 overflow-hidden"
        style={{ 
          background: `linear-gradient(135deg, ${designSpec.primaryColor}15 0%, ${designSpec.secondaryColor}15 100%)`
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl md:text-6xl lg:text-7xl mb-6">
                {designSpec.heroTitle}
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {designSpec.heroSubtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="text-white shadow-lg"
                  style={{ backgroundColor: designSpec.primaryColor }}
                >
                  Get Started
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  style={{ borderColor: designSpec.primaryColor, color: designSpec.primaryColor }}
                >
                  Learn More
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div 
                className="aspect-square rounded-3xl shadow-2xl overflow-hidden"
                style={{ backgroundColor: designSpec.secondaryColor }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                  alt="Hero"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl mb-4">
              {designSpec.sections.includes("Features") ? "Our Features" : "What We Offer"}
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover what makes {businessName} special
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {designSpec.features.slice(0, 6).map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-2xl border-2 hover:shadow-xl transition-all duration-300"
                style={{ borderColor: `${designSpec.primaryColor}20` }}
              >
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${designSpec.accentColor}20` }}
                >
                  <span className="text-2xl" style={{ color: designSpec.accentColor }}>
                    {idx === 0 ? "🎯" : idx === 1 ? "⚡" : idx === 2 ? "🌟" : idx === 3 ? "💎" : idx === 4 ? "🚀" : "✨"}
                  </span>
                </div>
                <h4 className="text-xl mb-3">{feature}</h4>
                <p className="text-gray-600">
                  Experience excellence with our {feature.toLowerCase()} service
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="py-24 px-6"
        style={{ 
          background: `linear-gradient(135deg, ${designSpec.primaryColor} 0%, ${designSpec.accentColor} 100%)`
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl md:text-5xl text-white mb-6">
            Ready to Get Started?
          </h3>
          <p className="text-xl text-white/90 mb-8">
            Join us today and experience the difference
          </p>
          <Button
            size="lg"
            className="bg-white hover:bg-gray-100 shadow-xl h-14 px-8"
            style={{ color: designSpec.primaryColor }}
          >
            Contact Us Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-xl mb-4">{businessName}</h4>
              <p className="text-gray-400">
                {businessType} - Excellence in every detail
              </p>
            </div>
            {designSpec.sections.slice(0, 3).map((section, idx) => (
              <div key={idx}>
                <h5 className="mb-4">{section}</h5>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Learn More</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Our Services</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 {businessName}. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating Back Button */}
      <div className="fixed bottom-8 left-8 z-50">
        <Button
          onClick={onBack}
          className="bg-black hover:bg-gray-800 text-white shadow-2xl h-12 px-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Generator
        </Button>
      </div>
    </div>
  );
}
