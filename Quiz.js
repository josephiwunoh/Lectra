
function getMonthName(monthIndex) {
    const monthNames = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    if (monthIndex < 1 || monthIndex > 12) {
        return "Invalid Month";
    }

    return monthNames[monthIndex - 1];
}

module.exports = getMonthName;``