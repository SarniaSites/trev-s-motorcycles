import { createRoot } from 'react-dom/client';
import { Studio } from 'sanity';
import config from '../sanity.config.js';
// everything up to and including /studio is the Studio's home, wherever the site is hosted
const basePath = location.pathname.replace(/^(.*?\/studio)(\/.*)?$/, '$1');
createRoot(document.getElementById('sanity')).render(<Studio config={{ ...config, basePath }} />);
