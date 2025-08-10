import { Link, useLoaderData } from 'react-router';
import Banner from '../Component/Banner';
import Customers from '../Component/Customers';
import Question from '../Component/Question';
import HomeCard from '../Component/HomeCard';
import Testimonials from '../Component/Testimonials';
import PopularSports from '../Component/PopularSports';
import Sponsors from '../Component/Sponsors';
// import Framer_Motion from '../Component/Framer_Motion';
import Marquee from "react-fast-marquee";
import { Helmet } from 'react-helmet';
import { useEffect, useState } from 'react';
import Promotions from '../Component/Promotions';
import animation from '../assets/Hand Loding.json';
import Lottie from 'lottie-react';
import Offers from '../Component/Offers';
import Frq from '../Component/Frq';

const Home = () => {
    const data = useLoaderData()
    // console.log(data)
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const timeout = setTimeout(() => {
            setLoading(false);
        }, 700);

        return () => clearTimeout(timeout);
    }, []);

    if (loading) {
  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <Lottie animationData={animation} style={{ width: 300, height: 300 }} />
    </div>
  );
}

    return (
        <>
            <Helmet>
                <title>AthleticHub-Home</title>

            </Helmet>
            <div className='space-y-6 '>
                <Banner ></Banner>

                <div className='bg-white p-5 rounded-2xl'>

                    <h1 className='font-bold text-3xl text-center text-gray-800 my-4'>Upcoming events</h1>

                    <Marquee>
                        <div className='mr-4'>

                            <img className='rounded-2xl h-65' src="https://thumbs.dreamstime.com/b/male-athlete-swimmer-doing-training-exercise-swimming-sports-race-event-practising-breast-stroke-diving-355495418.jpg" alt="" />
                            <h1 className='text-2xl font-bold text-black text-center'>Swimming</h1></div>
                        <div className='mr-4'>

                            <img className='rounded-2xl h-65' src="https://media.istockphoto.com/id/503643376/photo/abstract-sprinter-high-speed-start-to-race-motion-trail.jpg?s=612x612&w=0&k=20&c=_2yhfGIL3e86gdZautCtoCqZdqGrauDLdjA-uZgAOUc=" alt="" />
                            <h1 className='text-2xl font-bold text-black text-center'>Sprinting</h1>
                        </div>
                        <div className='mr-4'>
                            {/* <h1>Swimming Event</h1> */}
                            <img className='rounded-2xl h-65' src="https://media.istockphoto.com/id/534200212/vector/illustration-of-female-athlete-competing-in-high-jump-event.jpg?s=612x612&w=0&k=20&c=4xfJNYAHYGjKMyhDpzHgBJsuRPpEZY69xPJew5w5FSQ=" alt="" />
                            <h1 className='text-2xl font-bold text-black text-center'>High Jump</h1></div>

                        <div className='mr-4'>
                            {/* className='rounded-2xl h-85' */}
                            <img className='rounded-2xl h-65' src="https://media.istockphoto.com/id/1356540658/photo/long-jump-championship-professional-female-athlete-jumping-on-long-distance-determination.jpg?s=612x612&w=0&k=20&c=u2TqXR-OOizTXY7TuJQozW96vFq4rUx_Ao54itvgT5w=" alt="" />
                            <h1 className='text-2xl font-bold text-black text-center'>Long Jump</h1>
                        </div>

                        <div className='mr-4'>
                            {/* className='rounded-2xl h-85' */}
                            <img className='rounded-2xl h-65' src="https://thumbs.dreamstime.com/b/hurdler-flawlessly-leaping-over-virtual-hurdles-vr-meter-hurdle-race-vector-illustration-hurdler-flawlessly-leaping-322129537.jpg" alt="" />
                            <h1 className='text-2xl font-bold text-black text-center'>Hurdle Race</h1>
                        </div>
                    </Marquee>
                </div>

                <div className='bg-gray-100 p-7 rounded-2xl'>

                    <h1 className='font-bold text-5xl text-black mb-5'>Latest Events</h1>

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-5 lg:grid-cols-4'>
                        {
                            data.slice(0, 8).map(dat => <HomeCard key={dat._id} dat={dat}></HomeCard>)
                        }
                    </div>

                    {/* Full Width Button */}
                    <div className="mt-6">
                        <Link to="/allevent"> {/* Add your actual route */}
                            <button className='w-full relative inline-flex items-center justify-center p-4 px-5 py-3 overflow-hidden font-medium text-indigo-600 rounded-lg shadow-2xl group'>
                                {/* <span className="absolute top-0 left-0 w-100 h-40 -mt-10 -ml-3 transition-all duration-700 bg-fuchsia-600 rounded-full blur-md ease"></span> */}
                                <span className="absolute inset-0 w-full h-full transition duration-700 group-hover:rotate-180 ease">
                                    <span className="absolute bottom-0 left-0 w-200 h-24 -ml-10 bg-purple-500 rounded-full blur-md"></span>
                                    <span className="absolute bottom-0 right-0 w-200 h-24 -mr-10 bg-pink-500 rounded-full blur-md"></span>
                                </span>
                                <span className="relative text-white">All Event</span>
                            </button>
                        </Link>
                    </div>
                </div>


                {/* <Customers></Customers> */}

                <div className='px-7'>
                    <Testimonials ></Testimonials>
                </div>

                <Promotions/>

                {/* <Offers></Offers> */}

                <PopularSports></PopularSports>

                <Sponsors></Sponsors>
                <Frq></Frq>

                {/* <Question></Question> */}

            </div>
        </>
    );
};

export default Home;





    // apiKey: "AIzaSyDx0rRJP2GFvSMgymLaOeoE3I64_z-P3mE",
    // authDomain: "assingment-11-491c4.firebaseapp.com",
    // projectId: "assingment-11-491c4",
    // storageBucket: "assingment-11-491c4.firebasestorage.app",
    // messagingSenderId: "732045494107",
    // appId: "1:732045494107:web:26ff063b17de357ecdbc7e"