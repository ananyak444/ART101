let following = false;

$("#creature").click(function () {
    $(this).toggleClass("transformed");
    $("#status").text("Creature has evolved!");
});

$("#creature").hover(
    function (){
        $("#thought").stop(true, true).slideDown(300); //show this element with a sliding animation over 300 milliseconds
        $("#status").text("The creature is thinking ...")
    },
    function () {
        $("#thought").stop(true, true).slideUp(300); //hides the thought bubble with animation
        $("#status").text("The thought disappeared.");
    }

);

//When a key is pressed anywhere on the page, run this function.
//if the key is " " OR the code is "Space"
$(document).keydown(function (event) {
    if (event.key === " " || event.code === "Space") {
        event.preventDefault();
        following = !following; // If following is false, it becomes true. If following is true, it becomes false.
        $("#creature").toggleClass("following"); //Now pressing Space also turns the following class on and off.
    
        if (following === true) {
            $("#status").text("The creature is following your cursor.");
        } else {
            $("#status").text("The creature stopped following you.");
        }
    } 
});

//When the mouse moves anywhere on the page, run this function.
//Space tells the page: “following is now on/off.”Mousemove asks: “is following on right now?” If yes, the creature moves. If no, nothing happens.
$(document).mousemove(function (event) {
    if (following === true){
        $("#creature").css({
            left: event.pageX - $("#scene").offset().left + 30,
            top: event.pageY - $("#scene").offset().top + 30
        }); // changes the creatures horizontal and vertical position
    }
});