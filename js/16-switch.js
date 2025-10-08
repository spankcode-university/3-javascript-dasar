let x = prompt('Masukkan angka')

// if (x === 1) {
//     console.log('anda memasukkan angka 1');
// } else if (x === 2) {
//     console.log('anda memasukkan angka 2');
// } else if (x === 3) {
//     console.log('anda memasukkan angka 3');
// } else if (x === 4) {
//     console.log('anda memasukkan angka 4');
// } else if (x === 5) {
//     console.log('anda memasukkan angka 5');
// } else {
//     console.log('anda memasukkan angka selain 1 sampai 5');
// }

switch (x) {
    case 1:
        console.log('anda memasukkan angka 1');
        break;
    case 2:
        console.log('anda memasukkan angka 2');
        break;
    case 3:
        console.log('anda memasukkan angka 3');
        break;
    default:
        console.log('anda memasukkan angka selain 1 atau 2');
        break;
}