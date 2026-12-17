---
title: mz lib
description: Discover, inspect, verify, and register public Mozhi packages from GitHub.
section: Development
icon: package
order: 12
---

[mz lib](https://mzlib.vercel.app/) is the public package directory for the **Mozhi** programming language. It lets developers discover libraries, inspect verified package metadata, and register a package by submitting its public GitHub repository.

## Package information

A library detail record can include:

- Package name, semantic version, and description.
- GitHub repository name and URL, repository ID, and verified branch.
- Package entry point for source libraries, or MZX module and ABI for binary libraries.
- Declared dependencies and MZX release artifact names, when applicable.
- Manifest filename, repository file paths, verification status, and verification timestamp.
- Version history when a package is re-verified and updated.

The detail API returns metadata and repository file paths, not the contents of source files.

## Verification rules

The directory verifies the actual GitHub repository and manifest. It does not trust package metadata typed into a form or infer missing fields.

- Only public, non-archived GitHub repositories can be listed.
- A root-level Mozhi.toml is preferred; package.toml is also accepted. The filename match is case-insensitive.
- Package names must be valid lowercase Mozhi package names, versions must be semantic versions, and descriptions must be present.
- Source packages must declare an entry point that exists in the repository, ends in .mz, and is inside the source package layout. At least one .mz source file under src/ is required.
- Binary-only MZX libraries must declare library type, release metadata, MZX module name, positive ABI, export names and integer arities, implementation/build source files, and the declared .mzx assets on the matching versioned GitHub Release.
- Dependency declarations must be a TOML table with non-empty string requirements.

A successful verification means the repository passed these checks at the time shown by verifiedAt. It is not a security audit or a guarantee that package code is safe; review the source before installing it.

## Source package manifest example

Mozhi package manifests use **TOML, not YAML**. A minimal source-library manifest looks like this:

~~~toml
[package]
name = "random"
version = "1.0.0"
description = "Random utilities for Mozhi"
entry = "src/main.mz"
type = "library"

[dependencies]
~~~

The repository must contain the declared src/main.mz file and at least one .mz source file under src/. The package name and version in the manifest are the values shown in mz lib.

## Binary-only MZX manifest example

A binary-only MZX library uses explicit release and module metadata. This example follows the verifier format:

~~~toml
[package]
name = "linker"
version = "0.4.0"
description = "Native tensor library"
type = "library"

[release]
enabled = true
format = "mzx"
artifact = "linker.mzx"
install = "binary-only"
exclude_source = true

[release.platforms]
linux-x86_64 = "linker-linux-x86_64.mzx"

[mzx]
module = "linker"
abi = "1"

[mzx.exports]
version = 0
matmul = 2

[build]
sources = ["native/mzx/module.c"]
~~~

The matching GitHub Release must be tagged v0.4.0 and include every artifact named by release.artifact and release.platforms. The ABI value may be written as a quoted integer, as shown. Do not invent a .mz entry for a binary-only package: its import name is mzx.module.

## Browse libraries

The public API base URL is https://mzlib.vercel.app.

### List verified libraries

~~~sh
curl -fsS https://mzlib.vercel.app/api/libraries
~~~

The response contains a libraries array. Each record includes a package object and its repository identity.

### Search by package name

~~~sh
curl -fsS 'https://mzlib.vercel.app/api/libraries/search?q=link'
~~~

Search is a case-insensitive partial match on package name.

### Get one library

~~~sh
curl -fsS https://mzlib.vercel.app/api/libraries/linker
~~~

Use the package name in the path. The response includes verified package metadata, manifest information, and repository file paths; it does not expose source contents.

## Verify and add a GitHub repository

The verify endpoint checks a repository without saving it. The only required JSON field is repository, in owner/repo form.

### Verify first

~~~sh
curl -fsS -X POST https://mzlib.vercel.app/api/repositories/verify \
  -H "Content-Type: application/json" \
  -d '{"repository":"mozhi-cb/Random"}'
~~~

A successful response exposes the verified record as library (including library.package.name, library.package.version, library.package.description, and either library.package.entry or MZX module/ABI information). Inspect it before adding.

### Add the verified library

~~~sh
curl -fsS -X POST https://mzlib.vercel.app/api/repositories/add \
  -H "Content-Type: application/json" \
  -d '{"repository":"mozhi-cb/Random"}'
~~~

Add performs verification again on the server. It does not accept or trust client-supplied package metadata. On success, the response contains the saved record as library.

### JavaScript example

~~~js
async function verifyMozhiLibrary(repository) {
  const response = await fetch("https://mzlib.vercel.app/api/repositories/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ repository })
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Repository verification failed.");
  }
  return data.library;
}

const library = await verifyMozhiLibrary("mozhi-cb/Random");
console.log(library.package.name, library.package.version);
~~~

### Sync the directory

The sync endpoint can re-check one repository or the current directory. Send a repository to sync one entry, or an empty JSON object to process the current directory (up to 25 records per request):

~~~sh
# Re-check one repository
curl -fsS -X POST https://mzlib.vercel.app/api/repositories/sync \
  -H "Content-Type: application/json" \
  -d '{"repository":"mozhi-cb/Random"}'

# Re-check the current directory
curl -fsS -X POST https://mzlib.vercel.app/api/repositories/sync \
  -H "Content-Type: application/json" \
  -d '{}'
~~~

## What happens when a library is added

1. The server fetches the public GitHub repository, its selected branch tree, and the package manifest.
2. The manifest and required source or MZX release assets are validated again.
3. Verified metadata and a manifest backup are written to the configured private GitHub backup repository under .mozhi-library/records/.
4. The directory index, libraries.json in AnonDrop storage, is updated.

Package source files are not copied into the directory storage. The private GitHub backup is for metadata/manifest records; only verified public repository metadata appears in the public directory. Re-verification updates the existing repository/package identity and maintains version history.

## Errors and service availability

Requests return JSON. Invalid repository names, missing manifests, invalid versions, missing entry files or MZX release assets, private repositories, and upstream GitHub/storage failures can cause a request to fail. Check the HTTP status and the returned error message. Temporary service failures should be retried later; do not treat a failed request as a successful registration.

## Install a package

After reviewing the source and compatibility, install from the package Git repository using the Mozhi CLI:

~~~sh
mz i github:mozhi-cb/mz-http
~~~

The directory is for discovery and verification; dependency installation is performed by the mz toolchain. See [Package manager](/docs/package-manager/) for install scopes, package sources, imports, and publishing.

## Ecosystem links

- [mz lib directory](https://mzlib.vercel.app/)
- [mz lib About](https://mzlib.vercel.app/about)
- [Library API and verification implementation](https://github.com/crossberry-in/Library)
- [Mozhi documentation](https://mozhi-doc.mozhicb.workers.dev/)
