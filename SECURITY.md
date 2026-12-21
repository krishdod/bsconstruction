# Security and publication review

## Reporting

Avoid posting credentials, personal data or detailed exploitable vulnerabilities in public issues. Contact the maintainer privately through their [developer portfolio](https://krish-portfolio-one.vercel.app/). Include the affected component, reproduction steps and potential impact, without real secrets or visitor data.

## Configuration

- Use ignored local environment files and hosting-provider secret storage.
- Never place email API keys in client-side variables, source code or logs.
- The inquiry API validates input and has a bounded per-isolate rate guard, not a distributed abuse-prevention service.
- A local preview does not verify production inbox delivery. Use mock providers for automated tests.

## Before changing repository visibility

- Review the entire Git history, branches, tags, and committed files for credentials and private information. Rotate any exposed credentials before publication.
- Confirm the configured contact email is intended for public display and inspect media/PDF metadata.
- Confirm permission to publish the brand assets, hero video, original photos and brochure; the image-credit document covers only specified photos.
- Choose a repository-wide license only after confirming ownership and third-party asset terms.
- Confirm the existing CI checks and current dependency status. Historical audit reports are not current security guarantees.
- Review repository visibility and deployment settings before making a public release.
