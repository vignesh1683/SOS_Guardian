import { useLocation, useNavigate } from "react-router-dom";
import { Camera, CheckCircle, AlertTriangle, ArrowLeft } from "lucide-react";

const Detection = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const userType = location.state?.userType || "personal";
  const formData = location.state?.formData || {
    personal: {
      name: "",
      contact: "",
      address: "",
      emergencyName: "",
      emergencyContact: "",
      policeStation: "",
      policeContact: "",
    },
    commercial: {
      companyName: "",
      licenseNumber: "",
      address: "",
      contact: "",
      emergencyName: "",
      emergencyContact: "",
      policeStation: "",
      policeContact: "",
    },
  };

  const handleGoBack = () => {
    navigate('/setup', { 
      state: { 
        userType: userType,
        formData: formData 
      } 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-indigo-900 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={handleGoBack}
            className="flex items-center text-white/60 hover:text-white transition-colors group"
          >
            <ArrowLeft className="h-5 w-5 mr-2 group-hover:translate-x-[-2px] transition-transform" />
            Back to Setup
          </button>
          <div className="text-center flex-1">
            <h2 className="text-3xl font-bold text-white mb-4">
              SOS Hand Sign Detection System
            </h2>
            <p className="text-white/80">
              System is ready to detect SOS hand signals
            </p>
          </div>
          <div className="w-[120px]"></div> {/* Spacer for centering */}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Camera Feed */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-4">
                Live Camera Feed
              </h3>
              <div className="bg-black/50 rounded-lg h-96 flex items-center justify-center border-2 border-dashed border-white/30">
                <div className="text-center">
                  <Camera className="h-20 w-20 text-white/60 mx-auto mb-4" />
                  <p className="text-white/60 text-lg">
                    Camera feed will appear here
                  </p>
                  <p className="text-white/40 text-sm mt-2">
                    Python detection model integration point
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-center">
                <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                  Start Detection
                </button>
              </div>
            </div>
          </div>

          {/* Status Panel */}
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-4">
                System Status
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Camera</span>
                  <span className="text-green-400 flex items-center">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/80">AI Model</span>
                  <span className="text-green-400 flex items-center">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Loaded
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Emergency Contacts</span>
                  <span className="text-green-400 flex items-center">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Ready
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-4">
                Detection Info
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-white/80">Confidence Threshold</span>
                  <span className="text-white">85%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/80">Detection Rate</span>
                  <span className="text-white">30 FPS</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/80">User Type</span>
                  <span className="text-white capitalize">{userType}</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-4">
                Emergency Contacts
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Primary Contact:</span>
                  <span className="text-white text-sm">
                    {userType === "personal"
                      ? formData.personal.emergencyName || "Not provided"
                      : formData.commercial.emergencyName || "Not provided"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Contact Number:</span>
                  <span className="text-white text-sm">
                    {userType === "personal"
                      ? formData.personal.emergencyContact || "Not provided"
                      : formData.commercial.emergencyContact || "Not provided"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Police Station:</span>
                  <span className="text-white text-sm">
                    {userType === "personal"
                      ? formData.personal.policeStation || "Not provided"
                      : formData.commercial.policeStation || "Not provided"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Police Contact:</span>
                  <span className="text-white text-sm">
                    {userType === "personal"
                      ? formData.personal.policeContact || "Not provided"
                      : formData.commercial.policeContact || "Not provided"}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-4">
                User Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-white/80">
                    {userType === "personal" ? "Name:" : "Company:"}
                  </span>
                  <span className="text-white text-sm">
                    {userType === "personal"
                      ? formData.personal.name || "Not provided"
                      : formData.commercial.companyName || "Not provided"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Contact:</span>
                  <span className="text-white text-sm">
                    {userType === "personal"
                      ? formData.personal.contact || "Not provided"
                      : formData.commercial.contact || "Not provided"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Address:</span>
                  <span className="text-white text-sm truncate max-w-[150px]">
                    {userType === "personal"
                      ? formData.personal.address || "Not provided"
                      : formData.commercial.address || "Not provided"}
                  </span>
                </div>
                {userType === "commercial" && (
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">License:</span>
                    <span className="text-white text-sm">
                      {formData.commercial.licenseNumber || "Not provided"}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="bg-amber-900/30 border border-amber-500/50 rounded-lg p-4 max-w-2xl mx-auto">
            <div className="flex items-center justify-center text-amber-400 mb-2">
              <AlertTriangle className="h-5 w-5 mr-2" />
              <span className="font-semibold">Important</span>
            </div>
            <p className="text-amber-200 text-sm">
              This system will automatically contact emergency services when an
              SOS hand signal is detected. Ensure you're in a safe environment
              before testing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Detection;
