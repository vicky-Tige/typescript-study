function add(a:number ,b:number){
    return a + b
}

let sum1 =add(12,23.4)
console.log(sum1)


// param type annota
function add_values(a:number,b:number) : number{
     return a + b
}



//funcs that dont return a value : void 
function greeting(name : string) :void{
    console.log("Hello " , name)
}

greeting("Jack")


function hello(name ?: string) : void{
    console.log(`Hello ${name}`)
}

hello("Anne")
hello()

function calculateDiscount(price:number, discount:number=10){
    let discount_amount=(price*discount)/100
    let overall_price=price-discount_amount

    return overall_price
}
console.log(calculateDiscount(1000))

function createProfile(name:string, age?:number): string{
    if (age===undefined){
        return `${name}'s age is unkown `
    }
    return `${name} is ${age} years old `
     
}
console.log(createProfile("Alicia",20))


function getGrade(marks:number): string{
    if(marks>=70 && marks<=100){
        return "A"
    }
    else if(marks>=60 && marks<=69){
        return "B"
    }
    else if(marks>=50 && marks<=59){
        return "C"
    }
    else if(marks>=40 && marks<=49){
        return "D"
    }
    else
        return "E"
}
console.log(getGrade(80))

