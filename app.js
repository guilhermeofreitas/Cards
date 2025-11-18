// --- ATIVIDADE INDIVIDUAL (app.js) ---

// PASSO 1: "Importar" o hook useState
// "Puxe" o useState de dentro do objeto React (use a desestruturação).
const { useState } = React;


// --- COMPONENTE "Dado" ---
// PASSO 2: Criar o componente
// Crie uma função chamada 'Dado' (Lembre-se da letra maiúscula!)
function Dado() {
    
    // PASSO 3: Criar a variável de estado
    // Use o hook useState para criar um estado chamado 'face'
    // e a função para atualizá-lo, 'setFace'.
    // O valor inicial do estado deve ser 1.
    const [face, setFace] = useState(1);

    // PASSO 4: Criar a função de clique
    // Crie uma função chamada 'girarDado'.
    function girarDado() {
        // PASSO 5: Dentro de 'girarDado', crie a lógica do dado
        // Gere um número aleatório entre 1 e 6. (Use Math.random)
        const novoValor = Math.floor(Math.random() * 6) + 1;
        
        // PASSO 6: Atualize o estado
        // Use a função 'setFace' para guardar o novo número no estado.
        setFace(novoValor);
    }

    // PASSO 7: Retornar o JSX
    // O componente deve retornar o HTML (JSX).
    return (
        // Crie a <div> principal com a className "dado-container".
        <div className="dado-container">
            
            {/* PASSO 8: Exibir o estado
              Crie a <div> com a className "dado-face".
              Dentro dela, exiba a variável de estado 'face' (use chaves {}).
            */}
            <div className="dado-face">
                {face}
            </div>


            {/* PASSO 9: Adicionar o evento
              Crie o <button> com a className "dado-botao" e o texto "Girar Dado".
              Adicione o evento 'onClick' a ele.
              Quando clicado, ele deve chamar a FUNÇÃO 'girarDado'.
            */}
            <button className="dado-botao" onClick={girarDado}>
                Girar Dado
            </button>
        </div>
    );
}

// --- COMPONENTE PAI (APP) ---
// PASSO 10: Crie o componente 'App'
function App() {
    // PASSO 10 (continuação): O 'App' deve retornar
    return (
        // uma <div> com a className "container".
        <div className="container">
            {/* PASSO 11: Use o seu componente <Dado /> aqui */}
            <Dado />
        </div>
    );
}


// --- RENDERIZAÇÃO ---
// PASSO 12: Renderize o componente 'App' na div 'root'
// (Use ReactDOM.render)
ReactDOM.render(<App />, document.getElementById('root'));