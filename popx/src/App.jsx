import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './components/Home';
import Signup from './components/Signup'
import Login from './components/Login'
import Account from './components/Account'


// Configure routes using the modern Data Router API
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home/>, // Home serves as the index page
  },
  {
    path: "/signup",
    element: <Signup/>,
  },
  {
    path: "/login",
    element: <Login/>,
  },
  {
    path: "/account",
    element: <Account/>,
  },
]);

function App() {
  return (
    <div className="mobile-container">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;