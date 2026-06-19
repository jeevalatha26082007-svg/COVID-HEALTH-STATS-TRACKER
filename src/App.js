import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/countries")
      .then((res) => res.json())
      .then((data) => setCountries(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">
      <h1>COVID Health Stats Tracker</h1>

      <table>
        <thead>
          <tr>
            <th>Country</th>
            <th>Total Cases</th>
            <th>Recovered</th>
            <th>Deaths</th>
          </tr>
        </thead>

        <tbody>
          {countries.map((country) => (
            <tr key={country.country}>
              <td>{country.country}</td>
              <td>{country.cases}</td>
              <td>{country.recovered}</td>
              <td>{country.deaths}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
