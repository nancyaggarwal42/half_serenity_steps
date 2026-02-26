// import { User } from '../Models/User.js'

// export const userRegister = async (req, res) => {
//   try {
//     let user = await User.create(req.body);
//     res.json({ message: "form submitted", NewUser: user, success: true });
//     console.log('hello')
//   } catch (err) {
//     res.json({ message: err.message });
//     console.log('bye')
//   }
// };

import {User} from '../Models/User.js'
import bcrypt from "bcrypt";

export const userRegister = async(req, res) => {
  const {name, age, email, password, gender} = req.body

  const existingUser = await User.findOne({email})
  if(existingUser){
    return res.redirect('/signin')
  }
  const hashedPassword = await bcrypt.hash(password, 10)

  const newUser = await User.create({
    name,
    age,
    email,
    password: hashedPassword,
    gender
  })
  req.session.email = newUser.email;
  // res.send("Registartion Successful!")
  res.redirect('/question')
}