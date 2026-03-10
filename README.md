# aigc - AI Git Commit

AI-powered git commit message generator. Stage your changes, run `aigc`, and let AI write your commits.

## Install

```bash
npm install -g aigc
```

## Usage

```bash
# Stage your changes first
git add .

# Generate and commit (interactive)
aigc

# Chinese output
aigc -l zh

# Auto commit without confirmation
aigc -y
aigc -l zh -y
```

## Options

| Option | Description |
|--------|-------------|
| `-y, --yes` | Skip confirmation, auto commit |
| `-l, --lang <lang>` | Language: `en` (default) or `zh` |
| `-v, --version` | Show version |
| `-h, --help` | Show help |

## Configuration

Set environment variables:

```bash
# Required
export AI_GIT_KEY="your-api-key"

# Optional
export AI_GIT_URL="https://api.openai.com/v1"
export AI_GIT_MODEL="gpt-4o-mini"
export AI_GIT_LANG="en"  # default language
```

### Supported APIs

Any OpenAI-compatible API:

- **OpenAI**: `https://api.openai.com/v1`
- **DeepSeek**: `https://api.deepseek.com/v1`
- **Alibaba Qwen**: `https://coding.dashscope.aliyuncs.com/v1`
- **More...**

### Example (Qwen)

```bash
export AI_GIT_KEY="your-qwen-api-key"
export AI_GIT_URL="https://coding.dashscope.aliyuncs.com/v1"
export AI_GIT_MODEL="qwen3.5-plus"
export AI_GIT_LANG="zh"
```

## License

MIT
