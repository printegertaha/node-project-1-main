const express = require('express')
const app = express()
const port = 2026
const mongoose = require('mongoose');

app.get('/', (req, res) => {
  res.sendFile("./views/home.html",{root: __dirname})
})

mongoose.connect("mongodb+srv://tahim:asdfasdf@cluster0.8tl4hbx.mongodb.net/all-data?appName=Cluster0")
  .then(() => {
    app.listen(port, () => {
      console.log(`http://localhost:${port}`);
    });
 })
 .catch((err) => {
   console.log(err);
 });