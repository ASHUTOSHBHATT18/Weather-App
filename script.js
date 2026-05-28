let inputBox=document.querySelector(".input-box");
let searchbtn=document.querySelector("#searchBtn") ;
let weatherimg=document.querySelector(".weather-img") 
let temp=document.querySelector(".temperature"); 
let desc=document.querySelector(".desc");
let humidity=document.querySelector("#humidity");
let windSpeed=document.querySelector("#wind-speed");
let location_not_found=document.querySelector(".location-not-found");
let weatherbody=document.querySelector(".weather-body");

async function checkWeather(city){
    const api_key="5e833ad1309ebeb61026ff882eaefa8f";
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;

    location_not_found.style.display ="none";

    const response=await fetch(url);
    const data=await response.json();
    if(data.cod==="404"){
        location_not_found.style.display ="flex";
        weatherbody.style.display ="none";
        return;
    }
    weatherbody.style.display ="flex";
    temp.innerHTML=`${Math.round(data.main.temp-273.15)}°C`;
    desc.innerHTML=`${data.weather[0].description}`;
    humidity.innerHTML=`${data.main.humidity}%`;
    windSpeed.innerHTML=`${data.wind.speed}Km/h`;

    if(data.weather[0].main==="Clouds"){
        weatherimg.src="/asset/cloud.png"
    }
    else if(data.weather[0].main==="Clear"){
        weatherimg.src="/asset/clear.png"
    }
    else if(data.weather[0].main==="Rain"){
        weatherimg.src="/asset/rain.png"
    }
    else if(data.weather[0].main==="Mist"){
        weatherimg.src="/asset/mist.png"
    }
    else if(data.weather[0].main==="Snow"){
        weatherimg.src="/asset/snow.png"
    }
   

}
searchbtn.addEventListener("click",()=>{
    checkWeather(inputBox.value);
})