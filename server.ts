import cors from 'cors';
import express from 'express';
import { PORT, connectDB } from './config';
import routes from './routes';

const app = express();

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(
  express.urlencoded({
    limit: '50mb',
    extended: true,
    parameterLimit: 1000000,
  }),
);
app.use(routes);

async function startServer() {
  try {
    // 1. 先連線 MongoDB
    await connectDB();

    // 2. 成功後再啟動 Express
    const Server = app.listen(PORT, () => {
      console.log('server is running at port: ' + PORT);
    });

    // 3. 註冊例外處理
    process.on('uncaughtException', function (err) {
      console.error('Caught exception: ' + err);
    });

    return Server;
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

export default app;
