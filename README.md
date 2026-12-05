# End-to-End DevOps Pipeline for a Node.js Web Application

## 1. Project Description

This project demonstrates an end-to-end DevOps pipeline for a Node.js web application.

The project automates application building, testing, and deployment using Jenkins and Docker. The application is deployed on an AWS EC2 Ubuntu server. Prometheus and Grafana are used for server monitoring, while Shell Scripts and Cron Jobs automate backup and disk monitoring.

## 2. Technology Stack

- Programming Language: Node.js
- Version Control: Git and GitHub
- CI/CD Tool: Jenkins
- Containerization: Docker
- Cloud Platform: AWS EC2
- Operating System: Ubuntu Linux
- Container Registry: Docker Hub
- Monitoring: Prometheus and Node Exporter
- Visualization: Grafana
- Automation: Shell Scripting and Cron Jobs

## 3. Setup Instructions

Prerequisites:
- Node.js
- npm
- Git
- Docker

Step 1: Clone the GitHub Repository

    git clone https://github.com/ShaliniMunuswamy/Devops-Capstone.git

Step 2: Navigate to the Project Directory

    cd Devops-Capstone

Step 3: Install Dependencies

    npm install

Step 4: Run the Application Locally

    npm start

Open the browser and access:

    http://localhost:3000

Step 5: Build the Docker Image

    docker build -t devops-capstone-app .

Step 6: Run the Docker Container

    docker run -d -p 3000:3000 --name capstone-container devops-capstone-app

Step 7: Check Application Health

    curl http://localhost:3000/health

## 4. CI/CD Pipeline Flow

The project uses Jenkins to automate the application build and deployment process.

Pipeline stages:

1. Checkout: Jenkins retrieves the source code from GitHub.
2. Install Dependencies: Installs the required Node.js packages.
3. Test: Executes the configured application tests.
4. Docker Build: Builds the Docker image using the Dockerfile.
5. Push to Docker Hub: Uploads the Docker image to Docker Hub.
6. Deployment: Deploys the Docker container on the AWS EC2 server.

CI/CD Flow:

GitHub → Jenkins → Install Dependencies → Test → Docker Build → Docker Hub → AWS EC2 → Running Application

## 5. Monitoring and Automation

- Prometheus collects server metrics using Node Exporter.
- Grafana displays CPU, memory, disk, and network usage.
- Shell Scripts automate backup and disk monitoring.
- Cron Jobs schedule the scripts to run automatically.

Backup Script: /home/ubuntu/backup.sh

Backup Directory: /home/ubuntu/devops-backups

Disk Monitoring Script: /home/ubuntu/disk_monitor.sh

## 6. Project Outcome

Successfully implemented an end-to-end DevOps workflow for building, testing, containerizing, deploying, and monitoring a Node.js web application using Jenkins, Docker, AWS EC2, Prometheus, and Grafana.
