# SLOP-GPT

## Présentation du projet
L'idée est de développer une application desktop de conversation avec des modèles de langage exécutés entièrement en local, en s'appuyant sur node-llama-cpp avec electrobun et bun.

Le projet ne vise pas uniquement à reproduire une interface de type ChatGPT. Il doit servir d'environnement expérimental permettant de comprendre et expérimenter avec les modèles de langage sans dépendre d'un modèle distante et de ses éventuels quotas. Quelques tools seront disponible ainsi que la possibilité de voir lesquels sont appelés et avec quels paramètres avec le modèle.

## Ce que ce projet n'est pas 
Ce projet n'est pas un outil de benchmark ni un outil dédié à la comparaison de modèles locaux GGUF. Ce n'est pas non plus un tutoriel qui déroule des exemples enregistrés. Ce n'est pas non plus une solution complète qui offre une alternative aux harnais réputés. 

## Origine du projet
J'ai voulu tester les ia en local via jav et lm-studio, cependant certains modèles produisait des hallucinations sur des problèmes de logique simple comme : "un livre et une balle coûté ensemble 10 euros, le livre coûte 9 euros de plus que la balle, quel est le prix de la balle ?" 
J'ai appris par la suite qu'il était possible d'utiliser des tools, ce qui m'a naturellement redirigé vers node-llama-cpp. J'ai expérimenté en ligne de commande avant de découvrir electrobun ce qui m'a permi d'envisager créer une interface pour utiliser cette app.
