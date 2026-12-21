// ===================================
// PHIDEL CASTRO HACKER DASHBOARD
// ===================================


// DIGITAL CLOCK

function updateClock() {

    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString();

    document.getElementById("date").textContent =
        now.toDateString();

}

setInterval(updateClock, 1000);

updateClock();


// TERMINAL

const terminal = document.getElementById("terminal");

function addTerminal(message) {

    const line = document.createElement("p");

    line.textContent = "> " + message;

    terminal.appendChild(line);

    terminal.scrollTop = terminal.scrollHeight;

    while (terminal.children.length > 12) {
        terminal.removeChild(terminal.firstChild);
    }

}


// COMMAND EXECUTION

function runCommand() {

    const input = document.getElementById("command");

    const command = input.value.trim().toLowerCase();

    if (!command) return;

    addTerminal(command);

    switch (command) {

        case "help":
            addTerminal("Available: help, status, scan, whoami, time, clear");
            break;

        case "status":
            addTerminal("PHIDEL CASTRO SYSTEM IS ONLINE.");
            break;

        case "scan":
            addTerminal("Local visual diagnostics completed.");
            break;

        case "whoami":
            addTerminal("USER: PHIDEL CASTRO");
            break;

        case "time":
            addTerminal(new Date().toLocaleString());
            break;

        case "clear":
            terminal.innerHTML = "";
            break;

        default:
            addTerminal("Unknown command. Type HELP.");
    }

    input.value = "";

}

document.getElementById("executeBtn")
    .addEventListener("click", runCommand);

document.getElementById("command")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            runCommand();
        }

    });


// REAL WINDOWS HARDWARE INFORMATION
// Electron provides this through preload.js.

async function updateHardware() {

    if (!window.phidelSystem) {
        return;
    }

    try {

        const data = await window.phidelSystem.getStats();

        // CPU

        const cpu = Math.round(data.cpu.load);

        document.getElementById("cpu").textContent =
            cpu + "%";

        document.querySelector("#cpuBar").style.width =
            cpu + "%";


        // RAM

        const ram = Math.round(data.memory.usedPercent);

        document.getElementById("ram").textContent =
            ram + "%";

        document.getElementById("ramDetails").textContent =
            data.memory.usedGB.toFixed(1) +
            " GB USED / " +
            data.memory.totalGB.toFixed(1) +
            " GB TOTAL";

        document.getElementById("ramBar").style.width =
            ram + "%";


        // BATTERY

        if (data.battery.hasBattery) {

            const battery = Math.round(data.battery.percent);

            document.getElementById("battery").textContent =
                battery + "%";

            document.getElementById("batteryBar").style.width =
                battery + "%";

            document.getElementById("batteryStatus").textContent =
                data.battery.isCharging ? "CHARGING" : "ON BATTERY";

        } else {

            document.getElementById("battery").textContent = "N/A";

            document.getElementById("batteryStatus").textContent =
                "NO BATTERY DETECTED";

        }


        // UPTIME

        const seconds = data.uptime;

        const hours = Math.floor(seconds / 3600);

        const minutes = Math.floor((seconds % 3600) / 60);

        document.getElementById("uptime").textContent =
            hours + "h " + minutes + "m";


    } catch (error) {

        addTerminal("Hardware monitoring error: " + error.message);

    }

}


// REFRESH HARDWARE EVERY 2 SECONDS

if (window.phidelSystem) {

    addTerminal("Windows hardware monitoring connected.");

    updateHardware();

    setInterval(updateHardware, 2000);

} else {

    addTerminal("Browser preview: hardware telemetry unavailable.");

}


// BATTERY FALLBACK FOR BROWSER PREVIEW

if (!window.phidelSystem && "getBattery" in navigator) {

    navigator.getBattery().then(battery => {

        function displayBattery() {

            const level = Math.round(battery.level * 100);

            document.getElementById("battery").textContent =
                level + "%";

            document.getElementById("batteryBar").style.width =
                level + "%";

            document.getElementById("batteryStatus").textContent =
                battery.charging ? "CHARGING" : "ON BATTERY";

        }

        displayBattery();

        battery.addEventListener("levelchange", displayBattery);

        battery.addEventListener("chargingchange", displayBattery);

    }).catch(() => {

        document.getElementById("battery").textContent = "N/A";

    });

}


// LIVE ACTIVITY LOG

const activities = [

    "Monitoring local processor activity...",

    "Refreshing system information...",

    "Checking memory utilization...",

    "Monitoring network adapter...",

    "Updating security dashboard...",

    "System diagnostics running...",

    "Hardware monitoring active...",

    "Local workstation operating normally..."

];

function updateActivity() {

    const log = document.getElementById("activityLog");

    const entry = document.createElement("p");

    const time = new Date().toLocaleTimeString();

    const activity =
        activities[Math.floor(Math.random() * activities.length)];

    entry.textContent = "[" + time + "] " + activity;

    log.appendChild(entry);

    while (log.children.length > 7) {
        log.removeChild(log.firstChild);
    }

}

setInterval(updateActivity, 2000);


// FILE MANAGER

document.querySelectorAll(".file").forEach(file => {

    file.addEventListener("click", function() {

        const name = this.dataset.name;

        addTerminal("Selected file category: " + name);

    });

});


// SECURITY CHECK

document.getElementById("securityBtn")
    .addEventListener("click", function() {

        const status = document.getElementById("securityStatus");

        status.textContent = "CHECKING...";

        addTerminal("Running local dashboard status check...");

        setTimeout(() => {

            status.textContent = "SECURE";

            addTerminal("Local dashboard check completed.");

        }, 1500);

    });


// INITIALIZATION

addTerminal("PHIDEL CASTRO INTERFACE READY.");
