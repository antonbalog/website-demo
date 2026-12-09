// Scripted Pipeline for the trusted website-demo lab.
properties([
    parameters([choice(name: 'ACTION', choices: ['BUILD', 'IMAGE', 'PUBLISH', 'DEPLOY'],
                       description: 'Each mode includes the earlier stages.')]),
    disableConcurrentBuilds(),
    buildDiscarder(logRotator(numToKeepStr: '10'))
])

def mode = params.ACTION ?: 'BUILD'
if (!(mode in ['BUILD', 'IMAGE', 'PUBLISH', 'DEPLOY'])) {
    error "Unknown mode: ${mode}"
}

timestamps {
    node('website-node') {
        try {
            stage('Checkout') {
                checkout scm
                env.REVISION = sh(script: 'git rev-parse HEAD', returnStdout: true).trim()
                echo "Source commit: ${env.REVISION}"
            }
            stage('Install and lint') {
                sh 'npm ci --include=dev'
                sh 'npm run lint'
            }
            stage('Package website') {
                sh '''
                    set -eu
                    npm run build
                    test -s dist/index.html
                    tar -czf website.tar.gz -C dist .
                '''
                archiveArtifacts artifacts: 'website.tar.gz', fingerprint: true
                stash name: 'runtime', includes: 'website.tar.gz,Dockerfile.runtime,nginx.conf'
            }
        } finally {
            deleteDir()
        }
    }

    if (mode != 'BUILD') {
        node('website-docker') {
            try {
                def publish = mode in ['PUBLISH', 'DEPLOY']
                def repo = publish ? env.WEBSITE_IMAGE_REPO?.trim() : 'website-demo'
                if (publish && repo != 'localhost:5001/website-demo') {
                    error 'Expected the local lab registry'
                }
                env.IMAGE_REF = "${repo}:scripted-${env.REVISION}-${env.BUILD_NUMBER}"
                stage('Build image') {
                    unstash 'runtime'
                    sh '''
                        set -eu
                        mkdir -p dist
                        tar -xzf website.tar.gz -C dist
                        docker build -f Dockerfile.runtime -t "$IMAGE_REF" .
                    '''
                }
                if (publish) {
                    stage('Push image') {
                        sh 'docker push "$IMAGE_REF"'
                    }
                }
            } finally {
                deleteDir()
            }
        }
    }

    if (mode == 'DEPLOY') {
        // Waiting outside node() releases the executor.
        stage('Approve deployment') {
            timeout(time: 5, unit: 'MINUTES') {
                input message: "Deploy ${env.IMAGE_REF} to website-lab in context website-lab?", ok: 'Deploy to lab'
            }
        }
        node('website-kubectl') {
            try {
                stage('Roll out') {
                    withCredentials([file(credentialsId: 'website-lab-kubeconfig', variable: 'KUBECONFIG')]) {
                        sh '''
                            set -eu
                            kubectl --context website-lab -n website-lab set image deployment/website-demo website="$IMAGE_REF"
                            kubectl --context website-lab -n website-lab rollout status deployment/website-demo --timeout=180s
                        '''
                    }
                }
            } finally {
                deleteDir()
            }
        }
    }
}
