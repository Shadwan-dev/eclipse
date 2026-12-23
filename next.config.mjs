/** @type {import('next').NextConfig} */
const nextConfig = {
  // La aplicación es completamente estática: el progreso vive en el navegador
  // y no hay servicios del servidor. Esto permite distribuirla en escuelas sin
  // conexión a Internet a partir de la carpeta `out/`.
  output: 'export',
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
