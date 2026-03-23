import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Footer from './components/Footer';
import Alert from './components/Alert';
import {
  HashRouter as Router,
  Routes,
  Route
} from "react-router-dom";   

function App() {
  const [mode, setMode] = React.useState('light');
  const [alert, setAlert] = React.useState(null);

  const showAlert = (message, type='success') => {
    setAlert({msg: message, type: type});
    setTimeout(() => setAlert(null), 2200);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#1a1a2e';
      document.body.style.color = '#f8f9fa';
      showAlert('Dark mode has been enabled', 'success');
    } else {
      setMode('light');
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#212529';
      showAlert('Light mode has been enabled', 'success');
    }
  };

  return (
    <Router>
      <Navbar title="Text Analyzer" mode={mode} toggleMode={toggleMode} />
      
      <div className="container my-3">
        <Routes>
          <Route path="/" element={<TextForm heading="Enter text here to analyze" mode={mode} showAlert={showAlert} />} />
        </Routes>
      </div>
      <Alert alert={alert} />
      
      <Footer mode={mode} />
      
    </Router>
  );
}

export default App;