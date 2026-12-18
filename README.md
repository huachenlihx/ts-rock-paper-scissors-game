# TypeScript Rock Paper Scissors Game

A command-line Rock–Paper–Scissors game written in TypeScript.

The project is also used as a small container and Kubernetes learning exercise. It can be built as a Docker image, published to a local Floci ECR repository, and run in a local EKS/K3s environment.

## Features

- TypeScript command-line application
- Interactive Rock–Paper–Scissors gameplay
- Input validation
- Random machine choices
- Score tracking
- Round history
- First player to reach the configured winning score wins
- TypeScript type checking
- esbuild production bundle
- Multi-stage Docker build
- Non-root Docker runtime
- Kubernetes namespace and Pod manifests
- Local AWS ECR/EKS workflow using Floci

## Tech Stack

- Node.js 24
- TypeScript
- `prompt-sync`
- `tsx`
- `esbuild`
- Docker
- Kubernetes
- Floci local AWS services
- K3s-based local EKS

## Project Structure

```text
ts_rock_paper_scissors_game/
├── src/
│   ├── index.ts
│   └── utils/
│       ├── types.ts
│       └── util.ts
├── ts_rock_paper_scissors_game_kubernetes/
│   ├── manifests/
│   │   ├── namespace.yaml
│   │   └── pod.yaml
│   └── mk.sh
├── Dockerfile
├── package.json
├── package-lock.json
├── tsconfig.json
├── .dockerignore
├── .gitignore
└── README.md
```

Local AWS helper files, credentials, generated files, backups, and development-only files are intentionally excluded from Git.

## Install

Clone the repository and install dependencies:

```bash
npm ci
```

## Development

Run the game in development mode:

```bash
npm run dev
```

## Type Check

```bash
npm run typecheck
```

## Build

Create the production bundle:

```bash
npm run build
```

The bundled application is generated in:

```text
dist/index.js
```

## Run the Built Application

```bash
npm start
```

You can also run the executable directly:

```bash
node dist/index.js
```

## Example Gameplay

```text
Welcome to Rock Paper Scissors Game!

Available choices: Rock, Paper, Scissors
1. Rock
2. Paper
3. Scissors
Pick 1-3:
```

The game continues until either the user or the machine reaches the configured winning score.

## Docker

Build versioned and `latest` images:

```bash
docker build   -t rps-game:1.0.0   -t rps-game:latest   .
```

Verify the images:

```bash
docker image ls rps-game
```

Because the application is interactive, run it with a TTY:

```bash
docker run --rm -it rps-game:1.0.0
```

The Dockerfile uses a multi-stage build:

1. The build stage installs dependencies, type-checks the TypeScript source, and creates the production bundle.
2. The runtime stage installs production dependencies only and runs the application as the non-root `node` user.

## Local ECR Image

For the local Floci ECR environment, the project uses the repository:

```text
ts-rock-paper-scissors-game
```

Example local ECR image:

```text
000000000000.dkr.ecr.us-east-1.localhost:4566/ts-rock-paper-scissors-game:1.0.0
```

A local Docker image such as:

```text
rps-game:1.0.0
```

can be tagged for ECR with:

```bash
docker tag   rps-game:1.0.0   000000000000.dkr.ecr.us-east-1.localhost:4566/ts-rock-paper-scissors-game:1.0.0
```

## Kubernetes

The Kubernetes manifests are located in:

```text
ts_rock_paper_scissors_game_kubernetes/manifests/
```

Create the namespace:

```bash
kubectl apply -f ts_rock_paper_scissors_game_kubernetes/manifests/namespace.yaml
```

Apply the Pod manifest:

```bash
kubectl apply -f ts_rock_paper_scissors_game_kubernetes/manifests/pod.yaml
```

The namespace used by this project is:

```text
ts-rock-paper-scissors-game
```

The current Pod manifest references the local Floci ECR image:

```text
000000000000.dkr.ecr.us-east-1.localhost:4566/ts-rock-paper-scissors-game:1.0.0
```

## Local AWS / EKS Development

The project has been tested with a local AWS environment using Floci and a K3s-backed EKS cluster.

The shared infrastructure includes:

- Local Floci AWS API
- Local ECR registry
- `kubernetes-learning-eks`
- Local Minikube cluster `local-k8s`

The project-specific local infrastructure configuration is intentionally excluded from Git because it can contain machine-specific paths, generated kubeconfig material, helper binaries, and runtime state.

## NPM Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run the TypeScript app in watch mode |
| `npm run typecheck` | Type-check without emitting files |
| `npm run build` | Type-check and create the production bundle |
| `npm run build-dev` | Compile using `tsc` |
| `npm run example` | Build the example TypeScript file |
| `npm start` | Run `dist/index.js` |

## Notes

This repository is intended both as a small TypeScript application and as a hands-on learning project for:

- TypeScript
- Docker image creation
- Local ECR publishing
- Kubernetes manifests
- Local EKS/K3s deployment

## Author

Hua Chen
