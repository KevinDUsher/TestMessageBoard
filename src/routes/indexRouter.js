
const { Router } = require("express");
const { addMessage, getUserMessages } = require("../controllers/indexController");
const indexRouter = Router();

indexRouter.get("/new", (req, res) => {
    res.render("form", {});
});

indexRouter.post("/new", addMessage);

indexRouter.get("/", (req, res) => {
    req.params.user = "all";
    getUserMessages(req, res);
});

indexRouter.get("/:user", (req, res) => {
    const user = req.params.user;
    req.params.user = user;
    getUserMessages(req, res);
});



module.exports = indexRouter;
