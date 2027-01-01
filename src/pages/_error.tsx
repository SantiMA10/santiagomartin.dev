import type { NextPage } from 'next';

import { ErrorMessage } from '../components/ErrorMessage';

interface Props {
	statusCode: number;
}

const ErrorPage: NextPage<Props> = ({ statusCode }: Props) => {
	return <ErrorMessage statusCode={statusCode} />;
};

ErrorPage.getInitialProps = ({ res }) => {
	return { statusCode: res?.statusCode || 404 };
};

export default ErrorPage;
