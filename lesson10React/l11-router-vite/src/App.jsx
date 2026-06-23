//npm create vite@latest l11-router-vite -- --template react (ESLint - Yes, Install - No)
// cd l11-router-vite
// npm install
// npm run dev

//npm i react-router-dom

 import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import './App.css';
import { MainLayout } from './layouts/MainLayout/MainLayout';
import { Home } from "./pages/Home/Home"
import { About } from "./pages/About/About"
import { Students } from "./pages/Students/Students"
import { Login } from "./pages/Login/Login"
import { NotFound } from './pages/NotFound/NotFound';
import { StudentDetail } from './pages/StudentDetail/StudentDetail';

const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout/>}>
        <Route index element={<Home/>} />
        <Route path="about" element={<About />  }>
          <Route path="contacts" element={<h3>Contacts</h3>} />
          <Route path="team" element={<h3>Team</h3>} />
          <Route path="map" element={<h3>Map</h3>} />
        </Route>
 
        <Route path="students" element={<Students/>} />
         <Route path="students/:id" element={<StudentDetail/>} />
        <Route path="login" element={<Login/>} />
        <Route path="*" element={<NotFound />} />

      </Route>
    )
)

function App() {
  return <RouterProvider router={router}/>

}

export default App;