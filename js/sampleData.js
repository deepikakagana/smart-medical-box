
/* ==========================================
   MediBox Care - Sample Dashboard Data
   Stage 1: Demo Mode
========================================== */

const sampleData = {
    caregiver: {
        name: "Rahul Kumar",
        role: "Primary Caregiver",
        email: "rahul@example.com"
    },

    patient: {
        id: "PAT-001",
        name: "Mrs. Kamala Devi",
        age: 72
    },

    device: {
        id: "ESP32-MEDBOX-01",
        online: true,
        lastSynced: new Date().toISOString()
    },

    schedules: [
        {
            id: 1,
            medicine: "Amlodipine 5mg",
            time: "08:00",
            period: "Morning",
            days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            status: "Acknowledged",
            acknowledgedAt: new Date().toISOString()
        },
        {
            id: 2,
            medicine: "Metformin 500mg",
            time: "14:00",
            period: "Afternoon",
            days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            status: "Pending",
            acknowledgedAt: null
        },
        {
            id: 3,
            medicine: "Vitamin D3",
            time: "20:00",
            period: "Night",
            days: ["Mon", "Wed", "Fri"],
            status: "Pending",
            acknowledgedAt: null
        },
        {
            id: 4,
            medicine: "Calcium 500mg",
            time: "09:00",
            period: "Morning",
            days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            status: "Acknowledged",
            acknowledgedAt: new Date().toISOString()
        }
    ],

    stock: [
        {
            id: 1,
            medicine: "Amlodipine 5mg",
            remaining: 24,
            total: 30,
            threshold: 5
        },
        {
            id: 2,
            medicine: "Metformin 500mg",
            remaining: 18,
            total: 30,
            threshold: 5
        },
        {
            id: 3,
            medicine: "Vitamin D3",
            remaining: 4,
            total: 20,
            threshold: 5
        }
    ],

    notifications: [
        {
            id: 1,
            type: "success",
            title: "Dose Acknowledged",
            message: "Amlodipine acknowledgement recorded.",
            time: new Date().toISOString(),
            unread: true
        },
        {
            id: 2,
            type: "warning",
            title: "Low Medicine Stock",
            message: "Vitamin D3 stock is below the configured threshold.",
            time: new Date().toISOString(),
            unread: true
        },
        {
            id: 3,
            type: "info",
            title: "Device Connected",
            message: "ESP32 medicine box is connected.",
            time: new Date().toISOString(),
            unread: false
        }
    ]
};
