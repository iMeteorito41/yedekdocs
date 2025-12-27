# 🪑 Installation

## How to install iumFurniture plugin?

- **Required server version:** `1.21.x`  
- **Required server software:** `Paper` or **any ForkedPaper**

---

## 📦 Dependencies:

| Dependency          | Required | Download |
|---------------------|----------|----------|
| **Any Economy Plugin** | ✅       | Vault: [Click me](https://www.spigotmc.org/resources/vault.34315/)  <br> PlayerPoints: [Click me](https://www.spigotmc.org/resources/playerpoints.80745/)  <br> GrinGotts: [Click me](https://www.spigotmc.org/resources/gringotts.42071/)  <br> ElementalGems: [Click me](https://www.spigotmc.org/resources/elementalgems.99675/)  <br> RoyaleEconomy: [Click me](https://www.spigotmc.org/resources/royaleeconomy.107961/) |
| **PlaceholderAPI**  | ✅       | Spigot: [Click me](https://www.spigotmc.org/resources/placeholderapi.6245/) |
| **WorldGuard**      | ✅       | Bukkit: [Click me](https://dev.bukkit.org/projects/worldguard) |
| **ItemsAdder**      | ❌       | Spigot: [Click me](https://www.spigotmc.org/resources/itemsadder.73355/) · [Polymart](https://polymart.org/resource/itemsadder.102) |
| **Nexo**      | ❌       | Polymart: [Click me](https://mcmodels.net/products/13172/nexo) · [Polymart](https://polymart.org/product/6901/nexo) |
---

## 🛠️ Installation Steps:

Make sure you installed all **dependencies above**.

1. 📥 Download our plugin via **BuiltByBit**, or **iumProject**  
2. ⛔ Stop your server and put the `.jar` file in your `plugins` folder  
3. 🔄 Start your server and wait for the plugin to load configuration files  
4. 🎨 Extract the texturepack (ItemsAdder or Nexo) you downloaded 
5. ✅ Enjoy the plugin!

- **Attention:** You can join the iumProject Discord server to get ready-made configurations.

---

## 🎨 ItemsAdder Integration

If you're using **ItemsAdder** as your texturepack engine:

1. Navigate to:  
   `plugins/ItemsAdder/storage` folder  
2. Open the file:  
   `font_images_unicode_cache.yml`  
3. Search for:  
   `iumfurniture:3_line_tooltip_center`  
4. Copy the symbol **opposite** of that key  
5. Go to the language `.yml` file you're using under:  
   `plugins/iumFurniture/lang`  
6. Replace `UnicodeHere` with the symbol you copied

---

## 🎨 Nexo Integration

If you're using **Nexo** as your texturepack engine:
 
1. Go to the language `.yml` file you're using under:  
   `plugins/iumFurniture/lang`  
2. Replace `UnicodeHere` with the `<glyph:3_line_tooltip_center>`

---
