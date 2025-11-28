const express = require('express');
const app = express();
app.get('/', (req, res) => {
  res.json(
    [
    {
        id: 1,
        employeeName: 'Farzeen',
        employeeSalary: 70000
    },
    {
        id: 1,
        employeeName: 'rajneesh',
        employeeSalary: 60000
    },
    {
        id: 3,
        employeeName: 'Frank',
        employeeSalary: 50000
    }, 
  ])
})

app.listen(4000, () => {
    console.log('App is running on Port No: 4000');
});