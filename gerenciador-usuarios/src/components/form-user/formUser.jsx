import { useState } from "react";
import './formUser.css';

function FormUser({ usuario, aoCancelar }){

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [perfil, setPerfil] = useState('');
    const [status, setStatus] = useState('ativo');

    const handleSubmit = (event) => {

        event.preventDefault(); // impede que a pagina carregue //

        usuario(
            {
                id: Date.now(),
                nome,
                email,
                perfil,
                status
            }
        ); // passa as informações do formulario pra fora //

        setNome('');
        setPerfil('');
        setEmail('');
    };

    return(
        <div className="container-form" >
            <h2>Criar Usuario</h2>

            <form onSubmit={handleSubmit} >

            <input onChange={(e)=> setNome(e.target.value)} value={nome} type="text" placeholder='Nome...' required maxLength={15} />
            <input onChange={(e)=> setEmail(e.target.value)} value={email} type="email" placeholder='Email...' required />
            <input onChange={(e)=> setPerfil(e.target.value)} value={perfil} type="text" placeholder='Perfil...' required />

            <select name="status" value={status} onChange={(e)=> setStatus(e.target.value)} defaultValue={"ativo"} >
                <option value="ativo">Ativo</option>
                <option value="inativo">Inativo</option>
                <option value="pendente">Pendente</option>
            </select>

            <button type="submit" >Enviar</button>
            <button onClick={aoCancelar} >Cancelar</button>

            </form>
        </div>
    );
};

export default FormUser;