const display = document.getElementById("display");

function append(value) {
    if (display.value === "Error") display.value = "";

    if (display.value === "0" && /[0-9]/.test(value)) {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = "0";
}

function deleteNumber() {
    display.value = display.value.slice(0, -1) || "0";
}

function calculate() {
    try {
        const expression = display.value;

        // Accept only calculator characters before evaluating.
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        const result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid result");
        }

        display.value = Number(result.toPrecision(12)).toString();
    } catch {
        display.value = "Error";
    }
}

// Keyboard support
document.addEventListener("keydown", (event) => {
    if (/^[0-9.+\-*/%()]$/.test(event.key)) {
        append(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        calculate();
    } else if (event.key === "Backspace") {
        deleteNumber();
    } else if (event.key === "Escape") {
        clearDisplay();
    }
});
