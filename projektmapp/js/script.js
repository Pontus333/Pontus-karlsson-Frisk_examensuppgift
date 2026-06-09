let a = document.getElementById("a");

document.addEventListener("keydown", function(event) {

    if(event.key.toLowerCase() === "a") {
        a.classList.add("active");
    }

});

document.addEventListener("keyup", function(event) {

    if(event.key.toLowerCase() === "a") {
        a.classList.remove("active");
    }

});