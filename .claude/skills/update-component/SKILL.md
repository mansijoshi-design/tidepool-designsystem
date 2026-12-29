---
name: update-component
description: Update or add one Tidepool component or token in Figma, the React code, Storybook docs, GitHub and the code layer from a single request.
---

# Update a Tidepool component everywhere

Use when someone asks to change or add a Tidepool component, variant, size or token, such as "add a success color to Button".

- Repo: `mansijoshi-design/tidepool-designsystem`. Read `AGENTS.md` first; its naming and token rules apply to Figma and code.
- Figma file: `crhbUByF4I9PtVyTpAL5yW`. Component node IDs are in `packages/react/test/figma-components.json`.
- Names are the same everywhere: Figma property `Leading icon` is the code prop `leadingIcon`; Figma variable `background/primary` is the CSS token `--background-primary`.
- Figma holds how a component looks. Code holds how it behaves. If the two already disagree on the part being changed, ask which one is right.

## 1. Plan and confirm

Read the component in Figma and in code. Reply with a short plan: the Figma properties and variables to change, the files to change, and which screens use the component. Say if it renames or removes something, since that breaks existing screens. Wait for a yes. This is the only stop before the pull request.

## 2. Figma

1. Save a named version of the file with `save_file_version`.
2. Edit the existing component in place. Never replace it, detach instances, or touch prototype links or text on screens.
3. Use Semantic, Spacing and Radius variables only. Check Light and Dark.
4. A cloned variant loses its links to the component properties. Set `componentPropertyReferences` again, and check with a test instance.
5. Set `figma.skipInvisibleInstanceChildren = false` before recoloring parts inside a hidden layer, such as Card's buttons.
6. List the instances before and after. Existing ones must keep the same variant and size.
7. Update the component description and its documentation frame. Take one screenshot in Light and Dark.

## 3. Code, on a new branch

1. Tokens: edit `css/tokens.css`, and the same token in `tokens.json`, `tokens.light.dtcg.json`, `tokens.dark.dtcg.json` and `packages/react/test/figma-variables.json`.
2. Look: `css/components.css`. Props: `packages/react/src/components/<File>.tsx`, with a comment on each prop.
3. Docs: `components/<Name>/README.md`, `components.md`, and an example in `packages/react/docs/examples.tsx` (Storybook stories are generated from it). Say when to use it and when not to.
4. Refresh the Figma snapshot: run `read-figma.js` with `use_figma` and put the result in `components` in `packages/react/test/figma-components.json`. Copy real Figma values; never edit the snapshot to make a test pass. Remove entries from `knownGaps` that are now fixed.
5. In `packages/react`: `npm ci`, `npm run typecheck`, `npm test`, `npm run build`, `npm run build-storybook`.
6. Rebuild Brand Studio: `python3 tools/brand-studio/build.py`.
7. The check compares option names only. Compare text size, spacing and color with Figma by eye, and report any difference.

## 4. GitHub

Push the branch and open a pull request with the Figma screenshot, what changed, and any breaking change. Never push to `main` or merge. A person reviews and merges it. Merging publishes Storybook.

## 5. After the merge

1. Code layers hold their own copy of the repo. For each linked layer the user names, pull `main` with `send_code_to_figma` (load the `figma-code-workflows` skill first). Ask first if the layer has changes that were not pushed.
2. Other projects get the change by updating their `@tidepool/react` version. Offer to raise the version and tag `react-v<version>`.
3. The user publishes the Figma library so other files get the update. This cannot be done from here.

## Report

List each place with done, waiting or failed: Figma, code, Storybook, pull request, code layer, library publish. Never report a step as done if it was skipped.
