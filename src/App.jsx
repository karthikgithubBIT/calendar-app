import dayjs from "dayjs";
import { useState } from "react";
import Calendar from "./components/Calendar";
import Header from "./components/Header";

function App() {
  // Store the active month (Starts with today)
  const [currMonth, setCurrMonth] = useState(dayjs());
 

  //Handle for month navigation
  const handlePrevMonth = () => setCurrMonth(currMonth.subtract(1, "month"));
  const handleNextMonth = () => setCurrMonth(currMonth.add(1, "month"));

  return (
    <div style={{ maxWidth: "800px", margin: "auto", padding: "1rem" }}>
      <h2 style={{ textAlign: "center" }}>Event Calendar</h2>
      <Header
        month={currMonth}
        prevMonth={handlePrevMonth}
        nextMonth={handleNextMonth}
      />
      <Calendar
        month={currMonth}
      />
    </div>
  );
}

export default App;
