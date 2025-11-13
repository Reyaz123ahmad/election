
const express =  require('express');

const app = express();
const cors = require("cors");
// const cookieParser = require("cookie-parser");
//const userRoutes=require('./routes/User');
const candidate=require('./routes/candidateRoutes')
const election=require('./routes/electionRoutes')
//const paymentRoutes=require('./routes/Payments')
//onst {cloudinaryConnect } = require("./config/cloudinary");
//const fileUpload = require("express-fileupload");
const dotenv = require("dotenv");
const database = require("./config/db");

dotenv.config();
const PORT = process.env.PORT || 4000;


//database connect
database.connect();
//middlewares
app.use(express.json());
//app.use(cookieParser());
// app.use(
//     cors({
//         origin: [
//             'http://localhost:3000', // Add this if keeping backend on 3000
//             'http://localhost:5173', 
//             'http://localhost:5174',
//             'http://localhost:5175',
//             'http://localhost:5177',
//             'https://localhost:5173',
//             'https://localhost:5177',
//             'https://election-psi-olive.vercel.app',
            
//         ],
//         credentials: true
        
            
//     })

    
// );

app.use(
  cors({
    origin: function (origin, callback) {
      const allowedOrigins = [
        'http://localhost:3000',
        'http://localhost:5173',
        'http://localhost:5174',
        'http://localhost:5175',
        'http://localhost:5177',
        'https://localhost:5173',
        'https://localhost:5177',
        'https://election-psi-olive.vercel.app',
      ];
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);

//app.options("*", cors());


// app.use(
// 	fileUpload({
// 		useTempFiles:true,
// 		tempFileDir:"/tmp",
// 	})
// )
//cloudinary connection
//cloudinaryConnect();

//routes
app.use("/api/v1/candidate", candidate);
app.use("/api/v1/election", election);
//app.use("/api/v1/doctor", doctorRoutes);
//app.use("/api/v1/payment", paymentRoutes);
// app.use("/api/v1/reach", contactUsRoute);

//def route

app.get("/", (req, res) => {
	return res.json({
		success:true,
		message:'Your server is up and running....'
	});
});

app.listen(PORT, () => {
	console.log(`App is running at ${PORT}`)
})