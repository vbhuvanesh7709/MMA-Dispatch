
// FAN CORNER FORM

document.getElementById("fanForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let fighter = document.getElementById("fighter").value;

    let interests = document.querySelectorAll(
        'input[name="interest"]:checked'
    );

    let selectedInterests = [];

    interests.forEach(function(item) {
        selectedInterests.push(item.value);
    });

    if (fighter === "") {
        document.getElementById("result").innerText =
            "Please select your favourite fighter.";
        return;
    }

    document.getElementById("result").innerText =
        "Your favourite fighter is " + fighter +
        ". Your interests: " + 
        (selectedInterests.length > 0 ?
        selectedInterests.join(", ") : "None selected");

});


// JOIN FORM

document.getElementById("joinForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("joinResult").innerText =
        "Thank you, " + name + "! Welcome to MMA Dispatch.";

    document.getElementById("joinForm").reset();

});
