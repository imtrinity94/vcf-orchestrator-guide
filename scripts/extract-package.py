#!/usr/bin/env python3
"""Unpacks an Orchestrator .package into readable source for the book's /code folder.

Usage: python3 scripts/extract-package.py <file.package> <code/folder> "<title>"

Writes, next to a copy of the package:
  src/workflows/<folder path>/<Workflow name>.xml   workflow schema, UTF-8
  src/actions/<module>/<action>.js                 action script with a header
  src/configurations/<folder path>/<name>.xml      configuration element (values as exported)
  src/resources/<folder path>/<name>               resource element content
  README.md                                        what the package holds
"""
import os
import re
import shutil
import sys
import zipfile
import xml.etree.ElementTree as ET


def text(raw):
    """Element files are UTF-16 (with a BOM) or UTF-8."""
    if raw[:2] in (b"\xfe\xff", b"\xff\xfe"):
        return raw.decode("utf-16")
    return raw.decode("utf-8")


def safe(name):
    return re.sub(r'[<>:"/\\|?*]', "_", name).strip() or "unnamed"


def categories(raw):
    if raw is None:
        return []
    root = ET.fromstring(text(raw))
    return [c.findtext("name") or c.get("name") for c in root.findall("category")]


def local(tag):
    return tag.split("}", 1)[-1]


def main():
    package, outdir, title = sys.argv[1], sys.argv[2], sys.argv[3]
    os.makedirs(outdir, exist_ok=True)
    shutil.copy(package, os.path.join(outdir, os.path.basename(package)))
    src = os.path.join(outdir, "src")
    if os.path.isdir(src):
        shutil.rmtree(src)

    z = zipfile.ZipFile(package)
    names = set(z.namelist())
    ids = sorted({n.split("/")[1] for n in names if n.startswith("elements/") and n.count("/") >= 2})
    rows = {"Workflow": [], "ScriptModule": [], "ConfigurationElement": [], "ResourceElement": []}

    for eid in ids:
        info = ET.fromstring(z.read("elements/%s/info" % eid).decode("utf-8"))
        kind = {e.get("key"): e.text for e in info.findall("entry")}.get("type")
        data = z.read("elements/%s/data" % eid)
        cats = categories(z.read("elements/%s/categories" % eid) if "elements/%s/categories" % eid in names else None)
        path = "/".join(cats)

        if kind == "Workflow":
            xml = text(data)
            root = ET.fromstring(xml)
            name = root.findtext("{http://vmware.com/vco/workflow}display-name") or eid
            desc = (root.findtext("{http://vmware.com/vco/workflow}description") or "").strip()
            target = os.path.join(src, "workflows", *[safe(c) for c in cats], safe(name) + ".xml")
            os.makedirs(os.path.dirname(target), exist_ok=True)
            open(target, "w", encoding="utf-8").write(re.sub(r"encoding='UTF-8'", "encoding='UTF-8'", xml))
            rows["Workflow"].append((path, name, root.get("version"), desc, os.path.relpath(target, outdir)))
        elif kind == "ScriptModule":
            root = ET.fromstring(text(data))
            name = root.get("name")
            module = path
            params = ["%s (%s)" % (p.get("n"), p.get("t")) for p in root.findall("param")]
            script = root.findtext("script") or ""
            desc = (root.findtext("description") or "").strip()
            header = "// %s/%s %s\n// %s\n// Inputs: %s\n// Returns: %s\n\n" % (
                module, name, root.get("version"), desc, ", ".join(params) or "none", root.get("result-type"))
            target = os.path.join(src, "actions", module, safe(name) + ".js")
            os.makedirs(os.path.dirname(target), exist_ok=True)
            open(target, "w", encoding="utf-8").write(header + script.rstrip() + "\n")
            rows["ScriptModule"].append((module, name, root.get("version"), desc, os.path.relpath(target, outdir)))
        elif kind == "ConfigurationElement":
            xml = text(data)
            root = ET.fromstring(xml)
            name = root.findtext("display-name") or root.get("name") or eid
            target = os.path.join(src, "configurations", *[safe(c) for c in cats], safe(name) + ".xml")
            os.makedirs(os.path.dirname(target), exist_ok=True)
            open(target, "w", encoding="utf-8").write(xml)
            rows["ConfigurationElement"].append((path, name, root.get("version"), (root.findtext("description") or "").strip(), os.path.relpath(target, outdir)))
        elif kind == "ResourceElement":
            name = eid
            for n in names:
                if n.startswith("elements/%s/" % eid) and n.endswith("info"):
                    pass
            target = os.path.join(src, "resources", *[safe(c) for c in cats], eid)
            os.makedirs(os.path.dirname(target), exist_ok=True)
            open(target, "wb").write(data)
            rows["ResourceElement"].append((path, name, "", "", os.path.relpath(target, outdir)))

    pkgname = os.path.basename(package)
    lines = ["# %s" % title, "",
             "Package: [`%s`](%s). Import it in the Orchestrator Client under **Assets** > **Packages** > **Import**." % (pkgname, pkgname),
             "The `src` folder holds the same content as readable files, unpacked from the package.", ""]
    if rows["Workflow"]:
        lines += ["## Workflows", "", "| Folder | Workflow | Version | Description |", "|---|---|---|---|"]
        for p, n, v, d, f in sorted(rows["Workflow"]):
            lines.append("| %s | [%s](%s) | %s | %s |" % (p, n, f.replace(" ", "%20"), v, d))
        lines.append("")
    if rows["ScriptModule"]:
        lines += ["## Actions", "", "| Module | Action | Version | Description |", "|---|---|---|---|"]
        for m, n, v, d, f in sorted(rows["ScriptModule"]):
            lines.append("| %s | [%s](%s) | %s | %s |" % (m, n, f, v, d))
        lines.append("")
    if rows["ConfigurationElement"]:
        lines += ["## Configuration elements", "", "Exported without values: set them after import.", "",
                  "| Folder | Element | Version | Description |", "|---|---|---|---|"]
        for p, n, v, d, f in sorted(rows["ConfigurationElement"]):
            lines.append("| %s | [%s](%s) | %s | %s |" % (p, n, f.replace(" ", "%20"), v, d))
        lines.append("")
    if rows["ResourceElement"]:
        lines += ["## Resource elements", "", "| Folder | File |", "|---|---|"]
        for p, n, v, d, f in sorted(rows["ResourceElement"]):
            lines.append("| %s | [%s](%s) |" % (p, n, f.replace(" ", "%20")))
        lines.append("")
    open(os.path.join(outdir, "README.md"), "w", encoding="utf-8").write("\n".join(lines))
    print("\n".join(lines))


if __name__ == "__main__":
    main()
