var input = document.querySelector("#input");
var add = document.querySelector("#add");
var tasks = document.querySelector("#tasks");
var themcolor = document.querySelector("#themcolor");
var body = document.querySelector("body");
var colorname =document.querySelector(".colorname");

function changebacgroundcolor(){
    var selectecolor =themcolor.value;

    localStorage.setItem("pagecolor" , selectecolor);

    if(selectecolor === "white"){
        body.style.background ="white"
        colorname.style.color ="black";
    }
    else if(selectecolor === "black"){
        body.style.background ="black"
        colorname.style.color ="white";
    }
}
window.onload = function(){
    var savecolor = localStorage.getItem("pagecolor");
    if(savecolor){
        themcolor.value = savecolor;
        changebacgroundcolor();
    }
};



function addTask(taskContent, done = false) {

    var newTask = document.createElement("div");
    newTask.classList.add("task");
    newTask.innerHTML = `${taskContent} <span class="span">delete</span>`;
    
    if (done) {
        newTask.classList.add("done");
    }

    var deleteBtn = newTask.querySelector(".span");
    deleteBtn.addEventListener("click", function() {
        newTask.remove();
        saveTasks(); 
    });

    newTask.addEventListener("click", function() {
        newTask.classList.toggle("done");
        saveTasks(); 
    });

    tasks.appendChild(newTask);
}

function saveTasks() {
    var allTasks = [];
    var tasksList = document.querySelectorAll(".task");
    
    tasksList.forEach(function(task) {
        var taskContent = task.innerHTML.replace('<span class="span">delete</span>', '').trim();
        var isDone = task.classList.contains("done");
        allTasks.push({ content: taskContent, done: isDone });
    });

    localStorage.setItem("tasks", JSON.stringify(allTasks));
}

function loadTasks() {
    var tasksData = localStorage.getItem("tasks");
    if (tasksData) {
        var parsedTasks = JSON.parse(tasksData);
        parsedTasks.forEach(function(taskData) {
            addTask(taskData.content, taskData.done);
        });
    }
}

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        var inputValue = input.value.trim();
        if (inputValue !== "") {  
            addTask(inputValue); 
            input.value = ""; 
            saveTasks(); 
        }
    }
});

add.addEventListener("click", function() {
    var inputValue = input.value.trim();
    if (inputValue !== "") { 
        addTask(inputValue);  
        input.value = ""; 
        saveTasks(); 
    }
});

loadTasks();
