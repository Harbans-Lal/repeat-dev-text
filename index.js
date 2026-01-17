const formView = document.getElementById("form-view");
const resultView = document.getElementById("result-view");

const textInput = document.getElementById("text");
const repeatInput = document.getElementById("repeat-time");

const resultOutput = document.getElementById("result-output");
const copyBtn = document.getElementById("copy-btn");
const backBtn = document.getElementById("back-btn");

// Handle repeat
formView.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = textInput.value;
  const times = Number(repeatInput.value);

  if (!text || times <= 0) {
    alert("Enter valid text and repeat count");
    return;
  }

  // Repeat text
  const result = Array(times).fill(text).join("\n");

  resultOutput.value = result;

  // Switch view
  formView.hidden = true;
  resultView.hidden = false;
});

// Copy to clipboard
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(resultOutput.value);
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
  } catch {
    alert("Copy failed");
  }
});

// Back button
backBtn.addEventListener("click", () => {
  resultView.hidden = true;
  formView.hidden = false;
});
