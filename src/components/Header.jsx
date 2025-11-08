import React from "react";
import {FaChevronLeft, FaChevronRight, FaCalendarAlt} from 'react-icons/fa';

function Header({ month, prevMonth, nextMonth }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "1rem",
        alignItems: "center",
      }}
    >
      <button onClick={prevMonth} style={{ fontSize: "18px" }}>
        <FaChevronLeft />
      </button>
      <h2>{month.format("MMMM YYYY")}</h2>
      <button onClick={nextMonth} style={{ fontSize: "18px" }}>
        <FaChevronRight/>
      </button>
    </div>
  );
}

export default Header;
