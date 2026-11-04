import { createFileRoute, Outlet } from '@tanstack/react-router';
import { requireAccount } from '@/lib/auth';

export const Route = createFileRoute('/_authenticated')({
  ssr: false,
  beforeLoad: requireAccount,
  component: Outlet,
});