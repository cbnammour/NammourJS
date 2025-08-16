import Nammour from "./src/app";

const app = new Nammour();

app.get("/test/:id", (req, params) => {
	return new Response(params.id)
}).listen(3000);
