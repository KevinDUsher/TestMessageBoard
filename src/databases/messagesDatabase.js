const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

async function getUserMessages(name){
    if(name=="all"){
        return messages;
    }
    else{
        let tempArray = [];
        for(let i = 0; i < messages.length; i++){
          if(messages[i].user == name){
            tempArray.push(messages[i]);
          }
        }
        return tempArray;
    }
    return null;
}

async function addMessage(message){
  messages.push(message);
}

module.exports = { addMessage, getUserMessages };