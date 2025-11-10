import { createServer } from "./server";

const PORT = process.env.PORT || 4200;

const app = createServer();

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
