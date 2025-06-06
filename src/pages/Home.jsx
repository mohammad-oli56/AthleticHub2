import { Link, useLoaderData } from 'react-router';
import Banner from '../Component/Banner';
import Customers from '../Component/Customers';
import Question from '../Component/Question';
import HomeCard from '../Component/HomeCard';

const Home = () => {
    const data = useLoaderData()
    // console.log(data)
    return (
        <div>
            <Banner ></Banner>

            <div className='bg-blue-700 p-7'>
                <div className='grid grid-cols-1 gap-2.5 lg:grid-cols-3'>
                    {
                        data.slice(0, 6).map(dat => <HomeCard key={dat._id} dat={dat}></HomeCard>)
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


            <Customers></Customers>

            <Question></Question>

        </div>
    );
};

export default Home;