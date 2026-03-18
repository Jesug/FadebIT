import React, { useState, useEffect } from "react";
import "./RequestDemo.css";

const RequestDemo = () => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [step, setStep] = useState("calendar");
  const [result, setResult] = useState("");

  // Cookie settings state
  const [showCookies, setShowCookies] = useState(false);
  const [cookiePrefs, setCookiePrefs] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  // Load preferences from localStorage and show modal on first visit
  useEffect(() => {
    const savedPrefs = localStorage.getItem("cookiePreferences");
    if (savedPrefs) {
      setCookiePrefs(JSON.parse(savedPrefs));
    } else {
      // First visit — show the cookie modal
      setShowCookies(true);
    }
  }, []);

  const handleCookieChange = (key) => {
    if (key === "necessary") return; // always enabled
    setCookiePrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const saveCookiePrefs = () => {
    localStorage.setItem("cookiePreferences", JSON.stringify(cookiePrefs));
    setShowCookies(false);
  };

  // Time slots generation
  const generateTimes = () => {
    const times = [];
    for (let hour = 10; hour <= 20; hour++) {
      for (let minute of [0, 30]) {
        if (hour === 20 && minute > 0) continue;
        const time = `${hour.toString().padStart(2, "0")}:${minute
          .toString()
          .padStart(2, "0")}`;
        times.push(time);
      }
    }
    return times;
  };
  const times = generateTimes();

  const publicHolidays = ["2025-01-01", "2025-04-18", "2025-05-01", "2025-12-25"];

  const isWeekend = (date) => [0, 6].includes(date.getDay());
  const isHoliday = (date) => publicHolidays.includes(date.toISOString().split("T")[0]);

  const getCalendarDays = (year, month) => {
    const days = [];
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startOffset = (firstDay.getDay() + 6) % 7;
    for (let i = 0; i < startOffset; i++) days.push(null);
    for (let d = 1; d <= lastDay.getDate(); d++)
      days.push(new Date(year, month, d));
    return days;
  };

  const handleDateSelect = (day) => {
    if (day && day >= today && !isWeekend(day) && !isHoliday(day)) {
      setSelectedDate(day);
      setStep("time");
      setSelectedTime(null);
    }
  };

  const handleNextMonth = () => {
    const nextMonth = new Date(currentYear, currentMonth + 1);
    setCurrentMonth(nextMonth.getMonth());
    setCurrentYear(nextMonth.getFullYear());
  };

  const handlePrevMonth = () => {
    const prevMonth = new Date(currentYear, currentMonth - 1);
    const now = new Date();
    if (
      prevMonth.getFullYear() < now.getFullYear() ||
      (prevMonth.getFullYear() === now.getFullYear() &&
        prevMonth.getMonth() < now.getMonth())
    )
      return;
    setCurrentMonth(prevMonth.getMonth());
    setCurrentYear(prevMonth.getFullYear());
  };

  const handleNext = () => setStep("form");
  const handleBack = () => {
    if (step === "time") setStep("calendar");
    else if (step === "form") setStep("time");
  };

  const daysInCalendar = getCalendarDays(currentYear, currentMonth);
  const monthName = new Date(currentYear, currentMonth).toLocaleString("default", {
    month: "long",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult("Sending...");
    const formData = new FormData(e.target);
    formData.append("access_key", "12f786fc-baec-485a-8832-22ab247aebe9");
    formData.append("selected_date", selectedDate?.toDateString() || "");
    formData.append("selected_time", selectedTime || "");
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });
    const data = await response.json();

    if (data.success) {
      setResult("✅ Meeting scheduled successfully!");
      e.target.reset();
      setTimeout(() => {
        setResult("");
        setSelectedDate(null);
        setSelectedTime(null);
        setStep("calendar");
      }, 3000);
    } else {
      setResult("❌ Something went wrong. Please try again.");
    }
  };

  return (
    <div className="request-demo-container">
      <div className="meeting-left">
        {step !== "calendar" && (
          <div className="back-arrow" onClick={handleBack}>←</div>
        )}
        <p className="company-name">Mail<br/> FADEB ENGINEERING LIMITED</p>
        <h2 className="meeting-title">30 Minute Meeting</h2>
        <div className="meeting-info">
          <span className="clock-icon">⏱️</span> <span>30 min</span>
        </div>

        <p className="cookie-link" onClick={() => setShowCookies(true)}>
          Cookie settings
        </p>
      </div>

      <div className="meeting-right">
        {step === "calendar" && (
          <>
            <h3>Select a Date &amp; Time</h3>
            <div className="month-nav">
              <button className="arrow-btn" onClick={handlePrevMonth}>‹</button>
              <p>{monthName} {currentYear}</p>
              <button className="arrow-btn" onClick={handleNextMonth}>›</button>
            </div>
            <div className="weekdays">
              <p>MON</p><p>TUE</p><p>WED</p><p>THU</p><p>FRI</p><p>SAT</p><p>SUN</p>
            </div>
            <div className="dates-grid">
              {daysInCalendar.map((dateObj, i) => {
                if (!dateObj) return <div key={i} className="date-cell empty"></div>;
                const day = dateObj.getDate();
                const disabled = dateObj < today || isWeekend(dateObj) || isHoliday(dateObj);
                const selected = selectedDate && selectedDate.toDateString() === dateObj.toDateString();
                return (
                  <div
                    key={i}
                    className={`date-cell ${!disabled ? "available" : "disabled"} ${selected ? "selected" : ""}`}
                    onClick={() => !disabled && handleDateSelect(dateObj)}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {step === "time" && (
          <div className="time-selection">
            <h3>
              {selectedDate?.toLocaleDateString("default", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </h3>
            <div className="time-options">
              {times.map((time) => (
                <button
                  key={time}
                  className={`time-btn ${selectedTime === time ? "active" : ""}`}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>
            {selectedTime && <button className="next-btn" onClick={handleNext}>Next →</button>}
          </div>
        )}

        {step === "form" && (
          <div className="form-section">
            <h3>Enter Details</h3>
            <form className="details-form" onSubmit={handleSubmit}>
              <label>
                <div>Name <span>*</span></div>
                <input type="text" name="name" required placeholder="Enter your name" />
              </label>
              <label>
                <div>Email <span>*</span></div>
                <input type="email" name="email" required placeholder="Enter your email" />
              </label>
              <label>
                Add Guests
                <input type="text" name="guests" placeholder="Guest emails (optional)" />
              </label>
              <label>
                Please share anything that will help prepare for our meeting.
                <textarea name="message" rows="4" placeholder="Add a note..."></textarea>
              </label>
              <button className="schedule-btn" type="submit">Schedule Event</button>
              {result && <p className="form-status">{result}</p>}
            </form>
          </div>
        )}
      </div>

      {/* 🍪 Cookie Settings Modal */}
      {showCookies && (
        <div className="cookie-modal">
          <div className="cookie-content">
            <h4>Cookie Settings</h4>
            <p>Manage your cookie preferences below:</p>

            <div className="cookie-option">
              <input type="checkbox" checked readOnly />
              <label>Necessary cookies (always enabled)</label>
            </div>

            <div className="cookie-option">
              <input
                type="checkbox"
                checked={cookiePrefs.analytics}
                onChange={() => handleCookieChange("analytics")}
              />
              <label>Analytics cookies</label>
            </div>

            <div className="cookie-option">
              <input
                type="checkbox"
                checked={cookiePrefs.marketing}
                onChange={() => handleCookieChange("marketing")}
              />
              <label>Marketing cookies</label>
            </div>

            <div className="cookie-actions">
              <button onClick={() => setShowCookies(false)}>Cancel</button>
              <button onClick={saveCookiePrefs}>Save Preferences</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestDemo;
