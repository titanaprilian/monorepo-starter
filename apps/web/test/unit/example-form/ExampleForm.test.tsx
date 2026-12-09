import '@testing-library/jest-dom';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExampleForm } from '@/modules/example-form';

describe('ExampleForm', () => {
  it('shows validation errors on invalid submission and displays submitted values when valid', async () => {
    const user = userEvent.setup();
    render(<ExampleForm />);

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(
      await screen.findByText('Name must be at least 3 characters')
    ).toBeInTheDocument();
    expect(
      await screen.findByText('Enter a valid email address')
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText('Name'), 'Jane Doe');
    await user.type(screen.getByLabelText('Email'), 'jane@example.com');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(await screen.findByText('Valid submission:')).toBeInTheDocument();
    expect(screen.getByText('Name: Jane Doe')).toBeInTheDocument();
    expect(screen.getByText('Email: jane@example.com')).toBeInTheDocument();
  });
});
