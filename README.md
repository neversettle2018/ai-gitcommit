# ai-gitcommit

AI-powered git commit message generator.

## Install

```bash
npm install -g ai-gitcommit
```

## Usage

```bash
# Stage your changes first
git add .

# Generate and commit
ai-gitcommit
```

## Options

| Option | Description |
|--------|-------------|
| `-y, --yes` | Skip confirmation, auto commit |
| `-m, --model` | Specify AI model |
| `-v, --version` | Show version |

## Configuration

Set environment variables:

```bash
export AI_GIT_KEY="your-api-key"
export AI_GIT_URL="https://api.openai.com/v1"  # optional
export AI_GIT_MODEL="gpt-4o-mini"              # optional
```

Or use `.env` file:

```bash
AI_GIT_KEY=your-api-key
AI_GIT_URL=https://api.openai.com/v1
AI_GIT_MODEL=gpt-4o-mini
```

## License

MIT
