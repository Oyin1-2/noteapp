
import { createBrowserRouter, RouterProvider } from 'react-router'
import { NoteProvider } from './contexts/NoteProvider'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import CreateNote from './Pages/CreateNote'
import Home from './Pages/Home'
import Note from './Pages/Note'
import LoginPage from './Pages/LoginPage'

const queryClient = new QueryClient();

function App() {    
  const router = createBrowserRouter([
    {
      path: "/",
      children: [
        {
        index: true,
        path: "/",
        element: <Home />,
      },
      ],
    },
    {
      path: "/notes",
      element: <Note />,
    },
    {
      path: "/create",
      element: <CreateNote />,
    },
    {
      path: "/login",
      element: <LoginPage />,
    }
  ])
  return (
 <QueryClientProvider client={queryClient}>
    <NoteProvider>
    <RouterProvider router={router} />
  </NoteProvider>
    </QueryClientProvider>
  )
}

export default App

