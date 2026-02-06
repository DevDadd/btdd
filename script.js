import { student } from "./model.js"
let listStudent = [];

function addStudentToList(s) {
    listStudent.push(s);
}

function removeStudentFromList(s) {
    listStudent.pop(s);
}
function onUpdateStudent(masv, name, lop, dob, gpa) {
    let res = listStudent.filter(sv => sv.masv == masv)[0];
    res.name = name;
    res.lop = lop;
    res.dob = dob;
    res.gpa = gpa;
}

function renderTable() {
    const table = document.getElementById('studentTable');
    table.innerHTML = '';

    listStudent.forEach((sv) => {
        table.insertAdjacentHTML(
            'beforeend',
            `
      <tr>
        <td>${sv.masv}</td>
        <td>${sv.name}</td>
        <td>${sv.lop}</td>
        <td>${sv.dob}</td>
        <td>${sv.gpa}</td>
      </tr>
      `
        );
    });
}


let buttonAccept = document.getElementById('accept');
let buttonDecline = document.getElementById('decline');
let buttonUpdate = document.getElementById('update');

let namesv = document.getElementById('name');
let lop = document.getElementById('lop');
let masv = document.getElementById('masv');
let dob = document.getElementById('dob');
let gpa = document.getElementById('gpa');

buttonAccept.onclick = function () {
    const sv = new student(
        masv.value, dob.value, namesv.value, lop.value, gpa.value,
    )
    addStudentToList(sv);
    renderTable();
};
buttonDecline.onclick = function () {
    const sv = new student(
        masv.value, dob.value, namesv.value, lop.value, gpa.value,
    )
    removeStudentFromList(sv);
    renderTable();
}
buttonUpdate.onclick = function () {
    const sv = new student(
        masv.value, dob.value, namesv.value, lop.value, gpa.value,
    )
    onUpdateStudent(sv.masv, sv.name, sv.lop, sv.dob, sv.gpa)
    renderTable();
}