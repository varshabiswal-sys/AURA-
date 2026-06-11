console.log("Weather connected");


const GEO_URL =
"https://geocoding-api.open-meteo.com/v1/search";


const WEATHER_URL =
"https://api.open-meteo.com/v1/forecast";




let cityInput =
document.querySelector("#cityInput");


let weatherButton =
document.querySelector("#weatherBtn");


let weatherResult =
document.querySelector("#weatherResult");





weatherButton.addEventListener(
"click",
function(){

    getWeather();

}

);





async function getWeather(){


try{


let city =
cityInput.value;



weatherResult.innerHTML =
"Loading weather...";




// CITY → LATITUDE LONGITUDE


let geoResponse =
await fetch(

`${GEO_URL}?name=${city}&count=1`

);



let geoData =
await geoResponse.json();




console.log(
"LOCATION",
geoData
);




let latitude =
geoData.results[0].latitude;


let longitude =
geoData.results[0].longitude;






// LAT LONG → WEATHER



let weatherResponse =
await fetch(

`${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true`

);




let weatherData =
await weatherResponse.json();





console.log(
"WEATHER",
weatherData
);






weatherResult.innerHTML = `


<h2>

${city}

</h2>


<p>

Temperature :

${weatherData.current_weather.temperature}

°C

</p>


<p>

Wind Speed :

${weatherData.current_weather.windspeed}

km/h

</p>


<p>

Weather Code :

${weatherData.current_weather.weathercode}

</p>


`;




}


catch(error){


console.log(error);


weatherResult.innerHTML =
"Weather failed";


}


}