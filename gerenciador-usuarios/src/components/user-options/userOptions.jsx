import './userOptions.css'

function UserOptions(){

    const HandleSubmit = (evento) => {
        evento.preventDefault();
    };

    return(
        <div className="container-user-options" >

            <h2>Editar Usuario</h2>
            <form onSubmit={HandleSubmit} >
                <input type="text"/>
                <input type="email"  />
                <input type="text" />

                <select>
                    <option selected value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                    <option value="Pendente">Pendente</option>
                </select>

                <button type="submit" >Editar</button>
                <button>Cancelar</button>
                <button>Excluir</button>
            </form>
        </div>
    );
};

export default UserOptions;