alert("Digite suas notas.");
let nota1=parseFloat(prompt("Nota 1:"));
let nota2=parseFloat(prompt("Nota 2:"));
let resultado=(nota1+nota2)/2
    if (resultado>=0 && resultado<=4.5){
    alert("REPROVADO")
    document.writeln("Reprovado:")
    document.writeln(resultado.toFixed(1));
}
else if (resultado>=4.6 && resultado<=5.9){
    alert("APROVADO POR MÉDIA")
    document.writeln("Aprovado por média:")
    document.writeln(resultado.toFixed(1));
}
else if (resultado>=6 && resultado<=9.9){
    alert("APROVADO, ACIMA DA MÉDIA")
    document.writeln("Aprovado, acima da média:")
    document.writeln(resultado.toFixed(1));
}
else if (resultado==10){
    alert("APROVADO, COM MÉDIA MÁXIMA, PARABÉNS")
    document.writeln("Aprovado com média máxima, Parabéns:")
    document.writeln(resultado.toFixed(1));
}
else if (resultado>=11){
        alert("NOTA INVÁLIDA")
    document.writeln("Nota inválida.")
}