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