import { vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Login from '../Login.jsx';

const loginMock = vi.fn(() => Promise.resolve());
const formValues = { email: '', password: '' };

vi.mock('react-hook-form', () => ({
  useForm: () => ({
    register: (name) => ({
      name,
      onChange: (event) => {
        formValues[name] = event.target.value;
      },
      onBlur: () => {},
      ref: () => {},
      value: formValues[name],
    }),
    handleSubmit: (cb) => (event) => {
      event?.preventDefault?.();
      return cb({ ...formValues });
    },
    formState: { isSubmitting: false },
  }),
}));

vi.mock('../../context/AuthContext.jsx', () => ({
  useAuth: () => ({
    login: loginMock,
  }),
}));

describe('Login page', () => {
  beforeEach(() => {
    loginMock.mockClear();
    formValues.email = '';
    formValues.password = '';
  });

  it('submits credentials', async () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'user@test.com' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'Password123!' } });
    fireEvent.submit(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() =>
      expect(loginMock).toHaveBeenCalledWith({ email: 'user@test.com', password: 'Password123!' }),
    );
  });
});

