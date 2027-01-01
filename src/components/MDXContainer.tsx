import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote';
import type { ComponentProps } from 'react';

import type { MarkdownSource } from '../lib/content';

interface Props {
	source: MarkdownSource;
	githubUrl?: string;
}

const components = {
	a: ({ href, ...props }: ComponentProps<'a'>) => {
		if (href?.includes('http')) {
			return <a {...props} href={href} target="_black" rel="noreferrer" />;
		}

		return <Link {...props} href={href || '#'} />;
	},
};

const outstaticComponents = {
	...components,
	img: ({ src, alt, width, height }: ComponentProps<'img'>) => (
		<span style={{ display: 'block', textAlign: 'center' }}>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img src={src} alt={alt} width={width} height={height} />
		</span>
	),
};

export function MDXContainer({
	source,
	githubUrl,
	components: customComponents = components,
}: Props & { components?: ComponentProps<typeof MDXRemote>['components'] }) {
	return (
		<>
			<MDXRemote {...source} components={customComponents} />

			{githubUrl && (
				<a className="my-6" href={githubUrl} target="_black" rel="noreferrer">
					Editar en GitHub
				</a>
			)}
			<div
				dangerouslySetInnerHTML={{ __html: '<!-- You will not be able to see this text. -->' }}
			></div>
		</>
	);
}

export function OutstaticMDXContainer(props: Props) {
	return <MDXContainer {...props} components={outstaticComponents} />;
}
