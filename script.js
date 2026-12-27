

// ===================================
// PERSONALIZED NEW YEAR WISHES 2027
// ===================================

// DATABASE OF 19 PEOPLE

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
        wish: "Happy new year my bro! May you reach 1000 elo in chess and enjoy this year at its best."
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

    console.log("JavaScript connected successfully!");

    // Get HTML elements

    const wishForm = document.getElementById("wishForm");
    const nameInput = document.getElementById("name");
    const dobInput = document.getElementById("dob");
    const greetingDisplay = document.getElementById("wishMessage");

    // Check whether all HTML elements exist

    if (!wishForm || !nameInput || !dobInput || !greetingDisplay) {

        console.error("Required HTML elements not found!");

        return;
    }


    // ===================================
    // FORM SUBMISSION
    // ===================================

    wishForm.addEventListener("submit", function (event) {

        // Prevent page refresh

        event.preventDefault();

        console.log("Form submitted successfully!");


        // Get entered details

        const enteredName = nameInput.value.trim().toLowerCase();
        const enteredDOB = dobInput.value;


        // ===================================
        // CHECK EMPTY INPUTS
        // ===================================

        if (!enteredName || !enteredDOB) {

            greetingDisplay.textContent =
                "Please enter both your name and date of birth.";

            return;
        }


        // ===================================
        // FIND MATCHING NAME
        // ===================================

        const matchedName = Object.keys(personalWishes).find(function (name) {

            return name.toLowerCase() === enteredName;

        });


        // ===================================
        // CHECK WHETHER NAME EXISTS
        // ===================================

        if (!matchedName) {

            greetingDisplay.textContent =
                "Sorry! Name not found. Please check your name.";

            return;
        }


        // Get person's information

        const person = personalWishes[matchedName];


        // ===================================
        // FORMAT DATE
        // ===================================

        // HTML date format: YYYY-MM-DD
        // Database format: DD/MM/YYYY

        const [year, month, day] = enteredDOB.split("-");

        const formattedDOB = `${day}/${month}/${year}`;


        // ===================================
        // CHECK DATE OF BIRTH
        // ===================================

        if (person.dob === formattedDOB) {

            // Display personalized wish

            greetingDisplay.textContent = person.wish;


            // Launch fireworks if function exists

            if (typeof window.launchFireworks === "function") {

                window.launchFireworks();

            } else {

                console.warn("Fireworks function was not found!");

            }

            console.log("Personalized wish displayed successfully!");

        }

        else {

            // Display incorrect DOB message

            greetingDisplay.textContent =
                "Sorry! Date of birth does not match. Please try again.";

            console.log("Date of birth mismatch!");

        }

    });

});


// ===================================
// END OF JAVASCRIPT
// ===================================







// ===================================
// END OF JAVASCRIPT
// ===================================
