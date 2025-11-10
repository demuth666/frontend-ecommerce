import {Outlet, useNavigate} from 'react-router-dom';
import AdminNavbar from '../../components/AdminNavbar/AdminNavbar';
import {useAuthStore} from "../../store/auth.ts";
import {useEffect} from "react";

function AdminLayout() {
    const isLoggenIn = useAuthStore(state => state.isLoggedIn)
    const userRole = useAuthStore(state => state.role)
    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoggenIn || userRole !== "admin"){
            navigate("/");
        }
    }, [])
    return (
        <div className="admin-layout">
            <AdminNavbar />
            <Outlet />
        </div>
    );
}

export default AdminLayout;
