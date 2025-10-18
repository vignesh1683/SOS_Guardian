import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft } from "lucide-react";

 const Setup = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const userType = location.state?.userType || 'personal';

    // Define the shape of your form data
    type PersonalForm = {
        name: string;
        contact: string;
        address: string;
        emergencyName: string;
        emergencyContact: string;
        policeStation: string;
        policeContact: string;
    };

    type CommercialForm = {
        companyName: string;
        licenseNumber: string;
        address: string;
        contact: string;
        emergencyName: string;
        emergencyContact: string;
        policeStation: string;
        policeContact: string;
    };

    type FormData = {
        personal: PersonalForm;
        commercial: CommercialForm;
    };

    // Add formData state and setFormData function
    const [formData, setFormData] = React.useState<FormData>(
        location.state?.formData || {
            personal: {
                name: '',
                contact: '',
                address: '',
                emergencyName: '',
                emergencyContact: '',
                policeStation: '',
                policeContact: '',
            },
            commercial: {
                companyName: '',
                licenseNumber: '',
                address: '',
                contact: '',
                emergencyName: '',
                emergencyContact: '',
                policeStation: '',
                policeContact: '',
            }
        }
    );

    // Add state for field errors
    const [errors, setErrors] = React.useState<{[key: string]: string}>({});

    const handleInputChange = (
        type: 'personal' | 'commercial',
        field: string,
        value: string
    ) => {
        // Validate input based on field type
        let isValid = true;
        let errorMessage = '';

        if (field === 'name' || field === 'companyName' || field === 'emergencyName' || field === 'policeStation') {
            // Name fields should only contain letters and spaces
            if (!/^[a-zA-Z\s]*$/.test(value)) {
                isValid = false;
                errorMessage = 'Only letters and spaces are allowed';
            }
        } else if (field === 'contact' || field === 'emergencyContact' || field === 'policeContact') {
            // Contact fields should only contain numbers and be exactly 10 digits
            if (!/^\d*$/.test(value)) {
                isValid = false;
                errorMessage = 'Only numbers are allowed';
            } else if (value.length > 10) {
                isValid = false;
                errorMessage = 'Maximum 10 digits allowed';
            } else if (value.length > 0 && value.length < 10) {
                isValid = false;
                errorMessage = 'Must be exactly 10 digits';
            }
        }

        // Update form data
        setFormData((prev: FormData) => ({
            ...prev,
            [type]: {
                ...prev[type],
                [field]: value
            }
        }));

        // Update errors
        const errorKey = `${type}.${field}`;
        setErrors((prev) => ({
            ...prev,
            [errorKey]: errorMessage
        }));
    };

    const validateForm = () => {
        let isFormValid = true;
        const newErrors: {[key: string]: string} = {};

        if (userType === 'personal') {
            const personalData = formData.personal;
            
            if (!personalData.name) {
                newErrors['personal.name'] = 'Name is required';
                isFormValid = false;
            }
            if (!personalData.contact) {
                newErrors['personal.contact'] = 'Contact number is required';
                isFormValid = false;
            } else if (personalData.contact.length !== 10) {
                newErrors['personal.contact'] = 'Contact number must be exactly 10 digits';
                isFormValid = false;
            }
            if (!personalData.address) {
                newErrors['personal.address'] = 'Address is required';
                isFormValid = false;
            }
            if (!personalData.emergencyName) {
                newErrors['personal.emergencyName'] = 'Emergency contact name is required';
                isFormValid = false;
            }
            if (!personalData.emergencyContact) {
                newErrors['personal.emergencyContact'] = 'Emergency contact number is required';
                isFormValid = false;
            } else if (personalData.emergencyContact.length !== 10) {
                newErrors['personal.emergencyContact'] = 'Emergency contact number must be exactly 10 digits';
                isFormValid = false;
            }
            if (!personalData.policeStation) {
                newErrors['personal.policeStation'] = 'Police station is required';
                isFormValid = false;
            }
            if (!personalData.policeContact) {
                newErrors['personal.policeContact'] = 'Police contact number is required';
                isFormValid = false;
            } else if (personalData.policeContact.length !== 10) {
                newErrors['personal.policeContact'] = 'Police contact number must be exactly 10 digits';
                isFormValid = false;
            }
        } else {
            const commercialData = formData.commercial;
            
            if (!commercialData.companyName) {
                newErrors['commercial.companyName'] = 'Company name is required';
                isFormValid = false;
            }
            if (!commercialData.licenseNumber) {
                newErrors['commercial.licenseNumber'] = 'License number is required';
                isFormValid = false;
            }
            if (!commercialData.address) {
                newErrors['commercial.address'] = 'Address is required';
                isFormValid = false;
            }
            if (!commercialData.contact) {
                newErrors['commercial.contact'] = 'Contact number is required';
                isFormValid = false;
            } else if (commercialData.contact.length !== 10) {
                newErrors['commercial.contact'] = 'Contact number must be exactly 10 digits';
                isFormValid = false;
            }
            if (!commercialData.emergencyName) {
                newErrors['commercial.emergencyName'] = 'Emergency contact name is required';
                isFormValid = false;
            }
            if (!commercialData.emergencyContact) {
                newErrors['commercial.emergencyContact'] = 'Emergency contact number is required';
                isFormValid = false;
            } else if (commercialData.emergencyContact.length !== 10) {
                newErrors['commercial.emergencyContact'] = 'Emergency contact number must be exactly 10 digits';
                isFormValid = false;
            }
            if (!commercialData.policeStation) {
                newErrors['commercial.policeStation'] = 'Police station is required';
                isFormValid = false;
            }
            if (!commercialData.policeContact) {
                newErrors['commercial.policeContact'] = 'Police contact number is required';
                isFormValid = false;
            } else if (commercialData.policeContact.length !== 10) {
                newErrors['commercial.policeContact'] = 'Police contact number must be exactly 10 digits';
                isFormValid = false;
            }
        }
        
        setErrors(newErrors);
        return isFormValid;
    };

    const handleValidateAndContinue = () => {
        if (validateForm()) {
            navigate('/detection', { 
                state: { 
                    userType: userType,
                    formData: formData 
                } 
            });
        }
    };

    const getFieldError = (type: 'personal' | 'commercial', field: string) => {
        return errors[`${type}.${field}`] || '';
    };

    return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-indigo-900 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            {userType === 'personal' ? 'Personal Information Setup' : 'Commercial Setup'}
          </h2>
          <p className="text-white/80">Please provide the required information for emergency response</p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-lg p-8 border border-white/20">
          {userType === 'personal' ? (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white mb-2">Full Name *</label>
                  <input
                    type="text"
                    className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none ${
                      getFieldError('personal', 'name') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                    }`}
                    placeholder="Enter your full name"
                    value={formData.personal.name}
                    onChange={(e) => handleInputChange('personal', 'name', e.target.value)}
                  />
                  {getFieldError('personal', 'name') && (
                    <p className="text-red-400 text-sm mt-1">{getFieldError('personal', 'name')}</p>
                  )}
                </div>
                <div>
                  <label className="block text-white mb-2">Contact Number *</label>
                  <input
                    type="tel"
                    className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none ${
                      getFieldError('personal', 'contact') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                    }`}
                    placeholder="Enter your phone number"
                    value={formData.personal.contact}
                    onChange={(e) => handleInputChange('personal', 'contact', e.target.value)}
                  />
                  {getFieldError('personal', 'contact') && (
                    <p className="text-red-400 text-sm mt-1">{getFieldError('personal', 'contact')}</p>
                  )}
                </div>
              </div>
              
              <div>
                <label className="block text-white mb-2">Address *</label>
                <textarea
                  className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none h-20 ${
                    getFieldError('personal', 'address') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                  }`}
                  placeholder="Enter your complete address"
                  value={formData.personal.address}
                  onChange={(e) => handleInputChange('personal', 'address', e.target.value)}
                />
                {getFieldError('personal', 'address') && (
                  <p className="text-red-400 text-sm mt-1">{getFieldError('personal', 'address')}</p>
                )}
              </div>

              <div className="border-t border-white/20 pt-6">
                <h3 className="text-xl font-semibold text-white mb-4">Emergency Contact</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white mb-2">Emergency Contact Name *</label>
                    <input
                      type="text"
                      className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none ${
                        getFieldError('personal', 'emergencyName') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                      }`}
                      placeholder="Emergency contact name"
                      value={formData.personal.emergencyName}
                      onChange={(e) => handleInputChange('personal', 'emergencyName', e.target.value)}
                    />
                    {getFieldError('personal', 'emergencyName') && (
                      <p className="text-red-400 text-sm mt-1">{getFieldError('personal', 'emergencyName')}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-white mb-2">Emergency Contact Number *</label>
                    <input
                      type="tel"
                      className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none ${
                        getFieldError('personal', 'emergencyContact') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                      }`}
                      placeholder="Emergency contact number"
                      value={formData.personal.emergencyContact}
                      onChange={(e) => handleInputChange('personal', 'emergencyContact', e.target.value)}
                    />
                    {getFieldError('personal', 'emergencyContact') && (
                      <p className="text-red-400 text-sm mt-1">{getFieldError('personal', 'emergencyContact')}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-white/20 pt-6">
                <h3 className="text-xl font-semibold text-white mb-4">Police Details</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white mb-2">Nearest Police Station *</label>
                    <input
                      type="text"
                      className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none ${
                        getFieldError('personal', 'policeStation') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                      }`}
                      placeholder="Police station name"
                      value={formData.personal.policeStation}
                      onChange={(e) => handleInputChange('personal', 'policeStation', e.target.value)}
                    />
                    {getFieldError('personal', 'policeStation') && (
                      <p className="text-red-400 text-sm mt-1">{getFieldError('personal', 'policeStation')}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-white mb-2">Police Contact Number *</label>
                    <input
                      type="tel"
                      className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none ${
                        getFieldError('personal', 'policeContact') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                      }`}
                      placeholder="Police contact number"
                      value={formData.personal.policeContact}
                      onChange={(e) => handleInputChange('personal', 'policeContact', e.target.value)}
                    />
                    {getFieldError('personal', 'policeContact') && (
                      <p className="text-red-400 text-sm mt-1">{getFieldError('personal', 'policeContact')}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white mb-2">Company Name *</label>
                  <input
                    type="text"
                    className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none ${
                      getFieldError('commercial', 'companyName') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                    }`}
                    placeholder="Enter company name"
                    value={formData.commercial.companyName}
                    onChange={(e) => handleInputChange('commercial', 'companyName', e.target.value)}
                  />
                  {getFieldError('commercial', 'companyName') && (
                    <p className="text-red-400 text-sm mt-1">{getFieldError('commercial', 'companyName')}</p>
                  )}
                </div>
                <div>
                  <label className="block text-white mb-2">License Number *</label>
                  <input
                    type="text"
                    className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none ${
                      getFieldError('commercial', 'licenseNumber') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                    }`}
                    placeholder="Business license number"
                    value={formData.commercial.licenseNumber}
                    onChange={(e) => handleInputChange('commercial', 'licenseNumber', e.target.value)}
                  />
                  {getFieldError('commercial', 'licenseNumber') && (
                    <p className="text-red-400 text-sm mt-1">{getFieldError('commercial', 'licenseNumber')}</p>
                  )}
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white mb-2">Business Address *</label>
                  <textarea
                    className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none h-20 ${
                      getFieldError('commercial', 'address') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                    }`}
                    placeholder="Enter business address"
                    value={formData.commercial.address}
                    onChange={(e) => handleInputChange('commercial', 'address', e.target.value)}
                  />
                  {getFieldError('commercial', 'address') && (
                    <p className="text-red-400 text-sm mt-1">{getFieldError('commercial', 'address')}</p>
                  )}
                </div>
                <div>
                  <label className="block text-white mb-2">Business Contact *</label>
                  <input
                    type="tel"
                    className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none ${
                      getFieldError('commercial', 'contact') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                    }`}
                    placeholder="Business phone number"
                    value={formData.commercial.contact}
                    onChange={(e) => handleInputChange('commercial', 'contact', e.target.value)}
                  />
                  {getFieldError('commercial', 'contact') && (
                    <p className="text-red-400 text-sm mt-1">{getFieldError('commercial', 'contact')}</p>
                  )}
                </div>
              </div>

              <div className="border-t border-white/20 pt-6">
                <h3 className="text-xl font-semibold text-white mb-4">Emergency Contact</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white mb-2">Emergency Contact Name *</label>
                    <input
                      type="text"
                      className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none ${
                        getFieldError('commercial', 'emergencyName') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                      }`}
                      placeholder="Emergency contact name"
                      value={formData.commercial.emergencyName}
                      onChange={(e) => handleInputChange('commercial', 'emergencyName', e.target.value)}
                    />
                    {getFieldError('commercial', 'emergencyName') && (
                      <p className="text-red-400 text-sm mt-1">{getFieldError('commercial', 'emergencyName')}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-white mb-2">Emergency Contact Number *</label>
                    <input
                      type="tel"
                      className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none ${
                        getFieldError('commercial', 'emergencyContact') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                      }`}
                      placeholder="Emergency contact number"
                      value={formData.commercial.emergencyContact}
                      onChange={(e) => handleInputChange('commercial', 'emergencyContact', e.target.value)}
                    />
                    {getFieldError('commercial', 'emergencyContact') && (
                      <p className="text-red-400 text-sm mt-1">{getFieldError('commercial', 'emergencyContact')}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-white/20 pt-6">
                <h3 className="text-xl font-semibold text-white mb-4">Police Details</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white mb-2">Nearest Police Station *</label>
                    <input
                      type="text"
                      className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none ${
                        getFieldError('commercial', 'policeStation') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                      }`}
                      placeholder="Police station name"
                      value={formData.commercial.policeStation}
                      onChange={(e) => handleInputChange('commercial', 'policeStation', e.target.value)}
                    />
                    {getFieldError('commercial', 'policeStation') && (
                      <p className="text-red-400 text-sm mt-1">{getFieldError('commercial', 'policeStation')}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-white mb-2">Police Contact Number *</label>
                    <input
                      type="tel"
                      className={`w-full p-3 bg-white/20 border rounded-lg text-white placeholder-white/60 focus:outline-none ${
                        getFieldError('commercial', 'policeContact') ? 'border-red-400 focus:border-red-400' : 'border-white/30 focus:border-blue-400'
                      }`}
                      placeholder="Police contact number"
                      value={formData.commercial.policeContact}
                      onChange={(e) => handleInputChange('commercial', 'policeContact', e.target.value)}
                    />
                    {getFieldError('commercial', 'policeContact') && (
                      <p className="text-red-400 text-sm mt-1">{getFieldError('commercial', 'policeContact')}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8">
            <button 
                onClick={() => navigate('/usertype')}
              className="px-6 py-3 text-white/60 hover:text-white transition-colors flex items-center justify-center"
            >
                <ArrowLeft className="inline-block mr-2" />
                Back to User Type
            </button>
            <button 
                onClick={handleValidateAndContinue}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Validate & Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Setup