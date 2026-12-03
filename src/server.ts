import { app } from './app.js';            // ./ means the current directory, so ./app means the app.ts file in the current directory
import { env } from './config/env.js';

app.listen(env.PORT, () => {
    console.log(`Server is running on port ${env.PORT}`); // use back tick to put ${}
});