import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import About from "./About";

const SERVICE_ID = "service_hq2gm1m";
const TEMPLATE_ID = "template_3hmdmxf";
const PUBLIC_KEY = "rf6ANUMR_YaNDouHe";
const UPI_ID = "muruganvijay340-2@okicici";
const ORDER_STATUSES = [
    "Order Placed",
    "Preparing",
    "Out for Delivery",
    "Delivered"
];
const OWNER_ID = "BROWNIEOWNER360";
const OWNER_PASSWORD = "BB@Owner360";
function Details({ showCart, onBackToProducts, historyTrigger, activePage, offers, setOffers }) {
    const brownies = [
        { id: 1, name: "Chocolate Brownie Cake", price: 250, image: "/brownieimg/choco.jpeg" },
        { id: 2, name: "Oreo Brownie Cake", price: 280, image: "/brownieimg/Oreo" },
        { id: 3, name: "Walnut Brownie Cake", price: 300, image: "/brownieimg/walnut.jpeg" },
        { id: 4, name: "Dark Chocolate Cake", price: 350, image: "/brownieimg/dark.jpeg" },
        { id: 5, name: "Red Velvet Brownie", price: 320, image: "/brownieimg/vel.jpeg" },
        { id: 6, name: "KitKat Brownie Cake", price: 280, image: "/brownieimg/kit.jpeg" },
        { id: 7, name: "Strawberry Brownie", price: 300, image: "/brownieimg/straw.jpeg" },
        { id: 8, name: "Caramel Brownie", price: 270, image: "/brownieimg/cara.jpeg" },
        { id: 9, name: "White Chocolate Brownie", price: 320, image: "/brownieimg/white.jpeg" }
    ];
    const [showOwnerLogin, setShowOwnerLogin] = useState(false);
    const [ownerLoggedIn, setOwnerLoggedIn] = useState(false);
    const [showOwnerDashboard, setShowOwnerDashboard] = useState(false);
    const [ownerIdInput, setOwnerIdInput] = useState("");
    const [ownerPasswordInput, setOwnerPasswordInput] = useState("");
    const [ownerError, setOwnerError] = useState("");
    const [offerTitle, setOfferTitle] = useState("");
    const [offerDescription, setOfferDescription] = useState("");
    const [offerDiscount, setOfferDiscount] = useState("");
    const [offerEndDate, setOfferEndDate] = useState("");
    const [cart, setCart] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("brownieCart")) || [];
        }
        catch {
            return [];
        }
    });
    const [orderHistory, setOrderHistory] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("brownieOrders")) || [];
        }
        catch {
            return [];
        }
    });
    const [showCheckout, setShowCheckout] = useState(false);
    const [showHistory, setShowHistory] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [trackingId, setTrackingId] = useState("");
    const [trackedOrder, setTrackedOrder] = useState(null);
    const [trackingError, setTrackingError] = useState("");
    const [orderId, setOrderId] = useState("");
    const [orderTotal, setOrderTotal] = useState(0);
    const [emailStatus, setEmailStatus] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("COD");
    const [customer, setCustomer] = useState({
        name: "",
        email: "",
        mobile: "",
        address: "",
        pincode: ""
    });
    useEffect(() => {
        localStorage.setItem("brownieCart", JSON.stringify(cart));
    }, [cart]);
    useEffect(() => {
        localStorage.setItem("brownieOrders", JSON.stringify(orderHistory));
    }, [orderHistory]);
    useEffect(() => {
        if (historyTrigger > 0) {
            setShowHistory(true);
            setShowCheckout(false);
            setOrderPlaced(false);
            setTrackedOrder(null);
            setTrackingError("");
            setShowOwnerLogin(false);
            setShowOwnerDashboard(false);
        }
        else {
            setShowHistory(false);
        }
    }, [historyTrigger]);
    function addToCart(product) {
        setCart((prevCart) => {
            let existingItem = prevCart.find((item) => item.id === product.id);
            if (existingItem) {
                return prevCart.map((item) => item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item);
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    }
    function increaseQuantity(id) {
        setCart((prevCart) => prevCart.map((item) => item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item));
    }
    function decreaseQuantity(id) {
        setCart((prevCart) => prevCart
            .map((item) => item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item)
            .filter((item) => item.quantity > 0));
    }
    let total = 0;
    cart.forEach((item) => {
        total += item.price * item.quantity;
    });
    let cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    function handleChange(e) {
        const { name, value } = e.target;
        setCustomer((prevCustomer) => ({
            ...prevCustomer,
            [name]: value
        }));
    }
    async function placeOrder(e) {
        e.preventDefault();
        if (cart.length === 0)
            return;
        setIsSending(true);
        setEmailStatus("");
        const newOrderId = "BB" + Date.now();
        const paymentStatus = paymentMethod === "COD"
            ? "Pay on Delivery"
            : "Awaiting Payment Verification";
        const newOrder = {
            orderId: newOrderId,
            customerName: customer.name,
            customerEmail: customer.email,
            items: cart.map((item) => ({ ...item })),
            total: total,
            date: new Date().toLocaleString(),
            paymentMethod: paymentMethod,
            paymentStatus: paymentStatus,
            status: "Order Placed"
        };
        const templateParams = {
            to_email: customer.email,
            customer_name: customer.name,
            order_id: newOrderId,
            order_items: cart.map((item) => `${item.name} x ${item.quantity} = Rs.${item.price * item.quantity}`).join("\n"),
            order_total: `Rs.${total}`,
            customer_mobile: customer.mobile,
            delivery_address: customer.address,
            pincode: customer.pincode,
            payment_method: paymentMethod === "COD"
                ? "Cash on Delivery"
                : "UPI Payment",
            payment_reference: "Not applicable",
            payment_status: paymentStatus
        };
        try {
            await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
            setEmailStatus("Your order confirmation email has been sent successfully!");
        }
        catch (error) {
            console.error("EmailJS Error:", error);
            setEmailStatus("Your order was saved, but the confirmation email could not be sent.");
        }
        setOrderHistory((previousOrders) => [
            newOrder,
            ...previousOrders
        ]);
        setOrderId(newOrderId);
        setOrderTotal(total);
        setCart([]);
        setOrderPlaced(true);
        setIsSending(false);
    }
    function updateOrderStatus(id, newStatus) {
        const updatedOrders = orderHistory.map((order) => order.orderId === id
            ? { ...order, status: newStatus }
            : order);
        setOrderHistory(updatedOrders);
        localStorage.setItem("brownieOrders", JSON.stringify(updatedOrders));
        setTrackedOrder((previousOrder) => {
            if (previousOrder && previousOrder.orderId === id) {
                return {
                    ...previousOrder,
                    status: newStatus
                };
            }
            return previousOrder;
        });
    }
    function trackOrder() {
        let savedOrders = [];
        try {
            savedOrders = JSON.parse(localStorage.getItem("brownieOrders")) || [];
        }
        catch {
            savedOrders = [];
        }
        const foundOrder = savedOrders.find((order) => order.orderId.toLowerCase() ===
            trackingId.trim().toLowerCase());
        if (foundOrder) {
            setTrackedOrder(foundOrder);
            setTrackingError("");
        }
        else {
            setTrackedOrder(null);
            setTrackingError("Order ID not found. Please check your Order ID.");
        }
    }
    function ownerLogin(e) {
        e.preventDefault();
        if (ownerIdInput === OWNER_ID &&
            ownerPasswordInput === OWNER_PASSWORD) {
            setOwnerLoggedIn(true);
            setShowOwnerLogin(false);
            setShowOwnerDashboard(true);
            setShowHistory(false);
            setOwnerError("");
            setOwnerIdInput("");
            setOwnerPasswordInput("");
        }
        else {
            setOwnerError("Invalid Owner ID or Password");
        }
    }
    function ownerLogout() {
        setOwnerLoggedIn(false);
        setShowOwnerDashboard(false);
        setShowOwnerLogin(false);
        setOwnerError("");
    }
    function openOwnerLogin() {
        setShowOwnerLogin(true);
        setShowOwnerDashboard(false);
        setShowHistory(false);
        setShowCheckout(false);
        setOrderPlaced(false);
        setOwnerError("");
    }
    function closeOwnerLogin() {
        setShowOwnerLogin(false);
        setOwnerIdInput("");
        setOwnerPasswordInput("");
        setOwnerError("");
    }
    function continueShopping() {
        setCustomer({
            name: "",
            email: "",
            mobile: "",
            address: "",
            pincode: ""
        });
        setPaymentMethod("COD");
        setShowCheckout(false);
        setOrderPlaced(false);
        setShowHistory(false);
        setShowOwnerLogin(false);
        setShowOwnerDashboard(false);
        setOrderId("");
        setOrderTotal(0);
        setEmailStatus("");
        setTrackingId("");
        setTrackedOrder(null);
        setTrackingError("");
        onBackToProducts();
    }
    function getStatusIndex(status) {
        return ORDER_STATUSES.indexOf(status || "Order Placed");
    }
    return (<div>
    <button type="button" className="owner-entry-btn" onClick={openOwnerLogin} title="Owner Login" aria-label="Open Owner Login">
                🔐 Owner
            </button>
        {showOwnerLogin && !ownerLoggedIn ? (<section className="shopping-cart owner-login">
                    <h1>🔐 Owner Login</h1>
                    <form onSubmit={ownerLogin}>
                        <label>Owner ID</label>
                        <input type="text" value={ownerIdInput} onChange={(e) => setOwnerIdInput(e.target.value)} placeholder="Enter Owner ID" required/>
                        <label>Password</label>
                        <input type="password" value={ownerPasswordInput} onChange={(e) => setOwnerPasswordInput(e.target.value)} placeholder="Enter Password" required/>
                        {ownerError && (<p className="tracking-error">
                                {ownerError}
                            </p>)}
                        <button type="submit" className="place-order-btn">
                            Login
                        </button>
                    </form>
                    <button type="button" className="continue-btn" onClick={closeOwnerLogin}>
                        Back
                    </button>
                </section>) : showOwnerDashboard && ownerLoggedIn ? (<section className="shopping-cart">
                    <h1>👑 Owner Dashboard</h1>
                    <p>Welcome to Brownie Bliss Owner Panel.</p>

                    <div className="order-summary">
                        <h2>🎉 Add Home Page Offer</h2>
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            setOffers([...offers, {
                                id: Date.now(),
                                title: offerTitle,
                                description: offerDescription,
                                discount: offerDiscount,
                                endDate: offerEndDate
                            }]);
                            setOfferTitle("");
                            setOfferDescription("");
                            setOfferDiscount("");
                            setOfferEndDate("");
                        }}>
                            <label>Offer Title</label>
                            <input type="text" value={offerTitle} onChange={(e) => setOfferTitle(e.target.value)} placeholder="Example: Diwali Special Offer" required />
                            <label>Offer Description</label>
                            <textarea value={offerDescription} onChange={(e) => setOfferDescription(e.target.value)} placeholder="Example: Get 20% OFF on all brownies" required />
                            <label>Discount</label>
                            <input type="text" value={offerDiscount} onChange={(e) => setOfferDiscount(e.target.value)} placeholder="Example: 20% OFF" required />
                            <label>Offer End Date</label>
                            <input type="date" value={offerEndDate} onChange={(e) => setOfferEndDate(e.target.value)} required />
                            <button type="submit" className="place-order-btn">Add Offer</button>
                        </form>
                        <h3>Added Offers</h3>
                        {offers.length === 0 ? <p>No offers added yet.</p> : offers.map((offer) => (
                            <div className="summary-item" key={offer.id}>
                                <div>
                                    <strong>{offer.title}</strong>
                                    <p>{offer.discount} - {offer.description}</p>
                                    <small>Ends: {offer.endDate}</small>
                                </div>
                                <button type="button" className="continue-btn" onClick={() => setOffers(offers.filter((item) => item.id !== offer.id))}>Delete</button>
                            </div>
                        ))}
                    </div>

                    <h2>Total Orders: {orderHistory.length}</h2>
                    {orderHistory.length === 0 ? (<p className="empty-cart">
                            No customer orders available.
                        </p>) : (orderHistory.map((order) => (<div className="order-summary" key={order.orderId}>
                                <h2>Order ID: {order.orderId}</h2>
                                <p>Customer: {order.customerName}</p>
                                <p>Email: {order.customerEmail}</p>
                                <p>Order Date: {order.date}</p>
                                <h3>Ordered Items</h3>
                                {order.items.map((item) => (<div className="summary-item" key={item.id}>
                                        <p>
                                            {item.name} × {item.quantity}
                                        </p>
                                        <p>
                                            ₹{item.price * item.quantity}
                                        </p>
                                    </div>))}
                                <p>
                                    Payment Method: {order.paymentMethod}
                                </p>
                                <p>
                                    Payment Status: {order.paymentStatus}
                                </p>
                                <h3>Update Order Status</h3>
                                <select value={order.status || "Order Placed"} onChange={(e) => updateOrderStatus(order.orderId, e.target.value)}>
                                    {ORDER_STATUSES.map((status) => (<option value={status} key={status}>
                                            {status}
                                        </option>))}
                                </select>
                                <h2 className="checkout-total">
                                    Total: ₹{order.total}
                                </h2>
                            </div>)))}
                    <button className="continue-btn" onClick={ownerLogout}>
                        Logout
                    </button>
                </section>) : showHistory ? (<section className="shopping-cart">
                    <div className="order-tracking">
                        <h2>📦 Track Your Order</h2>
                        <p>
                            Enter your Order ID to check your order status.
                        </p>
                        <input type="text" value={trackingId} onChange={(e) => setTrackingId(e.target.value)} placeholder="Enter your Order ID"/>
                        <button className="place-order-btn" onClick={trackOrder} disabled={!trackingId.trim()}>
                            Track Order
                        </button>
                        {trackingError && (<p className="tracking-error">
                                {trackingError}
                            </p>)}
                        {trackedOrder && (<div className="tracking-result">
                                <h3>Order Details</h3>
                                <p>
                                    Order ID: <strong>{trackedOrder.orderId}</strong>
                                </p>
                                <p>
                                    Customer: {trackedOrder.customerName}
                                </p>
                                <p>
                                    Order Date: {trackedOrder.date}
                                </p>
                                <h3>Delivery Progress</h3>
                                <div className="tracking-steps">
                                    {ORDER_STATUSES.map((status, index) => {
                    const currentIndex = getStatusIndex(trackedOrder.status);
                    return (<div className={`tracking-step ${index <= currentIndex
                            ? "completed"
                            : ""}`} key={status}>
                                                <span className="tracking-dot">
                                                    {index < currentIndex
                            ? "✓"
                            : index + 1}
                                                </span>
                                                <p>{status}</p>
                                            </div>);
                })}
                                </div>
                                <p>
                                    Current Status:
                                    <strong className="current-order-status">
                                        {" "}{trackedOrder.status || "Order Placed"}
                                    </strong>
                                </p>
                                <p>
                                    Payment Status: {trackedOrder.paymentStatus}
                                </p>
                                <h3>Ordered Items</h3>
                                {trackedOrder.items.map((item) => (<div className="summary-item" key={item.id}>
                                        <p>
                                            {item.name} × {item.quantity}
                                        </p>
                                        <p>
                                            ₹{item.price * item.quantity}
                                        </p>
                                    </div>))}
                                <h2 className="checkout-total">
                                    Total: ₹{trackedOrder.total}
                                </h2>
                            </div>)}
                    </div>
                    <h1>📦 My Order History</h1>
                    {orderHistory.length === 0 ? (<p className="empty-cart">
                            No previous orders found.
                        </p>) : (orderHistory.map((order) => (<div className="order-summary" key={order.orderId}>
                                <h2>Order ID: {order.orderId}</h2>
                                <p>Customer: {order.customerName}</p>
                                <p>Order Date: {order.date}</p>
                                <h3>Ordered Items:</h3>
                                {order.items.map((item) => (<div className="summary-item" key={item.id}>
                                        <p>
                                            {item.name} × {item.quantity}
                                        </p>
                                        <p>
                                            ₹{item.price * item.quantity}
                                        </p>
                                    </div>))}
                                <p>
                                    Payment Method:{" "}
                                    {order.paymentMethod === "COD"
                    ? "Cash on Delivery"
                    : "UPI Payment"}
                                </p>
                                <p>
                                    Payment Status: {order.paymentStatus}
                                </p>
                                <p>
                                    Order Status:{" "}
                                    <strong>
                                        {order.status || "Order Placed"}
                                    </strong>
                                </p>
                                <h2 className="checkout-total">
                                    Total: ₹{order.total}
                                </h2>
                            </div>)))}
                    <button className="continue-btn" onClick={continueShopping}>
                        Back to Products
                    </button>
                </section>) : showCart ? (<section className="shopping-cart">
                    {showCheckout ? (orderPlaced ? (<div className="success-page">
                                <div className="success-icon">
                                    <span>✓</span>
                                </div>
                                <h1>Order Confirmed!</h1>
                                <p className="success-message">
                                    Thank you for choosing Brownie Bliss.
                                    Your delicious brownies are getting ready!
                                </p>
                                <div className="success-status">
                                    <span>✓</span>
                                    Order Successfully Submitted
                                </div>
                                <div className="success-details">
                                    <h2>Order Details</h2>
                                    <div className="success-row">
                                        <span>Order ID</span>
                                        <strong>{orderId}</strong>
                                    </div>
                                    <div className="success-row">
                                        <span>Payment Method</span>
                                        <strong>
                                            {paymentMethod === "COD"
                    ? "Cash on Delivery"
                    : "UPI Payment"}
                                        </strong>
                                    </div>
                                    <div className="success-row">
                                        <span>Payment Status</span>
                                        <strong>
                                            {paymentMethod === "COD"
                    ? "Pay on Delivery"
                    : "Awaiting Verification"}
                                        </strong>
                                    </div>
                                    <div className="success-total">
                                        <span>Total Amount</span>
                                        <strong>₹{orderTotal}</strong>
                                    </div>
                                </div>
                                <div className="success-email">
                                    <span>✉️</span>
                                    <p>{emailStatus}</p>
                                </div>
                                <p className="success-footer">
                                    Thank you for supporting Brownie Bliss ❤️
                                </p>
                                <button className="success-shopping-btn" onClick={continueShopping}>
                                    Continue Shopping →
                                </button>
                            </div>) : (<div className="checkout-container">
                                <h1>🛍️ Checkout</h1>
                                <form onSubmit={placeOrder}>
                                    <div className="checkout-form">
                                        <h2>Customer Details</h2>
                                        <label>Full Name</label>
                                        <input type="text" name="name" value={customer.name} onChange={handleChange} placeholder="Enter your name" required/>
                                        <label>Email Address</label>
                                        <input type="email" name="email" value={customer.email} onChange={handleChange} placeholder="Enter your email" required/>
                                        <label>Mobile Number</label>
                                        <input type="tel" name="mobile" pattern="[0-9]{10}" maxLength="10" value={customer.mobile} onChange={handleChange} placeholder="Enter 10 digit mobile number" required/>
                                        <label>Delivery Address</label>
                                        <textarea name="address" value={customer.address} onChange={handleChange} placeholder="Enter your delivery address" required/>
                                        <label>Pincode</label>
                                        <input type="text" name="pincode" pattern="[0-9]{6}" maxLength="6" value={customer.pincode} onChange={handleChange} placeholder="Enter 6 digit pincode" required/>
                                    </div>
            <div className="order-summary">
                                        <h2>Order Summary</h2>
                                        {cart.map((item) => (<div className="summary-item" key={item.id}>
                                                <p>
                                                    {item.name} × {item.quantity}
                                                </p>
                                                <p>
                                                    ₹{item.price * item.quantity}
                                                </p>
                                            </div>))}
                                        <h2 className="checkout-total">
                                            Total Amount: ₹{total}
                                        </h2>
                                    </div>
            <div className="checkout-form payment-section">
                                        <h2>💳 Payment Method</h2>
                                        <label>
                                            <input type="radio" name="payment" value="COD" checked={paymentMethod === "COD"} onChange={(e) => setPaymentMethod(e.target.value)}/>
                                            Cash on Delivery
                                        </label>
                                        <label>
                                            <input type="radio" name="payment" value="UPI" checked={paymentMethod === "UPI"} onChange={(e) => setPaymentMethod(e.target.value)}/>
                                            UPI Payment
                                        </label>
                                        {paymentMethod === "UPI" && (<div className="upi-details">
                                                <h3>Pay Using UPI</h3>
                                                <p>UPI ID:</p>
                                                <h3>{UPI_ID}</h3>
                                                <a className="place-order-btn" href={`upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent("Brownie Bliss")}&am=${total}&cu=INR`}>
                                                    Open UPI App to Pay ₹{total}
                                                </a>
                                                <p>
                                                    After payment, your order will
                                                    be subject to payment verification.
                                                </p>
                                            </div>)}
                                    </div>
                                    <button type="submit" className="place-order-btn" disabled={isSending || cart.length === 0}>
                                        {isSending
                    ? "Sending Order..."
                    : "Place Order"}
                                    </button>
                                </form>
                                <button className="continue-btn" onClick={() => setShowCheckout(false)} disabled={isSending}>
                                    Back to Cart
                                </button>
                            </div>)) : (<div>
                            <h1>🛒 Your Shopping Cart</h1>
                            <h3 className="cart-count">
                                Total Items: {cartCount}
                            </h3>
                            {cart.length === 0 ? (<p className="empty-cart">
                                    Your cart is empty.
                                    Add some delicious brownies!
                                </p>) : (<div>
                                    {cart.map((item) => (<div className="cart-item" key={item.id}>
                                            <img src={item.image} alt={item.name}/>
                                            <div className="cart-details">
                                                <h3>{item.name}</h3>
                                                <p>Price: ₹{item.price}</p>
                                                <p>Quantity: {item.quantity}</p>
                                                <p>
                                                    Subtotal: ₹{item.price * item.quantity}
                                                </p>
                                            </div>
                                        </div>))}
                                    <div className="cart-total">
                                        <h2>Total Amount: ₹{total}</h2>
                                    </div>
                                    <button className="place-order-btn" onClick={() => setShowCheckout(true)}>
                                        Proceed to Checkout
                                    </button>
                                </div>)}
                            <button className="continue-btn" onClick={onBackToProducts}>
                                Continue Shopping
                            </button>
                        </div>)}
                </section>) : activePage === "products" ? (<div>
                    <h1 className="section-title" id="products">
                        Our Delicious Brownies
                    </h1>
                    <h2 className="cart-count">
                        Cart Items: {cartCount}
                    </h2>
                    <div className="product-container">
                        {brownies.map((item) => {
                let cartItem = cart.find((product) => product.id === item.id);
                let quantity = cartItem
                    ? cartItem.quantity
                    : 0;
                return (<About brownie={item} key={item.id} addToCart={addToCart} increaseQuantity={increaseQuantity} decreaseQuantity={decreaseQuantity} quantity={quantity}/>);
            })}
                    </div>
                </div>) : null}
       </div>);
}
export default Details;
