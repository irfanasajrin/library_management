const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], required: true },
    Assignedbook:[{type:mongoose.Schema.Types.ObjectId,ref:"book"}],
    
  },
  { timestamps: true }
);
const user=[{ 
    id:1,
    name:"user1",
    email:"user1@gmail.com",
    dept:"cse"
},
{
    id:2,
    name:"user2",
    email:"user2@gmail.com",
    dept:"ece"
},{
    id:3,
    name:"user3",
    email:"user3@gmail.com",
    dept:"mech"
}]

const userModel = mongoose.model("user", UserSchema);
module.exports = userModel;
