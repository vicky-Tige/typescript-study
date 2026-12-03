"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let student1 = {
    name: "Andrew",
    age: 23,
    course: "Comp Science",
    isEnrolled: true
};
let student2 = {
    name: "Jane",
    age: 20,
    course: "Comp Science",
    isEnrolled: true
};
let student3 = {
    name: "John",
    age: 22,
    course: "Nursing"
};
let student4 = {
    name: "Jill",
    age: 22,
    course: "Nursing"
};
let name = "Anne";
let name2;
let scores = [70, 60, 80, 90];
let person1 = {
    name: "Alex",
    age: 27,
    job_title: "SRE Engineer"
};
let teacher = {
    name: "Mary",
    age: 40,
    job_title: 'Teacher',
    teacher_id: 12,
    subjects: ['English', 'French']
};
console.log(teacher);
console.log(student1);
console.log(student2);
function displayStudent(student) {
    console.log(student.name);
    console.log(student.age);
    console.log(student.course);
}
displayStudent({
    name: "Anne",
    age: 23,
    course: "Software Engineering"
});
function createStudent() {
    return {
        name: "Jack",
        age: 21
    };
}
let car1 = {
    no_of_doors: 4,
    engine_size: " 2000CC",
    yom: 2018
};
//# sourceMappingURL=object.js.map