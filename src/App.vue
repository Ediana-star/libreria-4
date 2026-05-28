<script setup>
import { RouterLink } from 'vue-router';
import BarraNav from '@/components/BarraNav.vue';
import Cabecera from '@/components/Cabecera.vue';
import Derechos from '@/components/Derechos.vue';
import Enlaces from '@/components/Enlaces.vue';
import PiePagina from '@/components/PiePagina.vue';
</script>


<template>

    <Cabecera></Cabecera>
    <BarraNav></BarraNav>
    <router-view></router-view>
    <Enlaces></Enlaces>
    <PiePagina></PiePagina>
    <Derechos></Derechos>

</template>
<style >
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

.vista-contenedor {
    font-family: 'Poppins', sans-serif;
    max-width: 900px;
    margin: 40px auto;
    padding: 20px;
    text-align: center;
}

.subtitulo {
    color: #475569;
    font-size: 2rem;
    font-weight: 500;
    margin-bottom: 25px;
    text-align: left;
    padding-left: 10px;
}

.cuadricula-categorias {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 20px;
}

.tarjeta-categoria {
    background-color: #ffffff;
    border: 2px solid #e2e8f0;
    color: #334155;
    padding: 22px;
    border-radius: 12px;
    text-decoration: none;
    font-weight: 600;
    font-size: 1.15rem;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.tarjeta-categoria:hover {
    border-color: #3b82f6;
    color: #3b82f6;
    background-color: #f0f7ff;
    transform: translateY(-4px);
    box-shadow: 0 10px 15px -3px rgba(59, 130, 246, 0.1);
}
</style>