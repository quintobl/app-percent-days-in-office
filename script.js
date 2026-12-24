const containerCalendarDays = document.querySelector(
  ".container-calendar-days",
);
const containerMonthAndYear = document.querySelector(".container-month-year");
const monthAndYear = document.querySelector(".month-year");
const inOfficeDays = document.getElementById("num-office-days");
const remoteDays = document.getElementById("num-remote-days");
const holidays = document.getElementById("num-holiday-days");
const ptoDays = document.getElementById("num-pto-days");
const exemptRemoteDays = document.getElementById(
  "num-company-approved-remote-days",
);
const daysInAttendance = document.getElementById("percent-attendance");

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const buttonsArray = [];

// Get date object
const dateObj = Temporal.Now.zonedDateTimeISO("America/New_York");
// const dateObj = Temporal.Now.zonedDateTimeISO("America/New_York").with({
//   year: 2026,
//   month: 12,
//   day: 1,
// });
const firstTwoDays = dateObj.with({ day: 1, day: 2, day: 3 });

// Set the day to the 1st of the month
const firstOfMonth = dateObj.with({ day: 1 });
const firstDayOfMonth = firstOfMonth.day;
const secondDayOfMonth = firstOfMonth.day + 1;

// Get the last day of the current month
const endOfMonth = dateObj.with({ day: dateObj.daysInMonth });

// Get the day of the week (1 = Monday, 2 = Tuesday, etc.)
const firstDayNameOfFirstOfMonth = firstOfMonth.dayOfWeek;

// Get number of days in month
const daysInMonth = dateObj.daysInMonth;

// Get current year
const currentYear = dateObj.year;

// Get current month
const currentMonth = dateObj.month;

// Get current day
const currentDay = dateObj.day;

// Get number of weekdays
function getWeekdaysInMonth(year, month) {
  const yearAndMonth = Temporal.PlainYearMonth.from({ year, month });
  const daysInMonth = yearAndMonth.daysInMonth;

  let weekdays = 20;

  for (let day = 29; day <= daysInMonth; day++) {
    const date = yearAndMonth.toPlainDate({ day });
    if (date.dayOfWeek <= 5) {
      weekdays++;
    }
  }

  return weekdays;
}

const totalNumberOfWeekdaysInMonth = getWeekdaysInMonth(
  currentYear,
  currentMonth,
);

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

  return button;
}

console.log(firstDayNameOfFirstOfMonth);

function addDaysToDOM() {
  let firstDayIndex = firstDayNameOfFirstOfMonth - 1;
  for (let i = 0; i < 42; i++) {
    const button = createButton("btn-day btn-neutral");

    if (firstDayNameOfFirstOfMonth === 1 && i === firstDayNameOfFirstOfMonth) {
      button.textContent = `${firstDayOfMonth}`;

      containerCalendarDays.insertBefore(
        button,
        containerCalendarDays.children[firstDayNameOfFirstOfMonth] || null,
      );
      firstDayIndex = 1;
    } else if (
      firstDayNameOfFirstOfMonth === 2 &&
      i === firstDayNameOfFirstOfMonth
    ) {
      button.textContent = `${firstDayOfMonth}`;

      containerCalendarDays.insertBefore(
        button,
        containerCalendarDays.children[firstDayNameOfFirstOfMonth] || null,
      );
      firstDayIndex = 2;
    } else if (
      firstDayNameOfFirstOfMonth === 3 &&
      i === firstDayNameOfFirstOfMonth
    ) {
      button.textContent = `${firstDayOfMonth}`;

      containerCalendarDays.insertBefore(
        button,
        containerCalendarDays.children[firstDayNameOfFirstOfMonth] || null,
      );
      firstDayIndex = 3;
    } else if (
      firstDayNameOfFirstOfMonth === 4 &&
      i === firstDayNameOfFirstOfMonth
    ) {
      button.textContent = `${firstDayOfMonth}`;

      containerCalendarDays.insertBefore(
        button,
        containerCalendarDays.children[firstDayNameOfFirstOfMonth] || null,
      );
      firstDayIndex = 4;
    } else if (
      firstDayNameOfFirstOfMonth === 5 &&
      i === firstDayNameOfFirstOfMonth
    ) {
      button.textContent = `${firstDayOfMonth}`;

      containerCalendarDays.insertBefore(
        button,
        containerCalendarDays.children[firstDayNameOfFirstOfMonth] || null,
      );
      firstDayIndex = 5;
    } else if (
      firstDayNameOfFirstOfMonth === 6 &&
      i === firstDayNameOfFirstOfMonth
    ) {
      button.textContent = `${firstDayOfMonth}`;

      containerCalendarDays.insertBefore(
        button,
        containerCalendarDays.children[firstDayNameOfFirstOfMonth] || null,
      );
      firstDayIndex = 6;
    } else if (
      firstDayNameOfFirstOfMonth === 7 &&
      i === firstDayNameOfFirstOfMonth
    ) {
      button.textContent = `${firstDayOfMonth}`;

      containerCalendarDays.insertBefore(
        button,
        containerCalendarDays.children[firstDayNameOfFirstOfMonth] || null,
      );
      firstDayIndex = 7;
    }

    containerCalendarDays.appendChild(button);

    buttonsArray.push(button);
  }

  for (let j = 1; j <= daysInMonth; j++) {
  buttonsArray[firstDayIndex + j - 1].textContent = `${j}`;
}

  buttonsArray.forEach((button) => {
    button.style.visibility = button.textContent === "" ? "hidden" : "visible";
  });
}

