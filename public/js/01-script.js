import { getCalendar } from "./calendar.js";
import { weatherFunct } from "./weather.js";
import { saveFarmFunct } from "./information.js";

const farm = {
  name: "Farm name",
  lat: -43.30108,
  lon: 172.60372,
};


// Load page initially
getCalendar(farm);
weatherFunct(farm);

// transfer data to information.js
document.querySelector("#saveFarmBtn").addEventListener("click", () => {
  saveFarmFunct(farm);

  //Gives data to Calendar & wWather. 
  getCalendar(farm);
  weatherFunct(farm);
});

