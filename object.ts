let student1: {
    name : string;
    age : number;
    course: string;
    isEnrolled : boolean
} = {
    name : "Andrew",
    age : 23,
    course :"Comp Science",
    isEnrolled :true
}



let student2 = {
    name : "Jane",
    age : 20,
    course :"Comp Science",
    isEnrolled :true
}




type Student = {
    name : string;
    age : number;
    course : string
}


let student3 : Student = {
    name : "John",
    age : 22,
    course : "Nursing"
}


let student4 : Student = {
    name : "Jill",
    age : 22,
    course : "Nursing"
}


type Username = string 


let name : Username = "Anne"
let name2 : string

type Scores = number[]

let scores : Scores = [70,60,80,90]



interface Person {
    name : string;
    age : number;
    job_title :string
}

interface Teacher extends Person {
    teacher_id : number;
    subjects : string[]
}

let person1 : Person = {
    name : "Alex",
    age : 27,
    job_title : "SRE Engineer"
}

let teacher : Teacher  ={
    name : "Mary",
    age : 40,
    job_title : 'Teacher',
    teacher_id : 12,
    subjects : ['English','French']
}

console.log(teacher)



console.log(student1)
console.log(student2)


function displayStudent(student: {name: string; age:number; course:string}):void{
     console.log(student.name)
     console.log(student.age)
     console.log(student.course)
}


displayStudent({
    name: "Anne",
    age : 23,
    course: "Software Engineering"
})


function createStudent():{name : string; age : number;} {
    return {
        name : "Jack",
        age : 21
    }
}


type Vehicle = {
    readonly no_of_doors : number;
    engine_size ? : string
}

type Toyota = {
    yom : number
}


type Premio = Toyota & Vehicle

let car1 : Premio ={
    no_of_doors : 4,
    engine_size : " 2000CC",
    yom : 2018
}