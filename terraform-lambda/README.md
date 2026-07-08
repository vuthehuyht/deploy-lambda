# terraform-lambda

Dự án Terraform đơn giản deploy 1 AWS Lambda (Python) kèm API Gateway HTTP API để invoke qua HTTP. Không dùng VPC (Lambda + HTTP API proxy integration không cần VPC) để giữ đơn giản.

## Cấu trúc

- `src/handler.py` — code Lambda
- `main.tf` — provider, IAM role, Lambda function, API Gateway HTTP API (route `GET /`)
- `variables.tf` — biến cấu hình (region, tên project, runtime)
- `outputs.tf` — output tên function và URL API sau khi deploy

## Yêu cầu

- Terraform >= 1.5.0
- AWS credentials đã cấu hình (`aws configure` hoặc biến môi trường `AWS_ACCESS_KEY_ID`/`AWS_SECRET_ACCESS_KEY`)

## Sử dụng

```bash
terraform init
terraform plan
terraform apply
```

Sau khi apply xong, lấy URL để test:

```bash
terraform output api_url
curl "$(terraform output -raw api_url)"
```

Xoá toàn bộ resource:

```bash
terraform destroy
```
