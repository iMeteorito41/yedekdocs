# Quick Start Guide

Get [Plugin Name] up and running in minutes with this step-by-step guide!

## Prerequisites Checklist

Before you begin, make sure you have:

- ✅ [Server Type] [Version] or compatible server
- ✅ [Required Dependency 1] plugin installed and working
- ✅ [Required Dependency 2] plugin installed and working  
- ✅ Basic YAML editing knowledge
- ✅ Access to server console/logs

## Step 1: Installation

1. **Download** [Plugin Name] from [source]
2. **Place** the JAR file in your `/plugins` folder
3. **Restart** your server
4. **Verify** installation by checking console for "[Plugin Name] enabled" message

## Step 2: Basic Setup

1. **Navigate** to `/plugins/[PluginName]/` folder
2. **Open** `[main_config].yml` in your text editor
3. **Find** the example configuration section
4. **Note** the file structure and placeholder format

## Step 3: Create Your First [Main Feature]

### Using [Dependency System]

1. **Run** command: `/[dependency] create [YourFeatureName]`
2. **Note** the ID number shown in chat (e.g., "Created with ID: 1")
3. **Position** your [feature] where you want it
4. **Run** `/[dependency] select` to ensure it's selected

### Configure the [Main Feature]

1. **Open** `[main_config].yml`
2. **Add** this basic configuration:

```yml
[main_config_section]:
  1:  # Use the ID from step 2 above
    name: "<yellow><bold>[Your Feature Name]"
    [icon_property]: ":[icon_name]:"  # Optional
    
    # Simple default message
    [default_message]:
      - "<white>Hello there!"
      - "<green>Welcome to our server!"
      - ""  # Always include empty third line
    
    # Basic settings
    [execution_setting]: true
```

## Step 4: Test Your Setup

1. **Save** the configuration file
2. **Run** `/[plugincommand] reload` in-game
3. **Test** by [interaction method] your [main feature]
4. **Verify** you see the welcome message

## Step 5: Add Your First Condition

Let's make the [feature] respond differently to players with money:

```yml
[main_config_section]:
  1:
    name: "<yellow><bold>[Your Feature Name]"
    
    # Default message for players without money
    [default_message]:
      - "<gray>You seem to be short on coins."
      - "<white>Come back when you have some money!"
      - ""
    
    # Condition for players with money
    conditions:
      '1':
        type: money
        value: 100  # Players need at least 100 coins
        [tree_property]: "rich_greeting"
        sound: 'happy'
    
    # Tree for rich players
    [tree_section]:
      "rich_greeting":
        1:
          type: classic
          lines:
            - "<gold>Welcome, valued customer!"
            - "<yellow>You have enough coins to shop here."
            - "<green>What would you like to buy?"
    
    # Sound definitions
    sounds:
      "happy":
        name: entity.villager.celebrate
        volume: 1.0
        pitch: 1.2
    
    [execution_setting]: true
```

## Step 6: Test the Condition

1. **Save** and **reload** the configuration
2. **Test** with different money amounts:
   - No money: Should see the default message
   - 100+ coins: Should see the rich greeting and hear celebration sound

## Step 7: Next Steps

Now that you have the basics working, explore these features:

### Add Interactive Choices
```yml
[tree_section]:
  "shop_menu":
    1:
      type: option
      lines:
        - "<green>Buy something (50 coins)"
        - "<blue>Just browsing"
      options:
        1:
          command: "eco take %player% 50"
          delay: 10
        2:
          connect: -1  # Close the interface
```

### Add More Conditions
- **Health checks**: `type: health`
- **Item requirements**: `type: item`  
- **Permission levels**: `type: permission`
- **Time-based**: `type: placeholder` with time placeholders

### Customize Appearance
- **Colors**: Use `<color>` tags in messages
- **Sounds**: Add custom sound profiles
- **Icons**: Set up resource pack icons

## Common First-Time Issues

❌ **"[Feature] not responding"**  
✅ Check the ID matches between [dependency] and your config

❌ **"YAML errors on reload"**  
✅ Verify indentation (use spaces, not tabs)

❌ **"Conditions not working"**  
✅ Make sure condition numbers are in quotes: `'1':`, `'2':`

❌ **"Sounds not playing"**  
✅ Test sound names with `/playsound` command first

## Ready for More?

- 📖 **[Configuration.md](Configuration.md)** - Complete configuration reference
- 🎯 **[Examples.md](Examples.md)** - Ready-to-use configurations  
- 📁 **[Default-Configs/](Default-Configs/)** - Configurations by skill level
- 🔧 **[Troubleshooting.md](Troubleshooting.md)** - Solutions for common issues

**Happy configuring!** 🎉
