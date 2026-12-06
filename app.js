const $ = (id) => document.getElementById(id);
const screens = [...document.querySelectorAll(".screen")];
let stream = null;
let facingMode = "user";
let scanTimer = null;
const SCAN_DURATION = 15;
let secondsLeft = SCAN_DURATION;
let probability = Number(localStorage.getItem("lla-probability") ?? 50);

function showScreen(id) {
  stopCamera();
  screens.forEach(s => s.classList.toggle("active", s.id === id));
  window.scrollTo(0, 0);
}
function stopCamera() {
  if (scanTimer) { clearInterval(scanTimer); scanTimer = null; }
  if (stream) { stream.getTracks().forEach(track => track.stop()); stream = null; }
  const video = $("camera");
  if (video) video.srcObject = null;
}
async function startCamera() {
  if (!navigator.mediaDevices?.getUserMedia) {
    $("camera-placeholder").querySelector("strong").textContent = "Camera unavailable";
    $("camera-placeholder").querySelector("span").textContent = "Open this installed app from its secure HTTPS website in Safari.";
    return;
  }
  try {
    stopCamera();
    stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: facingMode }, width: { ideal: 1280 }, height: { ideal: 1600 } }
    });
    $("camera").srcObject = stream;
    $("camera-placeholder").hidden = true;
    $("scan-overlay").hidden = false;
    $("begin-countdown").disabled = false;
    $("scan-status-title").textContent = "Camera ready";
    $("scan-status-copy").textContent = "Press Begin when you're ready for the 15-second scan.";
  } catch (err) {
    $("camera-placeholder").hidden = false;
    $("camera-placeholder").querySelector("strong").textContent = "Camera permission needed";
    $("camera-placeholder").querySelector("span").textContent = "Allow camera access in Safari settings, then try again.";
    $("scan-status-title").textContent = "Camera not connected";
    $("scan-status-copy").textContent = "No camera image is recorded or uploaded by this app.";
  }
}
function openScanner() {
  secondsLeft = SCAN_DURATION;
  $("countdown").textContent = String(SCAN_DURATION);
  $("progress-fill").style.width = "0%";
  $("begin-countdown").disabled = true;
  $("scan-status-title").textContent = "Connecting to camera";
  $("scan-status-copy").textContent = "Please allow camera access when Safari asks.";
  $("camera-placeholder").hidden = false;
  $("camera-placeholder").querySelector("strong").textContent = "Starting camera…";
  $("camera-placeholder").querySelector("span").textContent = "Your live camera preview will appear here.";
  $("scan-overlay").hidden = true;
  showScreen("scanner-screen");
  startCamera();
}
function beginScan() {
  if (!stream) return;
  secondsLeft = SCAN_DURATION;
  $("begin-countdown").disabled = true;
  $("scan-status-title").textContent = "Scanning in progress";
  $("scan-status-copy").textContent = "Please wait while your scan completes.";
  $("countdown").textContent = secondsLeft;
  $("progress-fill").style.width = "0%";
  scanTimer = setInterval(() => {
    secondsLeft--;
    $("countdown").textContent = secondsLeft;
    $("progress-fill").style.width = ((SCAN_DURATION - secondsLeft) / SCAN_DURATION * 100) + "%";
    if (secondsLeft <= 0) {
      clearInterval(scanTimer); scanTimer = null;
      const flagged = Math.random() * 100 < probability;
      stopCamera();
      showScreen(flagged ? "alert-screen" : "clear-screen");
    }
  }, 1000);
}
document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => showScreen(btn.dataset.go)));
$("start-scan").addEventListener("click", openScanner);
$("enable-camera").addEventListener("click", startCamera);
$("flip-camera").addEventListener("click", async () => {
  if (!stream) return;
  facingMode = facingMode === "user" ? "environment" : "user";
  await startCamera();
});
$("begin-countdown").addEventListener("click", beginScan);
$("schedule-home").addEventListener("click", () => showScreen("linda-screen"));
$("schedule-alert").addEventListener("click", () => showScreen("linda-screen"));
$("schedule-clear").addEventListener("click", () => showScreen("linda-screen"));
$("scan-again").addEventListener("click", openScanner);
$("secret-settings").addEventListener("click", () => {
  $("probability-slider").value = probability;
  $("probability-value").textContent = probability;
  $("saved-message").textContent = "";
  showScreen("settings-screen");
});
$("probability-slider").addEventListener("input", e => $("probability-value").textContent = e.target.value);
$("save-settings").addEventListener("click", () => {
  probability = Number($("probability-slider").value);
  localStorage.setItem("lla-probability", String(probability));
  $("saved-message").textContent = `Saved! Positive flag probability is now ${probability}%.`;
});
const appointmentModal = $("appointment-modal");
const closeAppointmentModal = () => {
  appointmentModal.hidden = true;
  $("appointment-request").focus();
};
$("appointment-request").addEventListener("click", () => {
  appointmentModal.hidden = false;
  $("appointment-modal-close").focus();
});
$("appointment-modal-close").addEventListener("click", closeAppointmentModal);
appointmentModal.addEventListener("click", event => {
  if (event.target === appointmentModal) closeAppointmentModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !appointmentModal.hidden) closeAppointmentModal();
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
window.addEventListener("pagehide", stopCamera);
