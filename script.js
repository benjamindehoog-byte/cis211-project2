const servicePrices = {
  wineList: 150,
  purchasing: 125,
  training: 100,
  inventory: 75
};

const serviceSelect = document.getElementById("estimate-service");
const hoursInput = document.getElementById("estimate-hours");
const calculateButton = document.getElementById("calculate-estimate");
const estimateResult = document.getElementById("estimate-result");

function calculateEstimate() {
  const service = serviceSelect.value;
  const hours = Number(hoursInput.value);
  if (!Object.hasOwn(servicePrices, service)) {
    estimateResult.textContent = "Please reselect an option which is valid.";
    return;
  }
  if (!Number.isInteger(hours) || hours < 1 || hours > 100) {
      estimateResult.textContent = "Please enter a whole value of hours desired between 1 and 100.";
      return;
  }
  const hourlyRate = servicePrices[service];
  const total = hourlyRate * hours;
  estimateResult.textContent = "Estimated consulting cost: $" + total.toFixed(2); 
}

calculateButton.addEventListener("click", calculateEstimate);

function clearEstimate() {
  estimateResult.textContent = "";
}
  serviceSelect.addEventListener("change", clearEstimate);
  hoursInput.addEventListener("input", clearEstimate);
