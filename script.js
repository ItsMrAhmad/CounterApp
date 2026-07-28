let count = 0;

let counter = document.getElementById("counter");

let increase = document.getElementById("increase");
let decrease = document.getElementById("decrease");
let reset = document.getElementById("reset");

// Show current value
function showCount() {
  counter.innerHTML = count;

  if (count > 0) {
    counter.style.color = "green";
  } else if (count < 0) {
    counter.style.color = "red";
  } else {
    counter.style.color = "black";
  }
}

// Increase number
increase.addEventListener("click", function () {
  count++;

  showCount();
});

// Decrease number
decrease.addEventListener("click", function () {
  count--;

  showCount();
});

// Reset counter
reset.addEventListener("click", function () {
  count = 0;

  showCount();
});

// Display value when page loads
showCount();
