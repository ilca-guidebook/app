let config: { remoteUrl?: string; localUrl?: string } = {};

try {
  // todo - make this environment specific
  config = require(`../config/local.json`);
} catch (error) {
  console.error(error);
}

export default {
  serverUrl: config.remoteUrl || 'https://ilca-server.herokuapp.com/',
};
