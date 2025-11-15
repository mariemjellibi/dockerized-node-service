import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
app.get('/', (req, res) => {
    res.send('Hello World!');
});
const PORT = process.env.PORT || 3000;
const USERNAME = process.env.USERNAME || '';
const PASSWORD = process.env.PASSWORD || '';
const SECRET_MESSAGE = process.env.SECRET_MESSAGE || '';
app.get('/secret', (req, res) => {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Basic ')) {
        res.set('WWW-Authenticate', 'Basic realm="Restricted"');
        return res.status(401).send('Authentication required.');
    }
    // ✅ TypeScript-safe decoding
    const base64Credentials = auth.split(' ')[1];
    if (!base64Credentials) {
        res.status(401).send("Missing Authorization header");
        return;
    }
    const decodedCredentials = Buffer.from(base64Credentials, "base64").toString("utf8");
    const [user, pass] = decodedCredentials.split(':');
    if (user === USERNAME && pass === PASSWORD) {
        return res.send(`Secret message: ${SECRET_MESSAGE}`);
    }
    else {
        return res.status(403).send('Forbidden: Invalid credentials');
    }
});
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map