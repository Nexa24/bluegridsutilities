// The Vercel project builds the client from this workspace root.
module.exports = async function handler(req, res) {
  const { default: deliver } = await import('../client/api/website.js');
  return deliver(req, res);
};
