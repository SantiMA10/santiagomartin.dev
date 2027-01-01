import type { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import { getDocumentPaths } from 'outstatic/server';

import Container from '../../components/Container';
import { OutstaticMDXContainer } from '../../components/MDXContainer';
import { type MarkdownSource, serializeMarkdown } from '../../lib/content';
import { getDocumentBySlug } from '../../lib/documents';

interface Props {
	page: {
		content: MarkdownSource;
	};
	githubUrl: string;
}

const BlogPost: NextPage<Props> = ({ page, githubUrl }: Props) => {
	const { content, ...meta } = page;

	return (
		<Container customMeta={{ ...meta }}>
			{page.content && <OutstaticMDXContainer source={content} githubUrl={githubUrl} />}
		</Container>
	);
};

export default BlogPost;

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
	if (typeof params?.slug !== 'string') {
		return {
			props: {},
			notFound: true,
		};
	}

	try {
		const page = getDocumentBySlug('posts', params.slug, [
			'title',
			'publishedAt',
			'slug',
			'content',
		]);

		if (!page) {
			return { notFound: true };
		}

		return {
			props: {
				page: {
					...page,
					content: await serializeMarkdown(page.content),
				},
				githubUrl: `https://github.com/SantiMA10/santiagomartin.dev/edit/main/data/outstatic/content/posts/${params.slug}.md`,
			},
		};
	} catch {
		return {
			props: {},
			notFound: true,
		};
	}
};

export const getStaticPaths: GetStaticPaths = async () => {
	return {
		paths: getDocumentPaths('posts'),
		fallback: false,
	};
};
