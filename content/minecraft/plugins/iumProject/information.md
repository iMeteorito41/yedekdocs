## Troubleshooting

### Common Issues

**NPC not responding**
- Verify Citizens NPC ID matches your config
- Check that Citizens plugin is running
- Ensure NPC is properly spawned and not despawned

**Condition never triggers**
- Test placeholders using `/papi parse <player> %placeholder%`
- Check permission nodes with `/lp user <player> info`
- Verify economy balance with your economy plugin commands
- Ensure item materials are spelled correctly (use F3+H for item IDs)

**Sounds not playing**
- Verify sound names using `/playsound` command
- Check client audio settings
- Resource pack sounds require proper resource pack installation
- Console will show warnings for invalid sound names

**Commands failing**
- Use `asConsole: true` for broader permissions
- Check console for command errors
- Verify placeholder replacements work
- Test commands manually before adding to config

**Dialogue not displaying properly**
- Ensure all dialogue lines have exactly 3 entries
- Check for proper YAML formatting (indentation matters)
- Verify dialogue tree references exist
- Empty third line is required: `""`

### Debug Tips

1. **Test individually**: Start with simple conditions before complex ones
2. **Check console**: Look for error messages during config reload
3. **Use placeholders**: Test with `/papi parse` before implementing
4. **Verify Citizens**: Use `/npc list` to confirm NPC IDs
5. **Economy testing**: Check balance with your economy plugin commands

---

## FAQ

**Q: How do I chain multiple conditions?**  
A: Use the `placeholders` condition type for multiple checks, or create separate numbered conditions that are checked in order.

**Q: Can I disable the visual chat interface?**  
A: The plugin is designed around the visual system, but you can minimize it by using simple classic dialogues.

**Q: How do I make NPCs talk to multiple players?**  
A: Each interaction is per-player. The system handles multiple simultaneous interactions automatically.

**Q: Can I use this with other NPC plugins?**  
A: iumNPCLook is specifically designed for Citizens NPCs. Other NPC plugins are not supported for now.

**Q: How many NPCs can I create?**  
A: No hard limit. Performance depends on server resources and number of active interactions.

**Q: Can I use this for RPG quest systems?**  
A: Absolutely! The dialogue tree system and condition checks make it perfect for complex RPG interactions.

---

## Configuration Reference

### Color Codes
- Basic: `<white>`, `<yellow>`, `<green>`, `<blue>`, `<red>`, `<purple>`, `<gold>`, `<gray>`
- Extended: `<dark_red>`, `<dark_blue>`, `<dark_green>`, `<dark_purple>`, `<dark_gray>`, `<black>`
- Formatting: `<bold>`, `<italic>`, `<underlined>`, `<strikethrough>`
- Reset: `<bold:false>`, `<italic:false>`
- Special: `<rainbow>`, `<gradient>`, `<color:#hex>`

### Common Placeholders
- `player_name` - Player's username
- `player_level` - Experience level
- `player_world` - Current world name
- `player_gamemode` - Current gamemode
- `server_time_H` - Server hour (0-23)
- `server_time_m` - Server minute (0-59)
- `vault_eco_balance` - Player's money (requires Vault)

### Material Names
Use official Minecraft material names. Enable F3+H in-game to see item IDs, or check the [Minecraft Wiki](https://minecraft.wiki/w/Java_Edition_data_values).

---

*This wiki covers iumNPCLook's complete feature set. For additional examples and advanced configurations, visit our documentation site.*