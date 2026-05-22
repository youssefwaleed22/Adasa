import { createBrowserRouter, RouterProvider } from "react-router"
import NotFound from "./pages/NotFound/NotFound"
import Blog from "./pages/Blog/Blog"
import About from "./pages/About/About"
import Contact from "./pages/Contact/Contact"
import Home from "./pages/Home/Home"
import Layout from "./pages/Layout"
import BlogDetails from "./pages/blogDetails/BlogDetails"


function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, "")

  const router = createBrowserRouter([
    {
      path: "/", element: <Layout />, children: [
        { index: true, element: <Home /> },
        { path: "home", element: <Home /> },
        { path: "about", element: <About /> },
        { path: "contact", element: <Contact /> },
        { path: "blog", element: <Blog /> },
        { path: "blog/:id", element: <BlogDetails /> },
        { path: "*", element: <NotFound /> }
      ]
    },
  ], { basename })


  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
