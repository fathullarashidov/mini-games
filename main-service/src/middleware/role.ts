// import { UserRole } from '@/models/user.model';
// import { NextFunction, Request, Response } from 'express';
//
// export const hasRole = (role: UserRole) => {
// 	return (req: Request, res: Response, next: NextFunction) => {
// 		if (!req.user || req.user.role !== role) {
// 			return res.status(403).json({ error: 'Forbidden: insufficient role' });
// 		}
// 		next();
// 	};
// };
