//01
let idade = prompt("Qual sua idade ?");
if (idade < 18) {
  console.log("Voce é menor de idade")
}else{
  console.log("Voce é maior de idade")
};

//02
let numero = prompt("Digite um número: ");
if (numero %2 != 0) {
  console.log("O número digitado é ímpar")
}else{
  console.log("Onúmero digitado é par")
}

//03
let n1 = parseInt(prompt("Digite o primeiro número: "));
let n2 = parseInt(prompt("Digite o segundo número: "));
let escolha = parseInt(prompt("Escolha uma opção: 1- Somar 2-Subtrair 3- Multiplicar 4- Dividir"))

switch(escolha){
  case 1:
    console.log(n1+n2);
    break;
  case 2:
    console.log(n1-n2);
    break;
  case 3:
    console.log(n1*n2);
    break;
  case 4: 
    console.log(n1/n2);
    break;
}

//04
let n1 = prompt("Digite um número: ");
for(let i=1; i<=10; i++){
  console.log(n1 + " x " + i + " = " + (n1 * i));
}

//05
let n1 = parseInt(prompt("nota 1"))
let n2 = parseInt(prompt("nota 2"))
let n3 = parseInt(prompt("nota 3"))

let media = (n1 + n2 + n3) / 3

if(media >= 7){
console.log("Aprovado")
}else if(media >= 5){
console.log("Recuperação")
}else{
console.log("Reprovado")
}

//06
let n = Number(prompt("Digite um número inteiro positivo:"));
for (let i = 1; i <= n; i++) {
  console.log(i);
}

//07
let soma = 0
let num = 1

while(num != 0){
num = parseInt(prompt("digite um numero (0 para parar)"))
soma = soma + num
}

console.log("Soma total: " + soma)


//08
let contador = 0;
for (let i = 1; i <= 5; i++) {
  let numero = Number(prompt("Digite o " + i + "º número:"));
  if (numero > 0) {
    contador++;
}
}
console.log("Quantidade de números positivos: " + contador);

//09
let tentativas = 0
let user
let senha

while(tentativas < 3){
user = prompt("usuario")
senha = prompt("senha")

if(user == "admin" && senha == "1234"){
console.log("login sucesso")
break
}else{
console.log("dados errados")
}

tentativas++
}

if(tentativas == 3){
console.log("acesso bloqueado")
}


//10
let n = Number(prompt("Digite um número inteiro positivo:"));
let fatorial = 1;
for (let i = 1; i <= n; i++) {
  fatorial *= i;
}
console.log("Fatorial de " + n + " é: " + fatorial);
