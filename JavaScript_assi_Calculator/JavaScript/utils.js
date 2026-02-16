// utils.js

export const operators = ['+','-','/','%','*','^']

export const functions = [
    'sin','cos','tan',
    'log','ln','sqrt',
    'abs','inv','exp','square'
]

export const constants = {
    pi: Math.PI,
    e: Math.E
}

export const priority = {
    '+':1,
    '-':1,
    '*':2,  
    '/':2,
    '%':2,
    '^':3,
}

export let DEG = true


export function factorial(n){
    if(n < 0) throw new Error("Factorial of negative")
    if(n === 0) return 1
    let result = 1
    for(let i = 1; i <= n; i++) result *= i
    return result
}


export function applyFunction(fn, value){

    let angle = value

    if(DEG && ['sin','cos','tan'].includes(fn)){
        angle = value * Math.PI / 180
    }

    if(fn === 'sin') {
        return Math.sin(angle)}
    if(fn === 'cos') {
        return Math.cos(angle)}
    if(fn === 'tan') {
        return Math.tan(angle)}
    if(fn === 'log') {
        return Math.log10(value)}
    if(fn === 'ln') {
        return Math.log(value)}
    if(fn === 'sqrt') {
        return Math.sqrt(value)}
    if(fn === 'abs') {
        return Math.abs(value)}
    if(fn === 'inv') {
        return 1/value}
    if(fn === 'exp') {
        return Math.exp(value)}
    if(fn === 'square') {
        return value * value}

    throw new Error("Invalid function")
}


export function calcu(a,b,e){

    if(e==="+") {
        return a + b}
    if(e==="-") {
        return a - b}
    if(e==="*") {
        return a * b}

    if(e==="/"){
        if(b === 0) throw new Error("Infinite")
        return a / b
    }

    if(e==="%") {
        return a % b}
    if(e==="^") {
        return Math.pow(a,b)}

    throw new Error("Invalid operator")
}
