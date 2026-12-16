const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "requests.json");

// Middleware to parse JSON bodies
app.use(express.json());
// Agar frontend aur backend ek hi folder structure mein hain toh static serve karne ke liye:
app.use(express.static(path.join(__dirname, "../frontend")));

// Helper function to read data
const readData = () => {
  if (!fs.existsSync(DATA_FILE)) return [];
  const data = fs.readFileSync(DATA_FILE);
  return JSON.parse(data);
};

// Helper function to write data
const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// 1. GET all requests
app.get("/api/requests", (req, res) => {
  const requests = readData();
  res.json(requests);
});

// 2. GET request by id
app.get("/api/requests/:id", (req, res) => {
  const requests = readData();
  const request = requests.find(r => r.id == req.params.id);
  if (!request) return res.status(404).json({ error: "Request not found" });
  res.json(request);
});

// 3. POST a new request
app.post("/api/requests", (req, res) => {
  const requests = readData();
  const newRequest = {
    id: Date.now().toString(),
    studentName: req.body.studentName,
    email: req.body.email,
    category: req.body.category,
    problemDescription: req.body.problemDescription,
    priority: req.body.priority
  };
  requests.push(newRequest);
  writeData(requests);
  res.status(201).json(newRequest);
});

// 4. PUT (Update) a request[cite: 2]
app.put("/api/requests/:id", (req, res) => {
  const requests = readData();
  const index = requests.findIndex(r => r.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "Request not found" });

  requests[index] = { ...requests[index], ...req.body, id: req.params.id };
  writeData(requests);
  res.json(requests[index]);
});

// 5. DELETE a request[cite: 2]
app.delete("/api/requests/:id", (req, res) => {
  let requests = readData();
  const filteredRequests = requests.filter(r => r.id != req.params.id);
  if (requests.length === filteredRequests.length) {
    return res.status(404).json({ error: "Request not found" });
  }
  writeData(filteredRequests);
  res.json({ message: "Request deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});