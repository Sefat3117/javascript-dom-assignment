let hrs = document.getElementById('hrs');
let min = document.getElementById('min');
let sec = document.getElementById('sec');
let ampm = document.getElementById('ampm');

setInterval(() => {
  let currentTime = new Date();
  let currentHours = currentTime.getHours();

  // 1. Determine AM or PM
  let period = currentHours >= 12 ? 'PM' : 'AM';

  // 2. Convert 24-hour format to 12-hour format
  currentHours = currentHours % 12;
  currentHours = currentHours ? currentHours : 12;

  // FIXED: Changed 'currentTime.getHours()' to 'currentHours' below
  hrs.innerHTML = (currentHours < 10 ? '0' : '') + currentHours;

  min.innerHTML =
    (currentTime.getMinutes() < 10 ? '0' : '') + currentTime.getMinutes();
  sec.innerHTML =
    (currentTime.getSeconds() < 10 ? '0' : '') + currentTime.getSeconds();
  ampm.innerHTML = period;
}, 1000);
