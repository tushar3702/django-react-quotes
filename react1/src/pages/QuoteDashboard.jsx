import Navbar from '../components/Navbar'
import QuoteForm from '../components/QuoteForm'
import ViewQuote from '../components/ViewQuote'
import UpdateQuote from '../components/UpdateQuote'
import ViewQuotes from '../components/ViewQuotes'
import Home from '../components/Home'
import {Outlet, RouterProvider, createBrowserRouter} from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import Signup from '../components/Signup'
import Login from '../components/Login'
import { useState, useEffect } from 'react'
import axios from 'axios'

function QuoteDashboard() {
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/users/api/session/", { withCredentials: true })
        .then(res => setIsLoggedIn(res.data.logged_in))
        .catch(() => setIsLoggedIn(false));
    }, []);
    


    const Dashboard = () => {
        return <>
            <Navbar />
            <Outlet />
        </>
    }
    
    
    const router = createBrowserRouter([
        {
            path: '',
            element: <Dashboard />,
            children: [
                {
                    index: true,
                    element: <ViewQuotes />
                },
                {
                    path: 'viewqoute/:id',
                    element: <ViewQuote />
                },
                {
                    path: 'qouteupdate/:id',
                    element: <ProtectedRoute isLoggedIn={isLoggedIn}><UpdateQuote /></ProtectedRoute>
                },
                {
                    path: 'qouteform',
                    element: <ProtectedRoute isLoggedIn={isLoggedIn}><QuoteForm /></ProtectedRoute>
                },
                {
                    path: 'random',
                    element: <ProtectedRoute isLoggedIn={isLoggedIn}><Home /></ProtectedRoute>
                },
                {
                    path: 'signup',
                    element: <Signup />
                },
                {
                    path: 'login',
                    element: <Login />
                },
            ]
        }
    ])
    return <>
        <RouterProvider router={router}/>
    </>;
}

export default QuoteDashboard;