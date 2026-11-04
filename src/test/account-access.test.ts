import { describe, expect, it, vi } from 'vitest';
import { isRedirect } from '@tanstack/react-router';

const getUser = vi.hoisted(() => vi.fn());
vi.mock('@/integrations/supabase/client', () => ({ supabase: { auth: { getUser } } }));
import { requireAccount, needsEmailConfirmation } from '@/lib/auth';

describe('Account access', () => {
  it('blocks signed-out visitors from the protected dashboard', async () => {
    getUser.mockResolvedValue({ data: { user: null }, error: null });
    let caught: unknown;
    try { await requireAccount(); } catch (error) { caught = error; }
    expect(isRedirect(caught)).toBe(true);
    expect((caught as { options: { to: string } }).options.to).toBe('/auth');
  });
  it('allows a verified signed-in user', async () => {
    getUser.mockResolvedValue({ data: { user: { id: 'verified-user' } }, error: null });
    expect(await requireAccount()).toEqual({ user: { id: 'verified-user' } });
  });
  it('rejects an invalid session even if user data exists', async () => {
    getUser.mockResolvedValue({ data: { user: { id: 'stale-user' } }, error: { message: 'expired' } });
    await expect(requireAccount()).rejects.toMatchObject({ options: { to: '/auth' } });
  });
  it('does not treat signup without a session as signed in', () => {
    expect(needsEmailConfirmation(null)).toBe(true);
    expect(needsEmailConfirmation({ access_token: 'confirmed' })).toBe(false);
  });
});