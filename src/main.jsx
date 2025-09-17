import React,{ Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import {BrowserRouter as Router, Routes,Route} from 'react-router-dom'
import Home from './Components/Home'
import About from './Components/About'
import Contact from './Components/Contact'
import Error from './Components/Error'
import Navbar from './Components/Navbar'
import {Men, Products, Women,Kids} from './Components/Products'
import Movies from './Components/Movies'
import MoviesDetails from './Components/MoviesDetails'
import Students from './Components/Students'
import StudDetails from './Components/StudDetails'
import SearchParamDemo from './Components/SearchParamDemo'
// import Mit from './Components/Mit'
const Mit = React.lazy(() => import("./Components/Mit"));

createRoot(document.getElementById('root')).render(
  <StrictMode>

   {/* <App /> */}
   

  <Router>
   <Navbar />
    <Routes>
       <Route index element={<Home />} path='/'></Route>
       <Route  element={<Home />} path='/home'></Route>
       <Route element={<About />} path='/about'></Route>
       <Route element={<Contact />} path='/contact'></Route>
       <Route element={<Products /> } path='/products'>
        <Route index element={<Men />} ></Route>
        <Route  element={<Men />} path='/products/men'></Route>
        <Route element={<Women />} path='/products/women'></Route>
        <Route element={<Kids />} path='/products/kids'></Route>
       </Route>
       <Route element={<Movies />} path='/movies'></Route>
       <Route element={<MoviesDetails />} path='/movies/moviesdetails/:id'></Route>
       <Route element={<Students />} path='/students'></Route>
       <Route element={<StudDetails />}  path="/students/student_details/:id" ></Route>
       <Route element={<Error />} path='/*'></Route>
       <Route element={<SearchParamDemo />} path='/searchparam' ></Route>
       {/* <Route element={<Mit />} path='/mit' ></Route> */}

       <Route element={
        <React.Suspense fallback="Data is Loading....">
            <Mit />
        </React.Suspense>
       } path='/mit' ></Route>
       

    </Routes>
  </Router>

  </StrictMode>,
)
