import { ScheduledJobModel } from '@/models/scheduled_jobs.model';
import cron from 'node-cron';
import { jobHandlers } from '@/middleware/jobHandlers';

export const startScheduledJobs = async () => {
	const jobs = await ScheduledJobModel.findAll({ where: { active: true } });

	for (const job of jobs) {
		if (!cron.validate(job.cron)) {
			console.warn(
				`❌ Cron-выражение ${job.cron} невалидно (job: ${job.name})`
			);
			continue;
		}

		const handler = jobHandlers[job.name];
		if (!handler) {
			console.warn(`⚠️ Нет обработчика для cron-задачи ${job.name}`);
			continue;
		}

		cron.schedule(job.cron, handler, {
			timezone: job.timezone || 'UTC'
		});

		console.log(`✅ Cron "${job.name}" запущен (${job.cron})`);
	}
};
