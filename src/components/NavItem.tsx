import cn from 'classnames';
import { useRouter } from 'next/compat/router';
import NextLink from 'next/link';
import { PropsWithChildren } from 'react';

interface Props {
	href: string;
	subPaths?: boolean;
}

export default function NavItem({ children, href, subPaths }: PropsWithChildren<Props>) {
	// There is no pages router on the 404 page
	const path = useRouter()?.asPath ?? '';
	const isActive = subPaths ? path.includes(href) : path === href;

	return (
		<NextLink
			href={href}
			className={cn(
				isActive
					? 'underline decoration-[5px] underline-offset-[5px] font-semibold text-gray-800 decoration-gray-800 dark:decoration-gray-200 dark:text-gray-200'
					: 'hover:underline hover:decoration-[5px] hover:underline-offset-[5px] font-normal text-gray-600 decoration-gray-600 dark:decoration-gray-400 dark:text-gray-400',
				'p-1 sm:px-3 sm:py-2 rounded-lg transition-all',
			)}
		>
			<span className="capsize">{children}</span>
		</NextLink>
	);
}
