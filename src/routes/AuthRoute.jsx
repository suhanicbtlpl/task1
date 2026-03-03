import React from 'react'
import { Sidebar } from '../components/sidebar/Sidebar'
import { Route, Routes } from 'react-router-dom'
import { Dashboard } from '../pages/Dashboard'
import { Role } from '../pages/Role'
import { Task } from '../pages/Task'
// import { hasPermission } from '../utils/Permission'
// import { useAuth } from '../context/AuthContext'
import { ProtectedRoute } from './ProtectedRoute'
import { Staff } from '../pages/staff/Staff'
import { StaffForm } from '../pages/staff/StaffForm'
import AdminLayout from '../layouts/adminLayout'
import { NoPage } from '../pages/NoPage'
// export const AuthRoute = () => {
//     // const { user } = useAuth();
//     // const can = (permission) => hasPermission(user.user, permission);
//     return (
//         <div>
//             <Routes >
//                 <Route path='/' element={<Sidebar />}>

//                     <Route
//                         path="/dashboard"
//                         element={
//                             <ProtectedRoute permission="VIEW_DASHBOARD"> :
//                                 <Dashboard />
//                             </ProtectedRoute>
//                         }
//                     />
//                     <Route
//                         path="/staff"
//                         element={
//                             <ProtectedRoute permission="VIEW_STAFF">
//                                 <Staff />
//                             </ProtectedRoute>
//                         }
//                     >
//                         <Route
//                             path="createStaff"
//                             element={<StaffRoute />}
//                         />
//                     </Route>
//                     <Route path='/role' element={<Role />}></Route>
//                     <Route path='/task' element={<Task />}></Route>
//                     {/* <Route path='/staff' element={<Staff />}> */}

//                     {/* </Route> */}
//                 </Route>
//             </Routes>
//         </div >
//     )
// }

export const AuthRoute = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>

        <Route
          path="dashboard"
          element={
            <ProtectedRoute permission="VIEW_DASHBOARD">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/noPage"
          element={<NoPage />
          }
        />

        {/* Just include StaffRoute */}
        <Route
          path="staff"
          element={
            <ProtectedRoute permission="VIEW_STAFF">
              <Staff />
            </ProtectedRoute>
          }
        />

        <Route
          path="staff/create"
          element={
            <ProtectedRoute permission="CREATE_STAFF">
              <StaffForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="staff/update/:id"
          element={
            <ProtectedRoute permission="UPDATE_STAFF">
              <StaffForm />
            </ProtectedRoute>
          }
        />
        <Route path="/role" element={<Role />} />
        <Route path="/task" element={<Task />} />
      </Route>
    </Routes>
  )
}
