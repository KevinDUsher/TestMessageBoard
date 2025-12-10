
const express = require("express");
const app = express();

const path = require("node:path");
app.set("views", path.join(__dirname, "../view"));
app.set("view engine", "ejs");



const indexRouter = require("./routes/indexRouter");

app.use(express.urlencoded({ extended: true }));

app.use("/messages", indexRouter);
app.use((err, req, res ,next) => {
    console.log(err);
    res.status(500).send(err);
});

const port = 8080;

app.listen(port, (err) => {
    if(err){
        throw err;
    }
    console.log("listening");
});