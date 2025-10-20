export const createError = (
	message: string,
	statusCode = 400,
	details?: any
) => {
	const error = new Error(message) as any;
	error.statusCode = statusCode;
	error.details = details;
	return error;
};
