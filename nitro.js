
const embed = new EmbedBuilder()
  .setTitle("You've been gifted a subscription!")
  .setDescription("You've been gifted Nitro for **1 year**!")
  .setThumbnail("https://i.pinimg.com/736x/15/22/49/152249a1566130da4d1463f3333276b0.jpg");

await message.reply({ embeds: [embed] });
