import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="cta-section">

      <h2>

        Ready to Build Your Own AI Story World?

      </h2>

      <p>

        Let AI create magical kingdoms,
        futuristic civilizations,
        unforgettable heroes,
        and limitless adventures.

      </p>

      <Link to="/generate">

        <button>

          Generate Your Story →

        </button>

      </Link>

    </section>
  );
}

export default CTA;