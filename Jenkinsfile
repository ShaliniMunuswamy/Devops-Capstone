
pipeline {
    agent any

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

        stage('Build') {
            steps {
                echo 'Building Node.js application'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
    }
}
