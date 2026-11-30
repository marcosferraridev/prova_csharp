import React from 'react';
import ListarChamado from './components/chamado/ListarChamado';
import CadastrarChamado from './components/chamado/CadastrarChamado';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import AlterarChamado from './components/chamado/AlterarChamado';

function App() {
  return (
   <BrowserRouter>
            <div className="App">
                <nav>
                    <ul>
                        <li>
                            <Link to="/">Lista de Chamados</Link>
                        </li>
                        <li>
                            <Link to="/chamado/cadastrar">Cadastrar Chamado</Link>
                        </li>
                    </ul>
                </nav>
                <Routes>
                    <Route path="/" element={<ListarChamado />} />
                    <Route path="/chamado/cadastrar" element={<CadastrarChamado />} />
                    <Route path="/chamado/alterar/:id" element={<AlterarChamado />} />
                </Routes>
            </div>
        </BrowserRouter>
  );
}

export default App;
