import { Pencil } from 'lucide-react';
import './itemLista.css';

function ItemLista({usuario, aoEditar}){

    return(
        <tr className="user-table" >
            <th>
                <i class="fa-solid fa-circle-user" style={{fontSize:'2em'}} ></i>
                
                <div className="bloco-table" >
                    <p className="user-nome" >{usuario.nome}</p>
                    <p className="user-email" >{usuario.email}</p>
                </div>
            </th>
            <td>{usuario.perfil}</td>
            <td>{usuario.status}</td>
            <td><button onClick={()=> aoEditar(usuario)}> <Pencil /> </button></td>
        </tr>
    );
};

export default ItemLista;