`use strict`
// const number = {
//     x:10,
//     y:5,
// }
// const newNumber = number//havola beriladi; 

// newNumber.x = 15;
// console.log(newNumber);
// console.log(number);

// const numbers = {
//     x:5,
//     y:10,
// }

// const addNumber = {
//     z:15,
// }

// const AllnewNumber = Object.assign(numbers,addNumber);


// console.log(AllnewNumber);

// const arr = [1,2,3]
// const numbers = arr.slice()

// numbers[1] = 'Donik';
// console.log(numbers);
// console.log(arr);


// const Barsa = ['Lewandowski','Arouxo']
// const  mansity = ['Mahrez']


// const mixPlayer = [...Barsa,...mansity]

// console.log(mixPlayer);

// function logger(x,y,z) {
//     console.log(x+y+z)
// }
// logger(2,4,7);
// console.log(logger);


// const arr = ['x','y']

// const newArr = [...arr]

// const numbers =  {
//     x:10,
//     y:6,
// }
// const newNumber = {...numbers}
// console.log(newNumber);
// console.log(numbers);


// OOP asoslari


// const firstname = 'Donik';
// const str = new String(firstname);

// console.log(typeof firstname);
// console.log(typeof str);

const car = {
    mator:'x',
    color:'red',
    isAirbag:true,
    isSpeed:function(){
        console.log(320)
    },
}

const GMcar = {
    isAirbag:false,
}
Object.setPrototypeOf(GMcar, car)

console.log(GMcar)


const bmw = Object.create(car)