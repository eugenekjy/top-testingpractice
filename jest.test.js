const capitalize = require('./capitalize');
const reverseString = require('./reverse-string');
const calculator = require('./calculator');
const caesarCipher = require('./caesar-cipher')
const analyzeArray = require('./analyze-array')

test('capitalize the first letter of the word', () => {
  expect(capitalize('hello')).toBe("Hello")
})

test('Reverse a string', () => {
  expect(reverseString('hello')).toBe('olleh')
})

test("2+2 = 4",()=>{
    expect(calculator.add(2,2)).toBe(4)
})

test("2-2 = 0",()=>{
    expect(calculator.sub(2,2)).toBe(0)
})

test("4*2 = 8",()=>{
    expect(calculator.mul(4,2)).toBe(8)
})

test("10/2 = 5",()=>{
    expect(calculator.div(10,2)).toBe(5)
})

test('xyz become abc', () => {
  expect(caesarCipher('xyz', 3)).toBe('abc')
})

test('Khoor, Zruog', () => {
  expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!')
})

test("analyzes the array [1,8,3,4,2,6] and provides an average, min, max, and length", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});