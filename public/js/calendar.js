// =======================
// CALENDAR
// =======================
let dayIndex = 0;                                                       //Stores: Which day are we starting from
let dailyForecasts = [];                                                //Stores: Filtered list of days:
let currentFarm;                                                        //Stores: Farm location

export const getCalendar = (farm) => {                                  //FUNCTION: Gets backend data , filters , & alerts 
  currentFarm = farm;
  fetch(`/weather?lat=${farm.lat}&lon=${farm.lon}`)
    .then((response) => response.json())                                    
    .then((json) => {                                           
      console.log(json.properties.timeseries);                              //testing only 

      const calContainer = document.querySelector("#calContainer");         // 1) Resets cards to "" to prevent double up, required for save/next/previous buttons. 
      calContainer.innerHTML = "";

      const alertC = json.properties.timeseries.filter(                     // 2) Filters all times in a 24h period for the alert
        (forecast) =>
          forecast.time.includes("00:00:00") ||
          forecast.time.includes("06:00:00") ||
          forecast.time.includes("12:00:00") ||
          forecast.time.includes("18:00:00"),
      );

      dailyForecasts = json.properties.timeseries.filter((forecast) =>      // 4) Filters one time so it can be connected to a card. 
        forecast.time.includes("18:00:00"),
      );

      const weekForecasts = dailyForecasts.slice(dayIndex, dayIndex + 7);   // 4.1) Filter above array, starts at dayIndex and ends before dayIndex + 7.

      for (const parameter of weekForecasts) {                              //Goes through each item & calls the array 
        functTemp(parameter, alertC);
      }
    })

    .catch((error) => {
      console.error(error);
    });
};

const functTemp = (parameter, alertC) => {                          //Function: Clone
  const calClone = document
    .getElementById("calendarTemp")
    .content
    .cloneNode(true);

  const dateText = parameter.time.slice(0, 10);                     // 1) Remove Z: slices parameter array  2026-07-07
  const date = new Date(dateText + "T00:00:00");                            // Add T00:00:00  & create a JS 'new Date' object to use .toLocaleDateString

  calClone.querySelector("#dayName").innerText =                    // 2) Display the date. Show Monday..
    date.toLocaleDateString("en-NZ", {
      weekday: "long",
    });

  calClone.querySelector("#dayMonth").innerText =                           //Show date + month
    date.toLocaleDateString("en-NZ", {
      day: "numeric",
      month: "long",
    });                     

  const dayAlerts = alertC.filter((forecast) =>                     // 4) Calculate alert 
    forecast.time.startsWith(dateText),                                     // place alert into matching date card. AlerC 2026-07-07T00:00:00Z  starts with dateText (filtered) 2026-07-08
  );

  const totalRainfall = dayAlerts.reduce((total, forecast) => {             //reduce daily values into 'total' (what you have added so far)
    const rainfall =
      forecast.data.next_6_hours?.details?.precipitation_amount ?? 0;       //from the forecast data, send only the rainfall 

    return total + rainfall;                                                //add to running daily total 
  }, 0);

  const calendarText = calClone.querySelector("#calendarText");             //find alert text 

  if (totalRainfall > 5) {
    calendarText.textContent = `⚠ Rain expected: ${totalRainfall.toFixed(1)}mm`;       //show alert fixed to 1 decimal 
  } else {
    calendarText.textContent = "";
  }

  document                                                          // 5) apendChild clone
    .querySelector("#calContainer")
    .appendChild(calClone);
};

document.querySelector("#nextWeek").addEventListener("click", () => {       //Addtional button: if there's more than 7 cards, move to the next
  if (dayIndex + 7 < dailyForecasts.length) {
    dayIndex++;
    getCalendar(currentFarm);
  }
});

document.querySelector("#prevWeek").addEventListener("click", () => {        //Additional Button: if dayIndex > 0, move back 1.
  if (dayIndex > 0) {
    dayIndex--;
    getCalendar(currentFarm);
  }
});
