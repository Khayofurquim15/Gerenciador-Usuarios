import './App.css'
import ItemLista from '../components/itemLista';
import { useEffect, useState } from 'react';
import FormUser from '../components/formUser';

function App() {

  let [listaUsuarios, setListaUsuarios] = useState([]);

  const [mostrarForm, setMostrarForm] = useState(false);

  const receberDadosForm = (dados) => { // recebe os valores do form atraves de uma função //

    const novaLista = [...listaUsuarios];
    novaLista.push(dados);
    setListaUsuarios(novaLista); // adiciona no array //

    setMostrarForm(false); // remove o formulario //
  };

  useEffect(()=> { // garante q vai mostar array atualizado no console //
    console.log(listaUsuarios);

  }, [listaUsuarios]);

  return (
    <div className='container' >
      <menu>
        <a href="#"> <i class="fa-solid fa-people-line"></i> Usuarios</a>
        <a href="#"> <i class="fa-solid fa-diagram-project"></i> Projetos</a>
        <a href="#"> <i class="fa-solid fa-heart"></i> Ajuda</a>

        <button onClick={()=> setMostrarForm(!mostrarForm)} >Novo usuario +</button> {/* inverte o valor quando clica no botao */}
      </menu>

      <header>
        <p>Gerenciador de usuarios  {' > '}  Visão Geral</p>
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
        </section> {/* FIM DA SECTION */}

        <section className='container-list-users' >

          <div className='header-list' >
            <h2>Lista de Usuarios</h2>

            <input type="text" placeholder='Procurar usuario...' />
            <button>Procurar</button>
          </div>

          {listaUsuarios.length > 0? <table className='table-users' >

            <thead>
              <tr>
                  <th>Usuario</th>
                  <th>Perfil</th>
                  <th>Ação</th>    
              </tr>

            </thead>  

            <tbody>

              {listaUsuarios.map((user, index)=> (
                  <ItemLista key={index} props={user} />
              ))}

            </tbody>

          </table>: <p>Nenhum usuario ainda...</p> }

        </section> {/* FIM DA SECTION */}

      </main>

      <div>
        {mostrarForm && ( /* renderiza o form por uma condicional */
          <FormUser usuario={receberDadosForm} /> 
        )}
      </div>

    </div>
  )
}

export default App;
