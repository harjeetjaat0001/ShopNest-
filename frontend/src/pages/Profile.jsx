import { useContext, useEffect, useState } from "react";

import {
  FiUser,
  FiMail,
  FiShield,
  FiMapPin,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiX,
  FiSave,
  FiCheckCircle,
  FiHome,
  FiPhone,
  FiNavigation,
} from "react-icons/fi";

import { ShopContext } from "../context/ShopContextInstance";
import api from "../services/api";

import "./Profile.css";

const initialAddress = {
  fullName: "",
  phone: "",
  email: "",
  street: "",
  city: "",
  state: "",
  pincode: "",
};

const Profile = () => {
  const { showNotification } = useContext(ShopContext);

  const [profile, setProfile] = useState(null);
  const [addresses, setAddresses] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [addressForm, setAddressForm] = useState(initialAddress);

  // Fetch profile and saved addresses
  useEffect(() => {
    let ignore = false;

    const loadProfileData = async () => {
      try {
        const [profileResponse, addressResponse] = await Promise.all([
          api.get("/auth/profile"),
          api.get("/addresses"),
        ]);

        if (!ignore) {
          setProfile(profileResponse.data.user);
          setAddresses(addressResponse.data.addresses || []);
        }
      } catch (error) {
        if (!ignore) {
          console.error("Profile Fetch Error:", error);

          showNotification({
            type: "error",
            message:
              error.response?.data?.message ||
              "Unable to load profile",
          });
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadProfileData();

    return () => {
      ignore = true;
    };
  }, [showNotification]);

  // Refresh profile and addresses
  const refreshProfileData = async () => {
    const [profileResponse, addressResponse] = await Promise.all([
      api.get("/auth/profile"),
      api.get("/addresses"),
    ]);

    setProfile(profileResponse.data.user);
    setAddresses(addressResponse.data.addresses || []);
  };

  // Handle address input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setAddressForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open add address form
  const openAddForm = () => {
    setEditingId(null);
    setAddressForm({ ...initialAddress });
    setShowForm(true);
  };

  // Open edit address form
  const openEditForm = (address) => {
    setEditingId(address._id);

    setAddressForm({
      fullName: address.fullName || "",
      phone: address.phone || "",
      email: address.email || "",
      street: address.street || "",
      city: address.city || "",
      state: address.state || "",
      pincode: address.pincode || "",
    });

    setShowForm(true);
  };

  // Close address form
  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setAddressForm({ ...initialAddress });
  };

  // Add or update address
  const handleAddressSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      if (editingId) {
        await api.put(`/addresses/${editingId}`, addressForm);

        showNotification({
          type: "success",
          message: "Address updated successfully",
        });
      } else {
        await api.post("/addresses", addressForm);

        showNotification({
          type: "success",
          message: "Address added successfully",
        });
      }

      closeForm();

      await refreshProfileData();
    } catch (error) {
      console.error("Address Save Error:", error);

      showNotification({
        type: "error",
        message:
          error.response?.data?.message ||
          "Unable to save address",
      });
    } finally {
      setSaving(false);
    }
  };

  // Delete saved address
  const handleDeleteAddress = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/addresses/${id}`);

      setAddresses((prev) =>
        prev.filter((address) => address._id !== id)
      );

      showNotification({
        type: "success",
        message: "Address deleted successfully",
      });
    } catch (error) {
      console.error("Address Delete Error:", error);

      showNotification({
        type: "error",
        message:
          error.response?.data?.message ||
          "Unable to delete address",
      });
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="profile-loading">
        <div className="profile-spinner"></div>
        <p>Loading your profile...</p>
      </div>
    );
  }

  // Profile error state
  if (!profile) {
    return (
      <div className="profile-error">
        <FiUser />

        <h2>Unable to load profile</h2>

        <p>Please login again and try.</p>

        <a href="/login" className="profile-primary-button">
          Login
        </a>
      </div>
    );
  }

  return (
    <main className="profile-page">
      <div className="profile-container">

        {/* Page Heading */}
        <div className="profile-heading">
          <div>
            <span className="profile-eyebrow">
              ACCOUNT SETTINGS
            </span>

            <h1>My Profile</h1>

            <p>
              Manage your personal details and delivery addresses.
            </p>
          </div>
        </div>

        {/* Profile Hero */}
        <section className="profile-hero">
          <div className="profile-hero-left">
            <div className="profile-avatar">
              {profile.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="profile-hero-info">
              <span className="profile-welcome">
                Welcome back
              </span>

              <h2>{profile.name || "ShopNest User"}</h2>

              <p>
                <FiMail />
                {profile.email || "Email unavailable"}
              </p>
            </div>
          </div>

          <div className="profile-member-badge">
            <FiShield />
            <span>
              {profile.role || "User"} Account
            </span>
          </div>
        </section>

        {/* Personal Information */}
        <section className="profile-card">
          <div className="profile-card-heading">
            <div className="profile-section-icon">
              <FiUser />
            </div>

            <div>
              <h2>Personal Information</h2>
              <p>Your registered account details</p>
            </div>
          </div>

          <div className="profile-details-grid">
            <div className="profile-detail-item">
              <span className="profile-detail-icon">
                <FiUser />
              </span>

              <div>
                <label>Full Name</label>
                <p>{profile.name || "Not available"}</p>
              </div>
            </div>

            <div className="profile-detail-item">
              <span className="profile-detail-icon">
                <FiMail />
              </span>

              <div>
                <label>Email Address</label>
                <p>{profile.email || "Not available"}</p>
              </div>
            </div>

            <div className="profile-detail-item">
              <span className="profile-detail-icon">
                <FiShield />
              </span>

              <div>
                <label>Email Verification</label>

                <p
                  className={
                    profile.isVerified
                      ? "profile-verified"
                      : "profile-unverified"
                  }
                >
                  {profile.isVerified ? (
                    <>
                      <FiCheckCircle />
                      Verified
                    </>
                  ) : (
                    "Not Verified"
                  )}
                </p>
              </div>
            </div>

            <div className="profile-detail-item">
              <span className="profile-detail-icon">
                <FiUser />
              </span>

              <div>
                <label>Account Type</label>

                <p className="profile-capitalize">
                  {profile.role || "User"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Saved Addresses */}
        <section className="profile-card profile-address-section">

          <div className="profile-address-heading">
            <div className="profile-card-heading">
              <div className="profile-section-icon">
                <FiMapPin />
              </div>

              <div>
                <h2>Saved Addresses</h2>
                <p>
                  Manage your preferred delivery locations
                </p>
              </div>
            </div>

            {!showForm && (
              <button
                type="button"
                className="profile-add-button"
                onClick={openAddForm}
              >
                <FiPlus />
                Add Address
              </button>
            )}
          </div>

          {/* Address Form */}
          {showForm && (
            <div className="profile-address-form-wrapper">

              <div className="profile-form-heading">
                <div>
                  <span className="profile-form-eyebrow">
                    ADDRESS DETAILS
                  </span>

                  <h3>
                    {editingId
                      ? "Edit Address"
                      : "Add New Address"}
                  </h3>
                </div>

                <button
                  type="button"
                  className="profile-close-button"
                  onClick={closeForm}
                  aria-label="Close form"
                  disabled={saving}
                >
                  <FiX />
                </button>
              </div>

              <form
                className="profile-address-form"
                onSubmit={handleAddressSubmit}
              >
                <div className="profile-form-grid">

                  <div className="profile-form-group">
                    <label>Full Name</label>

                    <input
                      type="text"
                      name="fullName"
                      value={addressForm.fullName}
                      onChange={handleInputChange}
                      placeholder="Enter full name"
                      required
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>Phone Number</label>

                    <input
                      type="tel"
                      name="phone"
                      value={addressForm.phone}
                      onChange={handleInputChange}
                      placeholder="10 digit mobile number"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      required
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>Email Address</label>

                    <input
                      type="email"
                      name="email"
                      value={addressForm.email}
                      onChange={handleInputChange}
                      placeholder="Enter email address"
                      required
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>Street Address</label>

                    <input
                      type="text"
                      name="street"
                      value={addressForm.street}
                      onChange={handleInputChange}
                      placeholder="House number, street"
                      required
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>City</label>

                    <input
                      type="text"
                      name="city"
                      value={addressForm.city}
                      onChange={handleInputChange}
                      placeholder="Enter city"
                      required
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>State</label>

                    <input
                      type="text"
                      name="state"
                      value={addressForm.state}
                      onChange={handleInputChange}
                      placeholder="Enter state"
                      required
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>PIN Code</label>

                    <input
                      type="text"
                      name="pincode"
                      value={addressForm.pincode}
                      onChange={handleInputChange}
                      placeholder="6 digit PIN code"
                      pattern="[0-9]{6}"
                      maxLength={6}
                      required
                    />
                  </div>
                </div>

                <div className="profile-form-actions">
                  <button
                    type="button"
                    className="profile-cancel-button"
                    onClick={closeForm}
                    disabled={saving}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="profile-save-button"
                    disabled={saving}
                  >
                    <FiSave />

                    {saving
                      ? "Saving..."
                      : editingId
                        ? "Update Address"
                        : "Save Address"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Address List */}
          {addresses.length > 0 ? (
            <div className="profile-address-grid">
              {addresses.map((address) => (
                <div
                  className="profile-address-card"
                  key={address._id}
                >
                  <div className="profile-address-card-top">
                    <div className="profile-address-icon">
                      <FiHome />
                    </div>

                    <div className="profile-address-actions">
                      <button
                        type="button"
                        onClick={() => openEditForm(address)}
                        title="Edit address"
                        aria-label="Edit address"
                      >
                        <FiEdit2 />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleDeleteAddress(address._id)
                        }
                        title="Delete address"
                        aria-label="Delete address"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>

                  <h3>{address.fullName}</h3>

                  <div className="profile-address-location">
                    <FiMapPin />

                    <div>
                      <p>{address.street}</p>

                      <p>
                        {address.city}, {address.state} -{" "}
                        {address.pincode}
                      </p>
                    </div>
                  </div>

                  <div className="profile-address-contact">
                    <span>
                      <FiPhone />
                      {address.phone}
                    </span>

                    <span>
                      <FiMail />
                      {address.email}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            !showForm && (
              <div className="profile-empty-address">
                <div className="profile-empty-icon">
                  <FiNavigation />
                </div>

                <h3>No Saved Addresses</h3>

                <p>
                  Add your delivery address to make checkout
                  faster and easier.
                </p>

                <button
                  type="button"
                  className="profile-add-button"
                  onClick={openAddForm}
                >
                  <FiPlus />
                  Add Your First Address
                </button>
              </div>
            )
          )}
        </section>
      </div>
    </main>
  );
};

export default Profile;