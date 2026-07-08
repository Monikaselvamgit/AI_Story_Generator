import {
  FaRobot,
  FaBolt,
  FaCloud,
  FaPaintBrush,
  FaShieldAlt,
  FaFileDownload,
} from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaRobot />,
      title: "AI Powered",
      description: "Generate unique stories using advanced AI models.",
    },
    {
      icon: <FaBolt />,
      title: "Fast Generation",
      description: "Create entire story worlds in just a few seconds.",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Storage",
      description: "Save your generated stories securely.",
    },
    {
      icon: <FaPaintBrush />,
      title: "Beautiful UI",
      description: "Minimal, modern and easy to use interface.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure",
      description: "Your stories remain private and protected.",
    },
    {
      icon: <FaFileDownload />,
      title: "Export",
      description: "Download stories as PDF or text files.",
    },
  ];

  return (
    <section className="why-section">

      <h2>Why Choose AI Story World Generator?</h2>

      <p>
        Everything you need to build immersive AI-powered worlds.
      </p>

      <div className="why-grid">

        {features.map((item, index) => (

          <div className="why-card" key={index}>

            <div className="why-icon">

              {item.icon}

            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default WhyChooseUs;