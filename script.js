


// ===================================
// PERSONALIZED NEW YEAR WISHES 2027
// ===================================

// Database of 20 people

const personalWishes = {

    "Nitin": {
        dob: "15/08/2007",
        wish: "Happy New Year Nitin! May 2027 bring you endless happiness and success! 🎉"
    },

    "Neha": {
        dob: "23/08/2007",
        wish: "Happy New Year mom! May your year be filled with beautiful memories! ❤️"
    },

    "Rahul": {
        dob: "12/04/2008",
        wish: "Happy New Year uncle! May this year be better than the previous years!"
    },

    "Stupid": {
        dob: "05/11/2007",
        wish: "Happy New Year Priya! Wishing you a wonderful year ahead! ✨"
    },

    "Dumbo": {
        dob: "10/01/2007",
        wish: "Your personal New Year greeting goes here!"
    },

    "Palak": {
        dob: "15/02/2007",
        wish: "Happy new year palak! I wish this year turns out to be better than the previous ones and you achieve all your goals and this year fills your life with joy."
    },

    "Anaya": {
        dob: "20/03/2007",
        wish: "Happy new year my granddaughter! May this year bring joy and happiness to your life and you get the things you desire in your life."
    },

    "Arshad": {
        dob: "06/05/2010",
        wish: "Happy new year my bro! May you reach 1000 elo in chess and the suffering in your life ends and you enjoy this year at its best."
    },

    "Abhinav": {
        dob: "12/05/2007",
        wish: "Happy new year teacher! May this year bring you joy and your work-life balance gets better and you enjoy this year at its absolute best."
    },

    "Ankur": {
        dob: "18/06/2007",
        wish: "Happy new year mama! May 2027 bring you endless opportunities, unexpected happiness, and beautiful memories."
    },

    "Puja": {
        dob: "22/07/2007",
        wish: "Happy new year massi! The best chapters of your life may still be waiting to be written. Make 2027 unforgettable."
    },

    "Manish": {
        dob: "30/08/2007",
        wish: "Happy new year mausa ji! May this New Year fill your home with laughter, your heart with peace, and your life with countless blessings."
    },

    "Daksh": {
        dob: "14/09/2007",
        wish: "Happy new year bhaiya! May the coming year bring new opportunities, sweet moments, and success in everything you do."
    },

    "Komal": {
        dob: "19/10/2007",
        wish: "Happy new year mami ji! Family is life's greatest blessing. Wishing you a year filled with love, togetherness, and happiness."
    },

    "Lakshdeep": {
        dob: "25/11/2007",
        wish: "Happy new year nana ji! May God bless you with strength, good health, and happiness throughout 2027."
    },

    "Aditya": {
        dob: "01/01/2000",
        wish: "Happy new year mere bhai! May the year ahead not just bring you new opportunities, but also the courage to turn your dreams into reality. Leave behind what weighs you down, carry forward what makes you stronger, and make every moment of 2027 worth remembering! 🎆"
    },

    "Vedant": {
        dob: "16/01/2008",
        wish: "Happy new year mere bhai! May this year bring new happy moments in your life and don't worry much, this brother will always be by your side."
    },

    "Amber": {
        dob: "21/02/2008",
        wish: "Your personal New Year greeting goes here!"
    },

    "Akhlendra": {
        dob: "11/03/2008",
        wish: "Your personal New Year greeting goes here!"
    },

    "Tripta": {
        dob: "27/04/2008",
        wish: "Your personal New Year greeting goes here!"
    }

};


// ===================================
// REVEAL MY WISH FUNCTION
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    // Get HTML elements

    const nameInput = document.getElementById("name");

    const dobInput = document.getElementById("dob");

    const revealButton = document.getElementById("revealBtn");

    const greetingDisplay = document.getElementById("wishMessage");

    const wishForm = document.getElementById("wishForm");


    // Check whether all HTML elements exist

    if (
        !nameInput ||
        !dobInput ||
        !revealButton ||
        !greetingDisplay ||
        !wishForm
    ) {
        console.error("Required HTML elements were not found!");

        return;
    }


    // ===================================
    // FORM SUBMISSION
    // ===================================

    wishForm.addEventListener("submit", function (event) {

        // Prevent page refresh

        event.preventDefault();


        // Get entered details

        const enteredName = nameInput.value.trim();

        const enteredDOB = dobInput.value;


        // ===================================
        // FORMAT DATE
        // ===================================

        // HTML date input returns YYYY-MM-DD
        // Convert it into DD/MM/YYYY

        const formattedDOB = enteredDOB
            .split("-")
            .reverse()
            .join("/");


        // ===================================
        // FIND MATCHING NAME
        // ===================================

        // Case-insensitive name matching

        const matchedName = Object.keys(personalWishes).find(

            name => name.toLowerCase() === enteredName.toLowerCase()

        );


        // Get matching person's information

        const person = personalWishes[matchedName];


        // ===================================
        // CHECK NAME AND DATE OF BIRTH
        // ===================================

        if (person && person.dob === formattedDOB) {

            // Display personalized greeting

            greetingDisplay.textContent = person.wish;


            // Launch fireworks

            launchFireworks();


            // Console message

            console.log("Personalized wish successfully displayed!");


        }

        else {

            // Display error message

            greetingDisplay.textContent =
                "Sorry! No matching personalized greeting found. Please check your details.";


            console.log("No matching person found.");

        }

    });

});


// ===================================
// END OF JAVASCRIPT
// ===================================
