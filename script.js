const taskBox = document.getElementById("taskBox");
const addBtn = document.getElementById("addBtn");
const taskArea = document.getElementById("taskArea");

addBtn.addEventListener("click", function(){

    const taskText = taskBox.value;

    const newItem = document.createElement("li");

    newItem.textContent = taskText;

    newItem.style.color = "blue";

    newItem.addEventListener("click", function(){
        newItem.remove();
    });

    taskArea.appendChild(newItem);

    taskBox.value = "";
});