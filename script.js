let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset_btn");
let msgContainer = document.querySelector(".msg_container");
let newGameBtn = document.querySelector("#new_btn");
let msg = document.querySelector(".msg");
let turn0 = true;

let winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0) {
      box.innerText = "O";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val && pos2Val && pos3Val) {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        msg.innerText = `🎉 Congratulations! Winner is ${pos1Val}`;
        msgContainer.classList.remove("hide");
        disabledBtn();
        return;
      }
    }
  }

  let filledBoxes = [...boxes].every((box) => box.innerText !== "");
  if (filledBoxes) {
    msg.innerText = "It's a Draw!";
    msgContainer.classList.remove("hide");
  }
};

let disabledBtn = () => {
  boxes.forEach((box) => (box.disabled = true));
};

let enabledBtn = () => {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
  });
  turn0 = true;
  msgContainer.classList.add("hide");
};

resetBtn.addEventListener("click", enabledBtn);
newGameBtn.addEventListener("click", enabledBtn);
