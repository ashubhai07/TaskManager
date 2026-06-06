const mode = document.querySelector(".mode")
const toggleBtn = mode.querySelector("button")
const body = document.querySelector("body")
const tasks = document.querySelector(".tasks");
const newTask=document.querySelector(".newTask");
const addTask = document.querySelector(".addTask");
const taskPara = document.querySelector("#taskPara");
const inputBg = document.querySelector(".inputBg")
const dueDate = document.querySelector(".dueDate");
const priority = document.querySelector("#priority");
const searchInput = document.querySelector("#searchInput");
const percent = document.querySelector(".percentage");
renderMode();
toggleBtn.addEventListener("click", (e) => {
    modeValue = JSON.parse(localStorage.getItem("modeInfo")).mValue;

    if (modeValue == false) {
        modeValue = true;
        localStorage.setItem("modeInfo", JSON.stringify({ mValue: modeValue }));
        renderMode();
    }

    else {
        modeValue = false;
        localStorage.setItem("modeInfo", JSON.stringify({ mValue: modeValue }));
        renderMode();
    }

})

function renderMode() {
    if (localStorage.getItem("modeInfo") == null) {
        localStorage.setItem("modeInfo", JSON.stringify({ mValue: false }));
    }

    if (JSON.parse(localStorage.getItem("modeInfo")).mValue) {
        mode.classList.add("darkMode");
        body.classList.add("dark");
    }
    else {
        mode.classList.remove("darkMode");
        body.classList.remove("dark");
    }

}

let mainTaskList = JSON.parse(localStorage.getItem("taskIds")) || [];

/* let completedTaskList=mainTaskList.filter((id)=>{
    let data=localStorage.getItem(id);
    if(data.completed){
        return id;
    }
});

let pendingTaskList=mainTaskList.filter((id)=>{
    let data=localStorage.getItem(id);
    if(!data.completed){
        return id;
    }
});
 */

function setProgressBar() {
    let completedNo = 0;
    let totalNo = 0;
    mainTaskList.forEach(taskId => {
        totalNo += 1;
        let isCompleted = (JSON.parse(localStorage.getItem(taskId))).completed;
        if (isCompleted) {
            completedNo += 1;
        }
    });
    let progressBarWidth;
    if (totalNo == 0) {
        progressBarWidth = 0;
    }
    else {
        progressBarWidth = Number(((completedNo * 100) / totalNo).toFixed(2));
    }
    const progressBar = document.querySelector(".progressBar");
    progressBar.style.width = `${progressBarWidth}%`
    percent.innerHTML = `<span>${progressBarWidth}%</span>`;
    // progress.style.width=`${progressBarWidth}+"%"`;
}
setProgressBar();
let editingId;
showTasks(mainTaskList);

inputBg.addEventListener("click", () => {
    dueDate.showPicker();
})

taskPara.addEventListener("keydown", (key) => {
    if (key.key == "Enter") {
        if (taskPara.value.trim() == "") {
            alert("Enter task first");
            return;
        }

        let data = getData(taskPara.value, dueDate.value, priority.value);

        if (editingId) {
            let oldData = JSON.parse(localStorage.getItem(editingId));
            data.id = editingId;
            data.completed = oldData.completed;
            localStorage.setItem(editingId, JSON.stringify(data));
            editingId = null;
        }

        else {
            saveTask(data);
        }

        showTasks(mainTaskList);
        taskPara.value = "";
        dueDate.value = "";
        priority.value = "0";
    }

})


function getData(taskPara, dueDate, priority) {
    let dateTime = dueDate ? dueDate.split("T") : ["", ""];
    let data = {
        id: Date.now(),
        name: taskPara,
        date: dateTime[0],
        time: dateTime[1],
        priority: priority,
        completed: false,
    }
    return data;
}

function saveTask(data) {
    localStorage.setItem(data.id, JSON.stringify(data));
    mainTaskList.push(parseInt(data.id));
    localStorage.setItem("taskIds", JSON.stringify(mainTaskList));
    showTasks(mainTaskList);
}


