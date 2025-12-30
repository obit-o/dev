import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import TextForm from "./component/TextForm";

import About from "./component/About";
import Alert from "./component/alert";
import { useState } from "react";
import React from "react";
function App() {
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ msg: message, type });
    setTimeout(() => setAlert(null), 6000);
  };

  return (
    <>
      <Router>
        <Navbar brand="MyBrand" />

        <Alert alert={alert} />

        <div className="container my-3">
          <Routes>
            <Route path="/about" element={<About />} />
            <Route
              path="/"
              element={
                <TextForm
                  showAlert={showAlert}
                  heading="Enter the text to analyze below"
                />
              }
            />
          </Routes>
        </div>

        {/* ❌ Remove duplicate About unless you intentionally want it */}
        {/* <div className="container my-3">
          <About showAlert={showAlert} />
        </div> */}
      </Router>
    </>
  );
}

export default App;
