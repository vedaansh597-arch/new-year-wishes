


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
        wish: "Your personal New Year greeting goes here!"
    },

    "Anaya": {
        dob: "20/03/2007",
        wish: "Your personal New Year greeting goes here!"
    },

    "Arshad": {
        dob: "25/04/2007",
        wish: "Your personal New Year greeting goes here!"
    },

    "Abhinav": {
        dob: "12/05/2007",
        wish: "Your personal New Year greeting goes here!"
    },

    "Ankur": {
        dob: "18/06/2007",
        wish: "Your personal New Year greeting goes here!"
    },

    "Puja": {
        dob: "22/07/2007",
        wish: "Your personal New Year greeting goes here!"
    },

    "Manish": {
        dob: "30/08/2007",
        wish: "Your personal New Year greeting goes here!"
    },

    "Daksh": {
        dob: "14/09/2007",
        wish: "Your personal New Year greeting goes here!"
    },

    "Komal": {
        dob: "19/10/2007",
        wish: "Your personal New Year greeting goes here!"
    },

    "Lakshdeep": {
        dob: "25/11/2007",
        wish: "Your personal New Year greeting goes here!"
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

    "Person19": {
        dob: "11/03/2008",
        wish: "Your personal New Year greeting goes here!"
    },

    "Person20": {
        dob: "27/04/2008",
        wish: "Your personal New Year greeting goes here!"
    }

};


// ===================================
// REVEAL MY WISH FUNCTION
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    const nameInput = document.getElementById("name");

    const dobInput = document.getElementById("dob");

    const revealButton = document.getElementById("revealBtn");

    const greetingDisplay = document.getElementById("wishMessage");


   document.getElementById("wishForm").addEventListener("submit", function (event) {

    event.preventDefault();

        // Get entered details

        const enteredName = nameInput.value.trim();

        const enteredDOB = dobInput.value;


        // Check empty fields

        if (enteredName === "" || enteredDOB === "") {

            greetingDisplay.textContent =
                "Please enter both your name and date of birth!";

            return;

        }


        // Convert date into DD/MM/YYYY

        const formattedDOB = enteredDOB.split("-").reverse().join("/");


        // Find matching name (case-insensitive)

        const matchedName = Object.keys(personalWishes).find(

            name => name.toLowerCase() === enteredName.toLowerCase()

        );


        // Get person's information

        const person = personalWishes[matchedName];


        // Check name and date of birth

        if (person && person.dob === formattedDOB) {

            greetingDisplay.textContent = person.wish;

        }

        else {

            greetingDisplay.textContent =
                "Sorry! No matching personalized greeting found. Please check your details.";

        }

    });

});
