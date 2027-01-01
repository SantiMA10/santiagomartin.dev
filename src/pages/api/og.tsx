import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import type { NextApiRequest, NextApiResponse } from 'next';
import { ImageResponse } from 'next/og';

const font = readFile(join(process.cwd(), 'public/fonts/JetBrainsMono-Regular.ttf'));

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
	const { title } = req.query;

	try {
		const image = new ImageResponse(
			<div
				style={{
					backgroundColor: '#000000',
					backgroundImage: 'radial-gradient(circle at 15px 15px, #3d3d3d 4%, transparent 0%)',
					backgroundSize: '20px 20px',
					color: 'white',
					width: '100%',
					height: '100%',
					display: 'flex',
					fontFamily: '"JetBrains Mono"',
					justifyContent: 'space-between',
					alignItems: 'center',
				}}
			>
				<div style={{ display: 'flex', fontSize: 64, paddingLeft: 24 }}>✍️ {title}</div>
				{/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
				<img
					src="https://raw.githubusercontent.com/SantiMA10/SantiMA10/main/.github/avatar.png"
					width={434}
					height={426}
				/>
			</div>,
			{
				width: 1200,
				height: 600,
				headers: {
					'cache-control': 'public, immutable, no-transform, max-age=31536000',
				},
				fonts: [
					{
						name: 'JetBrains Mono',
						data: await font,
						style: 'normal',
					},
				],
			},
		);

		const body = Buffer.from(await image.arrayBuffer());

		image.headers.forEach((value, name) => res.setHeader(name, value));
		res.status(200).send(body);
	} catch (error) {
		console.error(error);

		res.status(500).send('Failed to generate the image');
	}
}
