const answerBox = document.getElementById("answerBox");

// Disable paste
answerBox.addEventListener("paste", function(e){
e.preventDefault();
alert("Paste is disabled. Please type your answer.");
});

// Disable copy
answerBox.addEventListener("copy", function(e){
e.preventDefault();
});

// Disable cut
answerBox.addEventListener("cut", function(e){
e.preventDefault();
});

// Disable Ctrl shortcuts
document.addEventListener("keydown", function(e){

if(e.ctrlKey && (e.key === "c" || e.key === "v" || e.key === "x")){
e.preventDefault();
alert("Copy & Paste not allowed");
}

});

// Disable right click
document.addEventListener("contextmenu", function(e){
e.preventDefault();
});

// Form submission
document.getElementById("assignmentForm").addEventListener("submit", function(e){

e.preventDefault();

alert("Assignment Submitted Successfully!");

});