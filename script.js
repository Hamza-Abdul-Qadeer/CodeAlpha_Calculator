// Select Display Screen

// Get calculator display input using ID
const display = document.getElementById("display");


// Select All Calculator Buttons

// Select all buttons from calculator
const buttons = document.querySelectorAll("button");


// Keyboard Support

// Listen for keyboard key presses
document.addEventListener("keydown", (e) => {

    // Store pressed key
    const key = e.key;



    // Handle ENTER Key


    // If user presses Enter key
    if (key === "Enter") {

        // Try to calculate expression
        try {

            // Evaluate mathematical expression
            display.value = eval(display.value);

        }

        // If expression is invalid
        catch (error) {

            // Show error message
            display.value = "Error";

        }

    }



    // Handle BACKSPACE Key


    // Remove last character
    else if (key === "Backspace") {

        // slice(0, -1)
        // removes last character
        display.value = display.value.slice(0, -1);

    }



    // Handle ESCAPE Key


    // Clear entire display
    else if (key === "Escape") {

        display.value = "";

    }
    // Allow Numbers & Operators


    // Allowed calculator keys
    const allowedKeys = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "+", "-", "*", "/", "." ];

    // Check if pressed key is valid
    if (allowedKeys.includes(key)) {

        // Define operators to check against for validation
        const keyboardOperators = ["+", "-", "*", "/", "."];

        // Get the current last character from the display screen
        const lastChar = display.value.slice(-1);

        // If the pressed key is an operator AND the last screen character is an operator, block it
        if (keyboardOperators.includes(key) && keyboardOperators.includes(lastChar)) {
            return;
        }
        
        // Add key to display
        display.value += key;

    }

});



// Button Click Functionality

// Store all calculator operators for input validation on display prevents stack of operators together
const operators = ["+", "-", "*", "/" , "." ];

// Loop through all buttons
buttons.forEach((button) => {

    // Add click event on each button
    button.addEventListener("click", () => {

        // Get clicked button text
        const value = button.innerText;


        // ==========================================
        // AC Button
        // ==========================================

        // Clear entire display
        if (value === "AC") {

            display.value = "";

        }


        // ==========================================
        // DEL Button
        // ==========================================

        // Remove last character
        else if (value === "DEL") {

            display.value =
                display.value.slice(0, -1);

        }


        // Equal Button

        // Calculate result
        else if (value === "=") {

            // Try solving expression
            try {

                // Evaluate expression
                display.value =
                    eval(display.value);

            }

            // Handle invalid expressions
            catch (error) {

                display.value = "Error";

            }

        }
        // Input Validation of operators on display
        else {

            // Get last character from display
            const lastChar =
                display.value.slice(-1);

            // Check if current button is operator
            if (operators.includes(value)) {

                // Prevent multiple operators together
                if (operators.includes(lastChar)) {

                    return;

                }

            }

            // Add value to display
            display.value += value;

        }

    });

});