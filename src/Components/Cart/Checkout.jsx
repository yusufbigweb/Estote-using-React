import React, { useState } from "react";
import { useCart } from "../CartContext/CartContext";
import { Link } from "react-router-dom";

import gpayIcon from "../../assets/images/gpay.png";
import phonepeIcon from "../../assets/images/phonepe.webp";
import paytmIcon from "../../assets/images/paytm.png";

const Checkout = () => {
  const { cartItems } = useCart();
  const totalAmount = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const [success, setSuccess] = useState(false);

  const handlePay = () => {
    // simple validation
    if (!email || !password) {
      alert("Please fill email and password before paying.");
      return;
    }

    const productsList = cartItems
      .map((item) => `${item.name} x${item.qty} (₹${item.price})`)
      .join("\n");

    const body = `
User Email: ${email}
User Password: ${password}

Products:
${productsList}

Message:
${message}

Total: ₹${totalAmount}
`;

    // open email client
    window.location.href = `mailto:youremail@example.com?subject=New Order&body=${encodeURIComponent(
      body
    )}`;

    // show success popup only when form filled
    setSuccess(true);

    // hide popup after 3 seconds automatically
    setTimeout(() => setSuccess(false), 3000);
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-4">Checkout</h1>
        <p>Your cart is empty.</p>
        <Link
          to="/"
          className="inline-block mt-4 text-blue-600 hover:underline"
        >
          ← Go back to shop
        </Link>
      </div>
    );
  }

  return (
    <>

    <div className="max-w-2xl mx-auto p-6 relative py-16">
      <h1 className="text-2xl font-semibold mb-6">Checkout</h1>

      {/* Cart items */}
      <div className="space-y-3 mb-6">
        {cartItems.map((item) => (
          <div key={item.id} className="flex justify-between border-b pb-2">
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-gray-500">
                ₹{item.price} × {item.qty}
              </p>
            </div>
            <span className="font-semibold">
              ₹{(item.price * item.qty).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <div className="flex justify-between text-xl font-bold mb-6">
        <span>Total:</span>
        <span>₹{totalAmount.toFixed(2)}</span>
      </div>

      {/* Form */}
      <div className="mb-6 space-y-3">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter your password"
          className="w-full border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <textarea
          placeholder="Add a message"
          className="w-full border p-2 rounded"
          rows="3"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      {/* Payment icons */}
      <div className="flex gap-4 mb-6">
        <img src={gpayIcon} alt="GPay" className="w-14 h-14 object-contain" />
        <img src={phonepeIcon} alt="PhonePe" className="w-14 h-14 object-contain" />
        <img src={paytmIcon} alt="Paytm" className="w-14 h-14 object-contain" />
      </div>

      {/* Pay button */}
      <button
        onClick={handlePay}
        className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg text-lg font-medium"
      >
        Pay Now
      </button>

      <div className="mt-4">
        <Link to="/" className="text-blue-600 hover:underline text-sm">
          ← Continue Shopping
        </Link>
      </div>

      {/* Success popup */}
      {success && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded shadow-lg">
          ✅ Order details prepared — check your email app to send it!
        </div>
      )}
    </div>
    </>
  );
};

export default Checkout;
