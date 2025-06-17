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
        element: <Private> <Allevent></Allevent></Private>,
        loader: () => fetch('https://assingment-11.vercel.app/alleven')
      },
      {
        path: '/myevent',
        element:<Private><Myevent></Myevent></Private> 
      },
      {
        path: '/bookings',
        element:<Private> <Bookings></Bookings></Private>
      },
      {
        path: '/details/:id',
        loader: ({ params }) => fetch(`https://assingment-11.vercel.app/details/${params.id}`),
        element:  <Private><Moredetails></Moredetails></Private>
      }
    ]
  },
]);

export default router;
