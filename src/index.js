import express from 'express';

const PORT = 3002;
const app = express();


app.get('/home', (req, res) => {
    console.log("New request received");
    res.send("Hello World");
})


app.listen(PORT, () => {
    // this callback will be executed when the server is running and listening for requests on port 3000
    console.log(`Server is running on port ${PORT}`);
});

