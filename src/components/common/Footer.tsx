import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="relative border-t border-white/5 bg-cosmic-black/50 backdrop-blur-sm no-print">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl" aria-hidden="true">
                🌙
              </span>
              <span className="text-xl font-bold text-gradient">Eclipse</span>
            </div>
            <p className="text-white/60 text-sm max-w-sm">
              Recurso educativo interactivo sobre la Luna para estudiantes y docentes de 7.º grado.
              Funciona sin conexión y guarda el progreso en este dispositivo.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Explorar</h3>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <Link href="/lessons" className="hover:text-white transition-colors">
                  Lecciones
                </Link>
              </li>
              <li>
                <Link href="/simulation" className="hover:text-white transition-colors">
                  Simulaciones
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Mi progreso
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Para docentes</h3>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <Link href="/teacher" className="hover:text-white transition-colors">
                  Guía docente
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Acerca del proyecto
                </Link>
              </li>
              <li>
                <Link href="/about#fuentes" className="hover:text-white transition-colors">
                  Fuentes y criterios
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-2 text-sm text-white/50">
          <p>© 2026 Eclipse. Recurso educativo.</p>
          <p className="flex items-center gap-2">
            <span aria-hidden="true">❤️</span>
            Hecho para estudiantes y docentes
          </p>
        </div>
      </div>
    </footer>
  );
};
