import React from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Outlet, useParams, useLocation, Navigate, useNavigate } from 'react-router-dom';
import "./App.css";
// --- MOCK PRODUCT DATA (Moved outside components for stability) ---
const mockProducts = [
    { id: '101', name: 'Nano Drone X', category: 'Drones', price: '499.00', filter: 'electronics', imageUrl: 'https://via.placeholder.com/250/4F46E5/FFFFFF?text=Drone+X' },
    { id: '102', name: 'Smart Watch Z', category: 'Wearables', price: '199.99', filter: 'electronics', imageUrl: 'https://via.placeholder.com/250/8B5CF6/FFFFFF?text=Watch+Z' },
    { id: '103', name: 'Organic Coffee Beans', category: 'Food', price: '12.50', filter: 'food', imageUrl: 'https://via.placeholder.com/250/10B981/FFFFFF?text=Coffee' },
    { id: '104', name: 'Advanced AI Book', category: 'Books', price: '35.00', filter: 'books', imageUrl: 'https://via.placeholder.com/250/4F46E5/FFFFFF?text=AI+Book' },
    { id: '105', name: 'Nano Drone XR', category: 'Drones', price: '699.00', filter: 'electronics', imageUrl: 'https://via.placeholder.com/250/4F46E5/FFFFFF?text=Drone+X' },
    { id: '106', name: 'Smart Watch Y', category: 'Wearables', price: '149.99', filter: 'electronics', imageUrl: 'https://via.placeholder.com/250/8B5CF6/FFFFFF?text=Watch+Z' },
    { id: '107', name: 'Organic Tea', category: 'Food', price: '20.00', filter: 'food', imageUrl: 'https://via.placeholder.com/250/10B981/FFFFFF?text=Coffee' },
    { id: '108', name: 'Advanced Physics Book', category: 'Books', price: '25.00', filter: 'books', imageUrl: 'https://via.placeholder.com/250/4F46E5/FFFFFF?text=AI+Book' },

];
const categories = ['all', 'electronics', 'food', 'books'];


// --- 1. CART CONTEXT & PROVIDER ---
const CartContext = React.createContext();

const CartProvider = ({ children }) => {
    // Initialize cart from localStorage for persistence
    const [cartItems, setCartItems] = React.useState(
        () => {
            try {
                const storedCart = localStorage.getItem('ecomCart');
                return storedCart ? JSON.parse(storedCart) : [];
            } catch (error) {
                console.error("Could not read cart from localStorage:", error);
                return [];
            }
        }
    );

    React.useEffect(() => {
        try {
            localStorage.setItem('ecomCart', JSON.stringify(cartItems));
        } catch (error) {
            console.error("Could not save cart to localStorage:", error);
        }
    }, [cartItems]);

    const addToCart = (productToAdd, quantity = 1) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === productToAdd.id);

            if (existingItem) {
             
                return prevItems.map(item =>
                    item.id === productToAdd.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            } else {
                // New item, add to cart
                return [...prevItems, { 
                    id: productToAdd.id, 
                    name: productToAdd.name, 
                    price: parseFloat(productToAdd.price),
                    imageUrl: productToAdd.imageUrl,
                    quantity: quantity 
                }];
            }
        });
    };

    // Function to update item quantity 
    const updateItemQuantity = (itemId, newQuantity) => {
        if (newQuantity < 1) return;
        setCartItems(prevItems => {
            return prevItems.map(item => 
                item.id === itemId ? { ...item, quantity: newQuantity } : item
            );
        });
    };
    
    // Function to remove item 
    const removeItem = (itemId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
    };

    // Calculate total item count 
    const totalItemCount = React.useMemo(() => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    }, [cartItems]);


    return (
        <CartContext.Provider value={{ 
            cartItems, 
            addToCart, 
            updateItemQuantity, 
            removeItem, 
            totalItemCount, 
            mockProducts 
        }}>
            {children}
        </CartContext.Provider>
    );
};


// --- Component Definitions ---

