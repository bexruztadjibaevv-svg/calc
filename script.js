const display = document.getElementById('display');

function append(value) {
    if (display.value === '0' && value !== '.') {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = '0';
}

function percent() {
    display.value = display.value / 100;
}

function toggleSign() {
    display.value = display.value.startsWith('-') 
        ? display.value.slice(1) 
        : '-' + display.value;
}

function result() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = 'Error';
    }
}