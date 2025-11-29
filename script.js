const PLANK_LENGTH = 400; //px
const MAX_ANGLE = 30; //degrees
const TORQUE_SCALE = 10; //  Adjust sensitivity for better visuals

const simulationArea = document.querySelector('.simulation-area');
const plank = document.getElementById('plank');// The seesaw plank element
const leftWeightDisplay = document.getElementById('left-weight');// Displays total weight on the left side
const rightWeightDisplay = document.getElementById('right-weight');// Displays total weight on the right side
const nextWeightDisplay = document.getElementById('next-weight');//Shows the next object's weight
const tiltAngleDisplay = document.getElementById('tilt-angle');// Displays the current tilt angle
const resetBtn = document.getElementById('reset-btn');// Button to reset the seesaw
const eventLog = document.getElementById('event-log');//Shows the log of all dropped objects

let objects = [];
let nextWeight = generateRandomWeight();
let logs = [];


if (localStorage.getItem('seesawState')) {
    try {
        const savedState = JSON.parse(localStorage.getItem('seesawState'));
        objects = savedState.objects || [];
        nextWeight = savedState.nextWeight || generateRandomWeight();
        logs = savedState.logs || [];
        
        objects.forEach(obj => renderObject(obj));
        logs.forEach(log => renderLog(log));
        updateSimulation();
    } catch (e) {
        console.error('Error loading state:', e);
        objects = [];
        logs = [];
        nextWeight = generateRandomWeight();
    }
}

   updateNextWeightDisplay();

simulationArea.addEventListener('click', (e) => {

    const clickX = e.offsetX;
    const centerX = simulationArea.clientWidth / 2;
    const distanceFromCenter = clickX - centerX;
    
    // Clamp the distance so clicking outside the plank width still drops it on the edge
    const maxDistance = PLANK_LENGTH / 2;
    const clampedDistance = Math.max(-maxDistance, Math.min(maxDistance, distanceFromCenter));
    
    // Calculate position relative to the plank's left edge 
    const positionFromLeft = clampedDistance + maxDistance;
    
    const side = clampedDistance < 0 ? 'left' : 'right';
    const distanceAbs = Math.abs(clampedDistance);

    
    
    const newObject = {
        id: Date.now() + Math.random(),
        weight: nextWeight,
        position: positionFromLeft, 
        distance: distanceAbs, // Physics distance
        side: side,
        color: getRandomColor()
    };
    
    objects.push(newObject);
    renderObject(newObject);
    
    
    const logMessage = `${newObject.weight}kg dropped on ${side} side at ${Math.round(distanceAbs)}px from center`;
    addLog(logMessage);

    
    nextWeight = generateRandomWeight();
    updateNextWeightDisplay();

    updateSimulation();
    saveState();
});

resetBtn.addEventListener('click', () => {
    objects = [];
    logs = [];
    nextWeight = generateRandomWeight();
    
    // Clear visuals
    const objectElements = plank.querySelectorAll('.object');
    objectElements.forEach(el => el.remove());
    eventLog.innerHTML = '';
    
    updateNextWeightDisplay();
    updateSimulation();
    saveState();
});

function renderObject(obj) {
    const el = document.createElement('div');
    el.classList.add('object');
    el.style.left = `${obj.position}px`;
    
    // Visual variety based on weight
    const size = 25 + (obj.weight * 3); 
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.backgroundColor = obj.color || getRandomColor();
    el.style.borderRadius = '50%';

    
    // for 3D effect
    el.style.background = `radial-gradient(circle at 30% 30%, ${lightenColor(obj.color || '#3498db', 20)}, ${obj.color || '#3498db'})`;
    
    el.innerText = obj.weight;
    
    plank.appendChild(el);
}

function updateSimulation() {
    let leftTorque = 0;
    let rightTorque = 0;
    let leftTotalWeight = 0;
    let rightTotalWeight = 0;

    objects.forEach(obj => {
        if (obj.side === 'left') {
            leftTorque += obj.weight * obj.distance;
            leftTotalWeight += obj.weight;
        } else {
            rightTorque += obj.weight * obj.distance;
            rightTotalWeight += obj.weight;
        }
    });

    
    leftWeightDisplay.innerText = `${leftTotalWeight.toFixed(1)} kg`;
    rightWeightDisplay.innerText = `${rightTotalWeight.toFixed(1)} kg`;

    
    const torqueDiff = rightTorque - leftTorque;

    let angle = torqueDiff / 50;
    

    angle = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, angle));
    
    plank.style.transform = `rotate(${angle}deg)`;
    tiltAngleDisplay.innerText = `${angle.toFixed(1)}°`;
}

function saveState() {
    const state = {
        objects: objects,
        nextWeight: nextWeight,
        logs: logs
    };
    localStorage.setItem('seesawState', JSON.stringify(state));
}

function generateRandomWeight() {
    return Math.floor(Math.random() * 10) + 1;
}

function updateNextWeightDisplay() {
    nextWeightDisplay.innerText = `${nextWeight} kg`;
}

function addLog(message) {
    logs.unshift(message); 
    if (logs.length > 20) logs.pop(); // Keep last 20
    
    // Re render logs 
    eventLog.innerHTML = '';
    logs.forEach(log => renderLog(log));
}

function renderLog(message) {
    const div = document.createElement('div');
    div.classList.add('log-entry');
    div.innerText = message;
    eventLog.appendChild(div);
}

function getRandomColor() {
    const colors = ['#e74c3c', '#8e44ad', '#3498db', '#2ecc71', '#f1c40f', '#e67e22', '#1abc9c', '#d35400'];
    return colors[Math.floor(Math.random() * colors.length)];
}

//
function lightenColor(col, amt) {
    var usePound = false;
    if (col[0] == "#")
    {
        col = col.slice(1);
        usePound = true;
    }
    var num = parseInt(col,16);
    var r = (num >> 16) + amt;

    if (r > 255) r = 255;
    else if  (r < 0) r = 0;
    var b = ((num >> 8) & 0x00FF) + amt;
    if (b > 255) b = 255;
    else if  (b < 0) b = 0;
    var g = (num & 0x0000FF) + amt;
    if (g > 255) g = 255;
    else if (g < 0) g = 0;
    return (usePound?"#":"") + (g | (b << 8) | (r << 16)).toString(16);
}
