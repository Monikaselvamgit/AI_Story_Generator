import WorldCard from "./WorldCard";

function WorldGallery() {

  const worlds = [

    {
      title:"Fantasy Kingdom",
      description:"Dragons, castles and magical kingdoms."
    },

    {
      title:"Sci-Fi Galaxy",
      description:"Travel across futuristic planets."
    },

    {
      title:"Cyberpunk City",
      description:"Neon lights and AI civilizations."
    },

    {
      title:"Magic Forest",
      description:"Fairies, elves and enchanted woods."
    },

    {
      title:"Zombie Apocalypse",
      description:"Survive an abandoned world."
    },

    {
      title:"Ancient Empire",
      description:"Kings, warriors and forgotten history."
    }

  ];

  return (

    <section className="gallery">

      <h2>

        Explore AI Worlds

      </h2>

      <p>

        Get inspired by beautiful worlds generated with AI.

      </p>

      <div className="gallery-grid">

        {worlds.map((world,index)=>(

          <WorldCard
            key={index}
            title={world.title}
            description={world.description}
          />

        ))}

      </div>

    </section>

  );

}

export default WorldGallery;