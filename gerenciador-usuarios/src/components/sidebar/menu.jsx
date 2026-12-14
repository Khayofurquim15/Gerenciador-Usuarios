import { NavLink } from 'react-router';
import { DiagramFlowHorizontal, Handshake, LayoutGrid, Menu, Users } from 'lucide-react';
import './menu.css';
import { useEffect, useState } from 'react';

function Sidebar(){

    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(()=> { // roda assim q aparece na tela //

        const checkSize = ()=>{// verfica o tamanho da tela //
            setIsMobile(window.innerWidth < 760); // se for grande é true se não é false //
        };
        checkSize(); // executa ao montar componente

        window.addEventListener("resize", checkSize)// vigia toda vez q a tela mudar
        return ()=> window.removeEventListener("resize", checkSize);
        // se sair da pagina o evento é descartado //
    }, []);

    return(
        <nav className='sidebar' >

            {isMobile? ( // Se for mobile (telas pequenas) //
                <>
                    <button className='burger-button' onClick={()=> setIsOpen(!isOpen)} > <Menu /> </button>

                    {isOpen && ( // Menu esta aberto ou não //

                        <div className='sidebar-mobile' >

                            <NavLink to="/" > <LayoutGrid className='sidebar-icon' /> Visão Geral</NavLink>
                            <NavLink to="/usuarios" > <Users className='sidebar-icon' /> Usuários </NavLink>
                            <NavLink to="/projetos" > <DiagramFlowHorizontal className='sidebar-icon' /> Projetos </NavLink>
                            <NavLink to="/ajuda" ><Handshake className='sidebar-icon' /> Ajuda </NavLink>           

                        </div>

                    )}
                </>

                ) : (
                // Se não for mobile, volta ao original //
                <>
                    <div className='container-sidebar-title' >
                        <p>ESPAÇO DE TRABALHO</p>
                        <hr />
                    </div>

                    <NavLink to="/" > <LayoutGrid className='sidebar-icon' /> Visão Geral</NavLink>
                    <NavLink to="/usuarios" > <Users className='sidebar-icon' /> Usuários </NavLink>
                    <NavLink to="/projetos" > <DiagramFlowHorizontal className='sidebar-icon' /> Projetos </NavLink>
                    <NavLink to="/ajuda" ><Handshake className='sidebar-icon' /> Ajuda </NavLink>
                </>

            )}

        </nav>
    )
};

export default Sidebar;