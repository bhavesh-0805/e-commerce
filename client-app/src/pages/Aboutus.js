import Layout from "../components/Layouts/Layout";
import "../styles/About.css";

function About() {
  return (
    <Layout title="About Us">
      <div className="about-container">

        {/* HEADER */}
        <div className="about-header">
          <h1>About Our Store</h1>
          <p>
            A modern e-commerce platform built for speed, security,
            and a delightful shopping experience.
          </p>
        </div>

        {/* INFO CARDS */}
        <div className="about-cards">

          <div className="about-card">
            <h3>Who We Are</h3>
            <p>
              We are a technology-driven e-commerce platform focused on
              delivering quality products through a fast, reliable, and
              user-friendly shopping experience.
            </p>
          </div>

          <div className="about-card">
            <h3>Our Mission</h3>
            <p>
              Our mission is to simplify online shopping by combining
              powerful technology with excellent customer service,
              ensuring transparency and trust at every step.
            </p>
          </div>

          <div className="about-card">
            <h3>Why Choose Us</h3>
            <ul>
              <li>Verified & high-quality products</li>
              <li>Secure payments and data protection</li>
              <li>Fast delivery and easy returns</li>
              <li>24/7 customer support</li>
            </ul>
          </div>

        </div>

        {/* FOOT NOTE */}
        <div className="about-footer">
          <p>
            We believe shopping should be simple, secure, and enjoyable —
            and that’s exactly what we deliver.
          </p>
        </div>

      </div>
    </Layout>
  );
}

export default About;