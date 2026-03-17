import {createBrowserRouter} from 'react-router'
import Login from './feature/auth/pages/Login.jsx'    
import Rigster from './feature/auth/pages/Rigster.jsx'



  export const  router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {path: "/",
    element: <Login />
    },
    {
        path:"/rigister",
        element: <Rigster />
    }
])