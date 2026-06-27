// q1
    var num = 3.45214;

    // 2. Display the results directly on the screen
    document.write("a. Number: " + num + "<br>");
    document.write("b. Round off value: " + Math.round(num) + "<br>");
    document.write("c. Floor value: " + Math.floor(num) + "<br>");
    document.write("d. Ceil value: " + Math.ceil(num) + "<br>");
  

// q2
    var num = -2.673;

    document.write("a. Number: " + num + "<br>");
    document.write("b. Round off value: " + Math.round(num) + "<br>");
    document.write("c. Floor value: " + Math.floor(num) + "<br>");
    document.write("d. Ceil value: " + Math.ceil(num) + "<br>");

    // q3
    
    // Negative number
    var num1 = -4;
    var abs1 = Math.abs(num1);
    document.write("The absolute value of " + num1 + " is " + abs1 + "<br>");

    // Positive number
    var num2 = 5;
    var abs2 = Math.abs(num2);
    document.write("The absolute value of " + num2 + " is " + abs2 + "<br>");



    // q4

    var diceValue = Math.floor(Math.random() * 6) + 1;
    document.write("Random dice value:" + diceValue + "<br>");

    // q5



    // First coin toss
    var coin = Math.floor(Math.random() * 2);
    if (coin === 0) {
        document.write("1 <br> random coin value: Heads<br><br>");
    } else {
        document.write("1 <br> random coin value: Tails<br><br>");
    }

    // q6

    
    var randomNumber = Math.floor(Math.random() * 100) + 1;
    document.write("Random number between 1 and 100: " + randomNumber + "<br>");


        

// q7


    
    var userInput = prompt("Enter your weight (e.g., 50, 50kgs, 50.2kgs, 50.2kilograms):");
    var weight = parseFloat(userInput);
    document.write("The weight of user is " + weight + " kilograms" + "<br>");



    // q8

    
    var secretNum = 7; 
    var userGuess = prompt("Guess a number between 1 and 10:");
    if (userGuess == secretNum) {
        document.write("Congratulations! You won!");
    } else {
        document.write("Wrong! The number was " + secretNum);
    }

