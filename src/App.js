import "./App.css";
import Card from "./components/Card";
import Button from "./components/Button";
import Input from "./components/Input";
import { useWeather, WeatherProvider } from "./context/Weather";
import React, { useEffect } from "react";
function App() {
  const weather = useWeather();
  console.log(weather);

  useEffect(() => {
    // Get current location here
    weather.fetchCurrentUserLocationData();
  }, []);
  return (
    <div className="App">
      <h1>Weather Forecast</h1>
      <Input />
      <Button onClick={weather.fetchData} value="Search" />
      <Card />
      <Button value="Refresh" />
    </div>
  );
}

export default App;
