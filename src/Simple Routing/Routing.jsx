import { createBrowserRouter } from "react-router-dom";
import About from "./About";
import Service from "./Service";
import Home from "./Home";
import Contact from "./Contact";
import App from "./App";


const routes = createBrowserRouter([
    {
        path:"/",
        element: <App></App>,
        children :[
            {
                path:'/',
             element:<Home/>
            },
            {
                path:'service',
                element :<Service/>
            },
            {
                path:'about',
                element:<About/>
            },
            {
                path:'contact',
                element:<Contact/>
            }
        ]

    },
  

])

export default routes