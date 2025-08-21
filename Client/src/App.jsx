import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import Signup from "./Components/Signup";
import AccoCret from "./Components/AccoCret";
import AccSett from "./Components/AccSett";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/signup" element={<Signup />}/>
        <Route path="/login" element={<AccoCret />}/>
        <Route path="/Creator" element={<AccSett/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
