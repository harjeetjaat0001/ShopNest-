
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useShop } from "../../context/useShop";
import api from "../../services/api";
import "./Checkout.css";

const initialAddress = {
  fullName: "",
  phone: "",
  email: "",
  street: "",
  city: "",
  state: "",
  pincode: "",
};

const Checkout = () => {
  const navigate = useNavigate();

  const { cartItems, cartTotal, clearCart } = useShop();

  const [address, setAddress] = useState(initialAddress);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [fetchingAddresses, setFetchingAddresses] = useState(true);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch saved addresses
  useEffect(() => {
    let ignore = false;

    const loadAddresses = async () => {
      try {
        const response = await api.get("/addresses");

        if (ignore) return;

        const addresses = response.data.addresses || [];

        setSavedAddresses(addresses);

        setSelectedAddressId((currentId) => {
          if (addresses.some((item) => item._id === currentId)) {
            return currentId;
          }

          return addresses[0]?._id || "";
        });
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message ||
              "Unable to load addresses."
          );
        }
      } finally {
        if (!ignore) {
          setFetchingAddresses(false);
        }
      }
    };

    loadAddresses();

    return () => {
      ignore = true;
    };
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setAddress(initialAddress);
    setEditingId(null);
    setShowForm(false);
    setMessage("");
    setError("");
  };

  // Add new address
  const handleAddNew = () => {
    setAddress(initialAddress);
    setEditingId(null);
    setShowForm(true);
    setMessage("");
    setError("");
  };

  // Select address
  const handleSelectAddress = (id) => {
    setSelectedAddressId(id);
    setMessage("");
    setError("");
  };

  // Edit address
  const handleEdit = (item) => {
    setAddress({
      fullName: item.fullName || "",
      phone: item.phone || "",
      email: item.email || "",
      street: item.street || "",
      city: item.city || "",
      state: item.state || "",
      pincode: item.pincode || "",
    });

    setEditingId(item._id);
    setShowForm(true);
    setMessage("");
    setError("");
  };

  // Delete address
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await api.delete(`/addresses/${id}`);

      const updatedAddresses = savedAddresses.filter(
        (item) => item._id !== id
      );

      setSavedAddresses(updatedAddresses);

      if (selectedAddressId === id) {
        setSelectedAddressId(updatedAddresses[0]?._id || "");
      }

      if (editingId === id) {
        resetForm();
      }

      setMessage("Address deleted successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete address."
      );
    }
  };

  // Save or update address
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");
      setError("");

      if (editingId) {
        const response = await api.put(
          `/addresses/${editingId}`,
          address
        );

        const updatedAddress = response.data.address;

        setSavedAddresses((prev) =>
          prev.map((item) =>
            item._id === editingId ? updatedAddress : item
          )
        );

        setSelectedAddressId(editingId);
        setMessage("Address updated successfully!");
      } else {
        const response = await api.post("/addresses", address);

        const newAddress = response.data.address;

        setSavedAddresses((prev) => [
          newAddress,
          ...prev,
        ]);

        setSelectedAddressId(newAddress._id);
        setMessage("Address added successfully!");
      }

      setAddress(initialAddress);
      setEditingId(null);
      setShowForm(false);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save address. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Place COD Order
  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      setError("Please select a delivery address.");
      return;
    }

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    try {
      setPlacingOrder(true);
      setError("");
      setMessage("");

      const orderData = {
        addressId: selectedAddressId,
        paymentMethod: "COD",
        items: cartItems.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
      };

      const response = await api.post("/orders", orderData);

      if (response.data.success) {
        clearCart();

        navigate("/order-success", {
          state: {
            order: response.data.order,
          },
        });
      } else {
        setError(
          response.data.message || "Unable to place order."
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Order placement failed. Please try again."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>

        <button onClick={() => navigate("/products")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <main className="checkout-page">
      <h1>Checkout</h1>

      <p className="checkout-subtitle">
        Manage your delivery addresses and review your order.
      </p>

      <div className="checkout-container">
        <section className="checkout-left">
          <div className="saved-addresses">
            <div className="address-heading">
              <div>
                <h2>Delivery Address</h2>
                <p>Select an address for delivery</p>
              </div>

              <button
                type="button"
                className="add-address-button"
                onClick={handleAddNew}
              >
                + Add New
              </button>
            </div>

            {fetchingAddresses ? (
              <p>Loading addresses...</p>
            ) : savedAddresses.length > 0 ? (
              <div className="saved-address-list">
                {savedAddresses.map((item) => (
                  <div
                    className={`saved-address-card ${
                      selectedAddressId === item._id
                        ? "selected"
                        : ""
                    }`}
                    key={item._id}
                  >
                    <div className="address-card-top">
                      <label>
                        <input
                          type="radio"
                          name="savedAddress"
                          checked={selectedAddressId === item._id}
                          onChange={() =>
                            handleSelectAddress(item._id)
                          }
                        />

                        <strong>{item.fullName}</strong>
                      </label>

                      {selectedAddressId === item._id && (
                        <span className="selected-label">
                          Selected
                        </span>
                      )}
                    </div>

                    <p>{item.phone}</p>
                    <p>{item.email}</p>
                    <p>{item.street}</p>

                    <p>
                      {item.city}, {item.state} - {item.pincode}
                    </p>

                    <div className="address-actions">
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete-address-button"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-address">
                No saved addresses. Add your first address.
              </p>
            )}
          </div>

          {showForm && (
            <form
              className="checkout-form"
              onSubmit={handleSubmit}
            >
              <h2>
                {editingId ? "Edit Address" : "Add New Address"}
              </h2>

              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={address.fullName}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={address.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={address.email}
                onChange={handleChange}
                required
              />

              <textarea
                name="street"
                placeholder="House No. / Street / Area"
                value={address.street}
                onChange={handleChange}
                required
              />

              <div className="checkout-form-row">
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={address.city}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={address.state}
                  onChange={handleChange}
                  required
                />
              </div>

              <input
                type="text"
                name="pincode"
                placeholder="PIN Code"
                value={address.pincode}
                onChange={handleChange}
                pattern="[0-9]{6}"
                maxLength="6"
                required
              />

              {error && (
                <p className="checkout-error">{error}</p>
              )}

              <div className="form-actions">
                <button
                  type="submit"
                  className="checkout-submit-button"
                  disabled={loading}
                >
                  {loading
                    ? "Saving..."
                    : editingId
                    ? "Update Address"
                    : "Save Address"}
                </button>

                <button
                  type="button"
                  className="cancel-address-button"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {message && (
            <p className="checkout-success">{message}</p>
          )}

          {error && !showForm && (
            <p className="checkout-error">{error}</p>
          )}
        </section>

        {/* Order Summary */}
        <aside className="checkout-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div
              className="checkout-summary-item"
              key={item._id}
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <strong>
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </strong>
            </div>
          ))}

          <div className="checkout-total">
            <span>Total</span>

            <strong>
              ₹{cartTotal.toLocaleString("en-IN")}
            </strong>
          </div>

          <p>Payment Method: Cash on Delivery</p>

          <button
            type="button"
            className="checkout-submit-button"
            onClick={handlePlaceOrder}
            disabled={
              placingOrder ||
              fetchingAddresses ||
              !selectedAddressId
            }
          >
            {placingOrder ? "Placing Order..." : "Place Order"}
          </button>
        </aside>
      </div>
    </main>
  );
};

export default Checkout;
