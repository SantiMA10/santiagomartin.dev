'use client';

import Container from './Container';

interface Props {
	statusCode: number;
}

export function ErrorMessage({ statusCode }: Props) {
	return (
		<Container customMeta={{ title: `${statusCode} Error - Santiago Martín Agra` }}>
			<h2>😱 Ups! Has encontrado un error {statusCode}.</h2>
			Ni idea de como has llegado aquí, ¿serías tan amable de{' '}
			<a
				href="https://github.com/SantiMA10/santiagomartin.dev/issues/new"
				target="_black"
				rel="noreferrer"
			>
				abrir una issue
			</a>{' '}
			explicando que ha pasado?
		</Container>
	);
}
