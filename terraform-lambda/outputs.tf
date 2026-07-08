output "lambda_function_name" {
  description = "Tên function Lambda đã deploy"
  value       = aws_lambda_function.hello.function_name
}

output "api_url" {
  description = "URL public của API Gateway để invoke Lambda"
  value       = aws_apigatewayv2_stage.default.invoke_url
}
