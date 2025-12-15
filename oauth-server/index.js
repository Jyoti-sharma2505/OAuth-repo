// const express = require("express");
// const axios = require("axios");
// const cors= require("cors");
// require("dotenv").config();
// const cookieParser = require("cookie-parser");


// const app = express();
// const PORT = process.env.PORT || 4000;
// app.use(cookieParser());

// app.use(cors({
//     credentials:true,
//     origin:"http://localhost:3000"
// }));
// app.get("/",(req,res)=>{
//     res.send(`<h1>Welcome to OAuth api server</h1>`)
// });

// ////github auth api///
// app.get("/auth/github",(req,res)=>{
//     const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${process.env.GITHUB_CLIENT_ID}&scope=user,repo,security_events`;

//     res.redirect(githubAuthUrl);
// });

// app.get("/auth/github/callback",async(req,res)=>{
//     const {code}=req.query;
//     try{
//       const tokenResponse = await axios.post("https://github.com/login/oauth/access_token",{
//         client_id:process.env.GITHUB_CLIENT_ID,
//         client_secret:process.env.GITHUB_CLIENT_SECRET,
//         code,
//       },{
//         headers:{Accept:"application/json"}
//       })
//       console.log(tokenResponse,"abc")
//       const accessToken =tokenResponse.data.access_token;
//       console.log(accessToken,"aaa")
//       res.cookie("access_token",accessToken,{
//         httpOnly: true,
//     secure: false,      // localhost ke liye false
//     sameSite: "lax"
//       });
//       return res.redirect(`${process.env.FRONTEND_URL}/v1/profile/github`)
//     }catch(error){
//      res.status(500).json({error})
//     }
// });
// // app.get("/api/github/profile", async (req, res) => {
// //     const token = req.cookies.github_token;
// //     if (!token) return res.status(401).json({ message: "No GitHub token" });

// //     const response = await axios.get("https://api.github.com/user", {
// //         headers: { Authorization: `Bearer ${token}` }
// //     });

// //     res.json(response.data);
// // });

// /////google oauth api///
// app.get("/auth/google",async(req,res)=>{
//      const googleAuthUrl = `https://accounts.google.com/o/oauth2/auth?client_id=${process.env.GOOGLE_CLIENT_ID}&redirect_uri=http://localhost:${PORT}/auth/google/callback&response_type=code&scope=profile email`

//      res.redirect(googleAuthUrl);
// });

// app.get("/auth/google/callback",async(req,res)=>{
//     const {code}=req.query;
//     if(!code){
//         res.status(404).send("Authorization is not provided")
//     }
//     let accessToken;
//     try {
//         const tokenResponse = axios.post("https://oauth2.googleapis.com/token",{
//             client_id:process.env.GOOGLE_CLIENT_ID,
//             client_secret:process.env.GOOGLE_CLIENT_SECRET,
//             code,
//             grant_type:"authorization_code",
//             redirect_uri:`http://localhost:${PORT}/auth/google/callback`
//         },{
//             headers:{"Content-Type":"application/x-www-form-urlencoded"}
//         })
//         accessToken:(await tokenResponse).data.access_token;
//         res.cookie("access_token",accessToken);
//         return res.redirect(`${process.env.FRONTEND_URL}/v1/profile/google`)
//     } catch (error) {
//         console.log(error)
//     }
// })


// app.listen(PORT,()=>{
//     console.log(`server is running https localhost ${PORT}`)
// })


const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 4000;
app.use(cors());

app.get("/",(req,res)=>{
    res.send("<h1>Welcome to OAuth API server</h1>")
});

///Github outh url

app.get("/auth/github",(req,res)=>{
    const githubAuthUrl =
  `https://github.com/login/oauth/authorize?client_id=${process.env.GITHUB_CLIENT_ID}&scope=user,repo,security_events`;

    res.redirect(githubAuthUrl);
    // console.log(githubAuthUrl,"bc")
});

app.get("/auth/github/callback",async(req,res)=>{
  const  {code}=req.query;
  try{
  const tokenResponse =await axios.post("https://github.com/login/oauth/access_token",{
    client_id:process.env.GITHUB_CLIENT_ID,
    client_secret:process.env.GITHUB_CLIENT_SECRET,
    code,
  },{
    headers:{Accept:"application/json"}
  }
)
const accessToken = tokenResponse.data.access_token;
console.log(accessToken,"abc")
res.cookie("access_token",accessToken);
return res.redirect(`${process.env.FRONTEND_URL}/v1/profile/github`)
  }catch(error){
  res.status(500).json(error);
  }
})

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})