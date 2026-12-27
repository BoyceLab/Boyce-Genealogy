# The Boyce Family Archive

[Explore the website](https://boycelab.github.io/Boyce-Genealogy/) · [Family tree](https://boycelab.github.io/Boyce-Genealogy/#tree) · [Research library](https://boycelab.github.io/Boyce-Genealogy/#library) · [Contribute](https://github.com/BoyceLab/Boyce-Genealogy/issues/new?template=family-record.yml)

A public, independent genealogy project for the Boyce, Towne, Ryan, Reinhart and Karam families. The archive starts with households in New York, Pennsylvania and New Jersey. It preserves the distinction between a record, a family account and a possible match.

## Working with the records

- Open a name for the supporting sources and unresolved questions. Search the different surname spellings recorded in the source notes.
- Use the research library to filter, copy citations and bookmark items on this browser. Export the current list as a CSV research log. Multiple links can point to the same underlying record.
- Follow the Census links to the National Archives population schedules. The district and image numbers in each note are often more useful than the automated name transcription.
- Third-party collections have their own access and reuse conditions. Some require a library card, account, request or fee.

## Corrections and new evidence

Use the [issue form](https://github.com/BoyceLab/Boyce-Genealogy/issues/new?template=family-record.yml) for public historical material. **The issue becomes public when submitted.** Please omit living relatives' details, personal contact information, private research files, DNA results, identification numbers and copyrighted scans. Give a stable link or archival citation. For a removal request identify the affected page without restating the personal information.

A maintainer reviews each submission. An issue does not update the family tree by itself. Verify the record, document contradictions, make the smallest supported change, and reference the issue in the commit. Multiple copies of a memorial or obituary count as one source.

## Maintaining the website

GitHub Pages serves the root of the main branch. The website is static. Open index.html in a browser for local testing. No build step or credentials are required.

- sources.js holds the catalogue. Each source needs a unique ID, branch letters, type, title, stable URL, research note and access level.
- family.js holds profiles, branch summaries, timeline, place guides and research questions. Reference sources by ID. Keep uncertain leads out of established relationships.
- archive.js renders routes, search, branch diagrams, exports and links to GitHub Issues. archive.css contains the responsive and print styles.
- .github/ISSUE_TEMPLATE contains the public contribution form. Test its link without submitting a test issue.
- After an edit, check every profile link, both census references, phone and desktop navigation, search, bookmarking, CSV export and print preview. Keep all recent generations and private files out of Git history.

The landscape and botanical illustrations are AI-generated decorations. The Cormorant Garamond web fonts are provided under the SIL Open Font License in OFL.txt. Source records remain with their respective repositories.
