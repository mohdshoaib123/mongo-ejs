const mongoose = require("mongoose");
const {Chat}=require('./models/chat')


main()
.then((res)=>{
  console.log("connection successful")
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakeWhatsapp')}

const chats = [
  {
    from: "neha",
    to: "priya",
    msg: "send me your exam sheets",
    created_at: new Date(),
  },
  {
    from: "priya",
    to: "neha",
    msg: "I ll send them in 5 mins",
    created_at: new Date(),
  },
  {
    from: "neha",
    to: "rahul",
    msg: "did you complete your project?",
    created_at: new Date(),
  },
  {
    from: "rahul",
    to: "neha",
    msg: "almost done, submitting tonight",
    created_at: new Date(),
  },
  {
    from: "priya",
    to: "rahul",
    msg: "send me your assignment reference",
    created_at: new Date(),
  },
];
Chat.insertMany(chats
)