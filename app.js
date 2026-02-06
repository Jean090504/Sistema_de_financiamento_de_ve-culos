/*******************************************************************************************************************************************
* Objetivo: Desenvolver uma aplicação para um Sistema de financiamento de veículos.
* Data: 06/02/2026
* Autor: Jean Costa
* Versão 1.0
********************************************************************************************************************************************/

//Import da Biblioteca 
const readline = require('readline');

const entradaDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDados.question('Digite o nome do cliente: ', function(nomeClinte){
    let nome = nomeClinte

    if(!isNaN(nome) || nome == '') {
        console.log('ERRO: Nome inválido. Por favor, insira um nome válido.')
        entradaDados.close()
    }

    entradaDados.question('Digite o nome do veículo: ', function(nomeAutomovel){
        let nomeVeiculo = nomeAutomovel

        if(!isNaN(nomeVeiculo) || nomeVeiculo == '' || nomeVeiculo.length < 3) {
            console.log('ERRO: Nome do veículo inválido. Por favor, insira um nome válido.')
            entradaDados.close()
        }

        entradaDados.question('Digite o valor total do veículo (em R$): ', function(valorAutomovel){
            let valorVeiculo = valorAutomovel

            if(isNaN(valorVeiculo) || valorVeiculo <= 0 || valorVeiculo == '') {
                console.log('ERRO: Valor do veículo inválido. Por favor, insira um valor válido.')
                entradaDados.close()
            }

            entradaDados.question('Digite o valor da entrada (em R$): ', function(valorEntradaAutomovel){
                let valorEntrada = valorEntradaAutomovel
                
                if(isNaN(valorEntrada) || valorEntrada < 0 || valorEntrada == '' || Number(valorEntrada) >= Number(valorVeiculo)) {
                    console.log('ERRO: Valor da entrada inválido. Por favor, insira um valor válido.')
                    entradaDados.close()
                }

                entradaDados.question('Digite a taxa de juros: ', function(taxaJurosAutomovel){
                    let taxaJuros = taxaJurosAutomovel

                    if(isNaN(taxaJuros) || taxaJuros < 0 || taxaJuros == '' || Number(taxaJuros) > 100) {
                        console.log('ERRO: Taxa de juros inválida. Por favor, insira um valor válido.')
                        entradaDados.close()
                    }

                    entradaDados.question('Em qual você irá calcular ? \n Digite 1: Meses \n Digite 2: Anos \n ' , function(mesesOuAnos){
                        let periodo = mesesOuAnos

                        if(isNaN(periodo) || periodo == '') {
                            console.log('ERRO: Opção inválida. Por favor, insira um valor válido.')
                            entradaDados.close()
                        }

                        switch(periodo){
                            case '1':
                                entradaDados.question('Digite a quantidade de meses para o financiamento: ', function(quantidadeMeses){
                                    let meses = quantidadeMeses

                                    if(isNaN(meses) || meses <= 0 || meses == '') {
                                        console.log('ERRO: Quantidade de meses inválida. Por favor, insira um valor válido.')
                                        entradaDados.close()
                                    }

                                    const valorDevedor = Number(valorVeiculo) - Number(valorEntrada)

                                    let montanteFinal = valorDevedor * (Math.pow((1 + (taxaJuros/100)), meses))

                                    console.log('********************** AutoDrive Financiamentos ***********************')
                                    console.log('')
                                    console.log(`Olá Sr(a): ${nome},`)
                                    console.log(`Veículo financiado: ${nomeVeiculo}`)
                                    console.log('')
                                    console.log('Resumo do financiamento:')
                                    console.log(`- Valor total: R$ ${valorVeiculo}`)
                                    console.log(`- Valor da entrada: R$ ${valorEntrada}`)
                                    console.log(`- Valor financiado (Saldo Devedor): R$ ${valorDevedor.toFixed(2)}`)
                                    console.log(`- Parcelamento: ${meses} meses`)
                                    console.log('')
                                    console.log(`O valor final do seu financiamento será de: R$ ${montanteFinal.toFixed(2)}.`)
                                    console.log(`As parcelas mensais serão de: R$ ${(montanteFinal/meses).toFixed(2)}.`)
                                    console.log(`O custo total de juros será de: R$ ${(montanteFinal - valorDevedor).toFixed(2)}.`)
                                    console.log('')
                                    console.log('***********************************************************************')

                                    entradaDados.close()
                                })
                                break;
                            
                            case '2':
                                entradaDados.question('Digite a quantidade de anos para o financiamento: ', function(quantidadeAnos){
                                    let anos = quantidadeAnos

                                    if(isNaN(anos) || anos <= 0 || anos == '') {
                                        console.log('ERRO: Quantidade de anos inválida. Por favor, insira um valor válido.')
                                        entradaDados.close()
                                    }

                                    anosConvertido = Number(anos) * 12

                                    const valorDevedor = Number(valorVeiculo) - Number(valorEntrada)

                                    let montanteFinal = valorDevedor * (Math.pow((1 + (taxaJuros/100)), anosConvertido))

                                    console.log('********************** AutoDrive Financiamentos ***********************')
                                    console.log('')
                                    console.log(`Olá Sr(a): ${nome},`)
                                    console.log(`Veículo financiado: ${nomeVeiculo}`)
                                    console.log('')
                                    console.log('Resumo do financiamento:')
                                    console.log(`- Valor total: R$ ${valorVeiculo}`)
                                    console.log(`- Valor da entrada: R$ ${valorEntrada}`)
                                    console.log(`- Valor financiado (Saldo Devedor): R$ ${valorDevedor.toFixed(2)}`)
                                    console.log(`- Parcelamento: ${anosConvertido} meses `)
                                    console.log('')
                                    console.log(`O valor final do seu financiamento será de: R$ ${montanteFinal.toFixed(2)}.`)
                                    console.log(`As parcelas mensais serão de: R$ ${(montanteFinal/anosConvertido).toFixed(2)}.`)
                                    console.log(`O custo total de juros será de: R$ ${(montanteFinal - valorDevedor).toFixed(2)}.`)
                                    console.log('')
                                    console.log('***********************************************************************')

                                    entradaDados.close()
                                })
                                break;
                            default:
                                console.log('ERRO: Opção inválida. Por favor, insira um valor válido.')
                                entradaDados.close()
                                break;
                        }
                    })    
                })        
            })    
        })
    })
})