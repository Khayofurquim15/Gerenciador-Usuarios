import './App.css';
import './screen.css';
import ItemLista from '../../components/user-item/itemLista';
import { useEffect, useState } from 'react';
import FormUser from '../../components/form-user/formUser';
import UserOptions from '../../components/user-options/userOptions';
import { Link } from 'react-router';

function App() {

  let [listaUsuarios, setListaUsuarios] = useState(()=> { // tudo executado dentro do array

    try{// forma segura de lidar com erros //

      const dados = localStorage.getItem("usuarios");

      if(dados && dados !== "undefined"){ // verifica se existe e se não é string undefined //
        return JSON.parse(dados); // então puxa os usuarios salvos //
      }
    }catch(erro){
      console.error('LocalStore não lido ', erro) // mostra o determinado erro no console //
    }
    return []; // retorno padrão caso de erro ou não
    
  });

  useEffect(()=> { // salva sempre que um usuario muda //

    if(listaUsuarios !== undefined){ // evita salvar sem nada //
      localStorage.setItem("usuarios", JSON.stringify(listaUsuarios));
    }
  },[listaUsuarios]);

  let [listaProjetos, setListaProjetos] = useState([]);

  const [mostrarForm, setMostrarForm] = useState(false);

  const [usuarioEdicao, setUsuarioEdicao] = useState(null);

  const [userProcurado, setUserProcurado] = useState('');
  const [userFiltrado, setUserFiltrado] = useState('');

  const atualizarUsuario = (usuarioAtualizado) => { 
      setListaUsuarios(listaUsuarios.map(user => user.id === usuarioAtualizado.id ? usuarioAtualizado : user)); // salva o usuario editado //

      setUsuarioEdicao(null);
  }

  const receberDadosForm = (dados) => { // recebe os valores do form atraves de uma função //

    const novaLista = [...listaUsuarios];
    novaLista.push(dados);
    setListaUsuarios(novaLista); // adiciona no array //

    setMostrarForm(false); // remove o formulario //
  };

  useEffect(()=> { // garante q vai mostar array atualizado no console //
    console.log(listaUsuarios);

  }, [listaUsuarios]);

  const excluirUsuario = (usuarioID) =>{ // remove o usuario pelo id //

    setListaUsuarios(listaUsuarios.filter(user => user.id !== usuarioID));
    setUsuarioEdicao(null);
  };

  const procurarUsuario = ()=> {
    setUserFiltrado(userProcurado.trim()); // salva e remove os espaços nas pontas //
  }

  const limparBusca = ()=> { // volta a mostrar a lista toda //
    setUserFiltrado('');
    setUserProcurado('');
  }

  const listaFiltrada = listaUsuarios.filter((user)=> {
    if(!userFiltrado) return true; // se estiver vazio mostra todos //

    return user.nome.toLowerCase().includes(userFiltrado.toLowerCase()); // garante que as letras estejam minusculas em ambos //
  });

  return (
    <div className='container' >

      <menu>
        <Link to="/usuarios" ><i class="fa-solid fa-people-line"></i> Usuários</Link>
        <a href="#"> <i class="fa-solid fa-diagram-project"></i> Projetos</a>
        <a href="#"> <i class="fa-solid fa-heart"></i> Ajuda</a>

        <button className='button-new-user' onClick={()=> setMostrarForm(!mostrarForm)} >Novo usuario +</button> {/* inverte o valor quando clica no botao */}

        <div className='container-adicionais' >
          <p>ESPAÇO DE TRABALHO</p>
          <hr />
        </div>        

      </menu>

      <header>
        <p>Gerenciador de usuários  {' > '}  Visão Geral</p>
      </header>

      <main>

        <div className='container-main-title' >
          <p className='sub-title' >PAINEL ADMINISTRATIVO</p>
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

        <section className='container-info' >

          <div className='container-all-users'>

            <div className='user-icon' >
              <i class="fa-solid fa-user"></i>
            </div>

            <div>
              <p className='all-users' >Total de usuários</p>
              {listaUsuarios.length}
            </div>
            
          </div>

          <div className='container-all-projects' >

            <div className='project-icon' ><i class="fa-solid fa-diagram-project"></i></div>

            <div>
              <p className='all-projects' >Total de projetos</p>
              {listaProjetos.length}
            </div>

          </div>

          <div className='container-users-clock' >

            <div className='clock-icon'><i class="fa-solid fa-user-clock"></i></div>

            <div>
              <p className='all-clock' >Usuarios pendentes</p>
              {listaUsuarios.filter(user => user.status == 'pendente').length}
            </div>
            
          </div>

        </section> {/* FIM DA SECTION */}

        <section className='container-list-users' >

          <div className='header-list' >

            <div className='container-header-list' >
              <h2>Lista de Usuários</h2>
              <button className='button-new-user' onClick={()=> setMostrarForm(!mostrarForm)} >Novo usuario +</button>
            </div>
            
            <input onChange={(e)=> setUserProcurado(e.target.value)} value={userProcurado} type="text" placeholder='Procurar usuario pelo nome...' />

            <button onClick={procurarUsuario} >
               <i class="fa-solid fa-magnifying-glass"></i> 
               <p className='text-procurar' >Procurar</p> 
            </button>

            <button onClick={limparBusca} >
              Limpar
            </button>

          </div>

          <table className='table-users' >

            <thead>
              <tr>
                  <th scope='col' style={{textAlign:'left'}} >Usuário</th>
                  <th scope='col' >Perfil</th>
                  <th scope='col' >Status</th>
                  <th scope='col' >Ação</th>    
              </tr>

            </thead>  

            {listaUsuarios.length > 0? <tbody>

              {listaFiltrada.map((user)=> (
                  <ItemLista
                    key={user.id}
                    usuario={user}
                    aoEditar={setUsuarioEdicao}
                  />
              ))}

            </tbody>: <tbody><tr><td colSpan={4} className='text-condicional' >Nenhum usuario ainda...</td></tr></tbody> }

          </table>

        </section> {/* FIM DA SECTION */}

      </main>

      <div>
        {mostrarForm && ( /* renderiza o form por uma condicional */
          <FormUser usuario={receberDadosForm} /> 
        )}
      </div>

      <div>
        {usuarioEdicao && ( // se não possui dados, não aperece
          <UserOptions
            userOriginal={usuarioEdicao}
            aoSalvar={atualizarUsuario}
            aoCancelar={()=> setUsuarioEdicao(null)}
            aoExcluir={excluirUsuario}
          />)}
      </div>

    </div> // fim do container //
  );
};

export default App;
