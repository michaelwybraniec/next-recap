# Zencoder Setup for Cursor

## ✅ Installation Summary (What We Did)

**Status**: Successfully installed via command line

### Steps Taken:
1. **Found VSIX file** in `docs/zencoder-plugin/ZencoderAI.zencoder-3.21.9006@win32-x64.vsix`
2. **Installed via Cursor CLI**:
   ```bash
   cursor --install-extension "$(pwd)/docs/zencoder-plugin/ZencoderAI.zencoder-3.21.9006@win32-x64.vsix"
   ```
3. **Result**: Extension successfully installed ✅

### Next Steps:
- Restart Cursor to see the Zencoder icon in the Activity Bar
- Click the Zencoder icon and sign in with your account
- Start using Coding Agent, Unit Testing Agent, Chat Assistant, and Code Completion

---

## ⚠️ Known Issue: zen-cli Not Found

**Problem**: The extension may show an error: "We couldn't find zen-cli at the default location"

**Cause**: The VSIX file we installed is a Windows build (`@win32-x64`), which only includes `zencoder-cli.exe` (Windows executable). The extension expects `zencoder-cli` (macOS binary) on macOS.

**Solutions**:

### Option 1: Let Extension Auto-Download (Recommended)
The extension should automatically download the correct macOS CLI on first use. Try:
1. Restart Cursor
2. Open the Zencoder panel
3. Sign in with your account
4. The extension should download the macOS CLI automatically

### Option 2: Manual Configuration
If auto-download doesn't work, you can configure a custom path in Cursor settings:

1. Open Cursor Settings (`Cmd+,`)
2. Search for `zencoder.claudeCodeExecutablePath` or `zencoder.codexCliExecutablePath`
3. Set the path if you have the CLI downloaded elsewhere

### Option 3: Contact Zencoder Support
If the CLI doesn't download automatically:
- **Email**: support@zencoder.ai
- Ask for:
  - macOS version of the extension VSIX
  - Manual CLI download instructions
  - Alternative installation method for macOS

**Note**: Many features may still work without the CLI - the extension has web-based features that don't require the CLI.

---

## Installation Methods

### Method 1: Command Line Installation (What We Used) ✅

**Prerequisites**: Cursor CLI must be available (`cursor` command)

```bash
cursor --install-extension "path/to/ZencoderAI.zencoder-3.21.9006@win32-x64.vsix"
```

**VSIX File Location**: `docs/zencoder-plugin/ZencoderAI.zencoder-3.21.9006@win32-x64.vsix`

**Note**: Even though the filename says `@win32-x64`, many VS Code extensions work cross-platform. This worked on macOS.

### Method 2: Install via Cursor UI (Alternative)

If you prefer using the UI instead of command line:

1. Open Cursor
2. Press `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows/Linux)
3. Type: `Extensions: Install from VSIX...`
4. Navigate to: `docs/zencoder-plugin/ZencoderAI.zencoder-3.21.9006@win32-x64.vsix`
5. Select the file and click "Install"
6. Wait for installation to complete
7. Restart Cursor if prompted

---

## Method 3: Alternative - Download macOS Version (If Needed)

If the Windows version doesn't work, you can try downloading a macOS-specific version:

1. Visit: https://www.vsixhub.com/vsix/140467/
2. Look for a macOS version or download the latest
3. Follow Method 1 installation steps

---

## Method 4: Enable VS Code Marketplace in Cursor

If the extension still doesn't appear, try enabling VS Code marketplace access:

1. Open Cursor Settings (`Cmd+,` or `Ctrl+,`)
2. Search for "marketplace" or "extension"
3. Look for settings like:
   - `extensions.autoCheckUpdates`
   - `extensions.autoUpdate`
   - Any marketplace-related settings
4. Ensure Cursor can access the VS Code Marketplace

---

## Method 5: Use Zencoder Chrome Extension

As an alternative, you can use Zencoder's Chrome extension:

1. Install from: https://chromewebstore.google.com/detail/zencoder/obkkfjgjhdkjnkleopbljciifoefhnbp
2. This provides AI coding assistance across 20+ development tools
3. Works alongside Cursor in your browser

---

## Method 6: Contact Zencoder Support

Since the marketplace page is 404, contact Zencoder directly:

- **Email**: support@zencoder.ai
- **Website**: https://zencoder.ai
- **Documentation**: https://docs.zencoder.ai
- **Slack Community**: https://join.slack.com/t/zencoder-community/shared_invite/zt-2k6o9dts3-JKuYxzJs0J~CFvVa6hIAqA
- **Discord**: https://discord.gg/YjNYBHg8Vb

Ask about:
- Current extension availability
- Cursor compatibility
- MCP server setup instructions
- Alternative integration methods
- Direct VSIX download link

---

## Troubleshooting

### Extension Not Found
- Check if Cursor has marketplace restrictions
- Try the VSIX manual installation method
- Verify you're using the latest version of Cursor

### Installation Fails
- Microsoft licensing restrictions may prevent some extensions from working in Cursor
- Try the Chrome extension as an alternative
- Contact Zencoder support for workarounds

### MCP Configuration
If Zencoder provides MCP server details, you can add it to your Cursor MCP configuration at:
`~/Library/Application Support/Cursor/User/settings.json`

Example MCP server configuration:
```json
{
  "mcp.servers": {
    "zencoder": {
      "command": "path/to/zencoder/mcp/server",
      "args": ["--api-key", "YOUR_API_KEY"]
    }
  }
}
```

---

## Notes

- Cursor uses Open VSX registry by default, not VS Code Marketplace
- Some extensions may have licensing restrictions
- Zencoder supports MCP (Model Context Protocol) which can be configured separately
- Check Zencoder's documentation for MCP setup: https://docs.zencoder.ai

