import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
export default function AdminGuard(){
 const {isAuthenticated,user}=useSelector(s=>s.auth);const location=useLocation();
 if(!isAuthenticated||user?.role!=='admin')return <Navigate to="/admin/login" replace state={{from:location}}/>;
 return <Outlet/>;
}
