import { publicBusinessConfig } from "@/lib/env";

const highlights = [
  "Diagnóstico avanzado con IA",
  "Cambio de aceite",
  "Mantención preventiva",
  "Frenos y seguridad",
];

export function HeroCard() {
  const waLink = publicBusinessConfig.whatsapp
    ? `https://wa.me/${publicBusinessConfig.whatsapp}`
    : "#";
  const phoneLink = publicBusinessConfig.phone ? `tel:+${publicBusinessConfig.phone}` : "#";
  const hasReviews = publicBusinessConfig.reviewsUrl && publicBusinessConfig.reviewsUrl !== "#";
  const hasMaps = publicBusinessConfig.mapsUrl && publicBusinessConfig.mapsUrl !== "#";

  return (
    <div className="card heroCard">
      <div className="badge">
        {publicBusinessConfig.category} · {publicBusinessConfig.city}
      </div>

      <div className="heroCopy">
        <h1>{publicBusinessConfig.name}</h1>
        <p className="heroSubhead">Diagnóstico Avanzado con IA</p>
        <p className="heroLead">
          Mantenciones, cambio de aceite, frenos y revisión general con atención clara, rápida y
          cercana para clientes que necesitan resolver desde el celular, tablet o escritorio.
        </p>
      </div>

      <div className="heroHighlights" aria-label="Aspectos destacados">
        {highlights.map((item) => (
          <span key={item} className="chip">
            {item}
          </span>
        ))}
      </div>

      <div className="heroMetrics" aria-label="Indicadores del taller">
        <div>
          <strong>
            {publicBusinessConfig.rating} en Google · {publicBusinessConfig.reviewCount} reseñas
          </strong>
          <span>Confianza visible para quienes comparan antes de escribir.</span>
        </div>
        <div>
          <strong>{publicBusinessConfig.openingHours}</strong>
          <span>Horario destacado en la portada para mejorar el contacto inmediato.</span>
        </div>
        <div>
          <strong>{publicBusinessConfig.address}</strong>
          <span>Ubicación clara en Cerro Navia para llegar directo desde Maps.</span>
        </div>
      </div>

      <div className="ctaRow">
        <a className="btn" href={waLink} target="_blank" rel="noreferrer">
          Cotizar por WhatsApp
        </a>
        <a className="btn secondary" href={phoneLink}>
          Llamar ahora
        </a>
        {hasMaps && (
          <a className="btn secondary" href={publicBusinessConfig.mapsUrl} target="_blank" rel="noreferrer">
            Cómo llegar
          </a>
        )}
        {hasReviews && (
          <a className="btn secondary" href={publicBusinessConfig.reviewsUrl} target="_blank" rel="noreferrer">
            Ver reseñas
          </a>
        )}
      </div>
    </div>
  );
}
