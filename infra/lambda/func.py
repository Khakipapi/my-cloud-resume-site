"""Visitor counter for josereyes.cloud.

Uses a single atomic UpdateItem call instead of Get + Put:
- no race condition when two visitors hit the page at the same time
- matches the least-privilege IAM policy in main.tf (GetItem/UpdateItem only)
"""
import json
import os

import boto3

TABLE_NAME = os.environ.get("TABLE_NAME", "cloudresumetest")
table = boto3.resource("dynamodb").Table(TABLE_NAME)


def handler(event, context):
    response = table.update_item(
        Key={"ID": "0"},
        UpdateExpression="ADD #v :inc",
        ExpressionAttributeNames={"#v": "views"},
        ExpressionAttributeValues={":inc": 1},
        ReturnValues="UPDATED_NEW",
    )
    views = int(response["Attributes"]["views"])
    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps({"views": views}),
    }
