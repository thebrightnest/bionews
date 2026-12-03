import { getDashboardStats } from '../db/index';
import { seedDatabase } from '../db/seed';
import { runAllMonitors } from '../lib/monitor';

async function main() {
  const stats = getDashboardStats();
  if (stats.totalEvents === 0) {
    seedDatabase();
  }
  console.log('Running European biology event monitors...');
  const summary = await runAllMonitors();
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
