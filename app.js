import express from "express"
import axios from "axios"

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({extended:true}));

//home route - which renders the form
app.get("/",(req,res) =>{
    res.render("index.ejs",{ weather:null, error:null });
})

//post route - handles the form submission
    app.post("/",async (req,res)=>{
    const city = req.body.city;
    const apiKey = "cdc6a1e3287e89e68029a3c5f11f52c6"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
    const response = await axios.get(url);
    const weatherData = response.data;
    const weather = {
        city:weatherData.name,
        temp:weatherData.main.temp,
        description:weatherData.weather[0].description,
    };
    res.render("index.ejs",{ weather:weather, error:null });

} catch(error){
    res.render("index.ejs",{ weather:null, error:"city not found!"})
    }
})

app.listen(port,()=>{
    console.log(`port is running on ${port}`);
})