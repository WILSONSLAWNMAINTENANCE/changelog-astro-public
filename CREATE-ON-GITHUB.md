# Put this twin on GitHub: the commands, in order

*Prepared by Alfred on 2026-12-03. Every block below is a `!` line: a command for Christopher to run himself, signed
in to `gh` as an owner of the `WILSONSLAWNMAINTENANCE` organisation. Nothing here was run by a helper. This page is
public once the twin is on GitHub, so it names no folder on anyone's computer: run the first block from a terminal
opened in this repository's own folder. The private source, `changelog-astro`, has the same steps in full, in the same
order, with its own.*

**None of these is run until the owner of the business, Jeffrey Wilson, agrees** that the business's home should have a
public record. Until then this twin stays on one computer, and that is a complete answer.

## 1. Create the twin, public, from this folder

```sh
! gh repo create WILSONSLAWNMAINTENANCE/changelog-astro-public --public --source=. --remote=origin --push
```

```sh
! gh repo view WILSONSLAWNMAINTENANCE/changelog-astro-public --json visibility -q .visibility
```

## 2. Merge commits only (from a clone of `drasticstatic/my-template`)

```sh
! sh scripts/set-merge-methods.sh --fix WILSONSLAWNMAINTENANCE/changelog-astro-public
```

## 3. A deletion-only rule on `main`, as the other twins have

```sh
! gh api -X POST repos/WILSONSLAWNMAINTENANCE/changelog-astro-public/rulesets -f name="twin: no deletion" -f target=branch -f enforcement=active -F 'conditions[ref_name][include][]=refs/heads/main' -F 'conditions[ref_name][exclude][]' -F 'rules[][type]=deletion'
```

## 4. The lane key

Made in the private source, `changelog-astro`, with `sh scripts/setup-lane-keys.sh`: it adds a write-enabled deploy
key here that can write to this one repository and nothing else. Nothing to run in this folder.

## 5. Pages, from `main`, at the root

```sh
! gh api -X POST repos/WILSONSLAWNMAINTENANCE/changelog-astro-public/pages -f build_type=legacy -f 'source[branch]=main' -f 'source[path]=/'
```

## 6. The first sync (it runs in the private source)

```sh
! gh workflow run sync-public.yml -R WILSONSLAWNMAINTENANCE/changelog-astro
```

The built pages then arrive here as one ordinary commit. This file, `README.md` and the two licences are the twin's
own: the sync never touches them.

## 7. Private vulnerability reporting, and a description

The organisation's `SECURITY.md` sends reports to the button this switches on (the **Security** tab, **Report a
vulnerability**):

```sh
! gh api -X PUT repos/WILSONSLAWNMAINTENANCE/changelog-astro-public/private-vulnerability-reporting --silent
```

```sh
! gh repo edit WILSONSLAWNMAINTENANCE/changelog-astro-public --description "The AstroLog of Wilson's Lawn Maintenance: everything done to the business's home on GitHub, in plain words. Built pages only, copied by a machine; nobody edits it by hand." --homepage https://wilsonslawnmaintenance.github.io/changelog-astro-public/
```
