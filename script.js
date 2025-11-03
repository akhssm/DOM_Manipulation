let count = 0;
const countDisplay = document.getElementById("count");
const errorMsg = document.getElementById("error");
const clearBtn = document.getElementById("clear");

document.getElementById("increment").addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
  errorMsg.textContent = "";
  clearBtn.style.display = "inline-block";
});

document.getElementById("decrement").addEventListener("click", () => {
  if (count > 0) {
    count--;
    countDisplay.textContent = count;
    errorMsg.textContent = "";
  } else {
    errorMsg.textContent = "Error : Cannot go below 0";
  }
});

clearBtn.addEventListener("click", () => {
  count = 0;
  countDisplay.textContent = count;
  errorMsg.textContent = "";
  clearBtn.style.display = "none";
});

clearBtn.style.display = "none";
