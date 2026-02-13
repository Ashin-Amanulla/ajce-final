const express = require('express');
const path = require('path');
const app = express();
const port = 3443;

// Set view engine to EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS, Images, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Ashin | Home',
        name: 'Ashin',
        active: 'home'
    });
});

app.get('/about', (req, res) => {
    res.render('about', {
        title: 'Ashin | About',
        active: 'about'
    });
});

app.get('/contact', (req, res) => {
    res.render('contact', {
        title: 'Ashin | Contact',
        active: 'contact'
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
