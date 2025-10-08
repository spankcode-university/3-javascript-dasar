let a = 10
let b = 5

// logika && -> semua kondisi harus bernilai true
console.log(10 > 5 && 10 < 100) // true karena 10 lebih besar dari 5 dan 10 lebih kecl dari 100
console.log(10 > 5 && 10 > 100) // false karena 10 lebih besar dari 5 dan 10 tidak lebih besar dari 100

// logika || -> salah satu kondisi harus bernilai true
console.log(10 > 5 && 10 < 100) // true karena 10 lebih besar dari 5 atau 10 lebih kecl dari 100 (kedua kondisi benar)
console.log(10 > 5 && 10 > 100) // true karena 10 lebih besar dari 5 atau 10 tidak lebih besar dari 100 (hanya 1 yang benar)
