import { expressionGenerator } from "./expressionGenerator.js"
import { calculate } from "./calculate.js"
import * as event from './eventListener.js'
const exp = expressionGenerator()

exp('2')
exp('^')
exp('3')

const result = calculate(exp('').token)
console.log(result)
