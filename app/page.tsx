import { AssistantChat } from "@/components/assistant-chat";
import { HeroCard } from "@/components/hero-card";
import { publicBusinessConfig } from "@/lib/env";

const services = [
  {
    title: "Cambio de aceite",
    description:
      "Recomendación orientativa según kilometraje, motor y tipo de uso para que el cliente llegue mejor preparado a la atención.",
  },
  {
    title: "Mantención preventiva",
    description:
      "Chequeo inicial para ordenar prioridades, prevenir fallas costosas y definir el siguiente paso con más claridad.",
  },
  {
    title: "Frenos y seguridad",
    description:
      "Guía para detectar señales de alerta, revisar desgaste y entender cuándo conviene intervenir sin seguir postergando.",
  },
  {
    title: "Diagnóstico general",
    description:
      "Un primer filtro útil para interpretar síntomas, revisar testigos y orientar mejor la visita al taller.",
  },
];

const benefits = [
  "Atención clara y cercana para explicar cada recomendación sin vueltas.",
  "Respaldo visible con 5.0 en Google y 4 reseñas publicadas.",
  "Ubicación, teléfono y horario presentes desde el primer pantallazo.",
  "Sitio optimizado para móvil, tablet y escritorio con botones grandes y lectura cómoda.",
];

const process = [
  {
    step: "01",
    title: "Elige tu servicio",
    description:
      "Selecciona cambio de aceite, mantención, frenos o diagnóstico y empieza la consulta en segundos.",
  },
  {
    step: "02",
    title: "Recibe orientación útil",
    description:
      "El asistente ordena la información inicial para ayudarte a entender qué revisar primero.",
  },
  {
    step: "03",
    title: "Contacta al taller",
    description:
      "Continúa por WhatsApp, llama directo o abre la ubicación en Maps sin perder tiempo.",
  },
];

const faqItems = [
  {
    question: "¿Dónde está ubicado AlbertCar?",
    answer:
      "El taller está en Libertad 1508, Cerro Navia, Región Metropolitana, con acceso directo desde Google Maps.",
  },
  {
    question: "¿Qué servicios puedo consultar en el sitio?",
    answer:
      "Puedes iniciar consultas por cambio de aceite, mantención preventiva, frenos y diagnóstico general.",
  },
  {
    question: "¿Puedo usar la web desde cualquier dispositivo?",
    answer:
      "Sí. La interfaz está optimizada para celular, tablet y escritorio, con grillas fluidas, botones táctiles y lectura cómoda.",
  },
  {
    question: "¿Cómo contacto al taller más rápido?",
    answer:
      "Puedes cotizar por WhatsApp, llamar al +56 9 9613 7720 o abrir la ficha de Maps para llegar directamente.",
  },
];

const contactCards = [
  {
    title: "Dirección",
    value: publicBusinessConfig.address,
    detail: "Cerro Navia · Región Metropolitana",
  },
  {
    title: "Teléfono",
    value: publicBusinessConfig.displayPhone,
    detail: "Atención directa del taller",
  },
  {
    title: "Horario",
    value: publicBusinessConfig.openingHours,
    detail: "Verifica siempre en Google Maps si hay cambios puntuales.",
  },
  {
    title: "Google",
    value: `${publicBusinessConfig.rating} estrellas · ${publicBusinessConfig.reviewCount} reseñas`,
    detail: "Prueba social visible para reforzar confianza.",
  },
];

