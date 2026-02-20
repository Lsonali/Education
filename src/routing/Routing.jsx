import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from '../components/layout/Root'
import Home from '../components/pages/Home'
import About from '../components/pages/About'
import Contact from '../components/pages/Contact'
import Reference from '../components/pages/Reference'
import Login from '../components/login/Login'
import Dashboard from '../components/dashboard/Dashboard'
import Profile from "../components/concepts/Profile"
import Add_Student from '../components/concepts/Add_Student'
import All_students from '../components/concepts/All_Students'
import Setting from '../components/concepts/Settings'
import Welcomepage from '../components/pages/Welcomepage'
import Registationpage from '../components/registationpage/Registationpage'
import ProtectedRouting from '../privateRouting/ProtectedRouting'
import Update_page from '../components/concepts/Update_page'

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        children: [
            {
                path: "/",
                element: <Welcomepage/>
            },
            {
                path: "/home",
                element: <Home/>
            },
            {
                path: "/about",
                element: <About />
            },
            {
                path: "/contact",
                element: <Contact />
            },
            {
                path: "/reference",
                element: <Reference />
            },
            {
                path: "/login",
                element: <Login/>
            },
            {
                path:"/registationpage",
                element:<Registationpage/>
            },
            {
                path: "/dashboard",
                element: <ProtectedRouting>
                    <Dashboard/>
                </ProtectedRouting>,
                children: [
                    {
                        path: "/dashboard/profile/:current_id",
                        element: <Profile />
                    },
                    {
                        path: "/dashboard/all_students",
                        element: <All_students />
                    },
                    {
                        path: "/dashboard/Add_Student",
                        element: <Add_Student />
                    },
                    {
                        path: "/dashboard/settings",
                        element: <Setting />
                    },
                ]
            },
            {
                path: "/update_profile/:user",
                element: <ProtectedRouting>
                     <Update_page/>
                </ProtectedRouting>
            }
        ]
    },
])
const Routing = () => {
 return(
    <RouterProvider router={router} />
    )
}

export default Routing