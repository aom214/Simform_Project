// expressionGenerator.js

import { operators, functions } from "./utils.js"

export function expressionGenerator(){

    let expression = '0'
    let token = ['0']
    let previous = '0'
    let totalBrackets = 0
    let totalDecimals = 0

    const digits = ['0','1','2','3','4','5','6','7','8','9']
    const constants = ['pi','e']
    const brackets = ['(',')']
    const decimal = '.'
    const postfix = ['!']   
    const prefix = ['10^']

    return function(v){
        if(digits.includes(v)){ 
            if(!Number.isNaN(parseFloat(token[token.length-1]))){ 
                if(token.length==1 && parseFloat(token[0])==0){
                    expression=v 
                    token[0]=v 
                }
                else{
                    token[token.length-1] += v;
                    expression += v;
                }
            } 
            else{ 
                token.push(v); 
                expression += v;} 
            previous = v 
        }
        else if(v=="x"){
            if(!Number.isNaN(parseFloat(token[token.length-1]))){
                if(token[token.length-1].length==1){
                    if(token.length==1){
                        token[token.length-1]="0"
                        expression="0"
                    }
                    else{
                        token.pop()
                        expression=expression.slice(0,-1)
                    }
                }
                else{
                    token[token.length-1]=token[token.length-1].slice(0,-1)
                    expression=expression.slice(0,-1)
                }
            }
            else{
                token.pop()
                expression=expression.slice(0,-1)
                if (token.length=='0'){
                    token[0]="0"
                    expression="0"
                }
            }
        }
        else if(v === decimal){
            if(totalDecimals === 0){
                totalDecimals = 1
                if(digits.includes(previous)){
                    token[token.length-1] += '.'
                }else{
                    token.push('0.')
                }
                expression += '.'
                previous = '.'
            }
        }
        else if(constants.includes(v)){
            token.push(v)
            expression += v
            previous = v
            totalDecimals = 0
        }

        else if(functions.includes(v)){
            if(!operators.includes(token[token.length-1]) && !functions.includes(token[token.length-1]) && token[token.length-1]!='('){
                if(token.length==1 && parseFloat(token[0])==0){
                    token[0]=v
                    token.push('(')
                    expression = v + '('
                    totalBrackets++
                    previous = '('
                }
                else{
                    token.push('*')
                    token.push(v)
                    token.push('(')
                    expression += v + '('
                    totalBrackets++
                    previous = '('
                }
            }
            else{
                token.push(v)
                token.push('(')
                expression += v + '('
                totalBrackets++
                previous = '('
            }
            totalDecimals = 0
        }

        else if(postfix.includes(v)){
            token.push('!')
            expression += '!'
            previous = '!'
            totalDecimals = 0
        }
        else if(prefix.includes(v)){
            if(!Number.isNaN(parseFloat(token[token.length-1]))){
                if(parseFloat(token[token.length-1])==0 && token.length==1){
                    token[0]='10'
                    token.push('^')
                    expression=""
                    expression+="10^"
                    previous="^"
                }
                else{
                    token.push('*')
                    token.push('10')
                    token.push('^')
                    expression+="*10^"
                    previous="^"
                }
            }
            totalDecimals = 0
        }
        else if(operators.includes(v)){
            if(operators.includes(previous)){
                expression = expression.slice(0,-1)
                token.pop()
            }
            token.push(v)
            expression += v
            previous = v
            totalDecimals = 0
        }

        else if(brackets.includes(v)){
            if(v === '('){
                totalBrackets+=1
            }
            else{
                if(totalBrackets === 0){
                    return {expression, token}}
                totalBrackets-=1
            }
            if(token.length==1 && parseFloat(token[0])==0){
                token[0]=v
                expression=v
            }
            else if(v=="(" && Number.isNaN(parseFloat(token[token.length-1]))  && !operators.includes(token[token.length-1])){
                token.push("*")
                token.push('(')
                expression+=v
            }
            else{
                token.push(v)
                expression += v
                previous = v
            }
            totalDecimals = 0
        }
        console.log('expression:-', expression)
        console.log('token:- ',token)
        return { expression, token }
    }
}
