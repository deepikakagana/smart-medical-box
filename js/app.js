
/* ==========================================
   MediBox Care
   Stage 1 - Dashboard Functionality
   Sample Data Mode
========================================== */

const initialData = JSON.parse(JSON.stringify(sampleData));
let data = JSON.parse(JSON.stringify(sampleData));

let deviceOnline = data.device.online;
let toastTimer;

// Utility: prevent unsafe HTML insertion
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// Current day
function getToday() {
    return new Intl.DateTimeFormat("en-US", {
        weekday: "short"
    }).format(new Date());
}

// Format time
function formatTime(time) {
    const [hours, minutes] = time.split(":");
    const date = new Date();
    date.setHours(Number(hours), Number(minutes), 0, 0);

    return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

// Show toast message
function showToast(message) {
    const toast = document.getElementById("ui-toast");

    if (!toast) return;

    toast.textContent = message;
    toast.hidden = false;

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.hidden = true;
    }, 3000);
}

// Today's schedules
function getTodaySchedules() {
    const today = getToday();

    return data.schedules.filter(schedule =>
        schedule.days.includes(today)
    ).sort((a, b) => a.time.localeCompare(b.time));
}

// Dashboard metrics
function renderMetrics() {
    const schedules = getTodaySchedules();

    const total = schedules.length;

    const acknowledged = schedules.filter(
        item => item.status === "Acknowledged"
    ).length;

    const pending = total - acknowledged;

    const remaining = data.stock.reduce(
        (sum, item) => sum + item.remaining, 0
    );

    const totalStock = data.stock.reduce(
        (sum, item) => sum + item.total, 0
    );

    const threshold = Math.min(
        ...data.stock.map(item => item.threshold)
    );

    document.getElementById("total-doses").textContent = total;

    document.getElementById("acknowledged-doses").textContent =
        acknowledged;

    document.getElementById("pending-doses").textContent =
        pending;

    document.getElementById("stock-remaining").textContent =
        remaining;

    document.getElementById("stock-threshold").textContent =
        threshold;

    const percentage = totalStock > 0
        ? Math.min(100, (remaining / totalStock) * 100)
        : 0;

    const progress = document.getElementById("stock-progress-bar");

    progress.style.width = percentage + "%";

    const lowStock = data.stock.some(
        item => item.remaining <= item.threshold
    );

    const badge = document.getElementById("stock-badge");

    badge.textContent = lowStock ? "Low Stock" : "Healthy";
    badge.className = lowStock ? "pill pill-low" : "pill pill-ok";

    progress.classList.toggle("low", lowStock);
}

