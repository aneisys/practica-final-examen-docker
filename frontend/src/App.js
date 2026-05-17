import React, { useEffect, useState } from 'react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';

export default function App() {
  const [cv, setCv] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/cv`)
      .then((res) => {
        if (!res.ok) throw new Error('Error al obtener datos del servidor');
        return res.json();
      })
      .then((data) => { setCv(data); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, []);

  if (loading) {
    return (
      <div data-theme="night" className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="text-base-content/60">Cargando CV...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div data-theme="night" className="min-h-screen flex items-center justify-center p-4">
        <div role="alert" className="alert alert-error max-w-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div data-theme="night" className="min-h-screen bg-base-200 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">

        {/* HERO CARD */}
        <div className="card bg-base-100 shadow-2xl mb-4">
          <div className="card-body items-center text-center pt-10 pb-8">

            {/* Avatar */}
            <div className="avatar mb-4">
              <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">
                <img src={cv.foto} alt={cv.nombre} />
              </div>
            </div>

            {/* Nombre */}
            <h1 className="card-title text-3xl font-bold text-base-content">
              {cv.nombre}
            </h1>
            <h2 className="text-xl text-primary font-semibold">
              {cv.apellido}
            </h2>

            {/* Ciudad */}
            <div className="badge badge-outline badge-lg gap-2 mt-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {cv.ciudad}
            </div>

          </div>
        </div>

        {/* FORMACIÓN CARD */}
        <div className="card bg-base-100 shadow-2xl">
          <div className="card-body">

            <h3 className="card-title text-lg mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M12 14l9-5-9-5-9 5 9 5z"/>
                <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
              </svg>
              Formación Académica
            </h3>

            <ul className="timeline timeline-vertical timeline-compact">
              {cv.formacion.map((f, i) => (
                <li key={i}>
                  {i !== 0 && <hr className="bg-primary/30"/>}
                  <div className="timeline-middle">
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                  </div>
                  <div className={`${i % 2 === 0 ? 'timeline-end' : 'timeline-end'} timeline-box mb-4 ml-4`}>
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div>
                        <p className="font-semibold text-base-content">{f.titulo}</p>
                        <p className="text-sm text-base-content/60 mt-0.5">{f.institucion}</p>
                      </div>
                      <div className="badge badge-primary badge-sm shrink-0">{f.anio}</div>
                    </div>
                  </div>
                  {i !== cv.formacion.length - 1 && <hr className="bg-primary/30"/>}
                </li>
              ))}
            </ul>

          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-base-content/30 mt-4">
          Datos obtenidos desde MySQL · Backend Node.js · Frontend React + DaisyUI
        </p>

      </div>
    </div>
  );
}
