import express from 'express';

const app = express();

app.use(express.json());

let users = [
  { id: 1, name: 'A', email: 'A@example.com' },
  { id: 2, name: 'B', email: 'B@example.com' }
];

// Root route
app.get('/', (req, res) => {
  res.send('User REST API is running! Visit /users to view all users.');
});

// GET: fetch all users
app.get('/users', (req, res) => {
  res.json(users);
});

// POST: create a new user
app.post('/users', (req, res) => {
  let user = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email
  };

  users.push(user);

  res.json(user);
});

// PUT: update a user
app.put('/users/:id', (req, res) => {
  let user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({
      message: 'User not found'
    });
  }

  user.name = req.body.name;
  user.email = req.body.email;

  res.json(user);
});
// DELETE: delete a user
app.delete('/users/:id', (req, res) => {
  let id = Number(req.params.id);

  users = users.filter(u => u.id !== id);

  res.json({
    message: 'User deleted successfully'
  });
});

app.listen(8000, () => {
  console.log('Server is running on http://localhost:8000');
});