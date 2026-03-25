let students = [  
{ id: 1734567890, name: "Nguyễn Văn A", age: 20, class: "CNTT-12" },  
{ id: 1734567891, name: "Trần Thị B", age: 21, class: "KTPM-11" },  
{ id: 1734567892, name: "Lê Văn C", age: 19, class: "CNTT-12" },  
{ id: 1734567893, name: "Phạm Thị D", age: 22, class: "MKT-10" },  
{ id: 1734567894, name: "Hoàng Văn E", age: 20, class: "CNTT-11" }
];
const renderTable = () => {
    students = JSON.parse(localStorage.getItem("students")) || students;
    let table = document.getElementById("student-table");
    table.innerHTML = `
    <tr>
        <th>STT</th>
        <th>Tên sinh viên</th>
        <th>Tuổi</th>
        <th>Lớp</th>
        <th>Hành động</th>
    </tr>`;
    students.forEach(student => {
        let row = document.createElement("tr");
        row.innerHTML = `
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.class}</td>
        <td><button onclick="updateStudent(${student.id})">Sửa</button></td>`;
        table.appendChild(row);
    });
};
renderTable();
let submit = document.getElementById("submit-btn");
submit.addEventListener("click", (e) => {
    e.preventDefault();
    let newName = document.getElementById("name-input").value.trim();
    let newAge = document.getElementById("age-input").value.trim();
    let newClass = document.getElementById("class-input").value.trim();
    if (!newName || !newAge || !newClass) {
        alert("Không được để trống thông tin");
        return;
    };
    let newStudent = {id: Date.now(), name: newName, age: newAge, class: newClass};
    students.push(newStudent);
    localStorage.setItem("students", JSON.stringify(students));
    document.getElementById("name-input").value = "";
    document.getElementById("age-input").value = "";
    document.getElementById("class-input").value = "";
    renderTable();
});
let update = document.getElementById("update-btn");
let cancless = document.getElementById("cancless-btn");
let idUpdate;
const updateStudent = (id) => {
    update.style.display = "inline";
    cancless.style.display = "inline";
    submit.style.display = "none";
    let student = students.find(student => student.id === id);
    document.getElementById("name-input").value = student.name;
    document.getElementById("age-input").value = student.age;
    document.getElementById("class-input").value = student.class;
    idUpdate = id;
};
update.addEventListener("click", (e) => {
    e.preventDefault();
    let newName = document.getElementById("name-input").value.trim();
    let newAge = document.getElementById("age-input").value.trim();
    let newClass = document.getElementById("class-input").value.trim();
    if (!newName || !newAge || !newClass) {
        alert("Không được để trống thông tin");
        return;
    };
    let index = students.findIndex(student => student.id === idUpdate);
    let newStudent = {id: students[index].id, name: newName, age: newAge, class: newClass};
    students[index] = newStudent;
    localStorage.setItem("students", JSON.stringify(students));
    document.getElementById("name-input").value = "";
    document.getElementById("age-input").value = "";
    document.getElementById("class-input").value = "";
    update.style.display = "none";
    cancless.style.display = "none";
    submit.style.display = "inline";
    renderTable();
});
cancless.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("name-input").value = "";
    document.getElementById("age-input").value = "";
    document.getElementById("class-input").value = "";
    update.style.display = "none";
    cancless.style.display = "none";
    submit.style.display = "inline";
})