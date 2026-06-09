/**
 * NexusCalc - Futuristic Mathematics Calculator
 * Complete JavaScript Application
 */

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Start loading sequence
    initLoadingScreen();
});

// Loading Screen
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const progressBar = loadingScreen.querySelector('.loading-progress');
    const percentage = loadingScreen.querySelector('.loading-percentage');
    const status = loadingScreen.querySelector('.loading-status');
    const loadingParticles = document.getElementById('loading-particles');

    // Create loading particles
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'loading-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 2 + 's';
        particle.style.animationDuration = (2 + Math.random() * 2) + 's';
        loadingParticles.appendChild(particle);
    }

    // Loading sequence
    const steps = [
        { progress: 20, status: 'Loading quantum cores...' },
        { progress: 40, status: 'Initializing neural networks...' },
        { progress: 60, status: 'Calibrating math engine...' },
        { progress: 80, status: 'Preparing graph system...' },
        { progress: 100, status: 'Ready!' }
    ];

    let stepIndex = 0;

    const interval = setInterval(() => {
        if (stepIndex < steps.length) {
            progressBar.style.width = steps[stepIndex].progress + '%';
            percentage.textContent = steps[stepIndex].progress + '%';
            status.textContent = steps[stepIndex].status;
            stepIndex++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                loadingScreen.classList.add('fade-out');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                    document.body.classList.remove('hidden');
                    document.getElementById('app')?.classList.remove('hidden');
                    initApp();
                }, 500);
            }, 300);
        }
    }, 400);
}

// Main App Initialization
function initApp() {
    // Initialize all modules - order matters for dependencies
    initParticles();
    initCustomCursor();
    initNavigation();
    initHistory();  // Initialize history before calculator (addToHistory dependency)
    initCalculator();
    initGraphSystem();
    initFormulaLibrary();
    initThemeToggle();
    initKeyboardShortcuts();
    initSoundEffects();
    initLocalStorage();

    // Show toast welcome message
    showToast('Welcome to NexusCalc! Start calculating.', 'info');
}

// ==========================================
// PARTICLE SYSTEM
// ==========================================

