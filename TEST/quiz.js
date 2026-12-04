const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];

let number = Number(prompt("Enter a number between 1 and 12:"));

if (number >= 1 && number <= 12) {
    console.log(months[number - 1]);
} else {
    console.log("Invalid number. Enter a number between 1 and 12.");
}