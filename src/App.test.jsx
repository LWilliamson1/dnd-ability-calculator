import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

test('lists all six abilities at the minimum score', () => {
  render(<App />);
  for (const name of ['STRENGTH', 'DEXTERITY', 'CONSTITUTION', 'INTELLIGENCE', 'WISDOM', 'CHARISMA']) {
    expect(screen.getByRole('combobox', { name })).toHaveValue('6');
    expect(screen.getByLabelText(`${name} total`)).toHaveTextContent('6');
    expect(screen.getByLabelText(`${name} modifier`)).toHaveTextContent('-2');
  }
  expect(screen.getByLabelText('Point budget')).toHaveValue('200');
  expect(screen.getByLabelText('Points spent')).toHaveTextContent('60');
});

test('choosing a score updates total, modifier and points spent', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.selectOptions(screen.getByRole('combobox', { name: 'STRENGTH' }), '15');

  expect(screen.getByLabelText('STRENGTH total')).toHaveTextContent('15');
  expect(screen.getByLabelText('STRENGTH modifier')).toHaveTextContent('2');
  expect(screen.getByLabelText('Points spent')).toHaveTextContent(String(50 + 38));
});

test('racial bonus raises total and modifier but costs no points', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.selectOptions(screen.getByRole('combobox', { name: 'DEXTERITY' }), '15');
  await user.type(screen.getByLabelText('DEXTERITY racial bonus'), '2');

  expect(screen.getByLabelText('DEXTERITY total')).toHaveTextContent('17');
  expect(screen.getByLabelText('DEXTERITY modifier')).toHaveTextContent('3');
  expect(screen.getByLabelText('Points spent')).toHaveTextContent(String(50 + 38));
});

test('point budget is editable', async () => {
  const user = userEvent.setup();
  render(<App />);
  const budget = screen.getByLabelText('Point budget');

  await user.clear(budget);
  await user.type(budget, '150');

  expect(budget).toHaveValue('150');
});
