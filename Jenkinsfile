pipeline {
    agent any

    stages {

        stage('Clone') {
            steps {
                git 'https://github.com/AkshanshTyagi-2003/microservices-project.git'
            }
        }

        stage('Build Docker Images') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Run Containers') {
            steps {
                sh 'docker compose down || true'
                sh 'docker compose up -d'
            }
        }

        stage('Test') {
            steps {
                sh 'curl http://localhost:3000/user/1 || true'
                sh 'curl http://localhost:3001/tasks/1 || true'
            }
        }
    }
}