import matter from 'gray-matter';
import type { MDXRemoteSerializeResult } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';

export type MarkdownSource = MDXRemoteSerializeResult<Record<string, unknown>>;

export interface GetContentBy {
	metadata: Record<string, string>;
	source: MarkdownSource;
}

/**
 * The content is Markdown with some raw HTML in it (e.g. `style="float: right"`),
 * which is not valid MDX, so it is compiled as Markdown.
 */
export function serializeMarkdown(content: string): Promise<MarkdownSource> {
	return serialize(content, {
		mdxOptions: {
			format: 'md',
			remarkPlugins: [remarkGfm],
			rehypePlugins: [rehypeRaw],
		},
	});
}

export async function getContentByUrl(url: string): Promise<GetContentBy> {
	const response = await fetch(url);
	const { data, content } = matter(await response.text());

	return {
		metadata: data,
		source: await serializeMarkdown(content),
	};
}
