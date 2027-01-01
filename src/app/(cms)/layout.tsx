import 'outstatic/outstatic.css';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
	title: 'Outstatic',
	robots: { index: false },
};

export default function CMSLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			{/* Outstatic scopes its dashboard styles to this id */}
			<body id="outstatic">{children}</body>
		</html>
	);
}
