let count = 0;
let buttonText="";

 function askNumber(whatNumber) {
    let userNumber = prompt ("Guess 1 -10?");

    if (userNumber == whatNumber) {
        $("#output").html("You got it!");
    }
    else {
        $("#output").html("Noooooope");
    }
}


count = count +1; 
    console.log(count);

$("#good-button").click(function (){ 
    count = count +1; 
    console.log(count);
    buttonText="You guessed" + count + " times"
    $("#needy-button").html( buttonText ); 
})
  
$("#good-button").click(function (askNumber) {
    askNumber(5);
    if (userNumber = 5) {$("#output").html("You got it!")};
    
});

