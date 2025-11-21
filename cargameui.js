// ----- Steering Wheel -----
const wheel = document.getElementById("wheel");
let isSteering = false;
let wheelAngle = 0;

function getAngle(e) {
    const rect = wheel.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const x = (e.touches ? e.touches[0].clientX : e.clientX) - cx;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - cy;

    return Math.atan2(y, x) * (180 / Math.PI);
}

wheel.addEventListener("mousedown", () => isSteering = true);
wheel.addEventListener("touchstart", () => isSteering = true);

window.addEventListener("mouseup", () => isSteering = false);
window.addEventListener("touchend", () => isSteering = false);

window.addEventListener("mousemove", (e) => {
    if (!isSteering) return;
    wheelAngle = getAngle(e);
    wheel.style.transform = `rotate(${wheelAngle}deg)`;
});

window.addEventListener("touchmove", (e) => {
    if (!isSteering) return;
    wheelAngle = getAngle(e);
    wheel.style.transform = `rotate(${wheelAngle}deg)`;
});

// ----- Pedals -----
document.getElementById("gas").addEventListener("mousedown", () => console.log("Gas pressed!"));
document.getElementById("brake").addEventListener("mousedown", () => console.log("Brake pressed!"));

// ----- Gear Controls -----
document.getElementById("gearUp").addEventListener("click", () => console.log("Gear Up"));
document.getElementById("gearDown").addEventListener("click", () => console.log("Gear Down"));

// ----- Handbrake -----
document.getElementById("handbrake").addEventListener("click", () => console.log("Handbrake!"));

// ----- Nitro -----
document.getElementById("nitro").addEventListener("click", () => console.log("Nitro Boost!"));
