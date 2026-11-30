import { useState } from "react";
import { Livro } from "../../models/Livro";
import axios from "axios";

function SubmeterLivro() {

    const [nome, setNome] = useState("");
    const [autor, setAutor] = useState("");

    function SubmeterLivro(e : any) {
        e.preventDefault();
        EnviarLivroAPI();
    }

    async function EnviarLivroAPI() {
         const livro : Livro = {
            nome: nome,
            autor: autor,
        };

        try {
            const resposta = await axios.post("http://localhost:5073/api/livros/cadastrar", livro);
            console.log(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <h1>Cadastrar Livros</h1>
            <form onSubmit={SubmeterLivro}>
                <div>
                    <label>Nome</label>
                    <input type="text" onChange={(e) => setNome(e.target.value)} required />
                </div>
                <div>
                    <label>Autor</label>
                    <input type="text" onChange={(e) => setAutor(e.target.value)} required />
                </div>
                <button type="submit">Cadastrar</button>
            </form>
        </div >
    );
}

export default SubmeterLivro;