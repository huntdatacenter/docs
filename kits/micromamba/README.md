# Micromamba kit

This kit gives a new sandbox the same `node24` environment the main README builds by hand with `mamba create`:
Python 3.13, Node.js 24 and Yarn 4 from conda-forge.
It also runs `yarn install --immutable` in the repository, so `yarn dev`, `yarn test --run` and `yarn build` work straight away.

The kit definition is in [`micromamba.yaml`](./micromamba.yaml).
It follows the same layout as [`../deps/deps.yaml`](../deps/deps.yaml).

## Turn it on

1. On your host (not inside a sandbox, where `sbxenv.yaml` is read-only), add the kit to `sbxenv.yaml`:

   ```yaml
   kits:
     - ./kits/deps
     - ./kits/micromamba
   ```

2. Start a new sandbox with `sbx env run`.
   The install steps only run when a sandbox is created, so an existing sandbox does not pick up the kit.
   If micromamba is missing afterwards, remove the old sandbox and run the command again.

   Removing a sandbox deletes its Claude conversation history, which is stored inside the sandbox.
   Files in the repository folder are not affected, because that folder is shared from the host.

3. In the new sandbox, check the result:

   ```bash
   node --version    # v24.x
   yarn --version    # 4.x
   ```

4. The dependencies are already installed (step 4 below), so run the site:

   ```bash
   yarn dev
   ```

## How it works

A kit has two parts: which internet hosts the sandbox may reach, and which commands run when the sandbox is created.

### Network access

Anything not listed here stays blocked.

| When                       | Hosts                                                                         | Why                                       |
| -------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------- |
| During install only        | `github.com`, `release-assets.githubusercontent.com`, `objects.githubusercontent.com` | Download the micromamba binary          |
| During install only        | `conda.anaconda.org`                                                          | conda-forge packages for the environment |
| During install only        | `registry.yarnpkg.com`, `registry.npmjs.org`, `repo.yarnpkg.com`              | `yarn install` (step 4)                   |
| While the agent is working | `conda.anaconda.org`                                                          | Add or update packages later             |
| While the agent is working | `registry.yarnpkg.com`, `registry.npmjs.org`                                  | `yarn install`                            |
| While the agent is working | `repo.yarnpkg.com`                                                            | `yarn set version` and corepack           |

### Install steps

1. **Download micromamba** (as root).
   micromamba is a single-file version of mamba: no installer and no base environment.
   The step picks the build for the CPU (`aarch64` on Apple Silicon, `64` on `x86_64`), saves it to `/usr/local/bin/micromamba` and runs `micromamba --version` as a check.
   It then creates `/opt/micromamba`, where environments are stored, owned by the agent user.

2. **Create the `node24` environment** (as the agent user).
   This is the README's `mamba create` command, translated to micromamba, with Yarn pinned to `4.*`.
   It then puts the environment's `bin` first in PATH and prints `node --version` and `yarn --version`,
   so a broken install fails here rather than later.

3. **Put `node24` on PATH** (as root).
   Instead of `mamba activate node24`, which needs a shell hook, this step adds the environment's `bin` folder to PATH in `/etc/sandbox-persistent.sh`.
   That file is loaded by every shell, so `node`, `yarn` and `python` work with no activate step.
   Shell hooks and completion scripts must not go in that file, because they break the agent's Bash tool.
   The step only adds its lines once, even if it runs again.

4. **`yarn install` in the repository** (as the agent user).
   Goes to `$WORKSPACE_DIR` (the repository folder) and runs `yarn install --immutable` with node24 first in PATH.
   `--immutable` means `yarn.lock` is never rewritten: if it is out of date, the step fails, the same way CI does.
   If there is no `package.json` there, the step prints a message and skips instead of failing.
   `node_modules` lands in the repository folder, which is shared with the host, so it is still there in the next sandbox.
   The warnings `esbuild ... lists build scripts, but all build scripts have been disabled` are expected,
   because `.yarnrc.yml` sets `enableScripts: false`.

## Everyday use

- Add a package: `micromamba install -n node24 -c conda-forge <package>`
- List what is installed: `micromamba list -n node24`
- Run something in the environment explicitly: `micromamba run -n node24 <command>`

## Status (2 December 2026)

What has been tested, and what has not:

