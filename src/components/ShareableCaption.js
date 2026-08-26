export function generateCaption(quest) {
  const stars = (val) => '★'.repeat(val || 0) + '☆'.repeat(5 - (val || 0));
  return `✦ QUEST COMPLETE ✦\n"${quest.text}"\n\n${quest.note || ''}\n\n⚔️ Difficulty: ${stars(quest.difficulty)}\n😨 Fear: ${stars(quest.fear)}\n📖 Story Value: ${stars(quest.storyValue)}\n\n#LiveList #${(quest.category || 'Quest').replace(/\s+/g, '')} #QuestComplete #BucketList`;
}

export async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      let textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      textArea.remove();
    }
  } catch (err) {
    console.error("Copy failed", err);
  }
}
