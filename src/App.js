import { BrowserRouter, Routes, Route } from "react-router-dom";

import Branch from "./Branch";
import Course from "./Course";
import College from "./College";
import Register from "./Register";
import Display from "./Display";
import Search from "./Search";


function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Branch />} />
        <Route path="/course" element={<Course />} />
        <Route path="/college" element={<College />} />
        <Route path="/register" element={<Register />} />
        <Route path="/display" element={<Display />} />
        <Route path="/search"  element={<Search />}/>
      </Routes>

    </BrowserRouter>
  );

}

export default App;