const API =
"http://localhost:5000/api";

const token =
localStorage.getItem(
"token"
);

async function addTask(){

    const title =
    document.getElementById(
    "title").value;

    const description =
    document.getElementById(
    "description").value;

    await fetch(
    `${API}/tasks`,
    {
        method:"POST",
        headers:{
            "Content-Type":
            "application/json",
            "Authorization":
            token
        },
        body:JSON.stringify({
            title,
            description,
            status:"Pending"
        })
    });

    document.getElementById("title").value="";
    document.getElementById("description").value="";

    loadTasks();
}

async function loadTasks(){

    const response =
    await fetch(
    `${API}/tasks`,
    {
        headers:{
            "Authorization":
            token
        }
    });

    const tasks =
    await response.json();

    const taskDiv =
    document.getElementById(
    "tasks"
    );

    taskDiv.innerHTML="";

    tasks.forEach(task=>{

        taskDiv.innerHTML += `
        <div class="task">
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <p><strong>Status:</strong></p>
            <select onchange="updateStatus('${task._id}',this.value)">
                <option value="Pending"
                ${task.status==="Pending"?"selected":""}>
                Pending
                </option>
                <option value="In Progress"
                ${task.status==="In Progress"?"selected":""}>
                In Progress
                </option>
                <option value="Completed"
                ${task.status==="Completed"?"selected":""}>
                Completed
                </option>
            </select>
            <br><br>
            <button onclick="editTask('${task._id}')">
            Edit
            </button>
           

            <button
            onclick="deleteTask(
            '${task._id}')">
            Delete
            </button>
        </div>
        `;
    });
}

async function updateStatus(id,status){
    await fetch(`${API}/tasks/${id}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json",
            "Authorization":token
        },
        body:json.stringify({
            status
        })
    });
    loadTasks();
}

async function editTask(id){
    const title=
        prompt("Enter new title");
        if(!title)return;
        const description=
            prompt("Enter new description");
        await fetch(`${API}/tasks/${id}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json",
                "Authorization":token
            },
            body:JSON.stringify({
                title,
                description
            })
        });
        loadTasks();
}
async function deleteTask(id){

    await fetch(
    `${API}/tasks/${id}`,
    {
        method:"DELETE",
        headers:{
            "Authorization":
            token
        }
    });

    loadTasks();
}

function logout(){

    localStorage.removeItem(
    "token"
    );

    location.href=
    "login.html";
}

loadTasks();