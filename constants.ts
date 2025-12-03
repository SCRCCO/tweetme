import { Topic } from './types';

export const TOPICS: Topic[] = [
  {
    id: 'science',
    label: 'Scienza',
    icon: '🧬',
    promptContext: 'una curiosità scientifica incredibile o una scoperta recente',
  },
  {
    id: 'history',
    label: 'Storia',
    icon: '🏛️',
    promptContext: 'un fatto storico poco conosciuto o un aneddoto affascinante',
  },
  {
    id: 'tech',
    label: 'Tecnologia',
    icon: '🤖',
    promptContext: 'una innovazione tecnologica futuristica o un fatto sul mondo digitale',
  },
  {
    id: 'nature',
    label: 'Natura',
    icon: '🌿',
    promptContext: 'una curiosità sul regno animale o sui fenomeni naturali',
  },
  {
    id: 'space',
    label: 'Spazio',
    icon: '🪐',
    promptContext: 'un fatto misterioso sull\'universo, i pianeti o l\'esplorazione spaziale',
  },
  {
    id: 'psychology',
    label: 'Psicologia',
    icon: '🧠',
    promptContext: 'un fatto interessante sul comportamento umano o la mente',
  },
];
