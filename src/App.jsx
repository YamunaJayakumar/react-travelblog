import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home  from './pages/Home'
import Userform  from './pages/Userform'
import Pnf  from './pages/Pnf'
import Header from './components/Header'
import Footer  from './components/Footer'
import BlogView from './pages/BlogView'
import BlogHistory from './pages/BlogHistory'

function App() {
  return (
    <>
     <Header/>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/userform" element={<Userform/>}/>
      <Route path='/edit/:id' element={<Userform/>} />
      <Route path='/userform/:id/view' element={<BlogView/>} />
      <Route path='/history'element={<BlogHistory/>}/>
      <Route path="/*" element={<Pnf/>}/>

      </Routes> 
      <Footer/> 
    </>
  )
}

export default App
