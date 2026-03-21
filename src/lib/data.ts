export type Topic =
  | 'Economía'
  | 'Salud'
  | 'Educación'
  | 'Seguridad'
  | 'Medio Ambiente'
  | 'Infraestructura';

export interface Candidate {
  id: string;
  name: string;
  party: string;
  color: string;
  summary: string;
  proposals: Record<Topic, string>;
  analysis: Record<Topic, string>;
}

export const topics: Topic[] = [
  'Economía',
  'Salud',
  'Educación',
  'Seguridad',
  'Medio Ambiente',
  'Infraestructura'
];

// Utilizamos datos genéricos y neutrales para mantener la imparcialidad de la herramienta.
// Estos datos pueden ser reemplazados por los planes de gobierno reales.
export const candidates: Candidate[] = [
  {
    id: 'candidato-a',
    name: 'Candidato A',
    party: 'Movimiento Innovación',
    color: 'bg-[#003893]', // Blue accent
    summary:
      'Enfoque en la modernización tecnológica del estado y transición energética acelerada.',
    proposals: {
      Economía:
        'Reducción de impuestos a pymes tecnológicas y fomento a la inversión extranjera en energías limpias. Creación de 500,000 empleos verdes.',
      Salud:
        'Digitalización total del sistema de salud (historias clínicas unificadas) y fortalecimiento de la red pública hospitalaria en zonas rurales.',
      Educación:
        'Educación superior pública gratuita para estratos 1, 2 y 3. Inclusión obligatoria de programación y bilingüismo desde la primaria.',
      Seguridad:
        'Uso de inteligencia artificial y drones para vigilancia urbana. Reforma policial enfocada en derechos humanos y ciberseguridad.',
      'Medio Ambiente':
        'Prohibición gradual del fracking y deforestación cero para 2030. Impulso a la bioeconomía en la región amazónica.',
      Infraestructura:
        'Construcción de red ferroviaria nacional para carga y trenes de cercanías en las principales áreas metropolitanas.'
    },
    analysis: {
      Economía:
        '**Viabilidad financiera moderada.** La reducción de impuestos requiere una reforma tributaria estructural para no aumentar el déficit fiscal. La creación de 500,000 empleos depende de inversión privada extranjera que está sujeta a condiciones macroeconómicas globales, no solo a voluntad política.',
      Salud:
        '**Viabilidad técnica compleja.** Aunque la digitalización es necesaria, la falta de conectividad en zonas rurales de Colombia es una barrera técnica inmensa. Requiere una inversión inicial multimillonaria en infraestructura de telecomunicaciones antes de implementar el software.',
      Educación:
        '**Alta barrera fiscal.** La educación superior gratuita universal cuesta aproximadamente 2-3 billones de pesos anuales adicionales. Su viabilidad depende de una reasignación drástica del Presupuesto General de la Nación o nueva deuda.',
      Seguridad:
        '**Viabilidad legal y técnica moderada.** El uso de IA y drones enfrenta vacíos legales en Colombia respecto a la privacidad y protección de datos (Ley 1581). Financieramente es factible mediante cooperación internacional.',
      'Medio Ambiente':
        '**Políticamente muy difícil.** Prohibir el fracking y frenar la exploración choca con intereses económicos fuertes y reduce las regalías a corto plazo, las cuales financian gran parte de los programas sociales propuestos.',
      Infraestructura:
        '**Viabilidad financiera baja a corto plazo.** Los proyectos ferroviarios toman décadas, requieren consultas previas complejas y vigencias futuras que comprometen presupuestos de varios gobiernos consecutivos.'
    }
  },
  {
    id: 'candidato-b',
    name: 'Candidato B',
    party: 'Unión Cívica',
    color: 'bg-[#CE1126]', // Red accent
    summary:
      'Prioridad en la seguridad ciudadana, austeridad fiscal y fortalecimiento del sector agropecuario.',
    proposals: {
      Economía:
        'Austeridad en el gasto público, reducción del tamaño del estado y subsidios directos al sector agropecuario para garantizar soberanía alimentaria.',
      Salud:
        'Mantenimiento del sistema mixto actual con mayor regulación a las EPS. Creación de un fondo nacional para enfermedades huérfanas.',
      Educación:
        'Sistema de vouchers educativos para que los padres elijan el colegio de sus hijos. Fortalecimiento de la educación técnica y tecnológica (SENA).',
      Seguridad:
        'Aumento del pie de fuerza policial en 50,000 unidades. Endurecimiento de penas para reincidentes y construcción de megacárceles.',
      'Medio Ambiente':
        'Explotación responsable de recursos naturales con altas compensaciones ambientales. Reforestación comercial como motor económico.',
      Infraestructura:
        'Priorización de vías terciarias para conectar al campo con las ciudades y finalización de las vías 4G y 5G.'
    },
    analysis: {
      Economía:
        '**Viabilidad política moderada.** Reducir el tamaño del estado enfrenta fuerte oposición sindical y política en el Congreso. Los subsidios agrícolas son viables financieramente, pero pueden violar acuerdos de la OMC si no se estructuran adecuadamente.',
      Salud:
        '**Alta viabilidad legal y técnica.** Al mantener el *status quo* con modificaciones menores, no requiere reformas constitucionales. Sin embargo, no resuelve los problemas estructurales de deuda acumulada de las EPS con las clínicas.',
      Educación:
        '**Viabilidad política muy baja.** El sistema de vouchers enfrenta oposición total de sindicatos (FECODE) y requiere una reforma constitucional profunda al modelo de transferencias del Sistema General de Participaciones.',
      Seguridad:
        '**Viabilidad financiera compleja.** Aumentar 50,000 policías requiere un incremento permanente en el gasto de funcionamiento (nómina y pensiones) del Ministerio de Defensa, lo cual es difícil de sostener con la regla fiscal actual.',
      'Medio Ambiente':
        '**Alta viabilidad a corto plazo.** Continúa el modelo económico actual. Sin embargo, enfrenta altos riesgos legales por tutelas, consultas previas y licencias ambientales que frecuentemente frenan estos proyectos.',
      Infraestructura:
        '**Viabilidad técnica y financiera alta.** Da continuidad a proyectos existentes y utiliza esquemas de concesión (APP) ya probados en el país. Las vías terciarias dependen de la capacidad de ejecución de las alcaldías locales.'
    }
  },
  {
    id: 'candidato-c',
    name: 'Candidato C',
    party: 'Frente de Desarrollo',
    color: 'bg-[#FCD116]', // Yellow accent
    summary:
      'Propone un modelo de economía mixta, renta básica universal y descentralización administrativa.',
    proposals: {
      Economía:
        'Implementación gradual de una renta básica universal. Renegociación de TLCs y protección a la industria manufacturera nacional.',
      Salud:
        'Transición hacia un sistema de salud preventivo y 100% público. Eliminación de la intermediación financiera en la salud.',
      Educación:
        'Condonación progresiva de deudas educativas (ICETEX). Aumento del presupuesto para universidades públicas al 1.5% del PIB.',
      Seguridad:
        'Enfoque en seguridad humana: combate a la desigualdad como raíz del delito. Sometimiento a la justicia de bandas criminales con beneficios.',
      'Medio Ambiente':
        'Transición energética justa, prohibición de minería a gran escala en páramos y protección estricta de líderes ambientales.',
      Infraestructura:
        'Mejoramiento de infraestructura escolar y hospitalaria. Sistemas de transporte masivo multimodal y sostenible en ciudades intermedias.'
    },
    analysis: {
      Economía:
        '**Viabilidad financiera muy baja.** Una renta básica universal requiere una reforma tributaria que recaude al menos 3-4 puntos del PIB adicionales. Renegociar TLCs tiene barreras legales internacionales severas y riesgo de sanciones comerciales.',
      Salud:
        '**Viabilidad política y técnica compleja.** Eliminar la intermediación financiera requiere crear una mega-entidad estatal (o fortalecer la ADRES) con capacidades logísticas y de auditoría que hoy no existen, generando un alto riesgo de ineficiencia inicial.',
      Educación:
        '**Viabilidad financiera baja.** Condonar el ICETEX cuesta billones de pesos y descapitaliza la entidad para futuros estudiantes. El aumento al 1.5% del PIB choca directamente con las limitaciones de la regla fiscal.',
      Seguridad:
        '**Viabilidad legal moderada.** El sometimiento a la justicia de bandas criminales requiere marcos legales transicionales que deben ser aprobados por un congreso dividido y revisados por la Corte Constitucional.',
      'Medio Ambiente':
        '**Viabilidad técnica alta, económica baja.** La protección de páramos ya tiene base legal. Sin embargo, la transición energética "justa" sin ingresos mineros a corto plazo genera un hueco fiscal que la propuesta no explica cómo cubrir.',
      Infraestructura:
        '**Viabilidad financiera moderada.** Depende fuertemente del recaudo de impuestos locales (predial, valorización) y transferencias de la nación. Los sistemas de transporte masivo suelen requerir subsidios operativos permanentes.'
    }
  }
];
