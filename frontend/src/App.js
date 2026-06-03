import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './Signup';
import Login from './Login';

import Dashboard from './Dashboard';
import BookingPage from './BookingModule';
import PaymentPage from './PaymentPage';

import GPSModule from './GPSModule';
import TankerProviderDashboard from './TankerProviderDashboard';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/Login" element={<Login />} />
        
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/booking" element={<BookingPage />} /> {/* ✅ used */}
        <Route path="/payment" element={<PaymentPage />} />
       
        <Route path="/gpstracking" element={<GPSModule />} />
        <Route path="/provider-dashboard" element={<TankerProviderDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;