function showTasks(taskList) {
    let completedTask = document.querySelector(".completedTask")
    if (mainTaskList != null) {
        tasks.innerHTML = "";
        completedTask.innerHTML = "";
        completedTask.innerHTML = "";
        taskList.forEach((taskId) => {
            let obj = JSON.parse(localStorage.getItem(taskId));
            let div = document.createElement("div");
            div.classList.add("task");
            if (checkMissed(obj)) {
                div.classList.add("missed");
            }
            div.dataset.id = taskId;
            div.innerHTML = `
            <div class="leftView">
            <input type="checkbox" class="status" ${obj.completed ? "checked" : ""}</div>
            <h4>${obj.name}</h4>
            </div>
          ${obj.date && obj.time
                    ? `<div class=" dateTime"><p>📅 ${obj.date}</p>
                    <p>⏱️ ${obj.time}</p>
                    </div>`
                    : ""
                }
                <div class="editDel">
                    <button id="${taskId}" class="edit"><svg fill="var(--color)" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 494.936 494.936" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="M389.844,182.85c-6.743,0-12.21,5.467-12.21,12.21v222.968c0,23.562-19.174,42.735-42.736,42.735H67.157 c-23.562,0-42.736-19.174-42.736-42.735V150.285c0-23.562,19.174-42.735,42.736-42.735h267.741c6.743,0,12.21-5.467,12.21-12.21 s-5.467-12.21-12.21-12.21H67.157C30.126,83.13,0,113.255,0,150.285v267.743c0,37.029,30.126,67.155,67.157,67.155h267.741 c37.03,0,67.156-30.126,67.156-67.155V195.061C402.054,188.318,396.587,182.85,389.844,182.85z"></path> <path d="M483.876,20.791c-14.72-14.72-38.669-14.714-53.377,0L221.352,229.944c-0.28,0.28-3.434,3.559-4.251,5.396l-28.963,65.069 c-2.057,4.619-1.056,10.027,2.521,13.6c2.337,2.336,5.461,3.576,8.639,3.576c1.675,0,3.362-0.346,4.96-1.057l65.07-28.963 c1.83-0.815,5.114-3.97,5.396-4.25L483.876,74.169c7.131-7.131,11.06-16.61,11.06-26.692 C494.936,37.396,491.007,27.915,483.876,20.791z M466.61,56.897L257.457,266.05c-0.035,0.036-0.055,0.078-0.089,0.107 l-33.989,15.131L238.51,247.3c0.03-0.036,0.071-0.055,0.107-0.09L447.765,38.058c5.038-5.039,13.819-5.033,18.846,0.005 c2.518,2.51,3.905,5.855,3.905,9.414C470.516,51.036,469.127,54.38,466.61,56.897z"></path> </g> </g> </g></svg></button>

                    <button id="${taskId}" class="del"><svg fill="var(--color)" version="1.1" id="Capa_1"xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 482.428 482.429" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="M381.163,57.799h-75.094C302.323,25.316,274.686,0,241.214,0c-33.471,0-61.104,25.315-64.85,57.799h-75.098 c-30.39,0-55.111,24.728-55.111,55.117v2.828c0,23.223,14.46,43.1,34.83,51.199v260.369c0,30.39,24.724,55.117,55.112,55.117 h210.236c30.389,0,55.111-24.729,55.111-55.117V166.944c20.369-8.1,34.83-27.977,34.83-51.199v-2.828 C436.274,82.527,411.551,57.799,381.163,57.799z M241.214,26.139c19.037,0,34.927,13.645,38.443,31.66h-76.879 C206.293,39.783,222.184,26.139,241.214,26.139z M375.305,427.312c0,15.978-13,28.979-28.973,28.979H136.096 c-15.973,0-28.973-13.002-28.973-28.979V170.861h268.182V427.312z M410.135,115.744c0,15.978-13,28.979-28.973,28.979H101.266 c-15.973,0-28.973-13.001-28.973-28.979v-2.828c0-15.978,13-28.979,28.973-28.979h279.897c15.973,0,28.973,13.001,28.973,28.979 V115.744z"></path> <path d="M171.144,422.863c7.218,0,13.069-5.853,13.069-13.068V262.641c0-7.216-5.852-13.07-13.069-13.07 c-7.217,0-13.069,5.854-13.069,13.07v147.154C158.074,417.012,163.926,422.863,171.144,422.863z"></path> <path d="M241.214,422.863c7.218,0,13.07-5.853,13.07-13.068V262.641c0-7.216-5.854-13.07-13.07-13.07 c-7.217,0-13.069,5.854-13.069,13.07v147.154C228.145,417.012,233.996,422.863,241.214,422.863z"></path> <path d="M311.284,422.863c7.217,0,13.068-5.853,13.068-13.068V262.641c0-7.216-5.852-13.07-13.068-13.07 c-7.219,0-13.07,5.854-13.07,13.07v147.154C298.213,417.012,304.067,422.863,311.284,422.863z"></path> </g> </g> </g></svg></button>
                </div>`;

            if (obj.completed) {
                div.classList.add("completed");
                document.querySelector(".completedTask").append(div);
            }
            else {
                tasks.append(div);
            }

            const del = div.querySelector(".del");

            del.addEventListener("click", () => {
                if (confirm("Do you want to delete this task?")) {
                    div.remove();
                    localStorage.removeItem(taskId);

                    mainTaskList = mainTaskList.filter((idss) => {
                        return idss != taskId;
                    })

                    localStorage.setItem("taskIds", JSON.stringify(taskList));
                }
                setProgressBar();
            })
        });
    }
    setProgressBar();
}

