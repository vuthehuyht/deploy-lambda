variable "aws_region" {
  description = "AWS region để deploy"
  type        = string
  default     = "ap-southeast-1"
}

variable "project_name" {
  description = "Tên project, dùng để đặt tên resource"
  type        = string
  default     = "terraform-lambda"
}

variable "lambda_runtime" {
  description = "Runtime của Lambda"
  type        = string
  default     = "python3.12"
}
