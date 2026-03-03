import React from 'react'
import { useAuth } from '../context/AuthContext'

export const Dashboard = () => {
    const user = useAuth();
    return (
        <div>
            <h1>Dashboard</h1>
            <h3>{user.user.name} has permission of CREATE STAFF</h3>
        </div>
    )
}
