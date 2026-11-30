import axios from "axios";
import { useEffect, useState } from "react";
import { Livro } from "../../models/Livro";
import { Link } from "react-router-dom";

function ListarLivros() {

    const [livros, setlivros] = useState<Livro[]>([]);

    useEffect(() => {
        listarLivrosApi();
    }, []);


    async function listarLivrosApi() { 
        try {
            const resposta = await axios.get<Livro[]>("http://localhost:5073/api/livros/listar");
            setlivros(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    async function deletarLivro(id : number) {
       try {
            const resposta = await axios.delete(`http://localhost:5073/api/livros/excluir/${id}`);
            listarLivrosApi(); // Atualiza a lista após a exclusão
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <h1>Listar Livros</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nome</th>
                        <th>Autor</th>
                        <th>Criado Em</th>
                        <th>Deletar</th>
                        <th>Alterar</th>
                    </tr>
                </thead>
                <tbody>
                    {livros.map(livro => (
                        <tr key={livro.id}>
                            <td>{livro.id}</td>
                            <td>{livro.nome}</td>
                            <td>{livro.autor}</td>
                            <td>{livro.criadoEm}</td>
                            <td>
                                <button onClick={() => deletarLivro(livro.id!)}>
                                    Deletar
                                </button>
                            </td>
                            <td>
                                <Link to={`/livro/alterar/${livro.id}`}>Alterar</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

    );
}

export default ListarLivros;