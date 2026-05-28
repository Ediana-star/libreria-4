<script setup>
import { useRoute } from 'vue-router';
import { usarDatosAlmacen } from '@/stores/almacenLibros';

const route = useRoute()
const store = usarDatosAlmacen()
</script>

<template>
    <div class="vista-contenedor">

        <div class="encabezado-categoria">
            <h2 class="titulo-vista">Categoría literaria:</h2>
            <span class="badge-genero-principal">{{ route.params.nombreGenero }}</span>
        </div>

        <div class="lista-tarjetas-mini">
            <template v-for="libro in store.libros" :key="libro.isbn">
                <div v-if="libro.genero === route.params.nombreGenero" class="tarjeta-libro-mini">
                    <div class="bloque-info">
                        <h3 class="libro-titulo">{{ libro.titulo }}</h3>
                        <p class="libro-autor">Por: <span class="autor-nombre">{{ libro.autor }}</span></p>
                    </div>
                    <div class="bloque-accion">
                        <router-link :to="`/libro/${libro.isbn}`" class="btn-ficha">
                            Ver Ficha
                        </router-link>
                    </div>

                </div>
            </template>

        </div>

    </div>

</template>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

.vista-contenedor {
    font-family: 'Poppins', sans-serif;
    max-width: 700px;
    margin: 40px auto;
    padding: 0 20px;
}

.encabezado-categoria {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 30px;
    padding-left: 12px;
}

.titulo-vista {
    color: #1e293b;
    font-size: 1.5rem;
    font-weight: 700;
    margin: 0;
}

.badge-genero-principal {
    background-color: #e0f2fe;
    color: #0369a1;
    padding: 6px 16px;
    border-radius: 20px;
    font-size: 0.95rem;
    font-weight: 600;
}


.lista-tarjetas-mini {
    display: flex;
    flex-direction: column;
    gap: 14px;
}


.tarjeta-libro-mini {
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 18px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
    transition: all 0.2s ease;
}


.tarjeta-libro-mini:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    border-color: #cbd5e1;
}

.libro-titulo {
    color: #0f172a;
    font-size: 1.1rem;
    font-weight: 600;
    margin: 0 0 4px 0;
}

.libro-autor {
    color: #64748b;
    font-size: 0.88rem;
    margin: 0;
}

.autor-nombre {
    color: #475569;
    font-weight: 500;
}


.btn-ficha {
    display: inline-block;
    background-color: #3b82f6;
    color: white;
    text-decoration: none;
    padding: 8px 16px;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 600;
    transition: background-color 0.2s ease;
}

.btn-ficha:hover {
    background-color: #2563eb;
}


.navegacion-inferior {
    margin-top: 35px;
    display: flex;
    justify-content: center;
    gap: 15px;
}

.btn-navegacion {
    display: inline-block;
    background-color: #f1f5f9;
    color: #475569;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    padding: 10px 18px;
    border-radius: 8px;
    transition: all 0.2s ease;
}

.btn-navegacion:hover {
    background-color: #e2e8f0;
    color: #1e293b;
}
</style>
