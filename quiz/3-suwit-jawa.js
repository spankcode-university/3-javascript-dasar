// Pilihan gunting, batu, kertas

// Generate number
let pilihanKomputer = Math.random()

// Kalau generate number < 0.3 -> Gunting
if (pilihanKomputer < 0.3) {
    pilihanKomputer = 'gunting'
    // Kalau generate number > 0.3 && < 0.7 -> Batu
} else if (pilihanKomputer > 0.3 && pilihanKomputer < 0.7) {
    pilihanKomputer = 'batu'
    // Kalau generate number > 0.7 -> Kertas
} else {
    pilihanKomputer = 'kertas'
}

// Minta inputan user
let pilihanUser = prompt('Input batu / gunting / kertas')

let hasil = ''

// Penentuan pemenang
if (pilihanUser == 'batu') {
    if (pilihanKomputer == 'gunting') {
        hasil = 'menang'
    } else if (pilihanKomputer == 'kertas') {
        hasil = 'kalah'
    } else {
        hasil = 'seri'
    }
} else if (pilihanUser == 'gunting') {
    if (pilihanKomputer == 'kertas') {
        hasil = 'menang'
    } else if (pilihanKomputer == 'batu') {
        hasil = 'kalah'
    } else {
        hasil = 'seri'
    }
} else {
    if (pilihanKomputer == 'batu') {
        hasil = 'menang'
    } else if (pilihanKomputer == 'gunting') {
        hasil = 'kalah'
    } else {
        hasil = 'seri'
    }
}

alert('Kamu ' + hasil + '\nKamu: ' + pilihanUser + ' dan komputer: ' + pilihanKomputer)
