import './App.css'

function App() {

  return (
    <div className='container' >
      <menu>
        <a href="#">Usuarios</a>
        <a href="#">Projetos</a>
        <a href="#">Ajuda</a>

        <button>Usuario +</button>
      </menu>

      <header>
        <p>Visão Geral</p>
      </header>

      <main>

        <div className='container-main-title' >
          <h1>Gerenciador de Usuarios</h1>
          <p>acompanhe sua equipe e projetos.</p>
        </div>

        <section className='container-info' >
          <div className='all-users' >
            <p>Todos os Usuarios</p>

          </div>

          <div>
            em breve...
          </div>
        </section>

        <section className='container-list-users' >
          <div className='header-list' >
            <h2>Lista de Usuarios</h2>

            <input type="text" placeholder='Procurar usuario...' />
            <button>Procurar</button>
          </div>

          <table className='table-users' >
            <thead>
              <th>Usuario</th>
              <th>Perfil</th>
              <th>Ação</th>
            </thead>  

            <tbody>

            </tbody>
          </table>

        </section>

      </main>

    </div>
  )
}

export default App;
