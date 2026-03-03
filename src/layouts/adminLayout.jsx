import React from 'react'
import { Sidebar } from '../components/sidebar/Sidebar'
import { Outlet } from "react-router-dom";

function AdminLayout() {
    return (
        <div>
            <Sidebar />
            <Outlet />
        </div>
    )
}

export default AdminLayout