/*
Portfolio_AngelAlexis.jsx
Single-file React component (default export) using Tailwind CSS classes.

Instrucciones rápidas:
1) Crear proyecto con Vite + React: `npm create vite@latest my-portfolio -- --template react`
2) Instalar Tailwind (si quieres las clases usadas aquí): sigue la guía oficial de Tailwind para Vite.
3) Poner este archivo en `src/App.jsx` o importarlo desde `src/main.jsx`.
4) Ejecutar local: `npm install` y `npm run dev`.
5) Subir el repositorio a GitHub y desplegar en Vercel (ver instrucciones en el README dentro del chat).

Nota sobre certificado de seguridad (HTTPS): si vas a desplegar en Vercel, Vercel proporciona certificados TLS/SSL automáticamente (Let\'s Encrypt) para tu dominio y los dominios `*.vercel.app`. Si usas un dominio personalizado en Vercel, también recibirás HTTPS automático. Si quieres un certificado manual (no necesario con Vercel) puedes obtenerlo con Let's Encrypt (Certbot) o usar Cloudflare.
*/

import React from 'react';

export default function App() {
  const name = 'Angel Alexis Gallegos Bañales';
  const bio =
    'Hola. Soy Angel Alexis Gallegos Bañales. Desarrollador aficionado y entusiasta del aprendizaje continuo. Me encanta crear proyectos simples y compartirlos con el mundo.';

  const hobbies = [
    {
      title: 'Ajedrez',
      description:
        'Juego ajedrez regularmente. Disfruto tanto del aprendizaje de aperturas como del análisis posicional y táctico. Participo en partidas con amigos y estudios online.'
    },
    {
      title: 'Basquet',
      description:
        'Juego basquet con mis amigos: entrenamiento, partidos informales y trabajo en equipo. Me encanta el aspecto social y competitivo del juego.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-tr from-gray-50 to-white flex items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-white shadow-lg rounded-2xl p-8">
        <header className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-36 h-36 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center">
            <img
              src="./assets/66a.jpg"
              alt="Foto de Angel Alexis"
              className="object-cover w-full h-full"
            />
          </div>

          <div className="flex-1">
            <h1 className="text-2xl font-semibold">{name}</h1>
            <p className="mt-2 text-gray-600">{bio}</p>
          </div>
        </header>

        <main className="mt-8">
          <section>
            <h2 className="text-xl font-medium">Pasatiempos</h2>
            <div className="mt-4 grid md:grid-cols-2 gap-4">
              {hobbies.map((h, i) => (
                <article key={i} className="p-4 border rounded-lg">
                  <h3 className="font-semibold">{h.title}</h3>
                  <p className="mt-2 text-gray-600">{h.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-8 p-4 bg-gray-50 rounded-lg border">
            <h2 className="text-lg font-medium">Hosting público</h2>
            <p className="mt-2 text-gray-600">
              Este sitio puede desplegarse en Vercel. Los pasos básicos son:
            </p>
            <ol className="list-decimal list-inside mt-2 text-gray-600">
              <li>Crear un repositorio en GitHub con tu código.</li>
              <li>Desde Vercel, conectar tu cuenta de GitHub y seleccionar el repositorio.</li>
              <li>Vercel detectará el proyecto y desplegará automáticamente (usa el comando de build de tu proyecto: por ejemplo `npm run build`).</li>
            </ol>

            <h3 className="mt-4 font-medium">Certificado de seguridad (HTTPS)</h3>
            <p className="mt-2 text-gray-600">
              Vercel provee certificados TLS/SSL automáticamente (Let\'s Encrypt). Si usas el dominio `*.vercel.app` o conectas un dominio personalizado en Vercel, Vercel configurará HTTPS sin acciones extra.
            </p>

            <p className="mt-2 text-gray-600">
              Si quisieras obtener un certificado por tu cuenta (no necesario en Vercel): Let's Encrypt (Certbot) o servicios como Cloudflare (Free SSL) funcionan muy bien.
            </p>
          </section>

          <section className="mt-6 flex gap-3">
            <a href="https://vercel.com/docs" target="_blank" rel="noreferrer" className="text-sm underline">
              Documentación Vercel
            </a>
            <a href="https://letsencrypt.org/" target="_blank" rel="noreferrer" className="text-sm underline">
              Let's Encrypt
            </a>
          </section>
        </main>

        <footer className="mt-8 text-sm text-gray-500 text-center">
          <p>Creado por {name} • Página de presentación simple</p>
        </footer>
      </div>
    </div>
  );
}
