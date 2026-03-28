import Mainsec from "./component/Mainsec"
import Layout from "./layout/Layout"
import { createBrowserRouter , RouterProvider } from "react-router-dom"
import About from "./pages/Apout";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function App() {
 const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Mainsec />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "projects",
        element: <Projects />,
      },
      
    ],
  },
]);


  return (<RouterProvider router={router} />)
}

export default App
