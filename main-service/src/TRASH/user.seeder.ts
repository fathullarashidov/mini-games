// import { UserModel } from '@/models/user.model';
//
// export const seedUsers = async () => {
// 	await UserModel.create({
// 		chat_id: 777777,
// 		username: 'fathullarashidov',
// 		language: 'ru',
// 		balance: BigInt(777777777),
// 		wallet: BigInt(777777777),
// 		promo_accepted: true,
// 		ref: 'null',
// 		phone: BigInt(77777777777)
// 	});
//
// 	for (let i = 0; i < 20; i++) {
// 		await UserModel.create({
// 			chat_id: 10 + i,
// 			username: 'testuser' + i,
// 			language: 'ru',
// 			balance: BigInt(i * 10),
// 			wallet: BigInt(0),
// 			promo_accepted: true,
// 			ref: 'null',
// 			phone: BigInt(1000 + i)
// 		});
// 	}
// 	console.log('✅ Пользователи засеяны');
// };
