import { motion } from "framer-motion";

function Hero() {
  return (
    <motion.section
       id="home"
       className="hero"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1>Create Amazing AI Story Worlds</h1>

      <p>
        Build fantasy kingdoms, sci-fi universes, magical creatures and
        unforgettable stories powered by Artificial Intelligence.
      </p>

      <div className="hero-buttons">
        <button className="generate-btn">
          Generate Story
        </button>

        <button className="learn-btn">
          Learn More
        </button>
      </div>
    </motion.section>
  );
}

export default Hero;