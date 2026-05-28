<script setup>
import { usarDatosAlmacen } from '@/stores/almacenLibros';
const store = usarDatosAlmacen()

</script>

<template>
    <div class="vista-contenedor">
        <h2 class="titulo-listado">Listado de todos los libros</h2>

        <div class="tabla-responsiva">

            <table class="tabla-libros">
                <thead>
                    <tr>
                        <th>Título</th>
                        <th>Autor</th>
                        <th>Género</th>
                        <th class="columna-accion">Acción</th>
                    </tr>
                </thead>

                <tbody>
                    <tr v-for="libro in store.libros" :key="libro.isbn" class="fila-libro">
                        <td class="celda-titulo">{{ libro.titulo }}</td>
                        <td>{{ libro.autor }}</td>
                        <td>
                            <span>{{ libro.genero }}</span>
                        </td>
                        <td class="columna-accion">
                            <router-link :to="`/libro/${libro.isbn}`" class="btn-detalles">
                                Ver Detalles
                            </router-link>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');



.titulo-listado {
    color: #1e293b;
    font-size: 1.8rem;
    font-weight: 700;
    margin-bottom: 25px;
    text-align: left;
    padding-left: 12px;
}


.tabla-responsiva {
    overflow-x: auto;
    background-color: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    border: 1px solid #e2e8f0;
}

.tabla-libros {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
    font-size: 0.95rem;
}


.tabla-libros thead tr {
    background-color: #1e293b;
    color: #ffffff;
    font-weight: 600;
}

.tabla-libros th,
.tabla-libros td {
    padding: 16px 20px;
}


.tabla-libros tbody tr {
    border-bottom: 1px solid #f1f5f9;
    transition: background-color 0.2s ease;
}


.tabla-libros tbody tr:hover {
    background-color: #f8fafc;
}

.celda-titulo {
    font-weight: 600;
    color: #0f172a;
}


.etiqueta-genero {
    background-color: #e0f2fe;
    color: #0369a1;
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 500;
}


.columna-accion {
    text-align: center;
}


.btn-detalles {
    display: inline-block;
    background-color: #ef4444;
    color: white;
    text-decoration: none;
    padding: 8px 16px;
    border-radius: 6px;
    font-size: 0.85rem;
    font-weight: 600;
    transition: all 0.2s ease;
}

.btn-detalles:hover {
    background-color: #dc2626;
    transform: scale(1.05);
}
</style>