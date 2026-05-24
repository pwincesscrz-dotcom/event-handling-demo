// script.js - Event Handling Demo

// ============================================
// DOM Elements
// ============================================

// Event log elements
const eventLog = document.getElementById('eventLog');
const clearLogBtn = document.getElementById('clearLogBtn');

// Click event elements
const clickBtn = document.getElementById('clickBtn');
const doubleClickBtn = document.getElementById('doubleClickBtn');
const clickCountBtn = document.getElementById('clickCountBtn');
const clickCountSpan = document.getElementById('clickCount');

// Input event elements
const textInput = document.getElementById('textInput');
const livePreview = document.getElementById('livePreview');
const colorSelect = document.getElementById('colorSelect');
const colorBox = document.getElementById('colorBox');
const agreeCheckbox = document.getElementById('agreeCheckbox');
const checkboxStatus = document.getElementById('checkboxStatus');

// Form elements
const demoForm = document.getElementById('demoForm');
const formName = document.getElementById('formName');
const formEmail = document.getElementById('formEmail');
const formResult = document.getElementById('formResult');

// Keyboard elements
const keyInput = document.getElementById('keyInput');
const lastKeySpan = document.getElementById('lastKey');
const keyCodeSpan = document.getElementById('keyCode');

// Mouse elements
const mouseBox = document.getElementById('mouseBox');
const mouseStatus = document.getElementById('mouseStatus');

// Focus elements
const focusInput = document.getElementById('focusInput');
const blurInput = document.getElementById('blurInput');
const focusStatus = document.getElementById('focusStatus');

// Additional event elements
const contextMenuBtn = document.getElementById('contextMenuBtn');
const wheelBtn = document.getElementById('wheelBtn');
const wheelCounter = document.getElementById('wheelCounter');
const resetBtn = document.getElementById('resetBtn');

// ============================================
// Utility Functions
// ============================================

let clickCounter = 0;
let wheelScrollCount = 0;

function addToLog(message, eventType) {
    const logEntry = document.createElement('p');
    const timestamp = new Date().toLocaleTimeString();
    logEntry.innerHTML = `<span style="color: #667eea">[${timestamp}]</span> <span style="color: #68d391">${eventType}:</span> ${message}`;
    
    // Remove placeholder if exists
    if (eventLog.children.length === 1 && eventLog.children[0].classList?.contains('placeholder')) {
        eventLog.innerHTML = '';
    }
    
    eventLog.appendChild(logEntry);
    eventLog.scrollTop = eventLog.scrollHeight;
    
    // Limit log entries to 50
    while (eventLog.children.length > 50) {
        eventLog.removeChild(eventLog.firstChild);
    }
}

function clearLog() {
    eventLog.innerHTML = '<p class="placeholder">Events will appear here...</p>';
    addToLog('Event log cleared', 'System');
}

// ============================================
// STEP 4.2: Click Events
// ============================================

clickBtn.addEventListener('click', () => {
    addToLog('Button was clicked', 'click');
    alert('Button clicked! Check the event log.');
});

doubleClickBtn.addEventListener('dblclick', () => {
    addToLog('Button was double-clicked', 'dblclick');
    alert('Double click detected!');
});

clickCountBtn.addEventListener('click', () => {
    clickCounter++;
    clickCountSpan.textContent = clickCounter;
    addToLog(`Button clicked ${clickCounter} times`, 'click');
});

// ============================================
// STEP 4.3: Input and Change Events
// ============================================

// Input event - real-time typing
textInput.addEventListener('input', (e) => {
    const value = e.target.value;
    livePreview.textContent = value || '-';
    addToLog(`Input changed to: "${value}"`, 'input');
});

// Change event - select dropdown
colorSelect.addEventListener('change', (e) => {
    const color = e.target.value;
    if (color) {
        colorBox.style.backgroundColor = color;
        addToLog(`Color changed to: ${color}`, 'change');
    } else {
        colorBox.style.backgroundColor = '#e2e8f0';
        addToLog(`Color selection cleared`, 'change');
    }
});

// Change event - checkbox
agreeCheckbox.addEventListener('change', (e) => {
    const isChecked = e.target.checked;
    checkboxStatus.textContent = isChecked ? 'Agreed ✓' : 'Not agreed ✗';
    checkboxStatus.style.color = isChecked ? '#38a169' : '#e53e3e';
    addToLog(`Checkbox ${isChecked ? 'checked' : 'unchecked'}`, 'change');
});

// ============================================
// STEP 4.4: Form Submit Event
// ============================================

demoForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload
    
    const name = formName.value.trim();
    const email = formEmail.value.trim();
    
    if (!name || !email) {
        addToLog('Form submission failed: Missing fields', 'submit');
        formResult.textContent = '❌ Please fill in all fields';
        formResult.style.background = '#fed7d7';
        formResult.style.color = '#742a2a';
    } else {
        addToLog(`Form submitted: Name=${name}, Email=${email}`, 'submit');
        formResult.textContent = `✅ Form submitted successfully! Welcome, ${name}! We'll send updates to ${email}.`;
        formResult.style.background = '#c6f6d5';
        formResult.style.color = '#22543d';
        
        // Clear form fields
        formName.value = '';
        formEmail.value = '';
    }
    
    formResult.classList.add('show');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        formResult.classList.remove('show');
    }, 5000);
});

// ============================================
// STEP 4.5: Keyboard Events
// ============================================

keyInput.addEventListener('keyup', (e) => {
    const key = e.key;
    const code = e.code;
    
    lastKeySpan.textContent = key;
    keyCodeSpan.textContent = code;
    
    addToLog(`Key pressed: "${key}" (Code: ${code})`, 'keyup');
});

// ============================================
// STEP 4.6: Mouse Events
// ============================================

mouseBox.addEventListener('mouseover', () => {
    mouseBox.classList.add('mouse-over');
    mouseStatus.textContent = '🐭 Mouse is OVER the box!';
    addToLog('Mouse entered the box', 'mouseover');
});

mouseBox.addEventListener('mouseout', () => {
    mouseBox.classList.remove('mouse-over');
    mouseStatus.textContent = '🐭 Mouse left the box';
    addToLog('Mouse left the box', 'mouseout');
});

// ============================================
// STEP 4.7: Focus and Blur Events
// ============================================

focusInput.addEventListener('focus', () => {
    focusInput.classList.add('focused');
    focusStatus.textContent = '✓ First input field is FOCUSED';
    focusStatus.style.color = '#38a169';
    addToLog('First input field gained focus', 'focus');
});

focusInput.addEventListener('blur', () => {
    focusInput.classList.remove('focused');
    focusStatus.textContent = 'First input field lost focus (blur)';
    focusStatus.style.color = '#e53e3e';
    addToLog('First input field lost focus', 'blur');
    
    setTimeout(() => {
        focusStatus.textContent = 'Click on the input fields above';
        focusStatus.style.color = '#666';
    }, 2000);
});

blurInput.addEventListener('focus', () => {
    blurInput.classList.add('focused');
    addToLog('Second input field gained focus', 'focus');
});

blurInput.addEventListener('blur', () => {
    blurInput.classList.remove('focused');
    addToLog('Second input field lost focus', 'blur');
});

// ============================================
// Additional Events
// ============================================

// Context Menu (Right Click)
contextMenuBtn.addEventListener('contextmenu', (e) => {
    e.preventDefault(); // Prevent browser context menu
    addToLog('Right-click detected on button', 'contextmenu');
    alert('Right click detected! Check the event log.');
});

// Wheel Event
let wheelCount = 0;
wheelBtn.addEventListener('wheel', (e) => {
    wheelCount++;
    wheelCounter.textContent = `Scroll count: ${wheelCount}`;
    addToLog(`Wheel scrolled over button (Delta: ${e.deltaY})`, 'wheel');
});

// Reset All Functionality
resetBtn.addEventListener('click', () => {
    // Reset counters
    clickCounter = 0;
    clickCountSpan.textContent = '0';
    wheelCount = 0;
    wheelCounter.textContent = 'Scroll count: 0';
    
    // Reset form
    formName.value = '';
    formEmail.value = '';
    textInput.value = '';
    livePreview.textContent = '-';
    colorSelect.value = '';
    colorBox.style.backgroundColor = '#e2e8f0';
    agreeCheckbox.checked = false;
    checkboxStatus.textContent = 'Not agreed ✗';
    checkboxStatus.style.color = '#e53e3e';
    keyInput.value = '';
    lastKeySpan.textContent = '-';
    keyCodeSpan.textContent = '-';
    focusInput.value = '';
    blurInput.value = '';
    focusInput.classList.remove('focused');
    blurInput.classList.remove('focused');
    
    addToLog('All counters and form fields reset', 'System');
    alert('All values have been reset!');
});

// ============================================
// Window Load Event
// ============================================

window.addEventListener('load', () => {
    addToLog('Page loaded successfully', 'load');
    addToLog('Event Handling Demo is ready!', 'System');
});

// ============================================
// Resize Event
// ============================================

window.addEventListener('resize', () => {
    addToLog(`Window resized to ${window.innerWidth}x${window.innerHeight}`, 'resize');
});

// ============================================
// Clear Log Button
// ============================================

clearLogBtn.addEventListener('click', clearLog);

// ============================================
// Console output for debugging
// ============================================

console.log('Event Handling Demo - Script Loaded');
console.log('All event listeners registered successfully');