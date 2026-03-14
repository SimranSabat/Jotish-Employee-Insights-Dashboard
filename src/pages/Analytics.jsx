import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function Analytics() {

const [employees, setEmployees] = useState([]);

useEffect(() => {
fetch("https://backend.jotish.in/backend_dev/gettabledata.php", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    username: "test",
    password: "123456"
  })
})
  .then(res => res.json())
  .then(data => {

    if (data.TABLE_DATA && data.TABLE_DATA.data) {
      setEmployees(data.TABLE_DATA.data);
    }

  });
}, []);

//salary distribution for the employees

const citySalary = {};

employees.forEach(emp => {
const city = emp[2];

const salary = parseInt(emp[5].replace(/[$,]/g, ""));

if (!citySalary[city]) citySalary[city] = 0;

citySalary[city] += salary;
});

const cities = Object.keys(citySalary);

const maxSalary = Math.max(...Object.values(citySalary), 1);

const chartHeight = 200;

// city coordinated for maps

const cityCoords = {
"San Francisco": [37.7749, -122.4194],
"New York": [40.7128, -74.0060],
"Tokyo": [35.6762, 139.6503],
"Edinburgh": [55.9533, -3.1883],
"London": [51.5074, -0.1278],
"Sydney": [-33.8688, 151.2093]
};

const uniqueCities = [...new Set(employees.map(emp => emp[2]))];

return (
<div style={{ padding: "20px" }}>

  <h1>Salary Distribution by City</h1>

  <svg width="600" height="250">

    {cities.map((city, index) => {

      const salary = citySalary[city];

      const barHeight = (salary / maxSalary) * chartHeight;

      return (

        <g key={city}>

          <rect
            x={index * 100 + 40}
            y={chartHeight - barHeight}
            width="60"
            height={barHeight}
            fill="Pink"
          />

          <text
            x={index * 100 + 70}
            y={chartHeight + 20}
            textAnchor="middle"
            fontSize="18"
          >
            {city}
          </text>

        </g>

      );

    })}

  </svg>

  <h1 style={{ marginTop: "40px" }}>City Map</h1>

  <MapContainer
    center={[20, 0]}
    zoom={2}
    style={{ height: "400px", width: "600px" }}
  >

    <TileLayer
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />

    {uniqueCities.map(city => {

      const coords = cityCoords[city];

      if (!coords) return null;

      return (

        <Marker key={city} position={coords}>

          <Popup>{city}</Popup>

        </Marker>

      );

    })}

  </MapContainer>

</div>
);

}

export default Analytics;
