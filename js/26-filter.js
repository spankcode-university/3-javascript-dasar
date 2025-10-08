let mahasiswa = ["Nabil" , "Pandu" , "Kharisman", "Jainal"]
let angka = [2, 4, 6, 8, 1, 3, 5, 7, 20, 10, 15]

let mahasiswaFIlter = mahasiswa.filter(function (mhs) {
    return mhs.includes('u')
})
console.log(mahasiswaFIlter);

let angkaFilter = angka.filter(function (e) {
    return e > 5
})
console.log(angkaFilter)