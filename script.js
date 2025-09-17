let list = document.querySelector("ul");
let ipt = document.querySelector('input');
let btn = document.querySelector("button");

btn.addEventListener('click', function () {
  if (ipt.value.trim() === "") return; // prevent empty tasks

  let task = document.createElement("li");
  task.innerText = ipt.value;
  list.appendChild(task);
  ipt.value = "";

  let deletebtn = document.createElement('button');
  deletebtn.innerText = "delete";
  deletebtn.classList.add('delete');
  task.appendChild(deletebtn);
});

list.addEventListener('click', function (event) {
  if (event.target.nodeName === "BUTTON") {
    let listitem = event.target.parentElement;
    listitem.remove();
  }
});
