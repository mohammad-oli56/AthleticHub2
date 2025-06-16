import React from 'react';

const Testimonials = () => {
    const reviews = [
        {
            name: 'Tanvir Hossain',
            title: 'Amateur Football Player',
            comment: 'Booking tournaments through this platform was super easy! I found local matches I never knew about before.',
            image: 'https://i.pravatar.cc/100?img=32',
        },
        {
            name: 'Sadia Rahman',
            title: 'Event Organizer',
            comment: 'Managing registrations and promoting our cricket event was seamless. The site interface is smooth and fast!',
            image: 'https://i.pravatar.cc/100?img=48',
        },
        {
            name: 'Rifat Karim',
            title: 'Fitness Coach',
            comment: 'I love how the site highlights popular events and makes it easy for sports lovers to connect. Highly recommended!',
            image: 'https://i.pravatar.cc/100?img=12',
        },
    ];

    return (
        <section className="bg-gray-100 py-12 rounded-2xl">
            <div className="max-w-6xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">What Our Users Say</h2>
                <div className="grid gap-8 md:grid-cols-3">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
                            <img
                                className="w-16 h-16 rounded-full mx-auto mb-4"
                                src={review.image}
                                alt={review.name}
                            />
                            <p className="text-gray-600 mb-4">"{review.comment}"</p>
                            <h4 className="text-lg font-semibold text-gray-800">{review.name}</h4>
                            <p className="text-sm text-gray-500">{review.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
