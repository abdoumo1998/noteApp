import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import AuthLayout from './pages/authPages/AuthLayout';
import Login from './pages/authPages/login/Login';
import Register from './pages/authPages/register/Register';
import MainLayout from './pages/mainPags/MainLayout';
import Home from './pages/mainPags/Home/Home';
import { Bounce, ToastContainer } from 'react-toastify';
import ProtectRoute from './components/Protectroute';

function App() {

  const router = createBrowserRouter([
    {path:"", element:<AuthLayout/>, children:[
      {path:"login", element:<Login/>},
      {path:"register" , element: <Register/>}
    ]},
    {path:"", element:<MainLayout/> , children:[
      {index:true, element:<ProtectRoute> <Home/> </ProtectRoute> },

    ]}
  ])

  return (
    <>
    


    <RouterProvider router={router}/>
    <ToastContainer
   position="top-right"
  autoClose={5000}
  hideProgressBar={false}
  newestOnTop={false}
  closeOnClick={false}
  rtl={false}
  pauseOnFocusLoss
  draggable
  pauseOnHover
  theme="light"
  transition={Bounce}
/>


   
    </>
  )
}

export default App
