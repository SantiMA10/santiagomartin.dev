import * as outstatic from 'outstatic/server';

/**
 * Outstatic saves `publishedAt` without quotes, so it is read as a `Date`, but it
 * is a string in the documents saved by older versions. Always use ISO strings, as
 * a `Date` is not serializable and both types can not be compared to sort them.
 */
function withISODate<T extends { publishedAt: unknown }>(document: T) {
	return {
		...document,
		publishedAt: new Date(document.publishedAt as string | Date).toISOString(),
	};
}

export function getDocuments(collection: string, fields: string[]) {
	return outstatic
		.getDocuments(collection, fields)
		.map(withISODate)
		.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getDocumentBySlug(collection: string, slug: string, fields: string[]) {
	const document = outstatic.getDocumentBySlug(collection, slug, [...fields, 'publishedAt']);

	return document && withISODate(document);
}
