import './itemLista.css';

function ItemLista({props, callOpt}){

    return(
        <tr className="user-table" >
            <th>
                <i class="fa-solid fa-circle-user" style={{fontSize:'2em'}} ></i>
                
                <div className="bloco-table" >
                    <p className="user-nome" >{props.nome}</p>
                    <p className="user-email" >{props.email}</p>
                </div>
            </th>
            <td>{props.perfil}</td>
            <td>{props.status}</td>
            <td><button onClick={callOpt}><i class="fa-solid fa-bars"></i></button></td>
        </tr>
    );
};

export default ItemLista;