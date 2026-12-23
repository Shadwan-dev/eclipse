import { LayoutWrapper } from '@/components/common/LayoutWrapper';
import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import './globals.css';

export const metadata: Metadata = {
  title: 'Eclipse | Aprende sobre la Luna',
  description:
    'Recurso educativo interactivo sobre la Luna para estudiantes y docentes de 7.º grado: lecciones, simulaciones, actividades y guía docente.',
  keywords: 'luna, eclipse, astronomía, educación, 7mo grado, Cuba, simulaciones',
  authors: [{ name: 'Equipo Eclipse' }],
  applicationName: 'Eclipse',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <LayoutWrapper>
          {children}
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#1A103C',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
              },
            }}
          />
        </LayoutWrapper>
      </body>
    </html>
  );
}
