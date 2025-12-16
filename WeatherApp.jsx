import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp(){
    let[weatherInfo,setweatherInfo]=useState({
        city:"Wonderland",
        feelslike: 24.84,
        temp:25.05,
        tempMin:25.05,
        tempMax:25.05,
        humidity:47,
        weather:"haze",
    });
    let updateWeather=(newInfo)=>{
        setweatherInfo(newInfo);
    }
    return(  
        <div>
            <h1>Weather App by Delta</h1>
            <SearchBox updateInfo={updateWeather}/>
            <InfoBox info={weatherInfo}/>
        </div>
      )
}