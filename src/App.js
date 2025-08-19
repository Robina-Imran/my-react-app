import logo from './logo.svg';
import './App.css';
import SimplePg from './components/SimplePg';
import SimpleEff from './components/SimpleEff';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
//pages
import HomePage from './pages/HomePage'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'



function App() {
 return (
  
   <>
   <h1>React router DOM as sample</h1>
        <BrowserRouter>
    
    <Routes>
      <Route path='/' element ={<HomePage />}/>
       <Route path='/AboutPage' element ={<AboutPage />}/>
        <Route path='/ContactPage' element ={<ContactPage/>}/>

      </Routes>
      <SimplePg/>
      <SimpleEff/>
          </BrowserRouter>
      
      
    </>
   );
}

export default App;
