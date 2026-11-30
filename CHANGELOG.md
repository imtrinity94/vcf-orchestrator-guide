# Changelog

Newest first.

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
