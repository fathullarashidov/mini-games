import i18n from 'i18next';
import Backend from 'i18next-fs-backend';
import path from 'path';

export async function initI18n() {
	await i18n.use(Backend).init({
		fallbackLng: 'ru',
		supportedLngs: ['ru', 'uz'],
		preload: ['ru', 'uz'],
		backend: {
			loadPath: path.resolve(__dirname, '../locales/{{lng}}/translation.json')
		},
		interpolation: {
			escapeValue: false
		}
	});
}

export default i18n;