const Header = () => {
    const location = useLocation();
    // Use the dynamic count from context
    const { totalItemCount } = React.useContext(CartContext); 

    return (
        <header className="header">
            <div className="header-content">
                <Link to="/" className="logo">
                    ABC<span>.com</span>
                </Link>
                <nav className="nav-links">
                    <NavLink to="/products" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
                        <span className="icon-emoji" role="img" aria-label="Package">📦</span>
                        <span>Products</span>
                    </NavLink>
                    <NavLink to="/profile/me" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
                        <span className="icon-emoji" role="img" aria-label="User">👤</span>
                        <span>Profile</span>
                    </NavLink>
                    <NavLink to="/cart" className={({ isActive }) => "nav-item cart-button" + (isActive ? " active" : "")}>
                        <span className="icon-emoji" role="img" aria-label="Cart">🛒</span>
                        <span>Cart</span>
                        {/* Dynamic Cart Count */}
                        {totalItemCount > 0 && <span className="cart-count">{totalItemCount}</span>}
                    </NavLink>
                </nav>
            </div>
        </header>
    );
};

const Footer = () => (
    <footer className="footer">
        © {new Date().getFullYear()} ABC e-Commerce | Located in Kayonza, Eastern Province-Rwanda.
    </footer>
);

const Home = () => (
    <div className="hero">
        <div className="hero-box">
            <h1 className="hero-title">Welcome to ABC e-Commerce</h1>
            <p className="hero-subtitle">Your gateway to the best products in Rwanda and beyond.</p>
            <Link to="/products" className="hero-button">Start Shopping Now</Link>
        </div>
        <div className="feature-grid">
            <div className="feature-card violet">
                <span className="feature-icon icon-emoji" role="img" aria-label="Truck">🚚</span>
                <h3 className="feature-title">Fast Delivery</h3>
                <p>Quick shipping within Kayonza and nationwide.</p>
            </div>
            <div className="feature-card indigo">
                <span className="feature-icon icon-emoji" role="img" aria-label="Shield">🛡️</span>
                <h3 className="feature-title">Secure Payments</h3>
                <p>Protected transactions with modern encryption.</p>
            </div>
            <div className="feature-card emerald">
                <span className="feature-icon icon-emoji" role="img" aria-label="Zap">⚡</span>
                <h3 className="feature-title">Latest Tech</h3>
                <p>Always stocking the newest, cutting-edge products.</p>
            </div>
        </div>
    </div>
);


const ProductCard = ({ product, addToCart }) => {
    // Convert price to string for rendering consistency
    const priceString = parseFloat(product.price).toFixed(2);
    
    return (
        // Link wraps the whole card for navigation
        <Link to={`/products/${product.id}`} className="product-card">
            <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="product-image" 

                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://placehold.co/250x200/9d174d/FFFFFF?text=No+Image`;
                }}
            />
            <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h2 className="product-name">{product.name}</h2>
                <p className="product-description">Enjoy your product...</p>
                <div className="product-footer">
                    <span className="product-price">${priceString}</span>
                    <button 
                        className="add-to-cart-button"
                        // Stop propagation to prevent navigation when button is clicked
                        onClick={(e) => { 
                            e.preventDefault(); 
                            e.stopPropagation();
                            addToCart(product);
                        }}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </Link>
    );
}

