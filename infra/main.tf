terraform {
  required_version = ">= 1.7.0"
  # For $0 remote state with locking, configure HCP Terraform free tier or S3/R2 backend.
}

variable "project_name" {
  type    = string
  default = "wondernest-hybrid"
}

variable "environment" {
  type    = string
  default = "dev-lab"
}

output "stack_summary" {
  value = {
    project     = var.project_name
    environment = var.environment
    frontend    = "Cloudflare Pages (free tier) or local Docker/kind"
    database    = "Neon Serverless Postgres (free tier, scales to zero)"
    worker      = "FastAPI internal-only container (no public ingress)"
  }
}
