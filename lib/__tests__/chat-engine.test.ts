import { describe, expect, it } from 'vitest';

import {
  createServiceResponse,
  createStartResponse,
  normalizeServiceMessage,
} from '@/lib/chat-engine';

describe('chat-engine', () => {
  it('normaliza servicios esperados desde texto libre', () => {
    expect(normalizeServiceMessage('Necesito cambio de aceite')).toBe('oil_change');
    expect(normalizeServiceMessage('Quiero una mantención completa')).toBe('maintenance');
    expect(normalizeServiceMessage('Revisar frenos')).toBe('brakes');
    expect(normalizeServiceMessage('Diagnóstico por testigo encendido')).toBe('diagnostic');
    expect(normalizeServiceMessage('lavado')).toBeNull();
  });

  it('crea la respuesta inicial del asistente', () => {
    expect(createStartResponse()).toEqual({
      reply: '¿Qué servicio desea realizar?',
      next: 'await_service',
    });
  });

  it('muestra el formulario cuando se solicita cambio de aceite', () => {
    expect(createServiceResponse('Cambio de aceite', 'await_service')).toEqual({
      reply: 'Perfecto. Complete los datos para recomendar aceite y filtro.',
      next: 'show_oil_form',
      form: { type: 'oil_change' },
    });
  });

  it('reinicia al saludo cuando el estado es start y no reconoce servicio', () => {
    expect(createServiceResponse('hola', 'start')).toEqual(createStartResponse());
  });

  it('guía al usuario cuando no reconoce el servicio en flujo activo', () => {
    expect(createServiceResponse('alineación', 'await_service')).toEqual({
      reply: 'Seleccione un servicio o escriba cambio de aceite.',
      next: 'await_service',
    });
  });
});
