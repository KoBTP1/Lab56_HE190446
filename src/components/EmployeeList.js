import { Container, Row, Col, Table, Form } from "react-bootstrap";

import axios from "axios";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function EmployeeList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);

  const selectedDepIds = searchParams.getAll("depId");

  const name = searchParams.get("name") || "";

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [empRes, depRes, proRes, workRes] = await Promise.all([
          axios.get("http://localhost:9999/employees"),
          axios.get("http://localhost:9999/departments"),
          axios.get("http://localhost:9999/projects"),
          axios.get("http://localhost:9999/workons"),
        ]);

        setEmployees(empRes.data);
        setDepartments(depRes.data);
        setProjects(proRes.data);
        setWorkons(workRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchAllData();
  }, []);

  const handleSelectDepartment = (depId) => {
    let nextIds;

    if (selectedDepIds.includes(String(depId))) {
      nextIds = selectedDepIds.filter((id) => id !== String(depId));
    } else {
      nextIds = [...selectedDepIds, String(depId)];
    }

    const params = new URLSearchParams(searchParams);

    params.delete("depId");

    nextIds.forEach((id) => {
      params.append("depId", id);
    });

    setSearchParams(params);
  };

  const handleSearch = (value) => {
    const params = new URLSearchParams(searchParams);

    if (value.trim() === "") {
      params.delete("name");
    } else {
      params.set("name", value);
    }

    setSearchParams(params);
  };

  const filteredEmployees = employees
    .filter((emp) => {
      const matchDepartment =
        selectedDepIds.length === 0 ||
        selectedDepIds.includes(String(emp.depId));

      const fullName =
        `${emp.empName?.lastName || ""} ${emp.empName?.firstName || ""}`.toLowerCase();

      const matchName = fullName.includes(name.toLowerCase());

      return matchDepartment && matchName;
    })
    .sort((a, b) => Number(b.empSalary) - Number(a.empSalary));

  return (
    <Container fluid className="mt-4">
      <Row>
        <Col md={3}>
          <h4 className="mb-3 btn btn-dark">Departments</h4>

          <div className="border rounded p-3">
            {departments.map((dep) => (
              <Form.Check
                key={dep.id}
                type="checkbox"
                id={`dep-${dep.id}`}
                label={dep.depName}
                checked={selectedDepIds.includes(String(dep.id))}
                onChange={() => handleSelectDepartment(dep.id)}
                className="mb-3"
              />
            ))}
          </div>
        </Col>

        <Col md={9}>
          <h2 className="mb-3">Employee Directory</h2>

          <Form.Control
            type="text"
            placeholder="Search by Employee Name..."
            value={name}
            onChange={(e) => handleSearch(e.target.value)}
            className="mb-3"
          />

          <Table striped bordered hover responsive>
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Salary</th>
                <th>Department</th>
                <th>Dependents</th>
                <th>Participating Project (Total Hours)</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((emp) => {
                  const department = departments.find(
                    (dep) => Number(dep.id) === Number(emp.depId),
                  );

                  const employeeWorkons = workons.filter(
                    (w) => Number(w.empId) === Number(emp.id),
                  );

                  const projectInfo = employeeWorkons.map((work) => {
                    const project = projects.find(
                      (p) => Number(p.id) === Number(work.proId),
                    );

                    return `${project?.proName || "N/A"} (${work.workHours} hours)`;
                  });

                  const totalHours = employeeWorkons.reduce(
                    (total, work) => total + Number(work.workHours),
                    0,
                  );

                  const fullName = `${emp.empName?.lastName || ""} ${
                    emp.empName?.firstName || ""
                  }`;

                  const isManager = emp.supervisorId === null;

                  return (
                    <tr key={emp.id}>
                      <td>{emp.id}</td>

                      <td>{fullName}</td>

                      <td>{Number(emp.empSalary).toLocaleString("vi-VN")}</td>

                      <td>{department?.depName || "N/A"}</td>

                      <td>{emp.dependents?.length || 0}</td>

                      <td>
                        {projectInfo.length > 0
                          ? projectInfo.join(", ")
                          : "No project"}
                        <br />
                        Total: {totalHours} hours
                      </td>

                      <td>
                        <button
                          className="btn btn-warning btn-sm ms-2"
                          onClick={() => navigate(`/employee/edit/${emp.id}`)}
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="8" className="text-center">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>

          <p className="text-muted">
            Showing {filteredEmployees.length} employee(s)
          </p>
        </Col>
      </Row>
    </Container>
  );
}

export default EmployeeList;
