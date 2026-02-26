import {User} from '../Models/User.js'
import bcrypt from "bcrypt";


export const userSignin = async(req, res) => {
    const {email, password} = req.body

    const user = await User.findOne({email})
    if(!user){
        return res.redirect('/login')
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if(!isMatch){
        return res.send('Incorrect Password')
    }
    // important in order to check if addiction is filled or not
    req.session.email = user.email;
    if(user.addiction && user.addiction.length > 0){
        return res.redirect('/dashboard')
    }

    // res.redirect('/dashoboard')
    res.redirect('/question')
}