# Hello World

Package: [`com.vcfguide.hello_v1.0.0_20261202.package`](com.vcfguide.hello_v1.0.0_20261202.package). Import it in the Orchestrator Client under **Assets** > **Packages** > **Import**.
The `src` folder holds the same content as readable files, unpacked from the package.

## Workflows

| Folder | Workflow | Version | Description |
|---|---|---|---|
| VCF Orchestrator Guide/Hello World | [Hello World](src/workflows/VCF%20Orchestrator%20Guide/Hello%20World/Hello%20World.xml) | 1.0.0 | The first workflow: one scriptable task that writes Hello World, this is vRO! to the log. Sample for the Hello World page of the VCF Orchestrator Guide. |
| VCF Orchestrator Guide/Hello World | [Hello World with an action](src/workflows/VCF%20Orchestrator%20Guide/Hello%20World/Hello%20World%20with%20an%20action.xml) | 1.0.1 | The second workflow: asks for a name, calls the action com.vcfguide.hello/sayHello, and returns its greeting. Sample for the Hello World page of the VCF Orchestrator Guide. |

## Actions

| Module | Action | Version | Description |
|---|---|---|---|
| com.vcfguide.hello | [sayHello](src/actions/com.vcfguide.hello/sayHello.js) | 1.0.1 | Returns Hello personName, this is vRO! and writes it to the log. With no name, greets the World. Sample for the Hello World page of the VCF Orchestrator Guide. |
