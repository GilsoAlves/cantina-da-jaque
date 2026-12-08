const campoData = document.getElementById('data');
const hoje = new Date().toISOString().split('T')[0];
campoData.value = hoje;

const camposPreco = document.querySelectorAll('.preco');
const campoTotal = document.getElementById('total');

function calcularTotal(){
    let total = 0;
    camposPreco.forEach(campo => {
        const valor = parseFloat(campo.value) || 0;
        total += valor;
    });
// MOSTRA COM VÍRGULA , IGUAL :  64,25 
    campoTotal.textContent = total.toFixed(2).replace('.', ',');
}

// TODA VEZ QUE DIGITAR EM QUALQUER PREÇO RECALCULA
    camposPreco.forEach(campo => {
        campo.addEventListener('input', calcularTotal);
    });

    //BOTÃO LIMPAR : APAGA TUDO E DEIXA ZERADO
    document.getElementById('btnLimpar').addEventListener('click', () => {
        document.getElementById('nome').value = '';
        document.getElementById('telefone').value = '';
        document.getElementById('ramal').value = '';
        camposPreco.forEach(campo => campo.value = '');
        calcularTotal();
    });

    //BOTÃO FINALIZAR : MOSTRA O RESUMO
    document.getElementById('btnFinalizar').addEventListener('click', () => {
        const nome = document.getElementById('nome').value.trim();

        if(!nome){
            alert('Digite o nome do Cliente primeiro!');
            document.getElementById('nome').focus();
            return;
        }

        const totalEl = document.getElementById('total');
        const valorFinal = parseFloat(totalEl.textContent.replace(',', '.'));

        if(valorFinal === 0){
            alert('Digite pelo menos um preço !');
            return;
        }

        totalDia += valorFinal;
        totalDiaSpan.textContent = totalDia.toFixed(2).replace('.', ',');

        const li = document.createElement('li');
        li.innerHTML = `<span>${nome}</span><strong>R$ ${valorFinal.toFixed(2).replace('.', ',')}</strong>`;
            listaComandas.appenChild(li);
            alert(`Comanda de ${nome} Finalizada ! Total: R$ ${valorFinal.toFixed(2).replace('.', ',')}`);

            //LIMPAR TUDO PARA O PROXIMO CLIENTE
            document.getElementById('nome').value = '';
            document.getElementById('telefone').value = '';
            document.getElementById('ramal').value = '';
            camposPreco.forEach(campo => campo.value = '');
            calcularTotal();
            document.getElementById('nome').focus();
    });

    const listaComandas = document.getElementById('listaComandas');
    const totalDiaSpan = document.getElementById('totalDia');
    let totalDia = 0;

    //BOTÃO IMPRIMIR
    document.getElementById('btnImprimir').addEventListener('click', () =>{
        window.print();
    });

    //BOTÃO LIMPAR DIA
    document.getElementById('btnLimparDia').addEventListener('click', () => {
        listaComandas.innerHTML = '';
        totalDia = 0;
        totalDiaSpan.textContent = '0,00';
    }); 