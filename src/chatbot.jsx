import getWeather from "./weather.js";
let waitingForCity = false
const Chatbot = {

    


    defaultResponses: {

        "hi hello wsp " : "Hello! How can I help you?",
        "yo hi" : "Hello! How can I help you?",

        "how are you": "I'm doing great! How can I help you?",

        "thank": "No problem! Let me know if you need anything else!",
        "weather temprature temp wther": async function() {
            waitingForCity = true
            return "Sure! Which city are you looking for?";
            

        },
        "time" : function(){
            return new Date().toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit"
            });
        },

        "flip a coin": function () {

            const randomNumber = Math.random();

            if (randomNumber < 0.5) {
                return "Sure! You got heads";
            } else {
                return "Sure! You got tails";
            }

        },

        "roll a dice": function () {

            const diceResult = Math.floor(Math.random() * 6) + 1;

            return `Sure! You got ${diceResult}`;

        },

        "date date today":  function () {

            const now = new Date();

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
        

            const month = months[now.getMonth()];
            const day = now.getDate();

            return `Today is ${month} ${day}`;

        },

        

    },


  

    unsuccessfulResponse:
        "Sorry, I didn't quite understand that.",




    getResponse: async function (message) {

        if(waitingForCity){
            try{
                const response = await getWeather(message);
                 waitingForCity = false
                 return response
            }
            catch(error){
                return "Couldnt find that city "
            }
        }

        const responses = {
            ...this.defaultResponses
        };


        // Compare user's message
        // against all response phrases

        const {
            ratings,
            bestMatchIndex
        } = this.stringSimilarity(
            message,
            Object.keys(responses)
        );


        // Get winning score

        const bestResponseRating =
            ratings[bestMatchIndex].rating;


        // If the score is too low,
        // we don't understand the user

        if (bestResponseRating <= 0.3) {

            return this.unsuccessfulResponse;

        }


        // Get the phrase that won

        const bestResponseKey =
            ratings[bestMatchIndex].target;


        // Get its response

        const response =
            responses[bestResponseKey];


        // Some responses are functions
        // and some are normal strings

        if (typeof response === "function") {

            return await response(message);

        } else {

            return response;

        }
        

    },


    // =========================
    // STRING SIMILARITY
    // =========================

    compareTwoStrings: function (first, second) {

        // Remove spaces

        first = first.replace(/\s+/g, "");
        second = second.replace(/\s+/g, "");


        // Exact match

        if (first === second) {
            return 1;
        }


        // Too short to compare

        if (first.length < 2 || second.length < 2) {
            return 0;
        }


        // Store bigrams from first string

        let firstBigrams = new Map();


        // Create bigrams

        for (let i = 0; i < first.length - 1; i++) {

            const bigram =
                first.substring(i, i + 2);


            const count =
                firstBigrams.has(bigram)
                    ? firstBigrams.get(bigram) + 1
                    : 1;


            firstBigrams.set(bigram, count);

        }


        // Count matching bigrams

        let intersectionSize = 0;


        // Go through second string

        for (let i = 0; i < second.length - 1; i++) {

            const bigram =
                second.substring(i, i + 2);


            const count =
                firstBigrams.has(bigram)
                    ? firstBigrams.get(bigram)
                    : 0;


            if (count > 0) {

                firstBigrams.set(
                    bigram,
                    count - 1
                );

                intersectionSize++;

            }

        }


        // Calculate similarity

        return (
            2.0 * intersectionSize
        ) / (
            first.length +
            second.length -
            2
        );

    },


    // =========================
    // COMPARE AGAINST EVERYTHING
    // =========================

    stringSimilarity: function (
        mainString,
        targetStrings
    ) {

        const ratings = [];

        let bestMatchIndex = 0;


        // Compare user's message
        // against every target

        for (
            let i = 0;
            i < targetStrings.length;
            i++
        ) {

            const currentTargetString =
                targetStrings[i];


            const currentRating =
                this.compareTwoStrings(
                    mainString,
                    currentTargetString
                );


            // Store result

            ratings.push({

                target: currentTargetString,

                rating: currentRating

            });


            // Is this the best score?

            if (
                currentRating >
                ratings[bestMatchIndex].rating
            ) {

                bestMatchIndex = i;

            }

        }


        // Get winning result

        const bestMatch =
            ratings[bestMatchIndex];


        return {

            ratings: ratings,

            bestMatch: bestMatch,

            bestMatchIndex: bestMatchIndex

        };

    }

};


export default Chatbot;