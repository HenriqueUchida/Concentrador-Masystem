var parametros = {
    opcoesMenu: {
        'inicio': {
            texto: 'Início',
            tipo: 'inicio',
            usaLoja: false,
            usaCaixa: false,
            usaData: false
        }, 
        'consultar-vendas': {
            texto: 'Consultar Vendas', 
            tipo: 'formulario',
            usaLoja: true,
            usaCaixa: false,
            usaData: true
        }, 
        'reprocessar-vendas': {
            texto: 'Reprocessar Vendas', 
            tipo: 'formulario',
            usaLoja: true,
            usaCaixa: true,
            usaData: true
        }, 
        'finalizadoras': {
            texto: 'Finalizadoras',
            tipo: 'formulario',
            usaLoja: true,
            usaCaixa: true,
            usaData: false
        }
    },
    conteudoDinamico: conteudoDinamico = document.querySelector('#conteudo-dinamico')
}

function constroiMenu(){
    const listaSistema = document.querySelector('#lista-menu');
    listaSistema.innerHTML = '';
    Object.entries(parametros.opcoesMenu).forEach(([idObj, opcao])=>{
        const elementoLista = document.createElement('li');
        const linkLista = document.createElement('a');
        linkLista.id = idObj;
        elementoLista.appendChild(linkLista);
        linkLista.href = '#';
        linkLista.textContent = opcao.texto;
        listaSistema.appendChild(elementoLista);
    })
};

function inicioPagina(){
    return
};

function consultaVenda(){
    return
};

async function getLoja(){
    return
};

async function getCaixa(){
    return
};

function reprocessaVenda(){
    // constroiFormulario('reprocessar-vendas')
    return
};

function cadFinalizadora(){
    return
};

function manipulaEventos(){
    document.querySelector('body').addEventListener('click', (e) => {
        const link = e.target.closest('a');
        const menuLateral = document.querySelector('#menu-lateral');
        if(e.target.closest('#btn-menu')){
            console.log('clicou')
            menuLateral.classList.toggle('aberto');
        }
        if (!link) return;
        const opcao = parametros.opcoesMenu[link.id]
        if (!opcao) return;
        if(link && opcao){
            renderizaTela(opcao);
            document.querySelector('#menu-lateral').classList.remove('aberto');
        };
        
    });
};

function renderizaTela(opcao){
    parametros.conteudoDinamico.innerHTML = '';
    if(opcao.tipo === 'inicio'){
        inicioPagina();
    }
    if (opcao.tipo === 'formulario'){
        constroiFormulario(opcao);
    }
}    

function constroiFormulario(opcao){
    const titulo = document.createElement('h2');
    titulo.textContent = opcao.texto;
    titulo.className = 'sub-titulo';
    parametros.conteudoDinamico.appendChild(titulo);

    const form = document.createElement('form');
    parametros.conteudoDinamico.appendChild(form);

    if(opcao.usaLoja) criaComboLoja(form);
    if(opcao.usaCaixa) criaComboCaixa(form);
    if(opcao.usaData) criaCampoData(form);

    criaBotaoConsulta(form);
}

function criaComboLoja(form){
    const txtEscolherLoja = document.createElement('div');
    txtEscolherLoja.textContent = 'Selecione uma Loja: '
    form.appendChild(txtEscolherLoja);

    const comboBoxLoja = document.createElement('select');
    comboBoxLoja.id = 'selecao-loja';

    //daqui pra baixo, é apenas para teste de visualização
    const itensComboLoja = document.createElement('option');
    itensComboLoja.textContent = '1 - LOJA TESTE';
    comboBoxLoja.appendChild(itensComboLoja);
    /*TESTE ACABA AQUI*/

    form.appendChild(comboBoxLoja);

    getLoja(comboBoxLoja)

}

function criaComboCaixa(form){
    const txtEscolherPDV = document.createElement('div');
    txtEscolherPDV.textContent = 'Selecione um PDV: '
    form.appendChild(txtEscolherPDV);

    const comboBoxPDV = document.createElement('select');
    comboBoxPDV.id = 'selecao-pdv';

    const txtNumPDV = document.createElement('label');
    txtNumPDV.textContent = 'N° PDV: '
    form.appendChild(txtNumPDV);

    //daqui pra baixo, é apenas para teste de visualização
    const itensComboPDV = document.createElement('option');
    itensComboPDV.textContent = '1';
    comboBoxPDV.appendChild(itensComboPDV);
    /*TESTE ACABA AQUI*/

    form.appendChild(comboBoxPDV);
    getCaixa(comboBoxPDV);

}

function criaCampoData(form){
    const containerDatas = document.createElement('div');
    containerDatas.id = 'container-datas';
    const dataInicial = document.createElement('input');
    dataInicial.type = 'date';
    dataInicial.name = 'data-inicial';
    dataInicial.id = 'data-inicial';
    const descrDataInicial = document.createElement('div');
    descrDataInicial.textContent = 'Data Inicial:'
    const dataFinal = document.createElement('input');
    dataFinal.type = 'date';
    dataFinal.name = 'data-final';
    dataFinal.id = 'data-final';
    const descrDataFinal = document.createElement('div');
    descrDataFinal.textContent = 'Data Final:';

    containerDatas.appendChild(descrDataInicial);
    containerDatas.appendChild(dataInicial);
    containerDatas.appendChild(descrDataFinal);
    containerDatas.appendChild(dataFinal);

    form.appendChild(containerDatas);    

}

function criaBotaoConsulta(form){
    const botaoConsulta = document.createElement('input');
    botaoConsulta.type = 'button';
    botaoConsulta.setAttribute('value', 'Consultar');
    botaoConsulta.id = 'consultar-vendas';
    botaoConsulta.className = 'botao';

    form.appendChild(botaoConsulta);
}

function inicio(){
    constroiMenu();
    inicioPagina();
    manipulaEventos();
};

inicio();