'use client';

import { ThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

const Provider = ({ children }: Props) => {
  return (
    <ThemeProvider attribute='class' enableSystem>
      {children}
    </ThemeProvider>
  );
};

export default Provider;