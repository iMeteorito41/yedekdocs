# iumNPCLook

A powerful NPC interaction system that adds conditional dialogue trees, visual chat interface, sounds, and commands—powered by Citizens and PlaceholderAPI.

> **What is it?**  
iumNPCLook transforms basic Citizens NPCs into interactive characters with branching conversations, conditional responses, immersive sounds, and smart command execution.

---

## Installation

**Requirements**
- **Server**: Paper 1.21.x (or forks)  
- **Dependencies**: Citizens, PlaceholderAPI
- **Optional**: Economy plugin (for money conditions), Resource pack (for custom icons)

**Setup Steps**
1. **Drop the JAR** into `/plugins` and restart your server
2. **Generate configs** - Plugin will create `/plugins/iumNPCLook/` folder with default configs
3. **Setup resource pack** Get resourcepack froum our Discord server (Plugin has just ItemsAdder default configuration for now)
4. **Create your first config** in the `npcs.yml` file
5. **Create Citizens NPCs** and note their IDs for configuration

> **Hot Reload**: Most config changes apply instantly on next interaction.

---

## Commands & Permissions

| Command | Permission | Description |
|---------|------------|-------------|
| `/iumnpclook about` | `iumnpclook.admin` | Display plugin info and environment details |
| `/iumnpclook reload` | `iumnpclook.admin` | Reload plugin settings and locale files |

> **Design Philosophy**: Minimal commands, maximum configuration flexibility.

---