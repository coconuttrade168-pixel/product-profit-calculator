
function getMoney(id) {
  const value = Number(document.getElementById(id).value);
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.round(value * 100);
}

function formatMoney(cents) {
  return (cents / 100).toFixed(2);
}

function calculateProfit() {
  const sellingPrice = getMoney("sellingPrice");
  const productCost = getMoney("productCost");
  const platformFee = getMoney("platformFee");
  const shippingCost = getMoney("shippingCost");
  const packagingCost = getMoney("packagingCost");

  const totalCost =
    productCost +
    platformFee +
    shippingCost +
    packagingCost;

  const profit = sellingPrice - totalCost;

  const margin = sellingPrice > 0
    ? (profit / sellingPrice) * 100
    : 0;

  document.getElementById("totalCost").textContent =
    formatMoney(totalCost);

  const profitElement = document.getElementById("profit");
  profitElement.textContent = formatMoney(profit);

  profitElement.style.color = profit >= 0 ? "green" : "red";

  document.getElementById("margin").textContent =
    margin.toFixed(2);
}

const inputIds = [
  "sellingPrice",
  "productCost",
  "platformFee",
  "shippingCost",
  "packagingCost"
];

inputIds.forEach(id => {
  document.getElementById(id).addEventListener("input", calculateProfit);
});

document.getElementById("clearButton").addEventListener("click", () => {
  inputIds.forEach(id => {
    document.getElementById(id).value = "";
  });

  calculateProfit();
});

calculateProfit();
