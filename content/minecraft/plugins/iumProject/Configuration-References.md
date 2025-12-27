## Configuration Reference

### Color Codes
- **Basic Colors**: `<white>`, `<yellow>`, `<green>`, `<blue>`, `<red>`, `<purple>`, `<gold>`, `<gray>`
- **Extended Colors**: `<dark_red>`, `<dark_blue>`, `<dark_green>`, `<dark_purple>`, `<dark_gray>`, `<black>`
- **Formatting**: `<bold>`, `<italic>`, `<underlined>`, `<strikethrough>`
- **Reset Formatting**: `<bold:false>`, `<italic:false>`
- **Special Effects**: `<rainbow>`, `<gradient>`, `<color:#hex>`

### Common PlaceholderAPI Placeholders
- `player_name` - Player's username
- `player_level` - Experience level  
- `player_world` - Current world name
- `player_gamemode` - Current gamemode
- `player_health` - Current health points
- `player_max_health` - Maximum health points
- `player_food_level` - Current hunger level
- `server_time_H` - Server hour (0-23)
- `server_time_m` - Server minute (0-59)
- `vault_eco_balance` - Player's money (requires Vault)

### Material Names Reference
Use official Minecraft material names in your configurations. 

**Tips for finding material names:**
- Enable F3+H in-game to see item IDs in tooltips
- Check the [Minecraft Wiki Data Values](https://minecraft.wiki/w/Java_Edition_data_values)
- Use all UPPERCASE with underscores: `DIAMOND_SWORD`, `WOODEN_PICKAXE`

**Common Materials:**
- **Tools**: `DIAMOND_SWORD`, `IRON_PICKAXE`, `GOLDEN_AXE`, `STONE_HOE`
- **Armor**: `DIAMOND_HELMET`, `IRON_CHESTPLATE`, `LEATHER_LEGGINGS`, `CHAINMAIL_BOOTS`
- **Blocks**: `STONE`, `COBBLESTONE`, `OAK_LOG`, `IRON_BLOCK`
- **Food**: `BREAD`, `COOKED_BEEF`, `GOLDEN_APPLE`, `MUSHROOM_STEW`

### Sound Names Reference
Use standard Minecraft sound names for the sound system.

**Common Sound Categories:**
- **Ambient**: `entity.villager.ambient`, `block.portal.ambient`
- **Actions**: `entity.villager.yes`, `entity.villager.no`, `entity.villager.celebrate`
- **Combat**: `entity.player.attack.sweep`, `entity.armor_stand.break`
- **Magic**: `block.enchantment_table.use`, `entity.ender_dragon.growl`
- **Music/Notes**: `block.note_block.harp`, `block.note_block.bell`

**Volume and Pitch Guidelines:**
- **Volume**: 0.0-2.0+ (1.0 = normal, 0.8-1.2 recommended for balance)
- **Pitch**: 0.0-2.0+ (1.0 = normal, higher = brighter, lower = deeper)

### Configuration Structure Reference

#### Basic YAML Structure
```yml
[main_config_section]:
  [identifier]:
    name: "[Display Name]"
    [property]: "value"
    [list_property]:
      - "item 1"
      - "item 2" 
      - ""
```

#### Condition Types Quick Reference
- `money` - Check player's balance
- `health` - Check player's health range
- `hunger` - Check player's food level
- `item` - Check for specific items in inventory
- `permission` - Check if player has permission
- `placeholder` - Check PlaceholderAPI value
- `placeholders` - Check multiple placeholder conditions

#### Tree Node Types
- `classic` - Simple message that auto-closes
- `connector` - Message with continue button to another node
- `option` - Interactive choice menu for player decisions

---

*For more detailed configuration examples, see [Configuration.md](Configuration.md) and [Examples.md](Examples.md).*