import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from "@mui/material";
import "./InfoBox.css"
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';


export default function InfoBox({info}){
  const INIT_URL = "https://images.unsplash.com/photo-1672226405717-697c84f48f9e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let COLD_URL="https://plus.unsplash.com/premium_photo-1670604649107-a0171e5f1bd0?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let HOT_URL="https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  let RAIN_URL="https://images.unsplash.com/photo-1563389843516-4a7b39dce10d?q=80&w=1100&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  
    return (
        <div className="InfoBox" >
            <p style={{ color: "#1976d2", margin: "15px", fontSize: "1.5rem" }}>
        <b>
          <u>Location</u>:- {info.city}
        </b>
      </p>
           <div className='cardContainer'>
           <Card sx={{ maxWidth: 345 }}>
            <CardActionArea>
              <CardMedia
                sx={{ height: 140 }}
                image={
                  info.humidity>80
                  ? RAIN_URL
                  :info.temp > 23
                  ? HOT_URL
                  : COLD_URL
                }
               alt="weather"
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    {info.weather}&nbsp;
                {info.humidity >= 70 ? (
                  <ThunderstormIcon />
                ) : info.temp > 25 ? (
                  <WbSunnyIcon />
                ) : (
                  <AcUnitIcon />
                )}
                </Typography>
                <Typography variant="body2" color="text.secondary" component={"span"}>
                  <p>Temperature = {info.temp}&deg;C</p>
                  <p>Min Temp = {info.tempMin}&deg;C</p>
                  <p>Max Temp = {info.tempMax}&deg;C</p>
                  <p>Humidity = {info.humidity}</p>
                  <p>The weather can be described as <i>{info.weather}</i>  and feels like {info.feelsLike}&deg;C</p>
                </Typography>
              </CardContent>
            </CardActionArea>
            </Card>
            </div>
        </div>
    );
}