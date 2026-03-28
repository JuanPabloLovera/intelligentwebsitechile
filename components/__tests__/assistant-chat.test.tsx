import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AssistantChat } from '@/components/assistant-chat';

const fetchMock = vi.fn();

describe('AssistantChat', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
    fetchMock.mockReset();
  });

  it('inicia la conversación y muestra el formulario al elegir cambio de aceite', async () => {
    fetchMock
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ reply: '¿Qué servicio desea realizar?', next: 'await_service' }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          reply: 'Perfecto. Complete los datos para recomendar aceite y filtro.',
          next: 'show_oil_form',
          form: { type: 'oil_change' },
        }),
      });

    render(<AssistantChat />);

    expect(await screen.findByText('¿Qué servicio desea realizar?')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Cambio de aceite' }));

    expect(
      await screen.findByText('Perfecto. Complete los datos para recomendar aceite y filtro.'),
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Patente')).toBeInTheDocument();
  });

  it('muestra un mensaje amigable cuando falla el inicio', async () => {
    fetchMock.mockRejectedValueOnce(new Error('network error'));

    render(<AssistantChat />);

    expect(
      await screen.findByText('No fue posible iniciar el asistente. Revise la conexión e intente nuevamente.'),
    ).toBeInTheDocument();
  });

  it('envía mensajes libres al presionar Enter', async () => {
    fetchMock
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ reply: '¿Qué servicio desea realizar?', next: 'await_service' }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          reply: 'Indique marca, modelo y año para orientar la mantención.',
          next: 'done',
        }),
      });

    render(<AssistantChat />);

    await screen.findByText('¿Qué servicio desea realizar?');

    const input = screen.getByPlaceholderText('Escriba aquí...');
    await userEvent.type(input, 'Mantención{enter}');

    expect((await screen.findAllByText('Mantención')).length).toBeGreaterThan(0);
    expect(
      await screen.findByText('Indique marca, modelo y año para orientar la mantención.'),
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });
  });
});
