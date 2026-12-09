
pipeline {
    agent any

    triggers{
        // cron('H/5 * * * *')      //this is without the environmnt parameter
        // parameterizedCron('H/5 * * * * %ENV=qa')    //triggers the Jenkins Build every 5 min
        parameterizedCron('''
                H 10 * * 1 %ENV=qa
        ''')            //This triggers the build 10AM on every Monday in qa
    }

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
                        withCredentials([
                            usernamePassword(
                                credentialsId:'demoblaze-login',
                                usernameVariable:'TEST_USERNAME',
                                passwordVariable:'TEST_PASSWORD'
                            )
                        ]){
                            echo "Executing tests on ${params.ENV}"
                            bat 'npx playwright test'
                        }
                        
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
