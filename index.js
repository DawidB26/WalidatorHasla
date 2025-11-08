const userName = "Denys";
console.log(`Czesc, ${userName}`); 
alert(`Czesc, ${userName}`)

const name = "Denys";
const age = 19;
const isStudent = true;
console.log(`Name: ${name}, age: ${age}, student ? ${isStudent}`);

let a = window.prompt();
let b = window.prompt();
alert(parseInt(a) + parseInt(b));

let a = window.prompt();
let pole = parseInt(a) * parseInt(a);
let obwod = 4 * parseInt(a);
console.log(`Pole: ${pole}, Obwod: ${obwod}`);

let wiek = window.prompt();
if(wiek >= 18){
    alert("Welcome");
}else{
    alert("Error");
}

let haslo = window.prompt();
if(haslo == "12345"){
    alert("Zapraszamy!");
}else if(haslo == "admin"){
    alert("Witaj, szefie!");
}else{
    alert("Haslo nieprawidlowe");
}

let a = window.prompt();
let b = window.prompt();
let operator = window.prompt();

if(operator == "+"){
    alert(parseInt(a) + parseInt(b));
}else if(operator == "-"){
    alert(parseInt(a) - parseInt(b));
}else if(operator == "*"){
    alert(parseInt(a) * parseInt(b));
}else if(operator == "%"){
    alert(parseInt(a) % parseInt(b));
}

switch(operator){
    case("+"):
    alert(parseInt(a) + parseInt(b));
    break;
    case("-"):
    alert(parseInt(a) - parseInt(b));
    break;
    case("*"):
    alert(parseInt(a) * parseInt(b));
    break;
    case("%"):
    alert(parseInt(a) % parseInt(b));
    break;
}

for(let i = 1; i <= 10; i++){
    console.log(i);
}

let counter = "";
for(let i = 1; i < 10; i++){
    counter += "*";
    console.log(counter);
}

function sayHello(name){
console.log(`Czesc, ${name}`);
}
sayHello("Denys");
sayHello("Wiktor");
sayHello("Tomek");

function calculateSum(a, b){
    return a + b;
}
let sum = calculateSum(4, 5);
console.log(sum);

let a = window.prompt();
let b = window.prompt();
let operator = window.prompt();
function calculateSum(a, b){
    return parseInt(a) + parseInt(b);
}
function calculateInc(a, b){
    return parseInt(a) - parseInt(b);
}
function calculateMnoz(a, b){
    return parseInt(a) * parseInt(b);
}
function calculateMod(a, b){
    return parseInt(a) % parseInt(b);
}
let result = 0;
if(operator == "+"){
    result = calculateSum(a, b);
}else if(operator == "-"){
    result = calculateInc(a, b);
}else if(operator == "*"){
    result = calculateMnoz(a, b);
}else if(operator == "%"){
    result = calculateMod(a, b);
}
console.log(result);

const block = document.getElementById("main-title");
// block.innerHTML = "<p>Heloo</p>";
let counter = 0;
const button = document.getElementById("my-button");
button.addEventListener("click", function(){
    counter++;
    block.textContent = counter;
})

