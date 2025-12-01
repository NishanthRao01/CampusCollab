import { vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CreateProject from '../CreateProject.jsx';

const { createMock } = vi.hoisted(() => ({
  createMock: vi.fn(() => Promise.resolve()),
}));

vi.mock('../../api/endpoints.js', () => ({
  ProjectAPI: {
    create: createMock,
  },
}));

describe('CreateProject page', () => {
  beforeEach(() => {
    createMock.mockClear();
  });

  it('collects form data and submits', async () => {
    render(
      <MemoryRouter>
        <CreateProject />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: 'New Project' } });
    fireEvent.change(screen.getByLabelText(/Summary/i), { target: { value: 'Summary text' } });
    fireEvent.submit(screen.getByRole('button', { name: /publish project/i }));

    await waitFor(() => expect(createMock).toHaveBeenCalled());
  });
});

