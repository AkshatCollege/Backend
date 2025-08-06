const express = require('express');
const app = express();
const axios = require('axios');
const port =3000;

app.use(express.json())

const data = [
  { id: 1, name: 'John Doe',email: 'abc@gmail.com'},
];

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/greet/:fname/:lname', (req, res) => {
  const fname = req.params.fname;
  const lname = req.params.lname;
    res.send(`Hello ${fname} ${lname}!`);
});

app.post('/submit', (req, res) => {
  const { name, email } = req.body;
//   data.push({ id: data.length + 1, name, email });
  res.status(201).send({"message":`Recieved submission from ${name} with email ${email}`});
});

app.get('/joke', async (req, res) => {
  try { 
    const response = await axios.get('https://official-joke-api.appspot.com/random_joke');
    // console.log(response.data);
    const joke = response.data;
    res.send({"joke":joke.setup+ " " + joke.punchline});
  } catch (error) {
    console.error('Error fetching joke:', error);   
    res.status(500).send('Error fetching joke');
  }
});

app.get('/weather', async (req, res) => {
    const city = req.query.city ;
    console.log(city);
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
    
    const response = await axios.get(url);
    const cityData = response.data.results[0];
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&hourly=temperature_2m,apparent_temperature,relative_humidity_2m&current=temperature_2m,is_day,apparent_temperature&forecast_days=1&timezone=auto`;

    const weatherResponse = await axios.get(weatherUrl);
    console.log(weatherResponse.data);
    res.send({
        "city": cityData.name,  
        "latitude": cityData.latitude,
        "longitude": cityData.longitude,    
        "weather": weatherResponse.data,
    });

});

let  requestTime = (req, res, next) => {
  req.requestTime = new Date().toISOString();
next(); 
}  ;

app.get('/greetwithtime', requestTime ,(req, res) => {
  const currentTime = req.requestTime;
  res.send(`Hello! The current time is ${currentTime}`);
});

let books=[
    {id:1, title:"Book One", author:"Author One"},
    {id:2, title:"Book Two", author:"Author Two"},
    {id:3, title:"Book Three", author:"Author Three"}
]





app.post('/books', (req, res) => {
  const { title, author } = req.body;
    const newBook = { id: books.length + 1, title, author };
    books.push(newBook);    
    res.status(201).send(newBook);
});

app.get('/books', (req, res) => {
  res.send(books);
});

app.put('/updatebook/:id', (req, res) => {
 
    const bookId = parseInt(req.params.id);
    const { title, author } = req.body;
    const bookIndex = books.findIndex(b => b.id === bookId);
    
    if (bookIndex !== -1) {
        books[bookIndex] = { id: bookId, title, author };
        res.send({ data : books[bookIndex],message: 'Book updated successfully'});
    } else {
        res.status(404).send({ message: 'Book not found' });
    }
});

app.delete('/deletebook/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === bookId);
    if (bookIndex !== -1) {
        const deletedBook = books.splice(bookIndex, 1);
        res.send({deletedBook,message: 'Book deleted successfully'});
    } else {
        res.status(404).send({ message: 'Book not found' });
    }
});

app.post('/register', (req, res) => {
  const { name, email } = req.body;
  if(!name || !email) {
    return res.status(400).send({ message: 'Name and email are required' });
  }

  res.status(201).send({ message: `User ${name} registered successfully!` });
});

let users = [
    { id: 1, name: 'John Doe', email: 'john@gmail.com' } ];

app.put('/updateuser/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const { name, email } = req.body;
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        users[userIndex] = { id: userId, name, email };
        res.send({ data: users[userIndex], message: 'User updated successfully' });
    } else {
        res.status(404).send({ message: 'User not found' });
    }
});

app.patch('/update/:id', (req, res) => {
    const userId = parseInt(req.params.id); 
    const { name, email } = req.body;
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        if (name) users[userIndex].name = name;
        if (email) users[userIndex].email = email;
        res.send({ data: users[userIndex], message: 'User updated successfully' });
    } else {
        res.status(404).send({ message: 'User not found' });
    }
});

app.post('/adduser', (req, res) => {
    const { id, name, email } = req.body;
    if (!id, !name || !email) {
        return res.status(400).send({ message: 'Id, Name and email are required' });
    }
    if (users.find(u => u.id === id)) {
        return res.status(400).send({ message: 'User with this ID already exists' });
    }
    const newUser = { id, name, email };
    users.push(newUser);    
    res.status(201).send({ data: newUser, message: 'User added successfully' });
});
app.get('/users', (req, res) => {
    res.send(users);
});

app.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (user) {
        res.send(user);
    } else {
        res.status(404).send({ message: 'User not found' });
    }   
}); 

app.delete('/deleteuser/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        const deletedUser = users.splice(userIndex, 1); 
        res.send({ deletedUser, message: 'User deleted successfully' });
    } else {
        res.status(404).send({ message: 'User not found' });
    }
});


app.listen(port, () => {
  console.log(` App listening at http://localhost:${port}`);
});