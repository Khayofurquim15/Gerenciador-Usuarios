
function ItemLista({props}){

    return(
        <tr className="user-table" >
            <th>{props.nome}</th>
            <td>{props.email}</td>
            <td>{props.cargo}</td>
        </tr>
    );
};

export default ItemLista;