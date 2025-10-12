import express from "express";

const app = express();
export default app;

import employees from "#db/employees";
app.use(express.json());
app.route("/").get((req, res) => {
  res.send("Hello employees!");
});

app.route("/employees").get((req, res) => {
  res.send(employees);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
app.route("/employees/random").get((req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

app.route("/employees").post((req, res) => {
  const newEmployee = req.body;
  if (!newEmployee || !newEmployee.name || newEmployee.name.trim() === "") {
    return res.status(400).send("No name provided");
  } else {
    const newId =
      employees.length > 0 ? Math.max(...employees.map((e) => e.id)) + 1 : 1;
    newEmployee.id = newId;
    employees.push(newEmployee);

    return res.status(201).send(newEmployee);
  }
});

app.route("/employees/:id").put((req, res) => {
  const updatedEmployee = req.body;
  if (!updatedEmployee || !updatedEmployee.name) {
    return res.status(400).send("No name provided");
  } else {
    const employeeIndex = employees.findIndex((e) => e.id === +req.params.id);

    if (employeeIndex === -1) {
      return res.status(404).send("Employee not found");
    }

    employees[employeeIndex] = {
      ...employees[employeeIndex],
      ...updatedEmployee,
      id: +req.params.id,
    };

    return res.status(200).send(employees[employeeIndex]);
  }
});

app.route("/employees/:id").get((req, res) => {
  const { id } = req.params;

  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});
