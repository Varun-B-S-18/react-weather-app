const baseUrl =
  "https://api.weatherapi.com/v1/current.json?key=e902fb7e02e84a3bbb361949251910";

export const getWeatherDataForCity = async (city) => {
  const response = await fetch(`${baseUrl}&q=${city}&aqi=yes`);
  return await response.json();
};
export const getWeatherDataForLocation = async (lat, lon) => {
  const response = await fetch(`${baseUrl}&q=${lat},${lon}&aqi=yes`);
  return await response.json();
};
