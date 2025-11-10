import React, { useState } from 'react';

// Define the list of Canadian Provinces for the dropdown
const provinces = [
  "Choose...",
  "Alberta",
  "British Columbia",
  "Manitoba",
  "New Brunswick",
  "Newfoundland and Labrador",
  "Nova Scotia",
  "Ontario",
  "Prince Edward Island",
  "Quebec",
  "Saskatchewan",
];

function DataEntryForm() {
  // 1. STATE: Initialize state to hold all form data
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    address1: '',
    address2: '',
    city: '',
    province: '', // Initial state for province is empty string
    postalCode: '',
    agreeTerms: false,
  });

  // 2. NEW STATE: State to store the data ONLY AFTER a successful submission
  const [submittedData, setSubmittedData] = useState(null);

  // Generic change handler for all inputs
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    
    // Handle checkbox (checked) vs text/select inputs (value)
    setFormData(prevFormData => ({
      ...prevFormData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Form submission logic
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Form Submitted!', formData);
    
    // IMPORTANT: Store the current form data in the submittedData state for display
    setSubmittedData(formData);
    
    // Clear the current form fields if desired (optional)
    // setFormData({
    //   email: '', fullName: '', address1: '', address2: '', 
    //   city: '', province: '', postalCode: '', agreeTerms: false,
    // });
    
    // Use a custom message box instead of alert()
    document.getElementById('submission-message').innerText = 
        `Form submitted successfully! Scroll down to see the output.`;
  };

  const renderSubmittedData = () => {
    if (!submittedData) return null;

    // Use a helper object to define the display order and labels
    const fieldsToDisplay = [
      { key: 'email', label: 'Email' },
      { key: 'fullName', label: 'Full Name' },
      // Note: We combine Address 1 and Address 2 for a cleaner display
      { key: 'address1', label: 'Address' }, 
      { key: 'city', label: 'City' },
      { key: 'province', label: 'Province' },
      { key: 'postalCode', label: 'Postal Code' },
    ];

    // Check if Address 2 has content and append it to Address 1 for display
    const fullAddress = submittedData.address1 + 
      (submittedData.address2 ? ` (${submittedData.address2})` : '');


    return (
      <div className="mt-5 p-4 mb-5" 
           style={{ 
             border: '3px solid #35b910ff', 
             borderRadius: '0.5rem',
             backgroundColor: ' #ffffffff' 
           }}>
        
        {fieldsToDisplay.map((field) => {
          let value = submittedData[field.key];
          
          // Custom handling for Address field
          if (field.key === 'address1') {
             value = fullAddress;
          }
          
          // Skip the address2 field explicitly since we handled it above
          if (field.key === 'address2') return null;

          return (
            <div key={field.key} className="d-flex align-items-baseline mb-2">
              {/* Left side: Bold Green Label */}
              <span className="font-bold mr-2" 
                    style={{ 
                      color: '#10b91eff', // Emerald green color
                      minWidth: '140px', // Ensures labels align vertically
                      textAlign: 'right'
                    }}>
                {field.label}:
              </span>
              {/* Right side: Value */}
              <span className="ml-2 font-mono text-gray-800 flex-grow">
                {value}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="container mt-5">
      {/* 1. Form Card */}
      <div 
        className="card p-4 mx-auto shadow-lg mb-5" 
        style={{ 
          maxWidth: '700px', 
          border: '3px solid #10b924ff', // Emerald green border
          borderRadius: '1rem'
        }}
      >
        <h2 className="text-center mb-5 font-bold text-3xl">Data Entry Form</h2>
        <form onSubmit={handleSubmit}>

          {/* ROW 1: Email and Name (50/50 split) */}
          <div className="row mb-3">
            <div className="col-md-6">
              <label htmlFor="email" className="form-label font-semibold">Email</label>
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="fullName" className="form-label font-semibold">Name</label>
              <input
                type="text"
                className="form-control"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                required
              />
            </div>
          </div>
          
          {/* ROW 2: Address 1 (Full width) */}
          <div className="mb-3">
            <label htmlFor="address1" className="form-label font-semibold">Address</label>
            <input
              type="text"
              className="form-control"
              id="address1"
              name="address1"
              value={formData.address1}
              onChange={handleChange}
              placeholder="1234 Main St"
              required
            />
          </div>

          {/* ROW 3: Address 2 (Full width) */}
          <div className="mb-3">
            <label htmlFor="address2" className="form-label font-semibold">Address 2</label>
            <input
              type="text"
              className="form-control"
              id="address2"
              name="address2"
              value={formData.address2}
              onChange={handleChange}
              placeholder="Apartment, studio, or floor"
            />
          </div>
          
          {/* ROW 4: City, Province, Postal Code (3-way split) */}
          <div className="row mb-4">
            
            {/* City Input (col-4) */}
            <div className="col-md-4">
              <label htmlFor="city" className="form-label font-semibold">City</label>
              <input
                type="text"
                className="form-control"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>
            
            {/* Province Select (Dropdown) (col-4) */}
            <div className="col-md-4">
              <label htmlFor="province" className="form-label font-semibold">Province</label>
              <select
                id="province"
                name="province"
                className="form-select" // Bootstrap class for styling select
                value={formData.province}
                onChange={handleChange}
                required
              >
                {/* Dynamically create the <option> tags from the provinces array */}
                {provinces.map((prov, index) => (
                  <option 
                    key={index} 
                    value={prov === "Choose..." ? "" : prov} // Set value to empty string for "Choose..." to enforce selection
                    // If the value is "Choose...", make it disabled and selected by default 
                    disabled={prov === "Choose..."} 
                    hidden={prov === "Choose..." ? true : false}
                    selected={prov === "Choose..."}
                  >
                    {prov}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Postal Code Input (col-4) */}
            <div className="col-md-4">
              <label htmlFor="postalCode" className="form-label font-semibold">Postal Code</label>
              <input
                type="text"
                className="form-control"
                id="postalCode"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          {/* Checkbox */}
          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="agreeTerms"
              name="agreeTerms"
              checked={formData.agreeTerms} 
              onChange={handleChange}
              required
            />
            <label className="form-check-label" htmlFor="agreeTerms">Agree Terms & Condition?</label>
          </div>
          
          {/* Submit Button */}
          <div className="d-grid gap-2 mb-3">
            <button type="submit" className="btn btn-lg" style={{ backgroundColor: '#10b92cff', borderColor: '#26b910ff', color: 'white' }}>
              Submit
            </button>
          </div>
          
          {/* Submission Feedback Message */}
          <div id="submission-message" className="text-sm text-center text-success mt-2 font-mono"></div>

        </form>
      </div>

      
      
      {/* 2. Display Submitted Data */}
      {renderSubmittedData()}

      
      
    </div>
  );
}

export default DataEntryForm;
