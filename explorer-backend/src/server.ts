import { app } from "./app";

const port = Number(process.env.PORT ?? 3001);

export default {
    fetch: app.fetch,
    port
};
