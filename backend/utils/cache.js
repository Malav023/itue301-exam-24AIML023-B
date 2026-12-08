const NodeCache = require('node-cache');

// shortcut: per-process memory, 60s TTL; breaks with multiple instances (see README scaling analysis)
module.exports = new NodeCache({ stdTTL: 60 });
