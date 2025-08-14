import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import { useState } from 'react'
import "./WeatherApp.css";

export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo] = useState({
    city:"Wanderland",
    feelsLike:24.84,
    temp: 10.05,
    tempMin:6.05,
    tempMax:25.05,
    humidity:47,
    weather:"haze",

  });

  let updateInfo = (newInfo) =>{
    setWeatherInfo(newInfo);
  };
    return (
    <div >
        <h1 style={{ textAlign: "center", color: "#1976d2" }}>Weather App</h1>
        <SearchBox updateInfo={updateInfo}/> 
       {weatherInfo && <InfoBox info={weatherInfo} />}
      <div className="footer">
        Git Repo:-{" "}
        <a href="https://github.com/Anand-Kumar7" target="_blank">
          Click Here!
        </a>{" "}
        &nbsp;|&nbsp; LinkedIn:-{" "}
        <a
          href="https://www.linkedin.com/in/anand-kumar-4b976424a/"
          target="_blank"
        >
          Click Here!
        </a>
      </div>
    </div>
    )
}