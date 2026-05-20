const form = document.getElementById('form');
form.addEventListener('submit', handleSubmit)

const inputValue = document.getElementById('value-real');
const selectedCurrency = document.getElementById('currency');
const result = document.getElementById('result');
let valueConverted = 0;

function handleSubmit(e) {
    e.preventDefault();
    
    if(!inputValue.value || inputValue.value < 0){
        alert('Informe um valor correto!')
        return;
    } else if(!selectedCurrency.value){
        alert('Escolha uma moeda!');
        return;
    }

    converter();
};

async function converter() {
    try {
    if(selectedCurrency.value === 'eur') {
        const resposta = await fetch('https://economia.awesomeapi.com.br/last/EUR-BRL');
        const dados = await resposta.json();
        const cotacaoEuro = dados.EURBRL.bid;

        valueConverted = inputValue.value / cotacaoEuro;
        result.innerHTML = valueFormatter('pt-BR', 'EUR');

        animateResult();

    } else if (selectedCurrency.value === 'dol') {
        const resposta = await fetch('https://economia.awesomeapi.com.br/last/USD-BRL');
        const dados = await resposta.json();
        const cotacaoDolar = dados.USDBRL.bid;
        valueConverted = inputValue.value / cotacaoDolar;
        result.innerHTML = valueFormatter('en-US', 'USD');

        animateResult();
    }

    inputValue.value = '';
    selectedCurrency.value = '';

        }catch (erro) {
        alert('Não foi possível buscar a cotação atual. Tente novamente.');
        console.error('Erro na API:', erro);
        };
};


function valueFormatter(Locale, currency) {
    const value = valueConverted.toLocaleString(`${Locale}`, { style: 'currency', currency: `${currency}` })
    return `<span></span> ${value} <span></span>`;
};

function animateResult(){
    return result.animate([
    { transform: 'translateY(-150px)'},
    { transform: 'translateY(0px)'},
    ], { duration: 500 });
};