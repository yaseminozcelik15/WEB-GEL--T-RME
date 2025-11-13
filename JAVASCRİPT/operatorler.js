//operatörler
let veri;
const a = 20;
const b = 10;
let d = 3;
const c = 5;

//1.aritmetik operatörler
veri = a + b;
veri = a - b;
veri = a * b;
veri = a / b;
veri = d++;
veri = ++d;
veri = d--;
veri = --d;
veri = a % b; //a nın b ye bölümünden kalanı verir

//2.atama operatörleri
veri = a;
veri += a; //veri=veri+a;
veri -= a; //veri=veri-a;
veri *= a; //veri=veri*a;
veri /= a; //veri=veri/a;
veri %= a; //veri=veri%a;

//3.karşılaştırma operatörleri
veri = a == b;
veri = b == c;
veri = 5 === 5;
veri = a != b;
veri = a !== b;
veri = a > b;
veri = b < c;
veri = 5 >= 5;
veri = b <= c;

//Mantıksal operatörleri

//&&(and)
veri = a < b && a > c;

// || (or)
veri = b > a || a > c;

// ! (not)
veri = !(a > b);

console.log(veri);
console.log(typeof veri);
console.log(d);
