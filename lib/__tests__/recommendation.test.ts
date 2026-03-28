import { describe, expect, it } from 'vitest';

import { fallbackRecommendation } from '@/lib/recommendation';
import type { OilForm } from '@/lib/types';

const baseForm: OilForm = {
  patente: '',
  marca: '',
  modelo: '',
  anio: '',
  motor: '',
  kilometraje: '',
  combustible: '',
  nombre: '',
  telefono: '',
};

describe('fallbackRecommendation', () => {
  it('prioriza diésel y kilometraje alto', () => {
    const result = fallbackRecommendation({
      ...baseForm,
      marca: 'Ford',
      kilometraje: '160000',
      combustible: 'Diésel',
    });

    expect(result.aceite).toBe('10W-40 diésel semisintético');
    expect(result.filtro).toContain('diésel');
  });

  it('recomienda 0W-20 para Toyota moderno con kilometraje moderado', () => {
    const result = fallbackRecommendation({
      ...baseForm,
      marca: 'Toyota',
      kilometraje: '80000',
      combustible: 'Bencina',
    });

    expect(result.aceite).toBe('0W-20 sintético');
    expect(result.filtro).toContain('Toyota');
  });

  it('usa recomendación conservadora en kilometraje alto no diésel', () => {
    const result = fallbackRecommendation({
      ...baseForm,
      marca: 'Mazda',
      kilometraje: '140000',
      combustible: 'Gasolina',
    });

    expect(result.aceite).toBe('10W-40 semisintético');
    expect(result.motivo).toContain('kilometraje alto');
  });
});
