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
    elem.addEventListener("click", function () {
      let lastChar = show.value.slice(-1);

      if (elem === percent) {
        if (
          show.value.length > 0 &&
          !" +-*/%".trim().includes(lastChar) &&
          lastChar !== "%"
        ) {
          show.value += "%";
        }
      } else {
        if (
          show.value.length > 0 &&
          (!"+-*/".includes(lastChar) || lastChar === "%")
        ) {
          if (elem === plus) {
            show.value += "+";
          } else if (elem === minus) {
            show.value += "-";
          } else if (elem === multiply) {
            show.value += "*";
          } else if (elem === divide) {
            show.value += "/";
          }
        }
      }

      show.scrollLeft = show.scrollWidth;
    });
  });
}

addOperator();
function percentage(tokens) {
  let result = tokens.slice();

  for (let i = 0; i < result.length; i++) {
    if (result[i] === "%") {
      let value = result[i - 1];
      let operator = result[i - 2];
      let base = result[i - 3];

      if ((operator === "+" || operator === "-") && base !== undefined) {
        result[i - 1] = `(${base}*${value}/100)`;
      } else {
        result[i - 1] = `(${value}/100)`;
      }

      result.splice(i, 1);
    }
  }

  return result.join("");
}
equal.addEventListener("click", () => {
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
          // tokens.push(currentNumber, ex[i]);
          // currentNumber = "";
          if (currentNumber !== "") {
            tokens.push(currentNumber);
          }

          tokens.push(ex[i]);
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
    let validation = [];
    token.forEach((elem) => {
      if (
        (!Number.isNaN(Number(elem)) || "+-%/*".includes(elem)) &&
        elem !== ""
      ) {
        validation.push(true);
      } else {
        validation.push(false);
      }
    });
    if (validation.includes(false)) {
      return false;
    } else {
      return true;
    }
  }
  let vtokens = token(show.value);
  let flag = valid(vtokens);
  if (flag) {
    let expression = percentage(vtokens);
    let res = eval(expression);
    if (!Number.isNaN(res)) {
      show.value = res;
    } else {
      show.value = "Error";
    }
  } else {
    show.value = "Error";
  }
});
document.addEventListener("keydown", function (event) {
  let keys = {
    "+": plus,
    "-": minus,
    "*": multiply,
    "/": divide,
    "%": percent,
    ".": dot,
    ",": dot,
    Enter: equal,
    Backspace: del,
    Escape: clean,
  };
  let key = event.key;
  if ("0123456789".includes(key)) {
    document
      .querySelector(
        `.${["zero", "one", "two", "three", "four", "five", "six", "seven", "eghit", "nine"][Number(key)]}`,
      )
      .click();
  } else if (keys[key]) {
    event.preventDefault();
    keys[key].click();
  }
});
