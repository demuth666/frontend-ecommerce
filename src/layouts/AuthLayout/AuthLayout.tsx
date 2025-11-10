import Navbar from '../../components/Navbar/Navbar';
import {Outlet, useNavigate} from 'react-router-dom';
import {useAuthStore} from "../../store/auth.ts";
import {useEffect} from "react";

function AuthLayout() {
    const isLoggenIn = useAuthStore(state => state.isLoggedIn)
    const navigate = useNavigate();

    useEffect(() => {
        if (isLoggenIn){
            navigate("/");
        }
    }, [])
    return (
        <>
            <Navbar />

            <Outlet />
        </>
    );
}

export default AuthLayout;
