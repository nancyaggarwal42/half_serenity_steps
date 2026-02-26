import express from "express";
import mongoose from "mongoose";
import { userRegister } from "./controllers/user.js";
import { userSignin } from "./controllers/auth.js";
import path from 'path'
import { saveAddiction } from "./controllers/addiction.js";
import session from "express-session";
import { surveyForm } from "./controllers/surveyForm.js";
import { dashboardPage } from "./controllers/dashboard.js";


const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(path.resolve(), 'public')))
app.use(express.json());
app.use(
  session({
    secret: "h1tlTP49qDqaYoTa",
    resave: false,
    saveUninitialized: false,
  })
);

// set view engine
app.set('view engine', 'ejs')

// tell express where views folder is
app.set('views', path.join(path.resolve(), "views"))
mongoose.connect(
    "mongodb+srv://nancyaggarwal149_db_user:pnrzI1QoB2icRhVX@cluster0.h6gebgh.mongodb.net/",
    { dbName: "Serenity_Steps_Registration" },
  )
  .then(() => console.log("Mongo db connected"))
  .catch((err) => console.log(err));
const port = 2000;

app.get('/', (req, res) => {
  res.render('index')
})
app.get('/login', (req, res) => {
  res.render('form')
})
app.get('/signin', (req, res) => {
  res.render('signin')
})
app.get('/question', (req, res) => {
  res.render('question')
})
// app.get('/dashboard', (req, res) => {
//   res.render('dashboard')
// })
app.get('/dashboard', dashboardPage)


// app.post('/question', userRegister)
// app.post('/dashboard', userLogin)
app.post('/signin', userSignin)
app.post('/login', userRegister)
app.post('/survey', surveyForm)




// thing is dono ko ek he post pe naa laake jo comment kia h wo krunga for now name= Nancy Aggarwal email= nancyaggarwal850@gmail.com password= #Agg.2006
app.listen(port, () => console.log(`Server is running on port: ${port}`));
