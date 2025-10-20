interface responseMessageTypes {
	message: string;
	status: any;
	type?: 'Error' | 'Success' | 'Info' | 'Warning';
	data?: any;
}

export const responseMessage = ({
	message,
	status,
	type,
	data
}: responseMessageTypes) => {
	return {
		type: (type ?? status === 200) ? 'Success' : 'Error',
		status,
		message,
		data
	};
};
