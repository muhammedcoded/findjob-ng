import {configured} from './db.mjs';
import {dueForSync} from './cms.mjs';
import {syncSources} from './sources.mjs';
import {sendJobAlertDigests} from './alerts.mjs';
if(!configured()){console.error('Supabase credentials not configured');process.exitCode=1;}
else {try{if(await dueForSync())console.log(JSON.stringify(await syncSources({requestedBy:'railway-cron'})));else console.log('Source sync not due');console.log('Job alert digest:',JSON.stringify(await sendJobAlertDigests()));}catch(e){console.error('Cron failed',e.message);process.exitCode=1;}}
