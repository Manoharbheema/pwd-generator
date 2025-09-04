const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');

const app = express();
const PORT = 3000;

// ✅ Serve static files from React build
app.use(express.static(path.join(__dirname, 'build')));

// ✅ Proxy API requests to Flask backend
app.use('/api', createProxyMiddleware({
  target: 'http://localhost:3000',
  changeOrigin: true,
}));

// ✅ Catch-all handler for React routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'src\App.js'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
