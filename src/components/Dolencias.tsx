'use client';
import { useEffect } from 'react';

/**
 * Lista final SIN el último (el que querías quitar).
 * Total: 20 (7 + 7 + 6).
 */
const nombres = [
  "ALTERACIONES NERVIOSAS",
  "CIRCULACIÓN VENOSA",
  "PROBLEMAS ARTICULARES",
  "PROBLEMAS DIGESTIVOS",
  "CÁLCULOS RENALES",
  "TRÁNSITO INTESTINAL",
  "ATENCIÓN DE HERIDAS",

  "INFECCIÓN ESTOMACAL",
  "CÓLICOS ESTOMACALES",
  "MULTIVITAMÍNICO NATURAL",
  "NIVELES DE AZÚCAR",
  "COLESTEROL",
  "RECONSTITUYENTE VIGORIZANTE",
  "RESFRIADOS VÍAS RESPIRATORIAS",

  "AFECCIONES DE PRÓSTATA",
  "CIRCULACIÓN CORAZÓN COLESTEROL",
  "ALERGIAS RESPIRATORIAS",
  "HIGIENE OCULAR",
  "CONTROL DE PESO",
  "INFECCIONES URINARIAS"
  // Eliminado: "DEPURACIÓN HEPÁTICA"
];

export default function Dolencias() {

  // Pre-carga imágenes
  useEffect(() => {
    nombres.forEach((_, i) => {
      const n = String(i + 1).padStart(2, '0');
      const img = new Image();
      img.src = `https://bioauroraperu.com.pe/images/${n}.png`;
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#fef9dc] pt-20">
      <style>{`
        .wrap {max-width:1250px;margin:0 auto;padding:2.4rem 1rem 4rem;}
        .hdr h1 {
          font-size:1.65rem;font-weight:800;color:#1b6e18;text-align:center;
          margin:0 0 1rem;letter-spacing:.5px;
        }
        .hdr p {
          font-size:.95rem;line-height:1.35rem;color:#0f5f53;text-align:center;
          max-width:850px;margin:0 auto 2rem;
        }
        .fila {display:flex;flex-wrap:wrap;justify-content:center;gap:1.15rem;}

        .cir {
          position:relative;
          width:7.5rem;height:7.5rem;border-radius:50%;
          border:1px solid #dcb95a;
          background:radial-gradient(circle at 50% 40%, #ffeebe 0%, #fde9aa 55%, #f9e3a0 75%, #f6dc90 100%);
          box-shadow:0 2px 4px rgba(0,0,0,.10), inset 0 0 0 1px rgba(255,255,255,.45);
          overflow:hidden;
          display:flex;align-items:center;justify-content:center;
          user-select:none;
        }
        .cir:active {transform:scale(.97);}

        .imgLayer {
          position:absolute;inset:0;
          display:flex;align-items:center;justify-content:center;
          padding:.55rem;
        }
        .imgLayer img {
          width:100%;height:100%;object-fit:contain;
          pointer-events:none;
        }

        @media (max-width:640px){
          .cir {width:6.2rem;height:6.2rem;}
        }
      `}</style>

      <div className="wrap">
        <div className="hdr">
          <h1>A GRANDES MALES, GRANDES Y NATURALES REMEDIOS.</h1>
          <p>
            Todo tiene remedio, y si es un remedio natural, mejor. Aquí encuentras soluciones naturales para distintos problemas de salud.
          </p>
        </div>

        {/* 7 / 7 / 6 */}
        <div className="fila">
          {nombres.slice(0, 7).map((nombre, i) => (
            <Circulo key={i} nombre={nombre} index={i} />
          ))}
        </div>
        <div className="fila" style={{ marginTop: '1.15rem' }}>
          {nombres.slice(7, 14).map((nombre, i) => (
            <Circulo key={i + 7} nombre={nombre} index={i + 7} />
          ))}
        </div>
        <div className="fila" style={{ marginTop: '1.15rem' }}>
          {nombres.slice(14).map((nombre, i) => (
            <Circulo key={i + 14} nombre={nombre} index={i + 14} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Circulo({ nombre, index }: { nombre: string; index: number; }) {
  const imgNum = String(index + 1).padStart(2, '0');
  return (
    <div className="cir" aria-label={nombre}>
      <div className="imgLayer">
        <img
          src={`https://bioauroraperu.com.pe/images/${imgNum}.png`}
          alt={nombre}
          draggable={false}
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
        />
      </div>
    </div>
  );
}
