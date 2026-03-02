import React from 'react'
import {Link} from "react-router-dom"
import "./sidebar.css"
export const Sidebar = () => {
  return (
    <>
      <div className="sidebar">
        <Link to="/" >Dashboard</Link>
        <Link to="/staff">Staff</Link>
      </div>
    </>
  )
}