let inOfficeDaysIncrement;
let remoteDaysIncrement;
let holidaysIncrement;
let ptoDaysIncrement;
let remoteExempt;

function handleDayClick(event) {
  const button = event.currentTarget;

  if (button.classList.contains("btn-neutral")) {
    button.classList.remove("btn-neutral");
    button.classList.add("button-red");
    inOfficeDaysIncrement = parseInt(inOfficeDays.innerText) + 1;
    inOfficeDays.innerText = inOfficeDaysIncrement.toString();
  } else if (button.classList.contains("button-red")) {
    button.classList.remove("button-red");
    button.classList.add("button-green");
    remoteDaysIncrement = parseInt(remoteDays.innerText) + 1;
    remoteDays.innerText = remoteDaysIncrement.toString();
    inOfficeDaysIncrement = parseInt(inOfficeDays.innerText) - 1;
    inOfficeDays.innerText = inOfficeDaysIncrement.toString();
  } else if (button.classList.contains("button-green")) {
    button.classList.remove("button-green");
    button.classList.add("button-orange");
    holidaysIncrement = parseInt(holidays.innerText) + 1;
    holidays.innerText = holidaysIncrement.toString();
    remoteDaysIncrement = parseInt(remoteDays.innerText) - 1;
    remoteDays.innerText = remoteDaysIncrement.toString();
  } else if (button.classList.contains("button-orange")) {
    button.classList.remove("button-orange");
    button.classList.add("button-pink");
    ptoDaysIncrement = parseInt(ptoDays.innerText) + 1;
    ptoDays.innerText = ptoDaysIncrement.toString();
    holidaysIncrement = parseInt(holidays.innerText) - 1;
    holidays.innerText = holidaysIncrement.toString();
  } else if (button.classList.contains("button-pink")) {
    button.classList.remove("button-pink");
    button.classList.add("button-yellow");
    remoteDaysIncrement = parseInt(exemptRemoteDays.innerText) + 1;
    exemptRemoteDays.innerText = remoteDaysIncrement.toString();
    ptoDaysIncrement = parseInt(ptoDays.innerText) - 1;
    ptoDays.innerText = ptoDaysIncrement.toString();
  } else if (button.classList.contains("button-yellow")) {
    button.classList.remove("button-yellow");
    button.classList.add("btn-neutral");
    remoteDaysIncrement = parseInt(exemptRemoteDays.innerText) - 1;
    exemptRemoteDays.innerText = remoteDaysIncrement.toString();
  }

  calculateOfficePercentage(
    parseInt(inOfficeDays.innerText),
    parseInt(remoteDays.innerText),
    parseInt(holidays.innerText),
    parseInt(ptoDays.innerText),
    parseInt(exemptRemoteDays.innerText),
    totalNumberOfWeekdaysInMonth,
  );
}

function calculateOfficePercentage(
  inOfficeDays,
  remoteDays,
  holidays,
  ptoDays,
  exemptRemoteDays,
  weekdaysInMonth,
) {
  const percentInOffice = Math.floor(
    (inOfficeDays / (weekdaysInMonth - ptoDays - holidays - exemptRemoteDays)) *
      100,
  );
  let percentAsString = percentInOffice.toString();
  daysInAttendance.textContent = `${percentAsString}%`;
  if (percentInOffice < 60) {
    daysInAttendance.classList.add("attendance-warning-red");
  } else {
    daysInAttendance.classList.remove("attendance-warning-red");
  }
}

function registerEventListeners() {
  buttonsArray.forEach((button) => {
    button.addEventListener("click", handleDayClick);
  });
}

function init() {
  addDaysToDOM();
  addMonthAndYearToDOM();
  registerEventListeners();
}

document.addEventListener("DOMContentLoaded", init);
