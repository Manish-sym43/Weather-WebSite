const apikey = "847cb57797a596e8adf3574f9fdcf83e";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";


const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city){
    const response = await fetch(apiUrl + city + `&appid=${apikey}`);
    var data = await response.json();

    // console.log(data);
    if (data.cod == "404") {
        document.querySelector(".city").innerHTML = "City Not Found!";
        document.querySelector(".temp").innerHTML = "-";
        document.querySelector(".humidity").innerHTML = "-";
        document.querySelector(".wind").innerHTML = "-";
        weatherIcon.src = "";
        return alert("you Entered wrong city");
    };

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "&#8451;";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "Km/h";

    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "images/clouds.png";
    }else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "images/clear.png";
    }
    else if(data.weather[0].main == "Mist"){
        weatherIcon.src = "images/mist.png";
    }
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "images/rain.png";
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "images/drizzle.png";
    }

    document.querySelector(".weather").style.display="block";

};

searchBtn.addEventListener("click", () =>{
    checkWeather(searchBox.value);
});



