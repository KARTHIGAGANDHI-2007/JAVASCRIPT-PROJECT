 // selecting popup overlay, popup box and button
var popupOverlay = document.querySelector(".popup-overlay");
var popupBox = document.querySelector(".popup-box");
var addPopupButton = document.getElementById("add-popup-button");

addPopupButton.addEventListener("click", function () {
    popupOverlay.style.display = "block";
    popupBox.style.display = "block";
});

// select cancel button (MATCHED WITH HTML ID)
var cancelpopup = document.getElementById("cancel-POPUP");

cancelpopup.addEventListener("click", function(event){
    event.preventDefault();
    popupOverlay.style.display = "none";   // fixed name
    popupBox.style.display = "none";       // fixed name
});

// select container and inputs (MATCHED WITH YOUR HTML IDs)
var container = document.querySelector(".container");
var addbook = document.getElementById("add-book");
var booktitleinput = document.getElementById("book-title-input");
var bookauthorinput = document.getElementById("book-authore-input");  // matched spelling
var bookdescriptioninput = document.getElementById("book-descrption -input"); // matched space

addbook.addEventListener("click", function(event){
    event.preventDefault();

    var div = document.createElement("div");
    div.setAttribute("class", "book-container");

    div.innerHTML = `
        <h1>${booktitleinput.value}</h1>
        <h5>${bookauthorinput.value}</h5>
        <p>${bookdescriptioninput.value}</p>
        <button onclick="deletebook(event)">Delete</button>
    `;

    container.append(div);

    popupOverlay.style.display = "none";
    popupBox.style.display = "none";
});

function deletebook(event){
    event.target.parentElement.remove();
}