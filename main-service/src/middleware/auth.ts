// import jwt from 'jsonwebtoken';
// import { jwtConfig } from '@/config/jwt';
// import { NextFunction, Request, Response } from 'express';
//
// export const auth = (req: Request, res: Response, next: NextFunction) => {
// 	const authHeader = req.headers.authorization;
// 	if (!authHeader) return res.status(401).json({ error: 'Unauthorized' });
//
// 	const token = authHeader.split(' ')[1];
//
// 	try {
// 		const decoded = jwt.verify(token, jwtConfig.secret);
// 		req.user = decoded;
// 		next();
// 	} catch (e) {
// 		return res.status(401).json({ error: 'Invalid token' });
// 	}
// };