function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    const particles = [];
    const particleCount = 50;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.hue = Math.random() > 0.5 ? 180 : 280; // Cyan or Magenta
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                this.reset();
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 100%, 60%, ${this.opacity})`;
            ctx.fill();

            // Glow effect
            ctx.shadowBlur = 10;
            ctx.shadowColor = `hsla(${this.hue}, 100%, 60%, ${this.opacity})`;
        }
    }

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        requestAnimationFrame(animate);
    }

    animate();
}

// ==========================================
// CUSTOM CURSOR
// ==========================================

function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const trail = document.getElementById('cursor-trail');

    if (!cursor || !trail) return;

    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    // Trail animation
    function animateTrail() {
        trailX += (mouseX - trailX) * 0.15;
        trailY += (mouseY - trailY) * 0.15;
        trail.style.left = trailX + 'px';
        trail.style.top = trailY + 'px';
        requestAnimationFrame(animateTrail);
    }
    animateTrail();

    // Hover effects
    const interactiveElements = document.querySelectorAll('button, a, input, .calc-key, .formula-card, .preset-btn');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // Click effect
    document.addEventListener('mousedown', () => cursor.classList.add('clicking'));
    document.addEventListener('mouseup', () => cursor.classList.remove('clicking'));

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        trail.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        trail.style.opacity = '0.5';
    });
}

// ==========================================
// NAVIGATION
// ==========================================

function initNavigation() {
    const tabs = document.querySelectorAll('.nav-tab');
    const panels = document.querySelectorAll('.panel');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;

            // Update tabs
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Update panels
            panels.forEach(p => {
                p.classList.remove('active');
                if (p.id === `${target}-panel`) {
                    p.classList.add('active');
                }
            });

            // Close mobile nav if open
            if (mobileNav) {
                mobileNav.classList.remove('open');
                mobileNav.classList.add('hidden');
            }
            if (mobileMenuToggle) {
                mobileMenuToggle.classList.remove('open');
                mobileMenuToggle.setAttribute('aria-label', 'Open menu');
            }

            // Play sound
            playSound('click');

            // Reinitialize graph if needed
            if (target === 'graph') {
                setTimeout(initGraph, 100);
            }
        });
    });

    mobileMenuToggle?.addEventListener('click', () => {
        if (!mobileNav) return;
        const isOpen = mobileNav.classList.toggle('open');
        mobileNav.classList.toggle('hidden', !isOpen);
        mobileMenuToggle.classList.toggle('open', isOpen);
        mobileMenuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && mobileNav) {
            mobileNav.classList.remove('open');
            mobileNav.classList.add('hidden');
            mobileMenuToggle?.classList.remove('open');
            mobileMenuToggle?.setAttribute('aria-label', 'Open menu');
        }
    });
}

// ==========================================
// CALCULATOR
// ==========================================

function initCalculator() {
    const calcValue = document.getElementById('calc-value');
    const calcExpression = document.getElementById('calc-expression');
    const calcCursor = document.getElementById('calc-cursor');
    const aiSuggestions = document.getElementById('suggestion-chips');
    const stepPanel = document.getElementById('step-panel');
    const stepContent = document.getElementById('step-content');
    const memoryBadge = document.getElementById('memory-badge');
    const degRadBadge = document.getElementById('deg-rad-badge');

    let currentValue = '0';
    let expression = '';
    let memory = 0;
    let isDegreeMode = true;
    let history = [];
    let currentColor = '#00f5ff';

    // State management
    const state = {
        lastResult: null,
        pendingOperation: null,
        newNumber: true,
        hasDecimal: false,
        bracketCount: 0
    };

    // Format number for display
    function formatNumber(num) {
        if (typeof num !== 'number' || isNaN(num)) return 'Error';
        if (!isFinite(num)) return num > 0 ? '∞' : '-∞';

        const str = num.toString();
        if (str.length > 15) {
            return num.toExponential(6);
        }

        // Handle very small decimals
        if (Math.abs(num) < 0.0000001 && num !== 0) {
            return num.toExponential(6);
        }

        return num.toLocaleString('en-US', { maximumFractionDigits: 10 });
    }

    // Update display
    function updateDisplay() {
        calcValue.textContent = formatNumber(parseFloat(currentValue) || 0);
        calcExpression.textContent = expression || '';

        // Toggle cursor visibility
        calcCursor.style.display = state.newNumber ? 'none' : 'block';

        // Update suggestions
        updateSuggestions();
    }

    // Update AI suggestions
    function updateSuggestions() {
        const suggestions = [];
        const lastChar = expression.slice(-1);
        const numPattern = /[\d.]%?$/;

        if (state.newNumber || expression === '') {
            suggestions.push({ label: 'sin(', value: 'sin(' });
            suggestions.push({ label: 'cos(', value: 'cos(' });
            suggestions.push({ label: 'tan(', value: 'tan(' });
            suggestions.push({ label: '√(', value: '√(' });
            suggestions.push({ label: 'log(', value: 'log(' });
        }

        if (numPattern.test(lastChar)) {
            suggestions.push({ label: '×', value: '*' });
            suggestions.push({ label: '÷', value: '/' });
            suggestions.push({ label: '^', value: '^' });
        }

        if (lastChar === '(' || ['sin', 'cos', 'tan', 'log', 'ln', '√'].some(f => expression.endsWith(f))) {
            suggestions.push({ label: 'x', value: 'x' });
            suggestions.push({ label: 'π', value: 'π' });
        }

        aiSuggestions.innerHTML = suggestions.map(s =>
            `<button class="suggestion-chip" data-value="${s.value}">${s.label}</button>`
        ).join('');

        aiSuggestions.querySelectorAll('.suggestion-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                insertValue(chip.dataset.value);
                playSound('click');
            });
        });
    }

    // Insert value into expression
    function insertValue(value) {
        if (state.newNumber && !isNaN(parseFloat(value))) {
            currentValue = '';
            state.newNumber = false;
        }

        currentValue += value;
        expression += value;
        updateDisplay();
    }

    // Scientific functions
    function applyFunction(fn) {
        if (currentValue === '' && fn !== '-') {
            showToast('Enter a number first', 'error');
            return;
        }

        const num = parseFloat(currentValue);
        let result;

        try {
            switch(fn) {
                case 'sin':
                    result = isDegreeMode ? Math.sin(num * Math.PI / 180) : Math.sin(num);
                    break;
                case 'cos':
                    result = isDegreeMode ? Math.cos(num * Math.PI / 180) : Math.cos(num);
                    break;
                case 'tan':
                    result = isDegreeMode ? Math.tan(num * Math.PI / 180) : Math.tan(num);
                    break;
                case 'log':
                    result = Math.log10(num);
                    break;
                case 'ln':
                    result = Math.log(num);
                    break;
                case 'sqrt':
                    result = Math.sqrt(num);
                    expression = '√(' + num + ')';
                    break;
                case 'pow2':
                    result = num * num;
                    expression = '(' + num + ')²';
                    break;
                case 'pow':
                    expression = num + '^';
                    state.pendingOperation = '^';
                    state.lastResult = num;
                    state.newNumber = true;
                    updateDisplay();
                    return;
                case 'factorial':
                    if (num < 0 || !Number.isInteger(num)) {
                        showToast('Factorial requires positive integers', 'error');
                        return;
                    }
                    result = factorial(num);
                    expression = num + '!';
                    break;
                case 'inv':
                    result = 1 / num;
                    expression = '1/(' + num + ')';
                    break;
                case 'abs':
                    result = Math.abs(num);
                    expression = '|' + num + '|';
                    break;
                case 'percent':
                    result = num / 100;
                    expression = num + '%';
                    break;
                case 'deg-rad':
                    isDegreeMode = !isDegreeMode;
                    degRadBadge.textContent = isDegreeMode ? 'DEG' : 'RAD';
                    showToast(`Switched to ${isDegreeMode ? 'Degrees' : 'Radians'} mode`, 'info');
                    playSound('toggle');
                    return;
            }

            if (isNaN(result) || !isFinite(result)) {
                showToast('Math error', 'error');
                playSound('error');
                return;
            }

            currentValue = result.toString();
            state.newNumber = true;
            updateDisplay();
            playSound('calculate');
            animateResult();

        } catch (e) {
            showToast('Calculation error', 'error');
            playSound('error');
        }
    }

    // Factorial function
    function factorial(n) {
        if (n === 0 || n === 1) return 1;
        if (n > 170) return Infinity;
        let result = 1;
        for (let i = 2; i <= n; i++) result *= i;
        return result;
    }

    // Calculate expression
    function calculate() {
        if (expression === '') return;

        try {
            // Replace display symbols with JavaScript operators
            let expr = expression
                .replace(/×/g, '*')
                .replace(/÷/g, '/')
                .replace(/−/g, '-')
                .replace(/π/g, Math.PI.toString())
                .replace(/e(?![x])/g, Math.E.toString())
                .replace(/√/g, 'Math.sqrt')
                .replace(/(\d+)\^/g, 'Math.pow($1,')
                .replace(/\^(\d+)/g, '^$1')
                .replace(/sin\(/g, 'Math.sin(')
                .replace(/cos\(/g, 'Math.cos(')
                .replace(/tan\(/g, 'Math.tan(')
                .replace(/log\(/g, 'Math.log10(')
                .replace(/ln\(/g, 'Math.log(')
                .replace(/abs\(/g, 'Math.abs(')
                .replace(/(\d+)!/g, 'factorial($1)');

            // Handle implicit multiplication: 2(3) -> 2*(3), (2)(3) -> (2)*(3)
            expr = expr.replace(/(\d)\(/g, '$1*(');
            expr = expr.replace(/\)(\d)/g, ')*$1');
            expr = expr.replace(/\)\(/g, ')*(');

            // Evaluate
            const result = Function('factorial', `return ${expr}`)(factorial);

            if (isNaN(result) || !isFinite(result)) {
                showToast('Math error', 'error');
                playSound('error');
                return;
            }

            // Show step-by-step animation
            showSteps(expression, result);

            // Save to history
            addToHistory(expression, result);

            // Update display
            expression = result.toString();
            currentValue = result.toString();
            state.newNumber = true;
            updateDisplay();
            playSound('success');
            animateResult();

        } catch (e) {
            showToast('Invalid expression', 'error');
            playSound('error');
        }
    }

    // Show step-by-step solution
    function showSteps(expr, result) {
        stepPanel.classList.remove('hidden');
        stepContent.innerHTML = '';

        const steps = [
            { step: 1, text: 'Expression', value: expr },
            { step: 2, text: 'Parsed & Evaluated', value: formatNumber(result) },
            { step: 3, text: 'Result', value: formatNumber(result) }
        ];

        steps.forEach((step, index) => {
            setTimeout(() => {
                const item = document.createElement('div');
                item.className = 'step-item';
                item.innerHTML = `
                    <span class="step-number">${step.step}</span>
                    <span class="step-text">${step.text}</span>
                    <span class="step-result">${step.value}</span>
                `;
                stepContent.appendChild(item);
            }, index * 300);
        });
    }

    // Animate result
    function animateResult() {
        calcValue.classList.add('roll-in');
        setTimeout(() => calcValue.classList.remove('roll-in'), 300);
    }

    // Clear all
    function clearAll() {
        currentValue = '0';
        expression = '';
        state.newNumber = true;
        state.pendingOperation = null;
        state.lastResult = null;
        state.hasDecimal = false;
        state.bracketCount = 0;
        stepPanel.classList.add('hidden');
        updateDisplay();
        playSound('click');
    }

    // Backspace
    function backspace() {
        if (state.newNumber) {
            clearAll();
            return;
        }

        currentValue = currentValue.slice(0, -1) || '0';
        expression = expression.slice(0, -1);
        if (currentValue === '' || currentValue === '-') currentValue = '0';
        updateDisplay();
        playSound('click');
    }

    // Memory operations
    function memoryOperation(op) {
        const value = parseFloat(currentValue);
        switch(op) {
            case 'mc':
                memory = 0;
                memoryBadge.classList.add('hidden');
                break;
            case 'mr':
                currentValue = memory.toString();
                state.newNumber = true;
                break;
            case 'm+':
                memory += value;
                memoryBadge.classList.remove('hidden');
                break;
            case 'm-':
                memory -= value;
                memoryBadge.classList.remove('hidden');
                break;
            case 'ms':
                memory = value;
                memoryBadge.classList.remove('hidden');
                break;
        }
        updateDisplay();
        playSound('click');
    }

    // Button event listeners
    document.querySelectorAll('.calc-key').forEach(key => {
        key.addEventListener('click', (e) => {
            e.preventDefault();

            // Ripple effect
            const rect = key.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            key.style.setProperty('--ripple-x', x + 'px');
            key.style.setProperty('--ripple-y', y + 'px');

            const value = key.dataset.value;
            const action = key.dataset.action;

            if (value !== undefined) {
                insertValue(value);
                playSound('click');
            } else if (action) {
                if (['sin', 'cos', 'tan', 'log', 'ln', 'sqrt', 'pow2', 'pow', 'factorial', 'inv', 'abs', 'percent', 'deg-rad'].includes(action)) {
                    applyFunction(action);
                } else if (action === 'calculate') {
                    calculate();
                } else if (action === 'clear') {
                    clearAll();
                } else if (action === 'backspace') {
                    backspace();
                } else if (['mc', 'mr', 'm+', 'm-', 'ms'].includes(action)) {
                    memoryOperation(action);
                }
            }
        });
    });

    // Initialize
    updateDisplay();
}

// ==========================================
// GRAPH SYSTEM
// ==========================================

function initGraphSystem() {
    const canvas = document.getElementById('graph-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const equationInput = document.getElementById('graph-equation');
    const graphTooltip = document.getElementById('graph-tooltip');
    const graphsList = document.getElementById('graphs-list');

    let graphs = [];
    let zoom = 40;
    let panX = 0;
    let panY = 0;
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };

    // Initialize canvas size
    function resizeCanvas() {
        const wrapper = canvas.parentElement;
        canvas.width = wrapper.clientWidth;
        canvas.height = wrapper.clientHeight;
        drawGraph();
    }

    // Parse and evaluate mathematical expression
    function evaluateExpression(expr, x) {
        try {
            let parsed = expr
                .replace(/sin\(/g, 'Math.sin(')
                .replace(/cos\(/g, 'Math.cos(')
                .replace(/tan\(/g, 'Math.tan(')
                .replace(/sqrt\(/g, 'Math.sqrt(')
                .replace(/log\(/g, 'Math.log10(')
                .replace(/ln\(/g, 'Math.log(')
                .replace(/abs\(/g, 'Math.abs(')
                .replace(/pow\(/g, 'Math.pow(')
                .replace(/π/gi, Math.PI.toString())
                .replace(/e/gi, Math.E.toString())
                .replace(/x/gi, `(${x})`)
                .replace(/\^/g, '**');

            return eval(parsed);
        } catch (e) {
            return NaN;
        }
    }

    // Draw graph
    function drawGraph() {
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2 + panX;
        const centerY = height / 2 + panY;

        // Clear canvas
        ctx.fillStyle = '#0d0d15';
        ctx.fillRect(0, 0, width, height);

        // Draw grid
        drawGrid(centerX, centerY);

        // Draw axes
        drawAxes(centerX, centerY);

        // Draw graphs
        graphs.forEach((graph, index) => {
            drawFunction(graph.equation, graph.color);
        });

        // Draw labels
        drawLabels(centerX, centerY);
    }

    function drawGrid(centerX, centerY) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;

        const gridSize = zoom;

        // Vertical lines
        for (let x = centerX % gridSize; x < canvas.width; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }

        // Horizontal lines
        for (let y = centerY % gridSize; y < canvas.height; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
    }

    function drawAxes(centerX, centerY) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 2;

        // X-axis
        ctx.beginPath();
        ctx.moveTo(0, centerY);
        ctx.lineTo(canvas.width, centerY);
        ctx.stroke();

        // Y-axis
        ctx.beginPath();
        ctx.moveTo(centerX, 0);
        ctx.lineTo(centerX, canvas.height);
        ctx.stroke();

        // Arrow heads
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';

        // X arrow
        ctx.beginPath();
        ctx.moveTo(canvas.width, centerY);
        ctx.lineTo(canvas.width - 10, centerY - 5);
        ctx.lineTo(canvas.width - 10, centerY + 5);
        ctx.fill();

        // Y arrow
        ctx.beginPath();
        ctx.moveTo(centerX, 0);
        ctx.lineTo(centerX - 5, 10);
        ctx.lineTo(centerX + 5, 10);
        ctx.fill();
    }

    function drawFunction(equation, color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;

        ctx.beginPath();
        let started = false;

        for (let px = 0; px < canvas.width; px++) {
            const x = (px - canvas.width / 2 - panX) / zoom;
            const y = evaluateExpression(equation, x);

            if (!isNaN(y) && isFinite(y) && Math.abs(y) < 1000) {
                const screenY = canvas.height / 2 + panY - y * zoom;

                if (!started) {
                    ctx.moveTo(px, screenY);
                    started = true;
                } else {
                    ctx.lineTo(px, screenY);
                }
            } else {
                started = false;
            }
        }

        ctx.stroke();
        ctx.shadowBlur = 0;
    }

    function drawLabels(centerX, centerY) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.font = '12px JetBrains Mono';

        const gridSize = zoom;

        // X-axis labels
        for (let x = -Math.floor(centerX / gridSize); x <= Math.floor((canvas.width - centerX) / gridSize); x++) {
            if (x === 0) continue;
            const px = centerX + x * gridSize;
            ctx.fillText(x.toString(), px - 5, centerY + 20);
        }

        // Y-axis labels
        for (let y = -Math.floor(centerY / gridSize); y <= Math.floor((canvas.height - centerY) / gridSize); y++) {
            if (y === 0) continue;
            const py = centerY - y * gridSize;
            ctx.fillText(y.toString(), centerX + 8, py + 4);
        }
    }

    // Add graph
    function addGraph() {
        const equation = equationInput.value.trim();
        if (!equation) {
            showToast('Enter an equation', 'error');
            return;
        }

        const colors = ['#00f5ff', '#ff00ff', '#00ff88', '#ff3366', '#8b5cf6'];
        const color = colors[graphs.length % colors.length];

        graphs.push({ equation, color });
        updateGraphsList();
        drawGraph();
        playSound('success');
        showToast('Graph added', 'success');
    }

    // Remove graph
    function removeGraph(index) {
        graphs.splice(index, 1);
        updateGraphsList();
        drawGraph();
        playSound('click');
    }

    // Update graphs list UI
    function updateGraphsList() {
        graphsList.innerHTML = graphs.map((g, i) => `
            <div class="graph-item">
                <span class="graph-item-color" style="background: ${g.color}"></span>
                <span>y = ${g.equation}</span>
                <button class="graph-item-remove" onclick="removeGraph(${i})">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </button>
            </div>
        `).join('');
    }

    window.removeGraph = removeGraph;

    // Zoom controls
    document.getElementById('zoom-in')?.addEventListener('click', () => {
        zoom *= 1.2;
        drawGraph();
        playSound('click');
    });

    document.getElementById('zoom-out')?.addEventListener('click', () => {
        zoom /= 1.2;
        drawGraph();
        playSound('click');
    });

    document.getElementById('zoom-reset')?.addEventListener('click', () => {
        zoom = 40;
        panX = 0;
        panY = 0;
        drawGraph();
        playSound('click');
    });

    // Add graph button
    document.getElementById('add-graph')?.addEventListener('click', addGraph);

    // Clear graphs button
    document.getElementById('clear-graphs')?.addEventListener('click', () => {
        graphs = [];
        updateGraphsList();
        drawGraph();
        playSound('click');
        showToast('All graphs cleared', 'info');
    });

    // Preset buttons
    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            equationInput.value = btn.dataset.eq;
            playSound('click');
        });
    });

    // Color picker
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentColor = btn.dataset.color;
            playSound('click');
        });
    });

    // Mouse wheel zoom
    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? 0.9 : 1.1;
        zoom *= delta;
        drawGraph();
    });

    // Pan with mouse drag
    canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        dragStart = { x: e.clientX - panX, y: e.clientY - panY };
        canvas.style.cursor = 'grabbing';
    });

    canvas.addEventListener('mousemove', (e) => {
        if (isDragging) {
            panX = e.clientX - dragStart.x;
            panY = e.clientY - dragStart.y;
            drawGraph();
        }

        // Tooltip
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left - canvas.width / 2 - panX) / zoom;
        const y = evaluateExpression(equationInput.value, x);

        if (!isNaN(y) && isFinite(y)) {
            graphTooltip.innerHTML = `x: ${x.toFixed(2)}<br>y: ${y.toFixed(2)}`;
            graphTooltip.style.left = e.clientX - rect.left + 10 + 'px';
            graphTooltip.style.top = e.clientY - rect.top + 10 + 'px';
            graphTooltip.classList.add('visible');
        } else {
            graphTooltip.classList.remove('visible');
        }
    });

    canvas.addEventListener('mouseup', () => {
        isDragging = false;
        canvas.style.cursor = 'crosshair';
    });

    canvas.addEventListener('mouseleave', () => {
        isDragging = false;
        canvas.style.cursor = 'crosshair';
        graphTooltip.classList.remove('visible');
    });

    // Enter key to add graph
    equationInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addGraph();
        }
    });

    // Resize handler
    window.addEventListener('resize', resizeCanvas);

    // Initial setup
    resizeCanvas();
    canvas.style.cursor = 'crosshair';
}

function initGraph() {
    const canvas = document.getElementById('graph-canvas');
    if (canvas) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;

        // Trigger a redraw if graphs exist
        if (typeof graphs !== 'undefined') {
            drawGraph();
        }
    }
}

// ==========================================
// FORMULA LIBRARY
// ==========================================

function initFormulaLibrary() {
    const searchInput = document.getElementById('formula-search');
    const searchClear = document.getElementById('search-clear');
    const categoryBtns = document.querySelectorAll('.category-btn');
    const formulaGrid = document.getElementById('formula-grid');

    const formulas = [
        // Algebra
        { category: 'algebra', title: 'Quadratic Formula', formula: 'x = (-b ± √(b²-4ac)) / 2a', description: 'Solves quadratic equations of the form ax² + bx + c = 0' },
        { category: 'algebra', title: 'Difference of Squares', formula: 'a² - b² = (a+b)(a-b)', description: 'Factoring pattern for difference of two squares' },
        { category: 'algebra', title: 'Perfect Square Trinomial', formula: '(a±b)² = a² ± 2ab + b²', description: 'Expansion of a binomial squared' },
        { category: 'algebra', title: 'Sum/Difference of Cubes', formula: 'a³±b³ = (a±b)(a²∓ab+b²)', description: 'Factoring patterns for cubes' },
        { category: 'algebra', title: 'Arithmetic Sequence', formula: 'aₙ = a₁ + (n-1)d', description: ' nth term of an arithmetic sequence' },
        { category: 'algebra', title: 'Geometric Sequence', formula: 'aₙ = a₁ × r⁽ⁿ⁻¹⁾', description: 'nth term of a geometric sequence' },
        { category: 'algebra', title: 'Binomial Theorem', formula: '(a+b)ⁿ = Σ C(n,k)aⁿ⁻ᵏbᵏ', description: 'Expansion of a binomial raised to a power' },

        // Geometry
        { category: 'geometry', title: 'Circle Area', formula: 'A = πr²', description: 'Area of a circle with radius r' },
        { category: 'geometry', title: 'Circle Circumference', formula: 'C = 2πr', description: 'Circumference of a circle' },
        { category: 'geometry', title: 'Triangle Area', formula: 'A = ½bh', description: 'Area of a triangle with base b and height h' },
        { category: 'geometry', title: 'Pythagorean Theorem', formula: 'a² + b² = c²', description: 'Relationship between sides of a right triangle' },
        { category: 'geometry', title: 'Rectangle Area', formula: 'A = l × w', description: 'Area of a rectangle with length l and width w' },
        { category: 'geometry', title: 'Sphere Volume', formula: 'V = (4/3)πr³', description: 'Volume of a sphere' },
        { category: 'geometry', title: 'Cylinder Volume', formula: 'V = πr²h', description: 'Volume of a cylinder' },
        { category: 'geometry', title: 'Cone Volume', formula: 'V = (1/3)πr²h', description: 'Volume of a cone' },
        { category: 'geometry', title: 'Distance Formula', formula: 'd = √((x₂-x₁)²+(y₂-y₁)²)', description: 'Distance between two points in 2D' },

        // Trigonometry
        { category: 'trigonometry', title: 'Sine Definition', formula: 'sin(θ) = opposite/hypotenuse', description: 'Ratio definition of sine' },
        { category: 'trigonometry', title: 'Cosine Definition', formula: 'cos(θ) = adjacent/hypotenuse', description: 'Ratio definition of cosine' },
        { category: 'trigonometry', title: 'Tangent Definition', formula: 'tan(θ) = sin(θ)/cos(θ)', description: 'Ratio definition of tangent' },
        { category: 'trigonometry', title: 'Pythagorean Identity', formula: 'sin²θ + cos²θ = 1', description: 'Fundamental trigonometric identity' },
        { category: 'trigonometry', title: 'Law of Sines', formula: 'a/sin(A) = b/sin(B) = c/sin(C)', description: 'Relates sides to opposite angles' },
        { category: 'trigonometry', title: 'Law of Cosines', formula: 'c² = a² + b² - 2ab·cos(C)', description: 'Generalization of Pythagorean theorem' },
        { category: 'trigonometry', title: 'Double Angle (sin)', formula: 'sin(2θ) = 2sin(θ)cos(θ)', description: 'Double angle formula for sine' },
        { category: 'trigonometry', title: 'Double Angle (cos)', formula: 'cos(2θ) = cos²θ - sin²θ', description: 'Double angle formula for cosine' },
        { category: 'trigonometry', title: 'Sum Formula', formula: 'sin(a±b) = sin(a)cos(b)±cos(a)sin(b)', description: 'Sum/difference formula for sine' },

        // Calculus
        { category: 'calculus', title: 'Power Rule', formula: 'd/dx(xⁿ) = n·xⁿ⁻¹', description: 'Derivative of x raised to a power' },
        { category: 'calculus', title: 'Product Rule', formula: 'd/dx(fg) = f·g\' + f\'·g', description: 'Derivative of a product' },
        { category: 'calculus', title: 'Quotient Rule', formula: 'd/dx(f/g) = (f\'·g - f·g\')/g²', description: 'Derivative of a quotient' },
        { category: 'calculus', title: 'Chain Rule', formula: 'd/dx(f(g(x))) = f\'(g(x))·g\'(x)', description: 'Derivative of composite functions' },
        { category: 'calculus', title: 'Integration by Parts', formula: '∫u·dv = u·v - ∫v·du', description: 'Integration technique for products' },
        { category: 'calculus', title: 'Fundamental Theorem', formula: '∫ₐᵇ f(x)dx = F(b) - F(a)', description: 'Connection between integration and differentiation' },
        { category: 'calculus', title: 'Limit Definition', formula: 'f\'(x) = lim(h→0) [f(x+h)-f(x)]/h', description: 'Definition of derivative' },
        { category: 'calculus', title: 'Taylor Series', formula: 'f(x) = Σ f⁽ⁿ⁾(a)/n! · (x-a)ⁿ', description: 'Infinite series representation' },

        // Statistics
        { category: 'statistics', title: 'Mean', formula: 'μ = (Σxᵢ)/n', description: 'Average of all values' },
        { category: 'statistics', title: 'Variance', formula: 'σ² = Σ(xᵢ-μ)²/n', description: 'Measure of spread' },
        { category: 'statistics', title: 'Standard Deviation', formula: 'σ = √(Σ(xᵢ-μ)²/n)', description: 'Square root of variance' },
        { category: 'statistics', title: 'Combination', formula: 'C(n,r) = n!/(r!(n-r)!))', description: 'Number of ways to choose r from n' },
        { category: 'statistics', title: 'Permutation', formula: 'P(n,r) = n!/(n-r)!', description: 'Number of arrangements' },
        { category: 'statistics', title: 'Binomial Probability', formula: 'P = C(n,r)pʳ(1-p)ⁿ⁻ʳ', description: 'Probability in binomial distribution' },
        { category: 'statistics', title: 'Normal Distribution', formula: 'f(x) = e⁻ˣ²/²/√(2π)', description: 'Standard normal distribution' },
        { category: 'statistics', title: 'Z-Score', formula: 'z = (x-μ)/σ', description: 'Number of standard deviations from mean' },

        // Physics
        { category: 'physics', title: 'Newton\'s Second Law', formula: 'F = m·a', description: 'Force equals mass times acceleration' },
        { category: 'physics', title: 'Kinetic Energy', formula: 'KE = ½mv²', description: 'Energy of motion' },
        { category: 'physics', title: 'Potential Energy', formula: 'PE = mgh', description: 'Gravitational potential energy' },
        { category: 'physics', title: 'Work', formula: 'W = F·d·cos(θ)', description: 'Work done by a force' },
        { category: 'physics', title: 'Power', formula: 'P = W/t', description: 'Rate of doing work' },
        { category: 'physics', title: 'Momentum', formula: 'p = m·v', description: 'Linear momentum' },
        { category: 'physics', title: 'Wave Speed', formula: 'v = f·λ', description: 'Relationship between wave properties' },
        { category: 'physics', title: 'Ohm\'s Law', formula: 'V = I·R', description: 'Relationship between voltage, current, resistance' }
    ];

    let currentCategory = 'all';
    let searchTerm = '';

    function getCategoryIcon(category) {
        const icons = {
            algebra: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h6v6H4z"/><path d="M14 4h6v6h-6z"/><path d="M17 14v6m-3-3h6"/></svg>',
            geometry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5"/></svg>',
            trigonometry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 20 L4 20 L4 14 Q4 4 20 4"/></svg>',
            calculus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19 Q8 4 12 12 Q16 20 20 4"/></svg>',
            statistics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
            physics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/></svg>'
        };
        return icons[category] || icons.algebra;
    }

    function renderFormulas() {
        let filtered = formulas;

        if (currentCategory !== 'all') {
            filtered = filtered.filter(f => f.category === currentCategory);
        }

        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            filtered = filtered.filter(f =>
                f.title.toLowerCase().includes(term) ||
                f.formula.toLowerCase().includes(term) ||
                f.description.toLowerCase().includes(term)
            );
        }

        formulaGrid.innerHTML = filtered.map((f, i) => `
            <div class="formula-card glass-panel animate-entrance stagger-${(i % 5) + 1}" data-formula="${f.formula}" onclick="insertFormula('${f.formula}')">
                <div class="formula-card-header">
                    <div class="formula-card-icon">${getCategoryIcon(f.category)}</div>
                    <div>
                        <div class="formula-card-title">${f.title}</div>
                        <div class="formula-card-category">${f.category}</div>
                    </div>
                </div>
                <div class="formula-box">
                    <span class="formula-text">${f.formula}</span>
                </div>
                <p class="formula-description">${f.description}</p>
            </div>
        `).join('');

        if (filtered.length === 0) {
            formulaGrid.innerHTML = `
                <div class="history-empty" style="grid-column: 1/-1;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="64" height="64">
                        <circle cx="11" cy="11" r="8"/>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                        <line x1="8" y1="11" x2="14" y2="11"/>
                    </svg>
                    <p>No formulas found</p>
                    <span>Try adjusting your search</span>
                </div>
            `;
        }
    }

    // Search functionality
    searchInput?.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        searchClear.classList.toggle('hidden', !searchTerm);
        renderFormulas();
    });

    searchClear?.addEventListener('click', () => {
        searchInput.value = '';
        searchTerm = '';
        searchClear.classList.add('hidden');
        renderFormulas();
    });

    // Category filtering
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderFormulas();
            playSound('click');
        });
    });

    // Insert formula into calculator
    window.insertFormula = function(formula) {
        const calcExpression = document.getElementById('calc-expression');
        if (calcExpression) {
            calcExpression.textContent += formula;
            // Also update the calculator state
            const calcValue = document.getElementById('calc-value');
            if (calcValue) {
                calcValue.textContent = '0';
            }
        }
        showToast('Formula inserted', 'success');
        playSound('success');

        // Switch to calculator tab
        document.querySelector('.nav-tab[data-tab="calculator"]')?.click();
    };

    // Initial render
    renderFormulas();
}

// ==========================================
// HISTORY
// ==========================================

function initHistory() {
    const historyList = document.getElementById('history-list');
    const clearBtn = document.getElementById('clear-history');
    const exportBtn = document.getElementById('export-history');

    let history = [];

    // Load from localStorage
    function loadHistory() {
        const saved = localStorage.getItem('nexuscalc_history');
        if (saved) {
            history = JSON.parse(saved);
            renderHistory();
        }
    }

    // Save to localStorage
    function saveHistory() {
        localStorage.setItem('nexuscalc_history', JSON.stringify(history));
    }

    // Add to history
    window.addToHistory = function(expression, result) {
        history.unshift({
            expression,
            result,
            timestamp: new Date().toISOString()
        });

        // Keep only last 50 items
        if (history.length > 50) {
            history = history.slice(0, 50);
        }

        saveHistory();
        renderHistory();
    };

    // Render history
    function renderHistory() {
        if (history.length === 0) {
            historyList.innerHTML = `
                <div class="history-empty glass-panel">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="64" height="64">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="12" y1="8" x2="12" y2="12"/>
                        <line x1="12" y1="16" x2="12.01" y2="16"/>
                    </svg>
                    <p>No calculations yet</p>
                    <span>Your calculation history will appear here</span>
                </div>
            `;
            return;
        }

        historyList.innerHTML = history.map((item, index) => {
            const date = new Date(item.timestamp);
            const time = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

            return `
                <div class="history-item glass-panel animate-entrance" style="animation-delay: ${index * 50}ms">
                    <div class="history-item-expression">${item.expression}</div>
                    <div class="history-item-result">= ${formatNumber(item.result)}</div>
                    <div class="history-item-time">${time}</div>
                    <div class="history-item-actions">
                        <button class="history-action-btn" onclick="restoreCalculation(${index})" title="Restore">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
                                <polyline points="1 4 1 10 7 10"/>
                                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
                            </svg>
                        </button>
                        <button class="history-action-btn delete" onclick="deleteHistoryItem(${index})" title="Delete">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Format number for display
    function formatNumber(num) {
        if (typeof num !== 'number') return num;
        if (!isFinite(num)) return num > 0 ? '∞' : '-∞';
        if (Math.abs(num) < 0.0000001 && num !== 0) return num.toExponential(6);
        return num.toLocaleString('en-US', { maximumFractionDigits: 10 });
    }

    // Restore calculation
    window.restoreCalculation = function(index) {
        const item = history[index];
        const calcExpression = document.getElementById('calc-expression');
        const calcValue = document.getElementById('calc-value');

        if (calcExpression) calcExpression.textContent = item.expression;
        if (calcValue) calcValue.textContent = formatNumber(item.result);

        showToast('Calculation restored', 'success');
        playSound('click');

        // Switch to calculator tab
        document.querySelector('.nav-tab[data-tab="calculator"]')?.click();
    };

    // Delete history item
    window.deleteHistoryItem = function(index) {
        history.splice(index, 1);
        saveHistory();
        renderHistory();
        playSound('click');
        showToast('Item deleted', 'info');
    };

    // Clear all history
    clearBtn?.addEventListener('click', () => {
        if (history.length === 0) {
            showToast('History is already empty', 'info');
            return;
        }

        history = [];
        saveHistory();
        renderHistory();
        playSound('click');
        showToast('History cleared', 'info');
    });

    // Export history
    exportBtn?.addEventListener('click', () => {
        if (history.length === 0) {
            showToast('Nothing to export', 'error');
            return;
        }

        const content = history.map(item => {
            const date = new Date(item.timestamp).toLocaleString();
            return `[${date}]\n${item.expression} = ${formatNumber(item.result)}\n`;
        }).join('\n');

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `nexuscalc_history_${new Date().toISOString().split('T')[0]}.txt`;
        a.click();
        URL.revokeObjectURL(url);

        showToast('History exported', 'success');
        playSound('success');
    });

    // Load on init
    loadHistory();
}