// Patient and device information
function renderPatient() {
    document.getElementById("patient-name").textContent =
        data.patient.name;

    document.getElementById("patient-age").textContent =
        "Age " + data.patient.age;

    document.getElementById("device-id").textContent =
        data.device.id;

    document.getElementById("device-status-text").textContent =
        deviceOnline ? "Device Online" : "Device Offline";

    document.getElementById("device-status-pill").className =
        deviceOnline
            ? "status-pill status-online"
            : "status-pill status-offline";

    document.getElementById("last-synced").textContent =
        deviceOnline ? "Just now (Demo)" : "Connection unavailable";

    document.getElementById("toggle-device-btn").textContent =
        deviceOnline ? "Simulate Offline" : "Simulate Online";

    document.getElementById("caregiver-name").textContent =
        data.caregiver.name;

    document.getElementById("caregiver-initials").textContent =
        data.caregiver.name.split(" ")
            .map(word => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();
}

// Next scheduled medicine
function renderNextDose() {
    const schedules = getTodaySchedules();
    const now = new Date();

    const currentTime =
        String(now.getHours()).padStart(2, "0") +
        ":" +
        String(now.getMinutes()).padStart(2, "0");

    const next = schedules.find(item =>
        item.status === "Pending" && item.time >= currentTime
    );

    const fallback = schedules.find(item =>
        item.status === "Pending"
    );

    const selected = next || fallback;

    document.getElementById("next-medicine-name").textContent =
        selected ? selected.medicine : "No pending doses";

    document.getElementById("next-medicine-time").textContent =
        selected
            ? formatTime(selected.time) + " • " + selected.period
            : "All today's doses acknowledged";
}

// Render today's schedule
function renderSchedule() {
    const container = document.getElementById("today-schedule-list");

    const schedules = getTodaySchedules();

    if (schedules.length === 0) {
        container.innerHTML =
            '<div class="empty-state">No medicine schedules for today.</div>';
        return;
    }

    container.innerHTML = schedules.map(item => {
        const acknowledged = item.status === "Acknowledged";

        return `
            <div class="schedule-item">
                <div class="schedule-info">
                    <span class="schedule-med">
                        ${escapeHTML(item.medicine)}
                    </span>

                    <span class="schedule-meta">
                        ${formatTime(item.time)} •
                        ${escapeHTML(item.period)}
                    </span>

                    <span class="schedule-meta">
                        ${acknowledged
                            ? "Acknowledged by physical button (Demo)"
                            : "Waiting for acknowledgement"}
                    </span>
                </div>

                <div class="schedule-actions">
                    <span class="pill ${
                        acknowledged ? "pill-ok" : "pill-pending"
                    }">
                        ${acknowledged ? "Acknowledged" : "Pending"}
                    </span>

                    ${!acknowledged ? `
                        <button
                            class="btn btn-primary btn-sm"
                            data-ack="${item.id}"
                            type="button">
                            Simulate Ack
                        </button>
                    ` : ""}
                </div>
            </div>
        `;
    }).join("");
}

// Render notifications
function renderNotifications() {
    const container = document.getElementById("notifications-list");

    if (data.notifications.length === 0) {
        container.innerHTML =
            '<li class="empty-state">No notifications available.</li>';
        return;
    }

    container.innerHTML = data.notifications.map(item => {
        const time = new Date(item.time).toLocaleString();

        return `
            <li class="notification-item ${
                item.unread ? "unread" : ""
            }">
                <span class="notif-dot ${escapeHTML(item.type)}"></span>

                <div>
                    <p class="notif-title">
                        ${escapeHTML(item.title)}
                    </p>

                    <p class="notif-message">
                        ${escapeHTML(item.message)}
                    </p>

                    <p class="notif-time">
                        ${escapeHTML(time)}
                    </p>
                </div>
            </li>
        `;
    }).join("");
}

// Add notification
function addNotification(type, title, message) {
    data.notifications.unshift({
        id: Date.now(),
        type,
        title,
        message,
        time: new Date().toISOString(),
        unread: true
    });

    data.notifications = data.notifications.slice(0, 10);

    renderNotifications();
}

// Simulate dose acknowledgement
function acknowledgeDose(id) {
    const schedule = data.schedules.find(
        item => item.id === Number(id)
    );

    if (!schedule || schedule.status === "Acknowledged") return;

    schedule.status = "Acknowledged";
    schedule.acknowledgedAt = new Date().toISOString();

    addNotification(
        "success",
        "Dose Acknowledged",
        schedule.medicine + " acknowledgement recorded in demo mode."
    );

    renderAll();

    showToast("Demo acknowledgement recorded successfully.");
}

// Simulate device connection
function toggleDevice() {
    deviceOnline = !deviceOnline;

    data.device.online = deviceOnline;

    addNotification(
        deviceOnline ? "success" : "danger",
        deviceOnline ? "Device Reconnected" : "Device Disconnected",
        deviceOnline
            ? "The device is shown as connected in this simulation."
            : "The device is shown as offline in this simulation."
    );

    renderAll();

    showToast(
        deviceOnline
            ? "Device online simulation enabled."
            : "Device offline simulation enabled."
    );
}

// Mark all notifications as read
function clearNotifications() {
    data.notifications.forEach(item => {
        item.unread = false;
    });

    renderNotifications();

    showToast("All notifications marked as read.");
}

// Reset all demo data
function resetSampleData() {
    data = JSON.parse(JSON.stringify(initialData));
    deviceOnline = data.device.online;

    renderAll();

    showToast("Sample dashboard data has been reset.");
}

// Render complete dashboard
function renderAll() {
    renderMetrics();
    renderPatient();
    renderNextDose();
    renderSchedule();
    renderNotifications();
}

// Mobile sidebar
function setupMobileNavigation() {
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");

    function closeSidebar() {
        sidebar.classList.remove("open");
        backdrop.classList.remove("visible");
    }

    document.getElementById("open-sidebar-btn")
        ?.addEventListener("click", () => {
            sidebar.classList.add("open");
            backdrop.classList.add("visible");
        });

    document.getElementById("close-sidebar-btn")
        ?.addEventListener("click", closeSidebar);

    backdrop.addEventListener("click", closeSidebar);

    document.querySelectorAll(".nav-item").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".nav-item").forEach(item =>
                item.classList.remove("active")
            );

            button.classList.add("active");

            const page = button.dataset.nav;

            if (page !== "dashboard") {
                showToast(
                    "The " + button.textContent.trim() +
                    " page will be implemented in a later stage."
                );
            }

            closeSidebar();
        });
    });
}

// Event listeners
function setupEventListeners() {
    document.getElementById("today-schedule-list")
        .addEventListener("click", event => {
            const button = event.target.closest("[data-ack]");

            if (button) {
                acknowledgeDose(button.dataset.ack);
            }
        });

    document.getElementById("toggle-device-btn")
        .addEventListener("click", toggleDevice);

    document.getElementById("reset-sample-btn")
        .addEventListener("click", resetSampleData);

    document.getElementById("clear-notifications-btn")
        .addEventListener("click", clearNotifications);

    setupMobileNavigation();
}

// Start application
document.addEventListener("DOMContentLoaded", () => {
    setupEventListeners();
    renderAll();

    console.log("MediBox Care Stage 1 dashboard loaded.");
});
