import { useCart } from "../context/CartContext.jsx";
import { Link } from "react-router-dom";
function CartPage() {
  const { cartItems, total, removeFromCart, updateQuantity } = useCart();
  
  const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
  console.log("Cart Items:", cartItems);
  return (
    <div className="pt-20 min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between mb-6 border-b pb-4"
            >
              <div className="flex items-center gap-4">
                {item.product_image ? (
                  <img
                    src={`${BASEURL}${item.product_image}`}
                    alt={item.product_name}
                    className="w-20 h-20 object-cover rounded"
                  />
                ):null}
              </div>
              {/* Item Info */}
              <div>
                <h2 className="text-xl font-semibold">{item.product_name}</h2>
                <p className="text-gray-600">${item.product_price}</p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3">
                <button
                  className="bg-gray-300 px-3 py-1 rounded"
                  onClick={() =>
                    updateQuantity(item.id, item.quantity - 1)
                  }
                >
                  -
                </button>

                <span className="text-gray-700">
                  {item.quantity}
                </span>

                <button
                  className="bg-gray-300 px-3 py-1 rounded"
                  onClick={() =>
                    updateQuantity(item.id, item.quantity + 1)
                  }
                >
                  +
                </button>

                <button
                  className="ml-4 bg-red-500 text-white px-3 py-1 rounded"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Total Section */}
          <div className="border-t pt-4 mt-4 flex justify-end items-center">
            <h2 className="text-2xl font-bold">
              Total:
            </h2>
            <p className="ml-2 text-2xl font-bold">${total.toFixed(2)}</p>
            <Link to="/checkout" className="ml-6 bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600 transition">
              Proceed to Checkout
            </Link>
          </div>

        </div>
      )}
    </div>
  );
}

export default CartPage;