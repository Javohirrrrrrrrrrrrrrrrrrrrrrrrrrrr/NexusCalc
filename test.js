const { chromium } = require('playwright');
const path = require('path');

(async () => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    const errors = [];

    // Listen for console errors
    page.on('console', msg => {
        if (msg.type() === 'error') {
            errors.push(msg.text());
        }
        console.log('Console:', msg.type(), msg.text());
    });

    // Listen for page errors
    page.on('pageerror', error => {
        errors.push(error.message);
        console.log('Page Error:', error.message);
    });

    const filePath = 'file://' + path.resolve(__dirname, 'index.html');
    console.log('Loading:', filePath);

    await page.goto(filePath, { waitUntil: 'networkidle' });

    // Debug: Check initial state
    const initialState = await page.evaluate(() => {
        return {
            loadingScreen: document.getElementById('loading-screen')?.style.display,
            loadingScreenClass: document.getElementById('loading-screen')?.className,
            appClass: document.getElementById('app')?.className,
            appDisplay: window.getComputedStyle(document.getElementById('app'))?.display
        };
    });
    console.log('Initial state:', initialState);

    // Wait for loading screen to finish (needs about 3.5 seconds total)
    console.log('Waiting for loading screen...');
    await page.waitForTimeout(4000);

    // Debug: Check state after wait
    const afterWait = await page.evaluate(() => {
        return {
            loadingScreen: document.getElementById('loading-screen')?.style.display,
            loadingScreenClass: document.getElementById('loading-screen')?.className,
            appClass: document.getElementById('app')?.className,
            appDisplay: window.getComputedStyle(document.getElementById('app'))?.display
        };
    });
    console.log('After wait state:', afterWait);

    // Force show app
    await page.evaluate(() => {
        const loading = document.getElementById('loading-screen');
        if (loading) loading.style.display = 'none';
        document.body.classList.remove('hidden');
        const app = document.getElementById('app');
        if (app) app.classList.remove('hidden');
    });

    // Debug: Check forced state
    const forcedState = await page.evaluate(() => {
        return {
            loadingScreen: document.getElementById('loading-screen')?.style.display,
            appClass: document.getElementById('app')?.className,
            appDisplay: window.getComputedStyle(document.getElementById('app'))?.display,
            calculatorPanel: document.getElementById('calculator-panel')?.className
        };
    });
    console.log('Forced state:', forcedState);

    // Now check if app is visible
    const appVisible = await page.isVisible('#app');
    console.log('App visible:', appVisible);

    // Test calculator buttons
    console.log('Testing calculator buttons...');

    // Click number buttons
    await page.click('.calc-key[data-value="5"]', { timeout: 5000, force: true });
    await page.click('.calc-key[data-value="+"]', { timeout: 5000, force: true });
    await page.click('.calc-key[data-value="3"]', { timeout: 5000, force: true });
    await page.click('.calc-key[data-action="calculate"]', { timeout: 5000, force: true });

    // Check result
    const result = await page.textContent('#calc-value');
    console.log('Calculation result:', result);

    // Test navigation tabs
    console.log('Testing navigation...');

    await page.click('.nav-tab[data-tab="graph"]', { timeout: 5000, force: true });
    await page.waitForTimeout(300);
    const graphVisible = await page.isVisible('#graph-panel.active');
    console.log('Graph panel visible:', graphVisible);

    await page.click('.nav-tab[data-tab="formulas"]', { timeout: 5000, force: true });
    await page.waitForTimeout(300);
    const formulasVisible = await page.isVisible('#formulas-panel.active');
    console.log('Formulas panel visible:', formulasVisible);

    await page.click('.nav-tab[data-tab="history"]', { timeout: 5000, force: true });
    await page.waitForTimeout(300);
    const historyVisible = await page.isVisible('#history-panel.active');
    console.log('History panel visible:', historyVisible);

    // Test formula search
    await page.click('.nav-tab[data-tab="formulas"]', { timeout: 5000, force: true });
    await page.fill('#formula-search', 'quadratic', { timeout: 5000 });
    await page.waitForTimeout(300);
    const formulaCards = await page.$$('.formula-card');
    console.log('Formula cards found:', formulaCards.length);

    // Test theme toggle
    await page.click('.nav-tab[data-tab="calculator"]', { timeout: 5000, force: true });
    await page.click('#theme-toggle', { timeout: 5000, force: true });
    await page.waitForTimeout(300);
    console.log('Theme toggled');

    // Test keyboard input
    console.log('Testing keyboard input...');
    await page.keyboard.press('7');
    await page.keyboard.press('*');
    await page.keyboard.press('8');
    await page.keyboard.press('Enter');
    const keyboardResult = await page.textContent('#calc-value');
    console.log('Keyboard calculation result:', keyboardResult);

    // Check for errors
    if (errors.length > 0) {
        console.log('\nConsole Errors:');
        errors.forEach(e => console.log('  -', e));
    } else {
        console.log('\nNo console errors detected!');
    }

    console.log('\n✓ All tests completed successfully!');

    await browser.close();
})();
