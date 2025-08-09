import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const Update = () => {
    const updata = useLoaderData()
    const { creatorEmail, creatorName, description, eventDate, eventImageUrl, eventName, eventType, location, _id } = updata
    const navigate = useNavigate()
    const handelupdate = e => {
        e.preventDefault();
        const from = e.target
        const formData = new FormData(from)
        //   const formData = new FormData(form);
        const updateform = Object.fromEntries(formData.entries());

        fetch(`https://assingment-11.vercel.app/update/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updateform)
        }).then(res => res.json())
            .then(data => {
                console.log(data)
                if (data.modifiedCount === 1) {
                    toast.success('Update success', {
                        position: "top-right",
                        autoClose: 5000,
                        hideProgressBar: false,
                        closeOnClick: false,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: "light",
                        // transition: Bounce,
                    });
                } else {
                    toast.info('Nothing Update', {
                        position: "top-right",
                        autoClose: 5000,
                        hideProgressBar: false,
                        closeOnClick: false,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: "colored",
                        // transition: Bounce,
                    });
                }
                navigate('/dashbord/myevent')
            })
    }
    return (
        <div className="max-w-7xl mx-auto p-6 bg-white shadow-md rounded-md border border-black">
            <h2 className="text-2xl font-semibold text-center text-blue-600 mb-6">Update</h2>

            <form onSubmit={handelupdate} className="space-y-5 text-black">

                {/* Event Name */}
                <div>
                    <label className="block text-sm font-medium mb-1 text-black">Event Name</label>
                    <input
                        defaultValue={eventName}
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
                        defaultValue={eventType}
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
                        defaultValue={eventDate}
                        type="date"
                        name="eventDate"
                        className="w-full border border-black rounded-md p-2 text-black"
                    />
                </div>

                {/* // location */}
                <div>
                    <label className="block text-sm font-medium mb-1 text-black">Location</label>
                    <input
                        defaultValue={location}
                        required
                        type="text"
                        name="location"
                        className="w-full border border-black rounded-md p-2 placeholder-black text-black"
                        placeholder="Enter event Location"
                    />
                </div>



                <div className="flex justify-between gap-1">
                    {/* Creator Email */}
                    <div className="w-full">
                        <label className="block text-sm font-medium mb-1 text-black">Creator Email</label>
                        <input
                            defaultValue={creatorEmail}
                            type="email"
                            name="creatorEmail"
                            className="w-full border border-black rounded-md p-2 text-black bg-gray-100 cursor-not-allowed"
                            placeholder="Enter your email"
                            disabled
                        />
                    </div>


                    {/* Creator Name */}
                    <div className="w-full">
                        <label className="block text-sm font-medium mb-1 text-black">Creator Name</label>
                        <input
                            defaultValue={creatorName}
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
                        defaultValue={eventImageUrl}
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
                        defaultValue={description}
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
                    Update
                </button>
            </form>
        </div>
    );
};

export default Update;