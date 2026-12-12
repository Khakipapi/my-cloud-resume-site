// Visitor counter: calls the Lambda function URL defined in infra/main.tf
const counter = document.querySelector(".counter-number");
const COUNTER_URL = "https://zkpgcwuukc45xgjuzll3lm3wqa0xfygf.lambda-url.us-east-1.on.aws/";

async function updateCounter() {
  if (!counter) return;
  try {
    const response = await fetch(COUNTER_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    counter.textContent = `Number of visitors: ${data.views}`;
  } catch (err) {
    console.error("Visitor counter failed:", err);
    counter.textContent = "";
  }
}

updateCounter();
