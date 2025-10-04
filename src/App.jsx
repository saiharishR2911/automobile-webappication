import Home from "./Pages/Home/Home";
import CarAvailable from "./Pages/Car/CarAvailable";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App()
{
  return(
   <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<CarAvailable />} />
      </Routes>
    </Router>
  );
}
export default App;