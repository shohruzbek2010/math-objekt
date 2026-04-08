// Integer1 Birlik va o‘nlik raqamlarni chiqarish
let n1 = 99;

let birlik = n1 % 10;
let onlik = Math.floor(n1 / 10) % 10;

console.log("Birlik:", birlik);
console.log("O'nlik:", onlik);

// ============================================
// Integer2 Raqamlar yig‘indisi
let n2 = 456;

let yuzlik = Math.floor(n2 / 100);
let onlik1 = Math.floor(n2 / 10) % 10;
let birlik1 = n2 % 10;

let yigindi = yuzlik + onlik1 + birlik1;

console.log("Yig'indi:", yigindi);
// ==============================================
// Integer3 Teskari son
let n3 = 456;

let yuzlik2 = Math.floor(n3 / 100);
let onlik2 = Math.floor(n3 / 10) % 10;
let birlik2 = n3 % 10;

let teskari = birlik2 * 100 + onlik2 * 10 + yuzlik;

console.log("Teskari:", teskari);
// ========================================
// Integer4  Yuzlik va o‘nlikni almashtirish
let n4 = 123;

let yuzlik3 = Math.floor(n4 / 100);
let onlik3 = Math.floor(n4 / 10) % 10;
let birlik3 = n4 % 10;

let natija1 = onlik3 * 100 + yuzlik3 * 10 + birlik3;

console.log("Natija1:", natija1); // 213
// ===========================================
// Integer5 O‘nlik va birlikni almashtirish
let n5 = 123;

let yuzlik4 = Math.floor(n5 / 100);
let onlik4 = Math.floor(n5 / 10) % 10;
let birlik4 = n5 % 10;

let natija = yuzlik4 * 100 + birlik4 * 10 + onlik4;

console.log("Natija:" , natija); // 132
// =================================================
// Integer6 Mingliklar xonasini topish
let n = 98123;

let minglik = Math.floor(n / 1000) % 10;

console.log("Minglik:", minglik); // 8
// ===================================================
// Integer7 Necha minut o‘tgan
let N = 5000;

let minut = Math.floor(N / 60);

console.log("Minut:", minut);
// =====================================================
// Integer8 Necha soat o‘tgan
let N1 = 5000;

let soat = Math.floor(N1 / 3600);

console.log("Soat:", soat);
// =========================================================
// Integer9 Minut va sekund
let N2 = 5000;

let minut7 = Math.floor(N2 / 60);
let sekund = N2 % 60;

console.log("Minut:", minut7);
console.log("Sekund:", sekund);
// ==========================================================
// Integer10 Soat va sekund
let N3 = 5000;

let soat7 = Math.floor(N3 / 3600);
let sekund7 = N3 % 3600;

console.log("Soat:", soat7);
console.log("Sekund:", sekund7);
// =================================================================================================