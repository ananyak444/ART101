let count = 0;
let buttonText="";

function askNumber() {
     let userNumber = prompt ("Guess 1 -10?");

    if (userNumber == whatNumber) {
        $("#output").html("You got it!");
    }
    else {
        $("#output").html("Noooooope");
    }
}
 function askNumber(whatNumber) {
    let userNumber = prompt ("Guess 1 -10?");

    if (userNumber == whatNumber) {
        $("#output").html("You got it!");
    }
    else {
        $("#output").html("Noooooope");
    }
}



$("#good-button").click(function (){ 
    count = count +1; 
    console.log(count);
    buttonText="You guessed" + count + " times"
    $("#good-button").html( buttonText ); 
})
  
$("#good-button").click(function() {
    askNumber(5);
    if (userNumber = 5) {$("#output").html("You got it!")};
    
});

$("#good-button").click(function() {
    askNumber(5);
    if (userNumber != 5) {$("#output").html("Noooooope")};
    
});