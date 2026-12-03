import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import About from './components/About.jsx';
import Navbar from './components/Navbar.jsx'

// Layout component wraps your entire app in the Router context
const RootLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};


const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: App,
      },
      {
        path: "/about",
        Component: About,
      }
    ]
  },
  ,
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
