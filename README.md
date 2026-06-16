# tarnwick-gateway

API gateway service for the Tarnwick platform. It routes inbound requests
to the internal Tarnwick services, applies per-client rate limiting, and
centralizes request logging.

## Local development setup

1. Install Node.js 16 LTS. If you use nvm, run `nvm use 16` to match the
   version the gateway is built against.
2. Install the dependencies with `yarn install`.
3. Copy the sample environment file: `cp .env.sample .env`, then adjust the
   values for your machine.
4. Set the upstream service URL by editing `config/local.json`.
5. Start the development server with `npm run serve`. The gateway listens on
   http://localhost:3000 by default.

## Testing

Run the unit tests with `npm test`. Lint the codebase with `npm run lint`.

## Building for production

Compile the TypeScript sources with `npm run build`, then start the compiled
server with `npm start`.

## License

Internal use only.
