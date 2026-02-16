import {operators,functions,constants,priority,factorial,applyFunction,calcu} from "./utils.js"

export function calculate(cal){

    let stack1 = []
    let stack2 = []

    for(let i = 0; i < cal.length; i++){

        let current = cal[i]

        if(constants[current] !== undefined){
            stack1.push(constants[current])
        }

        else if (!Number.isNaN(parseFloat(current))){
            stack1.push(parseFloat(current))
        }

        else if(current === '-' &&
                (i === 0 || operators.includes(cal[i-1]) || cal[i-1] === "(")){
            let next = cal[i+1]
            stack1.push(-parseFloat(next))
            i++
        }

        else if(current === '!'){
            let val = stack1.pop()
            stack1.push(factorial(val))
        }

        else if(functions.includes(current)){
            stack2.push(current)
        }

        else if(operators.includes(current)){

            while(stack2.length &&
                  priority[stack2[stack2.length-1]] >= priority[current]){

                let op = stack2.pop()

                if(functions.includes(op)){
                    let val = stack1.pop()
                    stack1.push(applyFunction(op,val))
                }else{
                    let b = stack1.pop()
                    let a = stack1.pop()
                    stack1.push(calcu(a,b,op))
                }
            }

            stack2.push(current)
        }

        else if(current === "("){
            stack2.push("(")
        }

        else if(current === ")"){

            while(stack2.length &&
                  stack2[stack2.length-1] !== "("){

                let op = stack2.pop()

                if(functions.includes(op)){
                    let val = stack1.pop()
                    stack1.push(applyFunction(op,val))
                }else{
                    let b = stack1.pop()
                    let a = stack1.pop()
                    stack1.push(calcu(a,b,op))
                }
            }

            stack2.pop()

            if(stack2.length && functions.includes(stack2[stack2.length-1])){
                let fn = stack2.pop()
                let val = stack1.pop()
                stack1.push(applyFunction(fn,val))
            }
        }
    }

    while(stack2.length){
        let op = stack2.pop()
        console.log(op)
        if(functions.includes(op)){
            let val = stack1.pop()
            stack1.push(applyFunction(op,val))
        }else{
            let b = stack1.pop()
            let a = stack1.pop()
            console.log(calcu(a,b,op))
            stack1.push(calcu(a,b,op))
        }
    }
    console.log(stack1[0])
    if(stack1.length>1){
        return "Error"
    }
    return stack1[0]
}













function runTest(expressionArray, description){
    try{
        const result = calculate(expressionArray);
        console.log("------------------------------------------------");
        console.log("Test:", description);
        console.log("Expression:", expressionArray.join(" "));
        console.log("Result:", result);
    }catch(err){
        console.log("------------------------------------------------");
        console.log("Test:", description);
        console.log("Expression:", expressionArray.join(" "));
        console.log("Error:", err.message);
    }
}




// // 1–5 Basic Operations
// runTest(["5","+","3"], "Simple Addition");
// runTest(["10","-","4"], "Simple Subtraction");
// runTest(["6","*","7"], "Multiplication");
// runTest(["8","/","2"], "Division");
// runTest(["10","%","3"], "Modulus");

// // 6–10 Division & Edge
// runTest(["8","/","0"], "Division by Zero");
// runTest(["0","/","0"], "Zero Divided by Zero");
// runTest(["-","5","+","3"], "Unary Negative Start");
// runTest(["5","-","-","3"], "Double Negative");
// runTest(["2","^","3"], "Power");

// // 11–15 BODMAS & Brackets
// runTest(["2","+","3","*","4"], "Operator Precedence");
// runTest(["(","2","+","3",")","*","4"], "Bracket Precedence");
// runTest(["(","5","+","3",")","/","2"], "Bracket with Division");
// runTest(["(","(","2","+","3",")","*","2",")"], "Nested Brackets");
// runTest(["2","+","3","*","4","^","2"], "Power with Precedence");

// // 16–20 Factorial
// runTest(["5","!"], "Factorial of 5");
// runTest(["0","!"], "Factorial of 0");
// runTest(["3","+","4","!"], "Factorial with Addition");
// runTest(["(","3","+","2",")","!"], "Factorial of Bracket");
// runTest(["-","3","!"], "Negative Factorial (Should Error)");

// // 21–25 Functions
// runTest(["sqrt","(","16",")"], "Square Root");
// runTest(["sin","(","90",")"], "Sin 90 Degree");
// runTest(["cos","(","0",")"], "Cos 0");
// runTest(["log","(","100",")"], "Log Base 10");
// runTest(["ln","(","2.718281828",")"], "Natural Log");

// // 26–30 Constants & Complex
// runTest(["pi","+","2"], "Constant PI");
// runTest(["e","+","1"], "Constant e");
// runTest(["square","(","5",")"], "Square Function");
// runTest(["abs","(","-","10",")"], "Absolute Function");
// runTest(["2","+","3","*","(","4","-","1",")","^","2"], "Complex Expression");