const ProductList = () => {
    const { addToCart, mockProducts } = React.useContext(CartContext); // Get addToCart and products
    const [searchParams, setSearchParams] = React.useState(new URLSearchParams(useLocation().search));
    const filter = searchParams.get('filter') || 'all';

    const filteredProducts = mockProducts.filter(p => filter === 'all' || p.filter === filter);

    const handleFilterChange = (newFilter) => {
        const params = new URLSearchParams();
        if (newFilter !== 'all') {
            params.set('filter', newFilter);
        }
        setSearchParams(params);
        window.history.pushState(null, '', params.toString() ? `?${params.toString()}` : window.location.pathname);
    };

    return (
        <div className="container">
            <h1 className="page-title my-8">Product Catalog</h1>

            <div className="filter-container">
                <div className="search-wrapper">
                    <span className="icon-emoji" role="img" aria-label="Search">🔍</span>
                    <input type="text" placeholder="Search products..." className="search-input" />
                </div>
                <div className="filter-buttons">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-button ${cat === filter ? 'active' : ''}`}
                            onClick={() => handleFilterChange(cat)}
                        >
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            <div className="product-grid">
                {filteredProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product} // Pass the product object
                        addToCart={addToCart} // Pass the handler
                    />
                ))}
            </div>
        </div>
    );
};

const ProductReviews = () => {
    const { productId } = useParams();
    const mockReviews = [
        { user: "Kagame T.", rating: 5, text: "Excellent product, fast delivery to Kayonza!" },
        { user: "Alice M.", rating: 4, text: "Great quality, slightly pricey." },
    ];

    return (
        <div className="review-list">
            <h4>Customer Reviews for Product ID: {productId}</h4>
            {mockReviews.length > 0 ? (
                mockReviews.map((review, index) => (
                    <div key={index} className="review-item">
                        <div className="review-header">
                            <span className="review-user">{review.user}</span>
                            <span className="review-rating">
                                <span className="icon-emoji" role="img" aria-label="Star">⭐️</span>
                                <span>{review.rating}.0</span>
                            </span>
                        </div>
                        <p className="review-text">{review.text}</p>
                    </div>
                ))
            ) : (
                <p className="review-empty-text">No reviews yet. Be the first!</p>
            )}
        </div>
    );
};

const ProductDescription = ({ description }) => (
    <div className="tab-content">
        <p className="description-text">{description}</p>
        <div className="description-info-box">
            **Quick Info:** Product information is verified and accurate as of today. Check back for updates.
        </div>
    </div>
);

// Updated ProductDetail to handle cart addition
const ProductDetail = () => {
    const { productId } = useParams();
    const navigate = useNavigate(); 
    const location = useLocation();
    const { addToCart, mockProducts } = React.useContext(CartContext); // Get context

    const product = mockProducts.find(p => p.id === productId);

    if (!product) {
        return <NotFound />;
    }

    const tabs = [
        { path: 'description', name: 'Description', element: <ProductDescription description="This is a detailed description of the product. It covers technical specifications, materials used, and use cases. Our products are sourced globally and brought right here to Rwanda." /> },
        { path: 'reviews', name: 'Reviews', element: <ProductReviews /> },
    ];

    const currentTab = location.pathname.split('/').pop();
    const activeTabPath = tabs.map(t => t.path).includes(currentTab) ? currentTab : tabs[0].path;


    return (
        <div className="container detail-page-container">
            <button onClick={() => navigate('/products')} className="back-button">
                <span className="icon-emoji" role="img" aria-label="Arrow Left">⬅️</span> Back to Products
            </button>

            <div className="detail-card">
                <div className="detail-content">
                    <div className="detail-image-wrapper">
                        <img 
                            src={product.imageUrl} 
                            alt={product.name} 
                            className="detail-image" 
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = `https://placehold.co/400x400/9d174d/FFFFFF?text=No+Image`;
                            }}
                        />
                    </div>
                    <div className="detail-info">
                        <span className="product-category">{product.category}</span>
                        <h1 className="detail-title">{product.name}</h1>
                        <p className="detail-price">Price: ${parseFloat(product.price).toFixed(2)}</p>
                        <button 
                            className="detail-add-button"
                            onClick={() => addToCart(product)} // Functional Add to Cart
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>

                <div className="nested-routing-section">
                    <div className="tab-nav">
                        {tabs.map(tab => (
                            <Link
                                key={tab.path}
                                to={tab.path}
                                className={`tab-button ${activeTabPath === tab.path ? 'active' : ''}`}
                                replace
                            >
                                {tab.name}
                            </Link>
                        ))}
                    </div>
                    <Outlet />
                </div>
            </div>
        </div>
    );
};


const UserProfile = () => {
    // Example profile data
    const profile = {
        name: "Ineza Joanna Micarla",
        email: "customer@abccom.com",
        location: "Kayonza, Eastern Province, Rwanda",
        memberSince: "2025-01-15"
    };

    return (
        <div className="container my-8">
            <div className="profile-card">
                <div className="profile-header">
                    <span className="icon-emoji large-emoji" role="img" aria-label="User">👤</span>
                    My Profile
                </div>

                <div className="profile-section">
                    <h3 className="profile-section-title">Personal Information</h3>
                    <div className="profile-details">
                        <p><strong>Name:</strong> {profile.name}</p>
                        <p><strong>Email:</strong> {profile.email}</p>
                    </div>
                </div>

                <div className="profile-section">
                    <h3 className="profile-section-title">Location & Membership</h3>
                    <div className="profile-details">
                        <p><strong>Location:</strong> {profile.location}</p>
                        <p><strong>Member Since:</strong> {profile.memberSince}</p>
                    </div>
                </div>

                <div className="profile-section">
                    <h3 className="profile-section-title">Recent Orders</h3>
                    <ul className="profile-details">
                        <li className="profile-list-item">Order #10023 <span>(Delivered)</span></li>
                        <li className="profile-list-item">Order #10024 <span>(Processing)</span></li>
                    </ul>
                </div>

                <button className="profile-edit-button">
                    <span className="icon-emoji" role="img" aria-label="Edit">✏️</span>
                    Edit Profile
                </button>
            </div>
        </div>
    );
};

