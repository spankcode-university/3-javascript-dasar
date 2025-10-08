let angka = [2, 4, 6, 8, 1, 3, 5, 7, 20, 10, 15]

angka.sort() // diurutkan sebagai string

console.log(angka)

angka.sort(function (a, b){ // pakai compare function
    return b - a
})

console.log(angka)