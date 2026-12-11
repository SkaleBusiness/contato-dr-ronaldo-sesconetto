export interface SpecialtyArea {
  id: string;
  label: string;
}

const WHATSAPP_NUMBER = '556481110077';
const WHATSAPP_MESSAGE =
  'Olá, vim pelo instagram e quero falar com o atendimento do Dr. Ronaldo Sesconetto.';

export const DOCTOR_PROFILE = {
  name: 'Dr. Ronaldo Sesconetto',
  displayName: 'DR. RONALDO SESCONETTO',
  specialty: 'UROLOGISTA',
  crm: 'CRM-GO 8170',
  city: 'Rio Verde – GO',
  tagline: 'Experiência, tecnologia e precisão no cuidado com a saúde urológica.',
  portraitUrl: '/assets/aistudio/FOTOS_EDITADAS_RONALDO_SESCONETTO_ba65d4af.png',
  portraitAlt: 'Dr. Ronaldo Sesconetto, Urologista em Rio Verde – GO',
  whatsappDisplay: '+55 64 8111-0077',
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  clinicName: 'Clínica Nucleo',
  mapsUrl: 'https://share.google/zdi8gT0kYtQMpUkjC',
  websiteDisplay: 'drronaldosesconetto.com.br',
  websiteUrl: 'https://drronaldosesconetto.com.br/',
} as const;

export const EXPERTISE_AREAS: readonly SpecialtyArea[] = [
  { id: 'saude-homem', label: 'Saúde do homem' },
  { id: 'vasectomia', label: 'Vasectomia' },
  { id: 'fimose', label: 'Tratamento da fimose' },
  { id: 'disfuncao-eretil', label: 'Disfunção erétil' },
  { id: 'calculos', label: 'Cálculos urinários' },
  { id: 'prostata', label: 'Tratamentos da próstata' },
  { id: 'oncologia', label: 'Urologia oncológica' },
  { id: 'minimamente-invasivas', label: 'Cirurgias urológicas minimamente invasivas' },
] as const;

export const SKALE_SIGNATURE = {
  label: 'Gestão de tráfego pago e marketing por Skale Marketing',
  instagramHandle: '@skale.business',
  logoUrl: '/assets/aistudio/logomarca_skale_ef9afbc7.png',
  logoAlt: 'Skale Marketing',
  instagramUrl: 'https://www.instagram.com/skale.business/',
} as const;
