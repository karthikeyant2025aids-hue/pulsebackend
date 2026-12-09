export function getAllowedOrigins() {
  const configured = process.env.CLIENT_ORIGIN
    ? process.env.CLIENT_ORIGIN.split(',').map(origin => origin.trim()).filter(Boolean)
    : [];

  return [...new Set([...configured, 'http://localhost:5173'])];
}

export function corsOrigin(origin, callback) {
  if (!origin || getAllowedOrigins().includes(origin)) {
    callback(null, true);
    return;
  }
  callback(new Error('Origin is not allowed'));
}
