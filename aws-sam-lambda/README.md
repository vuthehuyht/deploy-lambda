# aws-sam-lambda

Demo đơn giản deploy 1 AWS Lambda (Node.js) kèm API Gateway bằng AWS SAM CLI.

- `src/handlers/hello.mjs` - code Lambda, trả về message JSON.
- `events/event-get-hello.json` - event mẫu để invoke local.
- `__tests__` - unit test cho handler.
- `template.yaml` - định nghĩa Lambda function + API Gateway (SAM).

## Yêu cầu

* AWS SAM CLI - [Install the AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-sam-cli-install.html)
* Node.js 22
* Docker (để `sam build`/`sam local` chạy đúng môi trường Lambda)

## Deploy

```bash
sam build
sam deploy --guided
```

API Gateway endpoint sẽ hiện trong outputs sau khi deploy xong.

## Test local

```bash
sam local invoke helloFunction --event events/event-get-hello.json
sam local start-api
curl http://localhost:3000/
```

## Unit test

```bash
npm install
npm run test
```

## Xem log

```bash
sam logs -n helloFunction --stack-name aws-sam-lambda --tail
```

## Cleanup

```bash
sam delete --stack-name aws-sam-lambda
```
