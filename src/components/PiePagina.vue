<template>
  <footer class="pie-pagina">
    <div class="contenedor-footer">
      
      <div class="columna">
        <h3>Librería Vue</h3>
        <p>Tu rincón literario digital favorito. Explora, descubre y viaja a través de nuestras estanterías virtuales.</p>
      </div>

      <div class="columna">
        <h3>Horarios de Atención</h3>
        <p>📅 Lunes a Viernes: 09:00 - 19:00</p>
        <p>🕒 Sábados: 10:00 - 14:00</p>
      </div>

      <div class="columna">
        <h3>Nuestras Sucursales</h3>
        <p>📍 <strong>Sucursal Barrio La Palma</strong> Cosmopolitan 1420</p>
        <p>📍 <strong>Sucursal Centro:</strong> Av. Brasil 2530</p>
        <p class="nota-envio">📦 Retiros online disponibles en ambas tiendas sin costo.</p>
      </div>

    </div>
  </footer>
</template>

<style scoped>
.pie-pagina {
  background-color: #1e293b; 
  color: #94a3b8;
  padding: 40px 20px;
  margin-top: 30px;
}

.contenedor-footer {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 30px;
  max-width: 1000px;
  margin: 0 auto;
}

.columna {
  flex: 1;
  min-width: 220px;
}

.columna h3 {
  color: #ffffff; 
  font-size: 1.1rem;
  margin-bottom: 15px;
  border-bottom: 2px solid #3b82f6;
  padding-bottom: 5px;
  display: inline-block;
}

.columna p {
  font-size: 0.9rem;
  line-height: 1.6;
  margin: 6px 0;
}

.nota-envio {
  margin-top: 15px !important;
  font-size: 0.85rem !important;
  color: #3b82f6;
  font-weight: 500;
}
</style>