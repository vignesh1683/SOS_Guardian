import {
  ArrowRight,
  Shield,
  Brain,
  Zap,
  Eye,
  Phone,
  MapPin,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-red-400" />
              <h1 className="text-2xl font-bold text-white">SOS Guardian</h1>
            </div>
            <nav className="flex space-x-6">
              <a
                href="#about"
                className="text-white/80 hover:text-white transition-colors"
              >
                About
              </a>
              <a
                href="#features"
                className="text-white/80 hover:text-white transition-colors"
              >
                Features
              </a>
              <a
                href="#insights"
                className="text-white/80 hover:text-white transition-colors"
              >
                Insights
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold text-white mb-6">
            AI-Powered Hand Sign Detection for Emergency Response
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Revolutionary technology that recognizes SOS hand signals in
            real-time, providing instant emergency assistance when you need it
            most.
          </p>
          <button
            onClick={() => navigate("/usertype")}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Try Now <ArrowRight className="inline ml-2 h-5 w-5" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-black/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-white mb-8">
              About Our Technology
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
                <Brain className="h-12 w-12 text-blue-400 mb-4 mx-auto" />
                <h4 className="text-xl font-semibold text-white mb-3">
                  Advanced AI Detection
                </h4>
                <p className="text-white/80">
                  Our neural network model is trained on thousands of hand
                  gesture samples, achieving 98.5% accuracy in real-time
                  detection of SOS signals.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
                <Zap className="h-12 w-12 text-yellow-400 mb-4 mx-auto" />
                <h4 className="text-xl font-semibold text-white mb-3">
                  Instant Response
                </h4>
                <p className="text-white/80">
                  Lightning-fast processing ensures emergency services are
                  contacted within 3 seconds of detecting a valid SOS hand
                  signal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Key Features
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Eye className="h-16 w-16 text-green-400 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-white mb-3">
                Real-time Detection
              </h4>
              <p className="text-white/80">
                Continuous monitoring with instant recognition
              </p>
            </div>
            <div className="text-center">
              <Phone className="h-16 w-16 text-blue-400 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-white mb-3">
                Auto Emergency Call
              </h4>
              <p className="text-white/80">
                Automatic alerts to emergency contacts and police
              </p>
            </div>
            <div className="text-center">
              <MapPin className="h-16 w-16 text-purple-400 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-white mb-3">
                Location Tracking
              </h4>
              <p className="text-white/80">
                Precise location sharing for faster response
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section id="insights" className="py-20 bg-black/30">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Performance Insights
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
              <h4 className="text-xl font-semibold text-white mb-4">
                Detection Accuracy
              </h4>
              <div className="mb-4">
                <div className="flex justify-between text-white/80 mb-2">
                  <span>SOS Signal Recognition</span>
                  <span>98.5%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: "98.5%" }}
                  ></div>
                </div>
              </div>
              <div className="mb-4">
                <div className="flex justify-between text-white/80 mb-2">
                  <span>False Positive Rate</span>
                  <span>0.8%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full"
                    style={{ width: "0.8%" }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
              <h4 className="text-xl font-semibold text-white mb-4">
                Response Times
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between text-white/80">
                  <span>Average Detection Time</span>
                  <span className="text-green-400">0.3s</span>
                </div>
                <div className="flex justify-between text-white/80">
                  <span>Emergency Alert Time</span>
                  <span className="text-blue-400">2.8s</span>
                </div>
                <div className="flex justify-between text-white/80">
                  <span>Location Accuracy</span>
                  <span className="text-purple-400">±5 meters</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
