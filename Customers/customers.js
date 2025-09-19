import express from "express";

const PORT = 3000;
const app = express();

app.listen(PORT, () => {
  console.log(`Server runs on port http://localhost:${PORT}`);
});

app.use(express.json());
let customers = [
  { id: 1, name: "csongor", email: "iasgduhag@gmail.com" },
  { id: 2, name: "gizi", email: "fasdasdassag@gmail.com" },
  { id: 3, name: "bob", email: "u87tisjdkjab@gmail.com" },
  { id: 4, name: "dave", email: "kjhadjalkdb-lkjb@gmail.com" },
];

//GET
app.get("/customers", (req, res) => {
  res.status(200).json(customers);
});

//GET BY ID
app.get("/customers/:id", (req, res) => {
  const customerId = +req.params.id;
  const customer = customers.find((customer) => (customer.id = customerId));
  if (!customer) {
    return res.status(404).json({ message: "Customer not found! " });
  }
  res.status(200).json(customer);
});

//POST
app.post("/customers", (req, res) => {
  const name = req.body.name;
  const email = req.body.email;
  if (!name || !email) {
    return res.status(400).json({ massege: "Invalid credentials" });
  }
  const id = customers[customers.length - 1]?.id + 1 || 1;
  const customer = { id, name, email };
  customers.push(customer);
  res.status(201).json(customer);
});

//PUT
app.put("/customers/:id", (req, res) => {
  const customerId = +req.params.id;
  let customer = customers.find((customer) => (customer.id = customerId));
  if (!customer) {
    return res.status(404).json({ message: "Customer not found!" });
  }
  const name = req.body.name;
  const email = req.body.email;
  if (!name || !email) {
    return res.status(400).json({ massege: "Invalid credentials!" });
  }
  const index = customers.indexOf(customer);
  customer = { ...customer, name, email };
  customers[index] = customer;
  res.status(200).json(customer);
});

//DELETE
app.delete("/customers/:id", (req, res) => {
  const customerId = +req.params.id;
  let customer = customers.find((customer) => customer.id == customerId);
  if (!customer) {
    return res.status(404).json({ massege: "Customer not found!" });
  }
  customers = customers.filter((customer) => customer.id != customerId);
  res.status(200).json({ massege: "Deleted Successfully" });
});
