import React from 'react';

const ValueGrid = () => {
  const cards = [
    {
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkVJVxVUbMvxOC-fzkLr2FRYXuxNGp-N1tAj7Q24qQx5lIFlPJfsQeY9B2hlf0gLNcrAzMFq8FxwTlJFh93udf79DJ_bZT44dQ_zPuCeBg7k0xU6LniOVltQWBImyytXvV5GGx3QQG204WAMsmoo2N5pt03X0vw9g8tJYxpTAv9EDN0UuxscsSW8S-jBaExhWLQHngtnYccdBxALqF3i1yogUtvjjj1kvT9GCA3j4tGiG_SnJwoDriiitMKUCjdFauMJWmZggOuw4',
      title: 'Smart Prep',
      description: 'Recipes that fit your schedule.',
    },
    {
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDJEqm2-5cH4mIb6e3t0Mp-6DUHezcHhpg5qtLatBMLpZ0qNBZtLaGWOWP_oukpwgSnDleOUGZfPQpWNVp1yBQJ-z683J3xYOXPOP-klF57pvsEJrvhOUZTYJ9UebhgpfHDpNtYRpM85oGBwLORyrQNGigBBNzdQ1kR1egPuuvBl3zYzO94RA3jx1_-GX0Hl1ajI9w8i_2jNk_X806_6MPt8aA0coFhmFqQvMpV6gku5Fr9vK8wWXQuH89ThYRdQanBb16ygzLOQ4',
      title: 'Expert Tracking',
      description: 'Real-time adjustments based on activity.',
    },
    {
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjXgC7WjQqA8geNeBbZ7E5ywEBqW6BRTeI5N7biuv_bulszkWBy16ZrySNVtcm7aQU4m0M475VhqBVOSC0Ad-ZN-DtIrN9rK4Pxmk8yogc1Re3Q_Mwu2sm9fOAFFPp6hTqkMG3whnqbwKRbZ4cD5pyW-8vMc1Ei2imJ1lXE2GsEv-XEGJ5QmyNt95FW6qbFHPPX1JJc4-xrAEAVmk-MnHXONa6LVokfLWYLc2MGiZlx2pweQFsUYqPIgFMR0XYELPWgfkevpMyD1o',
      title: 'Tonal Balance',
      description: 'Clinically precise nutrient ratios.',
    },
  ];

  return (
    <section className="py-xl">
      <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 md:grid-cols-3 gap-lg">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`group relative rounded-3xl overflow-hidden h-96 shadow-lg ${
              index === 1 ? 'md:mt-12' : ''
            }`}
          >
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src={card.image}
              alt={card.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-lg text-white">
              <h4 className="font-headline-md text-headline-md">{card.title}</h4>
              <p className="font-body-md text-body-md opacity-90">{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ValueGrid;
