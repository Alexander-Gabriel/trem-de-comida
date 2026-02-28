let carrinho = [];
let total = 0;

// 1. Função para adicionar itens
function adicionarAoCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    total += preco;
    atualizarInterface();
}

// 2. Função para atualizar a lista na tela
function atualizarInterface() {
    const listaElemento = document.getElementById('lista-carrinho');
    const totalElemento = document.getElementById('valor-total');
    
    listaElemento.innerHTML = "";
    
    if (carrinho.length === 0) {
        listaElemento.innerHTML = '<li class="vazio">Sua sacola está vazia</li>';
    } else {
        carrinho.forEach((item) => {
            const li = document.createElement('li');
            li.innerHTML = `<span>${item.nome}</span> <span>R$ ${item.preco.toFixed(2).replace('.', ',')}</span>`;
            listaElemento.appendChild(li);
        });
    }
    totalElemento.innerText = total.toFixed(2).replace('.', ',');
}

// 3. Máscara de CEP
function mascaraCEP(input) {
    let valor = input.value.replace(/\D/g, "");
    if (valor.length > 5) {
        valor = valor.replace(/^(\d{5})(\d)/, "$1-$2");
    }
    input.value = valor;
}

// 4. Finalizar Pedido (WhatsApp)
function finalizarPedido() {
    const nome = document.getElementById('nome').value;
    const endereco = document.getElementById('endereco').value;
    const cep = document.getElementById('cep').value;

    if (carrinho.length === 0) {
        alert("Sua sacola está vazia! Adicione um prato primeiro. 😊");
        return;
    }
    
    if (!nome || !endereco || !cep) {
        alert("Por favor, preencha todos os dados de entrega.");
        document.getElementById('sacola').scrollIntoView({ behavior: 'smooth' });
        return;
    }

    const seuNumero = "5531986008894"; 
    
    let mensagemItens = "";
    carrinho.forEach(item => {
        mensagemItens += `- ${item.nome}: R$ ${item.preco.toFixed(2)}\n`;
    });

    const textoFinal = 
        `*NOVO PEDIDO - SABOR & ARTE*\n` +
        `------------------------------\n` +
        `*CLIENTE:* ${nome}\n` +
        `*ENDEREÇO:* ${endereco}\n` +
        `*CEP:* ${cep}\n` +
        `------------------------------\n` +
        `*ITENS:*\n${mensagemItens}\n` +
        `*TOTAL: R$ ${total.toFixed(2)}*`;

    window.open(`https://wa.me/${seuNumero}?text=${encodeURIComponent(textoFinal)}`, "_blank");
}