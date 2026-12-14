
function About({
    brownie,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    quantity
}) {

    return (
        <div className="product-card">

            <img
                src={brownie.image}
                alt={brownie.name}
                className="brownie-image"
            />

            <h3>{brownie.name}</h3>

            <p>Price: ₹{brownie.price}</p>

            <div className="cart-buttons">

                <button onClick={() => addToCart(brownie)}>
                    Add to Cart
                </button>

                <button onClick={() => decreaseQuantity(brownie.id)}>
                    -
                </button>

                <span>{quantity}</span>

                <button onClick={() => increaseQuantity(brownie.id)}>
                    +
                </button>

            </div>

        </div>
    );
}

export default About;
