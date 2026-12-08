# 03-website-cicd

Šablóna patrí do koreňa kópie antonbalog/website-demo. Pred kopírovaním over git remote -v a prípadné existujúce súbory. Pôvodný antonbalog/website ponechaj bez zmien.

V Jenkinse vytvor jeden Pipeline job s Pipeline script from SCM, Git URL git@github.com:antonbalog/website-demo.git, vetvou */main a cestou Jenkinsfile. Použi vlastný read-only Deploy Key pre website-demo a overený GitHub host key na strojoch vykonávajúcich checkout. Kľúč pre jenkins-lab patrí inému repozitáru.

## Postupné zapínanie

1. BUILD je predvolená voľba. Priprav Linux agent s labelom website-node, Git, SSH, tar, Node.js 24 a npm. Pôvodný Jenkins image tieto Node nástroje neobsahuje. Over aj prítomnosť pluginov Pipeline, Git, Timestamper, Pipeline Input Step a Credentials Binding. Prvý build zaregistruje parametre. Výstupom je archív statickej stránky. Projekt zatiaľ nemá testovací skript.
2. IMAGE pridáva zostavenie lokálneho Nginx image na agentovi website-docker s tar a funkčným Docker CLI a enginom. Agent môže byť samostatný alebo mať viac labelov. Docker socket neposkytuj Jenkins controlleru. Pri dočasnom agentovi môže lokálny image po zániku agenta zmiznúť.
3. PUBLISH navyše odošle image do registry. Na Docker agentovi nastav WEBSITE_IMAGE_REPO na úplný názov vlastného repozitára bez tagu a priprav obmedzené prihlásenie do registry. Tag obsahuje Git SHA a číslo buildu. Chráň tagy proti prepísaniu.
4. DEPLOY zostaví a publikuje image, počká na potvrdenie a skutočne zmení testovací Deployment. Pred potvrdením už bude image publikovaný. Použi samostatný agent website-kubectl s kubectl. V Jenkinse vytvor Secret file credential website-lab-kubeconfig s kontextom website-lab a obmedzenými právami pre namespace website-lab. Over cieľový cluster. Vopred vytvor namespace, Deployment website-demo s kontajnerom website na porte 80, prístup ku registry a Service. Vytvorenie klastra a prvotných Kubernetes zdrojov je ďalšie cvičenie. Tento krok aktualizuje existujúci Deployment a kontroluje rollout.

Názvy labelov, kontextu, namespace a credentials sú návrh pre lab. Schválenie nie je obmedzené na samostatnú skupinu schvaľovateľov. Používaj iba dôveryhodnú vetvu. Pre prístup cez prehliadač k stránke ešte treba port-forward alebo Ingress. Šablóna predpokladá Vite výstup dist so stránkou na koreňovej URL. Pred reálnym nasadením ju otestuj.
