
import './App.css';
import Navbar from './components/Navbar';
// import About from './components/About';
import Textform from './components/Textform';
import React, { useState } from 'react';
import Alerts from './components/Alerts';
// import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';



function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);
  const showAlert = (massage, type) => {
    setAlert({

      msg: massage,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 1500);

  }
  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      showAlert("Dark mode is Enabled", "success")
      document.title = "TextUtils-Dark Mode";
    }
    else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      document.body.style.color = 'black';
      showAlert("Light mode is Enabled", "success")
      document.title = "TextUtils-Light Mode";
    }
  }
  return (
    <>
     {/* <Router> */}
        <Navbar title=" Texutils" aboutText=" About Textutils" mode={mode} toggleMode={toggleMode} />

        <Alerts alert={alert} />
        <div className='container my-3'>
          {/* <Routes>

            <Route exact path="/" element={<Textform showAlert={showAlert} heading="Enter the Text to analyze Below" mode={mode} />} />
            <Route exact path="/about" element={<About />} />
           
          </Routes>
           */}
<Textform showAlert={showAlert} heading="Enter the Text to analyze Below" mode={mode} />
        </div>
      // {/* </Router> */}
    </>
  );
}

export default App;
