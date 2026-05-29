const btn = document.getElementById("addBtn")
const inputBox = document.getElementById("taskInput")
const taskList = document.getElementById("taskList")

count = 1;
btn.addEventListener("click", () => {
    let inputValue = inputBox.value
    if (inputValue === "") {
        alert("add something")
        return
    }

    let li = document.createElement("li")
    li.innerText = count + "." + inputValue
    taskList.appendChild(li)
    count++
    li.addEventListener("click", () => {
        li.classList.toggle("completed")
    })

    const delBtn = document.createElement("button")
    delBtn.innerText = "Delete"
    delBtn.classList.add("delete-btn")
    li.appendChild(delBtn)
    delBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        li.remove()
    })
    inputBox.value = ""
})