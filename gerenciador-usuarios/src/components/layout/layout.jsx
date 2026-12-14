import './layout.css';
import Sidebar from '../sidebar/menu';
import Banner from '../banner/banner';
import { Outlet } from 'react-router';

function Layout(){

    return(
        <div className="container-layout" >

            <Sidebar />

            <header>
                <p>Gerenciador de usuários  {' > '}  Visão Geral</p>
            </header>

            <main>
                <Banner />

                <Outlet />
                
            </main>

        </div>
    )
};

export default Layout;