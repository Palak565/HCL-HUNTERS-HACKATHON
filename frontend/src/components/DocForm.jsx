import { useState } from "react";

function DocForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    fullName: "",
    dateOfBirth: "",
    email: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pinCode: "",
  });

  const [identityProof, setIdentityProof] = useState(null);
  const [addressProof, setAddressProof] = useState(null);

  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!identityProof || !addressProof) {
      setError("Please upload both identity proof and address proof.");
      return;
    }

    const application = {
      ...formData,
      identityProof,
      addressProof,
    };

    onSubmit(application);
  }

  return (
    <div className="form-page">
      <div className="page-heading">
        <div>
          <h1>New Application</h1>
          <p>Enter customer details and upload supporting documents.</p>
        </div>
      </div>

      <form className="application-form" onSubmit={handleSubmit}>
        <section className="form-section">
          <h2>Personal Information</h2>
          <p className="section-description">
            Provide the basic details submitted by the customer.
          </p>

          <div className="form-grid">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Date of Birth *</label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="customer@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </section>

        <section className="form-section">
          <h2>Address Information</h2>
          <p className="section-description">
            Enter the customer's current residential address.
          </p>

          <div className="form-grid">
            <div className="form-group full-width">
              <label>Address Line *</label>
              <input
                type="text"
                name="addressLine"
                placeholder="House number, street, area"
                value={formData.addressLine}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>City *</label>
              <input
                type="text"
                name="city"
                placeholder="Enter city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>State *</label>
              <input
                type="text"
                name="state"
                placeholder="Enter state"
                value={formData.state}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>PIN Code *</label>
              <input
                type="text"
                name="pinCode"
                placeholder="Enter PIN code"
                value={formData.pinCode}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </section>

        <section className="form-section">
          <h2>Document Upload</h2>
          <p className="section-description">
            Upload supporting documents for AI-assisted verification.
          </p>

          <div className="upload-grid">
            <div className="upload-box">
              <div className="upload-icon">ID</div>
              <h3>Identity Proof</h3>
              <p>Upload a sample identity document (PDF).</p>

              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setIdentityProof(e.target.files[0] || null)}
              />

              {identityProof && (
                <p className="file-selected">
                  Selected: {identityProof.name}
                </p>
              )}
            </div>

            <div className="upload-box">
              <div className="upload-icon">AD</div>
              <h3>Address Proof</h3>
              <p>Upload a sample address document (PDF).</p>

              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setAddressProof(e.target.files[0] || null)}
              />

              {addressProof && (
                <p className="file-selected">
                  Selected: {addressProof.name}
                </p>
              )}
            </div>
          </div>
        </section>

        {error && <p className="error-message">{error}</p>}

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button type="submit" className="btn btn-primary">
            Submit Application
          </button>
        </div>
      </form>
    </div>
  );
}

export default DocForm;