// ==========================================
// THEME TOGGLE
// ==========================================

function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = themeToggle?.querySelector('.sun');
    const moonIcon = themeToggle?.querySelector('.moon');

    const themes = ['cyberpunk', 'matrix', 'aurora', 'mono'];
    let currentThemeIndex = 0;

    // Load saved theme
    const savedTheme = localStorage.getItem('nexuscalc_theme');
    if (savedTheme) {
        currentThemeIndex = themes.indexOf(savedTheme);
        if (currentThemeIndex === -1) currentThemeIndex = 0;
        applyTheme(themes[currentThemeIndex]);
    }

    themeToggle?.addEventListener('click', () => {
        currentThemeIndex = (currentThemeIndex + 1) % themes.length;
        const theme = themes[currentThemeIndex];
        applyTheme(theme);
        localStorage.setItem('nexuscalc_theme', theme);
        playSound('toggle');
    });

    function applyTheme(theme) {
        document.body.dataset.theme = theme === 'cyberpunk' ? '' : theme;

        // Update icons
        if (sunIcon && moonIcon) {
            sunIcon.classList.toggle('hidden', theme !== 'cyberpunk');
            moonIcon.classList.toggle('hidden', theme === 'cyberpunk');
        }

        const themeNames = {
            cyberpunk: 'Cyberpunk',
            matrix: 'Matrix',
            aurora: 'Aurora',
            mono: 'Monochrome'
        };

        showToast(`Theme: ${themeNames[theme]}`, 'info');
    }
}

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================