// --- Shopping Cart Component updated to use Context ---
const ShoppingCart = () => {
    // Get state and functions from Context
    const { cartItems, updateItemQuantity, removeItem } = React.useContext(CartContext); 

    // Function to handle quantity changes
    const handleQuantityChange = (itemId, delta) => {
        const item = cartItems.find(i => i.id === itemId);
        if (item) {
            updateItemQuantity(itemId, item.quantity + delta);
        }
    };

    // Function to remove an item completely
    const handleRemoveItem = (itemId) => {
        removeItem(itemId);
    };

    const shipping = 10.00;

    // Recalculate totals using global cartItems
    const subtotal = React.useMemo(() => {
        return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }, [cartItems]);

    const total = (subtotal + shipping);

    const formattedSubtotal = subtotal.toFixed(2);
    const formattedTotal = total.toFixed(2);
    const formattedShipping = shipping.toFixed(2);

    const handleCheckout = () => {
        console.log(`Proceeding to checkout with total: $${formattedTotal}. Cart has ${cartItems.length} unique items.`);
        // Note: In a real app, this would use a modal or redirect for checkout process.
        alert('Checkout initiated! (See console for details)');
    };

    return (
        <div className="container my-8">
            <h1 className="cart-header">
                <span className="icon-emoji large-emoji" role="img" aria-label="Cart">🛒</span>
                Your Shopping Cart
            </h1>

            {cartItems.length === 0 ? ( 
                <div className="cart-empty">
                    <span className="icon-emoji large-emoji" role="img" aria-label="X Circle">❌</span>
                    <p className="cart-empty-text">Your cart is empty.</p>
                    <Link to="/products" className="continue-shopping-button">Continue Shopping</Link>
                </div>
            ) : (
                <div className="cart-grid">
                    <div className="cart-items-list">
                        {cartItems.map(item => ( 
                            <div key={item.id} className="cart-item">
                                <img src={item.imageUrl} alt={item.name} className="cart-item-image" />
                                <div className="cart-item-info">
                                    <p className="cart-item-name">{item.name}</p>
                                    <span className="cart-item-price">${item.price.toFixed(2)} each</span>
                                </div>
                                <div className="quantity-controls">
                                    <button 
                                        onClick={() => handleQuantityChange(item.id, -1)} 
                                        disabled={item.quantity <= 1}
                                    >-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
                                </div>
                                <div className="cart-item-subtotal">
                                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                                    <button 
                                        className="remove-button" 
                                        onClick={() => handleRemoveItem(item.id)}
                                    >Remove</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="summary-card">
                        <h2 className="summary-title">Order Summary</h2>
                        <div className="summary-detail">
                            <span>Subtotal:</span>
                            <span>${formattedSubtotal}</span>
                        </div>
                        <div className="summary-detail">
                            <span>Shipping:</span>
                            <span>${formattedShipping}</span>
                        </div>
                        <div className="summary-total">
                            <span>Total:</span>
                            <span>${formattedTotal}</span>
                        </div>
                        <button className="checkout-button" onClick={handleCheckout}>
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

const NotFound = () => (
    <div className="container">
        <div className="not-found-container">
            <p className="not-found-code">404</p>
            <h1 className="not-found-title">Page Not Found</h1>
            <p className="not-found-text">
                The URL you requested was not found on this server. Maybe you were looking for <code>/products</code>?
            </p>
            <Link to="/" className="not-found-button">Go Back Home</Link>
        </div>
    </div>
);


// --- Main App Component with Routing and Context Provider ---

const App = () => {
    return (
        <BrowserRouter>
            <CartProvider>
                <div className="app-container">
                    <Header />

                    <main className="main-content">
                        <Routes>
                            <Route path="/shop" element={<Navigate to="/products" replace />} />
                            <Route path="/products" element={<ProductList />} />

                            <Route path="/products/:productId" element={<ProductDetail />}>
                                <Route index element={<ProductDescription description="Default product description content." />} />
                                <Route path="description" element={<ProductDescription description="Technical and detailed product info." />} />
                                <Route path="reviews" element={<ProductReviews />} />
                            </Route>

                            <Route path="/profile/:userId" element={<UserProfile />} />
                            <Route path="/cart" element={<ShoppingCart />} />
                            <Route path="/" element={<Home />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </main>

                    <Footer />
                </div>
            </CartProvider>
        </BrowserRouter>
    );
};

export default App;
