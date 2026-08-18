// root m hoti hai kaam server ko start krna 

const app = require('./src/app') // importing the instance of express from app.js

app.listen(3000, () => { // mail prot no 25 and files 20
    console.log('Server is running on port 3000')
})

// callback to check if server is running or not

