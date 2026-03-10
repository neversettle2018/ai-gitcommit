# aigc - AI Git Commit

[English](#english) | [中文](#中文)

---

<a name="english"></a>
## English

AI-powered git commit message generator. Stage your changes, run `aigc`, and let AI write your commits.

### Install

```bash
npm install -g aigc
```

### Usage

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

### Options

| Option | Description |
|--------|-------------|
| `-y, --yes` | Skip confirmation, auto commit |
| `-l, --lang <lang>` | Language: `en` (default) or `zh` |
| `-v, --version` | Show version |
| `-h, --help` | Show help |

### Configuration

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

---

<a name="中文"></a>
## 中文

AI 驱动的 Git 提交信息生成器。暂存你的改动，运行 `aigc`，让 AI 帮你写提交信息。

### 安装

```bash
npm install -g aigc
```

### 使用

```bash
# 先暂存改动
git add .

# 生成并提交（交互式）
aigc

# 中文输出
aigc -l zh

# 跳过确认，自动提交
aigc -y
aigc -l zh -y
```

### 选项

| 选项 | 说明 |
|------|------|
| `-y, --yes` | 跳过确认，自动提交 |
| `-l, --lang <lang>` | 语言：`en`（默认）或 `zh` |
| `-v, --version` | 显示版本号 |
| `-h, --help` | 显示帮助 |

### 配置

设置环境变量：

```bash
# 必需
export AI_GIT_KEY="your-api-key"

# 可选
export AI_GIT_URL="https://api.openai.com/v1"
export AI_GIT_MODEL="gpt-4o-mini"
export AI_GIT_LANG="zh"  # 默认语言
```

### 支持的 API

任何兼容 OpenAI 的 API：

- **OpenAI**: `https://api.openai.com/v1`
- **DeepSeek**: `https://api.deepseek.com/v1`
- **阿里云通义千问**: `https://coding.dashscope.aliyuncs.com/v1`
- **更多...**

### 示例（通义千问）

```bash
export AI_GIT_KEY="your-qwen-api-key"
export AI_GIT_URL="https://coding.dashscope.aliyuncs.com/v1"
export AI_GIT_MODEL="qwen3.5-plus"
export AI_GIT_LANG="zh"
```

---

## License

MIT