function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ignore if typing in input
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return;
        }

        const key = e.key;
        const calcValue = document.getElementById('calc-value');

        // Number keys
        if (/^[0-9.]$/.test(key)) {
            simulateKeyPress(key);
            playSound('click');
        }

        // Operators
        const operatorMap = {
            '+': '+',
            '-': '-',
            '*': '*',
            '/': '/',
            '%': '%',
            '^': '^'
        };

        if (operatorMap[key]) {
            simulateKeyPress(operatorMap[key], 'operator');
            playSound('click');
        }

        // Special keys
        switch(key) {
            case 'Enter':
            case '=':
                e.preventDefault();
                simulateKeyAction('calculate');
                playSound('success');
                break;
            case 'Backspace':
                e.preventDefault();
                simulateKeyAction('backspace');
                playSound('click');
                break;
            case 'Escape':
            case 'Delete':
                e.preventDefault();
                simulateKeyAction('clear');
                playSound('click');
                break;
            case '(':
            case ')':
                simulateKeyPress(key);
                playSound('click');
                break;
            case 's':
                simulateKeyAction('sin');
                playSound('click');
                break;
            case 'c':
                if (!e.ctrlKey && !e.metaKey) {
                    simulateKeyAction('cos');
                    playSound('click');
                }
                break;
            case 't':
                simulateKeyAction('tan');
                playSound('click');
                break;
            case 'l':
                simulateKeyAction('log');
                playSound('click');
                break;
            case 'n':
                simulateKeyAction('ln');
                playSound('click');
                break;
            case 'q':
                simulateKeyAction('sqrt');
                playSound('click');
                break;
            case '?':
                showKeyboardShortcuts();
                break;
        }
    });

    function simulateKeyPress(value, type = 'number') {
        const btn = document.querySelector(`.calc-key[data-value="${value}"]`);
        if (btn) {
            btn.click();
            btn.classList.add('active');
            setTimeout(() => btn.classList.remove('active'), 100);
        }
    }

    function simulateKeyAction(action) {
        const btn = document.querySelector(`.calc-key[data-action="${action}"]`);
        if (btn) {
            btn.click();
        }
    }
}

