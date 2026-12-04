import {pythWriting,thalesWriting} from '../temporal-written-choices.mjs';
import {trigSteps} from '../temporal-trig-writing.mjs';
export async function fillWriting(page,steps){for(let [i,s] of steps.entries())await page.locator('[data-writing-step="'+i+'"]').selectOption(s.answer)}
export const nikosWriting=pythWriting({a:6,b:8});
export {thalesWriting,trigSteps};
