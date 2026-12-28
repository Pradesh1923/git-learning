{
  "name": "gen_ai_test",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test" : "playwright test",
    "test:headed" : "playwright test --headed",
    "test:debug" : "playwright test --debug"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "dependencies": {
    "@google/generative-ai": "^0.24.1",
    "@types/node": "^26.6.12",
    "dotenv": "^18.0.10",
    "typescript": "^7.0.2"
  },
  "devDependencies": {
    "@playwright/test": "^1.66.0"
  }
}