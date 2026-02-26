import {User} from "../Models/User.js"

export const saveAddiction = async(req, res) => {
    try{
        const email = req.session.email
        const {addiction} = req.body;
        if(!email){
            return res.redirect('/login')
        }
        // just checking
        console.log(req.body) 
        await User.findOneAndUpdate(
            {email},
            {addiction},
            {new : true}
        )
        // res.send('Addiction saved successfully!')
        res.redirect('/dashboard')
    }
    catch(err){
        console.log(err)
        res.send('Error saving addiction')
    }
}