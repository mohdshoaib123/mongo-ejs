const express = require("express");
const path = require("path");
const app = express();
const mongoose = require("mongoose");
const {Chat}=require('./models/chat');
const methodOverride=require("method-override");



main()
.then((res)=>{
  console.log("connection successful")
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp')}


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"))

app.get("/chats",async (req,res)=>{
  let chats= await Chat.find();
res.render("index.ejs",{chats})

})
//new route
app.get("/chats/new",(req,res)=>{
  res.render("new.ejs");
})
//create Route
app.post("/chats",(req,res)=>{
  let{from,mess,to}=req.body;
let newPost=new Chat({
  from:from,
  mess:mess,
  to:to,
  created_at:Date()
})
newPost.save()
.then((result)=>{
  res.redirect("chats");
  
})
.catch((err)=>{
  console.log(err);
})

});
app.get("/", (req, res) => {
  res.send("request is successful");
});
app.get("/chats/:id/edit",async (req,res)=>{
 let{id}=req.params;
  console.log(id)
let chat= await Chat.findById(id);
res.render("edit.ejs",{chat});

 
  // res.render("edit.ejs",{chat});
})
//update route
app.put("/chats/:id",async (req,res)=>{
  let {id}=req.params;
  let{newMess}=req.body
  let searchChat=await Chat.findByIdAndUpdate(id,{mess:newMess},{runValidators:true,new:true});
  console.log(searchChat);
  res.redirect("/chats");
})
app.delete("/chats/:id",async (req,res)=>{
  let {id}=req.params;
  let deleteChat= await Chat.findByIdAndDelete(id);
  console.log(deleteChat);
  res.redirect("/chats");
})

const port = 3000;
app.listen(port, () => {
  console.log(`server are listening on port ${port}`);
});
