import Layout from "../components/Layouts/Layout";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "../styles/Contactus.css";

function Contactus() {
  return (
    <Layout title="Contact Us">
      <div className="contact-container">
        <div className="contact-header">
          <h1>Contact Us</h1>
          <p>
            We’d love to hear from you. Please reach out for any queries,
            feedback, or support.
          </p>
        </div>

        <div className="contact-content">
          {/* LEFT INFO */}
          <div className="contact-info">
            <div className="info-box">
              <FaPhoneAlt className="icon" />
              <div>
                <h5>Phone</h5>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="info-box">
              <FaEnvelope className="icon" />
              <div>
                <h5>Email</h5>
                <p>support@yourstore.com</p>
              </div>
            </div>

            <div className="info-box">
              <FaMapMarkerAlt className="icon" />
              <div>
                <h5>Address</h5>
                <p>New Delhi, India</p>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="contact-form">
            <h4>Send us a message</h4>
            <form>
              <input
                type="text"
                placeholder="Your Name"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                required
              />
              <textarea
                rows="4"
                placeholder="Your Message"
                required
              ></textarea>

              <button type="submit" className="btn btn-dark">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Contactus;