// import {User} from '../Models/User.js'

// export const surveyForm = async(req, res) => {
//     try{
//         const email = req.session.email

//         if(!email){
//             return res.redirect('/login')
//         }
//         const responses = req.body

//         // score mapping
//         const scoreMap = {
//             Never: 0,
//             Rarely: 1,
//             Sometimes: 2,
//             Often: 3,
//             Always: 4
//         }
//         // addiction score object
//         let addictionScore = {
//             internet: 0,
//             gambling: 0,
//             shopping: 0,
//             food: 0,
//             exercise: 0,
//             work: 0
//         }
//         // question mapping
//         const addictionMap = {
//             internet: [5,6,7],
//             gambling: [8,9,10],
//             shopping: [11,12,13],
//             food: [14,15,16],
//             exercise: [17,18],
//             work: [19,20]
//         }
//         // calculate score
//         for(let q in responses){
//             let score = scoreMap[responses[q]]
//             for(let type in addictionMap){
//                 if(addictionMap[type].includes(Number(q))){
//                     addictionScore[type]+=score
//                 }
//             }
//         }
//         // find highest addiction
//         let result = Object.keys(addictionScore).reduce((a,b)=> addictionScore[a] > addictionScore[b] ? a : b)
//         // save in user db
//         await User.findOneAndUpdate(
//             {email},
//             {addiction:result},
//             {new:true}
//         )
//         res.redirect('/dashboard')
//     }
//     catch(err){
//         console.log(err)
//         res.send('Survey Error')
//     }
// }
import {User} from '../Models/User.js'

export const surveyForm = async(req, res) => {
    try{
        const email = req.session.email
        console.log(email)

        if(!email){
            return res.redirect('/login')
        }
        const responses = req.body

        // score mapping
        const scoreMap = {
            Never: 0,
            Rarely: 1,
            Sometimes: 2,
            Often: 3,
            Always: 4
        }
        // addiction score object
        let addictionScore = {
            internet: 0,
            gambling: 0,
            shopping: 0,
            food: 0,
            exercise: 0,
            work: 0
        }
        // question mapping
        const addictionMap = {
            internet: [5,6,7],
            gambling: [8,9,10],
            shopping: [11,12,13],
            food: [14,15,16],
            exercise: [17,18],
            work: [19,20]
        }
        // calculate score
        for(let q in responses){
            let score = scoreMap[responses[q]]
            for(let type in addictionMap){
                if(addictionMap[type].includes(Number(q))){
                    addictionScore[type]+=score
                }
            }
        }
        // find highest addiction
        let result = Object.keys(addictionScore).reduce((a,b)=> addictionScore[a] > addictionScore[b] ? a : b)
        // save in user db
        await User.findOneAndUpdate(
            {email},
            {addiction:result},
            {new:true}
        )
        res.redirect('/dashboard')
    }
    catch(err){
        console.log(err)
        res.send('Survey Error')
    }
}