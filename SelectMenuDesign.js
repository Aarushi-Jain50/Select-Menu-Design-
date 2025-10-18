var selectField = document.getElementById("selectField");
var selectText = document.getElementById("selectText");
var list = document.getElementById("list");
var options = document.querySelectorAll(".option");
var arrowIcon = document.getElementById("arrowIcon");

// Toggle dropdown
selectField.onclick = function () {
    list.classList.toggle("hide");
    arrowIcon.classList.toggle("rotate");
};

// Loop through all options
options.forEach(option => {
    option.onclick = function () {
        selectText.textContent = this.querySelector("p").textContent;
        list.classList.add("hide"); // hide dropdown after selecting
            arrowIcon.classList.toggle("rotate");


    };
});
