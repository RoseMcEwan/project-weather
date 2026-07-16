
export const saveFarmFunct = (farm) => {
  farm.name = document.getElementById("farmName").value;

  farm.lat = Number(document.getElementById("lat").value);          

  farm.lon = Number(document.getElementById("lon").value);
};