import { useState } from "react";
export default function Perfil() {
 const teste = {nome: "StarPlatinum", email: "oraora@gamil", tipo: "Administrador" , id: 12345}

    return(
        <main>
          <h2>Seu Perfil</h2>
          <div className="profile">
             <p className="topics">Nome: {teste.nome}</p>
             <p className="topics">Email: {teste.email}</p>
             <p className="topics">Tipo: {teste.tipo}</p>
             <p className="topics">Id: {teste.id}</p>
          </div>
             <button>Editar Perfil</button>
        </main>
    )
}
