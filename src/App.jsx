import { useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import {createBrowserRouter, RouterProvider} from 'react-router'
import './App.css'
import Welcomepage from './Pages/welcomepage';
import TasksPage from './Pages/Addtaskspage';
import TasksProvider from './Contexts/Taskscontext';
import Outlet_page from './Pages/outlet_page';
import Display_page from './Pages/Display_page';
import Today_page from './Pages/Today_page';
import Completed_page from './Pages/Completed_page'
function App() {
 
  const routes =createBrowserRouter([
    {
      path: '/',   
       element: <Welcomepage />
    },
    {
      path: '/Taskspage',
      element: <TasksPage />
    },
    {
      path: '/outlet',
      element: <Outlet_page />,
      children: [
        {
          index:true,
          element: <Display_page />
        },
        {
          path:'Todaypage',
          element:<Today_page/>
        },
        {
          path:'completed',
          element:<Completed_page/>
        }
      ]
   }
  ])

  return (
  <TasksProvider>
      <RouterProvider router={routes} />
  </TasksProvider>
  )
}

export default App
