import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Sparkles, Loader2, Wand2, X, Copy, CheckCircle2, Eye } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { GoogleGenerativeAI } from "@google/generative-ai";

interface DesignSpec {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  heroTitle: string;
  heroSubtitle: string;
  sections: string[];
  features: string[];
}

interface GenerateWebsiteFormProps {
  onGenerate?: (designSpec: DesignSpec, businessName: string, businessType: string) => void;
}

export function GenerateWebsiteForm({ onGenerate }: GenerateWebsiteFormProps) {
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<string | null>(null);
  const [designSpec, setDesignSpec] = useState<DesignSpec | null>(null);
  const [showResultModal, setShowResultModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!businessName.trim() || !prompt.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsGenerating(true);

    try {
      // Initialize Google Gemini AI
      const genAI = new GoogleGenerativeAI("AIzaSyChKs7f7BKCQGgrNJXvUCjy5pBE-7jlukg");
      // Using Gemini 2.0 Flash (experimental) - Latest and fastest model
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

      const userPrompt = `You are an expert web designer. Generate a website design specification for this business:

Business Name: ${businessName}
Business Type: ${businessType || 'General Business'}
Requirements: ${prompt}

You MUST respond with ONLY a valid JSON object (no markdown, no explanation, no extra text) with this exact structure:
{
  "primaryColor": "#hexcode",
  "secondaryColor": "#hexcode",
  "accentColor": "#hexcode",
  "heroTitle": "Catchy main headline for ${businessName}",
  "heroSubtitle": "Compelling subtitle that describes what they do",
  "sections": ["Home", "About", "Services", "Contact", "etc"],
  "features": ["Feature 1", "Feature 2", "Feature 3", "Feature 4", "Feature 5", "Feature 6"],
  "designStyle": "Modern/Minimalist/Bold/etc",
  "fullDescription": "A detailed multi-paragraph description of the complete design vision"
}

Make it specific to ${businessType} business. Choose colors that match the industry. Be creative and professional.`;

      const result = await model.generateContent(userPrompt);
      const response = await result.response;
      const text = response.text();

      // Parse the JSON response
      let parsedSpec: DesignSpec & { designStyle: string; fullDescription: string };
      try {
        // Remove markdown code blocks if present
        const cleanedText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        parsedSpec = JSON.parse(cleanedText);
      } catch (parseError) {
        console.error("Failed to parse JSON:", text);
        throw new Error("Failed to parse AI response. Please try again.");
      }

      setDesignSpec(parsedSpec);
      setGeneratedResult(parsedSpec.fullDescription || text);
      setShowResultModal(true);
      toast.success("🎉 Website design generated successfully!");

      if (onGenerate) {
        onGenerate(parsedSpec, businessName, businessType);
      }
    } catch (error) {
      console.error("Generation error:", error);
      toast.error("Failed to generate design. Please check your API key or try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (generatedResult) {
      navigator.clipboard.writeText(generatedResult);
      setCopied(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full"
      >
        <Card className="bg-[#1a1a1a] border-[#ff6b35]/30 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="p-8 md:p-10">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-gradient-to-br from-[#ff6b35] to-[#ff8c42] rounded-2xl flex items-center justify-center shadow-lg">
                <Wand2 className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-3xl text-white">
                    Generate Your Website
                  </h3>
                  <span className="px-3 py-1 bg-gradient-to-r from-[#ff6b35]/20 to-[#ff8c42]/20 border border-[#ff6b35]/50 rounded-full text-xs tracking-wider text-[#ff6b35] uppercase">
                    Beta
                  </span>
                </div>
                <p className="text-gray-400">
                  Describe your vision, and we'll create a custom design
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Business Name */}
                <div className="space-y-2">
                  <label className="text-sm text-gray-300">
                    Business Name <span className="text-[#ff6b35]">*</span>
                  </label>
                  <Input
                    placeholder="e.g., Artisan Coffee Co."
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="bg-black/40 border-gray-700 text-white placeholder:text-gray-500 focus:border-[#ff6b35] focus:ring-[#ff6b35]/20 h-12"
                  />
                </div>

                {/* Business Type */}
                <div className="space-y-2">
                  <label className="text-sm text-gray-300">
                    Business Type
                  </label>
                  <Input
                    placeholder="e.g., Bakery, Fitness, Consulting"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="bg-black/40 border-gray-700 text-white placeholder:text-gray-500 focus:border-[#ff6b35] focus:ring-[#ff6b35]/20 h-12"
                  />
                </div>
              </div>

              {/* Prompt */}
              <div className="space-y-2">
                <label className="text-sm text-gray-300">
                  Describe Your Website <span className="text-[#ff6b35]">*</span>
                </label>
                <Textarea
                  placeholder="Describe your ideal website design, features, style, and any specific requirements..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="bg-black/40 border-gray-700 text-white placeholder:text-gray-500 focus:border-[#ff6b35] focus:ring-[#ff6b35]/20 min-h-[120px] resize-none"
                />
                <p className="text-xs text-gray-500">
                  Example: "A modern, minimalist website for my organic bakery with warm colors, featuring an online menu, customer testimonials, and a contact form"
                </p>
              </div>

              {/* Generate Button */}
              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full h-14 bg-gradient-to-r from-[#ff6b35] to-[#ff8c42] hover:from-[#ff5722] hover:to-[#ff6b35] text-white shadow-lg shadow-[#ff6b35]/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff6b35]/30 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Generating Your Design...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate Website Design
                  </>
                )}
              </Button>
            </div>

            {/* Info Box */}
            <div className="mt-6 p-4 bg-[#ff6b35]/10 border border-[#ff6b35]/30 rounded-xl">
              <p className="text-sm text-gray-400 leading-relaxed">
                <span className="text-[#ff6b35]">💡 Tip:</span> Be specific about your preferences! 
                Mention colors, style (modern, vintage, minimalist), sections you need (gallery, booking, shop), 
                and your target audience.
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Result Modal */}
      <AnimatePresence>
        {showResultModal && generatedResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowResultModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1a1a1a] border border-[#ff6b35]/30 rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#ff6b35]/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#ff6b35] to-[#ff8c42] rounded-lg flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white">Generated Design Specification</h3>
                    <p className="text-sm text-gray-400">For {businessName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    onClick={handleCopy}
                    variant="outline"
                    size="sm"
                    className="bg-black/40 border-gray-700 text-gray-300 hover:bg-[#ff6b35]/10 hover:border-[#ff6b35]/50 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={() => setShowResultModal(false)}
                    variant="ghost"
                    size="sm"
                    className="text-gray-400 hover:text-white hover:bg-white/5"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(80vh-180px)]">
                {designSpec && (
                  <div className="space-y-6">
                    {/* Color Palette */}
                    <div>
                      <h4 className="text-lg text-white mb-3">Color Palette</h4>
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <div 
                            className="w-full h-20 rounded-lg mb-2"
                            style={{ backgroundColor: designSpec.primaryColor }}
                          />
                          <p className="text-sm text-gray-400">Primary: {designSpec.primaryColor}</p>
                        </div>
                        <div className="flex-1">
                          <div 
                            className="w-full h-20 rounded-lg mb-2"
                            style={{ backgroundColor: designSpec.secondaryColor }}
                          />
                          <p className="text-sm text-gray-400">Secondary: {designSpec.secondaryColor}</p>
                        </div>
                        <div className="flex-1">
                          <div 
                            className="w-full h-20 rounded-lg mb-2"
                            style={{ backgroundColor: designSpec.accentColor }}
                          />
                          <p className="text-sm text-gray-400">Accent: {designSpec.accentColor}</p>
                        </div>
                      </div>
                    </div>

                    {/* Hero Content */}
                    <div>
                      <h4 className="text-lg text-white mb-3">Hero Section</h4>
                      <div className="bg-black/40 p-4 rounded-lg border border-gray-700">
                        <p className="text-2xl text-white mb-2">{designSpec.heroTitle}</p>
                        <p className="text-gray-400">{designSpec.heroSubtitle}</p>
                      </div>
                    </div>

                    {/* Sections */}
                    <div>
                      <h4 className="text-lg text-white mb-3">Website Sections</h4>
                      <div className="flex flex-wrap gap-2">
                        {designSpec.sections.map((section, idx) => (
                          <span 
                            key={idx}
                            className="px-3 py-1 bg-[#ff6b35]/20 border border-[#ff6b35]/40 rounded-full text-sm text-gray-300"
                          >
                            {section}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="text-lg text-white mb-3">Key Features</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {designSpec.features.map((feature, idx) => (
                          <div 
                            key={idx}
                            className="p-3 bg-black/40 rounded-lg border border-gray-700 text-sm text-gray-300"
                          >
                            ✓ {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Full Description */}
                    {generatedResult && (
                      <div>
                        <h4 className="text-lg text-white mb-3">Design Vision</h4>
                        <div className="text-sm text-gray-400 leading-relaxed whitespace-pre-wrap">
                          {generatedResult}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-[#ff6b35]/20 bg-black/20">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-gray-500">
                    Ready to see your generated website?
                  </p>
                  <div className="flex gap-3">
                    <Button
                      onClick={() => setShowResultModal(false)}
                      variant="outline"
                      className="bg-black/40 border-gray-700 text-gray-300 hover:bg-white/5"
                    >
                      Close
                    </Button>
                    <Button
                      onClick={() => {
                        setShowResultModal(false);
                        // Trigger the preview
                        if (onGenerate && designSpec) {
                          onGenerate(designSpec, businessName, businessType);
                        }
                      }}
                      className="bg-gradient-to-r from-[#ff6b35] to-[#ff8c42] hover:from-[#ff5722] hover:to-[#ff6b35] text-white"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Live Website
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
