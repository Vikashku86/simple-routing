import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import App from './Simple Routing/App'
import routes from './Simple Routing/Routing'
import { RouterProvider } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
 <RouterProvider router={routes}/>,
)