function showKeyboardShortcuts() {
    const shortcuts = [
        { key: '0-9', action: 'Number input' },
        { key: '+ - * /', action: 'Basic operators' },
        { key: 'Enter', action: 'Calculate' },
        { key: 'Backspace', action: 'Delete last character' },
        { key: 'Escape', action: 'Clear all' },
        { key: 's', action: 'Sine function' },
        { key: 'c', action: 'Cosine function' },
        { key: 't', action: 'Tangent function' },
        { key: 'l', action: 'Logarithm (base 10)' },
        { key: 'n', action: 'Natural log' },
        { key: 'q', action: 'Square root' },
        { key: '^', action: 'Power' },
        { key: '( )', action: 'Parentheses' }
    ];

    const content = shortcuts.map(s => `<tr><td><kbd>${s.key}</kbd></td><td>${s.action}</td></tr>`).join('');

    showToast(`<div style="max-height: 300px; overflow-y: auto;"><table style="width: 100%; font-size: 14px;">${content}</table></div>`, 'info');
}

// ==========================================
// SOUND EFFECTS
// ==========================================

function initSoundEffects() {
    window.audioContext = null;
    window.soundEnabled = localStorage.getItem('nexuscalc_sound') !== 'false';

    // Initialize audio context on first interaction
    document.addEventListener('click', () => {
        if (!window.audioContext) {
            window.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }, { once: true });
}

function playSound(type) {
    if (!window.soundEnabled || !window.audioContext) return;

    const ctx = window.audioContext;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    const sounds = {
        click: { freq: 800, type: 'sine', duration: 0.05, gain: 0.1 },
        calculate: { freq: 1200, type: 'sine', duration: 0.1, gain: 0.15 },
        success: { freq: 1500, type: 'sine', duration: 0.15, gain: 0.2 },
        error: { freq: 300, type: 'sawtooth', duration: 0.2, gain: 0.1 },
        toggle: { freq: 600, type: 'triangle', duration: 0.1, gain: 0.1 }
    };

    const sound = sounds[type] || sounds.click;

    oscillator.type = sound.type;
    oscillator.frequency.setValueAtTime(sound.freq, ctx.currentTime);

    gainNode.gain.setValueAtTime(sound.gain, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + sound.duration);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + sound.duration);
}

