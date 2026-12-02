// The keyword line of a main heading. Some pages open with a brand line ("Energía con
// menos alarmas sin dueño") that says nothing a person would search for; their <h1> gets
// a first, smaller line with the search words ("Software e IA para empresas de energía"),
// so the heading of the page and its <title> say the same thing. One <h1>, two lines.
// Pages whose headline already names what they are (most services, technologies,
// glossary terms) do not need one.
import type { Lang } from '../i18n';

const KEYS: Record<string, Record<Lang, string>> = {
  home: { es: 'Automatizaciones con IA y software a medida para empresas', en: 'AI automation and custom software for businesses' },
  servicios: { es: 'Servicios de IA, desarrollo de software y diseño web', en: 'AI, software and web design services' },
  sectores: { es: 'Software a medida e IA para cada sector', en: 'Custom software and AI for every industry' },
  glosario: { es: 'Glosario de software, IA y automatización', en: 'Software, AI and automation glossary' },
  contacto: { es: 'Pide presupuesto de software a medida e IA', en: 'Get a quote for custom software and AI' },
  precios: { es: 'Precio del software a medida: cómo se calcula', en: 'Custom software pricing: how it is worked out' },
  veodardental: { es: 'Software gratis para clínicas dentales', en: 'Free software for dental clinics' },
  dentalCambio: { es: 'Cambiar de programa de gestión dental', en: 'Switching dental practice software' },

  'sector:industria': { es: 'Software e IA para industria y fabricación', en: 'Software and AI for manufacturing companies' },
  'sector:logistica': { es: 'Software e IA para logística y transporte', en: 'Software and AI for logistics and transportation' },
  'sector:retail-ecommerce': { es: 'Software e IA para retail y ecommerce', en: 'Software and AI for retail and ecommerce' },
  'sector:salud': { es: 'Software e IA para clínicas y centros de salud', en: 'Software and AI for clinics and medical practices' },
  'sector:seguros': { es: 'Software e IA para aseguradoras y corredurías', en: 'Software and AI for insurers and insurance brokers' },
  'sector:banca-fintech': { es: 'Software e IA para banca y fintech', en: 'Software and AI for banking and fintech' },
  'sector:inmobiliaria-construccion': { es: 'Software e IA para inmobiliarias y constructoras', en: 'Software and AI for real estate and construction' },
  'sector:energia': { es: 'Software e IA para empresas de energía', en: 'Software and AI for energy companies' },
  'sector:educacion': { es: 'Software e IA para centros educativos y de formación', en: 'Software and AI for schools and training centers' },
  'sector:despachos-profesionales': { es: 'Software e IA para despachos de abogados y asesorías', en: 'Software and AI for law firms and accountants' },
  'sector:agroalimentacion': { es: 'Software e IA para empresas agroalimentarias', en: 'Software and AI for agriculture and food companies' },
  'sector:hosteleria-turismo': { es: 'Software e IA para hoteles, restaurantes y turismo', en: 'Software and AI for hotels, restaurants and tourism' },

  'service:configuradores-3d': { es: 'Configurador 3D de producto con precio al instante', en: '3D product configurators with real-time pricing' },
  'service:desarrollo-creativo': { es: 'Desarrollo creativo: animación web y WebGL', en: 'Creative development: web animation and WebGL' },
  'service:diseno-web': { es: 'Diseño web UX/UI a medida para empresas y SaaS', en: 'Custom UX/UI web design for businesses and SaaS' },
  'service:identidad-de-marca': { es: 'Identidad de marca para empresas tecnológicas', en: 'Brand identity design for tech companies' },
  'service:seo-y-visibilidad': { es: 'SEO y visibilidad en buscadores con IA (GEO)', en: 'SEO and visibility in AI search (GEO)' },
};

export const H1_KEY_IDS = Object.keys(KEYS);
/** The keyword line for a page ("home", "sector:energia", "service:diseno-web"…), if it has one. */
export const h1KeyOf = (id: string, lang: Lang): string | undefined => KEYS[id]?.[lang];
