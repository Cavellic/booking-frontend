import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Booking from './components/Booking'
import AllBookings from './components/AllBookings';
import CreateEvent from './components/CreateEvent';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path='/' element={<Booking/> } />
          <Route path='/admin/bookings' element={<AllBookings/>} />
          <Route path='/create-event' element={<CreateEvent/>} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
