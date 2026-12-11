import { useState } from "react";
import './formUser.css';

function FormUser({ usuario }){

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [cargo, setCargo] = useState('');

    const handleSubmit = (event) => {

        event.preventDefault(); // impede que a pagina carregue //
        usuario({nome, email, cargo}); // passa as informações do formulario pra fora //

        setNome('');
        setCargo('');
        setEmail('');
    };

    return(
        <div className="container-form" >
            <h2>Criar Usuario</h2>

            <form onSubmit={handleSubmit} >

            <input onChange={(e)=> setNome(e.target.value)} value={nome} type="text" placeholder='Nome...' required maxLength={15} />
            <input onChange={(e)=> setEmail(e.target.value)} value={email} type="email" placeholder='Email...' required />
            <input onChange={(e)=> setCargo(e.target.value)} value={cargo} type="text" placeholder='Cargo...' required />

            <button type="submit" >Enviar</button>

            </form>
        </div>
    );
};

export default FormUser;