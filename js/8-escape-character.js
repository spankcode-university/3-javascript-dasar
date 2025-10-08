// let kalimat = "Jainal menonton film "Sore" di bioskop" --> Error, jika pembuka menggunakan kutip 2, maka kutip 2 selanjutnya dianggap penutup string

// Solusi 1: Gunakan kutip yang berbeda
let kalimat2 = 'Jainal menonton film "Sore" di bioskop'
let kalimat3 = "Jainal menonton film 'Sore' di bioskop"

// Solusi 2: Gunakan escape character
let kalimat4 = "Jainal menonton film \"Sore\" di bioskop"
