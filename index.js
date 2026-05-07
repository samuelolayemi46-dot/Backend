    const express = require('express')
    const app = express()
    const port = 3200;
    const students = [
        { id: 1, name: 'John Doe', age: 20, courses: 'Cybersecurity' }, 
        { id: 2, name: 'Jane Smith', age: 22, courses: 'Web Development' }, 
        { id: 3, name: 'Bob Johnson', age: 21, courses: 'Data Science' }, 
        { id: 4, name: 'Alice Williams', age: 20, courses: 'Artificial Intelligence' }, 
        { id: 5, name: 'Charlie Brown', age: 23, courses: 'Hardware Engineering' }, 
        { id: 6, name: 'Diana Davis', age: 21, courses: 'Data Base Management' }, 
        { id: 7, name: 'Eve Miller', age: 20, courses: 'Cybersecurity' } , 
        { id: 8, name: 'Frank Wilson', age: 22, courses: 'Web Development' } , 
        { id: 9, name: 'Grace Moore', age: 21, courses: 'Data Science' } ,
        {id: 10, name: 'Hank Taylor', age: 20, courses: 'Cybersecurity' } 
    ]


    app.get('/home', (req, res) => {
        res.send('Welcome to my Express server!')
    })

    
    app.get('/about', (req, res) => {
        res.sendFile(__dirname + '/index.html');
        console.log(__dirname);
    })

    app.get('/api', (req, res) => {
        res.json(students);
    })

    app.listen(port, () => {
        console.log(`Server running on port ${port}, okay`)
    })


    