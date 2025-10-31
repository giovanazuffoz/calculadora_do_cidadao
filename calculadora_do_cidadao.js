
function calcularValorFuturoCapital(capital, meses, taxa){
    let valorUm = (1 + (taxa /100))** meses * capital
    console.log(`${valorUm.toFixed(2)}`)
    resposta.innerHTML = ``
    resposta.innerHTML += `O valor obtido foi de R$${valorUm.toFixed(2)}`
}


function calcularDepositoRegular(capital, meses, taxa){
    let valorDois = ((1+( taxa /100))*((1   + ( taxa / 100)) ** meses -1) / (taxa/100)) * capital
    console.log(`${valorDois.toFixed(2)}`)
      resposta.innerHTML = ``
    resposta.innerHTML += `O valor obtido foi de R$${valorDois.toFixed(2)}`
}


function calcularPrestacoesFixas(capital, meses, taxa){
    let valorTres = ((1-(1+( taxa/100 )) ** -meses )/( taxa /100)) * capital
    console.log(`${valorTres.toFixed(2)}`)
      resposta.innerHTML = ``
    resposta.innerHTML += `O valor financiado foi de R$${valorTres.toFixed(2)}`

}

let resposta= document.getElementById('resposta')
function principal(){

    let capital = Number(document.getElementById('capital').value)
    let meses = Number(document.getElementById('meses').value)
    let taxa = Number(document.getElementById('taxa').value)

    let tipo = document.getElementById('tipo').value

    if(tipo === 'Valor Futuro de Capital'){
    calcularValorFuturoCapital(capital, meses, taxa)
    }else if(tipo === 'Aplicação com Depósitos Regulares'){
    calcularDepositoRegular(capital, meses, taxa)
    }else if(tipo === 'Financiamento com Prestações Fixas'){
    calcularPrestacoesFixas(capital, meses, taxa)
    }else{
        console.log('Erro! Tente novamente!')
        resposta.innerHTML = ``
        resposta.innerHTML += `Erro! Tente novamente!`
    }
    



    

 
}
