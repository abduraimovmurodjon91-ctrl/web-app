import { createBrowserRouter, RouterProvider } from "react-router-dom"
import SignUp from "./pages/signUp"
import Dashboard from "./pages/dashboard"
import Login from "./pages/login"
import MainLayout from "./layout/mainLayout"
import WeatherPages from "./pages/weather/weatherPages"
import Ai from "./pages/ai"
import Focus from "./pages/focus/focus"
import Music from "./pages/music/music"
import TodoPages from "./pages/todo/todoPages"
import NotePages from "./pages/note/notePages"
import ProtectedRoute from "./components/protectedRoute"

const routes = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <SignUp />
      </ProtectedRoute>
    )
  },
  {
    path: "/login",
    element: (
    <ProtectedRoute>
      <Login />
    </ProtectedRoute>)
  },
  {
    path: "/dashboard",
    element:
      <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />
      },
      {
        path: "/dashboard/weather",
        element: <WeatherPages />
      }, {
        path: "/dashboard/ai",
        element: <Ai />
      }, {
        path: "/dashboard/focus",
        element: <Focus />
      },
      {
        path: "/dashboard/music",
        element: <Music />
      },
      {
        path: "/dashboard/todo",
        element: <TodoPages />
      },
      {
        path: "/dashboard/notes",
        element: <NotePages />
      }
    ]
  }
])
const App = () => {
  return (
    <>
      <RouterProvider router={routes} />

    </>
  )
}

export default App