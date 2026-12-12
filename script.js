
// 1. Read money inputs and convert them into cents
function getMoney(id) {
  const value = Number(document.getElementById(id).value);

  if (!Number.isFinite(value) || value < 0) {
    return 0;
  }

  return Math.round(value * 100);
}

// 2. Format cents as dollars
function formatMoney(cents) {
  return (cents / 100).toFixed(2);
}

// 3. Platform settings
const platformSettings = {
  manual: {
    name: "Manual"
  },
  amazon: {
    name: "Amazon"
  },
  walmart: {
    name: "Walmart"
  },
  tiktok: {
    name: "TikTok Shop"
  }
};

// 4. Main calculation
function calculateProfit() {
  const platform = document.getElementById("platform").value;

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

  profitElement.style.color =
    profit >= 0 ? "green" : "red";

  document.getElementById("margin").textContent =
    margin.toFixed(2);

  // Update selected platform information
  const selectedPlatform = platformSettings[platform];

  document.getElementById("platform").title =
    "Selected platform: " + selectedPlatform.name;
}

// 5. Listen for changes
const inputIds = [
  "sellingPrice",
  "productCost",
  "platformFee",
  "shippingCost",
  "packagingCost"
];

inputIds.forEach(id => {
  document.getElementById(id).addEventListener(
    "input",
    calculateProfit
  );
});

// Listen for platform selection
document.getElementById("platform").addEventListener(
  "change",
  calculateProfit
);

// 6. Clear all inputs
document.getElementById("clearButton").addEventListener("click", () => {
  inputIds.forEach(id => {
    document.getElementById(id).value = "";
  });

  document.getElementById("platform").value = "manual";

  calculateProfit();
});

// Initial calculation
calculateProfit();
