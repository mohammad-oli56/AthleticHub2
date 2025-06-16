import React from 'react';

const PopularSports = () => {
    const sports = [
        {
            name: 'Swimming',
            description: 'Fast-paced water races that test endurance and technique.',
        },
        {
            name: 'Sprinting',
            description: 'Short-distance races where pure speed is the key.',
        },
        {
            name: 'Long Jump',
            description: 'Athletes run and jump to cover maximum horizontal distance.',
        },
        {
            name: 'High Jump',
            description: 'Jumping over a high bar using technique and agility.',
        },
        {
            name: 'Hurdle Race',
            description: 'Running and jumping over barriers placed on the track.',
        },
    ];

    return (
        <section className="bg-white py-12 rounded-2xl">
            <div className="max-w-6xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-10">Popular Sports</h2>
                <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                    {sports.map((sport, idx) => (
                        <div
                            key={idx}
                            className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-md transition text-left"
                        >
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                {sport.name}
                            </h3>
                            <p className="text-sm text-gray-600">{sport.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularSports;
