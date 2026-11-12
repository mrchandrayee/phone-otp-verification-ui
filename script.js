const inputs = [...document.querySelectorAll(".otp-digit")];
const form = document.querySelector("#otpForm");
const statusText = document.querySelector("#status");
const progressFill = document.querySelector("#progressFill");
const inputGroup = document.querySelector(".otp-inputs");
const otpView = document.querySelector("#otpView");
const verifiedView = document.querySelector("#verifiedView");
const resendBtn = document.querySelector("#resendBtn");
const resendText = document.querySelector("#resendText");
const continueBtn = document.querySelector("#continueBtn");

let secondsLeft = 29;
let countdownTimer;

function currentCode() {
  return inputs.map(input => input.value).join("");
}

function updateProgress() {
  const count = inputs.filter(input => input.value !== "").length;
  progressFill.style.width = `${(count / 6) * 100}%`;
  inputs.forEach(input => input.classList.toggle("filled", !!input.value));
  if (count < 6) statusText.textContent = count ? `${count} of 6 digits entered` : " ";
  if (count === 6) validateCode();
}

function validateCode() {
  const code = currentCode();
  // Demo-only code. A real OTP must be verified by a trusted backend.
  if (code === "284619") {
    statusText.textContent = "Code verified";
    inputGroup.classList.remove("invalid");
    window.setTimeout(() => {
      otpView.hidden = true;
      verifiedView.hidden = false;
    }, 450);
  } else {
    inputGroup.classList.add("invalid");
    statusText.textContent = "That code didn't match. Check the message and try again.";
    inputs.forEach(input => input.value = "");
    progressFill.style.width = "0%";
    inputs[0].focus();
  }
}

inputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    const digits = input.value.replace(/\D/g, "");
    input.value = digits.slice(-1);
    inputGroup.classList.remove("invalid");
    if (input.value && index < inputs.length - 1) inputs[index + 1].focus();
    updateProgress();
  });

  input.addEventListener("keydown", event => {
    if (event.key === "Backspace" && !input.value && index > 0) {
      inputs[index - 1].focus();
    }
    if (event.key === "ArrowLeft" && index > 0) inputs[index - 1].focus();
    if (event.key === "ArrowRight" && index < 5) inputs[index + 1].focus();
  });

  input.addEventListener("paste", event => {
    event.preventDefault();
    const pasted = (event.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "").slice(0, 6);
    pasted.split("").forEach((digit, i) => { inputs[i].value = digit; });
    const next = Math.min(pasted.length, 5);
    inputs[next].focus();
    updateProgress();
  });
});

function renderCountdown() {
  resendText.textContent = `Resend code in 0:${String(secondsLeft).padStart(2, "0")}`;
  resendBtn.disabled = secondsLeft > 0;
  if (secondsLeft > 0) secondsLeft--;
  else {
    clearInterval(countdownTimer);
    resendText.textContent = "Resend code";
  }
}
renderCountdown();
countdownTimer = setInterval(renderCountdown, 1000);

resendBtn.addEventListener("click", () => {
  inputs.forEach(input => input.value = "");
  inputGroup.classList.remove("invalid");
  progressFill.style.width = "0%";
  statusText.textContent = "A new demo code is ready.";
  secondsLeft = 29;
  renderCountdown();
  countdownTimer = setInterval(renderCountdown, 1000);
  inputs[0].focus();
});

continueBtn.addEventListener("click", () => {
  verifiedView.hidden = true;
  otpView.hidden = false;
  inputs.forEach(input => input.value = "");
  progressFill.style.width = "0%";
  statusText.textContent = " ";
  inputs[0].focus();
});
