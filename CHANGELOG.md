# Changelog

Newest first.

## 0.22.3 — 2026-12-11

- Runnable samples now say *Orchestrator 9.1.1 · Rhino 1.9.1* next to **Run**. Rhino 1.9.1 is what recipe 4.1 measured on 9.1.1; its table gives 9.1 as Rhino 1.8.0, so the old *Orchestrator 9.1* label disagreed with it.
- See also: 14 old docs.vmware.com links now point to their VCF 9.0 pages on Broadcom TechDocs (recipes 3.2, 3.4, 4.2, 5.7, 5.8, 6.1, 6.3, 6.5 and 8.1). In 3.2 and 3.4, the 8.x link was dropped where the 9.0 page was already listed. The other 17 old links stay until a 9.x page is confirmed: 2.6, 2.8 (two), 3.1, 3.2 (*Promote input and output parameters*), 3.3, 4.1, 4.6 (two), 4.7, 6.1 (*the Orchestrator Client pages*), 8.1 (*vCenter plug-in workflow library*), 8.2 (three) and 8.5 (two).
- New `LICENSE` file for the split the README already states: text under CC BY-SA 4.0, code under MIT.
- README: the status table lists chapter 8 as 8.1–8.10 and adds chapter 9.
- The package is named `vcf-orchestrator-guide` (was `orchestrator-cookbook`), and the base path example in `astro.config.mjs` matches the site.
- Lab addresses in recipe 1.6 (`vcf-idb.vmw.lab`) and recipe 2.4 (`vco02.vmw.lab`) are shown as code again instead of becoming links readers can't open.

## 0.22.2 — 2026-12-09

- Runnable samples follow Cloudblogger Editor 3.x, which runs Orchestrator 9.1 (Rhino 1.9.1) only: the 9.0 and 8.x choices are gone (the editor ignored them), and each sample now says *Orchestrator 9.1 · Rhino 1.9.1* next to **Run**.
- The runner under a sample is taller (38rem), so the editor's new layout leaves room for the log.

## 0.22.1 — 2026-12-09

- Hello World: both scripts can now be run in the page: the scriptable task's `System.log` line, and the `sayHello` action with a `personName` input.

## 0.22.0 — 2026-12-09

