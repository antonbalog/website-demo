// Template for antonbalog/website-demo only. See LAB-SETUP.md before enabling publishing.
pipeline {
    agent none
    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }
    parameters {
        choice(name: 'ACTION', choices: ['BUILD', 'IMAGE', 'PUBLISH', 'DEPLOY'],
               description: 'Each choice includes all preceding steps. DEPLOY changes the lab cluster.')
    }
    stages {
        stage('Build website') {
            agent { label 'website-node' }
            steps {
                checkout scm
                script {
                    env.REVISION = sh(script: 'git rev-parse HEAD', returnStdout: true).trim()
                }
                sh '''
                    set -eu
                    node --version
                    npm ci --include=dev
                    npm run lint
                    npm run build
                    test -s dist/index.html
                    tar -czf website.tar.gz -C dist .
                '''
                archiveArtifacts artifacts: 'website.tar.gz', fingerprint: true
                stash name: 'runtime', includes: 'website.tar.gz,Dockerfile.runtime,nginx.conf'
            }
            post { always { deleteDir() } }
        }
        stage('Build image and optionally publish') {
            when {
                beforeAgent true
                expression { params.ACTION in ['IMAGE','PUBLISH','DEPLOY'] }
            }
            agent { label 'website-docker' }
            steps {
                unstash 'runtime'
                script {
                    def publish = params.ACTION in ['PUBLISH','DEPLOY']
                    def repo = publish ? env.WEBSITE_IMAGE_REPO?.trim() : 'website-demo'
                    if (!repo) { error('Set WEBSITE_IMAGE_REPO on the Docker agent before publishing.') }
                    env.IMAGE_REF = "${repo}:${env.REVISION}-${env.BUILD_NUMBER}"
                    sh '''
                        set -eu
                        mkdir -p dist
                        tar -xzf website.tar.gz -C dist
                        docker build -f Dockerfile.runtime -t "$IMAGE_REF" .
                    '''
                    if (publish) {
                        // The dedicated agent must already have scoped registry authentication.
                        sh 'docker push "$IMAGE_REF"'
                    }
                }
            }
            post { always { deleteDir() } }
        }
        stage('Approve lab deploy') {
            when { expression { params.ACTION == 'DEPLOY' } }
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    input message: "Deploy ${env.IMAGE_REF} to website-lab in context website-lab?", ok: 'Deploy to lab'
                }
            }
        }
        stage('Deploy to lab') {
            when {
                beforeAgent true
                expression { params.ACTION == 'DEPLOY' }
            }
            agent { label 'website-kubectl' }
            steps {
                withCredentials([file(credentialsId: 'website-lab-kubeconfig', variable: 'KUBECONFIG')]) {
                    sh '''
                        set -eu
                        kubectl --context website-lab -n website-lab set image deployment/website-demo website="$IMAGE_REF"
                        kubectl --context website-lab -n website-lab rollout status deployment/website-demo --timeout=180s
                    '''
                }
            }
            post { always { deleteDir() } }
        }
    }
}
