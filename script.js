// Select DOM elements for calendar and attendance statistics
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

// Array to store references to all day buttons in the calendar
const buttonsArray = [];

// Get date object
const dateObj = Temporal.Now.zonedDateTimeISO("America/New_York");

// Temporary code for testing specific dates
// const dateObj = Temporal.Now.zonedDateTimeISO("America/New_York").with({
//   year: 2026,
//   month: 12,
//   day: 1,
// });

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

// Store each month's selections under a separate key.
const storageKey = `office-attendance-${currentYear}-${String(currentMonth).padStart(2, "0")}`;

// Map the existing button classes to their corresponding counters
const attendanceCounters = {
  "button-red": inOfficeDays,
  "button-green": remoteDays,
  "button-orange": holidays,
  "button-pink": ptoDays,
  "button-yellow": exemptRemoteDays,
};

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

// Get the total number of weekdays in the current month
const totalNumberOfWeekdaysInMonth = getWeekdaysInMonth(
  currentYear,
  currentMonth,
);

// Convert the numeric month value to its corresponding name for display purposes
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

// Add the month and year to the DOM
//convertMonthValueToName();

// Function to add the month and year to the DOM
function addMonthAndYearToDOM() {
  const month = convertMonthValueToName();
  const year = currentYear;
  const div = document.createElement("div");

  div.appendChild(document.createTextNode(`${month} ${year}`));
  div.className = "month-year";

  containerMonthAndYear.appendChild(div);
}

// Function to create a button element with specified classes
function createButton(classes) {
  const button = document.createElement("button");
  button.className = classes;

  return button;
}

// Function to add day buttons to the DOM
function addDaysToDOM() {

  let firstDayIndex = firstDayNameOfFirstOfMonth - 1;

  // Loop through all potential day slots in the calendar (6 weeks x 7 days = 42)
  for (let i = 0; i < 42; i++) {

    // Calculate the index of the first day of the month in the calendar grid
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

    // Append the button to the container if it hasn't been inserted before
    containerCalendarDays.appendChild(button);

    buttonsArray.push(button);
  }

  // Populate the day buttons with the correct day numbers
  for (let j = 1; j <= daysInMonth; j++) {
    buttonsArray[firstDayIndex + j - 1].textContent = `${j}`;
  }

  // Hide buttons that do not correspond to any day in the current month
  buttonsArray.forEach((button) => {
    button.style.visibility = button.textContent === "" ? "hidden" : "visible";
  });
}

let inOfficeDaysIncrement;
let remoteDaysIncrement;
let holidaysIncrement;
let ptoDaysIncrement;
let remoteExempt;

// Handle the click event for each day button and update the corresponding counters
function handleDayClick(event) {
  event.preventDefault();

  const button = event.currentTarget;

  if (button.textContent === "") return;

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

  updateOfficePercentage();
  saveCalendarToStorage();
}

// Update the office attendance percentage based on the current counters
function updateOfficePercentage() {
  calculateOfficePercentage(
    parseInt(inOfficeDays.innerText),
    parseInt(remoteDays.innerText),
    parseInt(holidays.innerText),
    parseInt(ptoDays.innerText),
    parseInt(exemptRemoteDays.innerText),
    totalNumberOfWeekdaysInMonth,
  );
}

// Calculate the office attendance percentage based on the provided counters and eligible days
function calculateOfficePercentage(
  inOfficeDays,
  remoteDays,
  holidays,
  ptoDays,
  exemptRemoteDays,
  weekdaysInMonth,
) {
  const eligibleDays =
    weekdaysInMonth - ptoDays - holidays - exemptRemoteDays;

  if (eligibleDays <= 0) {
    daysInAttendance.textContent = "N/A";
    daysInAttendance.classList.remove("attendance-warning-red");
    return;
  }

  const percentInOffice = Math.floor(
    (inOfficeDays / eligibleDays) * 100
  );

  let percentAsString = percentInOffice.toString();

  daysInAttendance.textContent = `${percentAsString}%`;

  // Highlight the attendance percentage if it falls below the 60% threshold
  if (percentInOffice < 60) {
    daysInAttendance.classList.add("attendance-warning-red");
  } else {
    daysInAttendance.classList.remove("attendance-warning-red");
  }
}

// Register event listeners for all day buttons
function registerEventListeners() {
  buttonsArray.forEach((button) => {
    button.addEventListener("click", handleDayClick);
  });
}

// Save the current month's selected (non-neutral) days.
function saveCalendarToStorage() {
  const selections = {};

  buttonsArray.forEach((button) => {
    // Ignore empty calendar buttons.
    if (button.textContent === "") return;

    // Determine the attendance class of the button.
    const selectedClass = Object.keys(attendanceCounters).find(
      (className) => button.classList.contains(className),
    );

    // Only save buttons with an attendance selection.
    if (selectedClass) {
      selections[button.textContent] = selectedClass;
    }
  });

  // Convert the object to JSON and save it to local storage.
  try {
    localStorage.setItem(storageKey, JSON.stringify(selections));
  } catch (error) {
    console.warn("Unable to save attendance selections:", error);
  }
}

// Read the saved selections, or return an empty object for a new month.
function getCalendarFromStorage() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));

    return saved && typeof saved === "object" && !Array.isArray(saved)
      ? saved
      : {};

  } catch (error) {
    console.warn("Unable to load attendance selections:", error);
    return {};
  }
}

// Restore button colors and rebuild totals from the saved selections.
function restoreCalendarFromStorage() {
  const selections = getCalendarFromStorage();

  // Start with clean counters instead of saving duplicate totals.
  Object.values(attendanceCounters).forEach((counter) => {
    counter.innerText = "0";
  });

  buttonsArray.forEach((button) => {
    // Ignore empty calendar buttons.
    if (button.textContent === "") return;

    // Retrieve the saved CSS class for this calendar day.
    const savedClass = selections[button.textContent];

    // Only restore one of the known attendance classes.
    if (!Object.hasOwn(attendanceCounters, savedClass)) return;

    // Restore the button's appearance.
    button.classList.remove("btn-neutral");
    button.classList.add(savedClass);

    // Increment the attendance counter associated with the class.
    const counter = attendanceCounters[savedClass];

    counter.innerText = String(Number(counter.innerText) + 1);
  });

  // Recalculate attendance after restoring all selections.
  updateOfficePercentage();
}

// Initialize the calendar application by adding days, month/year, restoring selections, and registering event listeners
function init() {
  addDaysToDOM();
  addMonthAndYearToDOM();
  restoreCalendarFromStorage();
  registerEventListeners();
}

document.addEventListener("DOMContentLoaded", init);