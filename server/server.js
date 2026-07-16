const express = require("express");             //Load express library 

const app = express();                          //Create web applicatiion + port 
const port = 3000;

app.use(express.static("public"));              //Use files in public folder

app.get("/weather", async (req, res) => {             //When someone visits "/weather" (endpoint route), run this server(return & response)
                     
    const lat = req.query.lat;                              //Brings the lat and lon data from front end
    const lon = req.query.lon;

    if (!lat || !lon) {                                     //If lat or long don't exist, return bad request
        return res.status(400).json({
            error: "Latitude and longitude are required"
        });
    }
   
    try {
    const response = await
    fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat}&lon=${lon}`,  {        //If they do exist, fetch API 
    
        headers: {
        "User-Agent": "CowWeatherStudentProject/1.0 rosemc867@gmail.com"                 //Header required for YR API data 
        },
    }
    );

    const json = await response.json();         //.json open response body & convert to JS object.
    
    res.json(json);                             //Send data back to browser 
    }                                           
   
    catch (error) {                         //Catch error 
    console.log(error);
    };
});

app.listen(port)                                //Start server