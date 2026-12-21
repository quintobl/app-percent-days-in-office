const containerCalendarDays = document.querySelector(
  ".container-calendar-days",
);
const containerMonthAndYear = document.querySelector(".container-month-year");
const monthAndYear = document.querySelector(".month-year");

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Get date object
const dateObj = Temporal.Now.zonedDateTimeISO("America/New_York");

// Set the day to the 1st of the month
const firstOfMonth = dateObj.with({ day: 1 });
const firstDayOfMonth = firstOfMonth.day;
console.log(firstDayOfMonth);

// Get the last day of the current month
const endOfMonth = dateObj.with({ day: dateObj.daysInMonth });

// Get the day of the week (1 = Monday, 2 = Tuesday, etc.)
const firstDayNameOfFirstOfMonth = firstOfMonth.dayOfWeek;
console.log(firstDayNameOfFirstOfMonth);

// Get number of days in month
const daysInMonth = dateObj.daysInMonth;

// Get current year
const currentYear = dateObj.year;

// Get current month
const currentMonth = dateObj.month;

// Get current day
const currentDay = dateObj.day;

function convertMonthValueToName() {
  let month = currentMonth;
  let monthHeader;
  switch (month) {
    case 1:
      monthHeader = "January";
      break;
    case 2:
      monthHeader = "February";
      break;
    case 3:
      monthHeader = "March";
      break;
    case 4:
      monthHeader = "April";
      break;
    case 5:
      monthHeader = "May";
      break;
    case 6:
      monthHeader = "June";
      break;
    case 7:
      monthHeader = "July";
      break;
    case 8:
      monthHeader = "August";
      break;
    case 9:
      monthHeader = "September";
      break;
    case 10:
      monthHeader = "October";
      break;
    case 11:
      monthHeader = "November";
      break;
    case 12:
      monthHeader = "December";
      break;
  }

  return monthHeader;
}

convertMonthValueToName();

function addMonthAndYearToDOM() {
  const month = convertMonthValueToName();
  const year = currentYear;
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(`${month} ${year}`));
  div.className = "month-year";

  containerMonthAndYear.appendChild(div);
}

function createButton(classes) {
  const button = document.createElement("button");
  button.className = classes;
  button.appendChild(document.createTextNode(`${firstDayOfMonth}`));
  return button;
}

function addDaysToDOM() {
  for (i = 0; i < 42; i++) {
    const button = createButton("btn-day");

    containerCalendarDays.appendChild(button);
  }
}

document.addEventListener("DOMContentLoaded", addDaysToDOM);
document.addEventListener("DOMContentLoaded", addMonthAndYearToDOM);
