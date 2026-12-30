 
import './assets/css/style.css' 
import { Routes, Route} from 'react-router-dom'
import RootLayout from './layout/RootLayout'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Contact from './pages/Contact'
import Error from './pages/Error'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
 



function App() {

 

  return (


    
      <Routes>
        <Route path='/' element={<RootLayout/>}>
        <Route index element={<Home />} />
        <Route path='about' element={<About/>} />
        <Route path='skills' element={<Skills />} /> 
        <Route path='contact' element={<Contact />} />  
         <Route path='projects' element={<Projects />} /> 
         <Route path='experience' element={<Experience />} /> 
        <Route path='*' element={<Error/>} /> 


        </Route>
      </Routes>
 
      
    
  )
}

export default App
