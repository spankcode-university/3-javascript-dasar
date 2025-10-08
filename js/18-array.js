let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]
console.log(mahasiswa)
console.log(mahasiswa[0])
console.log(mahasiswa[1])
console.log(mahasiswa[2])
console.log(mahasiswa[3])
console.log(mahasiswa[4])

let angka = [2, 4, 6, 8, 1, 3, 5, 7, 20, 10, 15]

function sayHello() {
    console.log('Hello, world')
}

const myArray = ["Jainal", 3.14, true, sayHello]
// console.log(myArray[0])
// myArray[3]()

// menambah isi array secara kasar
myArray[5] = "Risman"
// console.log(myArray)

// menghapus isi array secara kasar
myArray[5] = undefined
// console.log(myArray)

// menyatukan array
// console.log(mahasiswa.join(' - '))