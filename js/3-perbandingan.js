let a = 10
let b = 5

console.log(a == b) // false
console.log(a != b) // true

let angka = 3
let angkaDenganString = '3'

console.log(angka == angkaDenganString) // true (JavaScript hanya memeriksa value, tidak tipe data)
console.log(angka === angkaDenganString) // false (perbandingan strict, tipe data harus sama)
