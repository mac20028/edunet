// console.log(a,b,c,d); 
        let x=10;
        let y=3;
        console.log(x+y);
        console.log(x-y);
        console.log(x*y);
        console.log(x**y);
        console.log(x/y);
        console.log(x>y);
        console.log(x<y);
        console.log(x>=y);
        console.log(x<=y);
        console.log(x==y);
        console.log(x===y);
        console.log(x!=y);
        console.log(x!==y);
        console.log(x>5 && y>10);
        console.log(x>5 || y>10);
        console.log(!(x>5));
        let age=25;
        if(age>=18){
console.log("you are eligible to vote");
        }
        let marks=75;
        if(marks>=90){
                console.log("Grade: A+");
        }
        else if(marks>=80){
                console.log("Grade: A")
        }
        else if(marks>=70){
                console.log("Grade: B")
        }
        else{
                console.log("Grade: C")
        }
        let day=3;
        switch(day){
                case 1:
                        console.log("Today is Monday");
                        break;
                case 2:
                        console.log("Today is Tuesday");
                        break;
                case 3:
                        console.log("Today is Wednesday");
                        break;
                case 4:
                        console.log("Today is Thursday");
                        break;
                case 5:
                        console.log("Today is Friday");
                        break;
                case 6:
                        console.log("Today is Saturday");
                        break;
                case 7:
                        console.log("Today is Sunday");
                        break;
                default:
                        console.log("invalid day");
                        break;
        }
let weather="sunny";
let temp=15;
if(weather === "sunny"){
        if(temp>30){
                console.log("It's a hot day!");
        }
        else if(temp>20){
                console.log("It's a warm day.");
        }
        else{
                console.log("It's a bit cool today.");
        }
}
else if(weather === "rainy"){
        console.log("don't forget your umbrella.");
}
else{
        console.log("don't know.");
}

let i=0;
do{
        i+=1;
        console.log("value of i",i);
}while(i<5);
let fruits=["apple","banana","cherry"];
console.log(fruits);
const citrus=fruits.slice(1);
let b=[1,2,3];
let c=[4,5,6];
const a=b.concat(c);
console.log(c,...b);
let person={
        firstname:"John",
        lastname:"Doe",
        age:30,
        occupation:"Software Developer",
};
console.log(person);
function greet(name){
        console.log("Hello",name);
}
greet("Mac");

const greet2 =function(name){
        console.log("Hello",name);
}
greet2("Ernest");
const greet3 = (name)=> {console.log("Hello",name);};
greet3("Antony");

function sum(a,b){
        return a+b;
}
console.log(sum(5,6));
console.log(sum("Hi ","there"));