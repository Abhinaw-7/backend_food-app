/* Modules help you organize your code
 by breaking it into reusable parts
 across multiple files. */

 /* there are two module system
 1.export import
 2.module.exports and require()
 */

 /* // 
 logger.js

export default function log(message) {
console.log("LOG:", message);
}
 */

import log from './features.js';
log.add(12, 12);