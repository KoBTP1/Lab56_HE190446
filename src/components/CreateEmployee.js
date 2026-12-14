
import { Container, Form, Button } from "react-bootstrap";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateEmployee() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);

  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    empSalary: "",
    empGender: "Male",
    empBirthdate: "",
    depId: "",
    supervisorId: ""
  });

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const res = await axios.get("http://localhost:9999");
        setDepartments(res.data.departments || []);
      } catch (error) {
        console.error("Error fetching departments:", error);
      }
    };

    fetchDepartments();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEmployee({
      ...employee,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.get("http://localhost:9999");
      const employees = res.data.employees || [];

      const newEmployee = {
        id: String(
          Math.max(0, ...employees.map(emp => Number(emp.id))) + 1
        ),
        empName: {
          firstName: employee.firstName,
          lastName: employee.lastName
        },
        empSalary: Number(employee.empSalary),
        empGender: employee.empGender,
        empBirthdate: employee.empBirthdate,
        depId: Number(employee.depId),
        supervisorId:
          employee.supervisorId === ""
            ? null
            : Number(employee.supervisorId),
        dependents: []
      };

      await axios.post(
        "http://localhost:9999/employees",
        newEmployee
      );

      alert("Employee created successfully!");

      navigate("/employees");

    } catch (error) {
      console.error("Error creating employee:", error);
      alert("Failed to create employee!");
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Create Employee</h2>

      <Form onSubmit={handleSubmit}>

        <Form.Group className="mb-3">
          <Form.Label>First Name</Form.Label>
          <Form.Control
            type="text"
            name="firstName"
            value={employee.firstName}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Last Name</Form.Label>
          <Form.Control
            type="text"
            name="lastName"
            value={employee.lastName}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Salary</Form.Label>
          <Form.Control
            type="number"
            name="empSalary"
            value={employee.empSalary}
            onChange={handleChange}
            min="0"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Gender</Form.Label>
          <Form.Select
            name="empGender"
            value={employee.empGender}
            onChange={handleChange}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Birthdate</Form.Label>
          <Form.Control
            type="date"
            name="empBirthdate"
            value={employee.empBirthdate}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Department</Form.Label>
          <Form.Select
            name="depId"
            value={employee.depId}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>

            {departments.map(dep => (
              <option key={dep.id} value={dep.id}>
                {dep.depName}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Supervisor</Form.Label>
          <Form.Select
            name="supervisorId"
            value={employee.supervisorId}
            onChange={handleChange}
          >
            <option value="">No Supervisor (Manager)</option>

            {(awaitableEmployees => awaitableEmployees)([]).map(emp => null)}
          </Form.Select>
        </Form.Group>

        <Button type="submit" variant="primary">
          Create Employee
        </Button>

        <Button
          variant="secondary"
          className="ms-2"
          onClick={() => navigate("/")}
        >
          Cancel
        </Button>

      </Form>
    </Container>
  );
}

export default CreateEmployee;
