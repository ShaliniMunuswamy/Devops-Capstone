
pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'shalinimunuswamy/devops-capstone-app'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $DOCKER_IMAGE:latest .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-credentials',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh '''
                        echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
                        docker push $DOCKER_IMAGE:latest
                        docker logout
                    '''
                }
            }
        }

        stage('Deploy to EC2') {
            steps {
                sh '''
                    docker pull $DOCKER_IMAGE:latest
                    docker rm -f capstone-container || true
                    docker run -d --restart unless-stopped \
                        --name capstone-container \
                        -p 3000:3000 \
                        $DOCKER_IMAGE:latest
                    sleep 5
                    curl -fsS http://localhost:3000/health
                '''
            }
        }
    }
}
