import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import '../styles.css';

// 1. Datos estructurados con fechas en formato UTC estricto (Z al final)
const PARTIDOS_DATA = [
  {
    id: 1,
    fechaUTC: "2026-06-11T19:00:00Z", // Equivale a las 13:00 CST (Centroamérica / CDMX)
    estadio: "Estadio Azteca, CDMX",
    equipoA: "México 🇲🇽",
    equipoB: "Por Definir",
    paisSede: "México"
  },
  {
    id: 2,
    fechaUTC: "2026-06-12T21:00:00Z", // Equivale a las 15:00 CST / 17:00 EST Toronto
    estadio: "BMO Field, Toronto",
    equipoA: "Canadá 🇨🇦",
    equipoB: "Por Definir",
    paisSede: "Canadá"
  }
];

export default function WorldCup2026App() {
  const [activeTab, setActiveTab] = useState('itinerario');

  // 2. Detectar la zona horaria del navegador del usuario automáticamente
  const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  // 3. Función para formatear la fecha UTC a la hora local del usuario
  const formatMatchDate = (isoString: string) => {
    const date = new Date(isoString);
    
    // Formateador interactivo usando la API Intl de JavaScript
    return new Intl.DateTimeFormat('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: userTimeZone // Fuerza el uso de la zona horaria detectada
    }).format(date);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'itinerario':
        return (
          <div className="p-6 bg-white rounded-lg shadow-sm border-t-4 border-[#CE1126]">
            <h2 className="text-2xl font-bold mb-2 text-[#002B7F]">Itinerario de Partidos</h2>
            
            {/* Aviso informativo de la zona horaria detectada */}
            <div className="mb-6 p-3 bg-blue-50 text-[#002B7F] rounded text-sm flex justify-between items-center">
              <span><strong>Zona horaria detectada:</strong> {userTimeZone}</span>
              <span className="text-xs bg-white px-2 py-1 rounded shadow-sm border font-mono">Auto</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {PARTIDOS_DATA.map((partido) => {
                 // Definir color de borde según el país sede
                 const borderColor = partido.paisSede === 'México' ? 'border-l-[#006847]' : 'border-l-[#CE1126]';
                 
                 return (
                   <div
                     key={partido.id}
                     className={`match-card ${partido.paisSede === 'México' ? 'mexico' : 'canada'}`}
                   >
                     <div className="flex justify-between text-sm text-gray-500 mb-2">
                       {/* Se invoca la función de conversión automática aquí */}
                       <span className="font-medium text-slate-700">
                         {formatMatchDate(partido.fechaUTC)}
                       </span>
                       <span>{partido.estadio}</span>
                     </div>
                     <div className="flex justify-between items-center font-bold text-lg">
                       <span>{partido.equipoA}</span>
                       <span className="text-gray-400 font-normal mx-2">vs</span>
                       <span>{partido.equipoB}</span>
                     </div>
                   </div>
                 );
               })}
            </div>
          </div>
        );

      case 'sedes':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-lg shadow-sm border-t-4 border-[#006847]">
              <h3 className="text-xl font-bold mb-2">México 🇲🇽</h3>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                <li>Ciudad de México (Estadio Azteca)</li>
                <li>Guadalajara (Estadio Akron)</li>
                <li>Monterrey (Estadio BBVA)</li>
              </ul>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm border-t-4 border-[#CE1126]">
              <h3 className="text-xl font-bold mb-2">Canadá 🇨🇦</h3>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                <li>Toronto (BMO Field)</li>
                <li>Vancouver (BC Place)</li>
              </ul>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm border-t-4 border-[#002B7F]">
              <h3 className="text-xl font-bold mb-2">Estados Unidos 🇺🇸</h3>
              <p className="text-sm text-gray-600 mb-2">11 sedes incluyendo:</p>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                <li>NY/NJ (MetLife Stadium)</li>
                <li>Los Ángeles (SoFi Stadium)</li>
                <li>Dallas (AT&T Stadium)</li>
              </ul>
            </div>
          </div>
        );

      case 'selecciones':
        return (
          <div className="p-6 bg-white rounded-lg shadow-sm border-t-4 border-[#002B7F]">
            <h2 className="text-2xl font-bold mb-4 text-[#002B7F]">Selecciones Clasificadas</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 border rounded text-center bg-gray-50 font-medium">🇲🇽 México (Anfitrión)</div>
              <div className="p-3 border rounded text-center bg-gray-50 font-medium">🇺🇸 EE.UU. (Anfitrión)</div>
              <div className="p-3 border rounded text-center bg-gray-50 font-medium">🇨🇦 Canadá (Anfitrión)</div>
              <div className="p-3 border rounded text-center text-gray-400 border-dashed">45 Plazas por clasificar</div>
            </div>
          </div>
        );

      case 'info':
        return (
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-[#002B7F]">Zonas Horarias del Torneo Originales</h2>
              <ul className="list-disc pl-5 mt-2 text-gray-700 space-y-2">
                <li><strong>Pacífico (PT):</strong> Vancouver, LA, Seattle, SF. (UTC-7)</li>
                <li><strong>Centro (CST):</strong> CDMX, Guadalajara, Monterrey, Dallas. (UTC-6)</li>
                <li><strong>Este (EST):</strong> NY/NJ, Toronto, Miami. (UTC-5)</li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4 text-[#CE1126]">Dónde Verlo (Transmisión)</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 border rounded bg-gray-50">
                  <strong>Centro y Sudamérica</strong><br/>
                  <span className="text-sm text-gray-600">DirecTV, Tigo Sports, Vix</span>
                </div>
                <div className="p-4 border rounded bg-gray-50">
                  <strong>México</strong><br/>
                  <span className="text-sm text-gray-600">Televisa, TV Azteca</span>
                </div>
                <div className="p-4 border rounded bg-gray-50">
                  <strong>EE. UU.</strong><br/>
                  <span className="text-sm text-gray-600">FOX, Telemundo</span>
                </div>
                <div className="p-4 border rounded bg-gray-50">
                  <strong>Canadá</strong><br/>
                  <span className="text-sm text-gray-600">TSN, RDS</span>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <h1 className="title">
            Copa Mundial <span className="title-red">20</span><span className="title-green">26</span>
          </h1>
          <nav className="flex space-x-6 mt-6 overflow-x-auto">
            {['itinerario', 'sedes', 'selecciones', 'info'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 capitalize font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab 
                    ? 'text-[#002B7F] border-b-2 border-[#002B7F]' 
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {tab === 'info' ? 'Horarios & TV' : tab}
              </button>
            ))}
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-8">
        {renderContent()}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WorldCup2026App />
  </React.StrictMode>
);