export default function HomePage() {
  const waLink = publicBusinessConfig.whatsapp
    ? `https://wa.me/${publicBusinessConfig.whatsapp}`
    : "#";
  const phoneLink = publicBusinessConfig.phone ? `tel:+${publicBusinessConfig.phone}` : "#";
  const hasReviews = publicBusinessConfig.reviewsUrl && publicBusinessConfig.reviewsUrl !== "#";
  const hasMaps = publicBusinessConfig.mapsUrl && publicBusinessConfig.mapsUrl !== "#";
  const hasWebsite = publicBusinessConfig.websiteUrl && publicBusinessConfig.websiteUrl !== "#";

  return (
    <main className="pageShell">
      <div className="pageGlow pageGlowOne" />
      <div className="pageGlow pageGlowTwo" />

      <div className="page">
        <header className="topbar">
          <div>
            <div className="eyebrow">
              {publicBusinessConfig.category} · {publicBusinessConfig.city}
            </div>
            <strong>{publicBusinessConfig.fullName}</strong>
          </div>

          <nav className="topbarActions" aria-label="Acciones principales">
            {hasMaps && (
              <a className="navLink" href={publicBusinessConfig.mapsUrl} target="_blank" rel="noreferrer">
                Cómo llegar
              </a>
            )}
            {hasReviews && (
              <a className="navLink" href={publicBusinessConfig.reviewsUrl} target="_blank" rel="noreferrer">
                Reseñas
              </a>
            )}
            <a className="btn" href={waLink} target="_blank" rel="noreferrer">
              Cotizar por WhatsApp
            </a>
          </nav>
        </header>

        <section className="heroSection">
          <div className="heroGrid">
            <HeroCard />
            <AssistantChat />
          </div>
        </section>

        <section className="trustStrip" aria-label="Información destacada del taller">
          {contactCards.map((item) => (
            <article key={item.title} className="trustItem">
              <span className="trustKicker">{item.title}</span>
              <strong>{item.value}</strong>
              <p>{item.detail}</p>
            </article>
          ))}
        </section>

        <section className="contentSection" id="servicios">
          <div className="sectionIntro">
            <span className="sectionTag">Servicios</span>
            <h2>Atenciones pensadas para resolver rápido y explicar mejor cada decisión.</h2>
            <p>
              La portada ahora comunica con datos reales del negocio, accesos directos a Maps y reseñas,
              y una estructura preparada para convertir mejor en cualquier dispositivo.
            </p>
          </div>

          <div className="servicesGrid">
            {services.map((service) => (
              <article key={service.title} className="infoCard serviceCard">
                <span className="cardAccent" />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="splitSection">
          <div className="infoCard largeCard">
            <span className="sectionTag">Por qué elegir AlbertCar</span>
            <h2>Más confianza local, mejor lectura y acciones visibles desde el primer segundo.</h2>
            <ul className="checkList">
              {benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="infoCard panelCard">
            <span className="sectionTag">Información del taller</span>
            <h2>Datos reales y accesos directos.</h2>
            <div className="detailList" aria-label="Datos del negocio">
              <div>
                <span>Categoría</span>
                <strong>{publicBusinessConfig.category}</strong>
              </div>
              <div>
                <span>Ciudad</span>
                <strong>{publicBusinessConfig.city}</strong>
              </div>
              <div>
                <span>Sitio web</span>
                {hasWebsite ? (
                  <a href={publicBusinessConfig.websiteUrl} target="_blank" rel="noreferrer">
                    {publicBusinessConfig.websiteUrl.replace(/^https?:\/\//, "")}
                  </a>
                ) : (
                  <strong>No configurado</strong>
                )}
              </div>
              <div>
                <span>Teléfono</span>
                <a href={phoneLink}>{publicBusinessConfig.displayPhone}</a>
              </div>
            </div>
            <div className="ctaRow compactRow">
              <a className="btn" href={waLink} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              {hasMaps && (
                <a className="btn secondary" href={publicBusinessConfig.mapsUrl} target="_blank" rel="noreferrer">
                  Maps
                </a>
              )}
              {hasReviews && (
                <a className="btn secondary" href={publicBusinessConfig.reviewsUrl} target="_blank" rel="noreferrer">
                  Google
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="contentSection" id="como-funciona">
          <div className="sectionIntro compact">
            <span className="sectionTag">Proceso</span>
            <h2>Un flujo simple para convertir visitas en conversaciones reales.</h2>
          </div>

          <div className="processGrid">
            {process.map((item) => (
              <article key={item.step} className="infoCard processCard">
                <span className="processStep">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contentSection" id="faq">
          <div className="sectionIntro compact">
            <span className="sectionTag">Preguntas frecuentes</span>
            <h2>Respuestas rápidas antes de escribir o llamar.</h2>
          </div>

          <div className="faqGrid">
            {faqItems.map((item) => (
              <details key={item.question} className="faqItem">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="finalCta">
          <div>
            <span className="sectionTag">Contacto directo</span>
            <h2>Servicio automotriz AlbertCar listo para atender desde cualquier dispositivo.</h2>
            <p>
              Usa WhatsApp para cotizar, llama al taller o abre la ubicación en Google Maps. El sitio quedó
              preparado para verse sólido en móvil, tablet y escritorio sin perder claridad comercial.
            </p>
          </div>
          <div className="ctaStack">
            <a className="btn" href={waLink} target="_blank" rel="noreferrer">
              Abrir WhatsApp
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
        </section>
      </div>

      <div className="mobileBar">
        <div className="mobileBarGrid">
          <a className="mobileBarBtn" href={waLink} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a className="mobileBarBtn secondaryBarBtn" href={phoneLink}>
            Llamar
          </a>
        </div>
      </div>
    </main>
  );
}
