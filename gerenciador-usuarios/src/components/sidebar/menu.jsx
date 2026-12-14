import { NavLink } from 'react-router';
import { DiagramFlowHorizontal, Handshake, LayoutGrid, Users } from 'lucide-react';
import './menu.css'

function Sidebar(){

    return(
        <nav className='sidebar' >
            <div className='container-sidebar-title' >
                <p>ESPAÇO DE TRABALHO</p>
                <hr />
            </div>

            <NavLink to="/" > <LayoutGrid className='sidebar-icon' /> Visão Geral</NavLink>
            <NavLink to="/usuarios" > <Users className='sidebar-icon' /> Usuários </NavLink>
            <NavLink to="/projetos" > <DiagramFlowHorizontal className='sidebar-icon' /> Projetos </NavLink>
            <NavLink to="/ajuda" ><Handshake className='sidebar-icon' /> Ajuda </NavLink>
        </nav>
    )
};

export default Sidebar;