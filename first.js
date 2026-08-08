// const product = {

//     title: "Ball pen",
//     rating:4,
//     offer:15,
//     price:150
// };
// console.log(product);

// const profile = {
//     username : "shradha k",
//     isFollow : true,
//     followers:"123k",
//     following:4
// };
// console.log( typeof profile["isFollow"]);
// Arithmetic Operators


// console.log("a=",a ,"b=",b);
// console.log("a+b=",a+b);
// console.log("a-b=",a-b);
// console.log("a*b=",a*b);
// console.log("a/b=",a/b);
// console.log("a**b=",a**b);

// a += 4
// console.log(a);
// a -= 2
// console.log(a);
// a *= 2
// console.log(a);
// a /= 3
// console.log(a);

// let a = "ab";
// let b ="abs";
// console.log("a=",a ,"b=",b);

// console.log("a==b",a==b);
// let a = 2;
// let b = 3;
// let cond1= a<b;
// let cond2=a==2;

// console.log("cond1 && cond2",cond1 || cond2);

// let mode = "dark" ;
// let color;

// if (mode === "light")
// {
//     color="black";
// }
// else 
// {
//     color = "white";
// }
// console.log(color);


// let age = 18;

// age > 18 ? console.log("Adult") : console.log("not Adult");

// let marks = prompt("Enter marks :");
// if (num % 5=== 0)
// {
//     console.log("Number is Multiple of 5");
// }
// else{
//     console.log("Number is not  Multiple of 5");
    
// }
// if (80 <= marks && marks <= 100 ){
//     console.log("A");
// }
// else if (70 <= marks && marks <= 89 ){
//     console.log("B");
// }
// else if (60 <= marks && marks <= 69 ){
//     console.log("C");
// }
// else if (50 <= marks && marks <= 59 ){
//     console.log("D");
// }
// else{
//     console.log("F");
// }

// for(let i = 1; i<=5;i++)
// {
//     console.log(" Apana college");
// }

// sum = 0;
// for (let i=1; i<5; i++)
// {
//     sum = sum + i;
// }
// console.log(sum)

// let str = "Java script";

// for(let i of str )
// {
//     console.log(i)
// }

// for ( let num=1; num<=100;num++)
// {
//    if ( num % 2 === 0)
// {
//     console.log(num)
// }
// }

// i=1;
// while(i % 2 === 0){
//     console.log(i);
//     i++;
// }

// let goal =90;
// let num = prompt("Guess the number ");

// while(goal != num )
// {
//     num = prompt("Guess the number again ");
// }
// console.log("your guess is correct");

// let goal =90;
// do
// {
// let number = prompt("Guess the number ");
// if ( goal > number)
// {
//     console.log("your guess is less");
// }
// else if (goal < number )
// {
//     console.log("your guess is more");
// }
// else 
// {
//     console.log("your guess is correct ");
// }
// }
// while( goal != number);
// if (num = goal)
// {
//     console.log("guess is correct");
// }
// else
// {
//    let num = prompt("Guess the number ") ;
// }
// 

// let str = "sachin";
 // let str2 ="powar"

// let obj ={
//     item: "pen" ,
//     price: 10

// };
// let output = `the price of ${obj.item} is ${obj.price}`;
// console.log(output);
// console.log("the price of ",obj.item ,"is", obj.price );

// let str = "Guess is correct";
// let newstring = str.toUpperCase(); 
// console.log(newstring);
// console.log(str);

// let str = "Guess is correct";
// let str2 = " congratulation"
// let str3 = " wow"
// console.log(str + str2 + str3);
// console.log(str.charAt(0));


// let str = prompt("enter name ");
// let str4 = "@" + str + str.length ;
// console.log(str4);

// let str = ["spider man" , "iron man" , "thor" ];
// // console.log(str);
// // str[0]= "";
// // console.log(str);
// for ( i=0 ; i< str.length ; i++)
// {
//     console.log(str[i]); 
// }

// let str = [98,98,67,77,99];
// sum = 0 ;
// for ( i=0 ; i< str.length ; i++)
// {
//     sum =  sum + str[i];
// }
// avg = sum / str.length;
// console.log(avg); 

// let str = [100,200,300];
// for ( i = 0; i<str.length ; i++)
// {
//     str[i]=str[i]-(str[i]/10);
//     console.log(str[i]);
// }

// let foods = ["apple","banana","grapes","mango","coconut"];
// val = foods.slice(1,3);
// console.log("deleted",val);
// console.log("deleted",foods);
// foods.splice(2,1);
// console.log(foods);
// let companies = ["bloomberg","microSoft","uber","google","IBM","netFlix"];
// console.log(companies);
// companies.shift();
// console.log(companies);
// companies.splice(1,1,"ola");
// console.log(companies);
// companies.push("Amazon");
// console.log(companies);

