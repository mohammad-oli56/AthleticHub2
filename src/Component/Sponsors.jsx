import React from 'react';
import { SiAdidas, SiNike, SiPuma, SiRedbull, SiUnderarmour } from 'react-icons/si';

const Sponsors = () => {
    const sponsors = [
        {
            name: 'Nike',
            icon: SiNike,
            hoverBg: 'hover:bg-gray-200',
        },
        {
            name: 'Red Bull',
            icon: SiRedbull,
            hoverBg: 'hover:bg-red-100',
        },
        {
            name: 'Adidas',
            icon: SiAdidas,
            hoverBg: 'hover:bg-slate-200',
        },
        {
            name: 'Puma',
            icon: SiPuma,
            hoverBg: 'hover:bg-green-100',
        },
        {
            name: 'Under Armour',
            icon: SiUnderarmour,
            hoverBg: 'hover:bg-purple-100',
        },
    ];

    return (
        <section className="bg-gray-50 py-14 rounded-t-2xl">
            <div className="max-w-6xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-10">Our Sponsors</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                    {sponsors.map((sponsor, index) => {
                        const Icon = sponsor.icon;
                        return (
                            <div
                                key={index}
                                className={`bg-white p-5 rounded-xl shadow-md transition-transform transform hover:scale-105 cursor-pointer flex flex-col items-center ${sponsor.hoverBg}`}
                            >
                                <Icon className="text-4xl text-black mb-3" />
                                <div className="font-semibold text-black">{sponsor.name}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Sponsors;
