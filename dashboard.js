// dashboard.js - JavaScript for Dashboard Page
// Simulates sensor data updates, actuator controls, and activity log management

document.addEventListener('DOMContentLoaded', () => {
  // Elements for sensor values
  const tempValue = document.getElementById('temp-value');
  const humidityValue = document.getElementById('humidity-value');
  const pressureValue = document.getElementById('pressure-value');

  // Actuator buttons
  const btnLightOn = document.getElementById('btn-light-on');
  const btnFanOff = document.getElementById('btn-fan-off');
  const btnValveOpen = document.getElementById('btn-valve-open');

  // Activity log container
  const activityLog = document.getElementById('activity-log');

  // Function to get current time string
  function getCurrentTime() {
    return new Date().toLocaleTimeString('id-ID', { hour12: false });
  }

  // Function to add log entry
  function addLogEntry(message) {
    const li = document.createElement('li');
    li.textContent = `${message} pada ${getCurrentTime()}`;
    activityLog.appendChild(li);
    // Scroll to bottom to show latest entry
    activityLog.scrollTop = activityLog.scrollHeight;
  }

  // Function to generate random number in range with decimals
  function randomInRange(min, max, decimals = 1) {
    const val = Math.random() * (max - min) + min;
    return val.toFixed(decimals);
  }

  // Initial sensor values
  let currentTemp = randomInRange(20, 30);
  let currentHumidity = randomInRange(40, 60);
  let currentPressure = randomInRange(1000, 1025);

  // Update sensor display and log changes
  function updateSensors() {
    // Generate new simulated values
    const newTemp = randomInRange(20, 30);
    const newHumidity = randomInRange(40, 60);
    const newPressure = randomInRange(1000, 1025);

    // Update temperature if changed
    if (newTemp !== currentTemp) {
      currentTemp = newTemp;
      tempValue.textContent = `${currentTemp} °C`;
      addLogEntry(`Suhu berubah menjadi ${currentTemp}°C`);
    }

    // Update humidity if changed
    if (newHumidity !== currentHumidity) {
      currentHumidity = newHumidity;
      humidityValue.textContent = `${currentHumidity} %`;
      addLogEntry(`Kelembaban berubah menjadi ${currentHumidity}%`);
    }

    // Update pressure if changed
    if (newPressure !== currentPressure) {
      currentPressure = newPressure;
      pressureValue.textContent = `${currentPressure} hPa`;
      addLogEntry(`Tekanan berubah menjadi ${currentPressure} hPa`);
    }
  }

  // Initial display
  tempValue.textContent = `${currentTemp} °C`;
  humidityValue.textContent = `${currentHumidity} %`;
  pressureValue.textContent = `${currentPressure} hPa`;

  // Update sensors every 2.5 seconds
  setInterval(updateSensors, 2500);

  // Actuator button event handlers
  btnLightOn.addEventListener('click', () => {
    alert('Lampu dinyalakan');
    addLogEntry('Lampu dinyalakan');
  });

  btnFanOff.addEventListener('click', () => {
    alert('Kipas dimatikan');
    addLogEntry('Kipas dimatikan');
  });

  btnValveOpen.addEventListener('click', () => {
    alert('Katup dibuka');
    addLogEntry('Katup dibuka');
  });
});
