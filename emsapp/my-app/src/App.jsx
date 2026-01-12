import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import AddEmployee from "./Components/AddEmployee";
import EmployeeList from "./Components/EmployeeList";
import UpdateEmployee from "./Components/UpdateEmployee";
import About from "./pages/About";
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />

        <div className="container my-4">
          <Routes>
            <Route path="/" element={<EmployeeList />} />
            <Route path="/addEmployee" element={<AddEmployee />} />
            <Route path="/editEmployee/:id" element={<UpdateEmployee />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={ <h3 className="text-center text-danger mt-5"> 404 - Page Not Found </h3> } />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  );
};

export default App;
