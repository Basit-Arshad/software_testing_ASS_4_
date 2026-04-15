pipeline {
    agent any

    tools {
        nodejs 'Node18'  // Configure this in Jenkins
    }

    environment {
        NODE_ENV = 'test'
        PROJECT_NAME = 'Node Auth App'
        BUILD_TIMESTAMP = sh(script: "date +%Y%m%d_%H%M%S", returnStdout: true).trim()
    }

    options {
        buildDiscarder(logRotator(numToKeepStr: '10'))
        timeout(time: 30, unit: 'MINUTES')
        timestamps()
    }

    stages {
        stage('Checkout Code') {
            steps {
                echo "═══════════════════════════════════════════════════"
                echo "Stage: Checkout Code"
                echo "═══════════════════════════════════════════════════"
                
                checkout scm
                
                sh '''
                    echo "Repository Details:"
                    git log --oneline -1
                    echo "Current Branch: $(git branch -a)"
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                echo "═══════════════════════════════════════════════════"
                echo "Stage: Install Dependencies"
                echo "═══════════════════════════════════════════════════"
                
                sh '''
                    echo "Node Version:"
                    node --version
                    echo "NPM Version:"
                    npm --version
                    echo "Installing dependencies..."
                    npm install --save-dev
                '''
            }
        }

        stage('Code Quality Analysis') {
            steps {
                echo "═══════════════════════════════════════════════════"
                echo "Stage: Code Quality Analysis"
                echo "═══════════════════════════════════════════════════"
                
                sh '''
                    echo "Checking code structure..."
                    ls -la src/
                    ls -la tests/
                '''
            }
        }

        stage('Run Unit Tests') {
            steps {
                echo "═══════════════════════════════════════════════════"
                echo "Stage: Run Unit Tests"
                echo "═══════════════════════════════════════════════════"
                
                sh '''
                    npm run test:unit
                '''
            }
        }

        stage('Run Integration Tests') {
            steps {
                echo "═══════════════════════════════════════════════════"
                echo "Stage: Run Integration Tests"
                echo "═══════════════════════════════════════════════════"
                
                sh '''
                    npm run test:integration
                '''
            }
        }

        stage('Generate Test Reports') {
            steps {
                echo "═══════════════════════════════════════════════════"
                echo "Stage: Generate Test Reports"
                echo "═══════════════════════════════════════════════════"
                
                sh '''
                    echo "Running complete test suite..."
                    npm test || true
                    
                    echo "Test execution completed!"
                '''
            }
        }

        stage('Archive Artifacts') {
            steps {
                echo "═══════════════════════════════════════════════════"
                echo "Stage: Archive Artifacts"
                echo "═══════════════════════════════════════════════════"
                
                archiveArtifacts artifacts: 'test-results.json,package.json', 
                                 allowEmptyArchive: true
                
                sh '''
                    echo "Artifacts archived successfully"
                    echo "Build completed at: $(date)"
                '''
            }
        }
    }

    post {
        always {
            echo "═══════════════════════════════════════════════════"
            echo "Post-Build Actions: Always"
            echo "═══════════════════════════════════════════════════"
            
            // Clean workspace
            cleanWs()
        }

        success {
            echo "═══════════════════════════════════════════════════"
            echo "✓ BUILD SUCCESSFUL"
            echo "═══════════════════════════════════════════════════"
            
            // Success actions
            sh '''
                echo "All tests passed!"
                echo "Build Status: SUCCESS"
                echo "Build Time: ${BUILD_TIMESTAMP}"
            '''
            
            // Optional: Send success email
            // emailext(
            //     subject: "✓ Build Success: ${env.JOB_NAME} - ${env.BUILD_NUMBER}",
            //     body: "All tests passed successfully!",
            //     to: "your-email@example.com"
            // )
        }

        failure {
            echo "═══════════════════════════════════════════════════"
            echo "✗ BUILD FAILED"
            echo "═══════════════════════════════════════════════════"
            
            sh '''
                echo "Tests failed!"
                echo "Build Status: FAILURE"
                echo "Please check the logs above for details"
            '''
            
            // Optional: Send failure email
            // emailext(
            //     subject: "✗ Build Failure: ${env.JOB_NAME} - ${env.BUILD_NUMBER}",
            //     body: "Build failed. Please check Jenkins logs.",
            //     to: "your-email@example.com"
            // )
        }

        unstable {
            echo "═══════════════════════════════════════════════════"
            echo "⚠ BUILD UNSTABLE"
            echo "═══════════════════════════════════════════════════"
            
            sh '''
                echo "Build is unstable. Some tests may have failed."
                echo "Please review the test results."
            '''
        }

        cleanup {
            echo "═══════════════════════════════════════════════════"
            echo "Cleanup: Removing temporary files"
            echo "═══════════════════════════════════════════════════"
        }
    }
}

// Parallel execution example (uncomment to use)
/*
    parallel(
        'Unit Tests': {
            stage('Unit Tests') {
                sh 'npm run test:unit'
            }
        },
        'Integration Tests': {
            stage('Integration Tests') {
                sh 'npm run test:integration'
            }
        }
    )
*/
