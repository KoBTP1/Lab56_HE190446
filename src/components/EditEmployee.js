
import { Container, Form, Button } from "react-bootstrap";
import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);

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
    const fetchData = async () => {
      try {
        const [empRes, depRes] = await Promise.all([
          axios.get(`http://localhost:9999/employees/${id}`),
          axios.get("http://localhost:9999/departments")
        ]);

        const emp = empRes.data;

        setDepartments(depRes.data);

        const allEmployees = await axios.get(
          "http://localhost:9999/employees"
        );

        setEmployees(allEmployees.data);

        setEmployee({
          firstName: emp.empName.firstName,
          lastName: emp.empName.lastName,
          empSalary: emp.empSalary,
          empGender: emp.empGender,
          empBirthdate: emp.empBirthdate,
          depId: String(emp.depId),
          supervisorId:
            emp.supervisorId === null
              ? ""
              : String(emp.supervisorId)
        });

      } catch (error) {
        console.error("Error fetching employee:", error);
      }
    };

    fetchData();
  }, [id]);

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
      const currentEmployee = await axios.get(
        `http://localhost:9999/employees/${id}`
      );

      const updatedEmployee = {
        ...currentEmployee.data,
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
            : Number(employee.supervisorId)
      };

      await axios.put(
        `http://localhost:9999/employees/${id}`,
        updatedEmployee
      );

      alert("Update employee successfully!");

      navigate("/employees");

    } catch (error) {
      console.error("Error updating employee:", error);
      alert("Update employee failed!");
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Edit Employee</h2>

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

            {employees
              .filter(emp => String(emp.id) !== String(id))
              .map(emp => (
                <option key={emp.id} value={emp.id}>
                  {emp.empName.lastName} {emp.empName.firstName}
                </option>
              ))}
          </Form.Select>
        </Form.Group>

        <Button type="submit" variant="primary">
          Update Employee
        </Button>

        <Button
          type="button"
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

export default EditEmployee;
