let plan = JSON.parse(localStorage.getItem("studyPlan")) || [];
let missed = JSON.parse(localStorage.getItem("missedTasks")) || [];

window.onload = function () {
    displayPlan();
    displayMissed();
};

// Generate Study Plan
function generatePlan() {
    const text = document.getElementById("syllabus").value.trim();
    const days = Number(document.getElementById("days").value);

    if (!text || days <= 0) {
        alert("Enter syllabus and valid days!");
        return;
    }

    let topics = text.split("\n").map(t => t.trim()).filter(t => t !== "");
    let daily = Math.ceil(topics.length / days);

    plan = [];
    missed = [];

    let index = 0;
    for (let d = 1; d <= days; d++) {
        for (let i = 0; i < daily && index < topics.length; i++) {
            plan.push({
                day: d,
                topic: topics[index],
                done: false
            });
            index++;
        }
    }

    saveData();
    displayPlan();
    displayMissed();
}

// Display Daily Plan
function displayPlan() {
    const list = document.getElementById("dailyPlan");
    list.innerHTML = "";

    plan.forEach((task, i) => {
        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        checkbox.onchange = () => {
            task.done = checkbox.checked;
            updateMissedTasks();
        };

        let text = document.createElement("span");
        text.innerText = `Day ${task.day}: ${task.topic}`;

        li.appendChild(checkbox);
        li.appendChild(text);
        list.appendChild(li);
    });
}

// Move NOT done tasks → Missed
function updateMissedTasks() {
    missed = plan.filter(t => !t.done);
    saveData();
    displayMissed();
}

// Display Missed Tasks
function displayMissed() {
    const list = document.getElementById("missedTasks");
    list.innerHTML = "";

    missed.forEach(t => {
        let li = document.createElement("li");
        li.innerText = `Day ${t.day}: ${t.topic}`;
        list.appendChild(li);
    });

    saveData();
}

// Delete Entire Plan
function deleteEntirePlan() {
    if (confirm("Delete the entire study plan?")) {
        plan = [];
        missed = [];
        saveData();
        displayPlan();
        displayMissed();
    }
}

// Save all data
function saveData() {
    localStorage.setItem("studyPlan", JSON.stringify(plan));
    localStorage.setItem("missedTasks", JSON.stringify(missed));
}