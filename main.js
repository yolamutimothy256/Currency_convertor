$(document).ready(function () {
    $('#convertBtn').click(function () {
        // Get the input values
        const usdAmount = parseFloat($('#usdAmount').val());
        const exchangeRate = parseFloat($('#exchangeRate').val());

        // Check if inputs are valid
        if (isNaN(usdAmount)) {
            alert("Please enter a valid amount in USD.");
            return;
        }
        if (isNaN(exchangeRate)) {
            alert("Please enter a valid exchange rate.");
            return;
        }

        // Calculate the converted amount
        const convertedAmount = usdAmount * exchangeRate;

        // Display the result
        $('#convertedAmount').text(convertedAmount.toFixed(2) + ' UGX');
    });
});