// function myfunc(mss){
//     alert(mss);
// }
// myfunc("hello");

// function sum(x,y)
// {
//     s = x+y;
//     return s ;
// }
//  sum(332,343);
// console.log(s);

// const multi = (a,b) => {
//     return(a*b);
// };
// console.log(multi(3,2));

// function vowels (str){
    // let count = 0;
    // for(const char of str)
    // {
    //     if (char === "a" ||char === "e" || char === "i" || char === "o" || char === "u" )
    //     {
    //         count++
    //     }

    // }
    // console.log(count);
// }


// const vowels2 = (str) => {
//      let count = 0;
//     for(const char of str)
//     {
//         if (char === "a" ||char === "e" || char === "i" || char === "o" || char === "u" )
//         {
//             count++ ;
//         }

//     }
//     console.log(count);

// }

// let  array = [2,4,6,8,10];

// array.forEach(function printh(val) 
// {
//     console.log(val);
// })

// let array2 =[1,2,3,4,,6,];
// let sum = 0 ;
// array2.forEach(function myfunc2(val){
//     sum = sum + val;
// })
// console.log(sum);

// let array2 =[1,2,3,4,,6,];
// array2.forEach((val) => {
//     console.log(val**2);
// })
// const sum = (x,y) =>{
//     console.log(x+y);
// }

// let square = [1,2,3,4,5];
// let newarry = square.map(array = (val) =>{
//     return val**2;
// }
// )
// console.log(newarry);
// let square = [1,2,3,4,5,5,565];

//  let sq = (val) => {
//     console.log(val**2);
// }
// square.map(sq);
// let array = [1,2,3,4,88,2,100,5];
// let evenar = array.filter((val) =>{
//     return val % 2 === 0;
// })
// console.log(evenar);
// let newarray = array.reduce((pre,current) =>
// {      
//     if (pre > current )
//     {
//         return pre ;
//     }   
//     else 
//     {
//         return current ;
//     }
// })
// console.log(newarray);

// let n = prompt("Enter number :");

// let arry = [];
// for (i=1 ; i<=n ; i++)
// {
//     arry[i-1]=i;
// }
// console.log(arry);

// let newarray = arry.reduce((pre,cur) =>
// {
//     return pre * cur ;
// })
// console.log(newarray);
// let hero = document.getElementById("heading3");
// console.dir(hero);
// let hero1 = document.getElementsByClassName("heading");
// console.dir(hero1);
// console.log(hero1);
    // let hero = document.getElementsByTagName("h1");
    // console.dir(hero);
    // console.log(hero);
// console.dir(document.body.firstChild);

// let div = document.querySelector("h2");
// console.dir(div.innerText);

// div.innerText = div.innerText + "student by apana college ";

// let divs = document.querySelectorAll(".box");
// console.log(divs);

// let div = document.querySelector(".box");
// console.dir(div);

// let value = div.getAttribute("class");
// console.log(value);

// div.style.backgroundColor = "green"

// let div = document.querySelector(".box");
// console.log(div);

// let para = document.querySelector("#para");
// console.log(para);
// div.after(para);

// let newhead = document.createElement("h1");
// newhead.innerHTML = "hi I am new " ;

// document.querySelector("body").prepend(newhead);

// let button1 = document.createElement("button");
// button1.innerText = "click me";

// button1.style.backgroundColor ="red";
// button1.style.color = "white";

// document.querySelector("body").prepend(button1);   
// let para = document.querySelector(".para");
// console.log(para);

// para.setAttribute("class","para2 para");
// let btw1 = document.querySelector("#bt1");

// btw1.onclick = (evet) => {
//     console.log(evet);
//     console.log("btw1 clicked");
//     let a = 23;
//     a++;
//     console.log(a);
// }

// let box = document.querySelector("#box");
// let box = document.querySelector("#b1");
// box.ontoggl = () => {
//     console.log("you are inside the div");

// };
// let btw1 = document.querySelector("#bt1");

// btw1.addEventListener("click" , () => {
//     console.log("btw1 clicked");
// })
let bt1 = document.querySelector("#b1");
let mode = "light" ;

bt1.addEventListener("click",() => {
    if (mode === "light"){
        mode = "dark";
        document.querySelector("body").style.backgroundColor = "black";
        console.log("dark");
    }
    else{
       mode = "light";
       document.querySelector("body").style.backgroundColor ="white";
       console.log("light");
    }
});