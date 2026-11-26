const http = require('http');
const fs = require('fs');
const path = require('path');
const tls = require('tls');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const OWNER_EMAIL = 'mannulifts162@gmail.com';
const MAIL_LOG_PATH = path.join(ROOT, 'orders-mail-log.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json'
};

function readMailLog() {
  try {
    return JSON.parse(fs.readFileSync(MAIL_LOG_PATH, 'utf8'));
  } catch {
    return [];
  }
}

function appendMailLog(entry) {
  const list = readMailLog();
  list.unshift(entry);
  fs.writeFileSync(MAIL_LOG_PATH, JSON.stringify(list.slice(0, 100), null, 2), 'utf8');
}

function formatOrderEmailBody(order) {
  return [
    `New Prepaid UPI Order on GENFLAIR Clothing Co.`,
    `==============================================`,
    `Order ID: #${order.id}`,
    `Date: ${order.date || new Date().toLocaleDateString()}`,
    `Status: ${order.status || 'Pending'}`,
    ``,
    `Customer Details:`,
    `-----------------`,
    `Name: ${order.customer || 'Customer'}`,
    `Mobile Number: ${order.phone || 'N/A'}`,
    `Email: ${order.email || 'N/A'}`,
    `Shipping Address: ${order.address || 'N/A'}`,
    `Delivery Notes: ${order.notes || 'None'}`,
    ``,
    `Order & Payment Summary:`,
    `------------------------`,
    `Items (${order.items || 1}): ${order.itemSummary || 'GENFLAIR Apparel'}`,
    `Total Paid: Rs. ${Math.round(Number(order.total) || 0)}`,
    `Payment Mode: ${order.paymentMethod || 'UPI Prepaid (No COD)'}`,
    `Customer UPI ID: ${order.customerUpiId || 'N/A'}`,
    `UPI UTR Reference: ${order.utr || 'N/A'}`,
    `Paid To UPI ID: ${order.payeeUpiId || '9777830321@fam'}`
  ].join('\r\n');
}

function sendViaGmailSmtp({ to, subject, body }) {
  const user = process.env.SMTP_USER || OWNER_EMAIL;
  const pass = process.env.SMTP_PASS || '';
  if (!pass) {
    return Promise.resolve({ sent: false, reason: 'SMTP_PASS_NOT_SET' });
  }

  return new Promise((resolve) => {
    const socket = tls.connect({ host: 'smtp.gmail.com', port: 465, servername: 'smtp.gmail.com' });
    let buffer = '';
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      try {
        socket.end();
      } catch {}
      resolve(result);
    };

    const steps = [
      { expect: '220', send: `EHLO localhost\r\n` },
      { expect: '250', send: `AUTH LOGIN\r\n` },
      { expect: '334', send: Buffer.from(user, 'utf8').toString('base64') + '\r\n' },
      { expect: '334', send: Buffer.from(pass, 'utf8').toString('base64') + '\r\n' },
      { expect: '235', send: `MAIL FROM:<${user}>\r\n` },
      { expect: '250', send: `RCPT TO:<${to}>\r\n` },
      { expect: '250', send: `DATA\r\n` },
      {
        expect: '354',
        send:
          `From: GENFLAIR Store <${user}>\r\n` +
          `To: ${to}\r\n` +
          `Subject: ${subject}\r\n` +
          `Content-Type: text/plain; charset=utf-8\r\n\r\n` +
          `${body}\r\n.\r\n`
      },
      { expect: '250', send: `QUIT\r\n` }
    ];
    let stepIndex = 0;

    socket.setTimeout(8000, () => finish({ sent: false, reason: 'SMTP_TIMEOUT' }));
    socket.on('error', (err) => finish({ sent: false, reason: err.message }));
    socket.on('data', (chunk) => {
      buffer += chunk.toString('utf8');
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() || '';
      for (const line of lines) {
        if (!/^\d{3} /.test(line)) continue;
        const cur = steps[stepIndex];
        if (!cur) {
          finish({ sent: true });
          return;
        }
        if (line.startsWith(cur.expect)) {
          socket.write(cur.send);
          stepIndex += 1;
          if (stepIndex >= steps.length) {
            finish({ sent: true });
            return;
          }
        } else {
          finish({ sent: false, reason: line });
          return;
        }
      }
    });
  });
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);

  if (req.method === 'POST' && urlPath === '/api/notify-owner') {
    try {
      const order = await readJsonBody(req);
      if (!order || !order.id) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: 'Invalid order payload' }));
        return;
      }

      const subject = `New GENFLAIR Order #${order.id} — Rs. ${Math.round(Number(order.total) || 0)}`;
      const body = formatOrderEmailBody(order);
      const smtpResult = await sendViaGmailSmtp({ to: OWNER_EMAIL, subject, body });

      const mailtoUrl = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const entry = {
        orderId: order.id,
        to: OWNER_EMAIL,
        subject,
        customer: order.customer || 'Customer',
        phone: order.phone || '',
        total: Number(order.total) || 0,
        delivery: smtpResult.sent ? 'sent_smtp' : 'logged_local',
        reason: smtpResult.reason || null,
        timestamp: new Date().toISOString()
      };
      appendMailLog(entry);

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          ok: true,
          to: OWNER_EMAIL,
          delivery: entry.delivery,
          mailtoUrl,
          entry
        })
      );
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: err.message }));
    }
    return;
  }

  if (req.method === 'GET' && urlPath === '/api/owner-mail-log') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, logs: readMailLog() }));
    return;
  }

  const relativePath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const fullPath = path.resolve(ROOT, relativePath);

  if (!fullPath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`GENFLAIR storefront running at http://127.0.0.1:${PORT}`);
});
