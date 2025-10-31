


function calcularDepositoRegular(capital, meses, taxa){
    let valorDois = ((1+( taxa /100))*((1   + ( taxa / 100)) ** meses -1) / (taxa/100)) * capital
    console.log(`${valorDois.toFixed(2)}`)
}

function calcularValorFuturoCapital(capital, meses, taxa){
    let valorUm = (1 + (taxa /100))** meses * capital
    console.log(`${valorUm.toFixed(2)}`)

}
function calcularPrestacoesFixas(capital, meses, taxa){
    let valorTres = ((1-(1+( taxa/100 )) ** -meses )/( taxa /100)) * capital
    console.log(`${valorTres.toFixed(2)}`)

}

function principal(){

    let capital = 123
    let meses = 2
    let taxa = 2

    let tipo = 'Financiamento com Prestações Fixas'

    if(tipo === 'Valor Futuro de Capital'){
    calcularValorFuturoCapital(capital, meses, taxa)
    }else if(tipo === 'Aplicação com Depósitos Regulares'){
    calcularDepositoRegular(capital, meses, taxa)
    }else if(tipo === 'Financiamento com Prestações Fixas'){
    calcularPrestacoesFixas(capital, meses, taxa)
    }else{
        console.log('Erro! Tente novamente!')
    }
    



    

 
}
principal()