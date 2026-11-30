import { useState } from "react";
import { Chamado } from "../../models/Chamado";
import axios from "axios";

function SubmeterChamado() {

    const [descricao, setDescricao] = useState("");
    const [status, setStatus] = useState("Aberto");

    function SubmeterLivro(e : any) {
        e.preventDefault();
        EnviarChamadoAPI();
    }

    async function EnviarChamadoAPI() {
         const chamado : Chamado = {
            descricao : descricao,
            status : status

            
        };

        try {
            const resposta = await axios.post("http://localhost:5073/api/chamado/cadastrar", chamado);
            console.log(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <h1>Cadastrar Chamados</h1>
            <form onSubmit={SubmeterChamado}>
                <div>
                    <label>Nome</label>
                    <input type="text" onChange={(e) => setDescricao(e.target.value)} required />
                </div>
                <div>
                    <label>Autor</label>
                    <input type="text" onChange={(e) => setStatus(e.target.value)} required />
                </div>
                <button type="submit">Cadastrar</button>
            </form>
        </div >
    );
}

export default SubmeterChamado;