import {
  FaBookOpen,
  FaGlobe,
  FaUserAstronaut,
  FaImage,
} from "react-icons/fa";

import FeatureCard from "./FeatureCard";

function Features() {
  return (
    <section className="features" id="features">

      <h2>Why Choose AI Story World Generator?</h2>

      <div className="feature-grid">

        <FeatureCard
          icon={<FaBookOpen />}
          title="AI Story Generation"
          description="Generate engaging stories with unique plots and twists."
        />

        <FeatureCard
          icon={<FaGlobe />}
          title="World Builder"
          description="Create fantasy kingdoms, cities, planets and universes."
        />

        <FeatureCard
          icon={<FaUserAstronaut />}
          title="Character Creator"
          description="Design heroes, villains and magical creatures."
        />

        <FeatureCard
          icon={<FaImage />}
          title="AI Image Ready"
          description="Generate prompts ready for AI image generation."
        />

      </div>

    </section>
  );
}

export default Features;