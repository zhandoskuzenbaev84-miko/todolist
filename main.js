// const todoForm = document.getElementById("form");
// const todoInput = document.getElementById("input");
// const todoResult = document.getElementById("result");
// console.log(todoForm, todoInput, todoResult);

// function addTodo(todo){
//     todoForm.addEventListener("submit", (e) => {
//         e.preventDefault();
//         const inputValue = todoInput.value.trim();
//        if(!inputValue == ""){
        
//         const newLi = document.createElement("li");

//         newLi.className = "w-[700px] bg-yellow-500 rounded-2xl p-2 flex justify-between items-center ";
//         newLi.innerHTML =
//           `
//           <div>
          
//           <h2 class="soz text-1xl font-bold">${inputValue}</h2>

//           <input class="check" type="checkbox" />
//           </div>
//           <div>
//           <button class="Edit btn btn-success">Edit</button>
//           <button class="Delete btn btn-error">Delete</button>
//           </div>

//           `

//           const checkInput = newItem.querySelector(".check");
// const checkText = newItem.querySelector(".soz");
// const todoDelete = newItem.querySelector(".delete");
// const todoEdit = newItem.querySelector(".edit");

// checkInput.addEventListener("change", () => {
//   if (checkInput.checked) {
//     checkText.style.textDecoration = "line-through";
//   } else {
//     checkText.style.textDecoration = "none";
//   }
// });

// todoDelete.addEventListener("click", () => {
//   newItem.remove();
// });

// todoEdit.addEventListener("click", () => {
//   const newEdit = prompt("Enter your text");
//   checkText.innerHTML = newEdit;
// });


    

//         todoResult.appendChild(newLi);
//         todoInput.value = "";
//        }else{
//         alert("Iltimos bo'sh joy qoldirmang")
//        }
//     })
// }
// addTodo();



// function toggleTheme() {
//   document.documentElement.style.backgroundColor = "black";
    

// }

// function toggleDarkMode() {
//   document.documentElement.style.backgroundColor = "white";
// }




// const todoForm = document.getElementById("form");
// const todoInput = document.getElementById("input");
// const todoResult = document.getElementById("result");


// todoForm.addEventListener("submit", (e) => {
//   e.preventDefault();

//   const inputValue = todoInput.value.trim();
//   if (inputValue !== "") {
//     const newLi = document.createElement("li");

//     newLi.className =
//       "w-[700px] bg-yellow-500 rounded-2xl p-3 flex justify-between items-center";

//     newLi.innerHTML = `
//       <h2 class="font-bold">${inputValue}</h2>

//       <div class="flex items-center gap-3">
//         <input type="checkbox" class="checkbox checkbox-sm" />

//         <button class="btn btn-success btn-sm" onclick="editTodo(this)">
//           Edit
//         </button>

//         <button class="btn btn-error btn-sm" onclick="deleteTodo(this)">
//           Delete
//         </button>
//       </div>
//     `;

//     todoResult.appendChild(newLi);
//     todoInput.value = "";
//   } else {
//     alert("Iltimos bo‘sh joy qoldirmang");
//   }
// });


// function deleteTodo(btn) {
//   btn.closest("li").remove();
// }


// function editTodo(btn) {
//   const text = btn.closest("li").querySelector("h2");
//   const newText = prompt("Edit todo:", text.textContent);
//   if (newText !== null && newText.trim() !== "") {
//     text.textContent = newText;
//   }
// }

// function toggleTheme() {
//   document.documentElement.style.backgroundColor = "black";
    

// }

// function toggleDarkMode() {
//   document.documentElement.style.backgroundColor = "white";
// }










// const todoForm = document.getElementById("form");
// const todoInput = document.getElementById("input");
// const todoResult = document.getElementById("result");

// todoForm.addEventListener("submit", (e) => {
//   e.preventDefault();

//   const inputValue = todoInput.value.trim();
//   if (!inputValue) {
//     alert("Iltimos bo‘sh joy qoldirmang");
//     return;
//   }

//   const newLi = document.createElement("li");
//   newLi.className =
//     "w-[700px] bg-yellow-500 rounded-2xl p-2 flex justify-between items-center";

//   newLi.innerHTML = `
//     <div>
//       <h2 class="soz text-xl font-bold">${inputValue}</h2>
//       <input class="check" type="checkbox" />
//     </div>
//     <div>
//       <button class="edit btn btn-success">Edit</button>
//       <button class="delete btn btn-error">Delete</button>
//     </div>
//   `;

//   const checkInput = newLi.querySelector(".check");
//   const checkText = newLi.querySelector(".soz");
//   const todoDelete = newLi.querySelector(".delete");
//   const todoEdit = newLi.querySelector(".edit");

//   checkInput.addEventListener("change", () => {
//     checkText.style.textDecoration = checkInput.checked
//       ? "line-through"
//       : "none";
//   });

//   todoDelete.addEventListener("click", () => {
//     newLi.remove();
//   });

//   todoEdit.addEventListener("click", () => {
//     const newEdit = prompt("Enter your text", checkText.textContent);
//     if (newEdit) checkText.textContent = newEdit;
//   });

//   todoResult.appendChild(newLi);
//   todoInput.value = "";
// });































const todoForm = document.getElementById("form");
const todoInput = document.getElementById("input");
const todoResult = document.getElementById("result");

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputValue = todoInput.value.trim();
  if (!inputValue) {
    alert("Iltimos bo‘sh joy qoldirmang");
    return;
  }

  const newLi = document.createElement("li");
  newLi.className =
    "w-[700px] bg-yellow-500 rounded-2xl p-2 flex justify-between items-center";

  newLi.innerHTML = `
    <div>
      <h2 class="soz text-xl font-bold">${inputValue}</h2>
      <input class="check" type="checkbox" />
    </div>
    <div>
      <button class="edit btn btn-success">Edit</button>
      <button class="delete btn btn-error">Delete</button>
    </div>
  `;

  const checkInput = newLi.querySelector(".check");
  const checkText = newLi.querySelector(".soz");
  const todoDelete = newLi.querySelector(".delete");
  const todoEdit = newLi.querySelector(".edit");

  checkInput.addEventListener("change", () => {
    checkText.style.textDecoration = checkInput.checked
      ? "line-through"
      : "none";
  });

  todoDelete.addEventListener("click", () => {
    newLi.remove();
  });

  todoEdit.addEventListener("click", () => {
    const newEdit = prompt("Enter your text", checkText.textContent);
    if (newEdit) checkText.textContent = newEdit;
  });

  todoResult.appendChild(newLi);
  todoInput.value = "";
});

function toggleTheme() {
  document.documentElement.style.backgroundColor = "black";
    

}

function toggleDarkMode() {
  document.documentElement.style.backgroundColor = "white";
}
