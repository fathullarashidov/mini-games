export function stringifyBigInts(obj: any): any {
	if (Array.isArray(obj)) {
		return obj.map(stringifyBigInts);
	} else if (obj !== null && typeof obj === 'object') {
		return Object.fromEntries(
			Object.entries(obj).map(([k, v]) => [k, stringifyBigInts(v)])
		);
	} else if (typeof obj === 'bigint') {
		return obj.toString();
	}
	return obj;
}
