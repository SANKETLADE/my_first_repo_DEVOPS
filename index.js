const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('StudentHub CI/CD Pipeline is Live on AWS - Version 2 Auto-Deployed!\n');
});
server.listen(3000, () => console.log('Server running on port 3000'));
