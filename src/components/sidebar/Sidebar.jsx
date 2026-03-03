import React from 'react'
import { Link } from 'react-router-dom'
import './sidebar.css'
import { Outlet } from "react-router-dom";
import { useAuth } from '../../context/AuthContext';
// import { hasPermission } from '../../utils/Permission';
export const Sidebar = () => {
    const user = useAuth();
    console.log(user.user);
    
    return (
        <div className='sidebar'>
            <Link to='/dashboard'>Dashboard</Link>
            <Link to='/staff'>Staff</Link>
            <Link to='/role'>Role</Link>
            <Link to='/task'>Task</Link> 
    
        </div>
    )
}
