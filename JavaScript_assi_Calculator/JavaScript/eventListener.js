import { expressionGenerator } from "./expressionGenerator.js";
import { calculate } from "./calculate.js";
const display = document.querySelector('.display');
const modeBtn = document.querySelector('.mode')
let exp = expressionGenerator();
let currentToken = [];





function modeFunc(){
    let mode=0
    let background = document.body
    return function(){
        if(mode==0){
            mode=1
            background.style.backgroundColor="black"
            modeBtn.innerText="Light"
        }
        else{
            mode=0
            background.style.backgroundColor="white"
            modeBtn.innerText="Dark"
        }
    }
}

let modeFunction=modeFunc()

modeBtn.addEventListener('click',modeFunction)


document.querySelectorAll('button').forEach((btn)=>{
    btn.addEventListener('click',function (){
        let val=this.innerText.trim()
        console.log(val)
        if(val=="="){
            mainCalculate()
        }
        else if(val=="C"){
            display.innerText = '0';
            exp = expressionGenerator();
            currentToken=['0']
        }
        else{
            if (val=="mod"){
                addEvent('%')
            }
            addEvent(val)
        }
    })
})


document.addEventListener("keydown", function (e) {
    const key = e.key;
    if (!isNaN(key)) {
        addEvent(key);
    }
    else if (["+", "-", "*", "/", "%", "^"].includes(key)) {
        addEvent(key);
    }
    else if (key === ".") {
        addEvent(".");
    }
    else if (key === "(" || key === ")") {
        addEvent(key);
    }
    else if (key === "Enter") {
        e.preventDefault();
        mainCalculate();
    }
    else if (key === "Backspace") {
        addEvent('x');
    }
    else if (key === "Escape") {
        display.innerText = "0";
        exp = expressionGenerator();
        currentToken = ["0"];
    }
});


function addEvent(value){

    const { expression, token } = exp(value);
    console.log("value:-",value)
    currentToken = token;     
    display.innerText = expression;
    console.log(expression)
    console.log(token)
}


function mainCalculate(){

    try{
        const result = calculate(currentToken);

        if (Number.isNaN(result)) {
            throw new Error(result);
        }

        display.innerText = result;

        exp = expressionGenerator();
        currentToken = [result.toString()];

        return result.toString();

    } catch(error){

        if (error.message === "Infinite"){
            display.innerText = "Infinite";
        }
        else{
            display.innerText = "Error";
        }

        exp = expressionGenerator();
        currentToken = ["0"];
    }
}






//for memory:--

let e = document.querySelectorAll('.memory span')
let mem = memoryFunction()
e.forEach((values)=>{
    values.addEventListener('click',function(){
        let value = this.innerText
        mem(value)
    })
})

function memoryFunction(){
    let memory = '0'
    return function(v){
        console.log(v)
        console.log(memory)
        if(v=="MC"){
            memory="0"
        }
        else if(v=="MR"){
            let z = mainCalculate()
            for (let i of memory){
                addEvent(i)
            }
        }
        else if(v=="M+"){
            addEvent('+')
            for (let i of memory){
                addEvent(i)
            }
        }
        else if(v=="M-"){
            addEvent('-')
            for (let i of memory){
                addEvent(i)
            }
        }
        else{
            let z = mainCalculate()
            memory=z
        }
    }
}

