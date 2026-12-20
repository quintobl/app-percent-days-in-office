// const containerCalendarDays = document.querySelector(
//   ".container-calendar-days",
// );

// function createButton(classes) {
//   const button = document.createElement("button");
//   button.className = classes;
//   return button;
// }

// function addDayToDOM() {
//   const button = createButton("btn-day");
//   const button2 = createButton("btn-day")

//   containerCalendarDays.appendChild(button);
//   containerCalendarDays.appendChild(button2);
// }

// document.addEventListener('DOMContentLoaded', addDayToDOM);

const containerCalendarDays = document.querySelector(
  ".container-calendar-days",
);

function createButton(classes) {
  const button = document.createElement("button");
  button.className = classes;
  return button;
}

function addDaysToDOM() {
  for (i = 0; i < 42; i++) {
    const button = createButton("btn-day");

    containerCalendarDays.appendChild(button);
  }
}

document.addEventListener("DOMContentLoaded", addDaysToDOM);
