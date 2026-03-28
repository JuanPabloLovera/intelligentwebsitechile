import { describe, expect, it } from 'vitest';

import { sanitizeChatRequest, sanitizeOilForm, validateOilForm } from '@/lib/validation';

describe('validation', () => {
  it('sanea el formulario y normaliza campos clave', () => {
    const result = sanitizeOilForm({
      patente: ' ab-cd 12 ',
      telefono: '+56 9 1234 5678',
      anio: ' 2020 ',
      kilometraje: '150.000 km',
      marca: ' Toyota ',
      modelo: ' Yaris ',
      combustible: ' Bencina ',
    });

    expect(result.patente).toBe('AB-CD 12');
    expect(result.telefono).toBe('56912345678');
    expect(result.anio).toBe('2020');
    expect(result.kilometraje).toBe('150000');
    expect(result.marca).toBe('Toyota');
  });

  it('devuelve errores cuando faltan campos requeridos', () => {
    const result = validateOilForm({
      marca: '',
      modelo: '',
      anio: '20',
      combustible: '',
    });

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('La marca es obligatoria.');
    expect(result.errors).toContain('El modelo es obligatorio.');
    expect(result.errors).toContain('El año debe tener 4 dígitos.');
    expect(result.errors).toContain('El combustible es obligatorio.');
  });

  it('acepta un formulario válido', () => {
    const result = validateOilForm({
      marca: 'Kia',
      modelo: 'Rio',
      anio: '2018',
      combustible: 'Bencina',
      kilometraje: '98000',
    });

    expect(result.isValid).toBe(true);
    expect(result.data.marca).toBe('Kia');
  });

  it('sanea requests inválidos con un fallback seguro', () => {
    expect(sanitizeChatRequest(null)).toEqual({ step: 'start' });
  });
});
