
// if else condition pratices
// var age = 20;

// if( age===20 && age>=80){
//     alert("you can driv")
// }
// else{
//     alert("you canot drive")
// } 


// var fruits = prompt("Enter your fav food")
// if(fruits === "apple"){
// document.write("yur fav food available in our shop")
// }
// else if(fruits==="banana"){
//     document.write("banan is available ")
// }
// else if(fruits==="mango"){
//     alert("mango is available")
// }
// else(
//     alert("not available")
// )


// var score = prompt("Enter a score");
// var garde;

// if(score>=90 && score <=100){
//     garde="A"
// }
// else if(score>=60 && score<=69){
//     garde="B"
// } 
// else if(score>50 && score<59){
//     garde="c"
// }
// else if(score>=0 && score <=49){
//     garde="F"
// }
// document.write(garde)


// var score = prompt("Enter a scoer");
// var grade;

// if(score>=90 && score<=100){
//     grade="A"
// }
// else if(score>=80 && score<=89){
//     grade="B"
// }
// document.write(grade)










//  function dated(now){
//         document.write(now)
// }
// dated(new Date())


// question number 2 satrtttttttttt

// function greet(fistName , lastName){
//     alert(`hello ${fistName + " " + lastName} `)
// }
// greet("umer","farooq")


// question number 2 endddddddddddd



// question numbe 3 starttttttttttttt 

// function sum(x,y){
//     s = x+y;
//     return s;
// }
// var val = sum(2,6);
// document.write(val)


// function sum(umer,masood){
//     s= umer,masood;
//     return s;
// }
// var jee = sum(2);
// document.write(jee)



// function myfunction(){
//     document.write("hello umer sir how r you" + "<br>")
//     document.write("tomorrow i m going to peshwr")
// }

// myfunction();




// local varible of function 



// function apnaMsg(msg){
//     document.write(msg)
// }
// apnaMsg("hello umer kesyyy hein");


// question numbe 3 Enddddddddddddddd




// var score = prompt("Enter a score")
// var grade;

// if(score>=90 && score<=100){
//     grade="A+"
// }

// else if(score>=80 && score<=89){
//     grade="A"
// }

// else if(score>=70 && score<=79){
// grade="B+"
// }


// else if(score>=60 && score<=69){
//     grade="B"
// }

// else if(score>=50 && score<=59){
//     grade="C"
// }
// else if(score>=49 && score<=0){
//     grade="D"
// }
// document.write(grade)


 
 





// var num1 = +prompt("Enter Number 1")
// var num2 = +prompt("Enter Number 2")

// function add(){
//     return  num1+num2
// }
// var adding =  add()
// document.write(adding)


// var num1 = +prompt("Enter a number 1")
// var num2 = +prompt("Enter a number 2")

// function add(){
//     return num1+num2
// }
// var adding = add()
// document.write(adding)




// function calc(num1, opt, num2){
//     if(opt==="+"){
//         return num1+num2
//     }
//    else if(opt==="-"){
//         return num1-num2
//     }
//     else if(opt==="*"){
//         return num1*num2
//     }
//     else if(opt==="/"){
//         return num1/num2
//     }
     
//    else{
//             return "Enter Correct operator"
        
//         }

// }


// question number 4 starttttttttttttttt


// var num1 = +prompt("Enter a number 1")
// var opt = prompt("Enter a Operator" )
// var num2 =prompt("Enter a numebr 2")

// var add = calc(num1,opt,num2)
// // document.write(`Number 1: ${num1} <br> Operator ${opt}Number 2: <br> ${num2} <br> Calculation : ${add} `)  
//    document.write(`Number 1: ${num1} <br> Operator ${opt}Numeber 2:<br> ${num2} <br> Calculation : ${add}`)


// question number 4 Enddddddddddddddddddd




// function countVowels(str){
//     let count = 0;
//     for(const char of str){

//         if
//            (
//             char==="a" ||
//             char==="e" ||
//             char==="i" ||
//             char==="o" || 
//             char==="u"
//         )
    
//    {
//     count++;
//    }
   
//    }
//    console.log(count);
   
   
//    }
   
// question number 5 starttttttttttt

// function squareValues(num){

//         var square = num * num
//     return square
// }
// var value = parseInt(prompt("enter square value"));
// var functionValue = squareValues(value);
// document.write(`Your Value: ${value} <br> Square Value : ${functionValue}`)


// question number 5 Enddddddddddddd



// question number 6 startttttttttttt


//  function factorial(num){
//      var sum = 1;
//     for(var i = num ; i>= 1 ; i-- ){
//             sum = sum * i
//         }
//         return sum
// }

// var funValue = factorial(5);
// document.write("Factorial Value: " + " " + funValue)




// question number 6 ENdddddddddddddd



// Quesion nummer 7 strtttttttttttttt

// function counting(satrtValue, endValue){

//     for(var i = satrtValue; i <= endValue; i++){
//         document.write(i + "<br>")
//     }
// }

// var startNum = parseInt(prompt("Enter a start value"))
// var endNum = parseInt(prompt("Enter a endValue value"))

// counting (startNum,endNum)



// Quesion nummer 7 Enddddddddddddddd



// question number 8 satrtttttttttt


 function hypo(val1 , val2){

        return Math.sqrt(Math.pow(val1 , 2) + Math.pow(val2 , 2));
}
var base = parseInt(prompt("Enter Base Value: " ))
var per = parseInt(prompt("Enter perpendicular Value: "))
var hyopValue = hypo(base , per)
document.write(hyopValue)


// question number 8 Enddddddddddddd