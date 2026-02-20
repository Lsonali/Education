import React from 'react'
import "./index.css"
import { RouterProvider } from 'react-router-dom'
import {router} from './routing/Routing'
import GobalContex from './gobalcontext/GobalContex'

const App = () => {
    return (
      <GobalContex>
          <RouterProvider router={router} />
      </GobalContex>
    )
}

export default App