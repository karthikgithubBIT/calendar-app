import dayjs from "dayjs";
import { useEffect, useState } from "react";
import DayCell from "./DayCell";
import "./Calendar.css";

function Calendar({ month }) {
  const [weeks, setWeeks] = useState([]);

  useEffect(() => {
    const startOfMonth = month.startOf("month");
    const endOfMonth = month.endOf("month");
    const startDate = startOfMonth.startOf("week");
    const endDate = endOfMonth.endOf("week");

    const days = [];
    let currentDay = startDate;

    while (currentDay.isBefore(endDate) || currentDay.isSame(endDate, "day")) {
      days.push(currentDay);
      currentDay = currentDay.add(1, "day");
    }

    const tempWeeks = [];
    for (let i = 0; i < days.length; i += 7) {
      tempWeeks.push(days.slice(i, i + 7));
    }

    setWeeks(tempWeeks);
  }, [month]);

  return (
    <div className="cal-container">
      <table className="cal-table">
        <thead>
          <tr>
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <th key={d}>{d}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, i) => (
            <tr key={i}>
              {week.map((day, j) => {
                const isOtherMonth = day.month() !== month.month();
                const isToday = dayjs().isSame(day, "day");
                return (
                  <td
                    key={j}
                    className={`${isOtherMonth ? "other-month" : ""} ${
                      isToday ? "today-cell" : ""
                    }`}
                  >
                    <DayCell day={day} />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Calendar;
