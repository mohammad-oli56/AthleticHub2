import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../context/AuthContext';

const Private = ({ children }) => {
    const { userprofile } = useContext(AuthContext)
    const location = useLocation()
    console.log(location.pathname, userprofile)

    if (!userprofile?.email) {
        return <Navigate to="/login" state={{ from: location.pathname }} />
    }

    return (

        <div>
            {children}
        </div>

    );
};

export default Private;