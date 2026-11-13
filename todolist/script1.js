// [
//     {
//         id: 1,
//         text: 
//     }
// ]

let tasks = [];
let input_task = document.getElementById('input');
let button_add_task = document.getElementById('add-task-button');
let commonDiv = document.getElementById('only-tasks');

function createTask(str){
    let taskDiv = document.createElement('div');
    commonDiv.append(taskDiv);

    let contentMode = document.createElement('div');
    taskDiv.append(contentMode);

    let taskText = document.createElement('p');
    taskText.innerText = str
    contentMode.append(taskText);
}

function addTaskText(){
    addTaskToArray
    createTask(input_task.value)
}

function addTaskToArray(){
    tasks.push({id: Math.random(), text: input_task.value})
}

function createDeleteButton(taskDiv){
    let deleteButton = document.createElement('button')
    deleteButton.innerText = 'Delete'
    taskDiv.append(deleteButton)

    deleteButton.addEventListener('click', function(){
        delete
    })
}

function deleteTask(){

}
