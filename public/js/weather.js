// =======================
// Weather
// =======================

let weatherChart;

export const weatherFunct = async (farm) => {

document.querySelector("#farmNameWeather").textContent = farm.name;         //Display farm name 

try {
const response = await
  fetch(`/weather?lat=${farm.lat}&lon=${farm.lon}`);                         //Fetches backend data using farm lat and long

if (!response.ok) { 
    throw new Error(`Request failed with status ${response.status}`); 
}

const json = await response.json();

      const forecasts = json.properties.timeseries.filter(                  // 1) filters time 
        (forecast) =>
          forecast.time.includes("00:00:00") ||
          forecast.time.includes("06:00:00") ||
          forecast.time.includes("12:00:00") ||
          forecast.time.includes("18:00:00"),
      );

const labels = forecasts.map((forecast) => {                                // 2) map the forecast array and change it: time, day and hour
  const time = forecast.time;                                                     
  const day = time.slice(5, 10);
  const hour = time.slice(11, 16);

  return `${day} ${hour}`;                                                          //combine day and hour 
});

      const rainfall = forecasts.map(                                       // 3) map forecast array and get precipitation amount 
        (forecast) =>
          forecast.data.next_6_hours?.details?.precipitation_amount ?? 0,
      );

      const windSpeed = forecasts.map(                                      // 4) map forecast array and get wind speed 
        (forecast) => forecast.data.instant.details.wind_speed,
      );

      const chartArea = document.querySelector("#weatherChart");            // 5) querySelector weather chart 

console.log(labels);                                                                //testing only 
console.log(rainfall);

      if (weatherChart) {                                                   //reset chart 
        weatherChart.destroy();
      }

      weatherChart = new Chart(chartArea, {
        data: {
          labels: labels,
          datasets: [
            {
              type: "bar",
              label: "Rainfall mm",
              data: rainfall,
              backgroundColor: "#4dabf7",
              order: 3,
            },
            {
              type: "line",
              label: "Wind Speed (km/h)",
              data: windSpeed,
              borderColor: "rgba(43, 138, 62, 0.4)",
              backgroundColor: "rgba(43, 138, 62, 0.4)",
              tension: 0.4,
              order: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              grid: {
                color: "#f3f3f3",
              },
            },
            y: {
              grid: {
                color: "#f3f3f3",
              },
            },
          },
      },
    });

} catch(error){
      console.error(error);
    }
};