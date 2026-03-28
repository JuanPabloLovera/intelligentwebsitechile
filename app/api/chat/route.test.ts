import { beforeEach, describe, expect, it, vi } from 'vitest';

const {
  checkRateLimitMock,
  getRequestKeyMock,
  generateRecommendationReplyMock,
  saveInteractionMock,
} = vi.hoisted(() => ({
  checkRateLimitMock: vi.fn(),
  getRequestKeyMock: vi.fn(),
  generateRecommendationReplyMock: vi.fn(),
  saveInteractionMock: vi.fn(),
}));

vi.mock('@/lib/rate-limit', () => ({
  checkRateLimit: checkRateLimitMock,
  getRequestKey: getRequestKeyMock,
}));

vi.mock('@/lib/recommendation', () => ({
  generateRecommendationReply: generateRecommendationReplyMock,
}));

vi.mock('@/lib/storage', () => ({
  saveInteraction: saveInteractionMock,
}));

import { POST } from '@/app/api/chat/route';

describe('POST /api/chat', () => {
  beforeEach(() => {
    checkRateLimitMock.mockReturnValue({ allowed: true, remaining: 20 });
    getRequestKeyMock.mockReturnValue('test-ip');
    generateRecommendationReplyMock.mockResolvedValue({
      reply: 'Respuesta de prueba',
      source: 'fallback',
    });
    saveInteractionMock.mockResolvedValue({ ok: true, skipped: false });
  });

  it('responde con 429 cuando supera el rate limit', async () => {
    checkRateLimitMock.mockReturnValueOnce({ allowed: false, remaining: 0 });

    const response = await POST(new Request('http://localhost/api/chat', { method: 'POST', body: '{}' }));
    const body = await response.json();

    expect(response.status).toBe(429);
    expect(body.error).toBe('rate_limited');
  });

  it('valida el formulario antes de generar recomendación', async () => {
    const response = await POST(
      new Request('http://localhost/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          step: 'submit_oil_form',
          formData: { marca: '', modelo: '', anio: '20', combustible: '' },
        }),
      }),
    );

    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.next).toBe('show_oil_form');
    expect(body.error).toBe('invalid_form');
    expect(generateRecommendationReplyMock).not.toHaveBeenCalled();
  });

  it('genera la recomendación y responde done cuando el formulario es válido', async () => {
    const response = await POST(
      new Request('http://localhost/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          step: 'submit_oil_form',
          formData: {
            marca: 'Toyota',
            modelo: 'Yaris',
            anio: '2020',
            combustible: 'Bencina',
            kilometraje: '65000',
          },
        }),
      }),
    );

    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({ reply: 'Respuesta de prueba', next: 'done' });
    expect(generateRecommendationReplyMock).toHaveBeenCalledOnce();
    expect(saveInteractionMock).toHaveBeenCalledOnce();
  });
});
