let localAtual = 'biblioteca';

const locais = {
    biblioteca: {
        nome: "Biblioteca Garcez",
        descricao: "Um acervo completo com milhares de livros e espaço silencioso para estudos individuais ou em grupo.",
        acao: "📖 Você pegou um livro de suspense para ler no canto da leitura."
    },
    quadra: {
        nome: "Quadra Poliesportiva",
        descricao: "Espaço coberto ideal para a prática de futebol, basquete, vôlei e eventos da escola.",
        acao: "⚽ Você marcou um gol incrível durante a aula de Educação Física!"
    },
    informatica: {
        nome: "Laboratório de Informática",
        descricao: "Equipado com computadores modernos para aulas de programação, pesquisa e tecnologia.",
        acao: "💻 Você desenvolveu um código em JavaScript com sucesso!"
    }
};

function selecionarAmbiente(chave) {
    localAtual = chave;
    document.getElementById('nome-lugar').innerText = locais[chave].nome;
    document.getElementById('detalhe-lugar').innerText = locais[chave].descricao;
    document.getElementById('resultado-acao').innerText = "";
}

function executarAcao() {
    document.getElementById('resultado-acao').innerText = locais[localAtual].acao;
}