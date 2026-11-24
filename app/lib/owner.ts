import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../chatgpt-auth';
export async function isOwner(){const user=await getChatGPTUser();return Boolean(user&&env.OWNER_EMAIL&&user.email.toLowerCase()===env.OWNER_EMAIL.toLowerCase())}
