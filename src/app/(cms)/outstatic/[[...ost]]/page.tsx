import { Outstatic } from 'outstatic';
import { OstClient } from 'outstatic/client';

interface Props {
	params: Promise<{ ost: string[] }>;
}

export default async function OutstaticPage({ params }: Props) {
	const [ostData, resolvedParams] = await Promise.all([Outstatic(), params]);

	return <OstClient ostData={ostData} params={resolvedParams} />;
}
