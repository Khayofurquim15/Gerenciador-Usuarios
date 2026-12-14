import './banner.css';

function Banner(){
    return(
        <div className='banner-main' >
          
          <p className='sub-title-banner' >PAINEL ADMINISTRATIVO</p>
          <h1>Gerenciador de usuários</h1>
          <p>acompanhe sua equipe e projetos.</p>

          <div className='container-circle-1' >
            <div className='container-circle-2' >
                <div className='container-ball-1' ></div>
                  <div className='container-circle-3' ></div>                
                <div className='container-ball-2' ></div>
            </div>
          </div>

        </div>
    );
};

export default Banner;