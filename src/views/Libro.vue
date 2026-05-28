<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { usarDatosAlmacen } from '@/stores/almacenLibros';

const router = useRoute()
const store = usarDatosAlmacen()
const libroEncontrado = ref(null)

for (let i = 0; i < store.libros.length; i++) {
  if (store.libros[i].isbn === router.params.isbn) {
    libroEncontrado.value = store.libros[i]
    break
  }
}
</script>

<template>
  <div class="vista-contenedor">
    <h2 class="titulo-vista">Ficha Técnica del Libro</h2>

    <div v-if="libroEncontrado" class="tarjeta-detalle">

      <div class="tarjeta-header">
        <h1 class="libro-titulo">{{ libroEncontrado.titulo }}</h1>
        <p class="libro-autor">Por <span class="autor-nombre">{{ libroEncontrado.autor }}</span></p>
      </div>

      <div class="tarjeta-info-grid">
        <div class="info-bloque">
          <span class="etiqueta">Género</span>
          <span class="valor badge-genero">{{ libroEncontrado.genero }}</span>
        </div>

        <div class="info-bloque">
          <span class="etiqueta">Editorial</span>
          <span class="valor">{{ libroEncontrado.editorial }}</span>
        </div>

        <div class="info-bloque">
          <span class="etiqueta">Año de Publicación</span>
          <span class="valor">{{ libroEncontrado.anio_publicacion }}</span>
        </div>

        <div class="info-bloque">
          <span class="etiqueta">Código ISBN</span>
          <span class="valor isbn-estilo">{{ libroEncontrado.isbn }}</span>
        </div>
      </div>

      <div class="caja-precio">
        <span class="precio-etiqueta">Precio de mercado:</span>
        <span class="precio-monto">${{ libroEncontrado.precio_uyu }} <small>UYU</small></span>
      </div>

      <div class="acciones">
        <router-link to="/listado" class="btn-volver">
          ⬅️ Volver al Catálogo
        </router-link>
      </div>

    </div>

    <div v-else class="tarjeta-cargando">
      <div class="animacion-carga"></div>
      <p>Buscando ejemplar en la estantería virtual...</p>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

.vista-contenedor {
  font-family: 'Poppins', sans-serif;
  max-width: 650px;
  margin: 40px auto;
  padding: 0 20px;
}

.titulo-vista {
  color: #1e293b;
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 20px;
  padding-left: 12px;
}


.tarjeta-detalle {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 35px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}


.tarjeta-header {
  border-bottom: 2px solid #f1f5f9;
  padding-bottom: 20px;
  margin-bottom: 25px;
}

.libro-titulo {
  color: #0f172a;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.2;
  margin: 0 0 8px 0;
}

.libro-autor {
  color: #64748b;
  font-size: 1rem;
  margin: 0;
}

.autor-nombre {
  color: #3b82f6;
  font-weight: 600;
}


.tarjeta-info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 30px;
}

.info-bloque {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.etiqueta {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #94a3b8;
  font-weight: 600;

}

.valor {
  font-size: 1.05rem;
  color: #334155;
  font-weight: 500;
}


.badge-genero {
  display: inline-block;
  background-color: #e0f2fe;
  color: #0369a1;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 0.9rem;
  font-weight: 600;
  width: fit-content;
}

.isbn-estilo {
  font-family: monospace;
  background-color: #f8fafc;
  padding: 2px 6px;
  border-radius: 4px;
  color: #475569;
}


.caja-precio {
  background-color: #f8fafc;
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  border: 1px dashed #cbd5e1;
}

.precio-etiqueta {
  color: #475569;
  font-weight: 500;
}

.precio-monto {
  font-size: 1.6rem;
  font-weight: 700;
  color: #1e293b;
}

.precio-monto small {
  font-size: 0.9rem;
  color: #64748b;
  font-weight: 400;
}


.acciones {
  text-align: center;
}

.btn-volver {
  display: inline-block;
  color: #64748b;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  padding: 10px 20px;
  border-radius: 8px;
  transition: all 0.2s ease;
  background-color: #f1f5f9;
}

.btn-volver:hover {
  color: #1e293b;
  background-color: #e2e8f0;
  transform: translateX(-4px);
}


.tarjeta-cargando {
  text-align: center;
  padding: 40px;
  color: #64748b;
}
</style>