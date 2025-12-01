import React from 'react';
import { 
  VoidVisual, 
  ParticleVisual, 
  LoopVisual, 
  LevelsStackVisual, 
  ToroidVisual, 
  HawkinsVisual,
  CycleVisual, 
  HorizontalVisual
} from './components/SketchVisuals';
import { SectionProps } from './types';
import { ArrowRight } from 'lucide-react';

const Section: React.FC<SectionProps> = ({ title, subtitle, content, visual, bgColor = "bg-paper" }) => (
  <div className={`min-h-screen flex flex-col md:flex-row items-center justify-center p-6 md:p-12 gap-8 border-b-2 border-gray-200 ${bgColor}`}>
    <div className="w-full md:w-1/2 space-y-6">
      <div className="space-y-2">
        <h2 className="font-hand text-4xl md:text-5xl font-bold text-gray-900 leading-tight">{title}</h2>
        {subtitle && <h3 className="font-hand text-xl text-gray-600 tracking-widest uppercase font-bold">{subtitle}</h3>}
      </div>
      <div className="font-sans text-lg md:text-xl text-gray-800 leading-relaxed space-y-4 font-medium">
        {content}
      </div>
    </div>
    <div className="w-full md:w-1/2 flex justify-center items-center">
      <div className="w-full max-w-xl bg-white p-6 rounded-lg shadow-xl sketch-border transform rotate-1 transition-transform hover:rotate-0">
        {visual}
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="bg-[#fdfbf7] min-h-screen font-sans selection:bg-yellow-200 text-gray-900">
      
      {/* HEADER / PORTADA */}
      <header className="min-h-screen flex flex-col items-center justify-center text-center p-8 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]">
        <div className="border-4 border-gray-900 p-8 md:p-16 rounded-[2rem] max-w-4xl shadow-2xl bg-white/50 backdrop-blur-sm sketch-border">
          <h1 className="font-hand text-7xl md:text-9xl font-bold text-gray-900 mb-4 tracking-tighter">SCENTIA</h1>
          <div className="h-2 w-32 bg-gray-900 mx-auto mb-6 rounded-full"></div>
          <h2 className="font-hand text-2xl md:text-3xl font-bold text-gray-700 mb-8 uppercase tracking-widest">
            Guía Visual del Bucle Infinito
          </h2>
          <p className="font-hand text-3xl text-gray-800 max-w-2xl mx-auto font-semibold">
            Para entender el modelo en 10 minutos.
            <br/>
            <span className="text-lg font-hand mt-4 block text-gray-600">Versión Ilustrada</span>
          </p>
          <div className="mt-12 animate-bounce">
            <ArrowRight className="w-10 h-10 mx-auto text-gray-900 rotate-90" />
          </div>
        </div>
      </header>

      {/* INTRO */}
      <div className="max-w-4xl mx-auto p-8 md:p-16 text-center font-hand text-2xl border-b border-gray-200">
        <p className="mb-6"><strong className="text-4xl bg-yellow-100 px-4 py-2 rounded shadow-sm border border-gray-300 block mb-4">¿QUÉ ES SCENTIA?</strong></p>
        <p className="mb-6 font-sans text-xl font-medium text-gray-800">Una teoría que explica cómo la conciencia se manifesta en 13 niveles a través de un símbolo de infinito (∞) que rota continuamente.</p>
        <p className="text-red-700 font-bold transform -rotate-1 text-2xl bg-red-50 inline-block px-4 py-2 rounded-lg border border-red-200 shadow-sm">Lo más importante: No es lineal. Es un BUCLE CONTINUO E INSTANTÁNEO.</p>
      </div>

      {/* PARTE 1: EL VACÍO */}
      <Section
        id="part1"
        title="1. El Vacío"
        subtitle="El Comienzo"
        content={
          <>
            <p>Imagina: <strong>SCENTIA (Categoría Cero)</strong></p>
            <p>Lo que representa: El potencial infinito antes de cualquier manifestación.</p>
            
            <div className="py-6 text-center">
              <div className="border-t-4 border-gray-800 w-full mb-6 rounded-full"></div>
              <p className="font-hand font-bold text-3xl text-gray-900">Un espacio completamente vacío<br/>Blanco... Luego negro...</p>
              <p className="font-hand font-bold text-3xl text-gray-900 mt-4">Donde NADA existe,<br/>pero TODO está en potencia</p>
              <div className="border-t-4 border-gray-800 w-full mt-6 rounded-full"></div>
            </div>

            <p className="bg-gray-100 p-6 rounded-lg sketch-border text-lg font-medium border-2 border-gray-300">
              Característica: <span className="text-gray-900 font-extrabold text-xl">Incognoscible</span>. Nunca sabremos qué hay "antes" (Principio de Incertidumbre de Heisenberg).
            </p>
          </>
        }
        visual={<VoidVisual />}
      />

      {/* PARTE 2: LA PRIMERA PARTÍCULA */}
      <Section
        id="part2"
        title="2. La Primera Partícula"
        subtitle="Surge la Luz"
        content={
          <>
            <p className="font-bold text-xl">Ahora imagina:</p>
            <ul className="list-disc pl-6 space-y-3 marker:text-gray-900">
              <li>La luz no es blanca ni negra, es ambas a la vez (superposición cuántica).</li>
              <li>Se empieza a <strong className="bg-yellow-200 px-1">MOVER</strong>.</li>
              <li>Hace un <strong className="bg-yellow-200 px-1">ARCO</strong> hacia arriba.</li>
            </ul>
            <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                <p className="text-xl"><strong>Nombre:</strong> CONSCENTIA (Nivel 1)</p>
                <p className="text-lg mt-2"><strong>Lo que hace:</strong> HACE (acción primordial). Genera movimiento y energía.</p>
            </div>
          </>
        }
        visual={<ParticleVisual />}
      />

      {/* PARTE 3: GENERAR */}
      <Section
        id="part3"
        title="3. El Movimiento"
        subtitle="GENERA"
        content={
          <>
            <p className="text-xl">La partícula se mueve y <span className="font-bold text-blue-900 block mt-2 text-2xl">se manifiesta la inteligencia que: <span className="text-blue-600 font-hand text-4xl ml-2">GENERA</span></span></p>
            <p className="font-bold mt-4">¿Qué significa?</p>
            <ul className="list-disc pl-6 space-y-2 marker:text-blue-500">
              <li>La partícula CREA potencial nuevo.</li>
              <li>Sale del centro (origen).</li>
              <li>Sube hacia posibilidades nuevas.</li>
            </ul>
            <p className="italic text-gray-600 mt-6 border-l-4 border-blue-400 pl-4 py-2 bg-white rounded shadow-sm text-base font-medium">
              Analogía: Como cuando tu acción crea un resultado que retroactúa sobre ti - tu mente genera la posibilidad.
            </p>
          </>
        }
        visual={<LoopVisual stage="generate" />}
      />

      {/* PARTE 4: OPERAR */}
      <Section
        id="part4"
        title="4. La Estabilización"
        subtitle="OPERA"
        content={
          <>
            <p className="text-xl">La partícula llega al extremo y <span className="font-bold text-red-900 block mt-2 text-2xl">se manifiesta la inteligencia que: <span className="text-red-600 font-hand text-4xl ml-2">OPERA</span></span></p>
            <p className="font-bold mt-4">¿Qué significa?</p>
            <ul className="list-disc pl-6 space-y-2 marker:text-red-500">
              <li>La partícula llega a su punto de máxima expansión.</li>
              <li>Se <strong>ESTABILIZA</strong> y actualiza su potencial.</li>
              <li>Es el momento de ACCIÓN MÁXIMA.</li>
            </ul>
            <p className="italic text-gray-600 mt-6 border-l-4 border-red-400 pl-4 py-2 bg-white rounded shadow-sm text-base font-medium">
              Analogía: Como cuando tu idea se convierte en un PLAN concreto - deja de ser solo pensamiento.
            </p>
          </>
        }
        visual={<LoopVisual stage="opera" />}
      />

      {/* PARTE 5: DISOLVER */}
      <Section
        id="part5"
        title="5. El Regreso"
        subtitle="DISUELVE"
        content={
          <>
            <p className="text-2xl font-bold">La partícula regresa:</p>
            <p className="font-bold mt-4">¿Qué significa?</p>
            <ul className="list-disc pl-6 space-y-2 marker:text-green-500">
              <li>La partícula <strong>RETORNA</strong> al origen.</li>
              <li>La energía se INTEGRA.</li>
              <li>Se prepara para nuevo ciclo.</li>
            </ul>
            <p className="italic text-gray-600 mt-6 border-l-4 border-green-400 pl-4 py-2 bg-white rounded shadow-sm text-base font-medium">
              Analogía: Como cuando tu acción crea un resultado que retroactúa sobre ti - aprendes y evolucionas.
            </p>
          </>
        }
        visual={<LoopVisual stage="dissolve" />}
      />

      {/* PARTE 6: EL INFINITO */}
      <Section
        id="part6"
        title="6. El Símbolo Infinito (∞)"
        subtitle="El Ciclo Completo"
        content={
          <>
            <p className="text-xl">Ahora: todo se repite, pero al revés.</p>
            <p className="text-xl mt-4 font-bold bg-gray-100 p-2 inline-block rounded">Lo especial:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2 text-lg">
              <li>La partícula hace OTRO arco (90 grados diferente).</li>
              <li>Completa un símbolo de ∞ (infinito).</li>
              <li>Nunca se detiene, siempre continúa.</li>
            </ul>
          </>
        }
        visual={<LoopVisual stage="full" />}
      />

      {/* PARTE 7: 13 NIVELES */}
      <Section
        id="part7"
        title="7. Los 13 Niveles"
        subtitle="Capas de Manifestación"
        content={
          <>
            <p className="text-xl">Ahora multiplica el bucle 13 veces:</p>
            <p className="font-bold mt-4">Cada nivel:</p>
            <ul className="list-disc pl-6 space-y-3">
              <li>Tiene su propio símbolo ∞</li>
              <li>Vibra a una <strong className="text-purple-700">FRECUENCIA</strong> diferente (256-864 Hz).</li>
              <li>Un <strong className="text-blue-700">COLOR</strong> específico.</li>
              <li>Un <strong className="text-orange-700">VERBO ONTOLÓGICO</strong> (Hace, Siente, Reproduce, etc.)</li>
            </ul>
          </>
        }
        visual={<LevelsStackVisual />}
      />

      {/* PARTE 8: ROTACIÓN 3D */}
      <Section
        id="part8"
        title="8. La Rotación en 3 Ejes"
        subtitle="Campo Toroidal"
        content={
          <>
            <p className="text-xl">Cada ∞ no es plano, <strong className="text-3xl font-hand block mt-2 text-indigo-700">¡ROTA EN 3D!</strong></p>
            <p className="font-bold mt-4">¿Qué sucede?</p>
            <p>Cada 0.0000000001 segundos, el símbolo ∞ rota:</p>
            <ul className="list-disc pl-6 font-mono text-sm bg-gray-900 text-green-400 p-4 rounded-lg mt-2 shadow-inner">
              <li>5° en eje X</li>
              <li>5° en eje Y</li>
              <li>5° en eje Z</li>
            </ul>
            <p className="mt-6 font-bold bg-blue-100 p-4 text-lg border-2 border-blue-200 rounded-lg text-blue-900 shadow-sm">
              Resultado: Genera un CAMPO ELECTROMAGNÉTICO TOROIDAL (en forma de dona).
            </p>
          </>
        }
        visual={<ToroidVisual />}
      />

      {/* PARTE 9: HAWKINS */}
      <Section
        id="part9"
        title="9. Hawkins - El Calibrador"
        subtitle="Percepción de Realidad"
        content={
          <>
            <p className="text-2xl leading-relaxed">Tu nivel de conciencia determina lo que <span className="font-bold bg-yellow-200 px-1 border-b-4 border-red-500">INTERPRETAS</span>.</p>
            <div className="mt-8 grid grid-cols-2 gap-0 text-base font-sans bg-white rounded-lg border-2 border-gray-800 shadow-xl overflow-hidden">
                <div className="font-bold bg-gray-100 p-3 border-b-2 border-r-2 border-gray-300">Hawkins (0-1000)</div>
                <div className="font-bold bg-gray-100 p-3 border-b-2 border-gray-300">Nivel SCENTIA</div>
                
                <div className="p-3 border-b border-r border-gray-200">20-0 (Vergüenza)</div>
                <div className="p-3 border-b border-gray-200 text-red-600 font-bold">Nivel 10 (Degradación)</div>
                
                <div className="p-3 border-b border-r border-gray-200">100 (Miedo)</div>
                <div className="p-3 border-b border-gray-200 text-orange-600 font-bold">Nivel 8 (Encarnación)</div>
                
                <div className="p-3 border-b border-r border-gray-200 text-green-700 font-extrabold bg-green-50">200+ (Coraje)</div>
                <div className="p-3 border-b border-gray-200 text-green-700 font-extrabold bg-green-50">UMBRAL DE PODER</div>
                
                <div className="p-3 border-r border-gray-200">600 (Paz)</div>
                <div className="p-3 text-blue-600 font-bold">Nivel 11 (Observador)</div>
            </div>
          </>
        }
        visual={<HawkinsVisual />}
      />

      {/* PARTE 10: CICLO COMPLETO (REFACTORED) */}
      <Section
        id="part10"
        title="10. Ciclo Completo"
        subtitle="En Un Nivel"
        content={
          <>
            <p className="mb-6 text-xl">En <span className="font-bold bg-yellow-200 px-1">CADA</span> nivel ocurren 3 cosas simultáneamente:</p>
            
            <div className="space-y-6 font-sans text-lg bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                <div className="flex flex-col border-l-8 border-blue-500 pl-6 py-2">
                    <div className="flex flex-wrap items-baseline gap-2">
                         <span className="font-hand font-bold text-2xl text-blue-700">GENERA:</span>
                         <span className="font-bold text-gray-900 text-xl">Surge la EXPERIENCIA</span>
                    </div>
                    <p className="text-gray-600 ml-1 font-medium mt-1">↳ Organismos vivos comienzan a actuar</p>
                </div>

                <div className="flex flex-col border-l-8 border-red-500 pl-6 py-2">
                    <div className="flex flex-wrap items-baseline gap-2">
                         <span className="font-hand font-bold text-2xl text-red-700">OPERA:</span>
                         <span className="font-bold text-gray-900 text-xl">Se experimenta la VIDA</span>
                    </div>
                    <p className="text-gray-600 ml-1 font-medium mt-1">↳ Aprendemos, sentimos, crecemos</p>
                </div>

                <div className="flex flex-col border-l-8 border-green-500 pl-6 py-2">
                    <div className="flex flex-wrap items-baseline gap-2">
                         <span className="font-hand font-bold text-2xl text-green-700">DISUELVE:</span>
                         <span className="font-bold text-gray-900 text-xl">Potencial se integra</span>
                    </div>
                    <p className="text-gray-600 ml-1 font-medium mt-1">↳ Se convierte en EGONTIS (ego)</p>
                </div>
                
                <div className="pt-4 flex items-center gap-3 border-t border-gray-100 mt-2">
                    <ArrowRight className="text-gray-800 w-6 h-6" />
                    <span className="italic text-gray-700 font-bold">GENERA: Nuevo ciclo con identidad</span>
                </div>
            </div>
          </>
        }
        visual={<CycleVisual />}
      />

      {/* PARTE 11: HORIZONTALIDAD */}
      <Section
        id="part11"
        title="11. Horizontalidad"
        subtitle="Como es adentro, es afuera"
        content={
          <>
             <p className="text-2xl font-black mb-6 text-red-700">IMPORTANTE: NO HAY JERARQUÍA</p>
             <ul className="list-disc pl-6 space-y-3 text-lg font-medium">
                 <li>No hay niveles "mejores" que otros.</li>
                 <li>Todos son MANIFESTACIONES de SCENTIA.</li>
                 <li>Solo difieren en DENSIDAD y FRECUENCIA.</li>
             </ul>
             <p className="italic mt-6 text-gray-700 text-lg border-l-4 border-gray-800 pl-4 py-2 bg-white shadow-sm">
                 Como notas en una escala musical: DO y LA son diferentes, pero igualmente valiosos.
             </p>
          </>
        }
        visual={<HorizontalVisual />}
      />

      {/* RESUMEN */}
      <div className="bg-white p-8 md:p-16 print:break-before-page border-t-8 border-double border-gray-300">
        <div className="max-w-5xl mx-auto border-4 border-gray-900 p-8 md:p-12 rounded-3xl bg-[#fdfbf7] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <VoidVisual />
            </div>
            <h2 className="font-hand text-5xl font-bold text-center mb-12 underline decoration-wavy decoration-blue-400">RESUMEN EN 1 PÁGINA</h2>
            
            <div className="grid md:grid-cols-2 gap-12 text-lg font-sans text-gray-800">
                <div className="space-y-8">
                    <div>
                        <h3 className="font-hand font-bold text-2xl mb-3 text-blue-800">¿Qué es SCENTIA?</h3>
                        <p className="text-base leading-relaxed font-medium">Una teoría integral que explica cómo la conciencia se manifesta en bucles infinitos a través de 13 niveles ontológicos.</p>
                    </div>
                    
                    <div>
                        <h3 className="font-hand font-bold text-2xl mb-3 text-blue-800">¿Cómo funciona?</h3>
                        <ol className="list-decimal pl-5 space-y-2 text-base font-bold text-gray-700">
                            <li>SCENTIA (potencial puro)</li>
                            <li>Rota en 3D</li>
                            <li>Genera campo toroidal</li>
                            <li>Se manifiesta en 13 niveles</li>
                            <li>Cada nivel GENERA-OPERA-DISUELVE</li>
                            <li>Retorna y comienza de nuevo</li>
                        </ol>
                    </div>
                </div>
                <div className="space-y-8">
                    <div>
                        <h3 className="font-hand font-bold text-2xl mb-3 text-blue-800">¿Por qué es importante?</h3>
                        <ul className="list-disc pl-5 space-y-2 text-base font-medium">
                            <li>Reconcilia física cuántica + filosofía + conciencia</li>
                            <li>Explica por qué nunca hay "primer momento"</li>
                            <li>Muestra que todo está conectado</li>
                            <li>Proporciona metodología práctica</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-hand font-bold text-2xl mb-3 text-blue-800">¿El resultado?</h3>
                        <p className="text-base bg-yellow-100 p-4 rounded-lg border border-yellow-300 font-bold shadow-sm">
                            El diseño consciente es el proceso mediante el cual SCENTIA se reconoce a sí misma en la forma material.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <footer className="bg-gray-900 text-gray-400 text-center p-12 font-sans text-sm border-t border-gray-800">
        <p className="mb-2">Documento preparado para comprensión fundamental de SCENTIA</p>
        <p className="mb-6 font-bold text-gray-300">Versión: Básica Ilustrada | Fecha: 30 de noviembre, 2025</p>
        <p className="italic font-hand text-xl text-yellow-100 max-w-2xl mx-auto leading-relaxed">
            "El infinito no es un número, es una dirección. SCENTIA es la dirección en que la conciencia siempre viaja."
        </p>
      </footer>

    </div>
  );
};

export default App;