let i = 12

while (i < 10) { // pengecekan dahulu, eksekusi kemudian
    console.log('while ' + i);
    i = i * 2
}

do { // eksekusi dulu, pengecekan kemudian
    console.log('do while ' + i);
    i = i * 2
} while (i < 10)