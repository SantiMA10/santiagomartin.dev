import '../styles/global.css';

import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';

import { ErrorMessage } from '../components/ErrorMessage';

export const metadata: Metadata = {
	title: '404 Error - Santiago Martín Agra',
	icons: '/favicon.ico',
};

// The app directory handles every 404, including the ones from the pages directory.
export default function GlobalNotFound() {
	return (
		<html lang="en" suppressHydrationWarning>
			<body>
				<ThemeProvider attribute="class">
					<ErrorMessage statusCode={404} />
				</ThemeProvider>

				<Analytics />
			</body>
		</html>
	);
}
