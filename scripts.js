const show = document.querySelector("#result");
const plus = document.querySelector(".plus");
const minus = document.querySelector(".mines");
const multiply = document.querySelector(".multiple");
const divide = document.querySelector(".devide");
const equal = document.querySelector(".equals");
const del = document.querySelector(".del");
const dot = document.querySelector(".dot");
const plusminus = document.querySelector(".p-m");
const clean = document.querySelector(".clear");
const percent = document.querySelector(".percent");
let numbers = [...document.querySelectorAll(".number")];
let oprs = ["+", "-", "*", "/", "%"];
numbers.forEach(function (elem) {
  elem.addEventListener("click", () => {
    show.value += elem.textContent;
    show.scrollLeft = show.scrollWidth;
  });
});

del.addEventListener("click", () => {
  show.value = show.value.slice(0, -1);
  show.scrollLeft = show.scrollWidth;
});
clean.addEventListener("click", () => {
  show.value = "";
});

plusminus.addEventListener("click", function () {
  let op = -1;

  for (let i = 0; i < show.value.length; i++) {
    let char = show.value[i];

    if ("+*/%".includes(char)) {
      op = i;
    } else if (char === "-") {
      if (i === 0 || "+-*/%".includes(show.value[i - 1])) {
        continue;
      }

      op = i;
    }
  }

  let num = Number(show.value.slice(op + 1));

  if (Number.isNaN(num)) {
    return;
  }

  let result;

  if (num > 0) {
    result = "-" + num;
  } else if (num < 0) {
    result = String(Math.abs(num));
  } else {
    return;
  }

  show.value = show.value.slice(0, op + 1) + result;
});

dot.addEventListener("click", () => {
  let op = -1;
  oprs.forEach(function (elem) {
    let pos = show.value.lastIndexOf(elem);
    if (pos > op) {
      op = pos;
    }
  });

  let num = show.value.slice(op + 1);
  if (!num.includes(".") && num !== "") {
    show.value += ".";
  } else if (num == "") {
    show.value += "0.";
  }
  show.scrollLeft = show.scrollWidth;
});

let func = [plus, minus, multiply, divide, percent];
function addOperator() {
  func.forEach((elem) => {
    elem.addEventListener("click", function (e) {
      if (show.value.length > 0 && !"+-*%/".includes(show.value.slice(-1))) {
        if (elem.classList.contains("plus")) {
          show.value += `+`;
        } else if (elem.classList.contains("mines")) {
          show.value += `-`;
        } else if (elem.classList.contains("multiple")) {
          show.value += `*`;
        } else if (elem.classList.contains("devide")) {
          show.value += `/`;
        } else if (elem.classList.contains("percent")) {
          show.value += `%`;
        }
      }
      show.scrollLeft = show.scrollWidth;
    });
  });
}
addOperator();
equal.addEventListener("click", () => {
  show.value = eval(show.value);
});
function token(ex) {
  let tokens = [];
  let currentNumber = "";
  let isNumber = "1234567890.";
  for (let i = 0; i < ex.length; i++) {
    if (isNumber.includes(ex[i])) {
      currentNumber += ex[i];
    } else {
      if (
        ex[i] == "-" &&
        ("+%*/-".includes(ex[i - 1]) || currentNumber == "")
      ) {
        currentNumber += "-";
      } else {
        tokens.push(currentNumber, ex[i]);
        currentNumber = "";
      }
    }
  }
  if (currentNumber !== "") {
    tokens.push(currentNumber);
  }
  console.log(tokens);
  return tokens;
}

function valid(token) {
  token.forEach((elem) => {
    if (Number.isNaN(Number(elem))) {
      console.log(false);
    } else {
      console.log(true);
    }
  });
}
valid(token("0."));
