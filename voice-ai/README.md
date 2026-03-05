
## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov


#for testing i used below test cases on postman 

Test case 1: create session 
# http://localhost:3000/sessions
Body JSON request
{
  "sessionId": "abc123",
  "language": "en",
  "metadata": {
    "caller": "9999999999"
  }
}

Test2: POST http://localhost:3000/sessions/abc123/events
{
  "eventId": "evt1",
  "type": "user_speech",
  "payload": {
    "text": "Hello"
  }
}

Test3 :GET http://localhost:3000/sessions/abc123?limit=10&offset=0

Test4: POST http://localhost:3000/sessions/abc123/complete