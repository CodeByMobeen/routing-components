import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/home/Home';
import About from './components/about/About';
import Gallery from './components/gallery/Gallery';
import Error from './components/error/Error';
import Image from './components/image/image';

function App() {
  return (
    <>
      <Router>
        <div>
            welcome to React Router Dom
            <Link to="/"> Home </Link> |
            <Link to="/about"> About </Link> |
            <Link to="/gallery"> Gallery </Link> |
            <Link to="/image"> Image </Link> |
        
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/gallery' element={<Gallery />} />
           <Route path='*' element={<Error />} />
             <Route path='/image' element={<Image />} />


        </Routes>
        </div>
      </Router>
    </>
  );
}


export default App;
