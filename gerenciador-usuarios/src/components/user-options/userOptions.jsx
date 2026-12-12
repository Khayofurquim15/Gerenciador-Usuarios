import { useEffect, useState } from 'react';
import './userOptions.css'

function UserOptions({ userOriginal, aoSalvar, aoCancelar }){

    const [formData, setFormData] = useState({...userOriginal})

    useEffect(()=>{ // Se o usuário clicar em editar outro item sem fechar este, atualiza os campos
        setFormData({ ...userOriginal });
    }, [userOriginal]);

    const lidarComMudanca = (evento) =>{
        const { name, value } = evento.target;
        setFormData({...formData, [name]: value});

    };

    const HandleSubmit = (evento) => {
        evento.preventDefault();
        aoSalvar(formData); // devolve os dados modificados
    };

    return(
        <div className="container-user-options" >

            <h2>Editar Usuario</h2>
            <form onSubmit={HandleSubmit} >
                <input name='nome' type="text" onChange={lidarComMudanca} value={formData.nome}  />
                <input name='email' type="email" onChange={lidarComMudanca} value={formData.email}  />
                <input name='perfil' type="text" onChange={lidarComMudanca} value={formData.perfil} />

                <select name='status' onChange={lidarComMudanca} value={formData.status} >
                    <option selected value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                    <option value="Pendente">Pendente</option>
                </select>

                <button type="submit" >Editar</button>
                <button onClick={aoCancelar} >Cancelar</button>
                <button>Excluir</button>
            </form>
        </div>
    );
};

export default UserOptions;