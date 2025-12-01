# Security Policy

## Supported Versions

| Version | Supported |
| --- | --- |
| `main` branch | ✅ Active |
| Releases/tags | ✅ Until superseded |

## Reporting a Vulnerability

1. **Do not open a public issue.**
2. Email `security@campuscollab.dev` (replace with your real alias) with:
   - Vulnerability description and impact
   - Steps or proof-of-concept to reproduce
   - Suggested remediation if available
3. Expect an acknowledgment within **72 hours** and a status update within **7 days**.

## Handling Sensitive Data

- Never commit real secrets. Use the provided `.env.example` files as references.
- JWT secrets, database URIs, SMTP, and storage credentials must live in environment variables only.
- Uploaded files should be stored in hardened buckets (S3/Cloudinary) for production.

## Dependency Management

- Run `npm audit` regularly in both `client` and `server` workspaces.
- Apply security patches promptly; prefer minor/patch bumps and ensure tests pass.
- Keep GitHub’s Dependabot alerts enabled for this repository.

## Responsible Disclosure

We are committed to fixing validated issues promptly. After a fix is released, reporters will be credited (if desired). Please allow us adequate time to patch before any public disclosure.


