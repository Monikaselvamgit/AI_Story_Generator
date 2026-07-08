import { FaPenFancy, FaRobot, FaDownload } from "react-icons/fa";

function HowItWorks() {
  return (
    <section className="how-section">

      <h2>How It Works</h2>

      <div className="steps">

        <div className="step-card">

          <FaPenFancy className="step-icon"/>

          <h3>Describe Your Idea</h3>

          <p>
            Tell AI about your dream world,
            kingdom or adventure.
          </p>

        </div>

        <div className="step-card">

          <FaRobot className="step-icon"/>

          <h3>Generate with AI</h3>

          <p>
            AI creates an entire world,
            story and characters.
          </p>

        </div>

        <div className="step-card">

          <FaDownload className="step-icon"/>

          <h3>Save & Share</h3>

          <p>
            Download your stories
            and revisit them anytime.
          </p>

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;