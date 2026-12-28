// import react from 'react'

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./component/Navbar";          // path apne folder ke mutabiq check karein
import Mainbody from "./page/Mainbody";
import MyBooks from "./component/MyBooks";
import BorrowingHistory from "./component/BorrowingHistory";
import AboutUs from "./component/AboutUs";
import ContactUs from "./component/ContactUs";

const App = () => {
  return (
    <Router>
      {/* Navbar ko Routes ke bahar rakhein taake har page par nazar aaye */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Mainbody />} />
        <Route path="/my-books" element={<MyBooks />} />
        <Route path="/history" element={<BorrowingHistory />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
    </Router>
  );
};

export default App;