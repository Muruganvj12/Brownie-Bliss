
function Contact() {
    return (
        <div className="contact">
            <h1>Contact Us</h1>

            <form>
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Your Email" />
                <textarea placeholder="Your Message"></textarea>

                <button type="submit">Send Message</button>
            </form>

            <p>Email: brownieworld@gmail.com</p>
            <p>Phone: 9876543210</p>
        </div>
    );
}

export default Contact;
