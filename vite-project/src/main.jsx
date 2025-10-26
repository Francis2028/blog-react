
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import About from "./Component/About.jsx";
import Blog from "./Component/Blog.jsx";
import Home from "./Component/Home.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* path="/" - http://localhost:5173 */}
        <Route path="/" element={<App />} />
         {/* path="/about" - http://localhost:5173/about */}
        <Route path="/about" element={<About />} />
        {/* path="/contact" - http://localhost:5173/contact */}
        <Route path="/blog" element={<Blog />} />
         {/* path="/pricing" - http://localhost:5173/pricing */}
         <Route path='/home' element={<Home />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
