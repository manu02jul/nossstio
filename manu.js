let comida = ["lasanha", "coxinha", "sorvete", "donuts","cup cake", "coca", "pizza","arroz"]
let valores = [ 18  ,      14    ,           13      ,         13,                  14      ,       5   ,         30   ,              9  ]
function mostrarcomida(){
    contador = 0
while(contador < comida.length){
    console.log(comida[contador] + "- R$ " + valores[contador])
    contador++
    }
    console.log("*****************************")
}
mostrarcomida()

function addcomida(nome, valor){
    comida.push(nome)
    valores.push(valor)
}
addcomida("hamburguer", 30)

mostrarcomida()

function removecomida(nome){
    comida.splice(nome,1) 
    valores.splice(nome,1)
}
removecomida(2)

mostrarcomida()