// ============================================
// WinterCare - main.jsx
// App start point - renders App into index.html
// ============================================

import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles.css";
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);

// wc-reveal scroll animations
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('inview')}),{threshold:.12});
setInterval(()=>document.querySelectorAll('.card,.shelter-card,.team-card,.tool-card,section').forEach(el=>{if(!el.dataset.wc){el.dataset.wc=1;el.classList.add('reveal');io.observe(el)}}),600);