body.addEventListener("click", (e) => {
    let edit = e.target.closest(".edit");
    let task = e.target.closest(".task");
    if (edit) {
        task.classList.add("editing");
        editingId = edit.id;
        let oldData = JSON.parse(localStorage.getItem(editingId));
        taskPara.value = oldData.name;

        if (oldData.date && oldData.time) {
            dueDate.value = `${oldData.date}T${oldData.time}`;
        }

        priority.value = oldData.priority;
    }
})

let allStatus = document.querySelectorAll(".status");
allStatus.forEach(x => {
    renderTaskStatus(x);
});

body.addEventListener("click", (e) => {
    let status = e.target;
    let task = e.target.closest(".task");
    if (e.target.classList.contains("status")) {
        if (status.checked) {
            let tickSound = new Audio("./assets/tick_sound.mp3")
            tickSound.play();
        }

        let taskId = task.querySelector(".edit").id;
        let data = JSON.parse(localStorage.getItem(taskId));
        data.completed = status.checked;
        localStorage.setItem(taskId, JSON.stringify(data));
        renderTaskStatus(status);
    }
    return;
})

function renderTaskStatus(status) {
    let task = status.closest(".task");
    let taskId = task.querySelector(".edit").id;
    let data = JSON.parse(localStorage.getItem(taskId));
    let completedQ = data.completed;
    if (completedQ) {
        status.checked = true;
        let completedTask = document.body.querySelector(".completedTask");
        task.classList.add("completed");
        completedTask.append(task);
    }
    else {
        status.checked = false;
        task.classList.remove("completed");
        tasks.append(task);
    }
    setProgressBar();

}

let searchList;
searchInput.addEventListener("input", () => {
    handleSearch();
    printSearchList();
})

async function handleSearch() {
    let textToSearch = searchInput.value;
    if (textToSearch.trim() == "") {
        showTasks(mainTaskList);
    }
    searchList = mainTaskList.filter((taskId) => {
        let data = JSON.parse(localStorage.getItem(taskId));
        if (((data.name.trim()).toUpperCase()).includes(textToSearch.toUpperCase())) {
            return taskId;
        }
    })
    return searchList;
}
printSearchList();
async function printSearchList() {
    searchList = await handleSearch();
    showTasks(searchList);
}



let completedTaskList = mainTaskList.filter((id) => {
    let data = JSON.parse(localStorage.getItem(id));
    if (data.completed) {
        return id;
    }
});

let pendingTaskList = mainTaskList.filter((id) => {
    let data = JSON.parse(localStorage.getItem(id));
    if (!data.completed) {
        return id;
    }
});
let missedTaskList = mainTaskList.filter((id) => {
    let data = JSON.parse(localStorage.getItem(id));
    if (checkMissed(data)) {
        return id;
    }
})

const filter = document.querySelector("#filter");
filter.addEventListener("change", () => {
    if (filter.value == "missed") {
        showTasks(missedTaskList);
    }
    else if (filter.value == "pending") {
        showTasks(pendingTaskList);
    }
    else if (filter.value == "completed") {
        showTasks(completedTaskList);
    }
    else {
        showTasks(mainTaskList);
    }
})

function checkMissed(data) {
    let currTime = new Date;
    let taskTime = new Date(`${data.date}T${data.time}`);
    if (taskTime == "T") {
        return false;
    }
    return taskTime < currTime;
}
const plusBtn=document.querySelector(".plusBtn");
console.log(plusBtn);
plusBtn.addEventListener("click",()=>{
 newTask.style.display="flex";
})