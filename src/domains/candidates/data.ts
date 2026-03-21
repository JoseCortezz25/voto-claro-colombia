import type { Candidate } from './types';

export const TOPICS: string[] = [
  'Economía',
  'Salud',
  'Educación',
  'Seguridad',
  'Medio Ambiente',
  'Corrupción'
];

export const CANDIDATES: Candidate[] = [
  {
    id: 'candidato-a',
    name: 'Candidato A',
    party: 'Partido A',
    color: 'bg-blue-600',
    summary:
      'Resumen del candidato A. Sus propuestas se centran en el desarrollo económico y la reducción de la desigualdad.',
    proposals: {
      Economía:
        'Propuesta económica del candidato A con enfoque en inversión social y reducción de pobreza.',
      Salud:
        'Propuesta de salud universal y gratuita para todos los colombianos.',
      Educación:
        'Educación pública de calidad con inversión en infraestructura y docentes.',
      Seguridad:
        'Política de seguridad basada en presencia del Estado y programas sociales.',
      'Medio Ambiente':
        'Transición energética y protección de ecosistemas estratégicos.',
      Corrupción:
        'Fortalecimiento de instituciones de control y transparencia gubernamental.'
    }
  },
  {
    id: 'candidato-b',
    name: 'Candidato B',
    party: 'Partido B',
    color: 'bg-emerald-600',
    summary:
      'Resumen del candidato B. Sus propuestas priorizan la seguridad y el crecimiento económico privado.',
    proposals: {
      Economía:
        'Propuesta económica del candidato B con enfoque en atracción de inversión extranjera.',
      Salud:
        'Sistema mixto de salud con mayor participación del sector privado.',
      Educación: 'Alianzas público-privadas para mejorar la calidad educativa.',
      Seguridad: 'Refuerzo de fuerzas militares y policiales con más recursos.',
      'Medio Ambiente':
        'Desarrollo sostenible compatible con la industria extractiva.',
      Corrupción:
        'Digitalización del Estado para reducir discrecionalidad y corrupción.'
    }
  },
  {
    id: 'candidato-c',
    name: 'Candidato C',
    party: 'Partido C',
    color: 'bg-violet-600',
    summary:
      'Resumen del candidato C. Sus propuestas tienen un enfoque regional y descentralizado.',
    proposals: {
      Economía:
        'Economía regional con descentralización fiscal y apoyo a pequeños productores.',
      Salud: 'Fortalecimiento de hospitales regionales y medicina preventiva.',
      Educación:
        'Educación pertinente y contextualizada a las necesidades locales.',
      Seguridad:
        'Seguridad comunitaria con participación ciudadana y paz territorial.',
      'Medio Ambiente':
        'Economía circular y valorización de los saberes campesinos.',
      Corrupción: 'Veedurías ciudadanas y rendición de cuentas a nivel local.'
    }
  }
];