| Part                                  | Status                                                                  |
| ------------------------------------- | ----------------------------------------------------------------------- |
| Step 1: download micromamba           | Works (`sbx env run`, micromamba 2.10.0 on aarch64)                     |
| Step 2: create `node24`               | Works in a real build (Yarn 4.19.0). The current command also passed a dry run (below) |
| Step 3: put `node24` on PATH          | Works                                                                   |
| Step 4: `yarn install`                | Dry run on 3 December 2026: the command from `micromamba.yaml`, as user 1000 with a clean environment, installed 264 packages into an empty checkout and exited 0, with no changes to tracked files. Not yet run through `sbx env run` |
| Project in the sandbox                | `yarn install --immutable`, `yarn test --run` (43 tests) and `yarn build` pass with Yarn 4.19.0, with no changes to tracked files |
| Whole kit, end to end                 | Works with Yarn 4 (second run). Re-check after the next `sbx env run` because the repository changed |

### History

1. **First run with the kit.** Step 2 failed with exit 1.
   micromamba installed everything ("Transaction finished") and `node --version` printed `v24.22.3`.
   The final check then failed with `Yarn requires Node.js 4.0 or higher to be installed`.
   The cause was that the check called `.../envs/node24/bin/yarn` by its full path while node24 was not on PATH (see [Notes](#notes)).
2. **Fix.** Step 2 now runs `export PATH="/opt/micromamba/envs/node24/bin:$PATH"` before its checks.
3. **Second run.** The whole kit installed, with Yarn 4.19.0.
   `yarn install` then rewrote `yarn.lock` (v1 to Yarn 4 format) and `.yarnrc.yml`,
   because the repository was still on a Yarn 1 lockfile while the README installed the latest Yarn.
4. **Repository moved to Yarn 4.** Every place now names Yarn 4:
   `"packageManager": "yarn@4.19.0"` in `package.json`, `corepack enable` and `yarn install --immutable` in both CI workflows,
   `"yarn==4.*"` in the main README and in this kit, and a Yarn 4 `yarn.lock`.
   `.yarnrc.yml` keeps its original two lines (see [Notes](#notes)).
   Dry run: step 2's command, taken from `micromamba.yaml` with only the environment name changed, was run as user 1000
   with an empty environment except the proxy variables. It printed `v24.22.3` and `4.19.0` and exited 0.
   A CI-like run (Node 24 with Yarn only from corepack) passed `yarn install --immutable`, the tests and the build.

### Next run

1. On the host, remove the current sandbox and build a new one:

   ```bash
   sbx env rm
   sbx env run
   ```

2. Step 2 should end with `v24.22.3` and `4.x`, followed by ✓.
3. In the new sandbox, run:

   ```bash
   yarn --version                  # 4.x
   yarn install --immutable
   git status --short              # yarn.lock and .yarnrc.yml must not appear
   ```

4. If it fails, the error is in the captured output just above the `hint: reproduce locally with:` line.
   Give an agent those lines together with this README.

### Messages you can ignore

- `Network requests were blocked during this operation: "_http._tcp.gateway.docker.internal"`.
  This comes from the claude kit's background `apt` update, which does a DNS lookup that the network policy blocks.
  It is not from this kit, and it did not cause the failure above.

## Notes

- **Yarn version.** The kit pins `"yarn==4.*"` to match `"packageManager": "yarn@4.19.0"` in `package.json`.
  `packageManager` needs an exact version. CI gets that exact version through corepack, while the kit and the README take any 4.x from conda-forge.
  Yarn 1 must not be used: it ignores `.yarnrc.yml`, so `enableScripts: false` (no install scripts from packages) would silently do nothing.
- **`.yarnrc.yml` after migration.** Yarn 4's first install on a v1 lockfile adds `npmMinimalAgeGate: 0` and `approvedGitRepositories: ["**"]`
  to keep Yarn 1 behaviour. Both turn off Yarn 4 protections (a 1-day delay before new package versions are used, and an allow-list for git dependencies).
  The project installs without them (it has no git dependencies), so they were left out.
- **The yarn launcher needs `node` on PATH.** conda's `yarn` is a script that finds `node` through PATH,
  so calling `/opt/micromamba/envs/node24/bin/yarn` from a shell without node24 on PATH fails with
  "Yarn requires Node.js 4.0 or higher to be installed".
  Install steps run with a clean PATH, so step 2 puts the environment's `bin` first before its checks.
  An earlier version of the kit failed here even though the environment had installed correctly.
