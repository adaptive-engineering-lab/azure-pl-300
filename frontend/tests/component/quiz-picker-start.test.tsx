import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

let poolCount = 12;
vi.mock('../../src/lib/supabase', () => {
  const b: Record<string, unknown> = {};
  for (const m of ['select', 'eq']) b[m] = () => b;
  b.then = (resolve: (v: unknown) => unknown) =>
    Promise.resolve({ data: null, count: poolCount, error: null }).then(resolve);
  return { supabase: () => ({ from: () => b }) };
});

vi.mock('../../src/lib/questions/useModules', () => ({
  useModules: () => ({
    loading: false,
    modules: [
      { topic: 'Module A', domain: 'prepare-data', count: 12 },
      { topic: 'Module B', domain: 'prepare-data', count: 12 },
    ],
  }),
}));
vi.mock('../../src/lib/auth/AuthProvider', () => ({
  useAuth: () => ({ user: null, session: null, loading: false, signOut: async () => {} }),
}));
vi.mock('../../src/lib/history/useQuizSummaries', () => ({
  useQuizSummaries: () => ({ loading: false, error: null, summaries: new Map() }),
}));

const navigate = vi.fn();
vi.mock('react-router-dom', async (orig) => ({
  ...(await orig<typeof import('react-router-dom')>()),
  useNavigate: () => navigate,
}));

import QuizSelectPage from '../../src/pages/QuizSelectPage';

function renderPicker(search = '') {
  render(
    <MemoryRouter initialEntries={[`/learn/quiz${search}`]}>
      <QuizSelectPage />
    </MemoryRouter>,
  );
}

describe('Quiz picker start actions', () => {
  beforeEach(() => {
    navigate.mockClear();
    poolCount = 12;
  });

  it('places Start quiz and Quick 5 right after the selected module only', async () => {
    renderPicker('?topic=Module A');
    const start = await screen.findByRole('button', { name: /Start quiz \(12 questions\)/ });
    expect(screen.getAllByRole('button', { name: /Start quiz/ })).toHaveLength(1);
    const pillA = screen.getByRole('button', { name: /Module A/ });
    expect(pillA.nextElementSibling).toContainElement(start);

    fireEvent.click(screen.getByRole('button', { name: /Module B/ }));
    const startB = await screen.findByRole('button', { name: /Start quiz/ });
    expect(screen.getByRole('button', { name: /Module B/ }).nextElementSibling).toContainElement(startB);
  });

  it('Start quiz runs the full module; Quick 5 adds n=5', async () => {
    renderPicker('?topic=Module A');
    fireEvent.click(await screen.findByRole('button', { name: /Start quiz/ }));
    expect(navigate).toHaveBeenLastCalledWith('/learn/quiz/session?topic=Module+A');
    fireEvent.click(screen.getByRole('button', { name: 'Quick 5' }));
    expect(navigate).toHaveBeenLastCalledWith('/learn/quiz/session?topic=Module+A&n=5');
  });

  it('hides Quick 5 when the quiz is already 5 questions or fewer', async () => {
    poolCount = 5;
    renderPicker('?topic=Module A');
    const start = await screen.findByRole('button', { name: /Start quiz \(5 questions\)/ });
    expect(within(start.parentElement!).queryByRole('button', { name: 'Quick 5' })).toBeNull();
  });
});
