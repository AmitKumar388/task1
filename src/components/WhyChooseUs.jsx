import "./WhyChooseUs.css";
import { FaChartLine, FaPaintBrush, FaBullhorn } from "react-icons/fa";

export default function WhyChooseUs() {
  return (
    <section id="whyus" className="whyus">
      <h2 className="whyus-title">Why Choose Us?</h2>
      <p className="whyus-subtitle">
        We help businesses grow with strategy, design and marketing.
      </p>

      <div className="whyus-cards">
        <div className="whyus-card">
          <FaChartLine className="whyus-icon" />
          <h3>Potential ROI</h3>
          <p>
            Data-driven strategies that maximize your investment and revenue.
          </p>
        </div>

        <div className="whyus-card">
          <FaPaintBrush className="whyus-icon" />
          <h3>Design</h3>
          <p>
            Clean, modern and user-friendly designs that convert visitors.
          </p>
        </div>

        <div className="whyus-card">
          <FaBullhorn className="whyus-icon" />
          <h3>Marketing</h3>
          <p>
            Result-oriented marketing campaigns for long-term growth.
          </p>
        </div>
      </div>
    </section>
  );
}
