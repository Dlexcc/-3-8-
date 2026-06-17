const student = {
    name: "Азамат",
    age: 20,
    group: "ПИ-1-23",
    favoriteSubject: "Программирование"
};

const jsonData = JSON.stringify(student);

console.log("JSON:");
console.log(jsonData);

const parsedStudent = JSON.parse(jsonData);

console.log("Объект:");
console.log(parsedStudent);







const input = document.getElementById("nameInput");
const button = document.getElementById("saveBtn");
const result = document.getElementById("result");

const savedName = localStorage.getItem("name");

if (savedName) {
    result.textContent = savedName;
    input.value = savedName;
}

button.addEventListener("click", function () {
    const name = input.value;

    localStorage.setItem("name", name);
    result.textContent = name;
});