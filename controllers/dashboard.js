import {User} from '../Models/User.js'

export const dashboardPage = async (req, res) => {
  try {
    if (!req.session.email) {
      return res.redirect('/login')
    }

    const user = await User.findById(req.session.email)

    if (!user) {
      return res.redirect('/login')
    }

    res.render('dashboard', {
      user,
      day: 1,
      quote: "Small steps every day lead to big change."
    })

  } catch (err) {
    console.log(err)
    res.send("Dashboard error")
  }
}
