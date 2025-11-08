import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { FaExclamationTriangle, FaRegClock } from "react-icons/fa";
import "./DayCell.css";

function DayCell({ day }) {
  const [events, setEvents] = useState([]);
  const [isSelected, setIsSelected] = useState(false);
  const [bgColor, setBgColor] = useState("");

  useEffect(() => {
    fetch("/events.json")
      .then((res) => res.json())
      .then((data) => {
        const dayEvents = data.filter((ev) =>
          dayjs(ev.date).isSame(day, "day")
        );
        setEvents(dayEvents);
      })
      .catch((err) => console.error("Error loading events:", err));
  }, [day]);

  if (!day || !day.isValid()) return <div className="empty-cell"></div>;

  const isToday = dayjs().isSame(day, "day");
  const isWeekend = day.day() === 0 || day.day() === 6;

  const randomColor = () => {
    const colors = [
      "#93c5fd",
      "#a7f3d0",
      "#f9a8d4",
      "#fde68a",
      "#c4b5fd",
      "#fca5a5",
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const handleClick = () => {
    setIsSelected(!isSelected);
    setBgColor(randomColor());
  };

  const parseTime = (time) => {
    if (!time) return 0;
    const [t, modifier] = time.split(" ");
    let [hours, minutes] = t.split(":").map(Number);
    if (modifier === "PM" && hours !== 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;
    return hours * 60 + (minutes || 0);
  };

  const conflicts = new Set();
  for (let i = 0; i < events.length; i++) {
    const startA = parseTime(events[i]["start-time"]);
    const endA = parseTime(events[i]["end-time"]);
    for (let j = i + 1; j < events.length; j++) {
      const startB = parseTime(events[j]["start-time"]);
      const endB = parseTime(events[j]["end-time"]);
      if (startA < endB && startB < endA) {
        conflicts.add(i);
        conflicts.add(j);
      }
    }
  }

  let cell = "normal-day";
  if (isToday) cell = "today";
  else if (isWeekend) cell = "weekend";

  return (
    <div
      className={`day-cell ${cell} ${isSelected ? "selected" : ""}`}
      style={{ backgroundColor: isSelected ? bgColor : "" }}
      onClick={handleClick}
    >
      <div className={`date-number ${isToday ? "today-circle" : ""}`}>
        {day.date()}
      </div>

      <div className="grid">
        {events.map((ev, index) => {
          const isConflict = conflicts.has(index);
          const color = isConflict ? "#ef4444" : "#60a5fa";

          return (
            <div
              key={index}
              className={`event-badge ${isConflict ? "conflict" : ""}`}
              style={{ backgroundColor: color }}
              title={`${ev.title} - ${ev["start-time"]} to ${ev["end-time"]} (${ev.duration})`}
            >
              {isConflict && <FaExclamationTriangle className="warn-icon" />}
              <FaRegClock className="icon" />
              <div className="info">
                <div className="title">{ev.title}</div>
                <div className="time">
                  {ev["start-time"]} - {ev["end-time"]}
                </div>
                <div className="duration">{ev.duration}</div>
              </div>
            </div>
          );
        })}
      </div>

      {conflicts.size > 0 && (
        <div className="conflict-warning">Conflicting Events</div>
      )}
    </div>
  );
}

export default DayCell;
