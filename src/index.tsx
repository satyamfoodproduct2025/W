import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import type { FC } from 'hono/jsx'

const app = new Hono()

// Serve static files from public directory
app.use('/static/*', serveStatic({ root: './public' }))

// Main application page
app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Library Work Automate - Dashboard</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="/static/styles.css">
</head>
<body>
    <!-- Payment Modal -->
    <div class="modal-overlay" id="paymentModal">
        <div class="modal-content">
            <div class="modal-header" id="modalHeader">Payment for [Month Year]</div>
            <div class="modal-info">
                <p>Student: <strong id="modalStudentName"></strong></p>
                <p>Required Payment: <strong id="modalRequiredAmount">₹0</strong></p>
            </div>
            <form id="paymentForm">
                <input type="hidden" id="modalMobile">
                <input type="hidden" id="modalYear">
                <input type="hidden" id="modalMonth">
                <div class="modal-options">
                    <label>
                        <input type="radio" name="paymentOption" value="full" checked id="fullPaymentRadio">
                        Full Payment: <strong id="fullPaymentAmountDisplay">₹0</strong>
                    </label>
                    <label>
                        <input type="radio" name="paymentOption" value="partial" id="partialPaymentRadio">
                        Fill Payment:
                        <input type="number" id="partialPaymentAmount" class="modal-input" placeholder="Enter Amount Paid" min="1" required disabled>
                    </label>
                    <input type="password" id="adminPaymentPassword" class="modal-input" placeholder="Admin Password" required style="margin-top: 20px;">
                </div>
                <button type="submit" class="modal-submit-btn">SUBMIT PAYMENT</button>
            </form>
        </div>
    </div>
    
    <!-- Payment Override Modal -->
    <div class="modal-overlay" id="paymentOverrideModal">
        <div class="modal-content">
            <div class="modal-header">Payment Override for <span id="overrideStudentName"></span></div>
            <p style="text-align: center;">Current Shifts: <strong id="overrideCurrentShifts">0</strong> | Default Rate: ₹<strong id="overrideDefaultRate">300</strong></p>
            <form id="paymentOverrideForm">
                <input type="hidden" id="overrideMobile">
                <div style="padding: 10px 0; border-top: 1px solid rgba(255,255,255,0.2); margin-top: 10px;">
                    <h4 style="color: var(--gradient-end); margin-top: 0;">1. Per-Shift Rate Override</h4>
                    <label style="font-weight: normal;">
                        New Rate per Shift:
                        <input type="number" id="newPerShiftRate" class="modal-input" placeholder="e.g., 250" min="0">
                    </label>
                    <p style="font-size: 0.8rem; color: #aaa; margin-bottom: 0;">(Leave blank to use default or Fixed Total.)</p>
                </div>
                <div style="padding: 10px 0; border-top: 1px solid rgba(255,255,255,0.2); margin-top: 10px;">
                     <h4 style="color: var(--gradient-end); margin-top: 0;">2. Fixed Total Payment</h4>
                    <label style="font-weight: normal;">
                        Total Payment for Current Shifts (<span id="totalShiftCount"></span>):
                        <input type="number" id="fixedTotalAmount" class="modal-input" placeholder="e.g., 500" min="0">
                    </label>
                    <p style="font-size: 0.8rem; color: #aaa; margin-bottom: 0;">(Overrides Per-Shift rate. Leave blank for rate calculation.)</p>
                </div>
                <input type="password" id="adminOverridePassword" class="modal-input" placeholder="Admin Password" required style="margin-top: 20px;">
                <button type="submit" class="modal-submit-btn">SAVE OVERRIDE</button>
                <button type="button" id="clearOverrideBtn" class="modal-submit-btn" style="background: #dc3545; margin-top: 10px;">CLEAR ALL OVERRIDES</button>
            </form>
        </div>
    </div>
    
    <!-- Student Action Modal -->
    <div class="modal-overlay" id="studentActionModal">
        <div class="modal-content" id="studentActionContent" style="max-width: 500px;">
            <div class="modal-header" id="studentActionHeader">Student Actions</div>
            <p class="student-name-hero" id="studentActionName" style="text-align: center; margin-bottom: 30px; font-size: 1.5rem;"></p>
            <div id="actionOptions"></div>
            <form id="replaceStudentForm" style="display: none; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.2);">
                <input type="hidden" id="replaceMobileTarget">
                <input type="hidden" id="replaceOriginalIndex">
                <h4 style="color: var(--gradient-end); margin-top: 0;">Replace / Edit Student Data</h4>
                 <input type="text" id="replaceFullName" class="modal-input" placeholder="Full Name" required>
                 <input type="text" id="replaceFatherName" class="modal-input" placeholder="Father Name" required>
                 <input type="text" id="replaceAddress" class="modal-input" placeholder="Address" required>
                 <input type="tel" id="replaceMobileNumber" class="modal-input" placeholder="Mobile Number (10 digits)" required minlength="10" maxlength="10">
                 <input type="date" id="replaceAdmissionDate" class="modal-input" required>
                 <input type="password" id="replaceAdminPassword" class="modal-input" placeholder="Admin Password" required style="margin-top: 10px;">
                <button type="submit" class="modal-submit-btn">SAVE CHANGES / REPLACE</button>
            </form>
            <div class="action-buttons-footer" style="justify-content: center;">
                <button class="modal-action-btn" id="closeStudentActionModal" type="button" style="width: 100%; background: none; border: 2px solid var(--gradient-end); color: var(--gradient-end);">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
        </div>
    </div>
    
    <!-- Login Panel -->
    <div class="login-container" id="loginPanel">
        <div class="header-text">
            <h2>Library Work</h2>
            <h1>Automate</h1>
        </div>
        <div class="tab-buttons">
            <button class="tab-button active" id="owner-tab">Owner Login</button>
            <button class="tab-button" id="student-tab">Student Login</button>
        </div>
        <form id="loginForm">
            <input type="hidden" id="loginType" value="owner">
            <div class="input-group">
                <i class="fas fa-mobile-alt"></i>
                <input type="text" id="mobile" placeholder="Mobile Number" required> 
            </div>
            <div class="input-group">
                <i class="fas fa-lock"></i>
                <input type="password" id="password" placeholder="Password" required>
            </div>
            <button type="submit" class="login-btn-final" id="loginSubmitBtn">OWNER LOGIN</button>
            <p id="errorMsg" class="error-message" style="display: none;"></p>
        </form>
    </div>

    <!-- Main Panel Container -->
    <div class="main-panel" id="mainPanel" style="display: none;">
        <!-- Dashboard panels will be dynamically shown/hidden here -->
        <div id="dashboardPanel"></div>
        <div id="studentViewPanel"></div>
        <div id="wowViewPanel"></div>
        <div id="seatGraphPanel"></div>
        <div id="payDetailsPanel"></div>
        <div id="pDetailsPanel"></div>
        <div id="attendanceViewPanel"></div>
        <div id="payActionPanel"></div>
        <div id="settingsPanel"></div>
        <div id="studentDashboardPanel"></div>
        <div id="studentPaymentPanel"></div>
    </div>

    <script src="/static/app.js"></script>
</body>
</html>
  `)
})

export default app
