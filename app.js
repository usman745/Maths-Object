//console.log("JavaScript Connected!");

// var num1 = +prompt("Type Number 1");
// var num2 = +prompt("Type Number 2");
// var opt = prompt("Type Your Opreator!");

// if(opt === "+"){
//     document.write(num1 + num2)
// }else if(opt === "-"){
//     document.write(num1 - num2)
// }else if(opt === "*"){
//     document.write(num1 * num2)
// }else if(opt === "/"){
//     document.write(num1 / num2)
// }else{
//     alert("Invalid!")
// }


// var input = prompt("Type Anything!");
// var lowercase = "abcdefghijklmnopqrstuvwxyz";
// var uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
// var result = "";
// var isStart = true;

// for(var i = 0; i < input.length; i++){

//     var char = input[i];

//     if(isStart){
//         var found = false;

//         for(var j = 0; j < lowercase.length; j++){
//             if(char ===lowercase[j]){

//                 result += uppercase[j];
//                 found = true;
//                 break;
//             }
//         }

//         if(!found){
//             result += char;
//         }
//         isStart = false;
//     }else{
//         var found = false;

//         for(var j = 0; j < uppercase.length; j++){

//             if(char === uppercase[j]){
//                 result += lowercase[j];
//                 found = true;
//                 break;
//             }
//         }

//         if(!found){
//             result += char;
//         }
//     }

//     if(char === " "){
//       isStart = true;
//     }
// }

// console.log(result);


var secretNumber = Math.floor(Math.random() * 10) + 1;

    function checkGuess() {
      var userGuess = document.getElementById("guessInput").value;
      var resultText = document.getElementById("result");

      if (userGuess == secretNumber) {
        resultText.innerText = "Correct! 🎉";
      } else if (userGuess < secretNumber) {
        resultText.innerText = "Too low. Try again.";
      } else if (userGuess > secretNumber) {
        resultText.innerText = "Too high. Try again.";
      } else {
        resultText.innerText = "Please enter a valid number.";
      }
    }


