# MediBox Care — Smart Medicine Reminder & Dispensing System

Stage 1: Responsive Caregiver Dashboard UI (Sample Data Mode)

## Folder Structure

```text
medical box/
├── index.html          # Main dashboard HTML structure
├── css/
│   └── styles.css      # Blue-and-white healthcare theme & responsive layout
├── js/
│   ├── sampleData.js   # Sample patient, device, schedule, stock, and alert data
│   └── app.js          # Dashboard rendering and interactive UI simulation
└── README.md           # Setup and testing instructions
```

## How to Run Locally

1. Open the `medical box` folder in VS Code (or any code editor).
2. **Option A (Recommended):** Install the **Live Server** extension in VS Code, right-click `index.html`, and select **Open with Live Server**.
3. **Option B (Python):** Open a terminal inside the `medical box` folder and run:
   ```bash
   python3 -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.
4. **Option C (Direct):** Double-click `index.html` to open it in Chrome, Edge, or Safari.
