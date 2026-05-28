<template>
  <nav class="barra-navegacion">
    <router-link to="/" class="enlace-nav">🏠 Inicio</router-link>
    <router-link to="/listado" class="enlace-nav">📚 Catálogo Completo</router-link>
  </nav>
</template>

<style scoped>
.barra-navegacion {
  background-color: #f1f5f9;
  padding: 12px;
  display: flex;
  justify-content: center;
  gap: 30px;
  border-bottom: 1px solid #e2e8f0;
}

.enlace-nav {
  color: #475569;
  text-decoration: none;
  font-weight: bold;
  font-size: 1.5rem;
  transition: color 0.2s;
}

.enlace-nav:hover {
  color: #3b82f6; 
}

.router-link-exact-active {
  color: #3b82f6;
  border-bottom: 2px solid #3b82f6;
}
</style>