// ==========================================
// LOCAL STORAGE
// ==========================================

function initLocalStorage() {
    // Load preferences
    const prefs = {
        theme: localStorage.getItem('nexuscalc_theme') || 'cyberpunk',
        sound: localStorage.getItem('nexuscalc_sound') !== 'false',
        degMode: localStorage.getItem('nexuscalc_deg') !== 'false'
    };

    window.soundEnabled = prefs.sound;

    // Auto-save preferences on change
    window.savePreference = function(key, value) {
        localStorage.setItem(`nexuscalc_${key}`, value);
    };
}

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
        error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
        info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    };

    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
        </button>
    `;

    container.appendChild(toast);

    // Auto remove
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ==========================================
// EXPORT TO PDF (TEXT VERSION)
// ==========================================

function exportToPDF() {
    const content = generateExportContent();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexuscalc_export_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

function generateExportContent() {
    const history = JSON.parse(localStorage.getItem('nexuscalc_history') || '[]');

    let content = '═══════════════════════════════════════════\n';
    content += '         NEXUSCALC - CALCULATION HISTORY\n';
    content += '═══════════════════════════════════════════\n\n';

    if (history.length === 0) {
        content += 'No calculations recorded.\n';
    } else {
        history.forEach((item, index) => {
            const date = new Date(item.timestamp).toLocaleString();
            content += `[${index + 1}] ${date}\n`;
            content += `    Expression: ${item.expression}\n`;
            content += `    Result: ${item.result}\n\n`;
        });
    }

    content += '═══════════════════════════════════════════\n';
    content += `Generated by NexusCalc on ${new Date().toLocaleString()}\n`;

    return content;
}

// Make functions globally available
window.showToast = showToast;
window.exportToPDF = exportToPDF;
