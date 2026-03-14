import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function List() {

  const navigate = useNavigate();

  // store employees from API
  const [employees, setEmployees] = useState([]);

  // scroll state
  const [scrollTop, setScrollTop] = useState(0);

  // virtualization settings
  const rowHeight = 40;
  const containerHeight = 400;

  useEffect(() => {

    // protect route
    const loggedIn = localStorage.getItem("loggedIn");

    if (!loggedIn) {
      navigate("/");
    }

    // fetch employee data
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

  console.log("API response:", data);

  if (data.TABLE_DATA && data.TABLE_DATA.data) {
    setEmployees(data.TABLE_DATA.data);
  } else {
    setEmployees([]);
  }

});

  }, []);

  // virtualization math
  const startIndex = Math.floor(scrollTop / rowHeight);
  const visibleCount = Math.ceil(containerHeight / rowHeight);
  const endIndex = startIndex + visibleCount;

const visibleEmployees = employees ? employees.slice(startIndex, endIndex) : [];
  return (

    <div>

      <h1>Employee List</h1>
      <p>Total employees: {employees.length}</p>

      <div
        style={{ height: "400px", overflow: "auto" }}
        onScroll={(e) => setScrollTop(e.target.scrollTop)}
      >

        <div style={{ height: employees.length * rowHeight }}>

          <div style={{ transform: `translateY(${startIndex * rowHeight}px)` }}>

            {visibleEmployees.map((emp, index) => {

  console.log(emp);

  return (
            <div
          key={index}
          style={{
            height: "40px",
            borderBottom: "1px solid #ccc",
            padding: "8px",
            cursor: "pointer"
          }}
          onClick={() => navigate(`/details/${startIndex + index}`)}
        >
          {emp[0]}
        </div>
          );

        })}


          </div>

        </div>

      </div>

    </div>

  );
}

export default List;