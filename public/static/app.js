        // --- DOM Elements ---
        const loginPanel = document.getElementById('loginPanel');
        const mainPanel = document.getElementById('mainPanel'); 
        const dashboardPanel = document.getElementById('dashboardPanel');
        const studentViewPanel = document.getElementById('studentViewPanel'); 
        const logoutBtn = document.getElementById('logoutBtn');
        const loginForm = document.getElementById('loginForm');
        const loginType = document.getElementById('loginType');
        const mobileInput = document.getElementById('mobile');
        const passwordInput = document.getElementById('password');
        const errorMsg = document.getElementById('errorMsg');
        const ownerTab = document.getElementById('owner-tab');
        const studentTab = document.getElementById('student-tab');
        
        // Student Data Elements
        const studentsDataBtn = document.getElementById('studentsDataBtn');
        const backToDashboardBtn = document.getElementById('backToDashboardBtn');
        const studentForm = document.getElementById('studentForm');
        const studentTableBody = document.querySelector('#studentTable tbody');
        const toggleFormBtn = document.getElementById('toggleFormBtn'); 

        // Seat Data Elements
        const wowBtn = document.getElementById('wowBtn'); 
        const seatGraphBtn = document.getElementById('seatGraphBtn'); 
        const backFromSeatsBtn = document.getElementById('backFromSeatsBtn');
        const seatGraphPanel = document.getElementById('seatGraphPanel'); 
        
        // WOW Panel Elements
        const wowViewPanel = document.getElementById('wowViewPanel');
        const wowTableBody = document.getElementById('wowTableBody');
        const backFromWowBtn = document.getElementById('backFromWowBtn');

        // Seat Graph Panel specific elements
        const tableBody = document.querySelector('#bookingTable tbody');
        const seatCountInput = document.getElementById('seatCount');
        const setSeatsButton = document.getElementById('setSeatsButton');
        const adminControls = document.getElementById('adminControls');

        // Pay Details Elements
        const payDetailsBtn = document.getElementById('payDetailsBtn');
        const payDetailsPanel = document.getElementById('payDetailsPanel');
        const backFromPayDetailsBtn = document.getElementById('backFromPayDetailsBtn');
        
        // --- START: Payment Action Elements (UPDATED) ---
        const makePaymentBtn = document.getElementById('makePaymentBtn');
        const payActionPanel = document.getElementById('payActionPanel');
        const backFromPayActionBtn = document.getElementById('backFromPayActionBtn');
        const pDetailsBtn = document.getElementById('pDetailsBtn'); 
        const pPrintBtn = document.getElementById('pPrintBtn');

        // --- START: NEW P-DETAILS (PAYMENT MARKING) ELEMENTS ---
        const pDetailsPanel = document.getElementById('pDetailsPanel');
        const backFromPDetailsBtn = document.getElementById('backFromPDetailsBtn');
        
        // --- START: Attendance Panel Elements (UPDATED) ---
        const attendanceBtn = document.getElementById('attendanceBtn');
        const attendanceViewPanel = document.getElementById('attendanceViewPanel');
        const attendanceLogPanel = document.getElementById('attendanceLogPanel');
        const detailedAttendancePanel = document.getElementById('detailedAttendancePanel');
        
        const backFromAttendanceLogBtn = document.getElementById('backFromAttendanceLogBtn');
        let backToLogBtn = document.getElementById('backToLogBtn'); 

        // Summary Panel Elements
        const attendanceSummaryPanel = document.getElementById('attendanceSummaryPanel');
        const summaryStudentName = document.getElementById('summaryStudentName');
        const summaryAbsentCount = document.getElementById('summaryAbsentCount');
        const summaryPresentCount = document.getElementById('summaryPresentCount');

        // Calendar Grid Elements (NEW)
        const calendarGridContainer = document.getElementById('calendarGridContainer');
        const calendarMonthTitle = document.getElementById('calendarMonthTitle');
        
        // --- START: NEW STUDENT DASHBOARD ELEMENTS ---
        const studentDashboardPanel = document.getElementById('studentDashboardPanel');
        const studentWelcomeName = document.getElementById('studentWelcomeName');
        const studentSeatInfo = document.getElementById('studentSeatInfo');
        const studentAttendanceBtn = document.getElementById('studentAttendanceBtn');
        const studentPaymentBtn = document.getElementById('studentPaymentBtn');
        const studentHistoryBtn = document.getElementById('studentHistoryBtn');
        const studentLogoutBtn = document.getElementById('studentLogoutBtn');

        // --- START: NEW SETTINGS ELEMENTS (QR/GPS) ---
        const settingsPanel = document.getElementById('settingsPanel');
        const qrLocationBtn = document.getElementById('qrLocationBtn'); 
        const generateQRBtn = document.getElementById('generateQRBtn');
        const setLocationBtn = document.getElementById('setLocationBtn');
        const backFromSetupBtn = document.getElementById('backFromSetupBtn');
        
        // --- START: NEW STUDENT PAYMENT PANEL ELEMENTS ---
        const studentPaymentPanel = document.getElementById('studentPaymentPanel');
        const dueMonthsContainer = document.getElementById('dueMonthsContainer');
        const proceedToPayBtn = document.getElementById('proceedToPayBtn');
        const backFromStudentPaymentBtn = document.getElementById('backFromStudentPaymentBtn');
        
        // --- NEW MODAL ELEMENTS (for general payment marking) ---
        const paymentModal = document.getElementById('paymentModal');
        const modalHeader = document.getElementById('modalHeader');
        const modalStudentName = document.getElementById('modalStudentName');
        const modalRequiredAmount = document.getElementById('modalRequiredAmount');
        const modalMobile = document.getElementById('modalMobile');
        const modalYear = document.getElementById('modalYear');
        const modalMonth = document.getElementById('modalMonth');
        const fullPaymentRadio = document.getElementById('fullPaymentRadio');
        const fullPaymentAmountDisplay = document.getElementById('fullPaymentAmountDisplay');
        const partialPaymentRadio = document.getElementById('partialPaymentRadio');
        const partialPaymentAmountInput = document.getElementById('partialPaymentAmount');
        const paymentForm = document.getElementById('paymentForm');
        const adminPaymentPasswordInput = document.getElementById('adminPaymentPassword');
        
        // --- NEW MODAL ELEMENTS (for WOW Payment Override) ---
        const paymentOverrideModal = document.getElementById('paymentOverrideModal');
        const overrideStudentName = document.getElementById('overrideStudentName');
        const overrideCurrentShifts = document.getElementById('overrideCurrentShifts');
        const overrideDefaultRate = document.getElementById('overrideDefaultRate');
        const overrideMobile = document.getElementById('overrideMobile');
        const newPerShiftRateInput = document.getElementById('newPerShiftRate');
        const fixedTotalAmountInput = document.getElementById('fixedTotalAmount');
        const paymentOverrideForm = document.getElementById('paymentOverrideForm');
        const adminOverridePasswordInput = document.getElementById('adminOverridePassword');
        const clearOverrideBtn = document.getElementById('clearOverrideBtn');
        const totalShiftCount = document.getElementById('totalShiftCount');
        
        // --- NEW MODAL ELEMENTS (for Student Actions - Remove/Replace) ---
        const studentActionModal = document.getElementById('studentActionModal');
        const studentActionHeader = document.getElementById('studentActionHeader');
        const studentActionName = document.getElementById('studentActionName');
        const actionOptions = document.getElementById('actionOptions');
        const replaceStudentForm = document.getElementById('replaceStudentForm');
        const replaceMobileTarget = document.getElementById('replaceMobileTarget');
        const replaceOriginalIndex = document.getElementById('replaceOriginalIndex');
        const replaceFullNameInput = document.getElementById('replaceFullName');
        const replaceFatherNameInput = document.getElementById('replaceFatherName');
        const replaceAddressInput = document.getElementById('replaceAddress');
        const replaceMobileNumberInput = document.getElementById('replaceMobileNumber');
        const replaceAdmissionDateInput = document.getElementById('replaceAdmissionDate');
        const replaceAdminPasswordInput = document.getElementById('replaceAdminPassword');
        const closeStudentActionModal = document.getElementById('closeStudentActionModal');


        // --- Credentials ---
        const OWNER_MOBILE = '6201530654';
        const OWNER_PASSWORD = 'Avinash';

        // --- Global Data Store ---
        let studentRecords = [];
        // UPDATED: Added customRate and fixedTotalPayment to wowSeatRecords
        let wowSeatRecords = []; 
        let bookings = []; 
        let paymentRecords = [
            { mobile: '6201530654', year: 2025, month: 9, paidAmount: 900, requiredAmount: 900 }, // Full Paid Sep
            { mobile: '9876543210', year: 2025, month: 8, paidAmount: 300, requiredAmount: 300 }, // Full Paid Aug
            { mobile: '9876543210', year: 2025, month: 9, paidAmount: 200, requiredAmount: 300 }, // Partial Paid Sep
            { mobile: '9988776655', year: 2025, month: 8, paidAmount: 1200, requiredAmount: 1200 }, // Full Paid Aug
        ];
        
        let loggedInStudentMobile = null; 
        let libraryLocation = { lat: 25.6127, lng: 85.1589, range: 20, set: false }; 
        const LIBRARY_QR_CODE = "LibraryWorkAutomate_StaticQR_v1"; 

        // --- CURRENT DATE LOGIC ---
        const CURRENT_DATE = new Date();
        
        const currentMonthIndex = CURRENT_DATE.getMonth();
        const currentYear = CURRENT_DATE.getFullYear();
        
        // --- DUMMY DATA (Attendance remains the same) ---
        let attendanceRecords = [
            { mobile: '6201530654', date: '2025-10-11', times: [{ in: '9:00a', out: '1:00p' }] },
            { mobile: '6201530654', date: '2025-10-10', times: [{ in: '8:00a', out: '12:00p' }, { in: '2:10p', out: '5:15p' }] },
            { mobile: '6201530654', date: '2025-10-09', times: [] }, 
            { mobile: '6201530654', date: '2025-10-08', times: [{ in: '2:05p', out: '6:00p' }] },
            { mobile: '6201530654', date: '2025-10-07', times: [{ in: '2:00p', out: '6:10p' }] },
            { mobile: '6201530654', date: '2025-10-06', times: [] },
            { mobile: '6201530654', date: '2025-10-05', times: [{ in: '2:15p', out: '6:20p' }] },
            { mobile: '6201530654', date: '2025-10-04', times: [{ in: '2:15p', out: '6:20p' }] },
            { mobile: '6201530654', date: '2025-10-03', times: [{ in: '2:15p', out: '6:20p' }] },
            { mobile: '6201530654', date: '2025-10-02', times: [{ in: '2:15p', out: '6:20p' }] },
            { mobile: '6201530654', date: '2025-10-01', times: [{ in: '2:15p', out: '6:20p' }] },
            { mobile: '9876543210', date: '2025-10-11', times: [] },
            { mobile: '9876543210', date: '2025-10-10', times: [{ in: '10:00a', out: '2:00p' }] },
            { mobile: '9876543210', date: '2025-10-09', times: [{ in: '10:05a', out: '2:10p' }] },
            { mobile: '9876543210', date: '2025-10-08', times: [{ in: '10:00a', out: '2:05p' }] },
            { mobile: '9876543210', date: '2025-10-07', times: [] },
            { mobile: '9876543210', date: '2025-10-06', times: [{ in: '10:10a', out: '2:00p' }] },
            { mobile: '9876543210', date: '2025-10-05', times: [{ in: '10:10a', out: '2:00p' }] },
            { mobile: '9876543210', date: '2025-10-04', times: [{ in: '10:10a', out: '2:00p' }] },
            { mobile: '9876543210', date: '2025-10-03', times: [{ in: '10:10a', out: '2:00p' }] },
            { mobile: '9876543210', date: '2025-10-02', times: [{ in: '10:10a', out: '2:00p' }] },
            { mobile: '9876543210', date: '2025-10-01', times: [{ in: '10:10a', out: '2:00p' }] },
            { mobile: '9988776655', date: '2025-10-11', times: [{ in: '6:00a', out: '10:00a' }] },
            { mobile: '9988776655', date: '2025-10-10', times: [{ in: '6:00a', out: '10:00a' }] },
            { mobile: '9988776655', date: '2025-10-09', times: [{ in: '6:05a', out: '10:10a' }] },
            { mobile: '9988776655', date: '2025-10-08', times: [{ in: '6:02a', out: '10:05a' }] },
            { mobile: '9988776655', date: '2025-10-07', times: [{ in: '6:07a', out: '10:00a' }] },
            { mobile: '9988776655', date: '2025-10-06', times: [{ in: '6:01a', out: '10:03a' }] },
            { mobile: '9988776655', date: '2025-10-05', times: [{ in: '6:01a', out: '10:03a' }] },
            { mobile: '9988776655', date: '2025-10-04', times: [{ in: '6:01a', out: '10:03a' }] },
            { mobile: '9988776655', date: '2025-10-03', times: [{ in: '6:01a', out: '10:03a' }] },
            { mobile: '9988776655', date: '2025-10-02', times: [{ in: '6:01a', out: '10:03a' }] },
            { mobile: '9988776655', date: '2025-10-01', times: [{ in: '6:01a', out: '10:03a' }] },
        ];
        
        // --- Seat Details Logic (Graph) ---
        let TOTAL_SEATS = 50; 
        const MAX_SEATS = 500; 
        const SHIFTS = 4;
        const SECRET_CLICKS_REQUIRED = 6; 
        const DEFAULT_RATE_PER_SHIFT = 300; // Renamed from RATE_PER_SHIFT
        const shiftTimes = { 1: "6AM-10AM", 2: "10AM-2PM", 3: "2PM-6PM", 4: "6PM-10PM" };
        let clickCounter = 0; 
        let clickTimer = null; 
        const MAX_CLICK_DELAY = 400; 
        
        function updateSeatCount() {
            if (!seatCountInput) return;
            const newCount = parseInt(seatCountInput.value);
            
            if (newCount >= 1 && newCount <= MAX_SEATS) {
                TOTAL_SEATS = newCount;
                bookings = bookings.filter(b => b.seat <= TOTAL_SEATS);
                generateTable(); 
                alert(`कुल सीटें अब ${TOTAL_SEATS} पर सेट हो गई हैं।`);
                if(adminControls) { adminControls.classList.remove('show'); adminControls.style.display = 'none'; }
            } else {
                alert(` कृपया 1 और ${MAX_SEATS} के बीच एक वैध सीट संख्या दर्ज करें।`);
                seatCountInput.value = TOTAL_SEATS;
            }
        }

        function generateTable() {
            if (!tableBody) return; 
            tableBody.innerHTML = ''; 
            
            for (let i = 1; i <= TOTAL_SEATS; i++) { 
                const row = tableBody.insertRow();
                const seatNoCell = row.insertCell();
                seatNoCell.textContent = i;
                seatNoCell.classList.add('seat-number-cell'); 
                seatNoCell.addEventListener('click', handleSecretClick);

                for (let j = 1; j <= SHIFTS; j++) {
                    const shiftCell = row.insertCell();
                    const shiftBox = document.createElement('div');
                    shiftBox.classList.add('shift-box');
                    shiftBox.dataset.seat = i;
                    shiftBox.dataset.shift = j;
                    shiftBox.addEventListener('dblclick', handleBooking);
                    shiftCell.appendChild(shiftBox);
                }
            }
            updateTableStatus();
        }
        
        function getStudentDetailsByMobile(mobile) {
            return studentRecords.find(s => s.mobileNumber === mobile);
        }

        function handleBooking(event) {
            event.preventDefault();
            clearTimeout(clickTimer);
            clickCounter = 0;
            
            const box = event.currentTarget;
            const seat = parseInt(box.dataset.seat);
            const shift = parseInt(box.dataset.shift);
            
            const existingBookingIndex = bookings.findIndex(b => b.seat === seat && b.shift === shift);

            if (existingBookingIndex !== -1) {
                const existingBooking = bookings[existingBookingIndex];
                const confirmCancel = confirm(`सीट ${seat}, शिफ्ट ${shift} (${shiftTimes[shift]} - ${existingBooking.name || existingBooking.mobile}) को कैंसिल करना चाहते हैं?`);
                
                if (confirmCancel) {
                    const mobileToSync = existingBooking.mobile;
                    bookings.splice(existingBookingIndex, 1);
                    updateWowDataFromGraphByMobile(mobileToSync);
                    alert('बुकिंग कैंसिल कर दी गई है।');
                }
            } else {
                const mobileToBook = prompt(`सीट ${seat}, शिफ्ट ${shift} (${shiftTimes[shift]}) बुक करने के लिए छात्र का 10 अंकों का मोबाइल नंबर भरें:`);
                if (!mobileToBook || mobileToBook.length !== 10 || isNaN(mobileToBook)) {
                    if (mobileToBook !== null) alert("अमान्य मोबाइल नंबर। बुकिंग रद्द की गई।");
                    return;
                }
                
                const studentData = getStudentDetailsByMobile(mobileToBook);
                if (!studentData || !studentData.fullName) {
                    alert("छात्र रिकॉर्ड नहीं मिला या हटाया गया है। पहले 'Students Data' में छात्र को जोड़ें/रिप्लेस करें।");
                    return;
                }
                
                bookings.push({ seat, shift, name: studentData.fullName, address: studentData.address, mobile: studentData.mobileNumber });
                
                const wowRecord = wowSeatRecords.find(r => r.mobile === mobileToBook);
                if (!wowRecord) return; // Should not happen if data initialized properly
                
                wowRecord.seatNo = seat.toString();

                updateWowDataFromGraphByMobile(mobileToBook);
                alert(`${studentData.fullName} के लिए सीट ${seat}, शिफ्ट ${shift} बुक कर दी गई है!`);
            }
            updateTableStatus(); 
        }
        
        function handleSecretClick(event) {
            if (!adminControls) return; 
            event.preventDefault(); 
            clickCounter++;
            clearTimeout(clickTimer);
            if (clickCounter === SECRET_CLICKS_REQUIRED) {
                adminControls.classList.add('show');
                adminControls.style.display = 'flex';
                alert('एडमिन कंट्रोल पैनल सक्रिय हो गया है। अब आप सीटें सेट कर सकते हैं।');
                clickCounter = 0; 
                return;
            }
            clickTimer = setTimeout(() => { clickCounter = 0; }, MAX_CLICK_DELAY); 
        }

        function updateTableStatus() {
            document.querySelectorAll('#bookingTable .shift-box').forEach(box => { 
                const seat = parseInt(box.dataset.seat);
                const shift = parseInt(box.dataset.shift);
                const booking = bookings.find(b => b.seat === seat && b.shift === shift);
                box.classList.remove('available', 'booked');
                if (booking) {
                    box.classList.add('booked');
                    box.textContent = `${booking.name || booking.mobile.slice(-4)}\n(${booking.mobile.slice(-4)})`;
                } else {
                    box.classList.add('available');
                    box.textContent = 'Available';
                }
            });
        }
        
        // --- End Seat Graph Logic ---
        
        // --- WOW Logic ---
        const shiftIndexToTime = { 1: {start: '6AM', end: '10AM'}, 2: {start: '10AM', end: '2PM'}, 3: {start: '2PM', end: '6PM'}, 4: {start: '6PM', end: '10PM'} };
       
        function updateWowDataFromGraphByMobile(mobile, reRenderWow = true) {
            const wowRecord = wowSeatRecords.find(r => r.mobile === mobile);
            if (!wowRecord) return; 

            const bookedShifts = bookings.filter(b => b.mobile === mobile).sort((a, b) => a.shift - b.shift);
            const shiftCount = bookedShifts.length;
            
            if (shiftCount === 0) {
                wowRecord.seatNo = '';
            }
            
            let paymentAmount;
            
            // Logic for Custom Payment
            if (wowRecord.fixedTotalPayment && wowRecord.fixedTotalPayment > 0) {
                paymentAmount = wowRecord.fixedTotalPayment;
            } else if (wowRecord.customRate && wowRecord.customRate > 0) {
                 paymentAmount = shiftCount * wowRecord.customRate;
            } else {
                 paymentAmount = shiftCount * DEFAULT_RATE_PER_SHIFT;
            }


            if (bookedShifts.length === 0) {
                wowRecord.batchString = 'N/A';
            } else {
                let batchParts = [];
                let currentStartShiftIndex = null;
                for(let i = 0; i < SHIFTS; i++) {
                    const shiftIndex = i + 1;
                    const isBooked = bookedShifts.some(b => b.shift === shiftIndex);
                    if (isBooked) {
                        if (currentStartShiftIndex === null) currentStartShiftIndex = shiftIndex;
                    } else {
                        if (currentStartShiftIndex !== null) {
                            const startTime = shiftIndexToTime[currentStartShiftIndex].start;
                            const endTime = shiftIndexToTime[shiftIndex - 1].end;
                            batchParts.push(`${startTime}-${endTime}`);
                            currentStartShiftIndex = null;
                        }
                    }
                }
                if (currentStartShiftIndex !== null) {
                    const startTime = shiftIndexToTime[currentStartShiftIndex].start;
                    const endTime = shiftIndexToTime[SHIFTS].end;
                    batchParts.push(`${startTime}-${endTime}`);
                }
                wowRecord.batchString = batchParts.join(', ');
            }
            
            wowRecord.shifts = shiftCount; 
            wowRecord.payment = paymentAmount; 
            
            if (reRenderWow && wowViewPanel.style.display === 'block') renderWowTable();
        }

        function updateWowRecord(element, mobile, key, value) {
            const trimmedValue = value.trim();
            if (key !== 'seatNo') return;

            const originalBookingsForStudent = bookings.filter(b => b.mobile === mobile);
            const wowRecord = wowSeatRecords.find(r => r.mobile === mobile);
            if (!wowRecord) return;
            
            const originalSeatNo = wowRecord.seatNo;
            const studentData = getStudentDetailsByMobile(mobile);

            let seatNo = 0, shiftNo = null, isSingleShiftRequest = false;
            if (trimmedValue.includes('.')) {
                isSingleShiftRequest = true;
                const parts = trimmedValue.split('.');
                seatNo = parseInt(parts[0]);
                shiftNo = parseInt(parts[1]);
                if (isNaN(seatNo) || seatNo <= 0 || isNaN(shiftNo) || ![1, 2, 3, 4].includes(shiftNo)) {
                    alert("अमान्य प्रारूप। 'Seat.Shift' का उपयोग करें (जैसे, 5.1)। शिफ्ट 1, 2, 3, या 4 होना चाहिए।");
                    return;
                }
            } else if (trimmedValue) {
                seatNo = parseInt(trimmedValue);
                if (isNaN(seatNo) || seatNo <= 0) {
                     alert("अमान्य सीट संख्या।");
                     return;
                }
            }

            if (!trimmedValue) {
                bookings = bookings.filter(b => b.mobile !== mobile);
                wowRecord.seatNo = '';
            }
            else if (isSingleShiftRequest) {
                if (originalBookingsForStudent.length > 0 && originalBookingsForStudent.some(b => b.seat !== seatNo)) {
                    alert(`यह छात्र सीट ${originalSeatNo} पर है। सीट ${seatNo} पर बुकिंग करने से पहले कृपया पिछली बुकिंग साफ़ करें या सभी बुकिंग एक ही सीट पर रखें।`);
                    return;
                }
                
                // Check if this specific seat/shift is already booked by the student
                if (originalBookingsForStudent.some(b => b.seat === seatNo && b.shift === shiftNo)) {
                    alert(`छात्र के पास पहले से ही सीट ${seatNo}, शिफ्ट ${shiftNo} बुक है।`);
                    return;
                }
                
                // Check if this specific seat/shift is taken by someone else
                const isTaken = bookings.some(b => b.seat === seatNo && b.shift === shiftNo && b.mobile !== mobile);
                if (isTaken) {
                    alert(`त्रुटि: सीट ${seatNo}, शिफ्ट ${shiftNo} किसी अन्य छात्र द्वारा पहले ही ले ली गई है।`);
                    return;
                }
                bookings.push({ seat: seatNo, shift: shiftNo, name: studentData.fullName, address: studentData.address, mobile });
                wowRecord.seatNo = seatNo.toString();
                alert(`सीट ${seatNo}, शिफ्ट ${shiftNo} के लिए बुकिंग जोड़ दी गई है।`);
            }
            else {
                const conflicts = bookings.filter(b => b.seat === seatNo && b.mobile !== mobile);
                if (conflicts.length > 0) {
                    const conflictShifts = conflicts.map(c => c.shift).join(', ');
                    alert(`त्रुटि: पूरे दिन का आवंटन नहीं किया जा सकता। सीट ${seatNo} आंशिक रूप से अन्य छात्रों द्वारा शिफ्ट(ओं) पर कब्जा कर लिया गया है: ${conflictShifts}.`);
                    return;
                }
                // Remove any existing bookings for this student
                bookings = bookings.filter(b => b.mobile !== mobile);
                for (let i = 1; i <= 4; i++) {
                    bookings.push({ seat: seatNo, shift: i, name: studentData.fullName, address: studentData.address, mobile });
                }
                wowRecord.seatNo = seatNo.toString();
                alert(`${studentData.fullName} को सीट ${seatNo} के लिए पूरा दिन आवंटित किया गया।`);
            }
            updateWowDataFromGraphByMobile(mobile, true);
            updateTableStatus();
        }
        
        function handleWowPaymentDoubleClick(mobile) {
            const student = getStudentDetailsByMobile(mobile);
            const wowRecord = wowSeatRecords.find(r => r.mobile === mobile);
            
            if (!wowRecord || wowRecord.shifts === 0) {
                alert("पहले सीट/शिफ्ट आवंटित करें।");
                return;
            }

            overrideMobile.value = mobile;
            overrideStudentName.textContent = student.fullName || mobile;
            overrideCurrentShifts.textContent = wowRecord.shifts;
            overrideDefaultRate.textContent = DEFAULT_RATE_PER_SHIFT;
            
            // Display current override values
            newPerShiftRateInput.value = wowRecord.customRate || '';
            fixedTotalAmountInput.value = wowRecord.fixedTotalPayment || '';
            totalShiftCount.textContent = `${wowRecord.shifts} Shifts`;

            paymentOverrideModal.style.display = 'flex';
        }
        
        clearOverrideBtn.addEventListener('click', () => {
             const mobile = overrideMobile.value;
             const password = prompt("Overrides हटाने के लिए Admin Password दर्ज करें:");
             
             if (password !== OWNER_PASSWORD) {
                alert("Incorrect Admin Password!");
                return;
             }
             
             const wowRecord = wowSeatRecords.find(r => r.mobile === mobile);
             if (wowRecord) {
                 wowRecord.customRate = 0;
                 wowRecord.fixedTotalPayment = 0;
                 updateWowDataFromGraphByMobile(mobile, true);
                 hidePaymentOverrideModal();
                 alert("सभी पेमेंट ओवरराइड हटा दिए गए हैं। अब डिफ़ॉल्ट दर लागू होगी।");
             }
        });
        
        paymentOverrideForm.addEventListener('submit', (event) => {
            event.preventDefault();
            
            const mobile = overrideMobile.value;
            const newRate = parseInt(newPerShiftRateInput.value) || 0;
            const fixedTotal = parseInt(fixedTotalAmountInput.value) || 0;
            const password = adminOverridePasswordInput.value;
            
            if (password !== OWNER_PASSWORD) {
                alert("Incorrect Admin Password!");
                adminOverridePasswordInput.value = '';
                return;
            }
            
            const wowRecord = wowSeatRecords.find(r => r.mobile === mobile);
            if (wowRecord) {
                wowRecord.customRate = newRate;
                wowRecord.fixedTotalPayment = fixedTotal;
                
                updateWowDataFromGraphByMobile(mobile, true);
                hidePaymentOverrideModal();
                alert(`Payment Overrides Saved! \nPer Shift Rate: ${newRate || 'Default'}\nFixed Total: ${fixedTotal || 'None'}`);
            }
        });
        
        function hidePaymentOverrideModal() {
            paymentOverrideModal.style.display = 'none';
            paymentOverrideForm.reset();
            adminOverridePasswordInput.value = '';
        }
        
        function renderWowTable() {
            if (!wowTableBody) return;
            wowTableBody.innerHTML = '';
            
            studentRecords.forEach((student) => {
                const row = wowTableBody.insertRow();
                
                const wowRecord = wowSeatRecords.find(r => r.mobile === student.mobileNumber);
                if (!wowRecord) return; // Should not happen if initialization is correct

                const isSeatAssigned = wowRecord && wowRecord.seatNo;
                const highlightColor = '#d1e5f0'; 
                if (isSeatAssigned) row.style.backgroundColor = highlightColor;
                
                const seatNoCell = row.insertCell();
                const seatNoInput = document.createElement('input');
                seatNoInput.type = 'text';
                seatNoInput.className = 'wow-input-seat';
                seatNoInput.placeholder = 'Seat or S.Shift';
                
                const bookedShifts = bookings.filter(b => b.mobile === student.mobileNumber).sort((a, b) => a.shift - b.shift);
                let displaySeatValue = '';
                if (bookedShifts.length > 0) {
                    const seat = wowRecord.seatNo;
                    if (bookedShifts.length === 4) {
                        displaySeatValue = seat;
                    } else {
                        // Display the first booked shift number
                        displaySeatValue = `${seat}.${bookedShifts[0].shift}`;
                    }
                }
                seatNoInput.value = displaySeatValue;
                seatNoInput.onchange = function() {
                    updateWowRecord(this, student.mobileNumber, 'seatNo', this.value);
                };
                seatNoCell.appendChild(seatNoInput);

                row.insertCell().textContent = student.fullName || '--- REMOVED ---'; 
                row.insertCell().textContent = student.fatherName || '--- REMOVED ---'; 
                row.insertCell().textContent = student.address || '--- REMOVED ---'; 
                row.insertCell().textContent = student.mobileNumber;
                
                const batchCell = row.insertCell();
                const batchInput = document.createElement('textarea'); 
                batchInput.readOnly = true;
                batchInput.className = 'wow-batch-input';
                batchInput.value = wowRecord.batchString || 'N/A';
                batchCell.appendChild(batchInput);

                const shiftsCell = row.insertCell();
                shiftsCell.textContent = `${wowRecord.shifts || 0} Shift${(wowRecord.shifts || 0) !== 1 ? 's' : ''}`; 

                const paymentCell = row.insertCell();
                paymentCell.innerHTML = `₹${wowRecord.payment || 0}`;
                
                // Add Double-Click event handler to the Payment Cell
                if (wowRecord.shifts > 0) {
                     paymentCell.addEventListener('dblclick', () => handleWowPaymentDoubleClick(student.mobileNumber));
                }
                
                // Add indicators for override
                if (wowRecord.fixedTotalPayment > 0) {
                    paymentCell.innerHTML += `<br><span style="font-size: 0.7em; color: #f44336; font-weight: bold;">(Fixed Total)</span>`;
                } else if (wowRecord.customRate > 0) {
                    paymentCell.innerHTML += `<br><span style="font-size: 0.7em; color: #009688; font-weight: bold;">(Rate: ₹${wowRecord.customRate})</span>`;
                }
            });
        }
        
        // --- Pay Details Logic ---
        function getRequiredAmount(mobile) {
            const wowRecord = wowSeatRecords.find(r => r.mobile === mobile);
            if (!wowRecord) return DEFAULT_RATE_PER_SHIFT; // Default to 1 shift payment if not in WOW
            
            const shiftCount = wowRecord.shifts || 0;
            if (shiftCount === 0) return DEFAULT_RATE_PER_SHIFT;

            if (wowRecord.fixedTotalPayment && wowRecord.fixedTotalPayment > 0) {
                return wowRecord.fixedTotalPayment;
            } else if (wowRecord.customRate && wowRecord.customRate > 0) {
                return shiftCount * wowRecord.customRate;
            } else {
                return shiftCount * DEFAULT_RATE_PER_SHIFT;
            }
        }

        function getRemainingDueAmount(mobile, month, year) {
             const payment = paymentRecords.find(p => p.mobile === mobile && p.year === year && p.month === month);
             if (!payment) return 0;
             const remaining = payment.requiredAmount - payment.paidAmount;
             return remaining > 0 ? remaining : 0;
        }

        function renderPayDetailsTable() {
            const tableBody = document.getElementById('payDetailsTableBody');
            const headerRow = document.getElementById('payDetailsHeaderRow');
            const subHeaderRow = document.getElementById('payDetailsSubHeaderRow');
            if (!tableBody || !headerRow || !subHeaderRow) return;

            tableBody.innerHTML = ''; headerRow.innerHTML = ''; subHeaderRow.innerHTML = '';
            
            const today = CURRENT_DATE;
            today.setHours(0, 0, 0, 0);
            const currentMonth = today.getMonth(); 
            const currentYear = today.getFullYear();
            const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

            const monthHeaders = [];
            for (let i = 0; i < 3; i++) {
                let targetDate = new Date(currentYear, currentMonth - i, 1);
                monthHeaders.push({ 
                    name: monthNames[targetDate.getMonth()], 
                    month: targetDate.getMonth() + 1, 
                    year: targetDate.getFullYear(),
                    shortName: monthNames[targetDate.getMonth()]
                });
            }

            headerRow.innerHTML = `
                <th style="width: 4%;">RM</th>
                <th style="width: 4%;">MD</th>
                <th style="width: 4%;">SI</th>
                <th style="width: 18%;">Full Name</th>
                <th style="width: 18%;">Address / Mobile</th>
                <th style="width: 12%;">Admission Due</th>
                <th colspan="${monthHeaders.length}" style="width: 40%;">Payment Status (Last ${monthHeaders.length} Months)</th>
            `;
            
            subHeaderRow.innerHTML = `<th colspan="6"></th>`; 
            monthHeaders.forEach(header => {
                const th = document.createElement('th');
                th.className = 'month-sub-header';
                th.textContent = `${header.name} ${String(header.year).slice(-2)}`;
                subHeaderRow.appendChild(th);
            });

            studentRecords.forEach((student, index) => {
                const row = tableBody.insertRow();
                const admissionDate = new Date(student.admissionDate);
                
                let monthsSinceAdmission = (today.getFullYear() - admissionDate.getFullYear()) * 12 + (today.getMonth() - admissionDate.getMonth());
                if (today.getDate() < admissionDate.getDate()) monthsSinceAdmission--;
                
                const paidCount = paymentRecords.filter(p => p.mobile === student.mobileNumber).length;
                const md = Math.max(0, monthsSinceAdmission - paidCount);

                const admissionDay = admissionDate.getDate();
                const thisMonthDueDate = new Date(today.getFullYear(), today.getMonth(), admissionDay);
                let dayDiff = Math.floor((thisMonthDueDate - today) / (1000 * 60 * 60 * 24)); 
                
                let admissionDisplay;
                if (dayDiff > 0) { 
                    admissionDisplay = `<span class="admission-status admission-future">${dayDiff} day${dayDiff !== 1 ? 's' : ''} after</span>`;
                } else if (dayDiff === 0) { 
                    admissionDisplay = `<span class="admission-status admission-due">Due Today</span>`;
                } else { 
                    const daysLate = Math.abs(dayDiff);
                    admissionDisplay = `<span class="admission-status admission-late">${daysLate} day${daysLate !== 1 ? 's' : ''} late</span>`;
                }
                
                const wowRecord = wowSeatRecords.find(w => w.mobile === student.mobileNumber);
                let fullNameDisplay = student.fullName || '--- REMOVED ---';
                if (wowRecord) {
                    const currentWowRecord = wowSeatRecords.find(r => r.mobile === student.mobileNumber);
                    if (wowRecord.seatNo && currentWowRecord.shifts > 0) {
                        fullNameDisplay += ` (<span style="color: blue; font-weight: bold;">${wowRecord.seatNo}</span>-<span style="color: red; font-weight: bold;">${currentWowRecord.shifts}</span>)`;
                        
                        // Add override indicator
                        if (wowRecord.fixedTotalPayment > 0) {
                             fullNameDisplay += `<span style="color: #f44336; font-weight: bold;">*</span>`;
                        } else if (wowRecord.customRate > 0) {
                             fullNameDisplay += `<span style="color: #009688; font-weight: bold;">*</span>`;
                        }
                    }
                }
                
                // --- NEW RM Logic ---
                let rmDisplay = '-';
                const partialPayments = paymentRecords.filter(p => p.mobile === student.mobileNumber && p.requiredAmount > p.paidAmount);

                if (partialPayments.length > 0) {
                    const latestPartial = partialPayments.sort((a, b) => {
                        if (a.year !== b.year) return b.year - a.year;
                        return b.month - a.month;
                    })[0];
                    const remaining = latestPartial.requiredAmount - latestPartial.paidAmount;
                    const monthShort = monthNames[latestPartial.month - 1];
                    rmDisplay = `<span style="color: #ffc107; font-weight: bold;">(${remaining} ${monthShort})</span>`;
                }

                row.insertCell().innerHTML = rmDisplay; // RM column
                row.insertCell().textContent = md; // MD column
                row.insertCell().textContent = index + 1;
                row.insertCell().innerHTML = fullNameDisplay;
                row.insertCell().innerHTML = `<div class="address-cell">${student.address || '--- REMOVED ---'}<br>${student.mobileNumber}</div>`;
                row.insertCell().innerHTML = admissionDisplay;

                monthHeaders.forEach(header => {
                    const payment = paymentRecords.find(p => p.mobile === student.mobileNumber && p.year === header.year && p.month === header.month);
                    
                    const cell = row.insertCell();
                    if (payment) {
                        cell.innerHTML = '<span class="payment-cell">✓</span>';
                    } else {
                        cell.textContent = '';
                    }
                });
            });
        }
        
        // --- Modal Control Functions (General Payment) ---
        function showPaymentModal(mobile, year, month) {
            const student = getStudentDetailsByMobile(mobile);
            const requiredAmount = getRequiredAmount(mobile); 
            const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

            modalHeader.textContent = `Payment for ${monthNames[month - 1]} ${year}`;
            modalStudentName.textContent = student.fullName || '--- REMOVED ---';
            modalRequiredAmount.textContent = `₹${requiredAmount}`;
            fullPaymentAmountDisplay.textContent = `₹${requiredAmount}`;
            partialPaymentAmountInput.min = 1;
            partialPaymentAmountInput.max = requiredAmount - 1; 

            modalMobile.value = mobile;
            modalYear.value = year;
            modalMonth.value = month;
            
            // Reset state
            fullPaymentRadio.checked = true;
            partialPaymentRadio.checked = false;
            partialPaymentAmountInput.disabled = true;
            partialPaymentAmountInput.value = '';
            adminPaymentPasswordInput.value = '';
            
            paymentModal.style.display = 'flex';
        }
        
        function hidePaymentModal() {
            paymentModal.style.display = 'none';
        }

        // --- Event Handlers for Modal (General Payment) ---
        partialPaymentRadio.addEventListener('change', () => {
            if (partialPaymentRadio.checked) {
                partialPaymentAmountInput.disabled = false;
                partialPaymentAmountInput.focus();
            } else {
                partialPaymentAmountInput.disabled = true;
                partialPaymentAmountInput.value = '';
            }
        });
        
        fullPaymentRadio.addEventListener('change', () => {
            if (fullPaymentRadio.checked) {
                partialPaymentAmountInput.disabled = true;
                partialPaymentAmountInput.value = '';
            }
        });
        
        paymentForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const mobile = modalMobile.value;
            const year = parseInt(modalYear.value);
            const month = parseInt(modalMonth.value);
            const requiredAmount = parseInt(modalRequiredAmount.textContent.replace('₹', ''));
            const password = adminPaymentPasswordInput.value;

            if (password !== OWNER_PASSWORD) {
                alert("Incorrect Admin Password!");
                adminPaymentPasswordInput.value = '';
                return;
            }
            
            let paidAmount;
            if (fullPaymentRadio.checked) {
                paidAmount = requiredAmount;
            } else {
                paidAmount = parseInt(partialPaymentAmountInput.value);
                if (isNaN(paidAmount) || paidAmount <= 0 || paidAmount >= requiredAmount) {
                     alert(`Fill Payment must be between 1 and ${requiredAmount - 1}.`);
                     return;
                }
            }
            
            // Remove existing record if found (for re-marking/correction)
            const existingIndex = paymentRecords.findIndex(p => p.mobile === mobile && p.year === year && p.month === month);
            if (existingIndex > -1) {
                 paymentRecords.splice(existingIndex, 1);
            }
            
            // Add new payment record
            paymentRecords.push({ mobile, year, month, requiredAmount, paidAmount });
            
            alert(`Payment recorded for ${getStudentDetailsByMobile(mobile).fullName || mobile}.\nPaid: ₹${paidAmount}/${requiredAmount}`);
            
            hidePaymentModal();
            renderPDetailsFullYearView(); 
            renderPayDetailsTable(); // Update Pay Details table after marking
        });


        // Handle PDetails Marking
        function handlePDetailsMarking(event) {
            const cell = event.currentTarget;
            if (cell.textContent.includes('-')) return; 

            const mobile = cell.dataset.mobile;
            const year = parseInt(cell.dataset.year);
            const month = parseInt(cell.dataset.month);
            
            // Calculate the required amount dynamically
            const requiredAmount = getRequiredAmount(mobile);
            
            // If already paid, prompt for removal/correction
            const existingPayment = paymentRecords.find(p => p.mobile === mobile && p.year === year && p.month === month);
            if (existingPayment) {
                 const confirmDelete = prompt(`Payment already recorded (₹${existingPayment.paidAmount}/${existingPayment.requiredAmount}). Enter owner password to REMOVE/MODIFY it:`);
                 if (confirmDelete === OWNER_PASSWORD) {
                     paymentRecords.splice(paymentRecords.findIndex(p => p.mobile === mobile && p.year === year && p.month === month), 1);
                     renderPDetailsFullYearView();
                     renderPayDetailsTable();
                     alert("Payment removed successfully.");
                 } else if (confirmDelete !== null) {
                      alert("Incorrect password! Action cancelled.");
                 }
                 return;
            }

            showPaymentModal(mobile, year, month);
        }

        function renderPDetailsFullYearView() {
            const tableBody = document.getElementById('pDetailsTableBodyFullYear');
            const headerRow = document.getElementById('pDetailsHeaderRowFullYear');
            const subHeaderRow = document.getElementById('pDetailsSubHeaderRowFullYear');
            if (!tableBody || !headerRow || !subHeaderRow) return;

            tableBody.innerHTML = ''; headerRow.innerHTML = ''; subHeaderRow.innerHTML = '';
            
            const today = CURRENT_DATE; 
            const currentYear = today.getFullYear();
            const monthShortNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

            headerRow.innerHTML = `
                <th style="width: 4%;">SI</th>
                <th style="width: 18%;">Full Name</th>
                <th style="width: 18%;">Address / Mobile</th>
                <th colspan="12" style="text-align: center;">Payment Status for ${currentYear}</th>
            `;
            
            subHeaderRow.innerHTML = `<th colspan="3"></th>`; 
            monthShortNames.forEach(name => {
                const th = document.createElement('th');
                th.className = 'month-sub-header';
                th.textContent = name;
                subHeaderRow.appendChild(th);
            });

            studentRecords.forEach((student, index) => {
                const row = tableBody.insertRow();
                const admissionDate = new Date(student.admissionDate);
                admissionDate.setHours(0,0,0,0); 
                
                row.insertCell().textContent = index + 1;

                const wowRecord = wowSeatRecords.find(w => w.mobile === student.mobileNumber);
                let fullNameDisplay = student.fullName || '--- REMOVED ---';
                if (wowRecord) {
                    const currentWowRecord = wowSeatRecords.find(r => r.mobile === student.mobileNumber);
                    if (wowRecord.seatNo && currentWowRecord.shifts > 0) {
                        fullNameDisplay += ` (<span style="color: blue; font-weight: bold;">${wowRecord.seatNo}</span>-<span style="color: red; font-weight: bold;">${currentWowRecord.shifts}</span>)`;
                        // Add override indicator
                        if (wowRecord.fixedTotalPayment > 0) {
                             fullNameDisplay += `<span style="color: #f44336; font-weight: bold;">*</span>`;
                        } else if (wowRecord.customRate > 0) {
                             fullNameDisplay += `<span style="color: #009688; font-weight: bold;">*</span>`;
                        }
                    }
                }
                row.insertCell().innerHTML = fullNameDisplay;

                row.insertCell().innerHTML = `<div class="address-cell">${student.address || '--- REMOVED ---'}<br>${student.mobileNumber}</div>`;

                for (let i = 0; i < 12; i++) { 
                    const cell = row.insertCell();
                    cell.style.textAlign = 'center';
                    
                    let isMonthActive = true;
                    if (admissionDate.getFullYear() > currentYear) {
                        isMonthActive = false; 
                    } else if (admissionDate.getFullYear() === currentYear && admissionDate.getMonth() > i) {
                        isMonthActive = false; 
                    }
                    
                    if (!isMonthActive) {
                        cell.innerHTML = '<span style="color: #999; font-weight: bold;">-</span>';
                    } else {
                        const payment = paymentRecords.find(p => p.mobile === student.mobileNumber && p.year === currentYear && p.month === (i + 1));
                        
                        if (payment) {
                            const remaining = payment.requiredAmount - payment.paidAmount;
                            if (remaining > 0) {
                                // Partial Payment
                                cell.innerHTML = `<span class="payment-cell" style="color: #ffc107;">✓</span> <span style="font-size: 0.7em; color: #ffc107;">(₹${remaining} Due)</span>`;
                            } else {
                                // Full Payment
                                cell.innerHTML = '<span class="payment-cell">✓</span>';
                            }
                        }
                        
                        cell.dataset.mobile = student.mobileNumber;
                        cell.dataset.year = currentYear;
                        cell.dataset.month = i + 1; 
                        cell.style.cursor = 'pointer';
                        cell.addEventListener('dblclick', handlePDetailsMarking);
                    }
                }
            });
        }
        
        // --- Attendance Logic ---
        function getDaysInMonth(year, month) {
            return new Date(year, month + 1, 0).getDate();
        }

        function calculateAttendanceCounts(mobile, year, month) {
            const today = CURRENT_DATE; 
            const daysInMonth = getDaysInMonth(year, month);
            let presentCount = 0;
            let absentCount = 0;

            for (let day = 1; day <= daysInMonth; day++) {
                const date = new Date(year, month, day);
                if (date > today) continue; 
                
                const dateString = date.toISOString().split('T')[0];
                const attendanceRecord = attendanceRecords.find(r => r.mobile === mobile && r.date === dateString);
                
                if (attendanceRecord && attendanceRecord.times.length > 0) {
                    presentCount++;
                } else {
                    absentCount++;
                }
            }
            return { presentCount, absentCount };
        }
        
        function handleAttendanceRowDoubleClick(event) {
            const row = event.currentTarget;
            const mobile = row.dataset.mobile;
            const student = studentRecords.find(s => s.mobileNumber === mobile);
            
            if (!student) return;

            const currentMonth = CURRENT_DATE.getMonth();
            const currentYear = CURRENT_DATE.getFullYear();
            const counts = calculateAttendanceCounts(mobile, currentYear, currentMonth);
            
            const wowRecord = wowSeatRecords.find(w => w.mobile === student.mobileNumber);
            let nameDisplay = student.fullName || '--- REMOVED ---';
            if (wowRecord && wowRecord.seatNo && wowRecord.shifts > 0) {
                 nameDisplay += ` (Seat: <b style="color: blue;">${wowRecord.seatNo}</b> - Shift(s): <b style="color: red;">${wowRecord.shifts}</b>)`;
            }

            summaryStudentName.innerHTML = nameDisplay;
            summaryAbsentCount.textContent = counts.absentCount;
            summaryPresentCount.textContent = counts.presentCount;
            
            attendanceLogPanel.style.display = 'none';
            detailedAttendancePanel.style.display = 'block';

            renderDetailedAttendanceTable(mobile, currentYear, currentMonth);
            
            backToLogBtn.textContent = "< Back to Log";
            backToLogBtn.onclick = showAttendanceView; 
        }


        function renderAttendanceTable() {
            const tableBody = document.getElementById('attendanceTableBody');
            const headerRow = document.getElementById('attendanceHeaderRow');
            const subHeaderRow = document.getElementById('attendanceSubHeaderRow');
            if (!tableBody || !headerRow || !subHeaderRow) return;

            tableBody.innerHTML = ''; headerRow.innerHTML = ''; subHeaderRow.innerHTML = '';

            const today = CURRENT_DATE; 
            const currentMonth = today.getMonth();
            const currentYear = today.getFullYear();
            const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
            const currentMonthName = monthNames[currentMonth];

            const dateHeaders = [];
            for (let i = 0; i < 6; i++) {
                let date = new Date(today);
                date.setDate(today.getDate() - i);
                dateHeaders.push(date);
            }

            headerRow.innerHTML = `
                <th colspan="2" style="width: 25%; text-align: center;">${currentMonthName} Log</th>
                <th colspan="6" style="width: 75%; text-align: center;">Last 6 Days (Newest to Oldest)</th>
            `;

            subHeaderRow.innerHTML = `
                <th style="width: 5%; border-color: #f44336 !important;">Absent No.</th>
                <th style="width: 20%; border-color: var(--gradient-start) !important;">Full Name</th>
            `;
            dateHeaders.forEach(date => {
                const th = document.createElement('th');
                th.className = 'date-sub-header';
                th.textContent = `${date.getDate()} (${date.toDateString().slice(0, 3)})`;
                subHeaderRow.appendChild(th);
            });
            
            studentRecords.forEach((student, index) => {
                const row = document.getElementById('attendanceTableBody').insertRow();
                row.dataset.mobile = student.mobileNumber;
                row.addEventListener('dblclick', handleAttendanceRowDoubleClick);
                
                const { absentCount } = calculateAttendanceCounts(student.mobileNumber, currentYear, currentMonth);

                const wowRecord = wowSeatRecords.find(w => w.mobile === student.mobileNumber);
                let fullNameDisplay = `${index + 1}. ${student.fullName || '--- REMOVED ---'}`;
                 if (wowRecord) {
                    const currentWowRecord = wowSeatRecords.find(r => r.mobile === student.mobileNumber);
                    if (wowRecord.seatNo && currentWowRecord.shifts > 0) {
                        fullNameDisplay += `<br><span style="font-size: 0.8em; color: #555;">   Seat: <b style="color: blue;">${wowRecord.seatNo}</b> - Shift(s): <b style="color: red;">${currentWowRecord.shifts}</b></span>`;
                    }
                }

                row.insertCell().innerHTML = `<div class="attendance-absent">${absentCount}</div>`;
                row.insertCell().innerHTML = fullNameDisplay;

                dateHeaders.forEach(date => {
                    const dateString = date.toISOString().split('T')[0];
                    const attendanceRecord = attendanceRecords.find(r => r.mobile === student.mobileNumber && r.date === dateString);

                    const cell = row.insertCell();
                    if (attendanceRecord && attendanceRecord.times.length > 0) {
                        cell.className = 'attendance-present';
                        cell.innerHTML = attendanceRecord.times.map(t => `${t.in} - ${t.out}`).join(' / ');
                    } else {
                        cell.className = 'attendance-absent';
                        if (date.toDateString() === today.toDateString()) {
                            cell.textContent = 'Pending';
                        } else {
                            cell.textContent = 'A';
                        }
                    }
                });
            });
        }
        
        function renderDetailedAttendanceTable(mobile, year, month) {
            const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
            
            calendarMonthTitle.textContent = `${monthNames[month]} ${year} Attendance`;
            
            let dayLabels = [];
            while (calendarGridContainer.children.length > 0) {
                if (calendarGridContainer.children.length <= 7) {
                    dayLabels.unshift(calendarGridContainer.lastChild); 
                }
                calendarGridContainer.removeChild(calendarGridContainer.lastChild);
            }
            dayLabels.reverse().forEach(label => calendarGridContainer.appendChild(label));

            const daysInMonth = getDaysInMonth(year, month);
            const firstDayOfMonth = new Date(year, month, 1);
            const startDay = firstDayOfMonth.getDay(); 
            
            for (let i = 0; i < startDay; i++) {
                const paddingBox = document.createElement('div');
                paddingBox.className = 'date-box padding';
                paddingBox.innerHTML = '<div class="date-box-header"></div>';
                calendarGridContainer.appendChild(paddingBox);
            }
            
            for (let day = 1; day <= daysInMonth; day++) {
                const date = new Date(year, month, day);
                const dateString = date.toISOString().split('T')[0];
                const attendanceRecord = attendanceRecords.find(r => r.mobile === mobile && r.date === dateString);
                
                const dateBox = document.createElement('div');
                dateBox.classList.add('date-box');
                dateBox.innerHTML = `<div class="date-box-header">${day}</div><div class="date-box-body"></div>`;

                const body = dateBox.querySelector('.date-box-body');
                
                if (date > CURRENT_DATE) {
                    dateBox.classList.add('future');
                    body.textContent = '---'; 
                    body.style.color = '#666';
                }
                else if (attendanceRecord && attendanceRecord.times.length > 0) {
                    dateBox.classList.add('present');
                    body.innerHTML = attendanceRecord.times.map(t => `${t.in} - ${t.out}`).join(' / ');
                    body.style.color = '#155724'; 
                } else {
                    dateBox.classList.add('absent');
                    body.textContent = 'ABSENT';
                    body.style.color = '#721c24'; 
                }

                calendarGridContainer.appendChild(dateBox);
            }
        }
        
        function showPayActionPanel() {
             showPanel(payActionPanel);
        }
        
        const allContentPanels = [
            dashboardPanel, studentViewPanel, wowViewPanel, seatGraphPanel, 
            payDetailsPanel, attendanceViewPanel, payActionPanel, pDetailsPanel,
            settingsPanel, studentDashboardPanel, studentPaymentPanel 
        ];
        
        function switchTab(type) {
            document.getElementById('loginType').value = type;
            ownerTab.classList.remove('active');
            studentTab.classList.remove('active');
            errorMsg.style.display = 'none';
            mobileInput.value = '';
            passwordInput.value = '';
            document.getElementById('loginSubmitBtn').textContent = type.toUpperCase() + ' LOGIN';
            if (type === 'owner') ownerTab.classList.add('active');
            else studentTab.classList.add('active');
        }
        
        function showPanel(panelToShow) {
            loginPanel.style.display = 'none';
            mainPanel.style.display = 'block';
            allContentPanels.forEach(p => p.style.display = 'none');
            panelToShow.style.display = 'block';
            
            // --- NEW: History API Push State ---
            // If showing dashboard, reset history or push dashboard state
            if (panelToShow === dashboardPanel || panelToShow === studentDashboardPanel) {
               // We don't push state here generally to avoid stack buildup unless navigating from login
            } else {
               // Sub-panel: Push to history
               history.pushState({ panel: panelToShow.id }, '', '');
            }
            
            // Hide all modals if any content panel is shown
            hidePaymentModal();
            hidePaymentOverrideModal();
            hideStudentActionModal();
        }
        
        // --- NEW: Mobile Back Button Handler (History API) ---
        window.onpopstate = function(event) {
            // If state exists (we pushed it previously)
            if (event.state && event.state.panel) {
                // In a complex app, we would load that panel. 
                // BUT, since we want the back button to go "UP" to dashboard:
                // We check if we are logged in.
                if (loggedInStudentMobile) {
                    showPanel(studentDashboardPanel);
                } else {
                    showPanel(dashboardPanel);
                }
            } else {
                // No state means we are back at the start (Dashboard or Login)
                if (loggedInStudentMobile) {
                    showPanel(studentDashboardPanel);
                } else {
                    // Check if we are logged in as owner
                    if (loginPanel.style.display === 'none') {
                        showPanel(dashboardPanel);
                    } else {
                        // Already at login, do nothing (browser will exit)
                    }
                }
            }
        };

        function showDashboard() { 
            showPanel(dashboardPanel); 
            // Clear future history stack if possible, or just push dashboard state
            history.replaceState({ panel: 'dashboard' }, '', '');
        }

        function showLogin() {
            mainPanel.style.display = 'none';
            loginPanel.style.display = 'block';
            loggedInStudentMobile = null; 
            switchTab('owner'); 
            history.replaceState({ panel: 'login' }, '', '');
        }

        function showStudentView() {
            showPanel(studentViewPanel);
            renderStudentTable(); 
        }
 
        function showSeatGraphView() { 
            showPanel(seatGraphPanel);
            generateTable();
            updateTableStatus(); 
            if(adminControls) adminControls.classList.remove('show');
            if(adminControls) adminControls.style.display = 'none';
        }
        
        function showWowView() {
            showPanel(wowViewPanel);
            renderWowTable();
        }
        
        function showPayDetailsView() {
            showPanel(payDetailsPanel); 
            renderPayDetailsTable(); 
        }
        
        function showAttendanceView() {
            showPanel(attendanceViewPanel);
            attendanceLogPanel.style.display = 'block';
            detailedAttendancePanel.style.display = 'none'; 
            renderAttendanceTable();
        }
        
        function showSettingsPanel() {
            showPanel(settingsPanel);
        }

        const allPanels = [
            loginPanel, dashboardPanel, studentViewPanel, seatGraphPanel, 
            wowViewPanel, payDetailsPanel, attendanceViewPanel, payActionPanel, 
            mainPanel, pDetailsPanel, settingsPanel, studentDashboardPanel, studentPaymentPanel
        ];
        let originalDisplays = {};

        function printPanel(panelId) {
            allPanels.forEach(p => { originalDisplays[p.id] = p.style.display; });
            
            const attendanceLogOriginalDisplay = attendanceLogPanel.style.display;
            const detailedAttendanceOriginalDisplay = detailedAttendancePanel.style.display;

            allPanels.forEach(p => p.style.display = 'none');
            mainPanel.style.display = 'block';
            
            const panelToPrint = document.getElementById(panelId);
            if (panelToPrint) {
                if (panelId === 'attendanceViewPanel') {
                    attendanceLogPanel.style.setProperty('display', 'block', 'important');
                    detailedAttendancePanel.style.setProperty('display', 'block', 'important');
                } else {
                    panelToPrint.style.setProperty('display', 'block', 'important');
                }
            }

            window.print();
            
            setTimeout(() => {
                allPanels.forEach(p => {
                    p.style.removeProperty('display');
                    p.style.display = originalDisplays[p.id];
                });
                attendanceLogPanel.style.display = attendanceLogOriginalDisplay;
                detailedAttendancePanel.style.display = detailedAttendanceOriginalDisplay;
            }, 500);
        }

        function toggleForm() {
            if (studentForm.style.display === 'grid') {
                studentForm.style.display = 'none';
                toggleFormBtn.innerHTML = '<i class="fas fa-plus"></i> Add New';
                studentForm.reset();
            } else {
                studentForm.style.display = 'grid';
                toggleFormBtn.innerHTML = '<i class="fas fa-minus"></i> Hide';
            }
        }
        
        function generatePassword(fullName, mobile) {
            const namePart = fullName.trim().toUpperCase().replace(/[^A-Z\s]/g, '').slice(0, 4);
            const mobilePart = mobile.slice(-4);
            return namePart.replace(/\s/g, '') + mobilePart;
        }
        
        function generateRandomStudents(count) {
            const firstNames = ["Rahul", "Priya", "Amit", "Sneha", "Vikas", "Anjali", "Suresh", "Kirti", "Raj", "Neha"];
            const lastNames = ["Kumar", "Singh", "Sharma", "Verma", "Yadav", "Gupta", "Jha", "Mehta", "Rai", "Mishra"];
            const cities = ["Patna", "Delhi", "Mumbai", "Kolkata", "Bengaluru", "Pune", "Lucknow"];
            const newRecords = [];
            for (let i = 0; i < count; i++) {
                const fullName = firstNames[Math.floor(Math.random() * firstNames.length)] + " " + lastNames[Math.floor(Math.random() * lastNames.length)];
                const fatherName = firstNames[Math.floor(Math.random() * lastNames.length)] + " " + lastNames[Math.floor(Math.random() * lastNames.length)];
                const mobileNumber = '9' + Math.random().toString().slice(2, 11);
                const address = cities[Math.floor(Math.random() * cities.length)];
                const date = new Date(Date.now() - Math.random() * 1.577e+10);
                const admissionDate = date.toISOString().split('T')[0];
                const password = generatePassword(fullName, mobileNumber);
                newRecords.push({ fullName, fatherName, address, mobileNumber, admissionDate, userName: mobileNumber, password });
            }
            return newRecords;
        }

        function renderStudentTable() {
            studentTableBody.innerHTML = ''; 
            studentRecords.forEach((record, index) => {
                const row = studentTableBody.insertRow();
                row.dataset.mobile = record.mobileNumber;
                row.addEventListener('dblclick', () => handleStudentRowDoubleClick(record.mobileNumber, index));
                
                row.insertCell().textContent = index + 1; 
                row.insertCell().textContent = record.fullName || '--- REMOVED ---';
                row.insertCell().textContent = record.fatherName || '--- REMOVED ---'; 
                row.insertCell().textContent = record.address || '--- REMOVED ---';
                row.insertCell().textContent = record.mobileNumber || '---';
                row.insertCell().textContent = record.admissionDate || '---';
                row.insertCell().textContent = record.userName || '---';
                row.insertCell().textContent = record.password || '---'; 
            });
        }
        
        function handleStudentRowDoubleClick(mobile, index) {
            const student = studentRecords[index];
            const isRemoved = !student.fullName;
            
            replaceMobileTarget.value = mobile;
            replaceOriginalIndex.value = index;
            studentActionName.textContent = student.fullName || `Index ${index + 1} (REMOVED)`;
            studentActionHeader.textContent = isRemoved ? 'Re-Add Student' : 'Student Actions';

            // Show options or form based on status
            actionOptions.innerHTML = '';
            replaceStudentForm.style.display = 'none';

            if (isRemoved) {
                 // Pre-fill mobile and admission date for reference, but allow changing
                 replaceMobileNumberInput.value = student.mobileNumber || '';
                 replaceAdmissionDateInput.value = student.admissionDate || '';
                 replaceFullNameInput.value = '';
                 replaceFatherNameInput.value = '';
                 replaceAddressInput.value = '';
                 replaceMobileNumberInput.readOnly = false; // Allow changing mobile/admission for new entry
                 
                 // Show the form directly for re-adding
                 replaceStudentForm.style.display = 'block';
            } else {
                // Show action buttons for existing student
                actionOptions.innerHTML = `
                     <button class="dashboard-btn" id="removeStudentBtn" style="background: linear-gradient(135deg, #dc3545, #f44336); margin-bottom: 20px;">
                        <i class="fas fa-trash"></i> Student Name Remove (Keep Index)
                     </button>
                     <button class="dashboard-btn" id="replaceNameBtn" style="background: linear-gradient(135deg, #28a745, #4caf50);">
                        <i class="fas fa-edit"></i> Replace / Edit Name
                     </button>
                `;
                
                document.getElementById('removeStudentBtn').addEventListener('click', () => handleRemoveStudent(mobile, index));
                document.getElementById('replaceNameBtn').addEventListener('click', () => handleReplaceStart(student));
            }

            studentActionModal.style.display = 'flex';
        }

        function handleRemoveStudent(mobile, index) {
            const password = prompt(`'${studentRecords[index].fullName}' को हटाने के लिए Admin Password दर्ज करें:`);
            if (password !== OWNER_PASSWORD) {
                alert("Incorrect Admin Password! Removal cancelled.");
                return;
            }

            // **MODIFIED LOGIC: Clear all fields except the reserved slot.**
            // We keep the old mobile/admission date in the JS object 
            // but wipe the display fields to make the slot ready for replacement.
            
            studentRecords[index].fullName = null;
            studentRecords[index].fatherName = null;
            studentRecords[index].address = null;
            // Keep mobile, admissionDate, userName, password in the record, but clear visible parts:
            studentRecords[index].userName = null;
            studentRecords[index].password = null;
            
            // Clear seat bookings for the removed student
            bookings = bookings.filter(b => b.mobile !== mobile);
            const wowIndex = wowSeatRecords.findIndex(w => w.mobile === mobile);
            if (wowIndex > -1) {
                // Clear WOW specific data as well
                wowSeatRecords[wowIndex] = { mobile: mobile, seatNo: '', batchString: 'N/A', shifts: 0, payment: 0, customRate: 0, fixedTotalPayment: 0 };
            }

            alert(`Student ${mobile} removed (Index kept).`);
            hideStudentActionModal();
            renderStudentTable();
            renderWowTable(); 
        }

        function handleReplaceStart(student) {
            // Fill form with current data for editing
            replaceMobileTarget.value = student.mobileNumber;
            replaceFullNameInput.value = student.fullName;
            replaceFatherNameInput.value = student.fatherName;
            replaceAddressInput.value = student.address;
            replaceMobileNumberInput.value = student.mobileNumber;
            replaceAdmissionDateInput.value = student.admissionDate;
            replaceMobileNumberInput.readOnly = false;
            
            // Hide action buttons, show the form
            actionOptions.style.display = 'none';
            replaceStudentForm.style.display = 'block';
        }
        
        replaceStudentForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const originalMobile = replaceMobileTarget.value;
            const index = parseInt(replaceOriginalIndex.value);
            const newFullName = replaceFullNameInput.value.trim();
            const newFatherName = replaceFatherNameInput.value.trim();
            const newAddress = replaceAddressInput.value.trim();
            const newMobile = replaceMobileNumberInput.value.trim();
            const newAdmissionDate = replaceAdmissionDateInput.value;
            const password = replaceAdminPasswordInput.value;
            
            if (password !== OWNER_PASSWORD) {
                alert("Incorrect Admin Password! Update cancelled.");
                replaceAdminPasswordInput.value = '';
                return;
            }
            
            if (newMobile.length !== 10 || isNaN(newMobile)) {
                 alert("Please enter a valid 10-digit mobile number."); return;
            }
            
            // Check for mobile conflict if mobile number changes
            if (originalMobile !== newMobile && studentRecords.some(r => r.mobileNumber === newMobile && r.mobileNumber !== originalMobile)) {
                alert("Error: New mobile number already registered!");
                return;
            }
            
            const isReAdding = !studentRecords[index].fullName;
            const newPassword = generatePassword(newFullName, newMobile); // Always generate new password on replace/re-add

            // Update student record
            studentRecords[index] = { 
                fullName: newFullName, 
                fatherName: newFatherName, 
                address: newAddress, 
                mobileNumber: newMobile, 
                admissionDate: newAdmissionDate, 
                userName: newMobile, 
                password: newPassword 
            };
            
            // If mobile changed, update all related records
            if (originalMobile !== newMobile) {
                // 1. Update WOW record mobile key
                const wowIndex = wowSeatRecords.findIndex(w => w.mobile === originalMobile);
                if (wowIndex > -1) wowSeatRecords[wowIndex].mobile = newMobile;
                
                // 2. Update Bookings mobile key
                bookings.filter(b => b.mobile === originalMobile).forEach(b => b.mobile = newMobile);
                
                // 3. Update Payment records mobile key
                paymentRecords.filter(p => p.mobile === originalMobile).forEach(p => p.mobile = newMobile);
                
                // 4. Update Attendance records mobile key
                attendanceRecords.filter(a => a.mobile === originalMobile).forEach(a => a.mobile = newMobile);
                
                // Recalculate WOW data as shifts might have changed due to booking updates
                updateWowDataFromGraphByMobile(newMobile, false);
            }
            
            alert(`${isReAdding ? 'Student Re-Added' : 'Student Data Updated'}! ${originalMobile !== newMobile ? `(Mobile changed to ${newMobile})` : ''} Password: ${newPassword}`);
            
            hideStudentActionModal();
            renderStudentTable();
            renderWowTable(); 
        });

        closeStudentActionModal.addEventListener('click', hideStudentActionModal);
        function hideStudentActionModal() {
             studentActionModal.style.display = 'none';
             replaceStudentForm.reset();
             replaceMobileNumberInput.readOnly = false;
             replaceAdminPasswordInput.value = '';
             actionOptions.style.display = 'flex';
        }


        function showStudentDashboard() {
            if (!loggedInStudentMobile) {
                showLogin();
                return;
            }
            const student = studentRecords.find(s => s.mobileNumber === loggedInStudentMobile);
            const wow = wowSeatRecords.find(w => w.mobile === loggedInStudentMobile);
            
            // --- UPDATED: Render the New Welcome Card ---
            studentWelcomeName.textContent = student.fullName || '--- REMOVED ---';
            
            let seatText = "Seat: Not Allotted | Shift: N/A";
            if (wow && wow.seatNo && wow.shifts > 0) {
                seatText = `Seat No: ${wow.seatNo} | Shift: ${wow.batchString}`;
            }
            studentSeatInfo.textContent = seatText;
            
            showPanel(studentDashboardPanel);
            history.replaceState({ panel: 'studentDashboard' }, '', '');
        }
        
        
        function haversineDistance(lat1, lon1, lat2, lon2) {
            function toRad(x) { return x * Math.PI / 180; }
            const R = 6371000; 
            const dLat = toRad(lat2 - lat1);
            const dLon = toRad(lon2 - lon1);
            lat1 = toRad(lat1);
            lat2 = toRad(lat2);
            const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                      Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            return R * c; 
        }

        function startStudentAttendance() {
            alert("ATTENDANCE PROCESS:\n1. Location check starts (20m limit).\n2. QR scan requested.");
            
            const coordsStr = prompt("SIMULATION: Enter your current GPS coordinates (lat,lng, e.g., 25.6127, 85.1589):", "25.6127, 85.1589");
            if (!coordsStr) {
                 alert("Attendance cancelled.");
                 return;
            }
            
            const coords = coordsStr.split(',').map(c => parseFloat(c.trim()));
            const userLat = coords[0];
            const userLng = coords[1];

            if (isNaN(userLat) || isNaN(userLng)) {
                alert("Error: Invalid coordinates format.");
                return;
            }

            if (!libraryLocation.set) {
                alert("Owner has not set the library location yet. Attendance failed.");
                return;
            }

            const distance = haversineDistance(libraryLocation.lat, libraryLocation.lng, userLat, userLng);
            
            if (distance > libraryLocation.range) {
                alert(`Error: You are ${distance.toFixed(2)}m away. You must be within ${libraryLocation.range}m of the library to mark attendance.`);
                return;
            }
            
            const scannedQR = prompt(`GPS OK! (${distance.toFixed(2)}m away). Now scan the QR code (Type the code: ${LIBRARY_QR_CODE}):`);
            
            if (scannedQR === null) {
                alert("Attendance cancelled.");
                return;
            }
            
            if (scannedQR === LIBRARY_QR_CODE) {
                const now = new Date();
                const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
                
                alert(`ATTENDANCE SUCCESSFUL!\nStudent: ${loggedInStudentMobile}\nTime: ${timeString}\nLocation verified.`);
                
            } else {
                alert("Error: Invalid QR Code. Attendance failed.");
            }
        }

        function showStudentPaymentView() {
            showPanel(studentPaymentPanel);
            dueMonthsContainer.innerHTML = 'Loading due months...';
            
            const student = studentRecords.find(s => s.mobileNumber === loggedInStudentMobile);
            const admissionDate = new Date(student.admissionDate);
            const today = CURRENT_DATE;
            let totalDue = 0;
            
            const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            let tempDate = new Date(admissionDate);
            let dueMonthsHTML = '';

            while (tempDate.getFullYear() < today.getFullYear() || (tempDate.getFullYear() === today.getFullYear() && tempDate.getMonth() <= today.getMonth())) {
                const year = tempDate.getFullYear();
                const month = tempDate.getMonth() + 1; 
                const monthName = monthNames[tempDate.getMonth()];
                
                const isPaid = paymentRecords.some(p => p.mobile === loggedInStudentMobile && p.year === year && p.month === month);
                
                if (!isPaid) {
                    const amount = getRequiredAmount(loggedInStudentMobile); 
                    dueMonthsHTML += `
                        <div style="margin-bottom: 10px;">
                            <input type="checkbox" id="month-${year}-${month}" data-amount="${amount}" class="due-month-box">
                            <label for="month-${year}-${month}">${monthName} ${year} - ₹${amount}</label>
                        </div>
                    `;
                }
                
                tempDate.setMonth(tempDate.getMonth() + 1); 
            }
            
            if (dueMonthsHTML === '') {
                dueMonthsHTML = '<p>You have no due payments. Good job!</p>';
                proceedToPayBtn.style.display = 'none';
            } else {
                 proceedToPayBtn.style.display = 'block';
                 proceedToPayBtn.textContent = 'Proceed to Pay (Total: ₹0)';
            }
            
            dueMonthsContainer.innerHTML = dueMonthsHTML;
            
            document.querySelectorAll('.due-month-box').forEach(box => {
                box.addEventListener('change', () => {
                    let currentTotal = 0;
                    document.querySelectorAll('.due-month-box:checked').forEach(checkedBox => {
                        currentTotal += parseInt(checkedBox.dataset.amount);
                    });
                    proceedToPayBtn.textContent = `Proceed to Pay (Total: ₹${currentTotal})`;
                });
            });
        }

        function showStudentHistoryView() {
            if (!loggedInStudentMobile) {
                showLogin();
                return;
            }

            // 1. Show the PARENT panel first (FIX)
            showPanel(attendanceViewPanel);
            
            // 2. Hide the Owner's Log View (Sibling)
            attendanceLogPanel.style.display = 'none';
            
            // 3. Show the Student's Calendar View (Target)
            detailedAttendancePanel.style.display = 'block';
            
            // 4. Render Data
            const currentMonth = CURRENT_DATE.getMonth();
            const currentYear = CURRENT_DATE.getFullYear();
            renderDetailedAttendanceTable(loggedInStudentMobile, currentYear, currentMonth);
            
            // 5. Update Summary Text
            const student = studentRecords.find(s => s.mobileNumber === loggedInStudentMobile);
            const counts = calculateAttendanceCounts(loggedInStudentMobile, currentYear, currentMonth);
            
            const wowRecord = wowSeatRecords.find(w => w.mobile === student.mobileNumber);
            let nameDisplay = student.fullName || '--- REMOVED ---';
            if (wowRecord && wowRecord.seatNo && wowRecord.shifts > 0) {
                 nameDisplay += ` (Seat: <b style="color: blue;">${wowRecord.seatNo}</b> - Shift(s): <b style="color: red;">${wowRecord.shifts}</b>)`;
            }
            
            summaryStudentName.innerHTML = nameDisplay;
            summaryAbsentCount.textContent = counts.absentCount;
            summaryPresentCount.textContent = counts.presentCount;
            
            // 6. Fix Back Button
            backToLogBtn.textContent = "< Back to My Dashboard";
            backToLogBtn.onclick = showStudentDashboard; 
        }

        ownerTab.addEventListener('click', () => switchTab('owner'));
        studentTab.addEventListener('click', () => switchTab('student'));

        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const mobile = mobileInput.value.trim(), password = passwordInput.value.trim(), type = loginType.value;
            
            let isSuccess = (type === 'owner' && mobile === OWNER_MOBILE && password === OWNER_PASSWORD) ||
                            (type === 'student' && studentRecords.some(r => r.userName === mobile && r.password === password && r.fullName)); // Check for fullName to prevent login to removed entry
            
            errorMsg.style.display = isSuccess ? 'none' : 'block';
            
            if (isSuccess) {
                if (type === 'owner') {
                    loggedInStudentMobile = null; 
                    showDashboard(); 
                    return; 
                } else {
                    loggedInStudentMobile = mobile; 
                    showStudentDashboard(); 
                    return; 
                }
            } else {
                errorMsg.textContent = 'LOGIN FAILED! Invalid credentials for ' + type.toUpperCase() + '.';
            }
        });

        logoutBtn.addEventListener('click', showLogin);
        studentsDataBtn.addEventListener('click', showStudentView);
        wowBtn.addEventListener('click', showWowView);
        seatGraphBtn.addEventListener('click', showSeatGraphView);
        payDetailsBtn.addEventListener('click', showPayDetailsView);
        
        qrLocationBtn.addEventListener('click', showSettingsPanel); 

        makePaymentBtn.addEventListener('click', showPayActionPanel);
        backFromPayActionBtn.addEventListener('click', showDashboard);
        pDetailsBtn.addEventListener('click', () => {
            showPanel(pDetailsPanel);
            renderPDetailsFullYearView();
        });
        pPrintBtn.addEventListener('click', () => { alert("P Print functionality selected."); });
        
        backFromPDetailsBtn.addEventListener('click', () => showPanel(payActionPanel));
        
        backFromPayDetailsBtn.addEventListener('click', showDashboard);

        backToDashboardBtn.addEventListener('click', showDashboard);
        toggleFormBtn.addEventListener('click', toggleForm); 
        if (backFromSeatsBtn) backFromSeatsBtn.addEventListener('click', showDashboard);
        if (backFromWowBtn) backFromWowBtn.addEventListener('click', showDashboard);
        if (setSeatsButton) setSeatsButton.addEventListener('click', updateSeatCount);

        attendanceBtn.addEventListener('click', showAttendanceView);
        
        backFromAttendanceLogBtn.addEventListener('click', showDashboard); 
        
        backToLogBtn.addEventListener('click', showAttendanceView); 

        studentForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const fullName = document.getElementById('fullName').value.trim();
            const fatherName = document.getElementById('fatherName').value.trim();
            const address = document.getElementById('address').value.trim();
            const mobileNumber = document.getElementById('mobileNumber').value.trim();
            const admissionDate = document.getElementById('admissionDate').value;
            if (mobileNumber.length !== 10 || isNaN(mobileNumber)) {
                alert("Please enter a valid 10-digit mobile number."); return;
            }
            if (studentRecords.some(r => r.mobileNumber === mobileNumber)) {
                alert("Error: Mobile number already registered!"); return;
            }
            const password = generatePassword(fullName, mobileNumber);
            studentRecords.push({ fullName, fatherName, address, mobileNumber, admissionDate, userName: mobileNumber, password });
            
            // UPDATED: Initialize new WOW record with custom fields
            wowSeatRecords.push({ mobile: mobileNumber, seatNo: '', batchString: 'N/A', shifts: 0, payment: 0, customRate: 0, fixedTotalPayment: 0 });
            
            renderStudentTable(); 
            studentForm.reset(); 
            alert(`Student added! Password: ${password}`);
            toggleForm();
        });
        
        generateQRBtn.addEventListener('click', () => {
            alert(`QR Code Content: ${LIBRARY_QR_CODE}\n(This would normally show a printable QR code image for the library wall)`);
        });
        
        setLocationBtn.addEventListener('click', () => {
            const link = prompt("Enter Google Maps coordinates (lat,lng, e.g., 25.6127, 85.1589):", "25.6127, 85.1589"); 
            if (link) {
                const match = link.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
                if (match && match[1] && match[2]) {
                    libraryLocation.lat = parseFloat(match[1]);
                    libraryLocation.lng = parseFloat(match[2]);
                    libraryLocation.set = true;
                    alert(`Location Set Successfully!\nLat: ${libraryLocation.lat}\nLng: ${libraryLocation.lng}\nAttendance Check Range: ${libraryLocation.range}m`);
                } else {
                    alert("Could not parse coordinates. Please enter them as 'latitude, longitude' (e.g., 25.1234, 85.5678). Location not set.");
                }
            }
        });
        
        backFromSetupBtn.addEventListener('click', showDashboard);

        studentLogoutBtn.addEventListener('click', showLogin);
        studentAttendanceBtn.addEventListener('click', startStudentAttendance);
        studentPaymentBtn.addEventListener('click', showStudentPaymentView);
        studentHistoryBtn.addEventListener('click', showStudentHistoryView);
        
        backFromStudentPaymentBtn.addEventListener('click', showStudentDashboard);
        proceedToPayBtn.addEventListener('click', () => {
            alert("Payment API integration is pending. This would lead to PhonePe/UPI.");
        });


        document.addEventListener('DOMContentLoaded', () => {
             const today = CURRENT_DATE; 
             const day = today.getDate();
             const month = today.getMonth(); 
             const year = today.getFullYear();
             
             const pastDate = new Date(year - 1, 7, day).toISOString().split('T')[0]; 

             const dueTodayDate = new Date(year, month - 1, day).toISOString().split('T')[0]; 
             const lateDate = new Date(year, month - 2, day - 1).toISOString().split('T')[0]; 
             const futureDate = new Date(year, month, day + 3).toISOString().split('T')[0]; 
             const veryFutureDate = new Date(year, month, day + 8).toISOString().split('T')[0]; 
             
             studentRecords.push(...generateRandomStudents(28));
             
             studentRecords.push({fullName: "Avinash Kumar", fatherName: "Shankar Kumar", address: "Patna", mobileNumber: "6201530654", admissionDate: futureDate, userName: "6201530654", password: "AVIN0654"});
             studentRecords.push({fullName: "Pooja Devi", fatherName: "Rajesh Sharma", address: "Delhi", mobileNumber: "9876543210", admissionDate: veryFutureDate, userName: "9876543210", password: "POOJ3210"});
             studentRecords.push({fullName: "Ravi Sharma", fatherName: "Mohan Sharma", address: "Mumbai", mobileNumber: "9988776655", admissionDate: dueTodayDate, userName: "9988776655", password: "RAVI6655"});
             studentRecords.push({fullName: "Sunita Verma", fatherName: "Anil Verma", address: "Pune", mobileNumber: "9988776644", admissionDate: pastDate, userName: "9988776644", password: "SUNI6644"});

             studentRecords.forEach(s => {
                if (!wowSeatRecords.some(r => r.mobile === s.mobileNumber)) {
                    // UPDATED: Initialize new WOW record with custom fields
                    wowSeatRecords.push({ mobile: s.mobileNumber, seatNo: '', batchString: 'N/A', shifts: 0, payment: 0, customRate: 0, fixedTotalPayment: 0 });
                }
             });
             
             bookings.push({ seat: 1, shift: 3, name: 'Avinash Kumar', mobile: '6201530654'});
             bookings.push({ seat: 2, shift: 1, name: 'Pooja Devi', mobile: '9876543210'});
             bookings.push({ seat: 5, shift: 4, name: 'Ravi Sharma', mobile: '9988776655'});
             
             // Manually set an override for testing
             const avinashWow = wowSeatRecords.find(w => w.mobile === '6201530654');
             if (avinashWow) {
                 avinashWow.customRate = 250; // Avinash now pays 250/shift
             }
             const poojaWow = wowSeatRecords.find(w => w.mobile === '9876543210');
             if (poojaWow) {
                 poojaWow.fixedTotalPayment = 200; // Pooja pays a fixed 200 total (even for 1 shift)
             }
             
             updateWowDataFromGraphByMobile('6201530654', false);
             updateWowDataFromGraphByMobile('9876543210', false);
             updateWowDataFromGraphByMobile('9988776655', false);


             showLogin();
             renderStudentTable();
        });
