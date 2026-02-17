import { cleanText } from './cleaner.js';

/**
 * UI Controller
 * Wires up DOM events for the text cleaner interface.
 */

function $(id) {
    return document.getElementById(id);
}

function showToast(message) {
    const toast = $('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
}

function updateCharCount() {
    const input = $('inputText');
    const output = $('outputText');
    const inputCount = $('inputCount');
    const outputCount = $('outputCount');

    if (inputCount) inputCount.textContent = `${input.value.length.toLocaleString()} chars`;
    if (outputCount) outputCount.textContent = `${output.value.length.toLocaleString()} chars`;
}

function runClean() {
    const input = $('inputText');
    const output = $('outputText');
    const result = cleanText(input.value);
    output.value = result;

    // Update stats
    updateCharCount();
    const removed = input.value.length - result.length;
    const statsEl = $('stats');
    if (statsEl) {
        statsEl.textContent = removed > 0
            ? `✂️ Removed ${removed.toLocaleString()} characters`
            : '✅ No integrity messages found';
        statsEl.classList.add('visible');
    }
}

async function copyOutput() {
    const output = $('outputText');
    if (!output.value) {
        showToast('Nothing to copy!');
        return;
    }
    try {
        await navigator.clipboard.writeText(output.value);
        showToast('✅ Copied to clipboard!');
    } catch {
        // Fallback
        output.select();
        document.execCommand('copy');
        showToast('✅ Copied!');
    }
}

function clearAll() {
    $('inputText').value = '';
    $('outputText').value = '';
    const statsEl = $('stats');
    if (statsEl) {
        statsEl.textContent = '';
        statsEl.classList.remove('visible');
    }
    updateCharCount();
    $('inputText').focus();
}

export function initUI() {
    // Button events
    $('cleanBtn').addEventListener('click', runClean);
    $('copyBtn').addEventListener('click', copyOutput);
    $('clearBtn').addEventListener('click', clearAll);

    // Auto-clean on paste
    $('inputText').addEventListener('paste', () => {
        setTimeout(runClean, 50); // small delay so paste completes first
    });

    // Live char count
    $('inputText').addEventListener('input', updateCharCount);

    // Focus input on load
    $('inputText').focus();
}
