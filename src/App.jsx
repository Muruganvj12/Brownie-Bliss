
import { useState, useEffect } from "react";
import Details from "./Details_brownie";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
    const [activePage, setActivePage] = useState("home");
    const [showCart, setShowCart] = useState(false);
    const [historyTrigger, setHistoryTrigger] = useState(0);
    const [offers, setOffers] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("brownieOffers")) || [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("brownieOffers", JSON.stringify(offers));
    }, [offers]);

    function goHome() {
        setActivePage("home");
        setShowCart(false);
        setHistoryTrigger(0);
    }

    function goProducts() {
        setActivePage("products");
        setShowCart(false);
        setHistoryTrigger(0);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function goCart() {
        setActivePage("products");
        setShowCart(true);
        setHistoryTrigger(0);
    }

    function goHistory() {
        setActivePage("products");
        setShowCart(false);
        setHistoryTrigger(prev => prev + 1);
    }

    function goContact() {
        setActivePage("contact");
        setShowCart(false);
        setHistoryTrigger(0);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    return (
        <div className="website">

            {/* NAVBAR */}
            <header className="navbar">
                <h2>🍫 Brownie Bliss</h2>

                <nav>
                    <button onClick={goHome}>Home</button>
                    <button onClick={goProducts}>Products</button>
                    <button onClick={goCart}>Cart 🛒</button>
                    <button onClick={goHistory}>📦 Order History</button>
                    <button onClick={goContact}>Contact</button>
                </nav>
            </header>

            {/* HOME PAGE */}
            {activePage === "home" && (
                <main className="home-page">

                    {offers.filter((offer) => offer.endDate >= new Date().toLocaleDateString("en-CA")).map((offer) => (
                        <section key={offer.id} style={{ background: "#422719", color: "#fff", textAlign: "center", padding: "25px", margin: "20px", borderRadius: "15px" }}>
                            <h2 style={{ color: "#ffd580" }}>🎉 {offer.title}</h2>
                            <h1 style={{ color: "#fff", margin: "10px" }}>{offer.discount}</h1>
                            <p>{offer.description}</p>
                            <small style={{ color: "#ffd580" }}>Offer valid until: {offer.endDate}</small>
                        </section>
                    ))}

                    <section className="home-hero">

                        <div className="home-hero-content">
                            <span className="home-tag">
                                WELCOME TO BROWNIE BLISS
                            </span>

                            <h1>
                                A Little Piece of
                                <span> Happiness!</span>
                            </h1>

                            <p>
                                Freshly baked brownies, rich chocolate
                                flavours and unforgettable sweetness.
                                Made with love, especially for you.
                            </p>

                            <button
                                className="shop-btn"
                                onClick={goProducts}
                            >
                                Explore Our Brownies →
                            </button>

                            <div className="home-features">
                                <span>🍫 Premium Chocolate</span>
                                <span>❤️ Made With Love</span>
                            </div>
                        </div>

                        <div className="home-hero-image">
                            <img src="/brownieimg/homeimg"alt="Delicious Chocolate Brownie"/>
                            </div>

                    </section>

                    {/* FEATURED SECTION */}
                    <section className="featured-section">

                        <span className="home-tag">OUR SPECIALITIES</span>

                        <h2>
                            Fresh From Our <span>Bakery</span>
                        </h2>

                        <p>
                            Discover our delicious collection of brownies.
                        </p>

                        <div className="featured-grid">

                            <div className="featured-card">
                                <img
                                    src="/brownieimg/choco.jpeg"
                                    alt="Chocolate Brownie"
                                />
                                <h3>Chocolate Brownie</h3>
                                <p>Rich and delicious chocolate flavour.</p>
                            </div>

                            <div className="featured-card">
                                <img
                                    src="/brownieimg/Oreo"
                                    alt="Oreo Brownie"
                                />
                                <h3>Oreo Brownie</h3>
                                <p>A perfect combination of Oreo and chocolate.</p>
                            </div>

                            <div className="featured-card">
                                <img
                                    src="/brownieimg/walnut.jpeg"
                                    alt="Walnut Brownie"
                                />
                                <h3>Walnut Brownie</h3>
                                <p>Crunchy walnuts with rich chocolate.</p>
                            </div>

                        </div>

                        <button
                            className="shop-btn"
                            onClick={goProducts}
                        >
                            View All Products →
                        </button>

                    </section>

                    {/* WHY CHOOSE US */}
                    <section className="why-section">
                        <h2>Why Choose Brownie Bliss?</h2>

                        <div className="why-grid">
                            <div>
                                <span>🍫</span>
                                <h3>Premium Quality</h3>
                                <p>Made with delicious chocolate.</p>
                            </div>

                            <div>
                                <span>👨‍🍳</span>
                                <h3>Freshly Baked</h3>
                                <p>Fresh brownies made with care.</p>
                            </div>

                            <div>
                                <span>🚚</span>
                                <h3>Easy Ordering</h3>
                                <p>Order your favourite brownies easily.</p>
                            </div>
                        </div>
                    </section>

                </main>
            )}

            {/* PRODUCTS, CART AND ORDER HISTORY */}
            {(activePage === "products" || showCart) && (
                <Details
                    activePage={activePage}
                    showCart={showCart}
                    historyTrigger={historyTrigger}
                    onBackToProducts={goProducts}
                    offers={offers}
                    setOffers={setOffers}
                />
            )}

            {/* CONTACT PAGE */}
            {activePage === "contact" && (
                <section className="contact-section">

                    <div className="contact-heading">
                        <span className="contact-tag">GET IN TOUCH</span>
                        <h1>Contact <span>Us</span></h1>
                        <p>
                            Have a question about our brownies?
                            We are happy to hear from you!
                        </p>
                    </div>

                    <div className="contact-container">

                        <div className="contact-info">
                            <h2>Let's Talk Brownies 🍫</h2>

                            <p>
                                Your happiness is our priority.
                                Contact us for orders and enquiries.
                            </p>

                            <div className="contact-card">
                                <span>✉️</span>
                                <div>
                                    <h3>Email Us</h3>
                                    <p>muruganvijay340@gmail.com</p>
                                </div>
                            </div>

                            <div className="contact-card">
                                <span>📞</span>
                                <div>
                                    <h3>Call Us</h3>
                                    <p>+91 9361826059</p>
                                </div>
                            </div>

                            <div className="contact-card">
                                <span>📍</span>
                                <div>
                                    <h3>Our Bakery</h3>
                                    <p>Freshly baked with love ❤️</p>
                                </div>
                            </div>
                        </div>

                        <div className="contact-form-container">
                            <h2>Send Us a Message</h2>

                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    alert(
                                        "Thank you! Please contact us using the details provided."
                                    );
                                    e.target.reset();
                                }}
                            >
                                <label>Your Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    required
                                />

                                <label>Your Email</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                />

                                <label>Subject</label>
                                <input
                                    type="text"
                                    placeholder="Enter subject"
                                    required
                                />

                                <label>Your Message</label>
                                <textarea
                                    rows="5"
                                    placeholder="Write your message..."
                                    required
                                />

                                <button type="submit">
                                    Send Message →
                                </button>
                            </form>
                        </div>

                    </div>

                    <div className="contact-bottom">
                        <h2>🍫 Brownie Bliss</h2>
                        <p>Fresh brownies, made with love.</p>
                        <p>© 2026 Brownie Bliss. All Rights Reserved.</p>
                    </div>

                </section>
            )}

            {/* SIMPLE FOOTER */}
            {activePage !== "contact" && (
                <footer className="main-footer">
                    <h2>🍫 Brownie Bliss</h2>
                    <p>Fresh brownies, made with love ❤️</p>
                    <p>© 2026 Brownie Bliss. All Rights Reserved.</p>
                </footer>
            )}

        </div>
    );
}

export default App;