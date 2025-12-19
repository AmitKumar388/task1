import "./Newsletter.css";

const Newsletter = () => {
  return (
    <section className="newsletter">
      <div className="newsletter-container">

        {/* LEFT MENU */}
        <div className="newsletter-left">
          <span>Home</span>
          <span>Services</span>
          <span>Projects</span>
          <span>Testimonials</span>
          <span>Contact</span>
        </div>

        {/* RIGHT FORM */}
        <div className="newsletter-right">
          <span className="subscribe-text">Subscribe Us</span>
          <input
            type="email"
            placeholder="Enter Email Address"
          />
          <button>Subscribe</button>
        </div>

      </div>
    </section>
  );
};

export default Newsletter;
