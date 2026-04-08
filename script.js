let todoArray = [];
console.log(todoArray);
const para = document.getElementById("para-todo");
para.innerText = "your list is empty";
let editIndex = null;
function addInput() {
  const todo = document.getElementById("todo").value.toUpperCase();
  if(todo){
  if (editIndex !== null) {
    todoArray[editIndex] = todo;
    editIndex = null;
  } else {
    todoArray.push(todo);
  }
  
  //console.log(todo);
  console.log(todoArray);
  document.getElementById("todo").value = "";
  todoList();
  para.innerText = "";
}
}

function todoList() {
  const unOrderedList = document.getElementsByTagName("ul")[0];
  unOrderedList.innerHTML = "";

  todoArray.forEach((item, index) => {
    const todoLists = document.createElement("li");
    todoLists.innerHTML = `<div class="todo-items"><p>${item}</p>
       <div class="todo-actions">
       <button onclick="edit(${index})">EDIT</button>
       <button onclick="deleted(${index})">DELETE</button>
       </div></div>`;
    unOrderedList.appendChild(todoLists);
  });
}

// you have to call remind function whenever there is chamge in the length of todoArray then only it will work,that's why i was called inside deleted function.
function remind() {
  if (todoArray.length == 0) {
    para.innerHTML = "your list is empty";
  }
}
function edit(index) {
  document.getElementById("todo").value = todoArray[index];
  editIndex = index;
}

function deleted(index) {
  todoArray = todoArray.filter((_, idx) => idx !== index);

  todoList();
  remind();
}
