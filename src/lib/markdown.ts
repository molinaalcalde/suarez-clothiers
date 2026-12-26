export function renderMarkdown(md: string): string {
  let html = md
    .replace(/^(\|.+\|)\n(\|[\s:|-]+\|)\n((?:\|.+\|\n?)+)/gm, (_match, header: string, _sep: string, body: string) => {
      const ths = header.split("|").filter(Boolean).map((c: string) => `<th class="px-4 py-3 text-left font-body text-[11px] tracking-[2px] font-semibold uppercase text-huntsman-slate">${c.trim()}</th>`).join("");
      const rows = body.trim().split("\n").map((row: string) => {
        const tds = row.split("|").filter(Boolean).map((c: string) => `<td class="px-4 py-3 font-body text-[14px] text-huntsman-obsidian border-t border-huntsman-stone">${c.trim()}</td>`).join("");
        return `<tr>${tds}</tr>`;
      }).join("");
      return `<div class="overflow-x-auto my-6"><table class="w-full border border-huntsman-stone"><thead class="bg-huntsman-ivory"><tr>${ths}</tr></thead><tbody>${rows}</tbody></table></div>`;
    })
    .replace(/^## (.+)$/gm, (_m, text: string) => {
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      return `<h2 id="${id}" class="font-display text-[28px] leading-8 md:text-[32px] md:leading-9 text-huntsman-obsidian mt-10 mb-4 scroll-mt-28">${text}</h2>`;
    })
    .replace(/^### (.+)$/gm, '<h3 class="font-display text-xl leading-6 text-huntsman-obsidian mt-8 mb-3">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-huntsman-obsidian">$1</strong>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-huntsman-oxblood underline underline-offset-2 hover:text-huntsman-obsidian">$1</a>')
    .replace(/^- (.+)$/gm, '<li class="font-body text-[15px] leading-7 text-huntsman-slate pl-1 ml-5 list-disc">$1</li>')
    .replace(/^(?!<[a-z]|$)(.+)$/gm, '<p class="font-body text-[15px] leading-7 text-huntsman-slate mb-4">$1</p>');
  html = html.replace(/((?:<li[^>]*>.*?<\/li>\n?)+)/g, '<ul class="my-4 space-y-1">$1</ul>');
  return html;
}

export function extractHeadings(md: string): { id: string; text: string }[] {
  const headings: { id: string; text: string }[] = [];
  const regex = /^## (.+)$/gm;
  let match;
  while ((match = regex.exec(md)) !== null) {
    const text = match[1];
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    headings.push({ id, text });
  }
  return headings;
}
