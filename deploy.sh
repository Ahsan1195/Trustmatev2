#!/bin/bash
set -e

ENV=${1:-production}

echo "Deploying Trustmate to $ENV environment..."

# Build Docker images
echo "Building Docker images..."
docker build -t trustmate/api:latest -f apps/api/Dockerfile .
docker build -t trustmate/web:latest -f apps/web/Dockerfile .

# Push to registry (configure your registry)
# docker push trustmate/api:latest
# docker push trustmate/web:latest

# Apply Kubernetes manifests
echo "Applying Kubernetes manifests..."
kubectl apply -f k8s/

# Wait for deployments
echo "Waiting for deployments to be ready..."
kubectl rollout status deployment/trustmate-api
kubectl rollout status deployment/trustmate-web

echo "Deployment complete!"
echo "API: kubectl get svc trustmate-api"
echo "Web: kubectl get svc trustmate-web"
