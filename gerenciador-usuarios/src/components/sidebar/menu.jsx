import { NavLink } from 'react-router';
import './menu.css'

function Sidebar(){

    return(
        <nav className='sidebar' >
            <div className='container-sidebar-title' >
                <p>ESPAÇO DE TRABALHO</p>
                <hr />
            </div>

            <NavLink to="/" >Visão Geral</NavLink>
            <NavLink to="/usuarios" > <i class="fa-solid fa-people-line"></i> Usuários </NavLink>
            <NavLink to="/projetos" > <i class="fa-solid fa-diagram-project"></i> Projetos </NavLink>
            <NavLink to="/ajuda" > <i class="fa-solid fa-heart"></i> Ajuda </NavLink>
        </nav>
    )
};

export default Sidebar;