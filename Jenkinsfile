pipeline {
    agent any

    stages {

        stage('Build Images') {
            steps {
                sh 'docker build -t user-service ./user-service'
                sh 'docker build -t task-service ./task-service'
            }
        }

        stage('Run Containers') {
            steps {
                sh 'docker rm -f user-service || true'
                sh 'docker rm -f task-service || true'

                sh 'docker run -d -p 3000:3000 --name user-service user-service'
                sh 'docker run -d -p 3001:3001 --name task-service task-service'
            }
        }

        stage('Test') {
            steps {
                sh 'sleep 5'
                sh 'curl http://localhost:3000/user/1 || true'
                sh 'curl http://localhost:3001/tasks/1 || true'
            }
        }
    }
}