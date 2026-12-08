
pipeline {
    agent any

    parameters {
        choice(
            name: 'ENV',
            choices: ['dev', 'qa', 'staging', 'uat'],
            description: 'Select Environment'
        )
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out project code'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
                bat 'npx playwright install --with-deps'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                script {
                    withEnv(["ENV=${params.ENV}"]) {
                        bat 'npx playwright test'
                    }
                }
            }
        }

        stage('Publish Reports') {
            steps {
                // archiveArtifacts(
                //     artifacts: 'playwright-report/**',
                //     allowEmptyArchive: true
                // )

                archiveArtifacts(
                    artifacts: 'allure-results/**',
                    allowEmptyArchive: true
                )
                // allure([
                // includeProperties: false,
                // jdk:'',
                // results:[[path:'allure-results']]
                // ])
            }
        }
    }
}
