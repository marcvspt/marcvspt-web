// Astro completa NODE_ENV con "development" si falta. Guardar la decisión
// antes de arrancar la CLI permite distinguir ese valor de uno explícito.
process.env.ASTRO_EXPLICIT_DEVELOPMENT = String(process.env.NODE_ENV === 'development');
