let bill = document.querySelector(".bill");
let tip = document.querySelector(".tip");
let calculatedAmount = document.querySelector(".calculated-amount");
let calculateBtn = document.querySelector(".calculate-btn");

calculateBtn.addEventListener("click", () => {
  let tipValue = parseFloat(tip.value);
  let tip2 = tipValue / 100;
  let billValue = parseFloat(bill.value);
  if (!isNaN(tipValue) || !isNaN(tipValue)) {
    let tipAmount = billValue * tip2;
    let totalAmount = tipAmount + billValue;
    calculatedAmount.textContent = `total:${totalAmount}`;
  } else {
    calculatedAmount.textContent = `please put a number`;
  }
});
