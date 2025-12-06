// ============================================
// jest.setup.tsx
// ============================================
import '@testing-library/jest-dom';

// Mock pour Next.js Link
jest.mock('next/link', () => {
  return function MockNextLink({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) {
    return <a href={href}>{children}</a>;
  };
});

