const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        return res.status(400).send(`
            <link rel="stylesheet" href="/style.css">
            <div class="container">
                <div class="result error">
                    <h2>Invalid Input</h2>
                    <p>Weight and height must be positive numbers.</p>
                    <a href="/" class="btn">Try Again</a>
                </div>
            </div>
        `);
    }

    const bmi = weight / (height * height);
    const roundedBmi = bmi.toFixed(2);

    let category = '';
    let cssClass = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        cssClass = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
        cssClass = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        cssClass = 'overweight';
    } else {
        category = 'Obese';
        cssClass = 'obese';
    }

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>Your BMI Result</h1>
                <div class="result ${cssClass}">
                    <p class="bmi-value">BMI: <strong>${roundedBmi}</strong></p>
                    <p class="bmi-category">Category: <strong>${category}</strong></p>
                </div>
                <a href="/" class="btn">Calculate Again</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});