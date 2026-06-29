import {
    db,
    collection,
    getDocs,
    updateDoc,
    deleteDoc,
    doc
} from "./firebase.js";

const ordersDiv = document.getElementById("orders");

//==============================
// CARGAR PEDIDOS
//==============================

async function cargarPedidos(){

    const snapshot = await getDocs(
        collection(db,"pedidos")
    );

    let html="";

    if(snapshot.empty){

        html="<p>No hay pedidos en cocina</p>";

    }else{

        snapshot.forEach(documento=>{

            const pedido=documento.data();

            let productos="";

            pedido.items.forEach(item=>{

                productos+=`

                <li>

                    ${item.nombre}

                    x${item.cantidad}

                    - $

                    ${(item.precio*item.cantidad).toFixed(2)}

                </li>

                `;

            });

            html+=`

            <div class="card">

                <h3>🪑 Mesa: ${pedido.mesa}</h3>

                <p><b>Mesero:</b> ${pedido.mesero}</p>

                <p><b>Tipo:</b> ${pedido.tipo}</p>

                <p><b>Estado:</b> ${pedido.status}</p>

                <ul>

                    ${productos}

                </ul>

                <h3>Total: $${pedido.total.toFixed(2)}</h3>

                ${
                    pedido.status==="pendiente"

                    ?

                    `<button onclick="marcarListo('${documento.id}')">

                        ✅ Marcar listo

                    </button>`

                    :

                    `<b style="color:#00ff99;">✔ LISTO</b>`

                }

                <button
                    class="delete"
                    onclick="eliminarPedido('${documento.id}')">

                    🗑️ Eliminar

                </button>

            </div>

            `;

        });

    }

    ordersDiv.innerHTML=html;

}
//==============================
// MARCAR COMO LISTO
//==============================

window.marcarListo = async function(id){

    try{

        await updateDoc(
            doc(db,"pedidos",id),
            {
                status:"listo"
            }
        );

        cargarPedidos();

    }catch(error){

        console.error(error);

        alert("Error al actualizar el pedido");

    }

}

//==============================
// ELIMINAR PEDIDO
//==============================

window.eliminarPedido = async function(id){

    const confirmar = confirm("¿Eliminar este pedido?");

    if(!confirmar) return;

    try{

        await deleteDoc(
            doc(db,"pedidos",id)
        );

        cargarPedidos();

    }catch(error){

        console.error(error);

        alert("Error al eliminar el pedido");

    }

}

//==============================
// ACTUALIZACIÓN AUTOMÁTICA
//==============================

setInterval(async ()=>{

    await cargarPedidos();

},2000);

//==============================
// INICIO
//==============================

cargarPedidos();