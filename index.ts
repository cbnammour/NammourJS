import Nammour from "./src/app";

const app = new Nammour();

app.get("/test/", (req) => new Response("TEST\n")).listen(3000);
