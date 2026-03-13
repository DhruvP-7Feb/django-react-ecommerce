import {Link, useNavigate} from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { clearTokens, getAccessToken } from '../utils/auth.js';

function NavBar() {
    const { cartItems } = useCart();
    const navigate = useNavigate();
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    const isLoggedIn = !!getAccessToken();

    const handleLogout = () => {
        clearTokens();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md p-4 flex justify-between items-center fixed w-full top-0 z-50">
            <Link to="/" className="text-2xl font-bold text-gray-800">E-Commerce</Link>

                <div className='flex items-center gap-6'>
                    {isLoggedIn ? (
                        <>
                            <Link to="/login" className="text-gray-800 hover:text-gray-600 font-medium">
                            Login
                            </Link>
                            <Link to="/signup" className="text-gray-800 hover:text-gray-600 font-medium">
                            SignUp
                            </Link>
                        </>
                    ) : (
                        <button onClick={handleLogout} className="text-gray-800 hover:text-gray-600 font-medium">
                            Logout
                        </button>
                    )}
                    </div>
            <Link to="/cart" className="relative text-gray-800 hover:text-gray-600 font-medium">
                Cart
                {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                        {cartCount}
                    </span>
                )}
            </Link>    
        </nav>
    );
}

export default NavBar;
