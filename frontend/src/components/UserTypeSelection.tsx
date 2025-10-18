import { useNavigate } from 'react-router-dom';
import { User, Building, ArrowLeft } from "lucide-react";

  const UserTypeSelection = () => {
    const navigate = useNavigate();
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-indigo-900 flex items-center justify-center p-6">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Choose Your Usage Type</h2>
            <p className="text-xl text-white/80">Select how you'll be using the SOS detection system</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-8 border border-white/20 hover:border-blue-400 transition-all duration-300 cursor-pointer group"
                onClick={() => {
                  navigate('/setup', { state: { userType: 'personal' } });
                }}>
              <div className="text-center">
                <User className="h-20 w-20 text-blue-400 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold text-white mb-4">Personal Use</h3>
                <p className="text-white/80 mb-6">For individual and family emergency protection</p>
                <ul className="text-left text-white/70 space-y-2">
                  <li>• Personal emergency contacts</li>
                  <li>• Home address registration</li>
                  <li>• Local police station details</li>
                  <li>• Family member notifications</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-8 border border-white/20 hover:border-purple-400 transition-all duration-300 cursor-pointer group"
                onClick={() => {
                  navigate('/setup', { state: { userType: 'commercial' } });
                }}>
              <div className="text-center">
                <Building className="h-20 w-20 text-purple-400 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold text-white mb-4">Commercial Use</h3>
                <p className="text-white/80 mb-6">For businesses and commercial establishments</p>
                <ul className="text-left text-white/70 space-y-2">
                  <li>• Business license validation</li>
                  <li>• Commercial emergency protocols</li>
                  <li>• Multiple location support</li>
                  <li>• Corporate security integration</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <button 
              onClick={() => navigate('/')}
              className="text-white/60 hover:text-white transition-colors flex items-center justify-center"
            >
                <ArrowLeft className="inline-block mr-2" />
                Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  };

export default UserTypeSelection