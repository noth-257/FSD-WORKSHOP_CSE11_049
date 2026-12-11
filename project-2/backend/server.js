import express from 'express';
const app = express();

const port=3000;

app.use(express.json());

app.get('/api/employee/:Id', (req, res) => {
    res.send('Welcome to Employee managment system');
});

app.post('/api/employee', (req, res) => {
    res.send('Employee added successfully');
});

app.put('/api/employee/:Id' , (req,res)=>{
    res.send('this is put');
});

app.delete('api/employee/:Id' , (req,res)=>{
    res.send('this is delete')
});

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})

