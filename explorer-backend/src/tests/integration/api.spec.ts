import { describe, it, expect, beforeAll } from "vitest";
import { app } from "../../app";

let server: any;

beforeAll(() => {
    server = app.fetch;
});

describe("API v1", () => {
    it("GET /folders/tree", async () => {
        const res = await server(new Request("http://localhost/api/v1/folders/tree"));
        expect(res.status).toBe(200);
        const body = await res.json();
        expect(body.data).toBeTruthy();
    });
});
