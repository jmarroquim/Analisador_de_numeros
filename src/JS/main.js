

let valores = []
let input = document.querySelector('#num')
let area = document.querySelector('#area')
let resultado = document.querySelector('#resultado')

function numero() {
    if (input.value.length == 0) { // apos carregar no botao verifica se esta vazio ou nao
        return window.alert('Por favor preencha os campos vazios')
    } else {

        let numeros = Number(input.value) // converte os dados do input em  numeros

        if (!numeroValido(numeros)) { //função chamada (numeros), se for diferente da o alerta
            alert('Digite um número entre 1 a 100')
            return
        }

        if (valores.indexOf(numeros) != -1) {
            window.alert(`Este numero ja é existente`)
        } else {
            valores.push(numeros) // adiciona os valores dentro do select


            let item = document.createElement('option')   // retorna, dados visuais adicionados no select
            item.innerHTML = `Valor ${numeros}, adicionado`
            area.appendChild(item) // adiciona informação(elemento) na minha div 

            input.value = '' // depois faz o campo do input ficar vazio depois de carregar o botao input
            input.focus() // mantem depois o cursor la para contunar a escrever no input
            resultado.innerHTML = ''
        }
    }
}

function numeroValido(n) { // função criada para verer se o numero vai ficar entra 1 a 100
    return n >= 1 && n <= 100
}


function finalizar() { // chama o outro botao
    if (valores.length == 0) { // verifica se o array, esta vazio
        window.alert(`Campo vazio, por favor adiciona os numeros.`)
    } else {
        resultado.innerHTML = '' // vai zerar o espaço da div antes de mostrar o resultado

        resultado.innerHTML += `<br>Ao todo temos ${valores.length} numeros cadastrados. <br>`


        let soma = 0
        let media = 0
        let menor = valores[0] // criado para verificar quem o menor valor
        let maior = valores[0] // criado para verificar o maior valor neste momento é o vetor 0
        for (let i = 0; i < valores.length; i++) {

            soma += valores[i]
            media = soma / valores.length

            if (valores[i] > maior) {
                maior = valores[i]

            }

            if (valores[i] < menor) {
                menor = valores[i]


            }
        }
        resultado.innerHTML += `<br>O menor valor informado é ${menor} <br>`
        resultado.innerHTML += `<br>O maior valor informado é ${maior} <br>`
        resultado.innerHTML += `<br>A soma dos valores é ${soma} <br>`
        resultado.innerHTML += `<br>A Media dos valores é ${media} <br>`
    }

}


