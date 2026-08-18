const express = require('express')

const app = express() // creating instance of express


app.get('/', (req, res) => { // req helps  to access all data from  frontend 
    res.send('Hello World!')
})

app.get('/about', (req, res) => {
    res.send('Hello from about!')
})
app.listen(3000) // mail prot no 25 and files 20
