import React from "react";
import { useNavigate } from "react-router-dom"; // 👈 add this
import { useCart } from "../CartContext/CartContext";

// payment icons
import gpayIcon from "../../assets/images/gpay.png";
import phonepeIcon from "../../assets/images/phonepe.webp";
import paytmIcon from "../../assets/images/paytm.png";

const Cart = ({ items, onClose }) => {
  const { removeFromCart, deleteFromCart } = useCart();
  const navigate = useNavigate(); // 👈 hook for navigation

  const totalAmount = items.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <>

    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-end">
      <div className="bg-white w-full max-w-sm h-full shadow-xl relative flex flex-col">
        {/* Close Button */}
        <button
          className="absolute top-2 right-3 text-gray-500 text-2xl"
          onClick={onClose}
        >
          &times;
        </button>

        <h2 className="text-xl font-semibold p-4 border-b">Your Cart</h2>

        <div className="p-4 space-y-3 overflow-y-auto flex-1">
          {items.length === 0 ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b pb-2"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-700">x{item.qty}</span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:underline text-sm"
                  >
                    −
                  </button>
                  <button
                    onClick={() => deleteFromCart(item.id)}
                    className="text-red-700 hover:underline text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Total */}
        {items.length > 0 && (
          <div className="border-t p-4">
            <div className="flex justify-between font-semibold mb-3">
              <span>Total:</span>
              <span>₹{totalAmount.toFixed(2)}</span>
            </div>

            {/* Payment Icons */}
            <div className="flex gap-3 mb-3">
              <img src={gpayIcon} alt="GPay" className="w-10 h-10 object-contain" />
              <img src={phonepeIcon} alt="PhonePe" className="w-10 h-10 object-contain" />
              <img src={paytmIcon} alt="Paytm" className="w-10 h-10 object-contain" />
            </div>

            {/* Checkout Button - now redirects */}
            <button
              className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-lg font-medium"
              onClick={() => {
                onClose(); // close the modal
                navigate("/checkout"); // 👈 go to Checkout.jsx
              }}
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  </>
  );
};

export default Cart;
