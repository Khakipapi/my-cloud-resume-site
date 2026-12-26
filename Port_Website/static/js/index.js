// Visitor counter: calls the Lambda function URL defined in infra/main.tf
const visitorCounter = document.querySelector(".counter-number");
const COUNTER_URL = "https://zkpgcwuukc45xgjuzll3lm3wqa0xfygf.lambda-url.us-east-1.on.aws/";

async function updateCounter() {
  if (!visitorCounter) return;
  try {
    const response = await fetch(COUNTER_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    // The function may return a plain number or {"views": number}
    const views = typeof data === "number" ? data : data.views;
    if (!Number.isFinite(views)) throw new Error("Unexpected response");
    visitorCounter.textContent = `Number of visitors: ${views}`;
  } catch (err) {
    console.error("Visitor counter failed:", err);
    visitorCounter.textContent = "";
  }
}

updateCounter();
