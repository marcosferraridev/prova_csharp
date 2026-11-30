import { useEffect, useState } from "react";
import { Chamado } from "../../models/Chamado";
import axios from "axios";
import { useParams } from "react-router-dom";

function AlterarChamado() {

    const [descricao, setDescricao] = useState("");
    const [status, setStatus] = useState("");
    const { id } = useParams();

    useEffect(() => {
        buscarChamadoIdAPI(Number(id));
        
    }, [])

    async function buscarChamadoIdAPI(id : number) {
        try {
            const resposta = await axios.get<Chamado>(`http://localhost:5073/api/chamado/buscar/${id}`);
            setDescricao(resposta.data.descricao);
        } catch (error) {
            console.log(error);
        }
    }

    function SubmeterChamado(e : any) {
        e.preventDefault();
        EnviarChamadoAPI();
    }

    async function EnviarChamadoAPI() {
         const chamado : Chamado = {
            descricao : descricao,
            status : status
        };

        try {
            const resposta = await axios.put(`http://localhost:5073/api/chamado/alterar/${id}`, chamado);
            console.log(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <h1>Alterar Livro</h1>
            <form onSubmit={SubmeterChamado}>
                <div>
                    <label>Nome</label>
                    <input type="text" value={descricao} onChange={(e) => setDescricao(e.target.value)} required />
                </div>
                <div>
                    <label>Autor</label>
                    <input type="text" value={status} onChange={(e) => setStatus(e.target.value)} required />
                </div>
                <button type="submit">Salvar</button>
            </form>
        </div >
    );
}

export default AlterarChamado;