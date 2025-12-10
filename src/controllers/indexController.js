const db = require("../databases/messagesDatabase.js");

async function getUserMessages(req, res){
    const { user } = req.params;
    try{
        const messages = await db.getUserMessages(user);

        if(messages == null){
            console.log("No Messages Found");
            return;
        }
        console.log(messages);
        res.render("index", {title: "Mini Messageboard" ,messages: messages});
    }catch (error){
        console.error("Error retrieving author:", error);
        res.status(500).send("Internal Server Error");
    }
}

async function addMessage(req, res){
    const {Name, Message} = req.body;

    try{
        await db.addMessage({text: Message, user: Name, added: new Date()});
        res.redirect("/messages");
    } catch (error){
        console.error("Error with adding message", error);
        res.status(500).send("Error with adding message to database");
    }
}

module.exports = { addMessage, getUserMessages };