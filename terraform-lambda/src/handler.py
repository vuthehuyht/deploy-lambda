import json


def hello(event, context):
    body = {
        "message": "Go Terraform! Your function executed successfully!",
    }

    return {"statusCode": 200, "body": json.dumps(body)}
