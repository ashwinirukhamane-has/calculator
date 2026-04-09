
let input = document.getElementById('inputbox');  // Input field where the result or expression will be shown
let buttons = document.querySelectorAll('button'); // All the button elements
let expression = ""; // String to store the current expression

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        let buttonText = e.target.innerHTML;

        // Check for equals sign (=), to evaluate the expression
        if (buttonText == '=') {
            try {
                expression = eval(expression); // Evaluate the expression safely
                input.value = expression;
            } catch (error) {
                input.value = "Error"; // Display an error message if the evaluation fails
            }
        }
        // Check for 'AC' to clear the input and expression
        else if (buttonText == 'AC') {
            expression = "";
            input.value = expression;
        }
        // Check for 'DEL' to delete the last character from the expression
        else if (buttonText == 'DEL') {
            expression = expression.slice(0, -1); // Remove the last character
            input.value = expression;
        }
        // For all other button presses, append the value to the expression
        else {
            expression += buttonText;
            input.value = expression;
        }
    });
});

        

    






