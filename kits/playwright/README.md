# Headless browser kit

Installs Debian's Chromium, a few fonts and the [Playwright CLI](https://www.npmjs.com/package/@playwright/cli),
so an agent can screenshot and click through the site.
The kit definition is in [`browser.yaml`](./browser.yaml).

## Turn it on

The kit uses `npm` from the micromamba kit. It declares this with `requires`, so that kit must also be on the list.
On your host, add the kit to `sbxenv.yaml`, then create a new sandbox (`sbx env rm`, `sbx env run`):

```yaml
kits:
  - ./kits/deps
  - ./kits/micromamba
  - ./kits/browser
```

`sbx env rm` deletes the sandbox's conversation history.

## Use it

With `yarn dev` running (port 5173):

```bash
playwright-cli open http://localhost:5173/
playwright-cli resize 390 844                 # phone viewport
playwright-cli screenshot --filename=/tmp/phone.png
playwright-cli click "getByRole('button', { name: 'mobile navigation' })"
playwright-cli console                        # browser errors and warnings
playwright-cli close
```

`playwright-cli --help` lists the other commands. It writes snapshots and logs to `.playwright-cli/`, which git ignores.
The kit sets `PLAYWRIGHT_MCP_EXECUTABLE_PATH` so that the CLI uses the installed Chromium.

## Limits

- Chromium only. Firefox and Safari (WebKit) are not installed.
- External content may not load. In our test the front page banner (from `assets.hdc.ntnu.no`) failed with
  `ERR_CERT_AUTHORITY_INVALID`, leaving a plain blue area. The kit opens no external hosts while the agent works.

## Why not Lightpanda

[Lightpanda](https://github.com/lightpanda-io/browser) has no graphical rendering.
Its PNG output of our front page (nightly build, December 2026) was unstyled text and links, with no images or layout.

## Status (3 December 2026)

- Tested in an existing sandbox (Chromium 156, Playwright CLI 0.1.25, aarch64) against a built copy of the site
  (`yarn preview`): open, resize to 390px, screenshot, click and console all worked.
- First run in a new sandbox failed with `npm: not found`: the kit was installed before the micromamba kit.
  `requires` / `provides` were added to fix the order.
- **Not tested:** that fix, the whole kit in a freshly created sandbox, and `yarn dev`.

## Next run (for the agent in the new sandbox)

The previous sandbox was removed to test this kit from scratch. Nothing from it survives except the files in this repository.

### 1. Check the install

```bash
grep -n 'kits/' sbxenv.yaml                                  # ./kits/micromamba and ./kits/browser both listed
chromium --version                                           # Chromium 156.x
playwright-cli --version                                     # 0.1.25
echo "$PLAYWRIGHT_MCP_EXECUTABLE_PATH"                       # /usr/bin/chromium
```

If one of these fails, the kit step that failed is in the `sbx env run` output, above the `hint: reproduce locally with:` line.
Ask the user for those lines. `npm: not found` means the browser kit was installed before the micromamba kit.

### 2. Check it against `yarn dev`

```bash
yarn install --immutable
yarn dev --host 127.0.0.1 --port 5173 > /tmp/dev.log 2>&1 &   # run in the background
playwright-cli open http://localhost:5173/
playwright-cli resize 390 844
playwright-cli screenshot --filename=/tmp/phone.png           # open the PNG and look at it
playwright-cli click "getByRole('button', { name: 'mobile navigation' })"
playwright-cli console
playwright-cli close
```

Expected: a 390px page with the NTNU logo, the welcome heading and the "Do science" card; after the click, the mobile menu.
Then update [Status](#status-3-december-2026) with what worked, and delete this section if everything did.

### 3. Open questions, not yet investigated

- **Banner images fail** with `ERR_CERT_AUTHORITY_INVALID` (`assets.hdc.ntnu.no`, also `www.ntnu.no/.../favicon.ico`).
  The guess is that Chromium sees the sandbox proxy's certificate: either the host is blocked by the network policy,
  or Chromium does not trust the proxy CA (`PROXY_CA_CERT_B64`). Check `curl -sI https://assets.hdc.ntnu.no/` first.
  Opening a host or trusting a CA is the user's decision: ask before changing either.
- **Hydration warning** on the front page: "Hydration completed but contains mismatches." Possibly a real site bug.
- **Chromium without Playwright** failed to start ("Failed to create headless user data directory container")
  because `~/.config` was owned by root, probably from the deps kit's uv step running as root. `--user-data-dir="$(mktemp -d)"` works around it.
  Playwright was not affected.

### Things that went wrong last time

- `pkill -f 'vitepress preview'` inside a compound Bash command also matched that command's own shell and killed it (exit 144).
  Run `pkill` on its own, or use `pgrep -f` with a pattern that does not appear in the command.
- The auto-mode permission classifier blocked a command that mixed several things (installing a tool, running an installer
  under a fake `HOME`, reading `~/.config`). Run installs as single, plain commands, and only after the user asks for them.
- `sbxenv.yaml` is read-only inside the sandbox. The user edits it on the host.
- `.claude/settings.json` denies `git commit`, `push`, `rebase` and `reset`. The user commits.
