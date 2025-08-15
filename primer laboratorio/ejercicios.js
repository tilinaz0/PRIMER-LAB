//ejercicio 1

let nombre= "Evelin" ;
let edad= 18;
let ciudad= "San Miguel" ;

let mensaje= `Hola, me llamo ${nombre}, tengo ${edad} años y vivo en ${ciudad}`;

console.log(mensaje);

//ejercicio 2
let num1= Number(prompt("escriba un numero"));

let num2= Number(prompt("escriba un numero"));

console.log("La suma es :" , num1+num2);
console.log("la resta es :" ,num1-num2);
console.log("la multiplicacion es :" ,num1*num2);
console.log("la division es :" , num1/num2);


//ejercicio 3

let frase = "      JAVASCRIPT ES GENERIAL    ";
 
let fraseMayuscula= frase.toUpperCase();

console.log(fraseMayuscula.trim());

//EJERCICIO 4

let producto1=25;
let producto2=40;
let producto3=60;

let subtotal= producto1+producto2+producto3;

let descuento= subtotal*0.15;

let totalApagar= subtotal-descuento;

console.log("el total a pagar es :",totalApagar);

//ejercicio 5

let añoNacimiento=2007;

let actual=new Date().getFullYear();

let edad3= actual-añoNacimiento;

console.log(`Tienes ${edad3} años`);

//ejercicio 6

let nombre2=prompt("escriba su nombre");

let palabra= prompt("escriba una palabra");

console.log(nombre2.includes(palabra));