- **Runnable samples.** Code samples marked with the new `Runnable` component get a version picker (9.1.1 first), **Run** and **Open in editor ↗**. Run opens Cloudblogger Editor's runner under the sample: real Rhino engines with mock Orchestrator classes, labelled *Simulated*. Pilot samples: `probeLanguage` (recipe 4.1), `countPoweredOnVms` (recipe 6.1), and `describeVcenters` and `findVmByName` with a `vmName` input (recipe 8.1).
- **One runner per browser tab.** Guide links now swap pages in place (Astro's client router, added through a `Head` override), and a `PageFrame` override keeps the runner across pages, so its engine starts once. Chrome and Edge 133+ keep it; in Firefox and Safari it restarts on each page. No page-change animation.
- Figure viewer and recipe step anchors now set themselves up after every page swap, and the theme a reader picked holds across pages.

## 0.21.9 — 2026-12-02

- Recipe 6.1: dropped the lab's JGit disk-full error as evidence that history is stored in Git; the commit IDs and the `@local-only` tag are the two clues left, and the `getWorkflowForCommit` check is now a plain pending check.

## 0.21.8 — 2026-12-02

- Recipe 6.1: the lab evidence that version history is stored in Git is now three plain sentences, and the history is said to live on the appliance rather than in Orchestrator's database.

## 0.21.7 — 2026-12-02

- Recipe 4.1: the Rhino version table now has one row per release: 7.x and 8.x run 1.7R4 (ES5), 9.0.x runs 1.7.15 (`let`/`const`, arrow functions, template literals, `Map`/`Set`), 9.1 runs 1.8.0, and 9.1.1 runs 1.9.1 (destructuring, default parameters, optional chaining, nullish coalescing). This replaces the 9.0 values given in 0.21.4 and 0.21.5.

## 0.21.6 — 2026-12-02

- Recipe 4.1: the version table no longer says Orchestrator 7.x and 8.x support `let`. They don't; `const` works only in some cases.

## 0.21.5 — 2026-12-02

- Recipe 4.1 corrected: Orchestrator 9.0 runs Rhino **1.8.0**, not 1.9.1 as 0.21.4 said. 9.1.1 runs 1.9.1. The version table has separate rows again.

## 0.21.4 — 2026-12-02

- Recipe 4.1: Orchestrator 9.0 also runs Rhino **1.9.1**, the same as 9.1.1, read on a 9.0 server with the same call. The version table now has one row for 9.0 and 9.1.1, and the open lab note is closed. The earlier community report of 1.7.15 for 9.0 doesn't match it.

## 0.21.3 — 2026-12-02

- The visit counter moved from the top bar to the bottom of the home page, and now counts visits to the home page only.

## 0.21.2 — 2026-12-02

- A **Beta** pill next to the book's title in the top bar, in light and dark mode and on phones.

## 0.21.1 — 2026-12-02

- A small page-view counter in the top bar, next to the GitHub link (hits.sh). It's hidden on narrow screens.

## 0.21.0 — 2026-12-02

- **The book's code is now downloadable.** A new `code/` folder in the repository holds each chapter's Orchestrator package and the same content as readable files (workflow XML, action scripts), added chapter by chapter. First: `code/hello-world`, the package `com.vcfguide.hello` with both Hello World workflows and the action `sayHello`.
- New *Code for this recipe* box at the start of a recipe: a download link for the package, a link to the folder on GitHub, and a link to each workflow and action the recipe uses. Shown on the Hello World page first.

## 0.20.5 — 2026-12-02

- Recipe 1.4: figure 1.9 taken in the vSphere Client 9.1, and step 2 now uses its labels: **Create Group**, **Group Name**, **Add a member**, **Done**.

## 0.20.4 — 2026-12-02

- Recipe 1.1: the provider portal path in part A checked on 9.1.1 (**Organizations** > **Provider Consumption Org** > **Launch Organization Portal**, or the **Open In Tenant Portal** icon in the list). Figure 1.2 stays a placeholder: in the lab the Provider Consumption Org is disabled and its **Orchestrate** tab returns *403, OK*.

## 0.20.3 — 2026-12-02

- Recipe 1.6: figure 1.17 taken in VCF Operations 9.1, and the steps now follow the real screens: **Manage** > **Fleet Management** > **Identity & Access**, the **Other Components** tab, **Add Component** (Name, Identity Broker, Redirect URIs, Post Logout Redirect URIs, **Generate OIDC Client**). Checked in the lab that the identity broker's issuer is `https://<broker>/acs/t/CUSTOMER/`, which settles the tenant segment in the `vracli` example.

## 0.20.2 — 2026-12-02

- Recipe 1.1: checked on 9.1.1 that `/vco/api/about` and `/vco/api/healthstatus` answer without any login. The remaining note asks only for the provider portal menu path.

## 0.20.1 — 2026-12-02

- *Hello World* now has its seven screenshots, taken in the lab on 9.1.1, and its steps use the exact labels on screen: **Select Folder** on the Summary tab, the **Details** section and **Runtime Environment** in the properties pane, **Show Inputs** and **Add New Input** in the action editor, and the run opening on its **Logs** tab. The action's input is now `personName`, because the script editor shows `name` struck through.

## 0.20.0 — 2026-12-02

- **New page, *Hello World***, in *Start here*: your first two workflows, click by click. Open the Orchestrator Client, create a workflow, drag in a scriptable task, log *Hello World, this is vRO!* and run it; then write the action `com.vcfguide.hello/sayHello`, run it on its own, and call it from a second workflow. Both workflows and the action were run on 9.1.1. The home page now starts with *Start with Hello World*, and the Learning path points to it.
- The home page's chapter map now shows all nine chapters, with chapter 9, *Designing solutions*.

## 0.19.3 — 2026-12-01

- One style for every code block: shell commands without a file name now use the same white editor box as the titled scripts, instead of a grey terminal window with dots. Dark mode keeps its dark boxes.

## 0.19.2 — 2026-12-01

- Fix for 0.19.1: the extra space now applies to a recipe's first section only, so the line joining *Getting ready* to *How to do it* is unbroken again.

## 0.19.1 — 2026-12-01

- More space between a recipe's introduction and its first section (*Getting ready*), on every recipe.

## 0.19.0 — 2026-12-01

- **New recipe 8.10, *The vAPI plug-in, vSphere tags and content libraries***, run on 9.1.1: adding a vAPI endpoint, finding the right endpoint for a VM (the cause of KB 384226's misleading *unauthorized* error), creating a tag category and tag, tagging, reading and untagging a VM, and a **Deploy a VM from a content library** workflow that deploys an OVF template thin provisioned and tags the new VM. Findings: an Orchestrator keeps at most 20 vAPI metamodels, and an endpoint works without its own; a second tag in a single-cardinality category fails with *Tagging cardinality violation*; each vAPI session costs seconds, so reuse one client in loops.
- Recipes 8.2 and 7.4 now point to 8.10 for content libraries and vSphere tags.

## 0.18.0 — 2026-12-01

- **New recipe 8.9, *VM devices, cluster HA and port groups*** (from the Langenhan *Cookbook*), run on 9.1.1 with an empty test VM: **Add CD-ROM**, a `describeVmDevices` report, `removeCdroms`, moving a network adapter with **Connect virtual machine NIC number to distributed virtual port group**, reading a cluster's HA settings, and adding, editing and removing one VM's restart priority override without touching the others. Finding: `instanceof VcVirtualEthernetCard` is false for a vmxnet3 adapter.
- **New recipe 5.9, *SOAP web services***, run on 9.1.1 against vCenter's own SOAP API: **Add a SOAP host** from `vimService.wsdl`, **Update a SOAP host with an endpoint URL** (the WSDL points at `localhost`), and a `getSoapServiceInfo` action calling `RetrieveServiceContent`. Finding: **Provide WSDL content** (`isWsdlLocal`) set to true means "paste the WSDL", not "download it".

## 0.17.2 — 2026-12-01

- Lab notes in recipes 4.9 and 9.1 to 9.6 cut down to the observations a reader needs; the accounts of how each test was run are gone. Recipe 9.1's two notes and its "what the lab run taught" paragraph are now one short note.

## 0.17.1 — 2026-12-01

- Recipe 4.9 run on 9.1.1: the three probe actions (twice each), the three Node.js handler forms, a `Date` and composite-type input, and return types. New type table in step 6. Fixes from the run: the PowerShell probe now lists inputs with `$inputs.PSObject.Properties` (`$inputs` is a `PSCustomObject`, so `.Keys` returned nothing); a `number` arrives as a float (`42.0` in Python); empty inputs are present as null, not missing; Orchestrator does **not** reject a return value of the wrong type; an `async` handler that throws shows only `IllegalStateException: null` to a JavaScript caller. Part D (PowerShell Gallery module in a ZIP) still to verify.
- Recipe 4.9 and the changelog no longer link to the original repository, which is being removed; the MIT credit to Tony Georgiev stays.

## 0.17.0 — 2026-12-01

- Chapter 9 complete, from the *Coding Design Guide*, each recipe built and run in the 9.1.1 lab:
  - 9.4 *Setup workflows*: **VCFG - VM - Configure Decommissioning** fills in `VCFG_Decommission` on each Orchestrator, checks the values, and can be run again. Why the element ships in the package empty (bindings follow its ID; a `VC:VmFolder` value only means something to its own vCenter).
  - 9.5 *Packaging by use case*: `com.vcfguide.core`, `com.vcfguide.vm.decommission` and a separate test package; what Orchestrator adds on its own (shared actions, bound elements) and what it misses (actions called through a variable).
  - 9.6 *Testing workflows and actions*: the note parsing moved into `getRetiredInfo`, a unit test of 7 plain-string cases, a read-only integration check, and an end-to-end run on three empty test VMs.
- The configuration element is now `VCFG_Decommission` (no environment suffix), in recipes 9.1, 9.4 to 9.6 and Figure 9.1.
- Lab finding: `typeof System.getModule("…").someAction` is `"object"` on 9.1.1, so check for an action with the module's `actionDescriptions`.

## 0.16.0 — 2026-12-01

- Recipe 9.1 built and run end to end in the 9.1.1 lab on a disposable VM: the actions on their own, **Decommission VM** (ticket check, guest shutdown, note, move) and **Delete Retired VMs** (kept within the grace period, skipped when powered on again, deleted when past it). Marked as checked.
- Recipe 9.1 design fix: the scheduled **Delete Retired VMs** no longer skips the library layer. It calls a new library workflow, **VCFG - LIB - Delete VM**, once per VM, which uses a new `deleteVm` action that refuses a powered-on VM. Figure 9.1 redrawn to match.
- Recipe 9.1: **Retire VM** now starts with a *Check inputs* task. In the lab, an unbound folder let the VM be powered off and noted before the move failed.

## 0.15.3 — 2026-12-01

- Recipe 9.1: the text layer diagram is replaced by a drawn figure (Figure 9.1) showing the entry workflows, the library workflow, the actions and the shared `waitForTask`, with the configuration element both entry workflows read. The other chapter 9 figures are renumbered (9.2 to 9.4).

## 0.15.2 — 2026-12-01

- Recipe 9.1 checked in the lab (read-only test action on 9.1.1): VM folders are listed through `childEntity` filtered with `instanceof VcVirtualMachine`, since `VcVmFolder.vm` is deprecated in the vSphere API; the ISO date round-trip, tools status and empty notes behave as the code expects. Code updated.
- Recipe 6.1: **Deleted Items** steps rewritten from the 9.1.1 client (columns, 1/7/30-day periods, the ⋮ menu with **Restore**), with Figure 6.4 from the lab.

## 0.15.1 — 2026-12-01

- Recipe 5.2: changing a saved REST host's OAuth 2.0 token from a script (`RESTAuthenticationManager.createAuthentication` with a token sending strategy, `RESTHostManager.updateHost`), why the Authorization header beats the query parameter, and that the old one-item form still means query parameter. Lab run marked to verify.
- Recipe 6.4: working as a team (an Orchestrator per developer, content in source control, imports in a planned window), from *Developing Workflows with vRO 8.x*.

## 0.15.0 — 2026-12-01

- **New chapter 9, *Designing solutions that last*,** from VMware's *vRealize Orchestrator Coding Design Guide* (2016), updated for 9.x:
  - 9.1 *Designing a solution from the bottom up*: a VM decommissioning solution. Five questions first, then ES5 actions (`powerOffVm`, `markVmRetired`, `moveVmToFolder`, shared `waitForTask`), one library workflow with a written contract, and thin entry workflows, including a scheduled delete after a grace period. Lab run still to do, marked.
  - 9.2 *Choosing the integration direction*: northbound and southbound, mapped to 9.x features.
  - 9.3 *Folders, modules, and names*: a naming standard with neutral codes (`VCFG`, `CORE`).
  - Setup workflows, packaging by use case and testing are listed as coming.
- Learning path: step 10 points to chapter 9.

## 0.14.0 — 2026-12-01

- **Six chapter 4 screenshots from the 9.1.1 lab:** 4.13 (PowerShell action), 4.14 (PowerCLI action), 4.15 (the PowerCLI action's lines in a run's log), 4.19 (configuration element with a SecureString), 4.20 (Bind to configuration) and 4.21 (the bound value in a run).
- **Recipe 4.7 fixed against the lab.** The lab workflow's `maxAgeDays` had never been bound, so a run logged `null` days and the PowerCLI action fell back to its own default of 7. Bound in the client, and the binding steps rewritten from what 9.1.1 shows: the **Bind to configuration** switch, a **Configuration** picker that lists `element: variable` pairs of the same type, and the binding as a link in the **Value** column. Configuration element labels and the **Folder** field checked.
- **Recipe 4.5:** the memory limit field shows `536.870912` for an action saved through the REST API in bytes; a troubleshooting note for *proxy tunnel request … failed with status code '503'* on an embedded Orchestrator (the runtimes go through `proxy-service.prelude.svc.cluster.local:3128`).
- **Recipe 4.9:** no longer claims that recipe 4.5 avoids ignoring certificates.
- **Less shell where the UI does the job.** Recipe 7.5 starts its five concurrent runs from a small workflow, **Start five counts**, instead of a shell loop. Recipe 1.1's health check opens the two unauthenticated addresses in a browser. Recipe 8.4 checks the NSX account in a browser instead of `curl`. Shell stays where the caller really is an outside system (7.1–7.3, 7.6, 7.7, 6.4, 6.5, 3.9).
- Recipe 4.2: actions saved only through the REST API have an empty Version History timeline (so Figure 4.4 still waits).

## 0.13.0 — 2026-12-01

- **New recipe 4.9, *Reading inputs in Python, Node.js and PowerShell*.** Adapted from Tony Georgiev's MIT-licensed *vro-polyglot-scripts* (AWS samples left out): a probe action per runtime that logs its inputs without printing secrets and returns the type each input arrived as; reading required and optional inputs in each runtime; what to return for `boolean`, `string`, `number` and `Properties`; the three ways to finish a Node.js handler (synchronous, callback with a promise, `async`/`await`); a PowerShell Gallery module packed into a ZIP action; and the PowerShell `"$inputs.myUrl"` interpolation slip. Lab runs of the probes are still to do, and marked as such.
- Recipes 4.3, 4.4 and 4.5 link to 4.9. The chapter 4 opener now lists recipes 4.8 and 4.9.
- **Step numbers fixed across the book.** Steps that follow a code block, figure or note were numbered from 1 again on the page (the step badges ignored the list's start number). They now keep their real numbers.

## 0.12.1 — 2026-12-01

- **No `vracli` on the VCF Automation appliance.** Checked on 9.1.1: no `vracli`, no `/opt/scripts`. Chapter 2's introduction now says it's for the standalone appliance, with a caution note on what to use on VCF Automation instead (`vmware-system-user`, `sudo -i`, `export KUBECONFIG=/etc/kubernetes/admin.conf`, `kubectl`; Broadcom KB 436828). Chapter 1's introduction, recipes 1.3, 1.8 and 2.5 now say `vracli` is standalone-only.
- Recipe 2.7, embedded section: the `export KUBECONFIG` step before `kubectl`, and why `kubectl` fails as `vmware-system-user`.

## 0.12.0 — 2026-12-01

- **Where it was checked.** A new green note, *Checked on …*, says whether a path, command or value was confirmed on an embedded Orchestrator (inside VCF Automation) or on a standalone appliance, with the version and date. Anything not checked on both keeps a *Needs a lab check* note.
- **Recipe 2.7, *On an embedded Orchestrator*** (checked on embedded 9.1.1): the `vco-app-0` pod among about 70 VCF Automation pods; the server's 4.4 GB container limit, `MaxRAMPercentage=40`, and `ExitOnOutOfMemoryError`/`HeapDumpOnOutOfMemoryError`; the log folder `/var/log/services-logs/prelude/vco-app/file-logs/` and its files, readable without root; `kubectl` needing root; which container restarted and how to read exit codes 143 and 137; the events and previous-container log commands; and why the custom profile can't be used there.
- Log paths are no longer presented as true everywhere. Recipe 4.6 step 11 gives the embedded path (checked) and the standalone path (to verify). Recipes 1.3, 1.8, 2.5 and 2.7 now flag `/services-logs/...` and the `cfg-cli` log as not yet checked on a standalone 9.1.1 appliance.

## 0.11.0 — 2026-12-01

- Recipe 1.5: the bearer token is now the fallback inside step 1 (for when the password is refused at the `vracli` prompt), not a separate step after it; steps and figures 1.10 and 1.11 renumbered.
- **Root shell from 9.1.1: `vmware-system-user` and `sudo`.** Direct root login over SSH is off on 9.1.1 appliances, so the book now logs in as `vmware-system-user` and switches with `sudo su -`, as Broadcom KB 422955 documents for VCF Automation. Recipe 2.1 is rewritten around it, with a caution note, the console path, `scp` and SSH keys for `vmware-system-user`, and why the change was made. Every recipe that said "SSH in as `root`" now points to it: 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2.2 (the certificate is copied as `vmware-system-user`, then moved as root), 2.4, 2.5, 2.6, 2.7, 2.8 and 4.6. Commands still show `root@vco01`, the prompt after `sudo su -`.
- Verify notes: where the `vmware-system-user` password is set on a fresh 9.1.1 deployment, and which account `vracli cluster join` asks for.

## 0.10.1 — 2026-12-01

- Figure URLs carry a fingerprint of the image (`?v=…`), so an updated screenshot shows at once instead of the browser's cached copy.
- Figures are never stretched beyond their own size, so small screenshots stay sharp (they're centred instead of filling the column).
- Chapter 1 screenshots now use the book's names: the lab's `orchestrator1` and `orchestrator2` read `vco01` (and `vco02` for the second appliance in the VM list) in figures 1.5, 1.6, 1.10, 1.14 and 1.15. The terminal text in figure 1.10 was rebuilt from the screenshot's own glyphs.

## 0.10.0 — 2026-12-01

- Recipes 1.2 and 2.4: a highlighted caution note that an **A record** and a **PTR record** for every new appliance are mandatory, and why.
- **Standalone appliance, from a real deployment.** Recipes 1.2 and 1.5 now follow a full 9.0.2 lab deployment, with 12 new screenshots (figures 1.4–1.8 and 1.10–1.16; customer and secret values redacted):
  - 1.2: the Deploy OVF Template menu, **Ready to complete** with every property (NTP, FIPS mode, CEIP and domain search path added to step 10), the powered-on VM, and a new step 15 that checks `vracli status`, `vracli service status` and `kubectl -n prelude get pods`.
  - 1.5: binding to an All Apps organization (a password failed, a bearer token worked, and the service-account warning), reading back `vracli vro authentication`, taking a bearer token from the browser, the **Advanced Rights Bundle Mode** feature flag that must be on before the **Orchestrator Rights Bundle** is published, adding and checking the integration, and the **Orchestrate** tab. VM Apps organizations follow the same steps; the differences are noted.
  - 1.5: what to do when the **Orchestrate** tab doesn't load.
- Chapter 1 figures renumbered in page order (old 1.6–1.11 are now 1.9 and 1.17–1.20).

## 0.9.0 — 2026-12-01

- **Figure viewer.** Click (or press Enter on) any screenshot to open it full screen, fitted to the window. **+** and **−** zoom up to 400%, the percentage button fits it again, and drag pans a zoomed image. **‹** and **›** step through every figure on the page, as do the arrow keys; Esc closes. Motion is a short fade and is off for readers who ask for reduced motion.
- **On this page** now lists a recipe's sections (Getting ready, How to do it, How it works, There's more, See also) and, under How to do it, each group of steps. It used to show only Overview, because recipe sections aren't Markdown headings.
- **How to do it** and **How it works** have different icons on the workflow line: a numbered list and a cog.

## 0.8.2 — 2026-12-01

- Orchestrator 9.1.2, from its release notes (not yet tested in the 9.1.1 lab, each marked with a Verify note):
  - Recipe 2.4: the appliance's integrated load balancer for a three-node cluster.
  - Recipe 4.3: Python type hints for inputs in the editor, and the combined **Administration** > **Repositories** page for package and Git repositories.
  - Recipe 6.3: Git repositories move to the same page.

## 0.8.1 — 2026-12-01

- 71 links to cloudblogger.co.in posts, each in the *See also* list of the recipe that covers the same task (34 recipes), and the blog's topic index on the Learning path page.
- Every link to the Orchestrator REST API reference now opens [developer.broadcom.com/xapis/vcf-operations-orchestrator-api/latest](https://developer.broadcom.com/xapis/vcf-operations-orchestrator-api/latest/), replacing version-pinned 9.1 links and old vRealize Orchestrator 8.x pages. Recipe 7.1 introduces it next to the server's own Swagger UI.
- Recipe 2.8: `Command` is disabled and marked deprecated on 9.1.1, and the real `js-io-rights.conf` rules.
- Recipe 5.3: the 9.1.1 SSH key workflows, key types and sizes, the key path, and what the register workflow does to `~/.ssh`.
- Recipes 5.1 and 5.8: plug-in versions and log levels from `GET /plugins`; `AD_Host.name`; `createUserWithPassword` arguments.

## 0.8.0 — 2026-12-01

- **New recipe 8.8, Custom resources backed by workflows:** a VM folder as a VCF Automation custom resource, with *Create a VM folder* and *Delete a VM folder*. Registered through the API, deployed from a cloud template and deleted in the lab; the resource's properties, the `__metadata_` inputs, and the rule that create-workflow outputs are computed properties.
- **Fixes found by running the book's code on 9.1.1:**
  - `Server.getRunningUser()` returns a string; `.name` was `undefined` (5.5, 8.3, 8.6).
  - The VCF Automation event topics have `projectId`, not `projectName` (8.5).
  - `Server.getWorkflowsWithName` doesn't exist; find workflows by folder (7.7).
  - A missing resource element folder returns `null`; create the element by path (7.6).
  - `untag` and `untagGlobally` take an array; global tag queries need a leading colon (7.4).
  - The executions list is oldest first, so the `jq` filter now sorts (7.1); `/tasks` answers under `relations.link` (7.7).
  - Configuration element names can't contain dots, so the vCenter element is `vc01` (4.7).
  - VM lookups log the vCenter's host name (`sdkConnection.id`), not its SDK URL (8.1, 8.2).
  - KB 93142 was a legacy ID and its link didn't work; 1.2 now links KB 322724 and KB 326114.
- **Mail (5.5):** **Send notification** is deprecated on 9.1.1; the recipe uses **Send notification (TLSv1.2)** and `new EmailMessage("TLSv1.2")`. **Configure mail** inputs, `EmailMessage` defaults, write-only `useStartTls` and `useSsl`, and a `MailClient` script from the library.
- **Checked on 9.1.1 by script or REST:**
  - Rhino is 1.9.1 in ES6 mode (4.1).
  - `JSON.stringify` writes `Properties` but turns plug-in objects into `{}`; E4X works except on a document with an XML declaration; the XML DOM and namespace calls work (5.6).
  - `findAllForType` query rules (5.1).
  - PowerCLI runtime, memory and `SecureString` handling (4.5).
  - `setAttributeWithKey` with a `SecureString` type hint, an empty folder returns `null`, and REST `GET`/`PUT` of a `SecureString` (4.7).
  - SQL and AMQP type names (5.4, 5.7).
  - The versions REST call and the internal Git store (6.1).
  - Snapshot workflows, task states and a clone from a template end to end (8.1, 8.2).
  - Policy start and stop over REST (7.3), resource content download (7.6), `/users` (7.1).
  - Event topics and VCF Automation policy types (8.3, 8.5).
- **New in 8.1:** `findVmsByNameWithPc`, a VM search through the vSphere PropertyCollector, tested in the lab.
- `Server.log` entries show on the run's **Logs** tab and go when the run is purged (3.2, 4.6).

## 0.7.1 — 2026-12-01

- Recipe 3.5: the **Performance and Features** page (concurrency limits and their defaults, run replay, workflow profiling), fig 3.36.
- Recipe 3.6: figs 3.20 (the **Conditional value** editor: **Set value**, **If**, **Add expression**) and 3.22 (the form refusing `(vc`, with the message under the field and a *1 error found* banner).
- Recipe 4.6: **Log Configuration** verified on 9.1.1 (server and scripting log levels, scripting log rotation), fig 4.18.
- Recipe 5.1: the four **System Settings** cards.

## 0.7.0 — 2026-11-30

- **New recipe 3.10, Validating workflows and finding references:** **Validate**, **Find usages** and **Find dependencies**, with figures 3.33–3.35. Find usages also lists calls from scripts (`System.getModule(...)`), with the line number.
- **New recipe 8.7, Calling VCF Automation from a workflow:** the **Default** host of the VCF Automation for VM Apps plug-in, the `vcfaGet` action, per-user sessions and the 403 they return, and the All Apps plug-in. Figure 8.18.
- Chapter 3: every schema element is a checkpoint (3.1); XPath filters, Validate on save and Business status (3.2); the switch and decision labels, with *Wait for VMware Tools* built and run (3.3); the foreach stops at the first failure (3.3); the time zone of scripts is GMT and Wait for custom event holds its thread (3.7); the names and behaviour of the asynchronous and parallel library workflows (3.8).
- Recipe 3.6: *Report VMs* and its input form built on 9.1.1. **Fix:** a vCenter connection's `name` is its SDK URL, so the code now uses `id` (the host name). The designer's real labels: **Request** and **Validations**, **DropDown**, **Orchestrator action**, **Add tab**.
- Recipe 1.7: the dashboard panels, **Policy Runs**, the full navigation and the **Performance view** of Workflow Runs.
- Recipe 4.1: the API Explorer tree (System, Plugins, Actions), its bookmarkable address, and the **API Explorer** panel in the script editor (there is no **Search API** link). Recipe 4.2: Find usages and the Version History timeline. Recipe 4.3: the 9.1.1 runtimes and the memory and timeout limits.
- Recipe 5.2: the **Add a REST host** form, the inputs and outputs of **Invoke a REST operation** and **Generate a new workflow from a REST operation**, transient hosts tested, and the **SSL Trust Manager** workflows for certificates.
- Schema element reference: which arrows each element can have, plus the waiting event entry.
- 30 more lab screenshots: 3.1, 3.2, 3.5, 3.7, 3.8, 3.10, 3.12, 3.18, 3.19, 3.21, 3.23, 3.25–3.28, 3.30–3.35, 4.2, 4.5, 4.6, 5.4, 8.18 and four in the reference.
- Lab: new 1.0.0 workflows *Wait for VMware Tools* (now 1.0.1), *Report VMs* (now 1.0.2), *Snapshot a VM and wait*, *Describe a VM with mistakes*, and actions `listVcenterNames`, `validateNamePattern` and `vcfaGet`. `getVmFacts` is now 1.2.0 and returns the host.

## 0.6.0 — 2026-11-30

- **New badges.** Pages carry an `added:` date. The sidebar, its group and the page title show a **New** pill while the page is less than 10 days old and no newer page has been published since. `<New since="…" />` does the same for a new section inside an older page. The site now rebuilds daily so the pills expire on time.
- Schema element reference, Generic page: real lab examples and screenshots for **Decision activity** (it can run a workflow *or an action*), **Asynchronous element**, **Nested workflows**, **Schedule workflow**, **User interaction** and **Workflow note**. Figures renumbered in page order (R.1–R.12 Generic, R.13–R.16 Basic, Log and Network).
- Recipe 3.8: fig 3.27 captured; 9.1.1 names verified: **Asynchronous element**, **Options** > **Output Options** with `wfToken`; `workflowScheduleDate` and `scheduledTask` for Schedule workflow.
- Recipe 3.9: figs 3.30–3.32 captured; the approval, rejection and timeout paths tested on 9.1.1, the REST answer call too (`204`). Steps now match 9.1.1: **Options**, **Form Inputs** with **+**, the element's own form tab, **Constraints** > **Required**; a timed-out interaction ends **Completed** with *Timeout on signal*.
- Lab: new sample workflows *Describe two VMs at once*, *Describe a VM later*, *Is a VM powered on*, *Describe a VM if it is on* (Reference) and *Approve a VM description* (Chapter 3), all 1.0.0.

## 0.5.0 — 2026-11-30

- New **Learning path** page: from a Hello World action to an end-to-end VCF Automation subscription, with the integration use cases (resource and deployment actions, subscriptions, dynamic values, form extensibility, custom resources, XaaS) for VCF Automation 9.
- New **Schema element reference**: an overview with every palette icon, a Generic page and a Basic, Log and Network page. Entries are short and shown in small, realistic lab workflows (*Wait for a web page*, *Describe a running VM*) with 12 screenshots. The code of the 18 Basic, Log and Network elements is the exact code Orchestrator 9.1.1 generates, and it is read-only.
- Recipe 3.3 and chapter 4: 9.1 has no separate custom decision; it's the Decision element with **Simple** turned off.
- Figures drawn or captured: 1.1, 1.3, 1.9, 1.10, 1.11, 2.6, 5.2, 6.13; recipe 1.1, 1.9 and chapter 1 text updated for VM Apps integrations (up to one embedded and any number of standalone Orchestrators).

## 0.4.0 — 2026-11-29

- Thirteen more real lab screenshots: figures 3.13, 3.14, 3.15, 3.16, 3.17, 3.29, 4.3, 4.7, 4.8, 4.9, 4.10, 4.11 and 4.12. Figures 4.9, 4.10 and 4.12 combine the run's result and its log.
- Recipe 3.5: the failing example is now `(testvm`. Rhino accepts an unclosed `[` without an error. The resume steps now name the real banner and the **Input Request** dialog, and the Parameters tab also shows variables. The debugger steps match 9.1.1: where the element breakpoint button is, the Debugging and Suspended states, Step into stopping on line 1, **Item Variables**, and adding watch expressions. Clicking a script breakpoint removes it.
- Recipe 3.5: the run replay steps use the **Show replay** switch and the run's start time.
- Recipe 3.6: the validation example uses `(vc`.
- Recipe 4.2: how to pick a VM in the run dialog, and the **Last Run Details** panel.
- Recipes 4.3 and 4.4: Download Logs lines marked ERROR are pip and npm warnings; judge a build by its last lines and **Up To Date**. Array inputs are entered one row at a time.
- Lab: run replay switched back off after the 3.17 capture. `List VMs by name` is now 1.0.2, with resume from failed enabled.

## 0.3.0 — 2026-11-20

- Seven more real lab screenshots: figures 3.3, 3.6, 3.9, 3.11, 3.24, 4.16 and 4.17.
- Recipe 3.2: run example uses `^testvm`, which matches the lab's test VMs.
- Recipe 3.4: notes the source suffix Orchestrator appends to a caught error, and how to strip it.
- Recipe 3.7: a waiting run shows as **Waiting Signal** on 9.1.1.
- Recipe 4.6: the Severity filter's real choices; `Server.*` entries appear in the run's own log; debug lines are not recorded at the default level.
- Lab: Chapter 3 and 4 sample workflows built in `VCF Orchestrator Guide/Chapter 3` and `Chapter 4`.

## 0.2.0 — 2026-11-20

- First real lab screenshot: figure 4.1 (probeLanguage run on Orchestrator 9.1.1).
- Recipe 4.1: recorded the probe's actual results on 9.1.1 (only spread and `class` fail) and corrected the Run step (no dialog for an action without inputs).
- Chapter 4: corrected runtime names to what 9.1.1 shows: Python 3.14, Node.js 24, PowerShell 7.6, PowerCLI 9.1.1 (PowerShell 7.6).
- Sample content now created in the lab under module `com.vcfguide.chapter4`: probeLanguage, getVmFacts, formatVmFacts, describeVm, writeLog (all 1.0.0).

## 0.1.0 — 2026-10-10 to 2026-10-28

- Site framework, Chapter 1, and drafts of Chapters 2–8.
