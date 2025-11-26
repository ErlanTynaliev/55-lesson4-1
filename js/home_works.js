const gmailInput = document.querySelector("#gmail_input");
const gmailBtn = document.querySelector("#gmail_button");
const gmailResult = document.querySelector("#gmail_result");

const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;

gmailBtn.addEventListener("click", () => {
  if (gmailInput.value.match(regex)) {
    gmailResult.style.color = "green";
    gmailResult.textContent = "WWW";
  } else {
    gmailResult.style.color = "red";
    gmailResult.textContent = "LLL";
  }
});

const childSquare = document.querySelector(".child_block");

let square = 0;

const animation = () => {
  square++;
  childSquare.style.left = `${square}px`;
  if (square < 448) {
    requestAnimationFrame(animation);
  }
};

animation();
