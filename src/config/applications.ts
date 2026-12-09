export interface AppConfig {
  name: string;
  baseURL: string;
  loginPath: string;
  credentials: { username: string; password: string };
}

const apps: Record<string, AppConfig> = {
  sauceDemo: {
    name: 'Sauce Demo',
    baseURL: 'https://www.saucedemo.com',
    loginPath: '/',
    credentials: { username: 'standard_user', password: 'secret_sauce' }
  },
  // Example second target. Select with APP_NAME=theInternet and set BASE_URL if needed.
  theInternet: {
    name: 'The Internet',
    baseURL: 'https://the-internet.herokuapp.com',
    loginPath: '/login',
    credentials: { username: 'tomsmith', password: 'SuperSecretPassword!' }
  }
};

export function getAppConfig(name: string): AppConfig {
  const config = apps[name];
  if (!config) throw new Error(`Unknown APP_NAME "${name}". Available: ${Object.keys(apps).join(', ')}`);
  return config;
}