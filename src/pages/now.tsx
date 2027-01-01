import type { GetStaticProps, NextPage } from 'next';
import { getDocumentBySlug } from 'outstatic/server';

import Container from '../components/Container';
import { OutstaticMDXContainer } from '../components/MDXContainer';
import { type MarkdownSource, serializeMarkdown } from '../lib/content';

interface Props {
	page: {
		content: MarkdownSource;
	};
	githubUrl: string;
}

const Now: NextPage<Props> = ({ page, githubUrl }: Props) => {
	const { content, ...metadata } = page;

	return (
		<Container customMeta={{ ...metadata }}>
			<OutstaticMDXContainer source={content} githubUrl={githubUrl} />
		</Container>
	);
};

export default Now;

export const getStaticProps: GetStaticProps<Props> = async () => {
	const page = getDocumentBySlug('pages', 'now', ['title', 'publishedAt', 'slug', 'content']);

	if (!page) {
		throw new Error('The "now" page was not found, check OST_CONTENT_PATH');
	}

	return {
		props: {
			page: {
				...page,
				content: await serializeMarkdown(page.content),
			},
			githubUrl: `https://github.com/SantiMA10/santiagomartin.dev/edit/main/data/outstatic/content/pages/now.md`,
		},
	};
};
