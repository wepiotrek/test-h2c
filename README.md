# test-h2c

Test project for HTTP/2 Cleartext (h2c) using Axios.

## Installing dependencies

```bash
npm install
```

## Building the project

```bash
npm run build
```

## Running the application

```bash
npm start
```

## Running in development mode

```bash
npm run dev
```

## Example output

```bash
➜  test-h2c npm start    

> test-h2c@1.0.0 start
> node dist/index.js

H2C server listening on http://localhost:2137
Testing client connection...
Status: 200
Protocol: HTTP/2
Data: Hello from H2C server!
```