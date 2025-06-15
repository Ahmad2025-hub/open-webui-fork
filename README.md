# Open WebUI Fork👋

![Open WebUI Demo](./demo.gif)
> Note: Will be replaced with fork's demo when available

## Key Features of Open WebUI ⭐

- 🚀 **Effortless Development Setup**: Dockerized environment with separate frontend, backend, and proxy containers for seamless development with hot-reload and auto-restart capabilities.

- 🤝 **Flexible AI Backend Integration**: Easily integrate custom AI models, OpenAI-compatible APIs, or local Ollama models. Designed for rapid prototyping and testing of different AI backends.

- 🌐 **Development-Optimized Proxy**: Nginx reverse proxy eliminates CORS issues and provides single-port access to all services, making frontend-backend communication seamless.

- 📱 **Responsive Design**: Modern, mobile-friendly interface that works seamlessly across all devices and screen sizes.

- ✒️🔢 **Full Markdown and LaTeX Support**: Rich text formatting capabilities for enhanced AI interactions with mathematical expressions and code syntax highlighting.

- 🐍 **Python Function Integration**: Built-in support for custom Python functions, enabling seamless integration of your own AI logic and processing capabilities.

- 🔧 **Developer-Friendly Features**: Hot module replacement (HMR), auto-reload backend, comprehensive logging, and easy debugging setup for rapid development cycles.

- 🛠️ **Production-Ready Architecture**: While optimized for development, the setup scales to production with configurable authentication, security, and deployment options.

Want to learn more about Open WebUI's features? Check out our [Open WebUI documentation](https://docs.openwebui.com/features) for a comprehensive overview!

## How to Install 🚀

### Prerequisites 📋

**System Requirements:**
- **RAM**: Minimum 8GB, recommended 16GB+ (for AI models)
- **Storage**: At least 15-20GB free space
- **CPU**: Multi-core processor recommended

**Required Software:**
- **Docker Desktop**: Version 20.10+ - [Download here](https://docs.docker.com/get-docker/)
- **Docker Compose**: Version 2.0+ (included with Docker Desktop)
- **Git**: For cloning the repository
- **Make**: Optional for Linux/macOS users (Windows users can skip this)
  - Usually pre-installed on Linux/Mac
  - Windows: [GNU Make for Windows](https://gnuwin32.sourceforge.net/packages/make.htm) or [Chocolatey install](https://chocolatey.org/packages/make)
  - Alternative: [Installation Guide](https://www.gnu.org/software/make/)

**Verify Installation Versions:**
```bash
docker --version
docker compose version
git --version
make --version  # Optional
```

### First-Time Setup 🎯

**Complete setup for new users:**

1. **Clone Repository through HTTPS or SSH**
   ```bash
   # HTTPS
   git clone https://gitlab.dit.htwk-leipzig.de/projekt2025-h-hauk-betreuungsintelligenz/open-webui-fork.git
   cd open-webui-fork
   
   # OR SSH
   git clone git@gitlab.dit.htwk-leipzig.de:projekt2025-h-hauk-betreuungsintelligenz/open-webui-fork.git
   cd open-webui-fork
   ```

2. **Build and Start All Services**

   #### Option A: With `make` (Linux/macOS only)
   ```bash
   make startAndBuildDev
   ```

   #### Option B: With Docker Compose (recommended for Windows or if `make` is unavailable)
   ```bash
   docker compose up --build frontend-dev backend-dev nginx-proxy ollama
   ```

3. **Access Application**
   - **Main Interface**: http://localhost:3000
   - **Backend Direct**: http://localhost:8080
   - **API Documentation**: http://localhost:8080/docs

4. **Download and Configure AI Model** ([see all options](#add-ai-model))
   - Once the application is running, download one of the available Ollama models (see [Add AI Model](#add-ai-model))
   - **Important**: After downloading a model, restart the containers to ensure it appears in the UI:
     ```bash
     docker compose restart backend-dev ollama
     ```
   - The model should now be available in the web interface

*For troubleshooting, see [Troubleshooting section](#troubleshooting) below*

### When to Use Each Command

**Available Commands:**

- **With `make` (Linux/macOS only):**
  - `make startAndBuildDev` - **Use when:**
    - First-time setup
    - After changing Dockerfiles
    - After updating dependencies (`package.json`, `requirements.txt`)
    - When containers are broken or corrupted
  
  - `make devUp` - **Use when:**
    - Daily development (containers already exist)
    - Restarting after `docker compose down`
    - Quick restart without rebuilding

- **With Docker Compose (Windows/Universal):**
  - `docker compose up --build [services]` - Same as `make startAndBuildDev`
  - `docker compose up [services] -d` - Same as `make devUp`

### Daily Development Workflow

**Start Services:**

#### Option A: With `make` (Linux/macOS only)
```bash
make devUp
```

#### Option B: With Docker Compose (Windows/Universal)
```bash
docker compose up frontend-dev backend-dev nginx-proxy ollama -d
```

**Stop Services:**
```bash
docker compose down
```

**Restart After Code Changes:**
- Frontend/Backend code changes: **No restart needed** (auto-reload)
- Docker configuration changes: Use rebuild command (`make startAndBuildDev` or `docker compose up --build frontend-dev backend-dev nginx-proxy ollama`)

**View Logs:**
```bash
docker compose logs -f

# Watch specific service
docker compose logs -f backend-dev
```

### Add AI Model

**Choose one model to get started:**

```bash
# Option 1: Small (3GB)
docker exec ollama ollama pull llama3.2:3b

# Option 2: Balanced (7GB)
docker exec ollama ollama pull mistral:7b

# Option 3: High Quality (12GB)
docker exec ollama ollama pull llama3.2:11b
```

**Check available models:**
```bash
docker exec ollama ollama list
```

### Troubleshooting

**Complete Reset/Clean Build:**
```bash
docker compose down --remove-orphans
docker system prune -f
make startAndBuildDev # docker compose up --build frontend-dev backend-dev nginx-proxy ollama for Windows/Universal
```

*This will completely rebuild everything. For normal usage, see [When to Use Each Command](#when-to-use-each-command)*

**Check Service Status:**
```bash
docker compose ps

docker stats
```

## License 📜

This project is licensed under the [Open WebUI License](LICENSE), a revised BSD-3-Clause license. You receive all the same rights as the classic BSD-3 license: you can use, modify, and distribute the software, including in proprietary and commercial products, with minimal restrictions. The only additional requirement is to preserve the "Open WebUI" branding, as detailed in the LICENSE file. For full terms, see the [LICENSE](LICENSE) document. 📄