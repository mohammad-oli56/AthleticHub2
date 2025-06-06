import React from 'react';

const Update = () => {
    return (
        <div className="max-w-7xl mx-auto p-6 bg-white shadow-md rounded-md border border-black">
            <h2 className="text-2xl font-semibold text-center text-blue-600 mb-6">Update</h2>

            <form  className="space-y-5 text-black">

                {/* Event Name */}
                <div>
                    <label className="block text-sm font-medium mb-1 text-black">Event Name</label>
                    <input
                        type="text"
                        name="eventName"
                        className="w-full border border-black rounded-md p-2 placeholder-black text-black"
                        placeholder="Enter event name"
                    />
                </div>

                {/* Event Type */}
                <div>
                    <label className="block text-sm font-medium mb-1 text-black">Event Type</label>
                    <select
                        name="eventType"
                        className="w-full border border-black rounded-md p-2 text-black"
                    >
                        <option value="">--Select Type--</option>
                        <option value="Swimming">Swimming</option>
                        <option value="Sprinting">Sprinting</option>
                        <option value="Long Jump">Long Jump</option>
                        <option value="High Jump">High Jump</option>
                        <option value="Hurdle Race">Hurdle Race</option>
                    </select>
                </div>

                {/* Event Date */}
                <div>
                    <label className="block text-sm font-medium mb-1 text-black">Event Date</label>
                    <input
                        type="date"
                        name="eventDate"
                        className="w-full border border-black rounded-md p-2 text-black"
                    />
                </div>

            

               <div className="flex justify-between gap-1">
                 {/* Creator Email */}
                <div className="w-full">
                    <label className="block text-sm font-medium mb-1 text-black">Creator Email</label>
                    <input
                        type="email"
                        name="creatorEmail"
                        className="w-full border border-black rounded-md p-2 text-black placeholder-black"
                        placeholder="Enter your email"
                    />
                </div>

                {/* Creator Name */}
                <div className="w-full">
                    <label className="block text-sm font-medium mb-1 text-black">Creator Name</label>
                    <input
                        type="text"
                        name="creatorName"
                        className="w-full border border-black rounded-md p-2 text-black placeholder-black"
                        placeholder="Enter your name"
                    />
                </div>
               </div>

                {/* Image URL */}
                <div>
                    <label className="block text-sm font-medium mb-1 text-black">Event Image URL</label>
                    <input
                        type="url"
                        name="eventImageUrl"
                        className="w-full border border-black rounded-md p-2 text-black placeholder-black"
                        placeholder="Enter image URL"
                    />
                </div>

                    {/* Description */}
                <div>
                    <label className="block text-sm font-medium mb-1 text-black">Description</label>
                    <textarea
                        name="description"
                        className="w-full border border-black rounded-md p-2 text-black placeholder-black"
                        rows="4"
                        placeholder="Enter event description"
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md transition duration-300"
                >
                    Create Event
                </button>
            </form>
        </div>
    );
};

export default Update;