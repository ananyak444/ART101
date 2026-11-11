let count = 0
function askNumber(whatNumber) {
    let userNumber=prompt ("Guess 1 -10?");

    if (userNumber == whatNumber) {
        $("#output").html("You got it!");
    }
    else {
        $("#output").html("Noooooope");
    }
}

$("#good-button").click(function (askNumber) {
    askNumber(5);
    if (userNumber = 5) {$("#output").html("You got it!")};
    count = count +1; 
    console.log(count);
});

