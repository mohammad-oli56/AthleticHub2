import { createBrowserRouter } from "react-router";
import Rootlayout from "../Rootlayout/Rootlayout";
import Home from "../pages/Home";
import Login from "../Reg/Login";
import Signpu from "../Reg/Signpu";
import CreateEvent from "../Component/CreatEven";
import Update from "../Component/Update";
import ManagEevent from "../Component/ManagEevent";
import Allevent from "../Component/Allevent";
import Myevent from "../Component/Myevent";
import Bookings from "../Component/Bookings";
import Moredetails from "../Component/Moredetails";
import Private from "../Private/Private";
import Error from "../pages/Error";
import AboutUs from "../Component/AboutUs";
import Contact from "../Component/Contact";
import Support from "../Component/Support";
import DashboardLayout from "../Rootlayout/DashboardLayout";
import SideHome from "../Side/SideHome";
import Blog from "../Component/Blog";
import Privacy from "../Component/Privacy";
import Terms_fo_Service from "../Component/Terms_fo_Service";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Rootlayout />,
    errorElement:<Error></Error>,
    children: [
      {
        path: '/',
        index: true,
        Component: Home,
        loader: () => fetch('https://assingment-11.vercel.app/alleven')
      },
      {
        path: '/login',
        Component: Login
      },
      {
        path: '/signup',
        Component: Signpu
      },
      {
        path: '/createven',
        element: <Private><CreateEvent></CreateEvent></Private>
      },
      {
        path: '/update/:id',
         loader: ({ params }) => fetch(`https://assingment-11.vercel.app/update/${params.id}`),
        element: <Update></Update>
      },
      {
        path: '/manageevent',
        element: <ManagEevent></ManagEevent>
      },
      {
        path: '/allevent',
        element: <Allevent></Allevent>,
        loader: () => fetch('https://assingment-11.vercel.app/alleven')
      },
      {
        path:'/privacy',
       element: <Privacy></Privacy>

      },
      {
        path:'/terms',
        element:<Terms_fo_Service></Terms_fo_Service>
      },
      
     
      {
        path: '/details/:id',
        loader: ({ params }) => fetch(`https://assingment-11.vercel.app/details/${params.id}`),
        element:  <Private><Moredetails></Moredetails></Private>
      },
      {
        path:"/about",
        element:<AboutUs></AboutUs>
      },
      {
        path: "/contact",
        element:<Contact></Contact>
      },
      {
        path:"/blog",
        element:<Blog></Blog>
        // element:<Support></Support>
      }
    ],
    
  },
  {
    path:'/dashbord',
    element:<Private><DashboardLayout></DashboardLayout></Private>,
    errorElement:<Error></Error>,
    children:[
      {
        path:'/dashbord',
        index:true,
        element:<SideHome></SideHome>,
         loader: () => fetch('https://assingment-11.vercel.app/alleven')
      },
      {
        path:'/dashbord/createven',
         element: <Private><CreateEvent></CreateEvent></Private>
      },
      {
        path: '/dashbord/myevent',
        element:<Myevent></Myevent> 
      },
       {
        path: '/dashbord/bookings',
        element: <Bookings></Bookings>
      },
      {
        path:'/dashbord/uppor',
        element:<Support></Support>
      },
      {
        path:'/dashbord/profile',
         element:<SideHome></SideHome>,
         loader: () => fetch('https://assingment-11.vercel.app/alleven')
      }
    ]
  }
]);

export default router;
