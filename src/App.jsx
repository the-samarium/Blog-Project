import Compile from "./components/Compile";
import Login from "./components/Login";
import Navbar from "./components/navbar";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Signup from "./components/Signup";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar/>
        <Routes>
          <Route path="/" element={<Compile />} />
          
          <Route path="/login" element={<Login/>} />
          <Route path="/signup" element={<Signup/>} />
          {/* Add more routes as needed */}
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
