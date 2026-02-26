import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-start px-6 sm:px-12 lg:px-24 pt-20 overflow-hidden text-white">
      {/* Video de Fondo */}
      <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <style dangerouslySetInnerHTML={{__html: `
          .video-background-iframe {
            position: absolute;
            top: 50%;
            left: 50%;
            width: 100vw;
            height: 100vh;
            transform: translate(-50%, -50%);
          }
          @media (min-aspect-ratio: 16/9) {
            .video-background-iframe {
              height: 56.25vw;
            }
          }
          @media (max-aspect-ratio: 16/9) {
            .video-background-iframe {
              width: 177.78vh;
            }
          }
        `}} />
        <iframe
          src="https://streamable.com/e/r31df6?autoplay=1&muted=1&loop=1&controls=0&background=1"
          className="video-background-iframe"
          allow="autoplay; fullscreen"
          style={{ border: "none" }}
        />
      </div>

      {/* Overlay Oscuro para mejorar legibilidad */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/40 z-0 pointer-events-none"></div>

      {/* Contenido Principal */}
      <div className="relative z-10 max-w-4xl flex flex-col gap-6">
        {/* Título Grande */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
          <span className="bg-gradient-to-r from-red-500 via-red-400 to-white bg-clip-text text-transparent block pb-2 w-fit">
            Soluciones integrales
          </span>
          <span className="block text-white">de transporte.</span>
        </h1>

        {/* Subtítulo con Badges */}
        <div className="flex flex-wrap items-center gap-2 text-lg sm:text-xl font-medium text-zinc-200">
          <span>Expertos en</span>
          <span className="px-2.5 py-0.5 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 text-white">
            Contenedores
          </span>
          <span className="px-2.5 py-0.5 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 text-white">
            Refrigerados
          </span>
          <span>y</span>
          <span className="px-2.5 py-0.5 bg-red-600/20 backdrop-blur-sm rounded-lg border border-red-500/50 text-red-200 shadow-[0_0_15px_rgba(220,38,38,0.2)]">
            Carga Especializada
          </span>
        </div>

        {/* Descripción */}
        <p className="max-w-2xl text-base sm:text-lg text-zinc-300 leading-relaxed">
          Mas de 30 años de experiencia en transporte terrestre con una flotilla de + 100 unidades
        </p>
      </div>
    </section>
  );
}
