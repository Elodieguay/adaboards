import ky from 'ky';
import { config } from '@/config';

export const api = ky.create({
  prefixUrl: config.apiUrl, 
  // pour envoyer et recevoir des cookies      // 
  credentials: 'include',         
});
