import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EmployeeList from "./components/EmployeeList";
import CreateEmployee from "./components/CreateEmployee";
import EditEmployee from "./components/EditEmployee";
import Header from "./components/Header";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<EmployeeList />} />
        <Route path="employee/create" element={<CreateEmployee />} />
        <Route path="/employee/edit/:id" element={<EditEmployee />} />
      </Routes>
    </Router>
  );
}

export default App;
