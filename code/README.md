# Code for the VCF Orchestrator Guide

Every workflow, action and element used in the book, exported from the lab Orchestrator (VCF Operations Orchestrator 9.1.1, embedded in VCF Automation) and added here one chapter at a time.

Each folder has:

- a `.package` file to import in the Orchestrator Client under **Assets** > **Packages** > **Import**;
- `src/`, the same content as readable files: workflow schemas as XML, action scripts as JavaScript, and configuration and resource elements;
- a `README.md` listing what the package holds.

Configuration elements are exported without their values, and SecureStrings are never exported: set them after you import.

| Folder | Package | Book page |
|---|---|---|
| [hello-world](hello-world/) | `com.vcfguide.hello` | [Hello World](https://imtrinity94.github.io/vcf-orchestrator-guide/hello-world/) |

`scripts/extract-package.py` rebuilds a folder's `src/` and `README.md` from its package.
