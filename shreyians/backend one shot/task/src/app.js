// Server ko create krna file ka main kaam 

const express = require('express') // importing express module

const app = express() // creating instance of express

const notes =[]

app.use(express.json())

app.post('/notes' , (req,res) =>{
    notes.push(req.body)

    res.status(201).json({
        message:"node created "
    })
})

app.get('/notes', (req,res) =>{

    res.status(200).json({
        message:"notes fetched success",
        notes:notes
    })
})

module.exports = app // exporting the instance of express to use in other files

/*
    note = {
        title: "My first ",
        description: "this was my first "
}
        const notes =[
        {
            title: "My first ",
            description: "this was my first "
        }

        {
            title: "My first ",
            description: "this was my first "
        }
        
        ]

    


*/