import React from 'react';

const HomeCard = ({ dat }) => {
    console.log(dat)
    const { eventImageUrl, eventName, description } = dat
    return (
        <>

            <div className="card bg-base-100  shadow-sm">
                <figure className="px-10 pt-10">
                    <img
                        src={eventImageUrl}
                        alt="Shoes"
                        className="rounded-xl" />
                </figure>
                <div className="card-body items-center text-center">
                    <h2 className="card-title">Event Name: {eventName}</h2>
                    <p>Description: {description}</p>
                    <div className="card-actions">
                        <button className="btn btn-primary">More About</button>
                    </div>
                </div>
            </div>

        </>
    );
};

export default HomeCard;