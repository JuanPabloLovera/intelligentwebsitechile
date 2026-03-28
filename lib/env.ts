function getOptionalEnv(name: string) {
  return process.env[name]?.trim() || "";
}

const defaultPhone = "56996137720";
const defaultReviewsUrl = "https://g.page/r/CWoha0SCUmhUEBk/review";
const defaultMapsUrl = "https://www.google.com/maps/place/Servicio+automotriz+AlbertCar+%2F+Diagn%C3%B3stico+Avanzado+con+IA/@-33.427399,-70.7473786,17z/data=!3m1!4b1!4m6!3m5!1s0x9662c3f368038f1b:0x54685282446b216a!8m2!3d-33.427399!4d-70.7448037!16s%2Fg%2F11k566b5fv?hl=es-419&authuser=1&entry=ttu&g_ep=EgoyMDI2MDMyNC4wIKXMDSoASAFQAw%3D%3D";
const defaultWebsite = "https://albertcar.vercel.app";

export const publicBusinessConfig = {
  name: getOptionalEnv("NEXT_PUBLIC_BUSINESS_NAME") || "Servicio automotriz AlbertCar",
  fullName:
    getOptionalEnv("NEXT_PUBLIC_BUSINESS_FULL_NAME") ||
    "Servicio automotriz AlbertCar / Diagnóstico Avanzado con IA",
  city: getOptionalEnv("NEXT_PUBLIC_BUSINESS_CITY") || "Cerro Navia, Región Metropolitana",
  address:
    getOptionalEnv("NEXT_PUBLIC_BUSINESS_ADDRESS") ||
    "Libertad 1508, Cerro Navia, Región Metropolitana",
  category: getOptionalEnv("NEXT_PUBLIC_BUSINESS_CATEGORY") || "Taller mecánico",
  phone: getOptionalEnv("NEXT_PUBLIC_PHONE") || defaultPhone,
  displayPhone: getOptionalEnv("NEXT_PUBLIC_PHONE_DISPLAY") || "+56 9 9613 7720",
  whatsapp: getOptionalEnv("NEXT_PUBLIC_WHATSAPP") || defaultPhone,
  websiteUrl: getOptionalEnv("NEXT_PUBLIC_WEBSITE_URL") || defaultWebsite,
  reviewsUrl: getOptionalEnv("NEXT_PUBLIC_GOOGLE_REVIEWS_URL") || defaultReviewsUrl,
  mapsUrl: getOptionalEnv("NEXT_PUBLIC_GOOGLE_MAPS_URL") || defaultMapsUrl,
  rating: getOptionalEnv("NEXT_PUBLIC_GOOGLE_RATING") || "5.0",
  reviewCount: getOptionalEnv("NEXT_PUBLIC_GOOGLE_REVIEW_COUNT") || "4",
  openingHours: getOptionalEnv("NEXT_PUBLIC_OPENING_HOURS") || "Abierto · Cierra a las 11 p. m.",
};

export const azureConfig = {
  endpoint: getOptionalEnv("AZURE_OPENAI_ENDPOINT"),
  apiKey: getOptionalEnv("AZURE_OPENAI_KEY"),
  deployment: getOptionalEnv("AZURE_OPENAI_DEPLOYMENT"),
  apiVersion: getOptionalEnv("AZURE_OPENAI_API_VERSION"),
};

export const cosmosConfig = {
  endpoint: getOptionalEnv("COSMOS_ENDPOINT"),
  key: getOptionalEnv("COSMOS_KEY"),
  databaseId: getOptionalEnv("COSMOS_DATABASE"),
  containerId: getOptionalEnv("COSMOS_CONTAINER"),
};

export function hasAzureConfig() {
  return Boolean(
    azureConfig.endpoint && azureConfig.apiKey && azureConfig.deployment && azureConfig.apiVersion,
  );
}

export function hasCosmosConfig() {
  return Boolean(
    cosmosConfig.endpoint && cosmosConfig.key && cosmosConfig.databaseId && cosmosConfig.containerId,
  );
}
