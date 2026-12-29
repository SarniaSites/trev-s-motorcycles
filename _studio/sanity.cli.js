// Puts the editor at https://trevs-motorcycles.sanity.studio (see "Publish the editor" in README.md)
import { defineCliConfig } from 'sanity/cli';
export default defineCliConfig({ api: { projectId: '1rp1zhdp', dataset: 'production' }, deployment: { appId: 'k284o7dy4rrzkcpj3c47edg4', autoUpdates: false } });
