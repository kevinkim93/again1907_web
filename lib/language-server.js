import { headers } from 'next/headers';
import { languageFor } from './language';

export async function getLanguage() {
  return languageFor((await headers()).get('x-again1907-language'));
}
